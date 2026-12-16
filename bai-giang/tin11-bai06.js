/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 KNTT tr.32–35 (qua trang tóm tắt tin-hoc/tin11-bai06.html; tên nút Google Drive đã cập nhật theo
   Trung tâm trợ giúp Google, trang tóm tắt kiểm 08/12/2026). Chưa đối chiếu với tệp PowerPoint Bài 6 (không tìm thấy trên Drive).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết: 1 tiết lí thuyết, 1 tiết thực hành; PPCT có thể chỉ 1 tiết); slide 3 chưa ghi mã
   năng lực số và AI theo PPCT, chỉ mô tả việc làm; slide 16 (AI trong ổ đĩa trực tuyến, lưu ý quyền riêng tư) là mở rộng ngoài SGK.
   Học sinh dùng tài khoản Google của mình; nếu học sinh dưới tuổi tự lập tài khoản theo quy định của Google thì dùng tài khoản nhà trường cấp.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai06/. */
window.BAI_GIANG = {
  ma: "tin11-bai06",
  tieuDe: { vi: "Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet", en: "Lesson 6. Storing and sharing files on the Internet" },
  tomTat: "../tin-hoc/tin11-bai06.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab with Internet, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Một tệp kế hoạch nhóm mẫu (văn bản) để tải lên và chia sẻ.", en: "A sample group plan file (text document) to upload and share." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 6 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 6 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Tài khoản Google (hoặc tài khoản nhà trường cấp) và địa chỉ thư điện tử của các bạn cùng nhóm.", en: "A Google account (or a school account) and the email addresses of group members." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 6 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và chuyển giao diện Google Drive sang tiếng Anh (New, File upload, Share, Viewer, Commenter, Editor). Lớp khá: Mức 3 – nhóm so sánh hai dịch vụ lưu trữ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 6 in English. New classes: Level 1 – only the word list and Google Drive in English (New, File upload, Share, Viewer, Commenter, Editor). Stronger classes: Level 3 – groups compare two storage services in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 6 và giao diện tiếng Anh của Google Drive; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "cloud storage", am: "/klaʊd ˈstɔːrɪdʒ/", nghia: "lưu trữ đám mây", cau: "Cloud storage keeps your files on servers on the Internet." },
        { tu: "upload", am: "/ˌʌpˈləʊd/", nghia: "tải lên", cau: "Upload the group plan to Google Drive." },
        { tu: "download", am: "/ˌdaʊnˈləʊd/", nghia: "tải xuống", cau: "You can download the file to your laptop at home." },
        { tu: "share", am: "/ʃeə(r)/", nghia: "chia sẻ", cau: "Share the file with every member of your group." },
        { tu: "viewer", am: "/ˈvjuːə(r)/", nghia: "người xem", cau: "A viewer can only open and read the file." },
        { tu: "commenter", am: "/ˈkɒmentə(r)/", nghia: "người nhận xét", cau: "A commenter can read the file and add comments." },
        { tu: "editor", am: "/ˈedɪtə(r)/", nghia: "người chỉnh sửa", cau: "An editor can change, rename and delete the file." },
        { tu: "access", am: "/ˈækses/", nghia: "quyền truy cập", cau: "The owner can remove access at any time." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả quyền", en: "Describing permissions" }, mau: ["A viewer can read the file but cannot change it.", "An editor can do everything, including deleting the file."] },
          { chucNang: { vi: "Hướng dẫn thao tác", en: "Giving instructions" }, mau: ["Click New, then choose File upload.", "Right-click the file, choose Share and type your friend's email address."] },
          { chucNang: { vi: "Nêu ưu, nhược điểm", en: "Giving advantages and disadvantages" }, mau: ["One advantage is that we can open the file anywhere.", "One disadvantage is that we need an Internet connection."] }
        ],
        through: { vi: "Học sinh nói và viết tiếng Anh khi đặt Google Drive sang giao diện tiếng Anh, khi hướng dẫn bạn chia sẻ tệp, khi kiểm tra sự khác nhau giữa các quyền và khi nêu ưu, nhược điểm.", en: "Ss speak and write English when they use Google Drive in English, guide a partner to share a file, test the differences between permissions and give advantages and disadvantages." }
      },
      c4: {
        content: { vi: "Dịch vụ lưu trữ và chia sẻ tệp trên Internet; ổ đĩa trực tuyến: tải lên, tạo và quản lí tệp, thư mục, chia sẻ với ba quyền; thực hành trên Google Drive.", en: "File storage and sharing services on the Internet; online drives: upload, create and manage files and folders, share with three permission levels; practice on Google Drive." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả quyền, hướng dẫn thao tác, nêu ưu và nhược điểm.", en: "Use the frames in b) to describe permissions, give instructions and give advantages and disadvantages." },
        cognition: { vi: "Giải thích vì sao gọi là “lưu trữ đám mây”; chọn quyền phù hợp cho từng người; đánh giá ưu, nhược điểm.", en: "Explain why it is called “cloud storage”; choose the right permission for each person; evaluate advantages and disadvantages." },
        culture: { vi: "Chia sẻ có trách nhiệm: đúng người, đúng quyền; bảo vệ mật khẩu; không tải lên thông tin riêng tư của người khác.", en: "Share responsibly: the right people, the right permission; protect your password; do not upload other people's private information." }
      },
      phieu: {
        tomTat: [
          "Cloud storage services (Google Drive, OneDrive, iCloud, Dropbox) give each user an online drive on servers on the Internet.",
          "On an online drive you can upload files and folders, create and organise them, and often open and edit office files online.",
          "When sharing, the owner chooses a permission: viewer (view only), commenter (view and comment) or editor (the highest: view, comment, edit, delete, rename).",
          "The owner can stop sharing or change the permission at any time."
        ],
        viDu: {
          de: "Share the group plan so that Lan can only read it and Minh can correct it.",
          buoc: [
            "Step 1 – Right-click the file and choose Share.",
            "Step 2 – Type Lan's email address and choose Viewer; type Minh's email address and choose Editor.",
            "Step 3 – Write a short message and click Send; check who has access in the file's details."
          ]
        },
        cau: [
          { loai: "chon", de: "Which permission is the highest?", chon: ["Viewer", "Commenter", "Editor", "Guest"], dung: 2, dap: "C. Editor." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["upload", "tải lên"], ["share", "chia sẻ"], ["commenter", "người nhận xét"], ["access", "quyền truy cập"]], dap: "1 – tải lên; 2 – chia sẻ; 3 – người nhận xét; 4 – quyền truy cập." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Cloud storage needs an Internet connection.", dung: true }, { en: "A commenter can delete the file.", dung: false }, { en: "The owner can change the permission after sharing.", dung: true }, { en: "Free cloud storage has no limit.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A free plan gives 15 GB. Your photos use 9.6 GB and your documents use 2.4 GB. How much space is left?", dap: "15 − (9.6 + 2.4) = 3 GB." },
          { loai: "giaiThich", de: "Explain in English why it is called “cloud storage”.", dap: "Files are kept on the provider's servers somewhere on the Internet; we do not need to know where, and the Internet is often drawn as a cloud." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 6, tr.32–35."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được tính năng của ổ đĩa trực tuyến và giải thích tên gọi “lưu trữ đám mây”.", en: "States the features of an online drive and explains the name “cloud storage”." },
          { vi: "Tải được tệp lên Google Drive và chia sẻ với quyền phù hợp.", en: "Uploads a file to Google Drive and shares it with a suitable permission." },
          { vi: "Kiểm tra, thay đổi, huỷ được việc chia sẻ; nêu được ưu, nhược điểm.", en: "Checks, changes and removes sharing; states advantages and disadvantages." }
        ],
        ngonNgu: [
          { vi: "Dùng đúng viewer, commenter, editor trong câu “… can … but cannot …”.", en: "Uses viewer, commenter and editor correctly in “… can … but cannot …”." },
          { vi: "Hướng dẫn được thao tác bằng câu mệnh lệnh.", en: "Gives instructions with imperative sentences." }
        ],
        exit: [
          { vi: "Viết một câu tiếng Anh nêu điều người nhận xét làm được và không làm được.", en: "Write one English sentence about what a commenter can and cannot do." },
          { vi: "Nêu một ưu điểm và một nhược điểm của lưu trữ đám mây.", en: "Name one advantage and one disadvantage of cloud storage." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: chia sẻ tệp cho cả nhóm bằng cách nào?", en: "Warm-up: how can we share a file with the group?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nêu các cách chia sẻ tệp đã biết.", en: "Know the objectives; meet the key words; list the ways of sharing files you know." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; tình huống kế hoạch nhóm; trò ghép thẻ.", en: "Objectives; the 8-word list; the group plan situation; the matching game." },
        sanPham: { vi: "Danh sách cách chia sẻ; kết quả ghép thẻ.", en: "A list of ways to share; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu tình huống (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), presents the situation (slide 5) and explains the matching game (slide 6).", noi: [["How can you share the group plan with everyone?", "Em chia sẻ kế hoạch nhóm cho mọi người bằng cách nào?"]] },
          thucHien: { vi: "HS đọc từ, thảo luận cặp đôi, chơi ghép thẻ.", en: "Ss read the words, discuss in pairs and play the matching game.", noi: [["List as many ways as you can.", "Liệt kê càng nhiều cách càng tốt."]] },
          baoCao: { vi: "Các cặp nêu cách chia sẻ.", en: "Pairs share their ideas.", noi: [["Which way is the fastest?", "Cách nào nhanh nhất?"]] },
          ketLuan: { vi: "GV dẫn vào bài: ổ đĩa trực tuyến cho cả nhóm làm trên một bản duy nhất.", en: "T leads in: an online drive lets the whole group work on one single copy.", noi: [["Today we learn the last way: an online drive.", "Hôm nay học cách cuối: ổ đĩa trực tuyến."]] }
        } },
      { ten: { vi: "Hình thành kiến thức: ổ đĩa trực tuyến và các quyền chia sẻ", en: "New knowledge: online drives and sharing permissions" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Mô tả tính năng dịch vụ lưu trữ đám mây; phân biệt ba quyền chia sẻ.", en: "Describe cloud storage features; tell the three sharing permissions apart." },
        noiDung: { vi: "Hoạt động 1, Hình 6.1; nhà cung cấp; Hình 6.2 và các tính năng; ba quyền chia sẻ; chương trình Python kiểm tra quyền; Đúng/Sai.", en: "Activity 1 and Figure 6.1; providers; Figure 6.2 and the features; the three permissions; a Python permission checker; true/false." },
        sanPham: { vi: "Mô tả tải lên, tải xuống, chia sẻ; bảng ba quyền; kết quả chương trình.", en: "A description of upload, download and share; the table of three permissions; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 (slide 7), giảng tính năng (slide 8), ba quyền (slide 9), giao chạy chương trình (slide 10).", en: "T sets Activity 1 (slide 7), explains the features (slide 8) and the three permissions (slide 9), and sets the program task (slide 10).", noi: [["Why do we call it cloud storage?", "Vì sao gọi là lưu trữ đám mây?"]] },
          thucHien: { vi: "Nhóm quan sát Hình 6.1, thảo luận; chạy chương trình với các cặp quyền – thao tác khác nhau.", en: "Groups study Figure 6.1 and discuss; they run the program with different permission–action pairs.", noi: [["Try commenter and edit. What happens?", "Thử commenter và edit, kết quả thế nào?"]] },
          baoCao: { vi: "Một nhóm mô tả Hình 6.1; cả lớp chơi Đúng/Sai (slide 11).", en: "One group describes Figure 6.1; the class plays true/false (slide 11).", noi: [["Describe the picture in English.", "Mô tả hình bằng tiếng Anh."]] },
          ketLuan: { vi: "GV chốt tính năng ổ đĩa trực tuyến và ba quyền; chủ sở hữu có thể huỷ hoặc đổi quyền.", en: "T sums up the online drive features and the three permissions; the owner can remove or change them.", noi: [["Give people only the permission they need.", "Chỉ cấp đúng quyền người đó cần."]] }
        } },
      { ten: { vi: "Thực hành: tải lên và chia sẻ tệp trên Google Drive", en: "Practice: uploading and sharing files on Google Drive" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Tải được tệp lên, chia sẻ với quyền khác nhau, kiểm tra và huỷ chia sẻ; dùng AI an toàn trong ổ đĩa.", en: "Upload files, share them with different permissions, check and remove sharing; use AI in the drive safely." },
        noiDung: { vi: "Nhiệm vụ 1 (Hình 6.3, 6.4); Nhiệm vụ 2 (Hình 6.5); kiểm tra, huỷ chia sẻ; ưu, nhược điểm; luyện tập 3 tệp với 3 quyền; AI trong ổ đĩa.", en: "Task 1 (Figures 6.3 and 6.4); Task 2 (Figure 6.5); checking and removing sharing; advantages and disadvantages; practice with 3 files and 3 permissions; AI in the drive." },
        sanPham: { vi: "Tệp trên ổ đĩa của mỗi HS; ba tệp chia sẻ với ba quyền; bảng ưu, nhược điểm.", en: "Files on each student's drive; three files shared with three permissions; a table of advantages and disadvantages." },
        toChuc: {
          chuyenGiao: { vi: "GV làm mẫu Nhiệm vụ 1 (slide 12), Nhiệm vụ 2 (slide 13), kiểm tra và huỷ chia sẻ (slide 14), giao luyện tập (slide 15), bàn về AI (slide 16).", en: "T demonstrates Task 1 (slide 12) and Task 2 (slide 13), shows checking and removing sharing (slide 14), sets the practice (slide 15) and discusses AI (slide 16).", noi: [["Click New, then File upload.", "Bấm Mới (New), rồi Tải tệp lên (File upload)."]] },
          thucHien: { vi: "Cặp đôi tải tệp, chia sẻ tệp A (Người xem), B (Người nhận xét), C (Người chỉnh sửa) cho bạn, bạn mở thử từng tệp.", en: "Pairs upload files and share file A (Viewer), B (Commenter) and C (Editor) with each other; the partner tries each file.", noi: [["Can you edit file A? Why not?", "Em sửa được tệp A không? Vì sao?"]] },
          baoCao: { vi: "Cặp đôi báo cáo sự khác nhau giữa ba quyền; nhóm nêu ưu, nhược điểm.", en: "Pairs report the differences between the permissions; groups give advantages and disadvantages.", noi: [["A viewer can read the file but cannot change it.", "Người xem đọc được nhưng không sửa được."]] },
          ketLuan: { vi: "GV chốt các bước; nhắc huỷ chia sẻ khi không cần, không chia sẻ tệp có thông tin riêng tư.", en: "T sums up the steps; reminds Ss to remove sharing when it is no longer needed and never to share private information.", noi: [["Remove access when the project is finished.", "Xong dự án thì huỷ quyền truy cập."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ CLOUD.", en: "A 6-box game; the CLOUD crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá CLOUD.", en: "Mystery box answers; the keyword CLOUD." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; vận dụng: so sánh hai dịch vụ lưu trữ khác; chuẩn bị Bài 7.", en: "Key points; application: compare two other storage services; preparing for Lesson 7." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 7 (slide 20).", en: "T comments and asks Ss to prepare Lesson 7 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", en: "Topic 2. Storing, searching and exchanging information" },
      tieu: { vi: "Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet", en: "Lesson 6. Storing and sharing files on the Internet" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today our files go up into the cloud.", "Chào cả lớp. Hôm nay tệp của chúng ta bay lên “đám mây”."],
        ["Lesson 6: Storing and sharing files on the Internet.", "Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet."]
      ],
      lenh: [["Open your textbooks to page 32, please.", "Các em mở sách trang 32."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Sử dụng được một số công cụ trực tuyến như Google Drive, Dropbox,… để lưu trữ và chia sẻ tệp tin.", en: "Use online tools such as Google Drive or Dropbox to store and share files." },
          { vi: "Chọn đúng quyền chia sẻ: người xem, người nhận xét, người chỉnh sửa.", en: "Choose the right sharing permission: viewer, commenter or editor." },
          { vi: "Mô tả quyền và hướng dẫn thao tác bằng tiếng Anh.", en: "Describe permissions and give instructions in English." }
        ] }
      ],
      giang: [["By the end of the lesson, your whole group will work on one shared file.", "Cuối bài, cả nhóm sẽ cùng làm trên một tệp chung."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Lưu trữ, sắp xếp và chia sẻ tệp trên ổ đĩa trực tuyến; cấp quyền đúng mức; bảo vệ tài khoản.", en: "Store, organise and share files on an online drive; give the right permission; protect your account." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết ổ đĩa trực tuyến có trợ lí AI tóm tắt, tìm tệp; cân nhắc quyền riêng tư trước khi cho AI đọc tệp.", en: "Know that online drives have AI assistants to summarise and find files; think about privacy before letting AI read your files." }]
          ] } }
      ],
      giang: [["Sharing is easy, so sharing responsibly is important.", "Chia sẻ thì dễ, nên chia sẻ có trách nhiệm càng quan trọng."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["cloud storage", "/klaʊd ˈstɔːrɪdʒ/", "lưu trữ đám mây"],
            ["upload", "/ˌʌpˈləʊd/", "tải lên"],
            ["download", "/ˌdaʊnˈləʊd/", "tải xuống"],
            ["share", "/ʃeə(r)/", "chia sẻ"],
            ["viewer", "/ˈvjuːə(r)/", "người xem"],
            ["commenter", "/ˈkɒmentə(r)/", "người nhận xét"],
            ["editor", "/ˈedɪtə(r)/", "người chỉnh sửa"],
            ["access", "/ˈækses/", "quyền truy cập"]
          ] } }
      ],
      tu: [["owner", "/ˈəʊnə(r)/", "chủ sở hữu"], ["online drive", "/ˌɒnlaɪn ˈdraɪv/", "ổ đĩa trực tuyến"]],
      giang: [["Upload means up to the Internet; download means down to your device.", "Upload là đưa lên Internet; download là lấy về thiết bị."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Chia sẻ kế hoạch nhóm bằng cách nào?", en: "How can we share the group plan?" },
      khoi: [
        { p: { vi: "Em lập kế hoạch và phân công cho cả nhóm, lưu trong một tệp văn bản. Có những cách nào để chia sẻ tệp này cho các bạn?", en: "You write the group's plan and task list in a text file. What are the ways to share this file with your group?" } },
        { ds: [
          { vi: "In ra giấy; chép vào USB; gửi thư điện tử kèm tệp; gửi qua ứng dụng nhắn tin.", en: "Print it; copy it to a USB stick; email it as an attachment; send it in a messaging app." },
          { vi: "Tải lên **ổ đĩa trực tuyến** rồi chia sẻ: cả nhóm cùng xem, nhận xét, sửa trên **một bản duy nhất**.", en: "Upload it to an **online drive** and share it: the whole group views, comments and edits **one single copy**." }
        ] }
      ],
      giang: [["With email, each friend gets a different copy. With an online drive, everyone works on the same copy.", "Gửi thư thì mỗi bạn một bản; ổ đĩa trực tuyến thì mọi người làm trên cùng một bản."]],
      hoiGV: [["What problem happens when five friends edit five copies?", "Năm bạn sửa năm bản thì gặp vấn đề gì?", "Khó gộp, không biết bản nào mới nhất."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["upload", "tải lên"],
          ["download", "tải xuống"],
          ["viewer", "người xem"],
          ["editor", "người chỉnh sửa"],
          ["owner", "chủ sở hữu"],
          ["cloud storage", "lưu trữ đám mây"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Lưu trữ và chia sẻ tệp tin trên Internet", en: "Period 1 · 1. Storing and sharing files on the Internet" },
      tieu: { vi: "Hoạt động 1: vì sao gọi là “lưu trữ đám mây”?", en: "Activity 1: why is it called “cloud storage”?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai06/tin11-h06-1.svg", alt: "Điện thoại tải lên, máy xách tay tải xuống, nhiều người chia sẻ", chu: { vi: "Hình 6.1. Dịch vụ lưu trữ và chia sẻ tệp tin trên Internet", en: "Figure 6.1. A file storage and sharing service on the Internet" } }],
          [{ ds: [
            { vi: "**Tải lên** (upload): từ điện thoại đưa tệp lên kho lưu trữ trên Internet.", en: "**Upload**: send a file from a phone to storage on the Internet." },
            { vi: "**Tải xuống** (download): từ máy khác có Internet lấy tệp về.", en: "**Download**: get the file on another device with Internet." },
            { vi: "**Chia sẻ**: nhiều người, nhiều thiết bị cùng truy cập một tệp.", en: "**Share**: many people and devices open the same file." }
          ] },
           { ghiNho: [{ vi: "Dữ liệu nằm trên máy chủ của nhà cung cấp “ở đâu đó” trên Internet, thường vẽ là đám mây → **lưu trữ đám mây**.", en: "Data sits on the provider's servers “somewhere” on the Internet, often drawn as a cloud → **cloud storage**." }] }]
        ] }
      ],
      giang: [
        ["Look at Figure 6.1. Describe what each device is doing.", "Xem Hình 6.1, mô tả mỗi thiết bị đang làm gì."],
        ["You do not need to know where the server is. You only need the Internet.", "Không cần biết máy chủ ở đâu, chỉ cần có Internet."]
      ]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1. Ổ đĩa trực tuyến", en: "Period 1 · 1. Online drives" },
      tieu: { vi: "Nhà cung cấp và tính năng của ổ đĩa trực tuyến", en: "Providers and features of online drives" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai06/tin11-h06-2.svg", alt: "Giao diện Google Drive giản lược", chu: { vi: "Hình 6.2. Giao diện một ổ đĩa trực tuyến", en: "Figure 6.2. An online drive screen" } }],
          [{ p: { vi: "Nhà cung cấp: Google (**Google Drive**), Microsoft (**OneDrive**), Apple (**iCloud**), **Dropbox**.", en: "Providers: Google (**Google Drive**), Microsoft (**OneDrive**), Apple (**iCloud**), **Dropbox**." } },
           { so: [
             { vi: "**Tải tệp, thư mục lên** để lưu trữ và sử dụng.", en: "**Upload files and folders** to store and use them." },
             { vi: "**Tạo mới, quản lí** thư mục và tệp; nhiều dịch vụ cho mở, sửa trực tuyến tệp văn bản, bảng tính, trình chiếu.", en: "**Create and manage** folders and files; many services let you open and edit documents, spreadsheets and slides online." },
             { vi: "**Chia sẻ** thư mục và tệp cho người khác.", en: "**Share** folders and files with other people." }
           ] }]
        ] }
      ],
      giang: [
        ["When you sign up, you get an online space called an online drive.", "Khi đăng kí, em được cấp không gian nhớ gọi là ổ đĩa trực tuyến."],
        ["The best feature is sharing.", "Tính năng nổi bật nhất là chia sẻ."]
      ],
      hoiGV: [["Which online drive does our school use?", "Trường mình đang dùng ổ đĩa trực tuyến nào?", "Tuỳ trường; thường là Google Drive hoặc OneDrive."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1c. Chia sẻ thư mục và tệp", en: "Period 1 · 1c. Sharing folders and files" },
      tieu: { vi: "Ba chế độ chia sẻ", en: "Three sharing permissions" },
      khoi: [
        { bang: {
          dau: [{ vi: "Chế độ (SGK)", en: "Permission (textbook)" }, { vi: "Tên trên Google Drive", en: "Google Drive name" }, { vi: "Được làm gì", en: "Can do" }],
          hang: [
            [{ vi: "Quyền chỉ xem", en: "View only" }, { vi: "Người xem", en: "Viewer" }, { vi: "Chỉ xem", en: "View only" }],
            [{ vi: "Quyền được nhận xét", en: "Comment" }, { vi: "Người nhận xét", en: "Commenter" }, { vi: "Xem và nhận xét", en: "View and comment" }],
            [{ vi: "Quyền chỉnh sửa (cao nhất)", en: "Edit (highest)" }, { vi: "Người chỉnh sửa", en: "Editor" }, { vi: "Xem, nhận xét, sửa, xoá, tạo mới, đổi tên…", en: "View, comment, edit, delete, create, rename…" }]
          ] } },
        { ghiNho: [{ vi: "Chủ sở hữu có thể **huỷ chia sẻ** hoặc **đổi chế độ** bất cứ lúc nào. Chỉ cấp quyền người đó thật sự cần.", en: "The owner can **stop sharing** or **change the permission** at any time. Give only the permission a person really needs." }] }
      ],
      giang: [
        ["A viewer can read the file but cannot change it.", "Người xem đọc được nhưng không sửa được."],
        ["Never give editor rights to someone who only needs to read.", "Đừng cấp quyền chỉnh sửa cho người chỉ cần đọc."]
      ],
      hoiGV: [["Your teacher wants to give feedback on your essay but not change it. Which permission?", "Thầy muốn góp ý bài luận nhưng không sửa, cấp quyền nào?", "Người nhận xét (Commenter)."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: kiểm tra quyền bằng Python", en: "Hands-on: checking permissions with Python" },
      khoi: [
        { so: [
          { vi: "Nhập một quyền: viewer, commenter hoặc editor.", en: "Type a permission: viewer, commenter or editor." },
          { vi: "Nhập một thao tác: view, comment, edit, rename hoặc delete.", en: "Type an action: view, comment, edit, rename or delete." },
          { vi: "Chương trình cho biết có được phép không. Thử ít nhất ba cặp.", en: "The program says whether it is allowed. Try at least three pairs." }
        ] },
        { py: "quyen = {\n    \"viewer\": [\"view\"],\n    \"commenter\": [\"view\", \"comment\"],\n    \"editor\": [\"view\", \"comment\", \"edit\", \"rename\", \"delete\"]\n}\nvai_tro = input(\"Permission: \").strip().lower()\nthao_tac = input(\"Action: \").strip().lower()\nif thao_tac in quyen.get(vai_tro, []):\n    print(\"Allowed: a\", vai_tro, \"can\", thao_tac)\nelse:\n    print(\"Not allowed: a\", vai_tro, \"cannot\", thao_tac)", vao: "commenter\nedit" }
      ],
      giang: [
        ["The program uses a dictionary: each permission has a list of allowed actions.", "Chương trình dùng từ điển: mỗi quyền có danh sách thao tác được phép."],
        ["Read the result aloud: a commenter cannot edit.", "Đọc to kết quả: người nhận xét không được sửa."]
      ],
      lenh: [["Click Run.", "Bấm Chạy."], ["Try editor and delete.", "Thử editor và delete."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Dùng lưu trữ đám mây cần có kết nối Internet.", en: "Cloud storage needs an Internet connection.", dung: true },
          { vi: "Người nhận xét có thể xoá tệp.", en: "A commenter can delete the file.", dung: false, giai: { vi: "Chỉ người chỉnh sửa (quyền cao nhất) mới xoá được.", en: "Only an editor (the highest permission) can delete it." } },
          { vi: "Đã chia sẻ rồi thì không thể huỷ.", en: "Once shared, the file can never be unshared.", dung: false, giai: { vi: "Chủ sở hữu huỷ hoặc đổi quyền bất cứ lúc nào.", en: "The owner can remove or change access at any time." } },
          { vi: "OneDrive là dịch vụ lưu trữ trực tuyến của Microsoft.", en: "OneDrive is Microsoft's online storage service.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · 2. Thực hành · Nhiệm vụ 1", en: "Period 2 · 2. Practice · Task 1" },
      tieu: { vi: "Nhiệm vụ 1: tải tệp lên ổ đĩa trực tuyến", en: "Task 1: uploading a file to an online drive" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Mở **drive.google.com**, đăng nhập tài khoản Google.", en: "Open **drive.google.com** and sign in with your Google account." },
            { vi: "Nháy **+ Mới** (New) ở góc trên bên trái.", en: "Click **+ New** at the top left." },
            { vi: "Chọn **Tải tệp lên** (File upload).", en: "Choose **File upload**." },
            { vi: "Trong hộp thoại **Open**, chọn tệp → **Open**. Tệp hiện trên ổ đĩa.", en: "In the **Open** box, choose the file → **Open**. The file appears on the drive." }
          ] },
           { p: { vi: "**Thư mục** (New folder) tạo thư mục mới; **Tải thư mục lên** (Folder upload) tải cả thư mục.", en: "**New folder** creates a folder; **Folder upload** uploads a whole folder." } }],
          [{ hinh: "tin11-bai06/tin11-h06-3.svg", alt: "Bảng lệnh khi nháy + Mới", chu: { vi: "Hình 6.3. Bảng lệnh + Mới", en: "Figure 6.3. The + New menu" } },
           { hinh: "tin11-bai06/tin11-h06-4.svg", alt: "Hộp thoại Open", chu: { vi: "Hình 6.4. Hộp thoại Open", en: "Figure 6.4. The Open dialog box" } }]
        ] }
      ],
      giang: [["Today, let's switch Google Drive to English to practise the words.", "Hôm nay chuyển Google Drive sang tiếng Anh để luyện từ."]],
      lenh: [["Click New, then File upload.", "Bấm New, rồi File upload."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 2. Thực hành · Nhiệm vụ 2", en: "Period 2 · 2. Practice · Task 2" },
      tieu: { vi: "Nhiệm vụ 2: chia sẻ tệp cho các bạn trong nhóm", en: "Task 2: sharing a file with group members" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai06/tin11-h06-5.svg", alt: "Hộp thoại chia sẻ tệp", chu: { vi: "Hình 6.5. Hộp thoại chia sẻ tệp", en: "Figure 6.5. The Share dialog box" } }],
          [{ so: [
            { vi: "Nháy nút phải chuột vào tệp → **Chia sẻ** (Share), hoặc chọn tệp rồi nháy biểu tượng Chia sẻ.", en: "Right-click the file → **Share**, or select it and click the Share icon." },
            { vi: "Nhập địa chỉ thư điện tử của các bạn.", en: "Type your group members' email addresses." },
            { vi: "Chọn quyền: **Người xem / Người nhận xét / Người chỉnh sửa**.", en: "Choose a permission: **Viewer / Commenter / Editor**." },
            { vi: "Tích **Thông báo cho mọi người** (Notify people), viết lời nhắn.", en: "Tick **Notify people** and write a message." },
            { vi: "Nháy **Gửi** (Send) hoặc **Chia sẻ** (Share).", en: "Click **Send** or **Share**." }
          ] }]
        ] }
      ],
      giang: [["Check the email addresses carefully. A wrong address shares the file with a stranger.", "Kiểm tra kĩ địa chỉ thư; sai địa chỉ là chia sẻ cho người lạ."]],
      lenh: [["Right-click the file and choose Share.", "Nháy phải vào tệp, chọn Share."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Kiểm tra, huỷ chia sẻ · Ưu và nhược điểm", en: "Period 2 · Checking and removing sharing · Pros and cons" },
      tieu: { vi: "Ai đang có quyền? Ưu và nhược điểm", en: "Who has access? Advantages and disadvantages" },
      khoi: [
        { ds: [
          { vi: "**Kiểm tra**: nháy phải vào tệp → **Thông tin về tệp → Chi tiết** → **Quản lý quyền truy cập** (Manage access).", en: "**Check**: right-click the file → **File information → Details** → **Manage access**." },
          { vi: "**Huỷ** với một người: mở hộp thoại Chia sẻ, nháy mũi tên cạnh tên → **Xoá quyền truy cập** (Remove access) → **Lưu**.", en: "**Remove** one person: open Share, click the arrow next to the name → **Remove access** → **Save**." }
        ] },
        { bang: {
          dau: [{ vi: "Ưu điểm", en: "Advantages" }, { vi: "Nhược điểm", en: "Disadvantages" }],
          hang: [
            [{ vi: "Không phụ thuộc dung lượng đĩa của máy", en: "Not limited by your computer's disk" }, { vi: "Cần Internet; mạng chậm thì tải chậm", en: "Needs Internet; slow network, slow transfer" }],
            [{ vi: "Truy cập mọi lúc, mọi nơi, nhiều thiết bị", en: "Access anytime, anywhere, on many devices" }, { vi: "Dung lượng miễn phí có giới hạn", en: "Free space is limited" }],
            [{ vi: "Máy hỏng, mất USB vẫn còn dữ liệu", en: "Data survives a broken computer or lost USB" }, { vi: "Lộ mật khẩu, chia sẻ nhầm là lộ thông tin", en: "A leaked password or wrong share exposes data" }],
            [{ vi: "Cả nhóm làm trên một tệp", en: "The whole group works on one file" }, { vi: "Người có quyền sửa có thể xoá nhầm", en: "An editor may delete by mistake" }]
          ] } }
      ],
      giang: [["One advantage is that we can open the file anywhere. One disadvantage is that we need the Internet.", "Một ưu điểm là mở tệp ở đâu cũng được; một nhược điểm là cần Internet."]],
      hoiGV: [["How can we reduce the risk of losing information in the cloud?", "Làm sao giảm nguy cơ lộ thông tin trên đám mây?", "Mật khẩu mạnh, xác minh hai bước, cấp quyền đúng mức, huỷ chia sẻ khi không cần."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập · Practice", en: "Period 2 · Practice" },
      tieu: { vi: "Luyện tập: ba tệp, ba quyền", en: "Practice: three files, three permissions" },
      khoi: [
        { so: [
          { vi: "Tải thêm ba tệp khác nhau (văn bản, ảnh, bảng tính) lên ổ đĩa.", en: "Upload three different files (a document, a photo, a spreadsheet)." },
          { vi: "Chia sẻ tệp A cho bạn với quyền **Người xem**, tệp B **Người nhận xét**, tệp C **Người chỉnh sửa**.", en: "Share file A with your partner as **Viewer**, file B as **Commenter** and file C as **Editor**." },
          { vi: "Bạn mở từng tệp, thử nhận xét và sửa; ghi lại kết quả.", en: "Your partner opens each file, tries to comment and edit, and writes down the results." },
          { vi: "Đổi quyền tệp A thành Người nhận xét, rồi huỷ chia sẻ tệp C.", en: "Change file A to Commenter, then remove access to file C." }
        ] },
        { bang: {
          dau: [{ vi: "Tệp", en: "File" }, { vi: "Xem", en: "View" }, { vi: "Nhận xét", en: "Comment" }, { vi: "Sửa", en: "Edit" }],
          hang: [["A (Viewer)", "✓", "✗", "✗"], ["B (Commenter)", "✓", "✓", "✗"], ["C (Editor)", "✓", "✓", "✓"]]
        } }
      ],
      giang: [["Report in English: with file B, I can comment but I cannot edit.", "Báo cáo bằng tiếng Anh: với tệp B, em nhận xét được nhưng không sửa được."]],
      lenh: [["Swap roles after five minutes.", "Sau năm phút thì đổi vai."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Trợ lí AI trong ổ đĩa trực tuyến", en: "AI assistants in online drives" },
      khoi: [
        { ds: [
          { vi: "Nhiều ổ đĩa trực tuyến có trợ lí AI: tóm tắt tài liệu, tìm tệp bằng câu hỏi tự nhiên, gợi ý cách sắp xếp.", en: "Many online drives have AI assistants: summarising documents, finding files with natural questions, suggesting how to organise." },
          { vi: "Trước khi cho AI đọc tệp, tự hỏi: tệp có thông tin riêng tư của mình hay người khác không?", en: "Before letting AI read a file, ask yourself: does it contain private information about me or other people?" },
          { vi: "Bản tóm tắt của AI có thể thiếu hoặc sai → đọc lại tài liệu gốc khi cần chính xác.", en: "AI summaries can miss or get things wrong → read the original when accuracy matters." }
        ] }
      ],
      giang: [["AI can save time, but you are responsible for what you share and what you trust.", "AI tiết kiệm thời gian, nhưng em chịu trách nhiệm về điều mình chia sẻ và tin."]],
      hoiGV: [["Would you ask AI to summarise a file with classmates' phone numbers? Why?", "Em có nhờ AI tóm tắt tệp chứa số điện thoại của bạn cùng lớp không? Vì sao?", "Không nên: đó là thông tin riêng tư của người khác."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Quyền nào cao nhất?", en: "Which permission is the highest?" }, chon: ["Viewer", "Commenter", "Editor"], dung: 2, dap: { vi: "Người chỉnh sửa (Editor).", en: "Editor." } },
          { cau: { vi: "Dịch vụ lưu trữ trực tuyến của Apple tên là gì?", en: "What is Apple's online storage service called?" }, chon: ["iCloud", "OneDrive", "Dropbox"], dung: 0, dap: { vi: "iCloud.", en: "iCloud." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Lệnh nào dùng để tải một tệp từ máy tính lên Google Drive?", en: "Which command uploads a file from the computer to Google Drive?" }, dap: { vi: "+ Mới → Tải tệp lên (New → File upload).", en: "+ New → File upload." } },
          { cau: { vi: "Nêu một nhược điểm của lưu trữ đám mây.", en: "Name one disadvantage of cloud storage." }, dap: { vi: "Cần Internet; dung lượng miễn phí giới hạn; có thể lộ thông tin; phụ thuộc nhà cung cấp.", en: "Needs Internet; limited free space; risk of leaks; depends on the provider." } },
          { cau: { vi: "Bạn chỉ cần đọc kế hoạch nhóm. Em cấp quyền gì?", en: "Your friend only needs to read the plan. Which permission do you give?" }, dap: { vi: "Người xem (Viewer).", en: "Viewer." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "CLOUD", hang: [
          { dap: "COMMENTER", vt: 0, goiY: { vi: "Người được xem và nhận xét (tiếng Anh).", en: "A person who can view and comment." } },
          { dap: "LINK", vt: 0, goiY: { vi: "Đường liên kết (tiếng Anh) để mở tệp được chia sẻ.", en: "An address you can copy to open a shared file." } },
          { dap: "OWNER", vt: 0, goiY: { vi: "Chủ sở hữu tệp (tiếng Anh), người quyết định chế độ chia sẻ.", en: "The person who decides the sharing permission." } },
          { dap: "UPLOAD", vt: 0, goiY: { vi: "Tải lên (tiếng Anh).", en: "To send a file from your device to the Internet." } },
          { dap: "DRIVE", vt: 0, goiY: { vi: "Google … – ổ đĩa trực tuyến của Google.", en: "Google … – Google's online storage." } }
        ], loiKet: { vi: "CLOUD – lưu trữ đám mây.", en: "CLOUD – cloud storage." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Dịch vụ lưu trữ đám mây cấp cho người dùng một ổ đĩa trực tuyến: tải lên, tạo mới, quản lí, chia sẻ tệp và thư mục.", en: "Cloud storage gives each user an online drive: upload, create, manage and share files and folders." },
          { vi: "Ba quyền: người xem, người nhận xét, người chỉnh sửa (cao nhất). Chủ sở hữu có thể đổi hoặc huỷ quyền.", en: "Three permissions: viewer, commenter, editor (highest). The owner can change or remove them." },
          { vi: "Chia sẻ có trách nhiệm: đúng người, đúng quyền, bảo vệ tài khoản.", en: "Share responsibly: the right people, the right permission, a protected account." }
        ] },
        { so: [
          { vi: "Hoàn thành Worksheet 6.", en: "Finish Worksheet 6." },
          { vi: "Vận dụng: dùng thử thêm hai dịch vụ (OneDrive, Dropbox…), so sánh dung lượng miễn phí, tính năng, độ dễ dùng.", en: "Application: try two more services (OneDrive, Dropbox…) and compare free space, features and ease of use." },
          { vi: "Chuẩn bị Bài 7. Thực hành tìm kiếm thông tin trên Internet.", en: "Prepare for Lesson 7. Practice: searching for information on the Internet." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 7. Thực hành tìm kiếm thông tin trên Internet.", en: "See you in Lesson 7. Practice: searching for information on the Internet." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What problems happen when everyone keeps a different copy of the plan?", "Mỗi người giữ một bản kế hoạch khác nhau thì gặp vấn đề gì?", "Copies get out of date and do not match (các bản không khớp, lỗi thời)."]]}, "7": {"g": [["Cloud storage keeps your files on servers on the Internet.", "Lưu trữ đám mây giữ tệp của em trên máy chủ Internet."], ["You can open them from any device.", "Em có thể mở chúng từ bất kì thiết bị nào."]], "t": [["cloud storage", "/klaʊd ˈstɔːrɪdʒ/", "lưu trữ đám mây"], ["server", "/ˈsɜːvə/", "máy chủ"]]}, "8": {"t": [["upload", "/ʌpˈləʊd/", "tải lên"], ["download", "/ˌdaʊnˈləʊd/", "tải xuống"], ["sync", "/sɪŋk/", "đồng bộ"]], "m": "Hỏi HS đang dùng dịch vụ nào: Google Drive, OneDrive, iCloud; nhắc dung lượng miễn phí có giới hạn."}, "9": {"g": [["A viewer can only read. A commenter can add comments. An editor can change the file.", "Người xem chỉ đọc. Người nhận xét thêm bình luận. Người chỉnh sửa được thay đổi tệp."]], "q": [["Which permission would you give your teacher to mark your essay?", "Em cấp quyền gì để thầy cô chấm bài luận?", "Commenter (người nhận xét)."]], "t": [["viewer", "/ˈvjuːə/", "người xem"], ["editor", "/ˈedɪtə/", "người chỉnh sửa"]]}, "10": {"m": "Cho HS thử hành động bị từ chối (viewer – edit) để thấy chương trình báo không được phép."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"l": [["Upload one file to your drive now.", "Tải một tệp lên ổ của em ngay bây giờ."]], "m": "Cần tài khoản Google; HS dưới 13 tuổi hoặc chưa có tài khoản thì làm cặp với bạn. Nhắc đăng xuất khi dùng máy chung."}, "13": {"g": [["Type your friend's email and choose the permission before you click Send.", "Gõ email của bạn và chọn quyền trước khi bấm Gửi."]], "q": [["Is 'Anyone with the link' safe for personal files?", "Chế độ 'Bất kì ai có đường liên kết' có an toàn cho tệp cá nhân không?", "No, anyone who gets the link can open it (không, ai có link cũng mở được)."]], "t": [["share", "/ʃeə/", "chia sẻ"], ["link", "/lɪŋk/", "đường liên kết"]]}, "14": {"t": [["access", "/ˈækses/", "quyền truy cập"]], "m": "Cho HS kiểm tra ai đang có quyền với tệp của mình và xoá người không cần."}, "15": {"l": [["Share each file with a different permission.", "Chia sẻ mỗi tệp với một quyền khác nhau."]]}, "16": {"g": [["AI can summarise a long document, but you must check the summary.", "AI tóm tắt được tài liệu dài, nhưng em phải kiểm tra bản tóm tắt."]], "m": "Nhắc HS không đưa dữ liệu cá nhân của bạn bè vào công cụ AI."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Name the three sharing permissions.", "Kể ba quyền chia sẻ.", "Viewer, commenter, editor."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
