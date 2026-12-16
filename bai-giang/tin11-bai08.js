/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT tr.39–42 (qua trang tóm tắt tin-hoc/tin11-bai08.html; đường dẫn Gmail và Facebook theo trang trợ giúp
   chính thức, trang tóm tắt kiểm 08/12/2026). Chưa đối chiếu với tệp PowerPoint Bài 8 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT, chỉ mô tả việc làm; slide 16 (AI trong
   thư điện tử và mạng xã hội) là mở rộng ngoài SGK. Phần Facebook: chỉ học sinh đủ 13 tuổi, có tài khoản và được gia đình đồng ý
   mới làm; các em khác quan sát thầy làm mẫu. Fanpage lớp nên để thầy (hoặc GVCN) làm quản trị.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai08/. */
window.BAI_GIANG = {
  ma: "tin11-bai08",
  tieuDe: { vi: "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội", en: "Lesson 8. Advanced practice with email and social networks" },
  tomTat: "../tin-hoc/tin11-bai08.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab with Internet, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Tài khoản Gmail và Facebook của giáo viên để làm mẫu.", en: "The teacher's Gmail and Facebook accounts for demonstrations." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 8 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 8 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Tài khoản Gmail; tài khoản Facebook nếu đủ tuổi và được gia đình đồng ý.", en: "A Gmail account; a Facebook account if old enough and allowed by family." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 8 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và giao diện Gmail tiếng Anh (Inbox, Labels, Create new label, Important). Lớp khá: Mức 3 – nhóm viết lời giới thiệu Fanpage lớp bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 8 in English. New classes: Level 1 – only the word list and Gmail in English (Inbox, Labels, Create new label, Important). Stronger classes: Level 3 – groups write the class Page bio in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 8 và giao diện tiếng Anh của Gmail, Facebook; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "inbox", am: "/ˈɪnbɒks/", nghia: "hộp thư đến", cau: "New emails appear in your inbox." },
        { tu: "importance marker", am: "/ɪmˈpɔːtns ˈmɑːkə(r)/", nghia: "dấu quan trọng", cau: "Gmail adds a yellow importance marker to important emails." },
        { tu: "label", am: "/ˈleɪbl/", nghia: "nhãn", cau: "I put the label School on all my homework emails." },
        { tu: "folder", am: "/ˈfəʊldə(r)/", nghia: "thư mục", cau: "A label is different from a folder." },
        { tu: "Page (fanpage)", am: "/peɪdʒ/", nghia: "trang (Fanpage)", cau: "Our class Page shares photos of school events." },
        { tu: "privacy", am: "/ˈprɪvəsi/", nghia: "quyền riêng tư", cau: "Check your privacy settings before you post." },
        { tu: "audience", am: "/ˈɔːdiəns/", nghia: "đối tượng (người xem)", cau: "Choose Friends as the audience for this post." },
        { tu: "tag", am: "/tæɡ/", nghia: "gắn thẻ", cau: "Ask your friends before you tag them in a photo." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả cách sắp xếp thư", en: "Describing how to organise email" }, mau: ["I created a label called Class 11A and added it to five emails.", "When I delete an email, it disappears from every label."] },
          { chucNang: { vi: "Giới thiệu một trang", en: "Introducing a Page" }, mau: ["This Page shares news, photos and events of class 11A.", "Follow our Page to get updates about school activities."] },
          { chucNang: { vi: "Nói về quyền riêng tư", en: "Talking about privacy" }, mau: ["Only my friends can see my future posts.", "I review posts I am tagged in before they appear on my profile."] }
        ],
        through: { vi: "Học sinh nói và viết tiếng Anh khi dùng Gmail tiếng Anh, khi viết tiểu sử cho Fanpage lớp, khi giải thích các lựa chọn quyền riêng tư và khi đọc kết quả chương trình mô phỏng nhãn.", en: "Ss speak and write English when they use Gmail in English, write the class Page bio, explain privacy options and read the output of the label simulation." }
      },
      c4: {
        content: { vi: "Dấu quan trọng và nhãn trong Gmail; tạo Fanpage trên Facebook; cài đặt người xem bài viết, trang cá nhân và gắn thẻ.", en: "Importance markers and labels in Gmail; creating a Facebook Page; setting post audience, profile and tagging." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả cách sắp xếp thư, giới thiệu trang, nói về quyền riêng tư.", en: "Use the frames in b) to describe organising email, introduce a Page and talk about privacy." },
        cognition: { vi: "Phân biệt nhãn và thư mục; chọn đối tượng người xem phù hợp từng bài; dự đoán hệ quả của mỗi cài đặt.", en: "Tell labels and folders apart; choose a suitable audience for each post; predict the result of each setting." },
        culture: { vi: "Ứng xử văn minh trên mạng; xin phép trước khi đăng ảnh, gắn thẻ bạn; bảo vệ thông tin cá nhân; tuân thủ quy định độ tuổi của mạng xã hội.", en: "Behave politely online; ask before posting photos or tagging friends; protect personal information; follow social networks' age rules." }
      },
      phieu: {
        tomTat: [
          "Gmail marks important emails with a yellow importance marker; click it to change, and search is:important to list them all.",
          "Labels sort emails by topic; one email can have several labels. A label is not a folder: deleting an email removes it from every label.",
          "A Facebook Page helps organisations promote their image, brand and products; create it from Pages → Create Page.",
          "Privacy settings let you choose who sees your posts (Public, Friends, Friends except…, Specific friends, Only me) and control your profile and tagging. Always test your settings."
        ],
        viDu: {
          de: "Find all emails from your English club quickly in future.",
          buoc: [
            "Step 1 – Next to Labels in the left column, click + (Create new label), type English Club and click Create.",
            "Step 2 – Tick the club's emails, click the Labels icon and choose English Club.",
            "Step 3 – Next time, click English Club in the left column or search label:english-club."
          ]
        },
        cau: [
          { loai: "chon", de: "Which search shows all important emails in Gmail?", chon: ["is: important", "is:important", "label:important ", "+important"], dung: 1, dap: "B. is:important (no space)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["label", "nhãn"], ["audience", "đối tượng người xem"], ["tag", "gắn thẻ"], ["privacy", "quyền riêng tư"]], dap: "1 – nhãn; 2 – đối tượng người xem; 3 – gắn thẻ; 4 – quyền riêng tư." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "One email can have more than one label.", dung: true }, { en: "If you delete an email, it stays in its labels.", dung: false }, { en: "Only me means nobody else can see the post.", dung: true }, { en: "Pages are only for famous people.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "You have 120 emails. 35 have the label School, 20 have Club, and 8 of them have both. How many emails have at least one of these labels?", dap: "35 + 20 − 8 = 47 emails." },
          { loai: "giaiThich", de: "Explain in English why you should turn on tag review.", dap: "So that posts I am tagged in only appear on my profile after I approve them, which protects my privacy." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 8, tr.39–42."
      },
      danhGia: {
        vatLi: [
          { vi: "Đổi được dấu quan trọng, tìm được is:important.", en: "Changes the importance marker and searches is:important." },
          { vi: "Tạo, gán, sửa, xoá được nhãn; giải thích được nhãn khác thư mục.", en: "Creates, applies, edits and deletes labels; explains how labels differ from folders." },
          { vi: "Nêu được các bước tạo Fanpage; thiết lập và kiểm thử được quyền riêng tư.", en: "States the steps to create a Page; sets and tests privacy settings." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng label, audience, tag trong câu.", en: "Uses label, audience and tag correctly in sentences." },
          { vi: "Viết được tiểu sử ngắn cho trang bằng tiếng Anh.", en: "Writes a short Page bio in English." }
        ],
        exit: [
          { vi: "Viết một câu tiếng Anh nói nhãn khác thư mục thế nào.", en: "Write one English sentence about how a label differs from a folder." },
          { vi: "Chọn đối tượng người xem cho một bài viết về sinh nhật bạn và giải thích.", en: "Choose an audience for a post about a friend's birthday and explain why." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: tìm lại thư cũ bằng cách nào?", en: "Warm-up: how can we find old emails?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu cách tìm lại thư đã nhận.", en: "Know the objectives; meet the key words; suggest ways to find old emails." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Danh sách cách tìm lại thư; kết quả ghép thẻ.", en: "A list of ways to find emails; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["How do you find an email from last month?", "Em tìm lại thư tháng trước bằng cách nào?"]] },
          thucHien: { vi: "Nhóm thảo luận; chơi ghép thẻ.", en: "Groups discuss; they play the matching game.", noi: [["Share your ideas in your group.", "Chia sẻ ý kiến trong nhóm."]] },
          baoCao: { vi: "Nhóm nêu cách tìm lại thư.", en: "Groups share their ideas.", noi: [["Which way is the fastest?", "Cách nào nhanh nhất?"]] },
          ketLuan: { vi: "GV dẫn vào bài: dấu quan trọng và nhãn giúp sắp xếp hộp thư.", en: "T leads in: importance markers and labels help organise the inbox.", noi: [["Let's organise our inboxes.", "Cùng sắp xếp hộp thư."]] }
        } },
      { ten: { vi: "Thực hành 1: đánh dấu và phân loại thư điện tử", en: "Practice 1: marking and sorting email" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Biết dấu quan trọng; tạo, gán, quản lí nhãn trong Gmail.", en: "Know importance markers; create, apply and manage labels in Gmail." },
        noiDung: { vi: "Nhiệm vụ 1, Hình 8.1; nhãn khác thư mục; Nhiệm vụ 2, Hình 8.2; chương trình Python mô phỏng nhãn; Đúng/Sai.", en: "Task 1 and Figure 8.1; labels versus folders; Task 2 and Figure 8.2; a Python label simulation; true/false." },
        sanPham: { vi: "Danh sách thư quan trọng; các nhãn mới được gán thư; kết quả chương trình.", en: "A list of important emails; new labels applied to emails; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu Nhiệm vụ 1 (slide 7), giảng nhãn và thư mục (slide 8), giao Nhiệm vụ 2 (slide 9), giao chạy chương trình (slide 10).", en: "T demonstrates Task 1 (slide 7), explains labels and folders (slide 8), sets Task 2 (slide 9) and the program task (slide 10).", noi: [["Hover over the yellow marker. Why is this email important?", "Di chuột vào dấu vàng: vì sao thư này quan trọng?"]] },
          thucHien: { vi: "HS đổi dấu quan trọng, tìm is:important, tạo hai nhãn và gán cho thư; chạy chương trình.", en: "Ss change markers, search is:important, create two labels and apply them; they run the program.", noi: [["Create a label called School.", "Tạo nhãn tên School."]] },
          baoCao: { vi: "Vài HS trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Some Ss present; the class plays true/false (slide 11).", noi: [["What happens if you delete an email with two labels?", "Xoá thư có hai nhãn thì sao?"]] },
          ketLuan: { vi: "GV chốt: nhãn khác thư mục; xoá thư là xoá khỏi mọi nhãn.", en: "T concludes: labels are not folders; deleting an email removes it from every label.", noi: [["One email, many labels.", "Một thư, nhiều nhãn."]] }
        } },
      { ten: { vi: "Thực hành 2: chức năng nâng cao của mạng xã hội", en: "Practice 2: advanced social network features" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Tạo được Fanpage; cài đặt và kiểm thử quyền riêng tư; dùng AI an toàn.", en: "Create a Page; set and test privacy settings; use AI safely." },
        noiDung: { vi: "Nhiệm vụ 3, Hình 8.3; Nhiệm vụ 4, Hình 8.4, 8.5; AI trong thư điện tử và mạng xã hội.", en: "Task 3 and Figure 8.3; Task 4 and Figures 8.4 and 8.5; AI in email and social networks." },
        sanPham: { vi: "Fanpage lớp (do GV quản trị) hoặc bản nháp tiểu sử; cài đặt quyền riêng tư đã kiểm thử.", en: "The class Page (run by the teacher) or a draft bio; tested privacy settings." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu Fanpage (slide 12), làm mẫu tạo trang (slide 13), giảng đối tượng người xem (slide 14), giao cài đặt trang cá nhân và gắn thẻ (slide 15), bàn về AI (slide 16).", en: "T introduces Pages (slide 12), demonstrates creating one (slide 13), explains audiences (slide 14), sets the profile and tagging task (slide 15) and discusses AI (slide 16).", noi: [["Who should see a post about your family holiday?", "Bài về chuyến đi gia đình nên cho ai xem?"]] },
          thucHien: { vi: "HS đủ điều kiện làm trên tài khoản của mình; HS khác viết tiểu sử trang và chọn cài đặt trên phiếu.", en: "Eligible Ss work on their own accounts; others write a Page bio and choose settings on the worksheet.", noi: [["Turn on tag review and test it with View as.", "Bật xét duyệt thẻ và kiểm thử bằng Chế độ xem."]] },
          baoCao: { vi: "Nhóm giải thích ý nghĩa các lựa chọn ở Hình 8.5.", en: "Groups explain the options in Figure 8.5.", noi: [["This setting means that…", "Cài đặt này có nghĩa là…"]] },
          ketLuan: { vi: "GV chốt: kiểm tra người xem trước khi đăng; xin phép trước khi gắn thẻ; luôn kiểm thử cài đặt.", en: "T concludes: check the audience before posting; ask before tagging; always test settings.", noi: [["Think before you post.", "Nghĩ trước khi đăng."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ PRIVACY.", en: "A 6-box game; the PRIVACY crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá PRIVACY.", en: "Mystery box answers; the keyword PRIVACY." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; luyện tập SGK (tạo thêm nhãn, đăng bài lên Fanpage lớp); chuẩn bị Bài 9.", en: "Key points; textbook practice (more labels, posts on the class Page); preparing for Lesson 9." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 9 (slide 20).", en: "T comments and asks Ss to prepare Lesson 9 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", en: "Topic 2. Storing, searching and exchanging information" },
      tieu: { vi: "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội", en: "Lesson 8. Advanced practice with email and social networks" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we tidy up our inboxes and protect our privacy.", "Chào cả lớp. Hôm nay ta dọn hộp thư và bảo vệ quyền riêng tư."],
        ["Lesson 8: Advanced practice with email and social networks.", "Bài 8: Thực hành nâng cao sử dụng thư điện tử và mạng xã hội."]
      ],
      lenh: [["Open your textbooks to page 39, please.", "Các em mở sách trang 39."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết đánh dấu và phân loại thư điện tử.", en: "Mark and sort emails." },
          { vi: "Khai thác được một số chức năng nâng cao của mạng xã hội: tạo Fanpage, cài đặt quyền riêng tư.", en: "Use some advanced social network features: create a Page, set privacy." },
          { vi: "Mô tả cách sắp xếp thư và các cài đặt quyền riêng tư bằng tiếng Anh.", en: "Describe how to organise email and privacy settings in English." }
        ] }
      ],
      giang: [["By the end of the lesson, you will find any email in seconds.", "Cuối bài, các em tìm được thư bất kì trong vài giây."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Quản lí hộp thư; tạo và quản lí trang trên mạng xã hội; cài đặt quyền riêng tư; ứng xử văn minh trên mạng.", en: "Manage an inbox; create and manage a social media Page; set privacy; behave politely online." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết AI giúp lọc thư rác, gợi ý trả lời, xếp bảng tin; luôn đọc lại trước khi gửi câu trả lời AI gợi ý.", en: "Know that AI filters spam, suggests replies and ranks news feeds; always reread AI-suggested replies before sending." }]
          ] } }
      ],
      giang: [["A tidy inbox and safe privacy settings save you time and trouble.", "Hộp thư gọn gàng và cài đặt riêng tư an toàn giúp tiết kiệm thời gian, tránh rắc rối."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["inbox", "/ˈɪnbɒks/", "hộp thư đến"],
            ["importance marker", "/ɪmˈpɔːtns ˈmɑːkə(r)/", "dấu quan trọng"],
            ["label", "/ˈleɪbl/", "nhãn"],
            ["folder", "/ˈfəʊldə(r)/", "thư mục"],
            ["Page (fanpage)", "/peɪdʒ/", "trang (Fanpage)"],
            ["privacy", "/ˈprɪvəsi/", "quyền riêng tư"],
            ["audience", "/ˈɔːdiəns/", "đối tượng (người xem)"],
            ["tag", "/tæɡ/", "gắn thẻ"]
          ] } }
      ],
      tu: [["label", "/ˈleɪbl/", "nhãn"], ["privacy", "/ˈprɪvəsi/ (UK) · /ˈpraɪvəsi/ (US)", "quyền riêng tư"]],
      giang: [["Label is LAY-bel, not la-BEL.", "Label đọc là LAY-bel."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Tìm lại thư đã nhận bằng cách nào?", en: "How can you find emails you received before?" },
      khoi: [
        { p: { vi: "Thư trong hộp thư đến thường xếp theo thời gian gửi tới. Trao đổi với nhóm: có những cách nào giúp em tìm đọc lại thư đã nhận trước đây?", en: "Emails in the inbox are usually listed by the time they arrived. Discuss in groups: how can you find and reread emails you got before?" } },
        { ds: [
          { vi: "Gõ từ khoá (người gửi, tiêu đề, một từ trong nội dung) vào ô tìm kiếm.", en: "Type keywords (sender, subject, a word in the message) into the search box." },
          { vi: "Đánh dấu thư **quan trọng** hoặc gắn **dấu sao**.", en: "Mark emails as **important** or **star** them." },
          { vi: "Dùng **nhãn** phân loại thư theo chủ đề.", en: "Use **labels** to sort emails by topic." }
        ] }
      ],
      giang: [["Imagine five hundred emails in your inbox. How do you find the one from your teacher?", "Thử tưởng tượng hộp thư có năm trăm thư: tìm thư của thầy cô bằng cách nào?"]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["inbox", "hộp thư đến"],
          ["label", "nhãn"],
          ["folder", "thư mục"],
          ["privacy", "quyền riêng tư"],
          ["audience", "đối tượng người xem"],
          ["tag", "gắn thẻ"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { them: true, phut: 6,
      hd: { vi: "Tiết 1 · 1. Nhiệm vụ 1", en: "Period 1 · 1. Task 1" },
      tieu: { vi: "Nhiệm vụ 1: dấu hiệu thư quan trọng trong Gmail", en: "Task 1: importance markers in Gmail" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai08/tin11-h08-1.svg", alt: "Hộp thư có dấu quan trọng màu vàng", chu: { vi: "Hình 8.1. Thư được đánh dấu quan trọng", en: "Figure 8.1. Emails marked as important" } }],
          [{ p: { vi: "Gmail tự đánh dấu quan trọng (màu vàng) dựa vào: người gửi, tần suất gửi; thư được mở, trả lời; từ khoá hay đọc; thư gắn sao, lưu trữ, xoá…", en: "Gmail marks emails as important (yellow) based on: the sender and how often you email them; emails you open and reply to; keywords you often read; starred, archived or deleted emails…" } },
           { so: [
             { vi: "Di chuột vào dấu vàng để xem **lí do**.", en: "Hover over the yellow marker to see **why**." },
             { vi: "Nháy dấu để đổi **quan trọng / không quan trọng**.", en: "Click the marker to switch **important / not important**." },
             { vi: "Tìm **is:important** (viết liền) để xem tất cả thư quan trọng.", en: "Search **is:important** (no space) to list all important emails." }
           ] }]
        ] },
        { p: { vi: "Không thấy dấu? **Cài đặt → Xem tất cả cài đặt → Hộp thư đến → Dấu quan trọng** → chọn hiển thị → **Lưu thay đổi**.", en: "No markers? **Settings → See all settings → Inbox → Importance markers** → show markers → **Save changes**." } }
      ],
      giang: [["Gmail learns from what you do. You can correct it by clicking the marker.", "Gmail học từ thói quen của em; em sửa được bằng cách nháy vào dấu."]],
      lenh: [["Type is:important and press Enter.", "Gõ is:important rồi nhấn Enter."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. Nhãn", en: "Period 1 · 1. Labels" },
      tieu: { vi: "Nhãn (Label) khác thư mục", en: "Labels are not folders" },
      khoi: [
        { ds: [
          { vi: "Nhãn giúp: **tiết kiệm thời gian** tìm lại thư, **tránh thất lạc** thư cũ, **quản lí** thư từ nhiều địa chỉ dễ hơn.", en: "Labels help you **save time** finding emails, **avoid losing** old emails and **manage** emails from many senders." },
          { vi: "Một thư có thể gắn **nhiều nhãn** cùng lúc, ví dụ vừa “Học tập” vừa “Lớp 11A”.", en: "One email can have **several labels**, for example both “School” and “Class 11A”." },
          { vi: "Thư hiện ở nhiều nhãn nhưng thực chất chỉ là **một thư** → **xoá thư là xoá khỏi mọi nhãn** và hộp thư đến.", en: "It shows under many labels but is really **one email** → **deleting it removes it from every label** and the inbox." }
        ] },
        { bang: {
          dau: [{ vi: "Cách", en: "Method" }, { vi: "Ai làm", en: "Who does it" }, { vi: "Tìm lại", en: "Find again" }],
          hang: [
            [{ vi: "Dấu quan trọng", en: "Importance marker" }, { vi: "Gmail tự động; em đổi được", en: "Gmail, automatically; you can change it" }, "is:important"],
            [{ vi: "Nhãn", en: "Label" }, { vi: "Em tự tạo và gán", en: "You create and apply it" }, { vi: "Nháy nhãn ở cột trái hoặc label:tên-nhãn", en: "Click it in the left column or label:name" }]
          ] } }
      ],
      giang: [
        ["A folder is like a box: one item in one box. A label is like a sticker: one email can have many stickers.", "Thư mục như chiếc hộp: mỗi thứ một hộp. Nhãn như nhãn dán: một thư dán được nhiều nhãn."]
      ],
      hoiGV: [["You delete an email from the inbox. Is it still under the label School?", "Xoá thư ở hộp thư đến, thư còn ở nhãn School không?", "Không, thư bị xoá khỏi mọi nhãn."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · 1. Nhiệm vụ 2", en: "Period 1 · 1. Task 2" },
      tieu: { vi: "Nhiệm vụ 2: tạo và gán nhãn", en: "Task 2: creating and applying labels" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "**Tạo nhãn**: ở cột trái, cạnh chữ **Nhãn** (Labels), nháy **+** → nhập tên → **Tạo** (Create).", en: "**Create a label**: in the left column, next to **Labels**, click **+** → type a name → **Create**." },
            { vi: "**Gán nhãn**: tích ô đầu các thư → nháy biểu tượng **Nhãn** trên thanh công cụ → chọn nhãn.", en: "**Apply a label**: tick the emails → click the **Labels** icon on the toolbar → choose a label." },
            { vi: "**Đổi nhãn**: bỏ tích nhãn cũ, tích nhãn mới → **Áp dụng** (Apply).", en: "**Change a label**: untick the old one, tick the new one → **Apply**." },
            { vi: "**Sửa, xoá nhãn**: di chuột vào tên nhãn → **⋮** → sửa, Màu nhãn hoặc Xoá nhãn.", en: "**Edit or delete**: hover over the label → **⋮** → Edit, Label colour or Remove label." }
          ] }],
          [{ hinh: "tin11-bai08/tin11-h08-2.svg", alt: "Gán nhãn cho thư điện tử", chu: { vi: "Hình 8.2. Gán hoặc thay đổi nhãn cho thư", en: "Figure 8.2. Applying or changing a label" } }]
        ] }
      ],
      giang: [["Create two labels, for example School and Club, and apply them to your emails.", "Tạo hai nhãn, ví dụ School và Club, rồi gán cho các thư."]],
      lenh: [["Click the plus sign next to Labels.", "Nháy dấu cộng cạnh chữ Labels."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: mô phỏng nhãn bằng Python", en: "Hands-on: simulating labels with Python" },
      khoi: [
        { so: [
          { vi: "Mỗi thư có một tập hợp nhãn. Nhập tên một nhãn để xem các thư có nhãn đó.", en: "Each email has a set of labels. Type a label to see its emails." },
          { vi: "Nhập số thứ tự thư cần xoá: thư biến mất khỏi **mọi** nhãn.", en: "Type the number of an email to delete: it disappears from **every** label." }
        ] },
        { py: "thu = {\n    1: (\"Math homework\", {\"School\"}),\n    2: (\"English club meeting\", {\"Club\", \"School\"}),\n    3: (\"Birthday party\", {\"Family\"}),\n    4: (\"Club T-shirt order\", {\"Club\"})\n}\nnhan = input(\"Show label: \")\nprint(\"Before:\", [t for t, n in thu.values() if nhan in n])\nxoa = int(input(\"Delete email number: \"))\ndel thu[xoa]\nprint(\"After: \", [t for t, n in thu.values() if nhan in n])\nprint(\"Label School now has:\", [t for t, n in thu.values() if \"School\" in n])", vao: "Club\n2" }
      ],
      giang: [
        ["Email 2 has two labels. Delete it and it is gone from both Club and School.", "Thư 2 có hai nhãn; xoá đi là mất khỏi cả Club và School."]
      ],
      lenh: [["Click Run.", "Bấm Chạy."], ["Try another label.", "Thử nhãn khác."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Một thư có thể gắn nhiều nhãn.", en: "One email can have several labels.", dung: true },
          { vi: "Xoá thư ở hộp thư đến thì thư vẫn còn trong nhãn.", en: "If you delete an email from the inbox, it stays in its labels.", dung: false, giai: { vi: "Xoá thư là xoá khỏi mọi nhãn.", en: "Deleting removes it from every label." } },
          { vi: "Gõ “is: important” có dấu cách vẫn lọc đúng.", en: "Typing “is: important” with a space works correctly.", dung: false, giai: { vi: "Phải viết liền is:important.", en: "Write is:important with no space." } },
          { vi: "Em có thể đổi trạng thái quan trọng mà Gmail tự đặt.", en: "You can change the importance Gmail set automatically.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Nhiệm vụ 3", en: "Period 2 · 2. Task 3" },
      tieu: { vi: "Fanpage (Trang) trên Facebook", en: "Pages on Facebook" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai08/tin11-h08-3.svg", alt: "Giao diện tạo trang Fanpage", chu: { vi: "Hình 8.3. Giao diện tạo mới một Fanpage", en: "Figure 8.3. Creating a new Page" } }],
          [{ ds: [
            { vi: "**Fanpage** là trang trên Facebook giúp tổ chức, doanh nghiệp **quảng bá** hình ảnh, thương hiệu, sản phẩm.", en: "A **Page** on Facebook helps organisations and businesses **promote** their image, brand and products." },
            { vi: "Nhiệm vụ: tạo Fanpage của lớp để đăng bài viết, ảnh, video, sự kiện của trường, lớp.", en: "Task: create a class Page to post articles, photos, videos and school events." },
            { vi: "Facebook yêu cầu người dùng **từ 13 tuổi** trở lên; em chưa có tài khoản thì quan sát thầy làm mẫu.", en: "Facebook requires users to be **13 or older**; if you have no account, watch the teacher's demo." }
          ] }]
        ] }
      ],
      giang: [["Pages are for organisations: a school, a club, a shop or a class.", "Trang dành cho tổ chức: trường, câu lạc bộ, cửa hàng hay một lớp học."]],
      hoiGV: [["What is the difference between a personal profile and a Page?", "Trang cá nhân khác Fanpage thế nào?", "Trang cá nhân cho một người; Fanpage cho tổ chức, ai cũng theo dõi được."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 2. Nhiệm vụ 3 · Thực hành", en: "Period 2 · 2. Task 3 · Hands-on" },
      tieu: { vi: "Các bước tạo Fanpage của lớp", en: "Steps to create a class Page" },
      khoi: [
        { so: [
          { vi: "Đăng nhập Facebook trên máy tính → **Trang** (Pages) ở cột trái → **Tạo trang** → **Trang công khai** → **Tiếp** → **Bắt đầu**.", en: "Log in on a computer → **Pages** in the left column → **Create Page** → **Public Page** → **Next** → **Get started**." },
          { vi: "Nhập **tên trang** (ví dụ “Lớp 11A – THPT An Thới”), **hạng mục** (Giáo dục), **tiểu sử** (không bắt buộc) → **Tạo Trang**.", en: "Enter the **Page name** (for example “Class 11A – An Thoi High School”), **category** (Education), **bio** (optional) → **Create Page**." },
          { vi: "Thêm ảnh đại diện, ảnh bìa (hoặc **Bỏ qua**) → **Xong**.", en: "Add a profile picture and cover photo (or **Skip**) → **Done**." },
          { vi: "Đăng bài, ảnh; khám phá tính năng quản lí trang.", en: "Post articles and photos; explore the Page management tools." }
        ] },
        { ghiNho: [{ vi: "Trước khi đăng: kiểm tra tin, **xin phép** trước khi đăng ảnh hoặc thông tin của bạn.", en: "Before posting: check the information and **ask permission** before posting friends' photos or details." }] }
      ],
      giang: [["Write the Page bio in English: This Page shares news and events of class 11A.", "Viết tiểu sử trang bằng tiếng Anh: This Page shares news and events of class 11A."]],
      lenh: [["Click Create Page.", "Bấm Create Page."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Nhiệm vụ 4a", en: "Period 2 · 2. Task 4a" },
      tieu: { vi: "Ai được xem bài viết của em?", en: "Who can see your posts?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai08/tin11-h08-4.svg", alt: "Các lựa chọn người xem bài viết", chu: { vi: "Hình 8.4. Các lựa chọn người được xem bài viết", en: "Figure 8.4. Audience options for posts" } }],
          [{ bang: {
            dau: [{ vi: "Lựa chọn", en: "Option" }, { vi: "Ai xem được", en: "Who can see" }],
            hang: [
              [{ vi: "Công khai", en: "Public" }, { vi: "Mọi người, trên hoặc ngoài Facebook", en: "Anyone, on or off Facebook" }],
              [{ vi: "Bạn bè", en: "Friends" }, { vi: "Bạn bè của em", en: "Your friends" }],
              [{ vi: "Bạn bè ngoại trừ…", en: "Friends except…" }, { vi: "Bạn bè, trừ một số người", en: "Friends, except some people" }],
              [{ vi: "Bạn bè cụ thể", en: "Specific friends" }, { vi: "Chỉ một số bạn em chọn", en: "Only friends you choose" }],
              [{ vi: "Chỉ mình tôi", en: "Only me" }, { vi: "Chỉ mình em", en: "Only you" }]
            ] } }]
        ] },
        { p: { vi: "Đường dẫn: ảnh đại diện → **Cài đặt và quyền riêng tư → Kiểm tra quyền riêng tư** (Privacy Checkup). Khi đăng từng bài, có thể chọn người xem ngay dưới tên mình.", en: "Path: profile picture → **Settings & privacy → Privacy Checkup**. For each post, you can choose the audience under your name." } }
      ],
      giang: [["Public means anyone in the world, even people without Facebook.", "Công khai nghĩa là bất kì ai trên thế giới, kể cả người không dùng Facebook."]],
      hoiGV: [["Which audience would you choose for a photo of your new house? Why?", "Ảnh ngôi nhà mới của em nên chọn người xem nào? Vì sao?", "Bạn bè hoặc Bạn bè cụ thể; ảnh có thể lộ địa chỉ nhà."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 2. Nhiệm vụ 4b · Thực hành", en: "Period 2 · 2. Task 4b · Hands-on" },
      tieu: { vi: "Trang cá nhân và gắn thẻ", en: "Profile and tagging" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai08/tin11-h08-5.svg", alt: "Các lựa chọn Trang cá nhân và gắn thẻ", chu: { vi: "Hình 8.5. Trang cá nhân và gắn thẻ", en: "Figure 8.5. Profile and tagging settings" } }],
          [{ p: { vi: "Ảnh đại diện → **Cài đặt và quyền riêng tư → Cài đặt** → **Đối tượng và chế độ hiển thị → Trang cá nhân và gắn thẻ** (Profile and tagging).", en: "Profile picture → **Settings & privacy → Settings** → **Audience and visibility → Profile and tagging**." } },
           { ds: [
             { vi: "**Ai có thể đăng lên trang cá nhân** của em; ai xem được bài người khác đăng.", en: "**Who can post on your profile**; who can see what others post there." },
             { vi: "**Ẩn bình luận** chứa từ thô tục, xúc phạm.", en: "**Hide comments** with rude or offensive words." },
             { vi: "**Xét duyệt bài viết có gắn thẻ em** trước khi hiện trên trang (bật).", en: "**Review posts you are tagged in** before they appear on your profile (turn on)." },
             { vi: "**Chế độ xem** (View as): kiểm thử trang của em hiện ra thế nào với người khác.", en: "**View as**: test how your profile looks to others." }
           ] }]
        ] }
      ],
      giang: [["Turn on tag review, then use View as to test your settings.", "Bật xét duyệt thẻ, rồi dùng Chế độ xem để kiểm thử."]],
      lenh: [["Explain each option to your partner in English.", "Giải thích từng lựa chọn cho bạn bằng tiếng Anh."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI trong thư điện tử và mạng xã hội", en: "AI in email and social networks" },
      khoi: [
        { ds: [
          { vi: "**Lọc thư rác**: AI nhận ra thư rác, thư lừa đảo và đưa vào mục Thư rác.", en: "**Spam filters**: AI spots spam and phishing emails and moves them to Spam." },
          { vi: "**Gợi ý trả lời, viết hộ thư**: tiện nhưng có thể sai giọng, sai ý → **đọc lại trước khi gửi**.", en: "**Suggested replies and AI writing**: handy but may get the tone or meaning wrong → **reread before sending**." },
          { vi: "**Bảng tin** mạng xã hội do AI sắp xếp theo thói quen của em → dễ chỉ thấy một chiều; chủ động tìm nguồn khác.", en: "Social **news feeds** are ranked by AI from your habits → you may see only one side; look for other sources." }
        ] },
        { hoi: { cau: { vi: "AI gợi ý câu trả lời thư của thầy: “Ok.” Em nên làm gì?", en: "AI suggests replying “Ok.” to your teacher's email. What should you do?" }, chon: [{ vi: "Gửi luôn cho nhanh", en: "Send it at once" }, { vi: "Sửa thành câu lịch sự, đầy đủ rồi mới gửi", en: "Edit it into a polite, complete reply before sending" }, { vi: "Không trả lời", en: "Do not reply" }], dung: 1, giai: { vi: "Thư gửi thầy cô cần lịch sự, rõ ràng.", en: "Emails to teachers should be polite and clear." } } }
      ],
      giang: [["AI can help you write, but you are responsible for what you send.", "AI giúp viết, nhưng em chịu trách nhiệm về điều mình gửi đi."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Tìm gì để xem tất cả thư quan trọng?", en: "What do you search to see all important emails?" }, chon: ["is:important", "is: important", "important:all"], dung: 0, dap: { vi: "is:important", en: "is:important" } },
          { cau: { vi: "Nhãn khác thư mục ở điểm nào?", en: "How is a label different from a folder?" }, dap: { vi: "Một thư gắn được nhiều nhãn; xoá thư là xoá khỏi mọi nhãn.", en: "One email can have many labels; deleting it removes it from all of them." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lựa chọn nào chỉ mình em xem được bài?", en: "Which option lets only you see a post?" }, chon: [{ vi: "Công khai", en: "Public" }, { vi: "Bạn bè", en: "Friends" }, { vi: "Chỉ mình tôi", en: "Only me" }], dung: 2, dap: { vi: "Chỉ mình tôi.", en: "Only me." } },
          { cau: { vi: "Fanpage dùng để làm gì?", en: "What is a Page used for?" }, dap: { vi: "Giúp tổ chức, doanh nghiệp quảng bá hình ảnh, thương hiệu, sản phẩm.", en: "To help organisations promote their image, brand and products." } },
          { cau: { vi: "Vì sao nên bật xét duyệt bài viết có gắn thẻ em?", en: "Why turn on review for posts you are tagged in?" }, dap: { vi: "Để bài có gắn thẻ em chỉ hiện trên trang khi em đồng ý.", en: "So tagged posts appear on your profile only after you approve them." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "PRIVACY", hang: [
          { dap: "PUBLIC", vt: 0, goiY: { vi: "Công khai (tiếng Anh): ai cũng xem được.", en: "Anyone can see a post with this audience." } },
          { dap: "FRIENDS", vt: 1, goiY: { vi: "Bạn bè (tiếng Anh, số nhiều).", en: "The people you have connected with on Facebook." } },
          { dap: "IMPORTANT", vt: 0, goiY: { vi: "Gmail đánh dấu thư … bằng dấu màu vàng.", en: "Gmail marks these emails with a yellow marker." } },
          { dap: "VIEW", vt: 0, goiY: { vi: "Chế độ … as để kiểm thử trang cá nhân.", en: "… as – lets you test how others see your profile." } },
          { dap: "AUDIENCE", vt: 0, goiY: { vi: "Đối tượng người xem (tiếng Anh).", en: "The people who can see your post." } },
          { dap: "CATEGORY", vt: 0, goiY: { vi: "Hạng mục (tiếng Anh) khi tạo Fanpage.", en: "Education is one … you can choose for a Page." } },
          { dap: "ONLY", vt: 3, goiY: { vi: "… me – chỉ mình tôi.", en: "… me – nobody else can see the post." } }
        ], loiKet: { vi: "PRIVACY – quyền riêng tư, hãy tự bảo vệ mình trên mạng.", en: "PRIVACY – protect yourself online." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Gmail đánh dấu thư quan trọng màu vàng; nháy để đổi; tìm is:important.", en: "Gmail marks important emails in yellow; click to change; search is:important." },
          { vi: "Nhãn phân loại thư; một thư nhiều nhãn; xoá thư là xoá khỏi mọi nhãn.", en: "Labels sort emails; one email, many labels; deleting removes it from all labels." },
          { vi: "Fanpage quảng bá tổ chức; quyền riêng tư: chọn người xem, trang cá nhân và gắn thẻ, luôn kiểm thử.", en: "Pages promote organisations; privacy: choose the audience, set profile and tagging, always test." }
        ] },
        { so: [
          { vi: "Luyện tập: tạo thêm vài nhãn, sắp xếp lại hộp thư; (nếu đủ tuổi) đăng một bài lên Fanpage lớp và chọn người xem phù hợp.", en: "Practice: create more labels and reorganise your inbox; (if old enough) post on the class Page with a suitable audience." },
          { vi: "Hoàn thành Worksheet 8.", en: "Finish Worksheet 8." },
          { vi: "Chuẩn bị Bài 9. Giao tiếp an toàn trên Internet.", en: "Prepare for Lesson 9. Communicating safely on the Internet." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 9. Giao tiếp an toàn trên Internet.", en: "See you in Lesson 9. Communicating safely on the Internet." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["How do you find an email from last month quickly?", "Làm sao tìm nhanh email tháng trước?", "Use the search box or labels (dùng ô tìm kiếm hoặc nhãn)."]]}, "7": {"g": [["Gmail marks important emails with a yellow marker.", "Gmail đánh dấu email quan trọng bằng dấu vàng."]], "t": [["inbox", "/ˈɪnbɒks/", "hộp thư đến"], ["importance marker", "/ɪmˈpɔːtns ˈmɑːkə/", "dấu quan trọng"]]}, "8": {"g": [["An email can have several labels, but a file can be in only one folder.", "Một email có thể có nhiều nhãn, còn một tệp chỉ nằm trong một thư mục."]], "t": [["label", "/ˈleɪbl/", "nhãn"], ["folder", "/ˈfəʊldə/", "thư mục"]]}, "9": {"l": [["Create a label called School and add it to two emails.", "Tạo nhãn School và gắn cho hai email."]], "m": "HS chưa có Gmail thì làm theo GV trên máy chiếu; nhắc đăng xuất khi dùng máy chung."}, "10": {"q": [["If you search the label School, which emails appear?", "Nếu tìm nhãn School, email nào hiện ra?", "All emails that have the School label."]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["A Facebook Page is for a group, a club or a business, not for one person.", "Trang Facebook dành cho nhóm, câu lạc bộ, doanh nghiệp, không phải cá nhân."]], "t": [["page", "/peɪdʒ/", "trang"], ["profile", "/ˈprəʊfaɪl/", "trang cá nhân"]], "m": "Nhắc quy định Facebook yêu cầu đủ 13 tuổi; chỉ trình chiếu nếu HS chưa có tài khoản."}, "13": {"m": "Không bắt buộc HS tạo trang thật; có thể làm theo nhóm với tài khoản của GV hoặc chỉ mô tả các bước."}, "14": {"g": [["Before you post, choose who can see it: Public, Friends or Only me.", "Trước khi đăng, chọn ai được xem: Công khai, Bạn bè hay Chỉ mình tôi."]], "t": [["audience", "/ˈɔːdiəns/", "người xem"], ["public", "/ˈpʌblɪk/", "công khai"]], "q": [["Who should see a photo of your home address?", "Ai nên xem ảnh có địa chỉ nhà em?", "Nobody in public; keep it private (không công khai)."]]}, "15": {"t": [["tag", "/tæɡ/", "gắn thẻ"]], "m": "Hướng dẫn HS bật duyệt thẻ trước khi hiện trên trang cá nhân."}, "16": {"g": [["AI filters spam and phishing emails, but some still get through.", "AI lọc thư rác và thư lừa đảo, nhưng vẫn có thư lọt qua."]], "t": [["phishing", "/ˈfɪʃɪŋ/", "lừa đảo giả mạo"]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between a label and a folder?", "Nhãn và thư mục khác nhau thế nào?", "An email can have many labels but be in only one folder."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
