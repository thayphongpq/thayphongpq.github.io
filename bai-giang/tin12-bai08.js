/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 8. Định dạng văn bản · Chủ đề 4 · 2 tiết (PPCT 1LT + 1TH: tiết 1 lí thuyết, tiết 2 thực hành)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai08.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ (AI 12.C2.1; PPCT không ghi mã năng lực số).
   Chưa đối chiếu với tệp PowerPoint Bài 8 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: văn bản thực hành "Nước và sự sống" là của trang tóm tắt, soạn theo yêu cầu SGK (thay Hình 8.3 SGK); đặc tính background-color
   chỉ có trong chương trình kiểm tra, chưa dạy ở bài này; slide AI là phần mở rộng theo mã 12.C2.1; cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải.
   Hai chương trình Python tự viết, chỉ để minh hoạ: kiểm tra giá trị thuộc tính style (dấu :, đơn vị px, giá trị text-align) và đổi công thức
   có ^, _ thành mã HTML có sup, sub.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai08/. */
window.BAI_GIANG = {
  ma: "tin12-bai08",
  tieuDe: { vi: "Bài 8. Định dạng văn bản", en: "Lesson 8. Formatting text" },
  tomTat: "../tin-hoc/tin12-bai08.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Notepad++ (hoặc Visual Studio Code) và trình duyệt; ti vi (hoặc máy chiếu); bài giảng song ngữ này.", en: "A lab with Notepad++ (or Visual Studio Code) and a browser; TV (or projector); this bilingual slideshow." },
        { vi: "Hình 8.3 in sẵn; phiếu từ vựng và Worksheet 8 (Phụ lục 2, 3).", en: "Printed Figure 8.3; the vocabulary handout and Worksheet 8 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; tệp HTML làm ở Bài 7.", en: "Informatics 12 textbook (Applied Informatics), notebook; the HTML file from Lesson 7." },
        { vi: "Ôn khung tệp HTML (head, title, body).", en: "Revise the HTML skeleton (head, title, body)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: tên thẻ và đặc tính style đều là tiếng Anh (bold, italic, color, font-size, text-align, center…), nên giảng được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 8. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên thẻ, đặc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 3: tag names and style properties are English (bold, italic, color, font-size, text-align, center…), so much can be taught in English; word list (slide 4), Worksheet 8. New classes: Level 2 – teach in Vietnamese and read tags and properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 8; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "heading", am: "/ˈhedɪŋ/", nghia: "tiêu đề", cau: "Use h1 for the main heading." },
        { tu: "paragraph", am: "/ˈpærəɡrɑːf/", nghia: "đoạn văn", cau: "Each paragraph starts on a new line." },
        { tu: "bold", am: "/bəʊld/", nghia: "đậm", cau: "The word water is in bold." },
        { tu: "italic", am: "/ɪˈtælɪk/", nghia: "nghiêng", cau: "The author's name is in italics." },
        { tu: "subscript", am: "/ˈsʌbskrɪpt/", nghia: "chỉ số dưới", cau: "The 2 in H2O is a subscript." },
        { tu: "superscript", am: "/ˈsuːpəskrɪpt/", nghia: "chỉ số trên", cau: "The 2 in x squared is a superscript." },
        { tu: "font size", am: "/ˈfɒnt saɪz/", nghia: "cỡ chữ", cau: "Set the font size to 20px." },
        { tu: "align", am: "/əˈlaɪn/", nghia: "căn lề", cau: "Align the title to the center." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả định dạng", en: "Describing formatting" }, mau: ["The title is big, bold and red.", "The author's name is in italics."] },
          { chucNang: { vi: "Hướng dẫn viết mã", en: "Giving coding instructions" }, mau: ["Put the 2 inside a sub tag.", "Add a style attribute with color: red."] },
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["b and strong look the same, but strong means important.", "Style 1 is bigger than style 2."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên thẻ, đặc tính style, thông báo của hai chương trình và khi mô tả Hình 8.3.", en: "Ss use English when they read tag names, style properties, the programs' messages and when they describe Figure 8.3." }
      },
      c4: {
        content: { vi: "Thuộc tính thẻ; tiêu đề h1–h6; p, div, span, br, hr; thẻ kiểu chữ b, strong, i, em, u, del, mark, small, sub, sup; thuộc tính style (color, font-family, font-size, text-align, text-decoration).", en: "Tag attributes; headings h1–h6; p, div, span, br, hr; text-style tags b, strong, i, em, u, del, mark, small, sub, sup; the style attribute (color, font-family, font-size, text-align, text-decoration)." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả định dạng, hướng dẫn và so sánh.", en: "Use the frames in b) to describe formatting, give instructions and compare." },
        cognition: { vi: "Phân tích văn bản mẫu thành các thành phần và chọn thẻ phù hợp; phân biệt b và strong, p và br, div và span.", en: "Break a sample text into parts and choose tags; tell b from strong, p from br, div from span." },
        culture: { vi: "Trình bày bài thơ Việt Nam (Sóng – Xuân Quỳnh) trên web; công thức Hoá, Toán chuẩn quốc tế; strong, em giúp người khiếm thị dùng phần mềm đọc màn hình.", en: "Showing a Vietnamese poem (Song by Xuan Quynh) on the web; international chemistry and maths notation; strong and em help blind users with screen readers." }
      },
      phieu: {
        tomTat: [
          "Attributes are written as name=\"value\" in the opening tag; several attributes are separated by spaces.",
          "Headings h1 to h6; paragraph p; blocks div and span; line break br; horizontal line hr.",
          "Text styles: b and strong (bold), i and em (italic), u (underline), del (strikethrough), mark, small, sub (subscript), sup (superscript).",
          "The style attribute sets color, font-family, font-size, text-align and text-decoration; pairs are separated by semicolons."
        ],
        viDu: {
          de: "Write HTML for: Water, H2O, with the 2 as a subscript, in bold, and the sentence Save water! in red.",
          buoc: [
            "Step 1 – Bold: <b>Water, H<sub>2</sub>O</b>",
            "Step 2 – Red text inside a line: <span style=\"color: red\">Save water!</span>",
            "Step 3 – Put both in a paragraph: <p>…<br>…</p>"
          ]
        },
        cau: [
          { loai: "chon", de: "Which tag writes the 2 in H2O correctly?", chon: ["<sup>", "<sub>", "<small>", "<b>"], dung: 1, dap: "B. Numbers in chemical formulas are subscripts." },
          { loai: "ghep", de: "Match each tag with its effect.", cap: [["<em>", "nghiêng, nhấn mạnh"], ["<del>", "gạch ngang chữ"], ["<mark>", "tô nền nổi bật"], ["<sup>", "chỉ số trên"]], dap: "1 – nghiêng, nhấn mạnh; 2 – gạch ngang chữ; 3 – tô nền nổi bật; 4 – chỉ số trên." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "h6 has the biggest text.", dung: false }, { en: "br is a single tag.", dung: true }, { en: "font-size: 20 is correct without a unit.", dung: false }, { en: "red and rgb(255, 0, 0) are the same colour.", dung: true }], dap: "F – T – F – T." },
          { loai: "tinh", de: "How many lines does the browser show for: <h2>A</h2><p>B<br>C</p><p>D</p>?", dap: "4 lines: A, B, C, D." },
          { loai: "giaiThich", de: "Explain in English the difference between b and strong.", dap: "Both look bold, but strong also marks the text as important, so screen readers stress it." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 8; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Viết đúng thuộc tính thẻ và thuộc tính style.", en: "Writes tag attributes and the style attribute correctly." },
          { vi: "Dùng đúng thẻ tiêu đề, đoạn văn, xuống dòng, kẻ ngang.", en: "Uses heading, paragraph, line break and horizontal line tags correctly." },
          { vi: "Trình bày được văn bản mẫu (Hình 8.3) bằng các thẻ kiểu chữ và style.", en: "Reproduces the sample text (Figure 8.3) with text-style tags and style." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng in bold, in italics, in red, centred.", en: "Uses in bold, in italics, in red and centred correctly." },
          { vi: "Đọc đúng subscript, superscript, font size, align.", en: "Says subscript, superscript, font size and align correctly." }
        ],
        exit: [
          { vi: "Viết mã HTML hiển thị CO2 và a3 (3 là số mũ).", en: "Write HTML for CO2 and a3 (3 as a power)." },
          { vi: "Viết thẻ p chữ màu green, cỡ 16px, căn phải.", en: "Write a p tag with green text, size 16px, aligned right." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: cách trình bày nào đẹp hơn?", en: "Warm-up: which layout looks better?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy vai trò của định dạng.", en: "Know the objectives; meet the key words; see why formatting matters." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; so sánh hai cách trình bày bài thơ; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; comparing two poem layouts; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu tình huống (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), presents the situation (slide 5) and explains the matching game (slide 6).", noi: [["Which poem is easier to read?", "Bài thơ nào dễ đọc hơn?"]] },
          thucHien: { vi: "Cặp đôi so sánh; chơi ghép thẻ.", en: "Pairs compare; they play the matching game.", noi: [["The second one has a big, bold title.", "Bài thứ hai có tên bài to, đậm."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["We can see the title at once.", "Nhìn là thấy ngay tên bài."]] },
          ketLuan: { vi: "GV dẫn vào thuộc tính và thẻ định dạng.", en: "T leads in to attributes and formatting tags.", noi: [["HTML has tags for all of these.", "HTML có thẻ cho tất cả các định dạng đó."]] }
        } },
      { ten: { vi: "Thuộc tính thẻ; tiêu đề, đoạn văn; kiểu chữ", en: "Attributes; headings and paragraphs; text styles" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Viết thuộc tính; dùng thẻ tiêu đề, đoạn văn, kiểu chữ.", en: "Write attributes; use heading, paragraph and text-style tags." },
        noiDung: { vi: "Thuộc tính, Hoạt động 1; h1–h6, p, div, span, br, hr, Ví dụ 1; thẻ kiểu chữ; chương trình đổi công thức; Đúng/Sai.", en: "Attributes, Activity 1; h1–h6, p, div, span, br, hr, Example 1; text-style tags; the formula program; true/false." },
        sanPham: { vi: "Đáp án Hoạt động 1 và Ví dụ 1; mã công thức HTML.", en: "Activity 1 and Example 1 answers; HTML formula code." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng thuộc tính (slide 7), tiêu đề, đoạn văn (slide 8), kiểu chữ (slide 9), chạy chương trình (slide 10).", en: "T explains attributes (slide 7), headings and paragraphs (slide 8), text styles (slide 9) and runs the program (slide 10).", noi: [["Put the 2 inside a sub tag.", "Đặt số 2 trong thẻ sub."]] },
          thucHien: { vi: "Cặp đôi làm Hoạt động 1, đếm dòng ở Ví dụ 1; HS đổi công thức.", en: "Pairs do Activity 1 and count the lines in Example 1; Ss convert formulas.", noi: [["The browser shows six lines.", "Trình duyệt hiện sáu dòng."]] },
          baoCao: { vi: "HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Ss present; the class plays true/false (slide 11).", noi: [["br is a single tag.", "br là thẻ đơn."]] },
          ketLuan: { vi: "GV chốt các thẻ.", en: "T sums up the tags.", noi: [["Use headings for meaning, not just size.", "Dùng tiêu đề theo ý nghĩa, không chỉ vì cỡ chữ."]] }
        } },
      { ten: { vi: "Thuộc tính style; thực hành Hình 8.3", en: "The style attribute; practising Figure 8.3" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Dùng thuộc tính style; trình bày văn bản mẫu.", en: "Use the style attribute; reproduce the sample text." },
        noiDung: { vi: "Đặc tính style; chương trình kiểm tra style; phân tích Hình 8.3; viết mã, lưu, xem; lỗi thường gặp, luyện tập.", en: "Style properties; the style checker; analysing Figure 8.3; coding, saving and viewing; common mistakes and practice." },
        sanPham: { vi: "Tệp thuchanh-bai8.html giống Hình 8.3.", en: "thuchanh-bai8.html matching Figure 8.3." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng style (slide 12), chạy chương trình (slide 13), giao nhiệm vụ (slide 14–15), nêu lỗi, luyện tập (slide 16).", en: "T explains style (slide 12), runs the checker (slide 13), sets the task (slides 14–15) and shows mistakes and practice (slide 16).", noi: [["Use a colon, not an equals sign.", "Dùng dấu hai chấm, không dùng dấu bằng."]] },
          thucHien: { vi: "HS phân tích văn bản, viết mã, lưu, mở trình duyệt.", en: "Ss analyse the text, write the code, save it and open it in a browser.", noi: [["The title is a big heading, so I use h2.", "Tên bài là tiêu đề lớn nên em dùng h2."]] },
          baoCao: { vi: "Vài HS chiếu trang của mình.", en: "Some Ss show their pages.", noi: [["My page looks like Figure 8.3.", "Trang của em giống Hình 8.3."]] },
          ketLuan: { vi: "GV chốt cách dùng style.", en: "T sums up how to use style.", noi: [["Remember the unit px.", "Nhớ đơn vị px."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ STYLE.", en: "A 6-box game; the STYLE crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá STYLE.", en: "Mystery box answers; the keyword STYLE." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; trình bày bài thơ Sóng; chuẩn bị Bài 9.", en: "Key points; formatting the poem Song; preparing for Lesson 9." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 9 (slide 20).", en: "T comments and asks Ss to prepare Lesson 9 (slide 20).", noi: [["Next lesson we make lists and tables.", "Bài sau ta tạo danh sách và bảng."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính", en: "Topic 4. Solving problems with the help of computers" },
      tieu: { vi: "Bài 8. Định dạng văn bản", en: "Lesson 8. Formatting text" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (1 lí thuyết + 1 thực hành)", en: "Time: 2 periods (1 theory + 1 practice)" } }
      ],
      giang: [
        ["Good morning, class. Last lesson you made a plain page.", "Chào cả lớp. Bài trước các em làm một trang đơn giản."],
        ["Today you will make it bold, colourful and easy to read.", "Hôm nay các em làm cho nó đậm nét, có màu và dễ đọc."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết thuộc tính của thẻ HTML và cách viết thuộc tính.", en: "Know what tag attributes are and how to write them." },
          { vi: "Dùng được thẻ định dạng tiêu đề, đoạn văn, xuống dòng, đường kẻ ngang.", en: "Use tags for headings, paragraphs, line breaks and horizontal lines." },
          { vi: "Dùng được thẻ kiểu chữ (đậm, nghiêng, gạch chân, chỉ số trên, dưới…) và thuộc tính style để đặt màu, phông, cỡ chữ, căn lề.", en: "Use text-style tags (bold, italic, underline, superscript, subscript…) and the style attribute for colour, font, size and alignment." }
        ] }
      ],
      giang: [["By the end, you can write H2O and x squared on a web page.", "Cuối bài, em viết được H2O và x bình phương trên trang web."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Trình bày nội dung số rõ ràng, dễ đọc bằng thẻ và thuộc tính.", en: "Present digital content clearly with tags and attributes." }],
            [{ vi: "AI", en: "AI" }, "12.C2.1", { vi: "Nhờ AI gợi ý cách định dạng, rồi tự kiểm tra mã trên trình duyệt.", en: "Ask AI for formatting ideas, then check the code yourself in the browser." }]
          ] } }
      ],
      giang: [["AI may suggest old tags like font or center. You should know the modern way.", "AI có thể gợi ý thẻ cũ như font hay center. Em cần biết cách hiện đại."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["heading", "/ˈhedɪŋ/", "tiêu đề"],
            ["paragraph", "/ˈpærəɡrɑːf/", "đoạn văn"],
            ["bold", "/bəʊld/", "đậm"],
            ["italic", "/ɪˈtælɪk/", "nghiêng"],
            ["subscript", "/ˈsʌbskrɪpt/", "chỉ số dưới"],
            ["superscript", "/ˈsuːpəskrɪpt/", "chỉ số trên"],
            ["font size", "/ˈfɒnt saɪz/", "cỡ chữ"],
            ["align", "/əˈlaɪn/", "căn lề"]
          ] } }
      ],
      tu: [["italic", "/ɪˈtælɪk/", "nghiêng"], ["align", "/əˈlaɪn/", "căn lề"]],
      giang: [["Sub means under; super means above.", "Sub nghĩa là dưới; super nghĩa là trên."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Cách trình bày nào dễ đọc hơn?", en: "Which layout is easier to read?" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Cách 1:** cả bài thơ chữ thường, cùng cỡ, cùng màu.", en: "**Layout 1:** the whole poem in plain text, one size, one colour." } },
          { kq: "song xuan quynh du doi va diu em on ao va lang le" },
          { p: { vi: "**Cách 2:** tên bài to, đậm, có màu; tên tác giả in nghiêng; các câu thơ xuống dòng.", en: "**Layout 2:** a big, bold, coloured title; the author in italics; each line of the poem on its own line." } }],
          [{ hoi: { cau: { vi: "Trong HTML, ta dùng gì để có cách 2?", en: "In HTML, what do we use to get layout 2?" }, chon: [{ vi: "Gõ thật nhiều dấu cách", en: "Type many spaces" }, { vi: "Thẻ định dạng và thuộc tính của thẻ", en: "Formatting tags and tag attributes" }, { vi: "Chụp ảnh bài thơ", en: "Take a photo of the poem" }], dung: 1, giai: { vi: "Thẻ tiêu đề, đậm, nghiêng và thuộc tính style cho màu, cỡ chữ. Trình duyệt bỏ qua dấu cách thừa.", en: "Heading, bold and italic tags, and the style attribute for colour and size. Browsers ignore extra spaces." } } }]
        ] }
      ],
      giang: [["Readers see the title first. Formatting guides their eyes.", "Người đọc thấy tên bài trước. Định dạng dẫn mắt người đọc."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["heading", "tiêu đề"],
          ["paragraph", "đoạn văn"],
          ["bold", "đậm"],
          ["italic", "nghiêng"],
          ["subscript", "chỉ số dưới"],
          ["superscript", "chỉ số trên"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Thuộc tính thẻ", en: "Period 1 · 1. Tag attributes" },
      tieu: { vi: "Thuộc tính thẻ (attribute)", en: "Tag attributes" },
      khoi: [
        { ds: [
          { vi: "Thuộc tính bổ sung thông tin, làm rõ cách xử lí của thẻ. Thẻ có thể có hoặc không có thuộc tính.", en: "Attributes add information about how a tag works. A tag may or may not have attributes." },
          { vi: "Cú pháp `tên=\"giá trị\"`, đặt trong thẻ bắt đầu, sau tên thẻ; nhiều thuộc tính cách nhau dấu cách.", en: "Syntax `name=\"value\"`, in the opening tag after its name; several attributes are separated by spaces." }
        ] },
        { ma: "<tag attribute_1=\"value 1\" attribute_2=\"value 2\">Content</tag>" },
        { bang: {
          dau: [{ vi: "Phần tử", en: "Element" }, { vi: "Thuộc tính", en: "Attribute" }, { vi: "Ý nghĩa", en: "Meaning" }],
          hang: [
            ["<meta charset=\"utf-8\">", "charset", { vi: "Bảng mã của trang", en: "The page encoding" }],
            ["<img src=\"a.png\" alt=\"…\">", "src, alt", { vi: "Đường dẫn ảnh; chữ thay thế khi ảnh không hiện", en: "Image path; text shown if the image fails" }],
            ["<h1 title=\"…\">", "title", { vi: "Chú thích hiện khi di chuột lên", en: "A tooltip on mouse-over" }],
            ["<p style=\"color: red\">", "style", { vi: "Định dạng hiển thị (chữ đỏ)", en: "Display format (red text)" }]
          ] } }
      ],
      giang: [["An attribute is extra information inside the opening tag.", "Thuộc tính là thông tin thêm nằm trong thẻ mở."]],
      hoiGV: [["Activity 1: which attributes did you meet in Lesson 7?", "Hoạt động 1: Bài 7 em đã gặp những thuộc tính nào?", "charset (meta), src, alt (img)."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Tiêu đề và đoạn văn", en: "Period 1 · 2. Headings and paragraphs" },
      tieu: { vi: "Thẻ định dạng trình bày văn bản", en: "Tags for laying out text" },
      khoi: [
        { cot: [
          [{ p: { vi: "**a) Tiêu đề:** 6 mức `<h1>` (to nhất) đến `<h6>` (nhỏ nhất); in đậm, riêng một dòng. Dùng theo thứ bậc nội dung, không chọn chỉ vì cỡ chữ.", en: "**a) Headings:** 6 levels, `<h1>` (biggest) to `<h6>` (smallest); bold, on their own line. Use them by importance, not just size." } },
          { hinh: "tin12-bai08/tin12-h08-1.svg", alt: "Sáu mức tiêu đề h1 đến h6", chu: { vi: "Hình 8.1. Sáu mức tiêu đề h1 – h6", en: "Figure 8.1. The six heading levels h1 – h6" } }],
          [{ bang: {
            dau: [{ vi: "Thẻ", en: "Tag" }, { vi: "Mô tả", en: "Description" }],
            hang: [
              ["<p> … </p>", { vi: "Đoạn văn, có khoảng trống trước và sau", en: "A paragraph with space before and after" }],
              ["<div> … </div>", { vi: "Khối, bắt đầu ở dòng mới", en: "A block that starts on a new line" }],
              ["<span> … </span>", { vi: "Khối nhỏ trong dòng, định dạng vài chữ", en: "A small inline part for a few words" }],
              ["<br>", { vi: "Xuống dòng, không tạo đoạn mới", en: "A line break, not a new paragraph" }],
              ["<hr>", { vi: "Đường kẻ ngang", en: "A horizontal line" }]
            ] } },
          { p: { vi: "Trình duyệt bỏ qua dấu xuống dòng trong mã và gộp nhiều dấu cách thành một. Muốn xuống dòng phải dùng `<br>` hoặc `<p>`.", en: "Browsers ignore line breaks in the code and merge spaces. To start a new line, use `<br>` or `<p>`." } }]
        ] }
      ],
      giang: [["p makes a new paragraph with space. br just goes to the next line.", "p tạo đoạn mới có khoảng cách. br chỉ xuống dòng."]],
      hoiGV: [["Example 1: how many lines does the browser show?", "Ví dụ 1: trình duyệt hiện mấy dòng?", "6 dòng; dòng tách bằng br nằm sát nhau, dòng khác đoạn cách xa hơn."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 3a. Thẻ kiểu chữ", en: "Period 1 · 3a. Text-style tags" },
      tieu: { vi: "Định dạng kiểu chữ", en: "Text styles" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Thẻ", en: "Tag" }, { vi: "Ý nghĩa", en: "Meaning" }],
            hang: [
              ["<b>, <strong>", { vi: "Chữ đậm (strong: nội dung quan trọng)", en: "Bold (strong: important content)" }],
              ["<i>, <em>", { vi: "Chữ nghiêng (em: nhấn mạnh)", en: "Italic (em: emphasis)" }],
              ["<u>, <ins>", { vi: "Gạch chân", en: "Underline" }],
              ["<del>, <s>", { vi: "Gạch ngang (nội dung bị xoá)", en: "Strikethrough (deleted content)" }],
              ["<mark>", { vi: "Tô nền nổi bật", en: "Highlight" }],
              ["<small>", { vi: "Chữ nhỏ hơn", en: "Smaller text" }],
              ["<sub>", { vi: "Chỉ số dưới: H<sub>2</sub>O", en: "Subscript: H<sub>2</sub>O" }],
              ["<sup>", { vi: "Chỉ số trên: x<sup>2</sup>", en: "Superscript: x<sup>2</sup>" }]
            ] } }],
          [{ hinh: "tin12-bai08/tin12-h08-2.svg", alt: "Một số thẻ định dạng kiểu chữ", chu: { vi: "Hình 8.2. Một số thẻ định dạng kiểu chữ", en: "Figure 8.2. Some text-style tags" } },
          { p: { vi: "b và strong đều đậm, i và em đều nghiêng; strong, em còn cho biết nội dung quan trọng, nên phần mềm đọc màn hình cho người khiếm thị đọc nhấn giọng.", en: "b and strong are both bold; i and em are both italic. strong and em also mark importance, so screen readers for blind users stress them." } }]
        ] }
      ],
      giang: [["H2O: the 2 goes down, so use sub. x squared: the 2 goes up, so use sup.", "H2O: số 2 ở dưới nên dùng sub. x bình phương: số 2 ở trên nên dùng sup."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Đổi công thức thành mã HTML (Python)", en: "Turning formulas into HTML (Python)" },
      khoi: [
        { p: { vi: "Gõ công thức, dùng ^ cho số mũ và _ cho chỉ số dưới. Chương trình đổi thành thẻ sup, sub, và đổi dấu < > thành &lt; &gt; để trình duyệt không nhầm với thẻ.", en: "Type a formula with ^ for powers and _ for subscripts. The program writes sup and sub tags, and changes < > into &lt; &gt; so the browser does not mistake them for tags." } },
        { py: "# Turn a formula into HTML: ^ for superscript, _ for subscript\ntext = input(\"Text: \")\nhtml = \"\"\ni = 0\nwhile i < len(text):\n    ch = text[i]\n    if ch in \"^_\" and i + 1 < len(text):\n        j = i + 1\n        while j < len(text) and (text[j].isdigit() or text[j] in \"+-\"):\n            j += 1\n        if j == i + 1:\n            j += 1\n        tag = \"sup\" if ch == \"^\" else \"sub\"\n        html += \"<\" + tag + \">\" + text[i + 1:j] + \"</\" + tag + \">\"\n        i = j\n    elif ch == \"<\":\n        html += \"&lt;\"\n        i += 1\n    elif ch == \">\":\n        html += \"&gt;\"\n        i += 1\n    else:\n        html += ch\n        i += 1\nprint(\"HTML:\", html)\nprint(\"sup:\", html.count(\"<sup>\"), \"| sub:\", html.count(\"<sub>\"))", vao: "x^2 + 3x - 5 > 0 and H_2SO_4, Ca^2+, 10^21" },
        { hoi: { cau: { vi: "Mã HTML đúng cho CO2 là gì?", en: "What is the correct HTML for CO2?" }, chon: [{ vi: "CO<sup>2</sup>", en: "CO<sup>2</sup>" }, { vi: "CO<sub>2</sub>", en: "CO<sub>2</sub>" }, { vi: "CO<small>2</small>", en: "CO<small>2</small>" }], dung: 1, giai: { vi: "Chỉ số trong công thức hoá học là chỉ số dưới.", en: "Numbers in chemical formulas are subscripts." } } }
      ],
      giang: [["Try the formula for the area of a circle: S = 3.14r^2.", "Thử công thức diện tích hình tròn: S = 3.14r^2."]],
      lenh: [["Write HTML for a^3 + b^3 and Fe_2O_3.", "Viết mã HTML cho a^3 + b^3 và Fe_2O_3."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "h1 có chữ to nhất trong sáu mức tiêu đề.", en: "h1 has the biggest text of the six heading levels.", dung: true },
          { vi: "Gõ Enter trong mã HTML là trình duyệt xuống dòng.", en: "Pressing Enter in HTML code makes the browser start a new line.", dung: false, giai: { vi: "Phải dùng br hoặc p.", en: "You need br or p." } },
          { vi: "span là khối nhỏ nằm trong dòng.", en: "span is a small inline part.", dung: true },
          { vi: "Viết </br> là cách đóng thẻ br đúng.", en: "</br> is the correct way to close br.", dung: false, giai: { vi: "br là thẻ đơn, chỉ viết <br>.", en: "br is a single tag; just write <br>." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3b. Thuộc tính style", en: "Period 2 · 3b. The style attribute" },
      tieu: { vi: "Định dạng phông chữ bằng thuộc tính style", en: "Formatting fonts with the style attribute" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "Đặc tính", en: "Property" }, { vi: "Ý nghĩa", en: "Meaning" }, { vi: "Ví dụ", en: "Example" }],
            hang: [
              ["color", { vi: "Màu chữ", en: "Text colour" }, "red · rgb(255, 0, 0) · #FF0000"],
              ["font-family", { vi: "Phông chữ", en: "Font" }, "Tahoma"],
              ["font-size", { vi: "Cỡ chữ", en: "Text size" }, "20px"],
              ["text-align", { vi: "Căn lề", en: "Alignment" }, "left · right · center · justify"],
              ["text-decoration", { vi: "Đường kẻ trên chữ", en: "Lines on text" }, "underline · line-through · overline · none"]
            ] } }],
          [{ p: { vi: "Giá trị gồm các cặp `đặc_tính: giá_trị`, cách nhau dấu `;`:", en: "The value is `property: value` pairs separated by `;`:" } },
          { ma: "<p style=\"color: blue; font-family: Arial;\n   font-size: 18px; text-align: center\">\n  Welcome to class 12A1\n</p>" },
          { p: { vi: "rgb(đỏ, lục, lam), mỗi thành phần 0–255: rgb(0, 0, 0) là đen. Style viết trong thẻ là cách dùng CSS đơn giản nhất; từ Bài 13 sẽ học CSS đầy đủ.", en: "rgb(red, green, blue), each 0–255: rgb(0, 0, 0) is black. Style inside a tag is the simplest CSS; full CSS starts in Lesson 13." } }]
        ] }
      ],
      giang: [["Property, colon, value, semicolon. Say it with me.", "Đặc tính, hai chấm, giá trị, chấm phẩy. Nhắc lại cùng thầy."]],
      hoiGV: [["Style 1 is red, Tahoma, 15px, underlined; style 2 is rgb(255, 0, 0), Tahoma, 10px. Same or different?", "Kiểu 1 đỏ, Tahoma, 15px, gạch chân; kiểu 2 rgb(255, 0, 0), Tahoma, 10px. Giống, khác gì?", "Giống: cùng màu đỏ, cùng phông. Khác: kiểu 1 to hơn và gạch chân."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Kiểm tra thuộc tính style (Python)", en: "Style attribute checker (Python)" },
      khoi: [
        { p: { vi: "Gõ phần giá trị của style. Chương trình tách theo dấu ; rồi kiểm tra dấu :, đơn vị của font-size và giá trị text-align. Không lỗi thì in thẻ p hoàn chỉnh.", en: "Type the style value. The program splits it at ; and checks the colon, the font-size unit and the text-align value. With no errors it prints a complete p tag." } },
        { py: "# Check a style attribute value, e.g. color: red; font-size: 20px\nknown = {\"color\", \"font-family\", \"font-size\", \"text-align\", \"text-decoration\", \"background-color\"}\naligns = {\"left\", \"right\", \"center\", \"justify\"}\nstyle = input(\"style = \")\nif any(q in style for q in \"“”\"):\n    print(\"ERROR: curly quotes - use straight quotes \\\"\")\nerrors = 0\nfor part in style.split(\";\"):\n    part = part.strip().strip('\"')\n    if not part:\n        continue\n    if \":\" not in part:\n        sign = \"=\" if \"=\" in part else \"nothing\"\n        print(\"ERROR in '\" + part + \"': use : between property and value (found \" + sign + \")\")\n        errors += 1\n        continue\n    prop, value = [x.strip() for x in part.split(\":\", 1)]\n    if prop not in known:\n        print(\"WARNING: '\" + prop + \"' is not one of the properties in this lesson\")\n    elif prop == \"font-size\" and value.replace(\".\", \"\").isdigit():\n        print(\"ERROR: font-size: \" + value + \" needs a unit, e.g. \" + value + \"px\")\n        errors += 1\n    elif prop == \"text-align\" and value not in aligns:\n        print(\"ERROR: text-align must be left, right, center or justify\")\n        errors += 1\n    else:\n        print(\"OK  \" + prop + \" -> \" + value)\nprint(\"Errors:\", errors)\nif errors == 0:\n    print('<p style=\"' + style.strip().strip('\"') + '\">Your text</p>')", vao: "color = red; font-size: 20; text-align: middle" },
        { p: { vi: "Sửa ba lỗi trong ví dụ cho đến khi chương trình in ra thẻ p.", en: "Fix the three errors in the example until the program prints the p tag." } }
      ],
      giang: [["Three errors: an equals sign, a missing unit and a wrong value.", "Ba lỗi: dấu bằng, thiếu đơn vị và giá trị sai."]],
      lenh: [["Fix the style so that Errors is 0.", "Sửa style để Errors bằng 0."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 4. Thực hành · Bước 1", en: "Period 2 · 4. Practice · Step 1" },
      tieu: { vi: "Nhiệm vụ: trình bày văn bản như Hình 8.3", en: "Task: lay out the text as in Figure 8.3" },
      khoi: [
        { cot: [
          [{ hinh: "tin12-bai08/tin12-h08-3.svg", alt: "Văn bản cần trình bày: Nước và sự sống", chu: { vi: "Hình 8.3. Văn bản cần trình bày", en: "Figure 8.3. The text to lay out" } }],
          [{ bang: {
            dau: [{ vi: "Thành phần", en: "Part" }, { vi: "Thẻ dùng", en: "Tag" }],
            hang: [
              [{ vi: "Nước và sự sống (tiêu đề lớn)", en: "Water and life (big heading)" }, "<h2>"],
              [{ vi: "Môn Hoá học – Lớp 12A1", en: "Chemistry – Class 12A1" }, "<h3>"],
              [{ vi: "Ba dòng còn lại (một đoạn)", en: "The other three lines (one paragraph)" }, "<p>, <br>"],
              [{ vi: "Nước, H2O in đậm", en: "Water, H2O in bold" }, "<b>"],
              [{ vi: "Số 2 trong H2O", en: "The 2 in H2O" }, "<sub>"],
              [{ vi: "Câu về giọt nước in nghiêng", en: "The water-drop sentence in italics" }, "<i>"],
              [{ vi: "Số 21 trong 10 mũ 21", en: "The 21 in 10 to the power 21" }, "<sup>"],
              [{ vi: "Hãy tiết kiệm nước! màu đỏ", en: "Save water! in red" }, "<span style=\"color: red\">"]
            ] } }]
        ] }
      ],
      giang: [["First analyse: which part needs which tag?", "Phân tích trước: phần nào cần thẻ nào?"]],
      lenh: [["Pairs: fill in the tag for each part before you code.", "Cặp đôi: điền thẻ cho từng phần trước khi viết mã."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 4. Thực hành · Bước 2, 3", en: "Period 2 · 4. Practice · Steps 2 and 3" },
      tieu: { vi: "Viết mã thuchanh-bai8.html, lưu và xem", en: "Write thuchanh-bai8.html, save it and view it" },
      khoi: [
        { ma: "<body>\n  <h2>Nước và sự sống</h2>\n  <h3>Môn Hoá học – Lớp 12A1</h3>\n  <p><b>Nước</b> có công thức hoá học là <b>H<sub>2</sub>O</b>,\n  gồm hai nguyên tử hiđro và một nguyên tử oxi.<br>\n  <i>Một giọt nước nhỏ chứa khoảng 1,7 × 10<sup>21</sup> phân tử nước.</i><br>\n  <span style=\"color: red\">Hãy tiết kiệm nước!</span></p>\n</body>" },
        { so: [
          { vi: "Gõ đủ khung tệp (DOCTYPE, head có meta charset và title) rồi phần body như trên.", en: "Type the full skeleton (DOCTYPE, head with meta charset and title), then the body above." },
          { vi: "Lưu đuôi .html, bảng mã UTF-8; mở bằng trình duyệt, so với Hình 8.3, sửa đến khi giống.", en: "Save as .html with UTF-8; open it in a browser, compare with Figure 8.3 and fix until it matches." }
        ] }
      ],
      giang: [["Save, then press F5 in the browser every time you change the code.", "Lưu rồi nhấn F5 ở trình duyệt mỗi lần sửa mã."]],
      lenh: [["Make your page match Figure 8.3.", "Làm cho trang của em giống Hình 8.3."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Lỗi thường gặp – Luyện tập", en: "Period 2 · Common mistakes and practice" },
      tieu: { vi: "Lỗi thường gặp và luyện tập", en: "Common mistakes and practice" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Xuống dòng trong mã mà không dùng `<br>`: vẫn hiện liền một dòng.", en: "New line in the code without `<br>`: still shown on one line." },
            { vi: "Viết `</br>`: br là thẻ đơn.", en: "Writing `</br>`: br is a single tag." },
            { vi: "Style sai: `color = red`, quên `;`, dùng nháy cong “ ”.", en: "Wrong style: `color = red`, missing `;`, curly quotes “ ”." },
            { vi: "Thiếu đơn vị: `font-size: 20` phải là `20px`.", en: "Missing unit: `font-size: 20` must be `20px`." },
            { vi: "Dùng sup cho H2O: chỉ số hoá học là sub.", en: "Using sup for H2O: chemical numbers use sub." }
          ] }],
          [{ p: { vi: "**Luyện tập:** trình bày bằng HTML (tiêu đề Phương trình bậc hai; số mũ dùng sup; biệt thức in đậm; câu cuối in nghiêng):", en: "**Practice:** write this in HTML (heading Quadratic equations; powers with sup; discriminant in bold; last sentence in italics):" } },
          { kq: "Phuong trinh ax2 + bx + c = 0 (a ≠ 0)\nco biet thuc Δ = b2 − 4ac.\nNeu Δ > 0 thi phuong trinh co hai nghiem phan biet." },
          { p: { vi: "Dấu > trong nội dung nên viết `&gt;`.", en: "Write > in content as `&gt;`." } }]
        ] }
      ],
      giang: [["Check your code against this list first.", "So mã của em với danh sách này trước."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "HTML có mấy mức tiêu đề? Mức nào to nhất?", en: "How many heading levels? Which is biggest?" }, dap: { vi: "6 mức, h1 to nhất.", en: "6 levels; h1 is biggest." } },
          { cau: { vi: "p và br khác nhau thế nào?", en: "How are p and br different?" }, dap: { vi: "p tạo đoạn mới (thẻ đôi); br chỉ xuống dòng trong đoạn (thẻ đơn).", en: "p makes a new paragraph (paired); br only breaks the line (single)." } },
          { cau: { vi: "Mã nào cho a mũ 3?", en: "Which code gives a to the power 3?" }, chon: [{ vi: "a<sub>3</sub>", en: "a<sub>3</sub>" }, { vi: "a<sup>3</sup>", en: "a<sup>3</sup>" }, { vi: "a<b>3</b>", en: "a<b>3</b>" }], dung: 1, dap: { vi: "a<sup>3</sup>.", en: "a<sup>3</sup>." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "div và span khác nhau thế nào?", en: "How are div and span different?" }, dap: { vi: "div là khối, bắt đầu dòng mới; span nằm trong dòng.", en: "div is a block on a new line; span stays inside the line." } },
          { cau: { vi: "Viết thẻ p chữ xanh lá, 16px, căn phải.", en: "Write a p tag: green, 16px, aligned right." }, dap: { vi: "<p style=\"color: green; font-size: 16px; text-align: right\">", en: "<p style=\"color: green; font-size: 16px; text-align: right\">" } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "STYLE", hang: [
          { dap: "SUB", vt: 0, goiY: { vi: "Thẻ chỉ số dưới.", en: "The subscript tag." } },
          { dap: "CENTER", vt: 3, goiY: { vi: "Giá trị căn giữa của text-align.", en: "The middle value of text-align." } },
          { dap: "YELLOW", vt: 0, goiY: { vi: "Màu vàng, một giá trị của color.", en: "A colour name: the colour of the sun." } },
          { dap: "BOLD", vt: 2, goiY: { vi: "Chữ đậm.", en: "Thick, dark letters." } },
          { dap: "HEADING", vt: 1, goiY: { vi: "Tiêu đề h1–h6.", en: "h1 to h6." } }
        ], loiKet: { vi: "STYLE – thuộc tính đặt màu, phông, cỡ chữ, căn lề.", en: "STYLE – the attribute for colour, font, size and alignment." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Thuộc tính: `tên=\"giá trị\"` trong thẻ bắt đầu; nhiều thuộc tính cách nhau dấu cách.", en: "Attributes: `name=\"value\"` in the opening tag; separate several with spaces." },
          { vi: "Tiêu đề h1–h6; đoạn p; khối div, span; xuống dòng br; kẻ ngang hr. Kiểu chữ: b, strong, i, em, u, del, mark, small, sub, sup.", en: "Headings h1–h6; paragraph p; blocks div, span; line break br; line hr. Text styles: b, strong, i, em, u, del, mark, small, sub, sup." },
          { vi: "style: color, font-family, font-size, text-align, text-decoration; các cặp cách nhau dấu ;.", en: "style: color, font-family, font-size, text-align, text-decoration; pairs separated by ;." }
        ] },
        { so: [
          { vi: "Trình bày bài thơ Sóng: tên bài căn giữa, xanh lam, 28px; Xuân Quỳnh căn giữa, nghiêng, 14px; hai câu thơ đầu căn giữa, mỗi câu một dòng.", en: "Format the poem Song: title centred, blue, 28px; Xuan Quynh centred, italic, 14px; the first two lines centred, one per line." },
          { vi: "Làm đề luyện tập Bài 8 trên Góc Lý Tin.", en: "Do the Lesson 8 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 9. Tạo danh sách, bảng.", en: "Prepare for Lesson 9. Making lists and tables." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 9. Tạo danh sách, bảng.", en: "See you in Lesson 9. Making lists and tables." } }],
      giang: [["Thank you, everyone. Make your pages beautiful!", "Cảm ơn cả lớp. Hãy làm trang web thật đẹp!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Which layout is easier to read? Why?", "Cách trình bày nào dễ đọc hơn? Vì sao?", "Layout 2, because it has headings and paragraphs (có tiêu đề, đoạn văn)."]]}, "7": {"g": [["Attributes are written inside the opening tag, as name equals value.", "Thuộc tính viết trong thẻ mở, dạng tên = giá trị."]], "t": [["attribute", "/ˈætrɪbjuːt/", "thuộc tính"], ["value", "/ˈvæljuː/", "giá trị"]]}, "8": {"g": [["h1 is the biggest heading and h6 is the smallest.", "h1 là tiêu đề lớn nhất, h6 nhỏ nhất."], ["The p tag makes a paragraph; br makes a new line.", "Thẻ p tạo đoạn văn; br xuống dòng."]], "t": [["heading", "/ˈhedɪŋ/", "tiêu đề"], ["paragraph", "/ˈpærəɡrɑːf/", "đoạn văn"]]}, "9": {"q": [["Which tag do you use to write H2O correctly?", "Dùng thẻ nào để viết đúng H₂O?", "sub (chỉ số dưới)."]], "t": [["bold", "/bəʊld/", "in đậm"], ["italic", "/ɪˈtælɪk/", "in nghiêng"], ["subscript", "/ˈsʌbskrɪpt/", "chỉ số dưới"], ["superscript", "/ˈsuːpəskrɪpt/", "chỉ số trên"]]}, "10": {"m": "Cho HS nhập công thức Vật lí, Hoá học đang học (v^2, H_2SO_4) để thấy liên môn."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["The style attribute changes colour, size and font of text.", "Thuộc tính style đổi màu, cỡ và phông chữ."]], "t": [["font size", "/fɒnt saɪz/", "cỡ chữ"], ["font family", "/fɒnt ˈfæməli/", "phông chữ"]], "q": [["What is wrong with style=\"color red\"?", "style=\"color red\" sai ở đâu?", "Missing the colon: color: red (thiếu dấu hai chấm)."]]}, "13": {"m": "Cho HS cố ý quên dấu ; hoặc : để thấy chương trình chỉ lỗi."}, "14": {"l": [["Look at the figure and plan which tag you need for each line.", "Nhìn hình và lên kế hoạch thẻ cần dùng cho từng dòng."]]}, "15": {"l": [["Type the code, save it and open it in your browser.", "Gõ mã, lưu và mở bằng trình duyệt."]], "m": "HS xong sớm đổi màu, cỡ chữ theo ý thích và chụp màn hình nộp."}, "16": {"q": [["Why is the text still on one line although you pressed Enter in the code?", "Vì sao chữ vẫn một dòng dù đã Enter trong mã?", "The browser ignores new lines; use br or p (trình duyệt bỏ qua xuống dòng)."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Where do you write attributes in HTML?", "Thuộc tính viết ở đâu trong HTML?", "Inside the opening tag."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
