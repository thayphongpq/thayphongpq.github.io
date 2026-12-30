/* Bài giảng song ngữ Anh – Việt · Tin học 11 (Tin học ứng dụng)
   Bài 4. Bên trong máy tính · 2 tiết (90 phút)
   Nguồn: SGK Tin học 11 tr.21–26 (qua trang tóm tắt tin-hoc/tin11-bai04.html). Chưa đối chiếu với tệp PowerPoint Bài 4
   (không tìm thấy trên Drive). Không dùng video (theo yêu cầu của thầy cho Tin 11).
   Thầy kiểm tra giúp: số tiết (soạn 2 tiết); slide 3 chưa ghi mã năng lực số và AI theo PPCT (tổ chưa đối chiếu), chỉ mô tả việc làm;
   slide 16 (bộ xử lí thần kinh NPU cho AI) là mở rộng ngoài SGK.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin11-bai04/. */
window.BAI_GIANG = {
  ma: "tin11-bai04",
  tieuDe: { vi: "Bài 4. Bên trong máy tính", en: "Lesson 4. Inside the computer" },
  tomTat: "../tin-hoc/tin11-bai04.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này (chạy Python ngay trên trang).", en: "Computer, TV (or projector); this bilingual slideshow (Python runs on the page)." },
        { vi: "Một số linh kiện cũ: CPU, thanh RAM, đĩa cứng, bảng mạch mở rộng (nếu có) để học sinh cầm xem.", en: "Some old parts: a CPU, a RAM stick, a hard disk, an expansion card (if available) for students to hold." },
        { vi: "Phiếu từ vựng và phiếu bài tập Worksheet 4 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 4 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 11 (Tin học ứng dụng), vở ghi.", en: "Informatics 11 textbook (Applied Informatics), notebook." },
        { vi: "Ôn lại hệ nhị phân (Tin học 10).", en: "Review the binary system (Informatics 10)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 4 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và cách đọc thông số “three point two gigahertz, eight cores”. Lớp khá: Mức 3 – nhóm giới thiệu bằng tiếng Anh cấu hình máy tính của phòng tin. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 4 in English. New classes: Level 1 – only the word list and reading specifications aloud (“three point two gigahertz, eight cores”). Stronger classes: Level 3 – groups present the specifications of a lab computer in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 4 (SGK có sẵn thuật ngữ tiếng Anh CPU, ALU, Control Unit, register, cache, core, RAM, ROM, logic gate); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "mainboard (motherboard)", am: "/ˈmeɪnbɔːd/", nghia: "bảng mạch chính", cau: "All the parts inside a computer are connected to the mainboard." },
        { tu: "central processing unit (CPU)", am: "/ˈsentrəl ˈprəʊsesɪŋ ˈjuːnɪt/", nghia: "bộ xử lí trung tâm", cau: "The CPU carries out the instructions of computer programs." },
        { tu: "clock speed", am: "/ˈklɒk spiːd/", nghia: "tần số đồng hồ xung", cau: "Clock speed is measured in gigahertz (GHz)." },
        { tu: "core", am: "/kɔː(r)/", nghia: "lõi (nhân) xử lí", cau: "A multi-core CPU can do several jobs at the same time." },
        { tu: "cache", am: "/kæʃ/", nghia: "bộ nhớ đệm", cau: "The cache holds data loaded in advance from the main memory." },
        { tu: "random access memory (RAM)", am: "/ˈrændəm ˈækses ˈmeməri/", nghia: "bộ nhớ truy cập ngẫu nhiên", cau: "Data in RAM is lost when the computer is turned off." },
        { tu: "logic gate", am: "/ˈlɒdʒɪk ɡeɪt/", nghia: "cổng lôgic", cau: "AND, OR and NOT are basic logic gates." },
        { tu: "carry", am: "/ˈkæri/", nghia: "số nhớ", cau: "One plus one in binary gives zero and a carry of one." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả chức năng thiết bị", en: "Describing what a part does" }, mau: ["The CPU carries out programs; the ALU does arithmetic and logic operations.", "RAM stores data temporarily while programs are running."] },
          { chucNang: { vi: "Đọc thông số", en: "Reading specifications" }, mau: ["This CPU runs at three point two gigahertz and has eight cores.", "The laptop has sixteen gigabytes of RAM and a five-hundred-gigabyte SSD."] },
          { chucNang: { vi: "Diễn đạt điều kiện lôgic", en: "Expressing logic conditions" }, mau: ["x AND y is 1 only when both x and y are 1.", "x XOR y is 1 when x and y are different."] }
        ],
        through: { vi: "Học sinh nói và viết tiếng Anh khi đọc thông số máy tính trong phòng tin, đọc bảng chân trị, sửa câu sai và đọc kết quả chương trình cộng nhị phân.", en: "Ss speak and write English when they read the lab computer's specifications, read truth tables, correct false statements and read the output of the binary adder program." }
      },
      c4: {
        content: { vi: "Thiết bị bên trong máy tính, chức năng và thông số hiệu năng; phép toán lôgic, mạch lôgic AND, OR, NOT; cộng nhị phân bằng mạch lôgic.", en: "Parts inside a computer, their functions and performance measures; logic operations, AND, OR and NOT circuits; binary addition with logic circuits." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả, đọc thông số và diễn đạt điều kiện lôgic.", en: "Use the frames in b) to describe parts, read specifications and express logic conditions." },
        cognition: { vi: "Phân loại bộ nhớ; suy luận z = x AND y, t = x XOR y từ bảng cộng; đánh giá thiết bị nào ảnh hưởng tốc độ máy.", en: "Classify memory; work out z = x AND y and t = x XOR y from the addition table; judge which parts affect speed." },
        culture: { vi: "Chọn mua máy tính theo thông số, không theo quảng cáo; giữ gìn linh kiện, an toàn điện khi mở máy.", en: "Choose a computer by its specifications, not by adverts; handle parts carefully and stay safe with electricity." }
      },
      phieu: {
        tomTat: [
          "Inside the computer, the CPU, RAM, storage and expansion cards are connected to the mainboard.",
          "The CPU has an ALU (arithmetic and logic) and a control unit; its speed is measured by clock speed (GHz); registers, cache and multiple cores make it faster.",
          "RAM is writable but loses data when the power is off; ROM is read-only and keeps data. Storage (HDD, SSD, optical discs) keeps data for a long time. Memory is measured by capacity and average access time.",
          "Logic gates AND, OR, NOT (and XOR) are the building blocks of digital devices. Adding two bits: carry z = x AND y, result t = x XOR y."
        ],
        viDu: {
          de: "Add the binary numbers 1001 and 1011, then check in decimal.",
          buoc: [
            "Step 1 – From the right: 1 + 1 = 10, write 0 carry 1; 0 + 1 + 1 = 10, write 0 carry 1.",
            "Step 2 – 0 + 0 + 1 = 1, write 1; 1 + 1 = 10, write 0 carry 1; write the last carry 1.",
            "Step 3 – Result 10100. Check: 9 + 11 = 20 = 16 + 4."
          ]
        },
        cau: [
          { loai: "chon", de: "Which part does all arithmetic and logic operations?", chon: ["Control unit", "ALU", "RAM", "ROM"], dung: 1, dap: "B. The ALU (arithmetic and logic unit)." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["cache", "bộ nhớ đệm"], ["core", "lõi xử lí"], ["logic gate", "cổng lôgic"], ["carry", "số nhớ"]], dap: "1 – bộ nhớ đệm; 2 – lõi xử lí; 3 – cổng lôgic; 4 – số nhớ." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Data in RAM is lost when the computer is turned off.", dung: true }, { en: "ROM usually has a larger capacity than RAM.", dung: false }, { en: "x OR y is 1 when at least one of x and y is 1.", dung: true }, { en: "A hard disk is faster than an SSD.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "Work out 1010 + 101 in binary and check it in decimal.", dap: "1111; 10 + 5 = 15." },
          { loai: "giaiThich", de: "Explain in English why the carry of a two-bit addition equals x AND y.", dap: "The carry is 1 only when both x and y are 1, which is exactly the AND operation." }
        ],
        nguon: "SGK Tin học 11 (Tin học ứng dụng), Bài 4, tr.21–26."
      },
      danhGia: {
        vatLi: [
          { vi: "Nhận diện được CPU, RAM, ROM, bộ nhớ ngoài, nêu chức năng và thông số hiệu năng.", en: "Identifies the CPU, RAM, ROM and storage, with their functions and performance measures." },
          { vi: "Nhận biết sơ đồ mạch AND, OR, NOT và lập được bảng chân trị.", en: "Recognises AND, OR and NOT circuits and completes their truth tables." },
          { vi: "Cộng được số nhị phân và giải thích vai trò của mạch lôgic trong phép cộng.", en: "Adds binary numbers and explains the role of logic circuits in addition." }
        ],
        ngonNgu: [
          { vi: "Đọc đúng thông số (GHz, GB, TB, cores).", en: "Reads specifications correctly (GHz, GB, TB, cores)." },
          { vi: "Diễn đạt được điều kiện lôgic bằng câu “… only when …”.", en: "Expresses logic conditions with “… only when …”." }
        ],
        exit: [
          { vi: "Viết một câu tiếng Anh nêu sự khác nhau giữa RAM và ROM.", en: "Write one English sentence about a difference between RAM and ROM." },
          { vi: "Tính 110 + 11 trong hệ nhị phân.", en: "Work out 110 + 11 in binary." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: bên trong thân máy có gì?", en: "Warm-up: what is inside the case?" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhớ lại cấu trúc chung của máy tính.", en: "Know the objectives; meet the key words; recall the general structure of a computer." },
        noiDung: { vi: "Mục tiêu; bảng 8 từ; Hình 4.1; trò ghép thẻ.", en: "Objectives; the 8-word list; Figure 4.1; the matching game." },
        sanPham: { vi: "Dự đoán các bộ phận bên trong; kết quả ghép thẻ.", en: "Guesses about the parts inside; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), chiếu Hình 4.1 và hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), shows Figure 4.1 and asks (slide 5), and explains the matching game (slide 6).", noi: [["What do you think is inside the computer case?", "Theo em bên trong thân máy có gì?"]] },
          thucHien: { vi: "HS đọc từ, chuyền tay linh kiện thật, đoán tên, chơi ghép thẻ.", en: "Ss read the words, pass round real parts, guess their names and play the matching game.", noi: [["Pass it round, please, and be careful.", "Chuyền tay nhau, cẩn thận nhé."]] },
          baoCao: { vi: "Nhóm nêu tên linh kiện đoán được.", en: "Groups name the parts they guessed.", noi: [["What is this part called?", "Bộ phận này tên là gì?"]] },
          ketLuan: { vi: "GV chốt các khối chính: CPU, bộ nhớ trong, bộ nhớ ngoài, thiết bị vào – ra.", en: "T sums up the main blocks: CPU, main memory, storage, input and output devices.", noi: [["Let's look at each part.", "Cùng tìm hiểu từng bộ phận."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 1: các thiết bị bên trong máy tính", en: "New knowledge 1: parts inside the computer" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nhận diện thiết bị bên trong, chức năng và thông số hiệu năng; xem thông số máy thật.", en: "Identify the parts inside, their functions and performance measures; check a real computer's specifications." },
        noiDung: { vi: "Hình 4.2, 4.3 (Hoạt động 1); CPU: ALU, bộ điều khiển, đồng hồ xung, thanh ghi, cache, lõi; RAM, ROM, bộ nhớ ngoài; xem Settings → About, Task Manager; Python tính thời gian một xung; Đúng/Sai.", en: "Figures 4.2 and 4.3 (Activity 1); CPU: ALU, control unit, clock, registers, cache, cores; RAM, ROM and storage; Settings → About and Task Manager; Python for the time of one clock cycle; true/false." },
        sanPham: { vi: "Bảng thiết bị – chức năng – thông số; thông số máy tính của nhóm; đáp án Đúng/Sai.", en: "A table of parts, functions and measures; the group computer's specifications; true/false answers." },
        toChuc: {
          chuyenGiao: { vi: "GV cho nhận diện thiết bị (slide 7), giảng CPU (slide 8), bộ nhớ (slide 9), giao xem thông số máy (slide 10).", en: "T has Ss identify the parts (slide 7), explains the CPU (slide 8) and memory (slide 9), and sets the specification task (slide 10).", noi: [["Open Settings, System, About. Read the processor and RAM.", "Mở Settings → System → About, đọc bộ xử lí và RAM."]] },
          thucHien: { vi: "Nhóm đọc thông số máy, ghi vào bảng; chạy chương trình Python.", en: "Groups read the computer's specifications and record them; they run the Python program.", noi: [["Write the clock speed and the number of cores.", "Ghi tần số xung và số lõi."]] },
          baoCao: { vi: "Hai nhóm đọc thông số bằng tiếng Anh; cả lớp chơi Đúng/Sai (slide 11).", en: "Two groups read their specifications in English; the class plays true/false (slide 11).", noi: [["Read your computer's specifications aloud.", "Đọc to thông số máy của nhóm."]] },
          ketLuan: { vi: "GV chốt bảng tổng hợp thiết bị – chức năng – thông số.", en: "T sums up the table of parts, functions and measures.", noi: [["Capacity and access time are the key measures of memory.", "Dung lượng và thời gian truy cập là thông số chính của bộ nhớ."]] }
        } },
      { ten: { vi: "Hình thành kiến thức 2: mạch lôgic và phép cộng nhị phân", en: "New knowledge 2: logic circuits and binary addition" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Nhận biết mạch AND, OR, NOT; giải thích vai trò mạch lôgic trong phép cộng nhị phân; biết NPU trong máy tính hiện đại.", en: "Recognise AND, OR and NOT circuits; explain the role of logic circuits in binary addition; know about NPUs in modern computers." },
        noiDung: { vi: "Bảng 4.1; mạch rơ le Hình 4.4–4.6; cổng lôgic Hình 4.7; bảng cộng Hình 4.8, 4.9; Hoạt động 2, Hình 4.10; chương trình Python cộng nhị phân bằng cổng lôgic; NPU cho AI.", en: "Table 4.1; relay circuits in Figures 4.4–4.6; logic gates in Figure 4.7; the addition table in Figures 4.8 and 4.9; Activity 2 and Figure 4.10; a Python binary adder built from gates; NPUs for AI." },
        sanPham: { vi: "Bảng chân trị; z = x AND y, t = x XOR y; kết quả 110 + 111 = 1101 từ chương trình.", en: "Truth tables; z = x AND y and t = x XOR y; the program output 110 + 111 = 1101." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng Bảng 4.1 (slide 12), mạch rơ le (slide 13), cổng lôgic và cộng nhị phân (slide 14), giao Hoạt động 2 và chương trình (slide 15), giới thiệu NPU (slide 16).", en: "T explains Table 4.1 (slide 12), the relay circuits (slide 13), logic gates and binary addition (slide 14), sets Activity 2 and the program (slide 15) and introduces NPUs (slide 16).", noi: [["When does the lamp light up in the AND circuit?", "Trong mạch AND, khi nào đèn sáng?"], ["Which logic operation gives the carry?", "Phép toán lôgic nào cho số nhớ?"]] },
          thucHien: { vi: "Cặp đôi so sánh bảng cộng với Bảng 4.1, tìm z và t; chạy chương trình với 110 và 111, rồi với 1001 và 1011.", en: "Pairs compare the addition table with Table 4.1 to find z and t; they run the program with 110 and 111, then with 1001 and 1011.", noi: [["Compare the columns z and t with Table 4.1.", "So sánh cột z, t với Bảng 4.1."]] },
          baoCao: { vi: "Một cặp trình bày z = x AND y, t = x XOR y; một HS đọc kết quả chương trình.", en: "One pair explains z = x AND y and t = x XOR y; one student reads the program output.", noi: [["The carry is one only when both bits are one.", "Số nhớ bằng 1 chỉ khi cả hai bit bằng 1."]] },
          ketLuan: { vi: "GV chốt: mọi mạch lôgic đều xây dựng được từ AND, OR, NOT; mọi thiết bị số đều dùng mạch lôgic.", en: "T concludes: every logic circuit can be built from AND, OR and NOT; every digital device uses logic circuits.", noi: [["No logic circuits, no computers.", "Không có mạch lôgic thì không có máy tính."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ LOGIC.", en: "A 6-box game; the LOGIC crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá LOGIC.", en: "Mystery box answers; the keyword LOGIC." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; luyện tập và vận dụng SGK (thiết bị ảnh hưởng tốc độ; chỉ số flops); chuẩn bị Bài 5.", en: "Key points; textbook practice and application (parts that affect speed; the flops measure); preparing for Lesson 5." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 5 (slide 20).", en: "T comments and asks Ss to prepare Lesson 5 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 1. Máy tính và xã hội tri thức", en: "Topic 1. Computers and the knowledge society" },
      tieu: { vi: "Bài 4. Bên trong máy tính", en: "Lesson 4. Inside the computer" },
      khoi: [
        { p: { vi: "Tin học 11 · Tin học ứng dụng", en: "Informatics 11 · Applied Informatics" } },
        { p: { vi: "Thời lượng: 2 tiết (theo kế hoạch giáo dục)", en: "Time: 2 periods (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we open the computer case.", "Chào cả lớp. Hôm nay chúng ta mở thân máy tính ra xem."],
        ["Lesson 4: Inside the computer.", "Bài 4: Bên trong máy tính."]
      ],
      lenh: [["Open your textbooks to page 21, please.", "Các em mở sách trang 21."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Nhận diện được một số thiết bị bên trong máy tính với chức năng và các thông số đo hiệu năng của chúng.", en: "Identify some parts inside a computer, their functions and their performance measures." },
          { vi: "Nhận biết được sơ đồ các mạch lôgic AND, OR, NOT.", en: "Recognise the diagrams of AND, OR and NOT logic circuits." },
          { vi: "Giải thích được vai trò của các mạch lôgic trong thực hiện các tính toán nhị phân.", en: "Explain the role of logic circuits in binary calculations." },
          { vi: "Đọc thông số máy tính và bảng chân trị bằng tiếng Anh.", en: "Read computer specifications and truth tables in English." }
        ] }
      ],
      giang: [["By the end of the lesson, you will know how a computer adds two numbers.", "Cuối bài, các em sẽ biết máy tính cộng hai số như thế nào."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, { vi: "Xem và hiểu thông số phần cứng của máy tính (bộ xử lí, RAM, ổ đĩa) để chọn và dùng thiết bị phù hợp.", en: "Find and understand a computer's hardware specifications (processor, RAM, drives) to choose and use devices well." }],
            [{ vi: "AI", en: "AI" }, { vi: "Biết phần cứng nào giúp chạy ứng dụng AI: lõi xử lí, GPU, bộ xử lí thần kinh (NPU).", en: "Know which hardware runs AI apps: processor cores, GPUs and neural processing units (NPUs)." }]
          ] } }
      ],
      giang: [["Knowing the specifications helps you choose the right computer.", "Hiểu thông số giúp các em chọn đúng máy tính."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["mainboard (motherboard)", "/ˈmeɪnbɔːd/", "bảng mạch chính"],
            ["central processing unit (CPU)", "/ˈsentrəl ˈprəʊsesɪŋ ˈjuːnɪt/", "bộ xử lí trung tâm"],
            ["clock speed", "/ˈklɒk spiːd/", "tần số đồng hồ xung"],
            ["core", "/kɔː(r)/", "lõi (nhân) xử lí"],
            ["cache", "/kæʃ/", "bộ nhớ đệm"],
            ["random access memory (RAM)", "/ˈrændəm ˈækses ˈmeməri/", "bộ nhớ truy cập ngẫu nhiên"],
            ["logic gate", "/ˈlɒdʒɪk ɡeɪt/", "cổng lôgic"],
            ["carry", "/ˈkæri/", "số nhớ"]
          ] } }
      ],
      tu: [["cache", "/kæʃ/", "bộ nhớ đệm"], ["gigahertz", "/ˈɡɪɡəhɜːts/", "gigahec"]],
      giang: [["Cache sounds like cash, the money word.", "Cache đọc giống cash (tiền mặt)."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Bên trong thân máy có gì?", en: "What is inside the computer case?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai04/tin11-h04-1.svg", w: 520, h: 270, alt: "Sơ đồ cấu tạo chức năng của máy tính", chu: { vi: "Hình 4.1. Sơ đồ cấu tạo chức năng của máy tính", en: "Figure 4.1. The functional structure of a computer" } }],
          [{ p: { vi: "Em đã biết máy tính gồm: bộ xử lí trung tâm, bộ nhớ trong, bộ nhớ ngoài, thiết bị vào – ra. Nhưng mở thân máy ra, em sẽ thấy những gì?", en: "You know a computer has a CPU, main memory, storage and input/output devices. But what will you see when you open the case?" } }]
        ] }
      ],
      giang: [["You have seen the screen, the keyboard and the mouse. What is hidden inside the case?", "Các em đã thấy màn hình, bàn phím, chuột. Bên trong thân máy giấu gì?"]],
      hoiGV: [["Which part is the brain of the computer?", "Bộ phận nào là “bộ não” của máy tính?", "CPU."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["mainboard", "bảng mạch chính"],
          ["central processing unit", "bộ xử lí trung tâm"],
          ["core", "lõi xử lí"],
          ["cache", "bộ nhớ đệm"],
          ["read-only memory", "bộ nhớ chỉ đọc"],
          ["logic gate", "cổng lôgic"]
        ] } }
      ],
      giang: [["Match each English term with its Vietnamese meaning.", "Ghép mỗi thuật ngữ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Các thiết bị bên trong máy tính", en: "Period 1 · 1. Parts inside the computer" },
      tieu: { vi: "Hoạt động 1: đây là những thiết bị gì?", en: "Activity 1: what are these parts?" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai04/tin11-h04-2.svg", w: 520, h: 210, alt: "CPU, đĩa cứng, thanh RAM, bảng mạch mở rộng", chu: { vi: "Hình 4.2. Một số thiết bị bên trong máy tính", en: "Figure 4.2. Some parts inside a computer" } }],
          [{ hinh: "tin11-bai04/tin11-h04-3.svg", w: 520, h: 330, alt: "Bảng mạch chính với CPU, RAM, cổng kết nối", chu: { vi: "Hình 4.3. Bên trong máy tính", en: "Figure 4.3. Inside the computer" } }]
        ] },
        { p: { vi: "a) CPU · b) đĩa cứng (bộ nhớ ngoài) · c) thanh RAM (bộ nhớ trong) · d) bảng mạch mở rộng. Tất cả gắn trên **bảng mạch chính**.", en: "a) CPU · b) hard disk (storage) · c) RAM stick (main memory) · d) expansion card. They are all connected to the **mainboard**." } }
      ],
      giang: [
        ["Look at Figure 4.2. Can you name parts a, b, c and d?", "Xem Hình 4.2: em gọi được tên a, b, c, d không?"],
        ["All of them are connected to one big board: the mainboard.", "Tất cả gắn vào một bảng mạch lớn: bảng mạch chính."]
      ],
      lenh: [["Pass the parts round carefully.", "Chuyền tay linh kiện cẩn thận."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1a. Bộ xử lí trung tâm", en: "Period 1 · 1a. The central processing unit" },
      tieu: { vi: "CPU – bộ phận quan trọng nhất", en: "The CPU – the most important part" },
      khoi: [
        { ds: [
          { vi: "**ALU** (bộ số học và lôgic): thực hiện mọi phép tính số học và lôgic.", en: "**ALU** (arithmetic and logic unit): does all arithmetic and logic operations." },
          { vi: "**Bộ điều khiển** (Control Unit): phối hợp đồng bộ các thiết bị, đảm bảo máy chạy đúng chương trình.", en: "**Control unit**: coordinates all the parts and makes sure the program runs correctly." },
          { vi: "**Đồng hồ xung**: tốc độ CPU đo bằng tần số xung, thường là **GHz** (1 tỉ xung mỗi giây).", en: "**Clock**: CPU speed is measured by clock speed, usually in **GHz** (one billion cycles per second)." },
          { vi: "**Thanh ghi** (register) và **bộ nhớ đệm** (cache): lưu tạm lệnh, dữ liệu để CPU truy cập rất nhanh.", en: "**Registers** and **cache**: store instructions and data temporarily for very fast access." },
          { vi: "**Đa lõi** (multi-core): nhiều đơn vị xử lí trong một chíp → làm song song nhiều việc.", en: "**Multi-core**: several processing units on one chip → many jobs in parallel." }
        ] }
      ],
      giang: [
        ["The CPU has two main parts: the ALU and the control unit.", "CPU có hai bộ phận chính: ALU và bộ điều khiển."],
        ["A 3 GHz CPU produces three billion clock cycles every second.", "CPU 3 GHz tạo ra ba tỉ xung mỗi giây."]
      ],
      hoiGV: [["Can we measure CPU speed by the number of operations per second?", "Có đo tốc độ CPU bằng số phép tính mỗi giây được không?", "Được (flops), nhưng phụ thuộc loại phép tính; SGK dùng GHz."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · 1b–c. Bộ nhớ trong và bộ nhớ ngoài", en: "Period 1 · 1b–c. Main memory and storage" },
      tieu: { vi: "RAM, ROM và bộ nhớ ngoài", en: "RAM, ROM and storage" },
      khoi: [
        { bang: {
          dau: [{ vi: "Thiết bị", en: "Part" }, { vi: "Chức năng", en: "Function" }, { vi: "Thông số", en: "Measures" }],
          hang: [
            ["RAM", { vi: "Ghi dữ liệu tạm thời khi chạy chương trình; tắt máy thì mất", en: "Stores data temporarily while programs run; lost when the power is off" }, { vi: "Dung lượng (GB); thời gian truy cập", en: "Capacity (GB); access time" }],
            ["ROM", { vi: "Chỉ đọc; lưu dữ liệu hệ thống, chương trình khởi động", en: "Read-only; stores system data and start-up programs" }, { vi: "Dung lượng nhỏ hơn, truy cập chậm hơn RAM", en: "Smaller and slower than RAM" }],
            [{ vi: "Bộ nhớ ngoài", en: "Storage" }, { vi: "Lưu lâu dài, không cần nguồn nuôi: đĩa cứng, SSD, đĩa quang", en: "Keeps data without power: hard disks, SSDs, optical discs" }, { vi: "Dung lượng (GB, TB); SSD nhanh hơn đĩa cứng, đĩa cứng nhanh hơn đĩa quang", en: "Capacity (GB, TB); SSD faster than HDD, HDD faster than optical discs" }]
          ] } },
        { ghiNho: [{ vi: "Hai thông số quan trọng nhất của bộ nhớ: **dung lượng** và **thời gian truy cập trung bình**.", en: "The two key measures of memory: **capacity** and **average access time**." }] }
      ],
      giang: [
        ["RAM is like a desk: you work on it, but it is cleared when you leave.", "RAM như mặt bàn làm việc: dùng khi làm, rời đi thì dọn sạch."],
        ["Storage is like a bookshelf: it keeps things for a long time.", "Bộ nhớ ngoài như giá sách: cất giữ lâu dài."]
      ],
      hoiGV: [["Is the price a measure of memory quality?", "Giá tiền có phải thông số đo chất lượng bộ nhớ không?", "Không: thông số là dung lượng và thời gian truy cập."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: xem thông số máy tính của em", en: "Hands-on: check your computer's specifications" },
      khoi: [
        { so: [
          { vi: "Windows: **Settings → System → About**: đọc Processor (CPU, GHz) và Installed RAM.", en: "Windows: **Settings → System → About**: read Processor (CPU, GHz) and Installed RAM." },
          { vi: "Nhấn **Ctrl + Shift + Esc** → Task Manager → **Performance**: xem số lõi (Cores), dung lượng ổ đĩa, loại ổ (HDD/SSD).", en: "Press **Ctrl + Shift + Esc** → Task Manager → **Performance**: see the number of cores, disk size and type (HDD/SSD)." },
          { vi: "Nhập tần số xung vào chương trình để biết một xung kéo dài bao lâu.", en: "Type the clock speed into the program to find how long one cycle lasts." }
        ] },
        { py: "ghz = float(input(\"Clock speed (GHz): \"))\nxung_moi_giay = ghz * 10**9\nthoi_gian_ns = 1 / xung_moi_giay * 10**9\nprint(\"Cycles per second:\", int(xung_moi_giay))\nprint(\"One cycle lasts\", round(thoi_gian_ns, 3), \"nanoseconds\")", vao: "3.2" }
      ],
      giang: [
        ["Find the processor and the RAM of your computer, then read them aloud in English.", "Tìm bộ xử lí và RAM của máy, đọc to bằng tiếng Anh."],
        ["At 3.2 GHz, one clock cycle lasts about 0.3 nanoseconds.", "Ở 3,2 GHz, một xung kéo dài khoảng 0,3 nano giây."]
      ],
      lenh: [["Open Task Manager.", "Mở Task Manager."], ["Click Run.", "Bấm Chạy."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "ALU thực hiện các phép tính số học và lôgic.", en: "The ALU does arithmetic and logic operations.", dung: true },
          { vi: "Tắt máy thì dữ liệu trong ROM bị xoá.", en: "Data in ROM is lost when the computer is turned off.", dung: false, giai: { vi: "Dữ liệu trong RAM mới bị xoá; ROM giữ được lâu dài.", en: "Data in RAM is lost; ROM keeps its data." } },
          { vi: "CPU nhiều lõi có thể làm song song nhiều việc.", en: "A multi-core CPU can do several jobs in parallel.", dung: true },
          { vi: "Đĩa cứng truy cập nhanh hơn SSD.", en: "A hard disk is faster than an SSD.", dung: false, giai: { vi: "SSD nhanh hơn nhiều vì không có bộ phận cơ.", en: "An SSD is much faster because it has no moving parts." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2a. Phép toán lôgic", en: "Period 2 · 2a. Logic operations" },
      tieu: { vi: "Bảng 4.1. Một số phép toán lôgic", en: "Table 4.1. Some logic operations" },
      khoi: [
        { bang: {
          dau: ["x", "y", "x AND y", "x OR y", "NOT x", "x XOR y"],
          hang: [
            ["1", "1", "1", "1", "0", "0"],
            ["1", "0", "0", "1", "0", "1"],
            ["0", "1", "0", "1", "1", "1"],
            ["0", "0", "0", "0", "1", "0"]
          ] } },
        { ds: [
          { vi: "**AND** bằng 1 chỉ khi cả x và y đều bằng 1. **OR** bằng 1 khi ít nhất một trong hai bằng 1.", en: "**AND** is 1 only when both x and y are 1. **OR** is 1 when at least one of them is 1." },
          { vi: "**NOT** cho giá trị ngược lại. **XOR** bằng 1 khi x và y khác nhau.", en: "**NOT** gives the opposite value. **XOR** is 1 when x and y are different." }
        ] }
      ],
      giang: [
        ["Logic values have only two states: true and false, written as 1 and 0.", "Đại lượng lôgic chỉ có hai giá trị: đúng và sai, viết là 1 và 0."],
        ["Read the table with me: one AND one is one.", "Đọc bảng cùng thầy: 1 AND 1 bằng 1."]
      ]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2a. Thể hiện vật lí của phép toán lôgic", en: "Period 2 · 2a. Logic operations as circuits" },
      tieu: { vi: "Mạch rơ le AND, OR, NOT", en: "Relay circuits for AND, OR and NOT" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai04/tin11-h04-4.svg", w: 520, h: 220, alt: "Hai rơ le mắc nối tiếp", chu: { vi: "Hình 4.4. AND – nối tiếp", en: "Figure 4.4. AND – in series" } }],
          [{ hinh: "tin11-bai04/tin11-h04-5.svg", w: 520, h: 250, alt: "Hai rơ le mắc song song", chu: { vi: "Hình 4.5. OR – song song", en: "Figure 4.5. OR – in parallel" } }],
          [{ hinh: "tin11-bai04/tin11-h04-6.svg", w: 520, h: 210, alt: "Một rơ le thường đóng", chu: { vi: "Hình 4.6. NOT – thường đóng", en: "Figure 4.6. NOT – normally closed" } }]
        ] },
        { p: { vi: "Quy ước: có dòng điện = 1, không có dòng điện = 0. Đèn sáng là kết quả phép toán. Máy tính thật dùng mạch điện tử, vi mạch có cùng tính năng.", en: "Convention: current = 1, no current = 0. The lamp shows the result. Real computers use electronic circuits and chips that work the same way." } }
      ],
      giang: [
        ["In the AND circuit, the relays are in series: the lamp lights only when both relays have power.", "Mạch AND: hai rơ le nối tiếp, đèn chỉ sáng khi cả hai có điện."],
        ["In the OR circuit, they are in parallel. In the NOT circuit, the relay is normally closed.", "Mạch OR: song song. Mạch NOT: rơ le thường đóng."]
      ],
      hoiGV: [["In the NOT circuit, when does the lamp light up?", "Trong mạch NOT, khi nào đèn sáng?", "Khi rơ le không có điện (đầu vào 0)."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · 2b. Cổng lôgic và phép cộng nhị phân", en: "Period 2 · 2b. Logic gates and binary addition" },
      tieu: { vi: "Cổng lôgic, bảng cộng nhị phân", en: "Logic gates and the binary addition table" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai04/tin11-h04-7.svg", w: 520, h: 140, alt: "Kí hiệu cổng AND, OR, NOT, XOR", chu: { vi: "Hình 4.7. Kí hiệu cổng lôgic", en: "Figure 4.7. Logic gate symbols" } }],
          [{ hinh: "tin11-bai04/tin11-h04-8.svg", w: 520, h: 190, alt: "Bảng cộng nhị phân", chu: { vi: "Hình 4.8. Bảng cộng", en: "Figure 4.8. The addition table" } },
           { hinh: "tin11-bai04/tin11-h04-9.svg", w: 520, h: 200, alt: "110 + 111 = 1101", chu: { vi: "Hình 4.9. 110 + 111 = 1101 (6 + 7 = 13)", en: "Figure 4.9. 110 + 111 = 1101 (6 + 7 = 13)" } }]
        ] },
        { p: { vi: "Mạch lôgic thực hiện các phép toán lôgic cơ bản gọi là **cổng lôgic**. Cộng nhị phân: cộng từng chữ số từ phải sang trái, có thể **nhớ** sang hàng bên trái; chỉ khi 1 + 1 mới phát sinh số nhớ.", en: "Circuits for the basic logic operations are called **logic gates**. Binary addition: add digit by digit from right to left, with a **carry** to the left; only 1 + 1 makes a carry." } }
      ],
      giang: [["One plus one in binary is one-zero: write zero, carry one.", "1 + 1 trong hệ nhị phân bằng 10: viết 0, nhớ 1."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · 2c. Mạch cộng 2 bit · Thực hành", en: "Period 2 · 2c. A two-bit adder · Hands-on" },
      tieu: { vi: "Hoạt động 2 và chương trình cộng nhị phân bằng cổng lôgic", en: "Activity 2 and a binary adder built from logic gates" },
      khoi: [
        { cot: [
          [{ hinh: "tin11-bai04/tin11-h04-10.svg", w: 520, h: 260, alt: "Mạch cộng hai bit: z = x AND y, t = x XOR y", chu: { vi: "Hình 4.10. Mạch cộng: số nhớ z = x AND y, kết quả t = x XOR y", en: "Figure 4.10. The adder: carry z = x AND y, result t = x XOR y" } }],
          [{ py: "def AND(a, b): return a & b\ndef OR(a, b): return a | b\ndef XOR(a, b): return a ^ b\n\ndef cong_bit(x, y, nho):\n    t = XOR(XOR(x, y), nho)\n    z = OR(AND(x, y), AND(nho, XOR(x, y)))\n    return t, z\n\na = input(\"First binary number: \")\nb = input(\"Second binary number: \")\nn = max(len(a), len(b))\na, b = a.zfill(n), b.zfill(n)\nnho, kq = 0, \"\"\nfor i in range(n - 1, -1, -1):\n    t, nho = cong_bit(int(a[i]), int(b[i]), nho)\n    kq = str(t) + kq\nif nho:\n    kq = \"1\" + kq\nprint(a, \"+\", b, \"=\", kq)", vao: "110\n111" }]
        ] },
        { p: { vi: "Chạy với 110 và 111, rồi thử 1001 và 1011. Mọi mạch lôgic đều xây dựng được từ **AND, OR, NOT**.", en: "Run it with 110 and 111, then try 1001 and 1011. Every logic circuit can be built from **AND, OR and NOT**." } }
      ],
      giang: [
        ["Compare columns z and t of the addition table with Table 4.1. Which operations are they?", "So sánh cột z, t của bảng cộng với Bảng 4.1: đó là phép toán nào?"],
        ["The program adds binary numbers using only the gates AND, OR and XOR.", "Chương trình cộng số nhị phân chỉ bằng các cổng AND, OR, XOR."]
      ],
      lenh: [["Click Run.", "Bấm Chạy."], ["Try another pair of numbers.", "Thử cặp số khác."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Phần cứng cho trí tuệ nhân tạo", en: "Hardware for artificial intelligence" },
      khoi: [
        { ds: [
          { vi: "AI cần thực hiện rất nhiều phép tính cùng lúc → dùng CPU **nhiều lõi** và **GPU** (bộ xử lí đồ hoạ) có hàng nghìn lõi nhỏ.", en: "AI needs a huge number of calculations at the same time → it uses **multi-core** CPUs and **GPUs** with thousands of small cores." },
          { vi: "Nhiều máy tính, điện thoại mới có **NPU** (bộ xử lí thần kinh) chuyên chạy AI: nhận dạng giọng nói, làm mờ phông nền khi gọi video, dịch trực tiếp.", en: "Many new computers and phones have an **NPU** (neural processing unit) for AI: speech recognition, background blur in video calls, live translation." },
          { vi: "Bên trong GPU, NPU vẫn là hàng tỉ cổng lôgic như em vừa học.", en: "Inside GPUs and NPUs there are still billions of logic gates, just like the ones you have learnt." }
        ] }
      ],
      giang: [["Even the most advanced AI chips are built from simple logic gates.", "Chíp AI hiện đại nhất cũng được xây từ những cổng lôgic đơn giản."]],
      hoiGV: [["Does your phone have an NPU? How could you find out?", "Điện thoại của em có NPU không? Tìm hiểu bằng cách nào?", "Xem thông số chíp trên trang chính thức của hãng."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Tốc độ CPU thường đo bằng đơn vị nào?", en: "What unit is usually used for CPU speed?" }, chon: ["GB", "GHz", "TB"], dung: 1, dap: { vi: "GHz.", en: "GHz." } },
          { cau: { vi: "1 AND 0 bằng bao nhiêu?", en: "What is 1 AND 0?" }, chon: ["0", "1"], dung: 0, dap: { vi: "0.", en: "0." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Tính 1010 + 101 (nhị phân).", en: "Work out 1010 + 101 in binary." }, dap: { vi: "1111 (10 + 5 = 15).", en: "1111 (10 + 5 = 15)." } },
          { cau: { vi: "Thiết bị nào ảnh hưởng đến tốc độ xử lí của máy tính?", en: "Which parts affect a computer's speed?" }, dap: { vi: "CPU (GHz, số lõi, cache), RAM (dung lượng, thời gian truy cập), bộ nhớ ngoài (SSD nhanh hơn HDD).", en: "The CPU (GHz, cores, cache), RAM (capacity, access time) and storage (SSD faster than HDD)." } },
          { cau: { vi: "Kết quả t của phép cộng hai bit là phép toán lôgic nào?", en: "Which logic operation gives the result bit t of a two-bit addition?" }, chon: ["AND", "OR", "XOR"], dung: 2, dap: { vi: "XOR.", en: "XOR." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "LOGIC", hang: [
          { dap: "CLOCK", vt: 1, goiY: { vi: "Đồng hồ xung (tiếng Anh) đồng bộ hoạt động của máy.", en: "It sends pulses that keep all the parts in step." } },
          { dap: "ROM", vt: 1, goiY: { vi: "Bộ nhớ chỉ đọc (viết tắt).", en: "Read-only memory (short form)." } },
          { dap: "GIGAHERTZ", vt: 0, goiY: { vi: "Đơn vị đo tần số xung: một tỉ xung mỗi giây.", en: "The unit of clock speed: one billion cycles per second." } },
          { dap: "INPUT", vt: 0, goiY: { vi: "Đầu vào (tiếng Anh) của một mạch lôgic.", en: "A logic circuit has an … and an output." } },
          { dap: "CACHE", vt: 0, goiY: { vi: "Bộ nhớ đệm (tiếng Anh).", en: "A small, fast memory with data loaded in advance." } }
        ], loiKet: { vi: "LOGIC – mạch lôgic là nền tảng của mọi thiết bị số.", en: "LOGIC – logic circuits are the foundation of every digital device." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Các thiết bị gắn trên bảng mạch chính: CPU (ALU, bộ điều khiển; đo bằng GHz, số lõi), bộ nhớ trong (RAM, ROM), bộ nhớ ngoài.", en: "Parts on the mainboard: the CPU (ALU, control unit; measured in GHz and cores), main memory (RAM, ROM) and storage." },
          { vi: "Thông số bộ nhớ: dung lượng và thời gian truy cập trung bình.", en: "Memory measures: capacity and average access time." },
          { vi: "Mọi mạch lôgic xây dựng được từ AND, OR, NOT; cộng hai bit: số nhớ = x AND y, kết quả = x XOR y.", en: "Every logic circuit can be built from AND, OR and NOT; adding two bits: carry = x AND y, result = x XOR y." }
        ] },
        { so: [
          { vi: "Hoàn thành Worksheet 4; làm phép cộng 1001 + 1011 và đổi sang hệ thập phân.", en: "Finish Worksheet 4; work out 1001 + 1011 and convert it to decimal." },
          { vi: "Vận dụng: tìm hiểu chỉ số flops và tốc độ của một siêu máy tính.", en: "Application: find out about the flops measure and the speed of a supercomputer." },
          { vi: "Chuẩn bị Bài 5. Kết nối máy tính với các thiết bị số.", en: "Prepare for Lesson 5. Connecting a computer to digital devices." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 5. Kết nối máy tính với các thiết bị số.", en: "See you in Lesson 5. Connecting a computer to digital devices." } }],
      giang: [["Thank you, everyone. See you next lesson.", "Cảm ơn cả lớp. Hẹn gặp lại bài sau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"g": [["Inside the case there is a mainboard with the CPU, memory and other parts.", "Trong thùng máy có bảng mạch chính với CPU, bộ nhớ và các bộ phận khác."]], "q": [["Which part do you think is the 'brain' of the computer?", "Theo em bộ phận nào là 'bộ não' của máy tính?", "The CPU (bộ xử lí trung tâm)."]], "t": [["case", "/keɪs/", "thùng máy"]], "m": "Nếu có thùng máy cũ, mở nắp cho HS nhìn trực tiếp."}, "7": {"l": [["Point to the RAM and say its name.", "Chỉ vào thanh RAM và nói tên."]], "m": "Chuyền tay linh kiện cũ (RAM, ổ cứng) cho HS cầm, nhắc không chạm chân tiếp xúc."}, "8": {"g": [["The ALU does arithmetic and logic operations.", "Bộ số học – logic thực hiện phép tính số học và logic."], ["The control unit tells the other parts what to do.", "Bộ điều khiển chỉ huy các bộ phận khác."]], "q": [["What does 3.2 GHz tell you about a CPU?", "3,2 GHz cho em biết gì về CPU?", "Its clock speed: 3.2 billion pulses per second (tốc độ xung nhịp)."]], "t": [["control unit", "/kənˈtrəʊl ˌjuːnɪt/", "bộ điều khiển"], ["clock speed", "/klɒk spiːd/", "tốc độ xung nhịp"], ["core", "/kɔː/", "lõi"]]}, "9": {"g": [["RAM loses its data when the power is off. ROM keeps it.", "RAM mất dữ liệu khi tắt điện. ROM thì giữ lại."]], "q": [["Why does a computer with more RAM run many apps more smoothly?", "Vì sao máy nhiều RAM chạy nhiều ứng dụng mượt hơn?", "More programs and data can stay in fast memory at once (chứa được nhiều chương trình cùng lúc)."]], "t": [["volatile", "/ˈvɒlətaɪl/", "mất dữ liệu khi tắt điện"], ["storage", "/ˈstɔːrɪdʒ/", "bộ nhớ lưu trữ"]], "m": "Ví dụ: RAM như mặt bàn học, ổ cứng như tủ sách."}, "10": {"l": [["Write down your CPU and RAM.", "Ghi lại CPU và RAM của máy em."]], "m": "So sánh cấu hình vài máy trong phòng; hỏi máy nào nên dùng cho phần mềm nặng."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]], "m": "Với câu sai, mời HS sửa thành câu đúng bằng tiếng Anh."}, "12": {"g": [["AND gives 1 only when both inputs are 1.", "AND cho 1 chỉ khi cả hai đầu vào là 1."], ["XOR gives 1 when the two inputs are different.", "XOR cho 1 khi hai đầu vào khác nhau."]], "q": [["What is 1 XOR 1?", "1 XOR 1 bằng bao nhiêu?", "0"]], "t": [["input", "/ˈɪnpʊt/", "đầu vào"], ["output", "/ˈaʊtpʊt/", "đầu ra"]], "m": "Cho HS giơ một hoặc hai tay làm đầu vào; cả lớp đọc kết quả AND, OR."}, "13": {"g": [["Two switches in series make AND; in parallel they make OR.", "Hai công tắc nối tiếp tạo AND; song song tạo OR."]], "q": [["In the series circuit, when does the lamp turn on?", "Trong mạch nối tiếp, khi nào đèn sáng?", "Only when both switches are closed (khi cả hai công tắc đóng)."]], "t": [["relay", "/ˈriːleɪ/", "rơ le"], ["series", "/ˈsɪəriːz/", "nối tiếp"], ["parallel", "/ˈpærəlel/", "song song"]], "m": "Liên hệ kiến thức mạch điện Vật lí 11 để HS hiểu nhanh."}, "14": {"t": [["logic gate", "/ˈlɒdʒɪk ɡeɪt/", "cổng logic"]], "q": [["In binary, what is 1 + 1?", "Trong hệ nhị phân, 1 + 1 bằng bao nhiêu?", "10 (viết 0, nhớ 1)."]]}, "15": {"g": [["The sum bit uses XOR and the carry bit uses AND.", "Bit tổng dùng XOR, bit nhớ dùng AND."]], "t": [["carry", "/ˈkæri/", "nhớ (khi cộng)"], ["adder", "/ˈædə/", "mạch cộng"]], "m": "Cho HS điền bảng cộng hai bit rồi so với bảng XOR, AND để tự phát hiện."}, "16": {"g": [["AI needs many calculations at the same time, so it uses GPUs with thousands of cores.", "AI cần nhiều phép tính cùng lúc nên dùng GPU có hàng nghìn lõi."]], "t": [["GPU", "/ˌdʒiː piː ˈjuː/", "bộ xử lí đồ hoạ"]]}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What are the two main parts of a CPU?", "Hai bộ phận chính của CPU là gì?", "The ALU and the control unit."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]], "m": "Gọi 2–3 HS tóm tắt bài bằng một câu tiếng Anh."}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
