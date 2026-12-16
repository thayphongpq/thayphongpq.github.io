/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 16. Công việc quản trị cơ sở dữ liệu · 2 tiết (90 phút) · Chủ đề 5. Hướng nghiệp với tin học
   Nguồn: SGK Tin học 11 KNTT, trang 77–80 và bài giảng của thầy (qua trang tóm tắt tin-hoc/tin11-bai16.html).
   Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT; slide 16 (AI và nghề DBA) là mở rộng.
   Danh sách trường ở slide 15 lấy từ trang tóm tắt (theo bài giảng của thầy), chỉ là ví dụ để tìm hiểu; tin tuyển dụng trong chương trình Python là tự soạn, không phải tin thật.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai16/. */
window.BAI_GIANG = {
  ma: "tin11-bai16",
  tieuDe: { vi: "Bài 16. Công việc quản trị cơ sở dữ liệu", en: "Lesson 16. Database administration" },
  tomTat: "../tin-hoc/tin11-bai16.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Phòng máy có Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "A computer lab with Internet, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 16 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 16 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi; máy tính hoặc điện thoại để tìm kiếm thông tin.", en: "Informatics 11 textbook (Applied Informatics), notebook; a computer or phone for searching." },
        { vi: "Ôn lại Bài 15: phân quyền, sao lưu và khôi phục.", en: "Review Lesson 15: access rights, backup and restore." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 16 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các công việc của DBA. Lớp khá: Mức 3 – nhóm đọc một tin tuyển dụng tiếng Anh và trình bày yêu cầu bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 16 in English. New classes: Level 1 – only the word list and the names of the DBA's jobs. Stronger classes: Level 3 – groups read an English job advert and present its requirements in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 KNTT Bài 16; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "administrator", am: "/ədˈmɪnɪstreɪtə(r)/", nghia: "nhà quản trị", cau: "A database administrator keeps the database running." },
        { tu: "install", am: "/ɪnˈstɔːl/", nghia: "cài đặt", cau: "First the DBA installs MySQL on the server." },
        { tu: "resource", am: "/rɪˈzɔːs/", nghia: "tài nguyên", cau: "Storage, servers and the network are resources." },
        { tu: "performance", am: "/pəˈfɔːməns/", nghia: "hiệu năng", cau: "The DBA checks the performance of slow queries." },
        { tu: "responsibility", am: "/rɪˌspɒnsəˈbɪləti/", nghia: "trách nhiệm", cau: "Backing up data is the DBA's responsibility." },
        { tu: "skill", am: "/skɪl/", nghia: "kĩ năng", cau: "Problem-solving is an important skill." },
        { tu: "certificate", am: "/səˈtɪfɪkət/", nghia: "chứng chỉ", cau: "She has an Oracle database certificate." },
        { tu: "recruit", am: "/rɪˈkruːt/", nghia: "tuyển dụng", cau: "Banks are recruiting database administrators." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả công việc", en: "Describing a job" }, mau: ["A DBA is responsible for installing and updating the DBMS.", "Every day, a DBA checks the backups and the log."] },
          { chucNang: { vi: "Nêu yêu cầu", en: "Stating requirements" }, mau: ["A DBA needs to be good at SQL.", "Employers require a degree in IT and good English."] },
          { chucNang: { vi: "Nói về dự định", en: "Talking about plans" }, mau: ["I would like to study Information Systems because I enjoy working with data.", "To become a DBA, I need to practise SQL and improve my English."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc cảnh báo của chương trình kiểm tra CSDL hằng ngày, khi so khớp kĩ năng của mình với một tin tuyển dụng tiếng Anh và khi nói về dự định nghề nghiệp.", en: "Ss use English when they read the warnings of a daily database check program, when they match their own skills with an English job advert and when they talk about career plans." }
      },
      c4: {
        content: { vi: "Khái niệm quản trị CSDL, nhà quản trị CSDL (DBA) và các công việc chính; kiến thức, kĩ năng, phẩm chất cần có; nơi đào tạo; nhu cầu nhân lực.", en: "What database administration and a DBA are, and the main jobs; the knowledge, skills and qualities needed; where to study; demand for workers." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả công việc, nêu yêu cầu tuyển dụng, nói về dự định của bản thân.", en: "Use the frames in b) to describe the job, state job requirements and talk about your own plans." },
        cognition: { vi: "Phân loại công việc theo người chịu trách nhiệm; so sánh yêu cầu tuyển dụng với năng lực bản thân; đánh giá độ tin cậy của thông tin tuyển dụng.", en: "Sort jobs by who is responsible; compare job requirements with your own skills; judge how reliable job information is." },
        culture: { vi: "Tôn trọng nghề hỗ trợ “thầm lặng”; có ý thức trách nhiệm với dữ liệu; cảnh giác với tin tuyển dụng đòi nộp tiền.", en: "Respect behind-the-scenes jobs; take responsibility for data; watch out for job adverts that ask for money." }
      },
      phieu: {
        tomTat: [
          "Database administration means making sure a database is used smoothly, safely and efficiently, and is always ready when needed. The person who does it is a database administrator (DBA).",
          "A DBA installs and updates the DBMS, creates and adjusts the database, makes sure there are enough resources, and keeps the data safe and secure.",
          "A DBA needs knowledge of databases, DBMSs, SQL, database design, operating systems, networks and hardware, and should be careful, responsible, good at solving problems, at teamwork, at self-study and at English.",
          "DBAs study Information Technology, Information Systems, Management Information Systems or Data Science, or take certificate courses. Demand is growing because of digital transformation."
        ],
        viDu: {
          de: "Who is mainly responsible for each job: (1) designing the data; (2) entering new data; (3) backing up the data?",
          buoc: [
            "Step 1 – Designing tables and keys is part of building the software, so (1) belongs to the software developers.",
            "Step 2 – Entering data is daily use of the management software, so (2) belongs to the users.",
            "Step 3 – Keeping data safe is administration, so (3) belongs to the database administrator."
          ]
        },
        cau: [
          { loai: "chon", de: "Which job belongs to a database administrator?", chon: ["Selling the software", "Backing up the database regularly", "Entering every student's marks", "Teaching English"], dung: 1, dap: "B. Backing up the database regularly." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["administrator", "nhà quản trị"], ["resource", "tài nguyên"], ["certificate", "chứng chỉ"], ["recruit", "tuyển dụng"]], dap: "1 – nhà quản trị; 2 – tài nguyên; 3 – chứng chỉ; 4 – tuyển dụng." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A DBA must be careful because one wrong action can delete a whole organisation's data.", dung: true }, { en: "A DBA never needs to talk to other people.", dung: false }, { en: "Most DBMS documents and certificates are in English.", dung: true }, { en: "A job advert that asks you to pay a fee first is always safe.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A job advert lists 8 requirements. You meet 5 of them. What percentage do you meet, and how many skills do you still need?", dap: "5 / 8 = 62.5%; 3 skills still needed." },
          { loai: "giaiThich", de: "Explain in English why the demand for DBAs keeps growing.", dap: "Because of digital transformation, almost every organisation now has a database, and databases are getting bigger and more complex, with higher security needs, so organisations need professional administrators." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 16; bài giảng của thầy."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được khái niệm quản trị CSDL và các công việc chính của nhà quản trị CSDL.", en: "Explains database administration and the main jobs of a DBA." },
          { vi: "Kể được kiến thức, kĩ năng, phẩm chất cần có và nơi đào tạo.", en: "Lists the knowledge, skills and qualities needed and where to study." },
          { vi: "Tìm kiếm và đánh giá được thông tin tuyển dụng, hướng nghiệp.", en: "Searches for and judges job and career information." }
        ],
        ngonNgu: [
          { vi: "Dùng be responsible for, need to, would like to để nói về nghề và dự định.", en: "Uses be responsible for, need to and would like to about jobs and plans." },
          { vi: "Dùng đúng administrator, install, certificate, recruit.", en: "Uses administrator, install, certificate and recruit correctly." }
        ],
        exit: [
          { vi: "Kể hai công việc chính của nhà quản trị CSDL.", en: "Name two main jobs of a DBA." },
          { vi: "Viết một câu tiếng Anh về một kĩ năng em cần rèn để làm DBA.", en: "Write one English sentence about a skill you need to become a DBA." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: có cần người chuyên trách quản trị CSDL?", en: "Warm-up: do we need someone just for the database?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; thấy CSDL lớn cần người quản trị chuyên trách.", en: "Know the objectives; meet the key words; see that a big database needs a dedicated administrator." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Danh sách việc cần làm do nhóm đề xuất; kết quả ghép thẻ.", en: "The groups' lists of jobs; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What must be done so that a big database always works?", "Cần làm gì để một CSDL lớn luôn chạy ổn định?"]] },
          thucHien: { vi: "Nhóm liệt kê các việc cần làm; chơi ghép thẻ.", en: "Groups list the jobs; they play the matching game.", noi: [["List at least four jobs.", "Liệt kê ít nhất bốn việc."]] },
          baoCao: { vi: "Nhóm nêu danh sách.", en: "Groups share their lists.", noi: [["Which job is the most important?", "Việc nào quan trọng nhất?"]] },
          ketLuan: { vi: "GV dẫn vào bài: người làm các việc đó là nhà quản trị CSDL.", en: "T leads in: the person who does these jobs is a database administrator.", noi: [["This person is called a DBA.", "Người đó gọi là DBA."]] }
        } },
      { ten: { vi: "Nhà quản trị CSDL làm gì?", en: "What does a DBA do?" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu được khái niệm quản trị CSDL và các công việc chính; phân biệt trách nhiệm của ba nhóm đối tượng.", en: "Explain database administration and the main jobs; tell the responsibilities of three groups apart." },
        noiDung: { vi: "Hoạt động 1 và Hình 16.1; bảng công việc; chương trình kiểm tra CSDL hằng ngày; Hình 16.2; Đúng/Sai.", en: "Activity 1 and Figure 16.1; the job table; the daily check program; Figure 16.2; true/false." },
        sanPham: { vi: "Câu trả lời Hoạt động 1; kết quả chương trình; bảng ba nhóm đối tượng.", en: "Answers to Activity 1; the program output; the three-group table." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 1 (slide 7), giảng bảng công việc (slide 8), giao chạy chương trình (slide 9), nêu câu hỏi ba nhóm đối tượng (slide 10).", en: "T sets Activity 1 (slide 7), explains the job table (slide 8), sets the program (slide 9) and asks about the three groups (slide 10).", noi: [["Who is mainly responsible for backing up the data?", "Ai chịu trách nhiệm chính việc sao lưu dữ liệu?"]] },
          thucHien: { vi: "HS chạy chương trình với các số liệu khác nhau; nhóm xếp công việc vào ba nhóm đối tượng.", en: "Ss run the program with different numbers; groups sort the jobs into three groups.", noi: [["Try 95 0 2, then 40 5 30.", "Thử 95 0 2, rồi 40 5 30."]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["Explain your choice in English.", "Giải thích lựa chọn bằng tiếng Anh."]] },
          ketLuan: { vi: "GV chốt: DBA cài đặt – cập nhật, tạo lập – điều chỉnh, bảo đảm tài nguyên, bảo đảm an toàn bảo mật.", en: "T concludes: a DBA installs and updates, creates and adjusts, provides resources, and keeps data safe and secure.", noi: [["Four main jobs.", "Bốn công việc chính."]] }
        } },
      { ten: { vi: "Phẩm chất, năng lực và cơ hội việc làm", en: "Qualities, skills and job opportunities" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Kể được kiến thức, kĩ năng, phẩm chất cần có, nơi đào tạo; tìm và đánh giá thông tin tuyển dụng.", en: "List the knowledge, skills and qualities needed and where to study; find and judge job information." },
        noiDung: { vi: "Hoạt động 2; chương trình so khớp tin tuyển dụng; kĩ năng, phẩm chất, nơi học; Hoạt động 3, luyện tập và vận dụng; AI.", en: "Activity 2; the job-advert matching program; skills, qualities, where to study; Activity 3, practice and application; AI." },
        sanPham: { vi: "Kết quả so khớp; danh sách trường, nơi cấp chứng chỉ, địa chỉ tuyển dụng.", en: "The matching result; lists of universities, certificate providers and job openings." },
        toChuc: {
          chuyenGiao: { vi: "GV giao Hoạt động 2 (slide 12), giao chạy chương trình (slide 13), giảng kĩ năng – nơi học (slide 14), giao Hoạt động 3 và luyện tập (slide 15), bàn về AI (slide 16).", en: "T sets Activity 2 (slide 12), sets the program (slide 13), explains skills and where to study (slide 14), sets Activity 3 and the practice (slide 15) and discusses AI (slide 16).", noi: [["What does a DBA need to know?", "DBA cần biết những gì?"]] },
          thucHien: { vi: "HS nhập kĩ năng của mình vào chương trình; nhóm tìm kiếm trên mạng theo từ khoá gợi ý.", en: "Ss type their skills into the program; groups search online with the suggested keywords.", noi: [["Use the official website of the school or company.", "Dùng trang chính thức của trường, công ti."]] },
          baoCao: { vi: "Nhóm báo cáo kết quả tìm kiếm.", en: "Groups report what they found.", noi: [["Which requirement appears most often?", "Yêu cầu nào xuất hiện nhiều nhất?"]] },
          ketLuan: { vi: "GV chốt: cần SQL, hệ QTCSDL, mạng, ngoại ngữ, tính cẩn thận; học ngành CNTT, HTTT…; nhu cầu tăng do chuyển đổi số.", en: "T concludes: SQL, DBMSs, networks, English and care are needed; study IT, Information Systems…; demand grows with digital transformation.", noi: [["Start with SQL and English.", "Bắt đầu từ SQL và tiếng Anh."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ ADMIN.", en: "A 6-box game; the ADMIN crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá ADMIN.", en: "Mystery box answers; the keyword ADMIN." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; vận dụng SGK (tìm địa chỉ tuyển dụng); chuẩn bị Bài 17.", en: "Key points; the textbook application (finding job openings); preparing for Lesson 17." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 17 (slide 20).", en: "T comments and asks Ss to prepare Lesson 17 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 5. Hướng nghiệp với tin học", en: "Topic 5. Careers in informatics" },
      tieu: { vi: "Bài 16. Công việc quản trị cơ sở dữ liệu", en: "Lesson 16. Database administration" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 11 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we talk about a job: the person who looks after databases.", "Chào cả lớp. Hôm nay ta tìm hiểu một nghề: người chăm sóc các CSDL."],
        ["Lesson 16: database administration. This lesson is about careers.", "Bài 16: Công việc quản trị cơ sở dữ liệu, bài hướng nghiệp."]
      ],
      lenh: [["Open your textbooks to page 77, please.", "Các em mở sách trang 77."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết nghề quản trị CSDL: công việc chính, kiến thức, kĩ năng và phẩm chất cần có.", en: "Know the job of a database administrator: the main tasks, knowledge, skills and qualities needed." },
          { vi: "Biết nơi đào tạo và nhu cầu nhân lực của xã hội về nghề này.", en: "Know where to study and how much society needs these workers." },
          { vi: "Tìm kiếm, khai thác và trao đổi được thông tin hướng nghiệp liên quan.", en: "Search for, use and share career information about this job." }
        ] }
      ],
      giang: [["By the end, ask yourself: would I like this job?", "Cuối bài, hãy tự hỏi: mình có thích nghề này không?"]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Tìm kiếm thông tin hướng nghiệp, tuyển dụng trên mạng; đánh giá độ tin cậy; tránh tin tuyển dụng lừa đảo.", en: "Search online for career and job information; judge how reliable it is; avoid fake job adverts." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết AI đang thay đổi công việc của nhà quản trị CSDL và kĩ năng nào vẫn cần con người.", en: "Know how AI is changing the DBA's work and which skills still need people." }]
          ] } }
      ],
      giang: [["Today you will also practise searching like a job hunter.", "Hôm nay các em còn tập tìm kiếm như người đi tìm việc."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["administrator", "/ədˈmɪnɪstreɪtə(r)/", "nhà quản trị"],
            ["install", "/ɪnˈstɔːl/", "cài đặt"],
            ["resource", "/rɪˈzɔːs/", "tài nguyên"],
            ["performance", "/pəˈfɔːməns/", "hiệu năng"],
            ["responsibility", "/rɪˌspɒnsəˈbɪləti/", "trách nhiệm"],
            ["skill", "/skɪl/", "kĩ năng"],
            ["certificate", "/səˈtɪfɪkət/", "chứng chỉ"],
            ["recruit", "/rɪˈkruːt/", "tuyển dụng"]
          ] } }
      ],
      tu: [["administrator", "/ədˈmɪnɪstreɪtə(r)/", "nhà quản trị"], ["certificate", "/səˈtɪfɪkət/", "chứng chỉ"]],
      giang: [["Administrator: ad-MIN-is-tra-tor. DBA stands for database administrator.", "Administrator nhấn âm thứ hai. DBA là viết tắt của database administrator."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Có cần người chuyên trách quản trị CSDL?", en: "Do we need someone just for the database?" },
      khoi: [
        { p: { vi: "Trong các tổ chức, CSDL có thể rất lớn, nhiều bảng với quan hệ phức tạp, không phải nhân viên nào cũng hiểu hết. Cần làm gì để CSDL luôn vận hành ổn định, sẵn sàng phục vụ? Có cần cán bộ chuyên trách không?", en: "In organisations, a database can be huge, with many tables and complex relationships that not every worker understands. What must be done so it always runs well and is ready to use? Do we need someone just for that?" } },
        { ds: [
          { vi: "Cài đặt, nâng cấp phần mềm; giữ dữ liệu đúng, nhất quán.", en: "Install and upgrade software; keep data correct and consistent." },
          { vi: "Sao lưu định kì, phân quyền, bảo mật; phát hiện và xử lí sự cố.", en: "Back up regularly, set rights and security; find and fix incidents." },
          { vi: "Điều chỉnh CSDL theo yêu cầu mới; hướng dẫn nhân viên khai thác.", en: "Adjust the database for new needs; help workers use it." }
        ] }
      ],
      giang: [["A school has a principal; a big database needs its own manager too.", "Trường có hiệu trưởng; CSDL lớn cũng cần người quản lí riêng."]],
      hoiGV: [["Who in our school looks after the marks database?", "Ở trường ta, ai trông coi CSDL điểm?", "Thường là cán bộ phụ trách CNTT hoặc giáo viên được phân công; ở cấp Sở có bộ phận quản trị hệ thống."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["administrator", "nhà quản trị"],
          ["install", "cài đặt"],
          ["skill", "kĩ năng"],
          ["certificate", "chứng chỉ"],
          ["recruit", "tuyển dụng"],
          ["careful", "cẩn thận"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Nhà quản trị cơ sở dữ liệu", en: "Period 1 · 1. The database administrator" },
      tieu: { vi: "Hoạt động 1. Công việc quản trị CSDL", en: "Activity 1. The work of database administration" },
      khoi: [
        { p: { vi: "Quản trị là hoạt động hỗ trợ, đi song song với một hoạt động chính để hoạt động đó hiệu quả (ví dụ: quản trị dự án phần mềm điều phối nhân lực, thiết bị, tài chính, tiến độ). Nếu hoạt động chính là khai thác CSDL thì quản trị CSDL cần làm gì?", en: "Administration supports a main activity so that it works well (for example, managing a software project means organising people, equipment, money and deadlines). If the main activity is using a database, what does database administration involve?" } },
        { cot: [
          [{ hinh: "tin11-bai16/tin11-h16-1.svg", alt: "Các công việc chính của nhà quản trị CSDL", chu: { vi: "Hình 16.1. Các công việc chính của nhà quản trị CSDL", en: "Figure 16.1. The main jobs of a DBA" } }],
          [{ p: { vi: "**Quản trị CSDL** là các hoạt động bảo đảm việc sử dụng CSDL thông suốt, an toàn, hiệu quả, CSDL luôn sẵn sàng khi cần. Người làm việc đó là **nhà quản trị CSDL** (database administrator, **DBA**).", en: "**Database administration** means making sure a database is used smoothly, safely and efficiently and is always ready. The person who does it is a **database administrator** (**DBA**)." } }]
        ] }
      ],
      giang: [["A DBA works behind the scenes. When everything works, nobody notices them.", "DBA làm việc thầm lặng. Khi mọi thứ chạy tốt, chẳng ai để ý đến họ."]],
      hoiGV: [["Name the four main jobs in Figure 16.1.", "Kể bốn công việc chính trong Hình 16.1.", "Cài đặt, cập nhật hệ QTCSDL; tạo lập, điều chỉnh CSDL; bảo đảm tài nguyên; bảo đảm an toàn, bảo mật."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · Công việc của DBA", en: "Period 1 · A DBA's jobs" },
      tieu: { vi: "Các công việc chính của nhà quản trị CSDL", en: "The main jobs of a database administrator" },
      khoi: [
        { bang: {
          dau: [{ vi: "Công việc", en: "Job" }, { vi: "Cụ thể", en: "Details" }],
          hang: [
            [{ vi: "Cài đặt và cập nhật hệ QTCSDL", en: "Install and update the DBMS" }, { vi: "Chọn, cài đặt hệ QTCSDL (như MySQL), thiết lập thông số; cập nhật phiên bản mới, bản vá lỗi.", en: "Choose and install a DBMS (such as MySQL), set it up; install new versions and patches." }],
            [{ vi: "Tạo lập và điều chỉnh CSDL", en: "Create and adjust the database" }, { vi: "Tạo CSDL, bảng, khoá theo thiết kế; điều chỉnh cấu trúc khi yêu cầu quản lí thay đổi.", en: "Create the database, tables and keys from the design; change the structure when needs change." }],
            [{ vi: "Bảo đảm tài nguyên", en: "Provide resources" }, { vi: "Đủ dung lượng lưu trữ, năng lực máy chủ, đường truyền mạng; theo dõi hiệu năng.", en: "Enough storage, server power and network; monitor performance." }],
            [{ vi: "Bảo đảm an toàn, bảo mật", en: "Keep data safe and secure" }, { vi: "Tạo tài khoản, phân quyền (Bài 15); giám sát, ghi nhật kí; sao lưu định kì, khôi phục khi có sự cố.", en: "Create accounts, set rights (Lesson 15); monitor and keep a log; back up regularly and restore after incidents." }],
            [{ vi: "Nghiên cứu, tư vấn (theo bài giảng của thầy)", en: "Research and advise (from the teacher's slides)" }, { vi: "Tìm hiểu công nghệ mới, tư vấn các vấn đề về CSDL cho tổ chức.", en: "Learn new technology and advise the organisation on database issues." }]
          ] } }
      ],
      giang: [["A DBA is responsible for installing, creating, providing resources and protecting data.", "DBA chịu trách nhiệm cài đặt, tạo lập, bảo đảm tài nguyên và bảo vệ dữ liệu."]],
      hoiGV: [["Which job did we practise in Lesson 15?", "Ta đã học công việc nào ở Bài 15?", "Bảo đảm an toàn, bảo mật: phân quyền, sao lưu, khôi phục."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: một buổi sáng của DBA (Python)", en: "Hands-on: a DBA's morning check (Python)" },
      khoi: [
        { so: [
          { vi: "Mỗi sáng DBA kiểm tra: ổ đĩa đã dùng bao nhiêu phần trăm, lần sao lưu gần nhất cách mấy ngày, có bao nhiêu lần đăng nhập sai.", en: "Every morning a DBA checks: how full the disk is (%), how many days since the last backup, how many failed logins." },
          { vi: "Gõ ba số cách nhau dấu cách, ví dụ `85 3 12`. Thử thêm `40 0 2` và `95 1 30`.", en: "Type three numbers with spaces, for example `85 3 12`. Also try `40 0 2` and `95 1 30`." }
        ] },
        { py: "o_dia, ngay, sai = map(int, input(\"Disk used %, days since backup, failed logins: \").split())\ncanh_bao = []\nif o_dia >= 80:\n    canh_bao.append(\"Disk almost full: add storage or remove old files.\")\nif ngay > 1:\n    canh_bao.append(\"Backup is late: back up the database now.\")\nif sai >= 10:\n    canh_bao.append(\"Many failed logins: read the log, it may be an attack.\")\n\nif canh_bao:\n    print(len(canh_bao), \"warning(s):\")\n    for i, cb in enumerate(canh_bao, 1):\n        print(i, \"-\", cb)\nelse:\n    print(\"All checks passed. The database is healthy.\")", vao: "85 3 12" },
        { hoi: { cau: { vi: "Với `40 0 2`, chương trình in gì?", en: "What does the program print for `40 0 2`?" }, chon: [{ vi: "3 cảnh báo", en: "3 warnings" }, { vi: "All checks passed…", en: "All checks passed…" }, { vi: "Backup is late", en: "Backup is late" }], dung: 1, giai: { vi: "40 < 80, 0 ≤ 1, 2 < 10 nên không có cảnh báo nào.", en: "40 < 80, 0 ≤ 1 and 2 < 10, so there are no warnings." } } }
      ],
      giang: [["Real DBAs use tools that check hundreds of things like this, every few minutes.", "DBA thật dùng công cụ kiểm tra hàng trăm điều như vậy, vài phút một lần."]],
      lenh: [["Change the numbers and run it again.", "Đổi số rồi chạy lại."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · Ai chịu trách nhiệm?", en: "Period 1 · Who is responsible?" },
      tieu: { vi: "Ba nhóm đối tượng và công việc của mỗi nhóm", en: "Three groups and their jobs" },
      khoi: [
        { p: { vi: "Ai chịu trách nhiệm chính mỗi việc: cập nhật dữ liệu, thiết kế dữ liệu, sao lưu dữ liệu?", en: "Who is mainly responsible for each job: updating data, designing data, backing up data?" } },
        { cot: [
          [{ hinh: "tin11-bai16/tin11-h16-2.svg", alt: "Ba nhóm đối tượng và công việc chịu trách nhiệm chính", chu: { vi: "Hình 16.2. Ba nhóm đối tượng và công việc chịu trách nhiệm chính", en: "Figure 16.2. Three groups and their main responsibilities" } }],
          [{ bang: {
            dau: [{ vi: "Nhóm đối tượng", en: "Group" }, { vi: "Chịu trách nhiệm chính", en: "Mainly responsible for" }],
            hang: [
              [{ vi: "Người làm phần mềm", en: "Software developers" }, { vi: "Thiết kế dữ liệu", en: "Designing data" }],
              [{ vi: "Người sử dụng phần mềm quản lí", en: "Users of the management software" }, { vi: "Cập nhật dữ liệu", en: "Updating data" }],
              [{ vi: "Người quản trị CSDL", en: "Database administrators" }, { vi: "Sao lưu dữ liệu", en: "Backing up data" }]
            ] } }]
        ] }
      ],
      giang: [["Teachers enter marks; the developers designed the tables; the DBA backs them up.", "Giáo viên nhập điểm; người làm phần mềm thiết kế bảng; DBA sao lưu."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "DBA là viết tắt của database administrator.", en: "DBA stands for database administrator.", dung: true },
          { vi: "Nhập điểm hằng ngày là việc chính của DBA.", en: "Entering marks every day is the DBA's main job.", dung: false, giai: { vi: "Đó là việc của người sử dụng phần mềm.", en: "That is the users' job." } },
          { vi: "Cập nhật bản vá cho hệ QTCSDL là việc của DBA.", en: "Installing patches for the DBMS is a DBA's job.", dung: true },
          { vi: "DBA không cần quan tâm máy chủ còn bao nhiêu dung lượng.", en: "A DBA does not care how much storage is left.", dung: false, giai: { vi: "Bảo đảm tài nguyên là một công việc chính.", en: "Providing resources is one of the main jobs." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2. Phẩm chất và năng lực", en: "Period 2 · 2. Qualities and skills" },
      tieu: { vi: "Hoạt động 2. DBA cần biết gì?", en: "Activity 2. What does a DBA need to know?" },
      khoi: [
        { p: { vi: "Căn cứ vào công việc của DBA, đề xuất kiến thức, kĩ năng, phẩm chất cần có. Có thể học ở đâu?", en: "Based on a DBA's jobs, suggest the knowledge, skills and qualities needed. Where can we learn them?" } },
        { bang: {
          dau: [{ vi: "Công việc", en: "Job" }, { vi: "Cần hiểu biết về", en: "Needs knowledge of" }],
          hang: [
            [{ vi: "Cài đặt hệ QTCSDL", en: "Installing the DBMS" }, { vi: "Hệ điều hành, phần cứng, hệ QTCSDL", en: "Operating systems, hardware, DBMSs" }],
            [{ vi: "Tạo lập CSDL", en: "Creating the database" }, { vi: "Mô hình dữ liệu (nhất là mô hình quan hệ), thiết kế CSDL, SQL", en: "Data models (especially relational), database design, SQL" }],
            [{ vi: "Bảo đảm tài nguyên, an toàn", en: "Resources and safety" }, { vi: "Mạng máy tính, bảo mật", en: "Computer networks, security" }]
          ] } },
        { p: { vi: "**SQL** là công cụ làm việc hằng ngày của nhà quản trị.", en: "**SQL** is the DBA's everyday tool." } }
      ],
      giang: [["A DBA needs to be good at SQL, the language from Lesson 14.", "DBA cần giỏi SQL, ngôn ngữ của Bài 14."]],
      hoiGV: [["Which of these did we learn this year?", "Những kiến thức nào ta đã học trong năm nay?", "Mô hình quan hệ (Bài 13), SQL (Bài 14), bảo mật (Bài 15), phần cứng và hệ điều hành (Chủ đề 1)."]]
    },
    /* 13 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Thực hành: em đáp ứng tin tuyển dụng đến đâu? (Python)", en: "Hands-on: how well do you match a job advert? (Python)" },
      khoi: [
        { so: [
          { vi: "Chương trình có một tin tuyển dụng DBA (tự soạn, không phải tin thật) với 8 yêu cầu.", en: "The program has a DBA job advert (made up, not a real one) with 8 requirements." },
          { vi: "Gõ các kĩ năng em đã có, cách nhau dấu phẩy, ví dụ `SQL, English, teamwork`. Chương trình cho biết em đáp ứng bao nhiêu phần trăm và còn cần học gì.", en: "Type the skills you have, separated by commas, for example `SQL, English, teamwork`. The program tells you the percentage you meet and what to learn next." }
        ] },
        { py: "yeu_cau = [\"SQL\", \"MySQL\", \"backup\", \"security\", \"Linux\",\n           \"networking\", \"English\", \"teamwork\"]\nprint(\"Job: Database Administrator\")\nprint(\"Requirements:\", \", \".join(yeu_cau))\n\nco = [k.strip().lower() for k in input(\"Your skills: \").split(\",\")]\nda_co = [k for k in yeu_cau if k.lower() in co]\ncan_hoc = [k for k in yeu_cau if k.lower() not in co]\n\nphan_tram = len(da_co) / len(yeu_cau) * 100\nprint(\"You meet\", len(da_co), \"of\", len(yeu_cau), \"requirements:\", round(phan_tram, 1), \"%\")\nprint(\"To learn next:\", \", \".join(can_hoc) if can_hoc else \"nothing - apply now!\")", vao: "SQL, English, teamwork" },
        { hoi: { cau: { vi: "Em có 5 trong 8 yêu cầu. Chương trình in bao nhiêu phần trăm?", en: "You have 5 of the 8 requirements. What percentage is printed?" }, chon: [{ vi: "50 %", en: "50 %" }, { vi: "62.5 %", en: "62.5 %" }, { vi: "80 %", en: "80 %" }], dung: 1, giai: { vi: "5 / 8 × 100 = 62,5.", en: "5 / 8 × 100 = 62.5." } } }
      ],
      giang: [["Real adverts are often in English. Reading them is a skill too.", "Tin tuyển dụng thật hay viết bằng tiếng Anh. Đọc được cũng là một kĩ năng."]],
      lenh: [["Type your own skills.", "Gõ kĩ năng của chính em."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Kĩ năng, phẩm chất, nơi học", en: "Period 2 · Skills, qualities, where to study" },
      tieu: { vi: "Kĩ năng, phẩm chất và nơi đào tạo", en: "Skills, qualities and where to study" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Cẩn thận, tỉ mỉ, kiên trì**, ham học hỏi, trách nhiệm cao (một thao tác sai có thể mất dữ liệu cả tổ chức).", en: "**Careful, patient**, eager to learn, very responsible (one wrong action can lose a whole organisation's data)." },
            { vi: "Phân tích và **giải quyết vấn đề** (phát hiện, xử lí sự cố).", en: "Analysing and **solving problems** (finding and fixing incidents)." },
            { vi: "**Giao tiếp, làm việc nhóm** với người làm phần mềm, người sử dụng.", en: "**Communication and teamwork** with developers and users." },
            { vi: "**Tự học** để theo kịp công nghệ mới; **ngoại ngữ**, nhất là tiếng Anh.", en: "**Self-study** to keep up with new technology; **foreign languages**, especially English." }
          ] }],
          [{ ds: [
            { vi: "Đại học, cao đẳng: Công nghệ thông tin, Hệ thống thông tin, Kĩ thuật phần mềm, Tin học quản lí, Khoa học dữ liệu…", en: "Universities and colleges: Information Technology, Information Systems, Software Engineering, Management Information Systems, Data Science…" },
            { vi: "Khoá học lấy chứng chỉ ở trung tâm đào tạo, kể cả chứng chỉ của các hãng lớn (Oracle, Microsoft, IBM…).", en: "Certificate courses at training centres, including certificates from big companies (Oracle, Microsoft, IBM…)." },
            { vi: "Tự thực hành; từ lớp 11 đã có thể bắt đầu với MySQL, HeidiSQL ở Chủ đề 6.", en: "Practise on your own; you can start in grade 11 with MySQL and HeidiSQL in Topic 6." }
          ] }]
        ] }
      ],
      giang: [["To become a DBA, I need to practise SQL and improve my English.", "Để làm DBA, em cần luyện SQL và nâng cao tiếng Anh."]],
      hoiGV: [["Why is English important for a DBA?", "Vì sao tiếng Anh quan trọng với DBA?", "Tài liệu, phần mềm, thông báo lỗi và chứng chỉ phần lớn bằng tiếng Anh."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · 3. Cơ hội việc làm", en: "Period 2 · 3. Job opportunities" },
      tieu: { vi: "Hoạt động 3, luyện tập và vận dụng", en: "Activity 3, practice and application" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "Nhu cầu tăng vì **chuyển đổi số**: hầu như tổ chức nào cũng có CSDL; CSDL ngày càng lớn, phức tạp, yêu cầu bảo mật cao.", en: "Demand grows because of **digital transformation**: almost every organisation has a database; databases get bigger and more complex, with higher security needs." },
            { vi: "Nơi tuyển: ngân hàng, tài chính, bảo hiểm, công ti phần mềm, viễn thông, thương mại điện tử, bệnh viện, cơ quan nhà nước.", en: "Employers: banks, finance, insurance, software companies, telecoms, e-commerce, hospitals, government offices." },
            { vi: "Từ khoá: “tuyển dụng quản trị cơ sở dữ liệu”, “tuyển dụng DBA”, “database administrator”.", en: "Keywords: “tuyen dung quan tri co so du lieu”, “DBA jobs”, “database administrator”." }
          ] }],
          [{ so: [
            { vi: "Tìm ít nhất 5 trường đại học đào tạo CSDL hay tin học quản lí. Ví dụ trong bài giảng: ĐH Bách khoa Hà Nội; ĐH Công nghệ Thông tin – ĐHQG TP.HCM; ĐH Kinh tế Quốc dân; ĐH Đông Á; ĐH Kinh tế – ĐH Đà Nẵng; gần ta có ĐH Cần Thơ.", en: "Find at least 5 universities that teach databases or management information systems. Examples from the slides: Hanoi University of Science and Technology; University of Information Technology (VNU-HCM); National Economics University; Dong A University; University of Economics (University of Da Nang); near us, Can Tho University." },
            { vi: "Tìm nơi đào tạo chứng chỉ CSDL của IBM, Oracle, Microsoft.", en: "Find training centres for IBM, Oracle and Microsoft database certificates." },
            { vi: "Vận dụng: tìm 3 địa chỉ tuyển DBA ngành ngân hàng và 3 ở công ti tin học; ghi tên đơn vị, vị trí, yêu cầu.", en: "Application: find 3 DBA openings at banks and 3 at IT companies; note the employer, the position and the requirements." }
          ] }]
        ] },
        { p: { vi: "Ưu tiên trang chính thức của trường, doanh nghiệp; **cảnh giác với tin tuyển dụng đòi nộp tiền trước**. Danh sách trên chỉ là ví dụ, không phải bảng xếp hạng.", en: "Use official websites of schools and companies; **beware of job adverts that ask for money first**. The list is only an example, not a ranking." } }
      ],
      giang: [["Employers require SQL, a DBMS, backup skills and English. Compare that with yourself.", "Nhà tuyển dụng yêu cầu SQL, một hệ QTCSDL, kĩ năng sao lưu và tiếng Anh. Hãy so với bản thân."]],
      hoiGV: [["Why is the demand for DBAs growing?", "Vì sao nhu cầu DBA ngày càng tăng?", "Chuyển đổi số: tổ chức nào cũng có CSDL; CSDL lớn, phức tạp, yêu cầu bảo mật cao."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "AI có thay thế nhà quản trị CSDL?", en: "Will AI replace database administrators?" },
      khoi: [
        { ds: [
          { vi: "Nhiều hệ QTCSDL hiện đại đã tự động làm một phần việc lặp lại: gợi ý tăng tốc câu truy vấn, tự sao lưu, cảnh báo bất thường.", en: "Many modern DBMSs already do some repeated work automatically: suggesting faster queries, automatic backups, warnings about unusual activity." },
          { vi: "Nhưng vẫn cần con người: hiểu nhu cầu của tổ chức, quyết định phân quyền, chịu trách nhiệm khi có sự cố, kiểm tra lại đề xuất của AI.", en: "But people are still needed: to understand the organisation's needs, decide on access rights, take responsibility in an incident and check AI's suggestions." },
          { vi: "Nghề thay đổi chứ không biến mất: DBA tương lai cần thêm hiểu biết về điện toán đám mây, AI và an ninh mạng.", en: "The job changes rather than disappears: future DBAs also need to know about cloud computing, AI and cybersecurity." }
        ] },
        { hoi: { cau: { vi: "Việc nào AI khó thay con người nhất?", en: "Which job is hardest for AI to take over?" }, chon: [{ vi: "Tự sao lưu lúc 2 giờ sáng", en: "Running a backup at 2 a.m." }, { vi: "Quyết định ai được xem dữ liệu bệnh án và chịu trách nhiệm", en: "Deciding who may see medical records, and being responsible for it" }, { vi: "Đếm số lần đăng nhập sai", en: "Counting failed logins" }], dung: 1, giai: { vi: "Quyết định và trách nhiệm vẫn thuộc về con người.", en: "Decisions and responsibility still belong to people." } } }
      ],
      giang: [["AI is a helpful assistant. The responsibility stays with the DBA.", "AI là trợ lí hữu ích. Trách nhiệm vẫn thuộc về DBA."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Quản trị CSDL là gì?", en: "What is database administration?" }, dap: { vi: "Các hoạt động bảo đảm việc sử dụng CSDL thông suốt, an toàn, hiệu quả, CSDL luôn sẵn sàng khi cần.", en: "Activities that make sure a database is used smoothly, safely and efficiently and is always ready." } },
          { cau: { vi: "Ai chịu trách nhiệm chính việc thiết kế dữ liệu?", en: "Who is mainly responsible for designing data?" }, chon: [{ vi: "Người làm phần mềm", en: "Software developers" }, { vi: "Người sử dụng", en: "Users" }, { vi: "Khách truy cập", en: "Guests" }], dung: 0, dap: { vi: "Người làm phần mềm.", en: "Software developers." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Kể ba phẩm chất cần có của DBA.", en: "Name three qualities a DBA needs." }, dap: { vi: "Cẩn thận, tỉ mỉ; có trách nhiệm; biết giải quyết vấn đề (hoặc kiên trì, ham học hỏi, làm việc nhóm).", en: "Careful; responsible; good at solving problems (or patient, eager to learn, good at teamwork)." } },
          { cau: { vi: "Kể hai ngành đại học đào tạo quản trị CSDL.", en: "Name two university majors for database administration." }, dap: { vi: "Công nghệ thông tin, Hệ thống thông tin (hoặc Tin học quản lí, Khoa học dữ liệu, Kĩ thuật phần mềm).", en: "Information Technology, Information Systems (or Management Information Systems, Data Science, Software Engineering)." } },
          { cau: { vi: "Vì sao nhu cầu nhân lực quản trị CSDL tăng?", en: "Why is the demand for DBAs growing?" }, dap: { vi: "Chuyển đổi số; CSDL lớn, phức tạp; yêu cầu bảo mật cao.", en: "Digital transformation; big, complex databases; high security needs." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "ADMIN", hang: [
          { dap: "DATA", vt: 1, goiY: { vi: "Dữ liệu (tiếng Anh).", en: "Facts and figures stored in a database." } },
          { dap: "DESIGN", vt: 0, goiY: { vi: "Thiết kế: việc chính của người làm phần mềm.", en: "What software developers do to the data." } },
          { dap: "MYSQL", vt: 0, goiY: { vi: "Một hệ QTCSDL mã nguồn mở rất phổ biến.", en: "A very popular open-source DBMS." } },
          { dap: "INSTALL", vt: 0, goiY: { vi: "Cài đặt hệ QTCSDL.", en: "The first job: … the DBMS." } },
          { dap: "NETWORK", vt: 0, goiY: { vi: "Mạng máy tính: kiến thức DBA cần có.", en: "Computer …: knowledge a DBA needs." } }
        ], loiKet: { vi: "ADMIN – nhà quản trị, người giữ cho CSDL luôn sẵn sàng.", en: "ADMIN – the person who keeps the database ready." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Quản trị CSDL bảo đảm CSDL được dùng thông suốt, an toàn, hiệu quả, luôn sẵn sàng. DBA cài đặt – cập nhật hệ QTCSDL, tạo lập – điều chỉnh CSDL, bảo đảm tài nguyên, bảo đảm an toàn bảo mật.", en: "Database administration keeps a database smooth, safe, efficient and ready. A DBA installs and updates the DBMS, creates and adjusts the database, provides resources and keeps data safe and secure." },
          { vi: "DBA cần kiến thức về CSDL, hệ QTCSDL, SQL, thiết kế CSDL, hệ điều hành, mạng, phần cứng; cẩn thận, trách nhiệm, giải quyết vấn đề, làm việc nhóm, tự học, ngoại ngữ.", en: "A DBA needs databases, DBMSs, SQL, database design, operating systems, networks and hardware; and care, responsibility, problem-solving, teamwork, self-study and languages." },
          { vi: "Học ở ngành CNTT, HTTT, Tin học quản lí, Khoa học dữ liệu… hoặc khoá chứng chỉ; nhu cầu tăng do chuyển đổi số.", en: "Study IT, Information Systems, Management Information Systems, Data Science… or take certificate courses; demand grows with digital transformation." }
        ] },
        { so: [
          { vi: "Vận dụng SGK: tìm 3 địa chỉ tuyển DBA ngành ngân hàng, 3 ở công ti tin học; so yêu cầu với bản thân.", en: "Textbook application: find 3 DBA openings at banks and 3 at IT companies; compare the requirements with yourself." },
          { vi: "Hoàn thành Worksheet 16.", en: "Finish Worksheet 16." },
          { vi: "Chuẩn bị Bài 17. Quản trị cơ sở dữ liệu trên máy tính.", en: "Prepare for Lesson 17. Managing a database on the computer." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 17. Quản trị cơ sở dữ liệu trên máy tính.", en: "See you in Lesson 17. Managing a database on the computer." } }],
      giang: [["Thank you, everyone. Maybe one of you will be a DBA one day!", "Cảm ơn cả lớp. Biết đâu sau này có em sẽ làm DBA!"]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Does a big company need someone just for its database? Why?", "Công ty lớn có cần người chỉ lo CSDL không? Vì sao?", "Yes, the data is large and important (có, dữ liệu lớn và quan trọng)."]], "t": [["database administrator (DBA)", "/ˈdeɪtəbeɪs ədˈmɪnɪstreɪtə/", "quản trị cơ sở dữ liệu"]]}, "7": {"t": [["administration", "/ədˌmɪnɪˈstreɪʃn/", "quản trị"]]}, "8": {"g": [["A DBA installs the DBMS, controls access, backs up data and fixes problems.", "Người quản trị CSDL cài đặt hệ quản trị, kiểm soát truy cập, sao lưu và khắc phục sự cố."]], "t": [["monitor", "/ˈmɒnɪtə/", "giám sát"], ["performance", "/pəˈfɔːməns/", "hiệu năng"]]}, "9": {"q": [["The disk is 95% full. What should the DBA do?", "Ổ đĩa đầy 95%. Người quản trị nên làm gì?", "Free space or add storage before it is full (giải phóng hoặc thêm dung lượng)."]]}, "10": {"q": [["Who updates the marks: the DBA, the programmer or the teacher?", "Ai cập nhật điểm: quản trị, lập trình viên hay giáo viên?", "The teacher, the end user (giáo viên)."]], "t": [["end user", "/end ˈjuːzə/", "người dùng cuối"]]}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"l": [["List three skills a DBA needs.", "Liệt kê ba kĩ năng người quản trị CSDL cần."]]}, "13": {"m": "Đây là cơ hội hướng nghiệp: cho HS đọc mục yêu cầu tiếng Anh trong tin tuyển dụng mẫu."}, "14": {"t": [["careful", "/ˈkeəfl/", "cẩn thận"], ["responsible", "/rɪˈspɒnsəbl/", "có trách nhiệm"]]}, "15": {"t": [["digital transformation", "/ˈdɪdʒɪtl ˌtrænsfəˈmeɪʃn/", "chuyển đổi số"]]}, "16": {"q": [["Will AI replace DBAs? What do you think?", "AI có thay thế người quản trị CSDL không? Em nghĩ sao?", "AI does routine work, but people still decide and take responsibility."]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["Name two jobs of a database administrator.", "Kể hai công việc của người quản trị CSDL.", "Back up data; control access rights."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
