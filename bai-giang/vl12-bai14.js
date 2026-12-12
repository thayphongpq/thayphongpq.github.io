/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương III. Từ trường – Bài 14. Từ trường
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 19; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 3.1.NC1a, 2.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint: CHƯA ĐỐI CHIẾU ĐƯỢC. Cả hai tệp của bài đều đọc ra rỗng (công cụ Drive không trả chữ – tệp rất nặng):
     bộ KGV "VL12_KNTT_C3. Bài 14. Từ trường.pptx" (khoảng 180 MB) và bộ PPTVL 12 "Bai 14 Từ trường.pptx"
     (fileId 1A7H6KOWTwNys1BFM_lX0BlJNu6hPB_xc, khoảng 126 MB). Đã thử đọc mỗi tệp hai lần.
     → Bài giảng soạn theo SGK Vật lí 12 Kết nối tri thức và Phụ lục I/III; trang bài học bai/vl12-b14-tu-truong.json
       (tên tiếng Anh, thuật ngữ, ví dụ). Thầy nên đối chiếu với PowerPoint gốc (phần khởi động, bài tập) và thay nếu cần.
   - Hình: vẽ mới trong thư mục vl12-bai14/ (từ phổ nam châm thẳng – đường sức tính theo mô hình hai cực từ; dòng điện thẳng;
     ống dây – đường sức tính theo mô hình hai hàng dòng điện; ba loại tương tác từ; hệ thống mô phỏng từ trường).
   CẦN XEM LẠI (thầy xem lại)
   - Không ghi số trang SGK cho bài này (chưa đối chiếu được PowerPoint/SGK bản giấy).
   - Bài 14 SGK chỉ nêu "hướng của từ trường" (theo kim nam châm thử); độ lớn cảm ứng từ B và đơn vị tesla để sang Bài 15.
   - Mục quy tắc nắm tay phải cho dòng điện thẳng và ống dây: theo trang bài học và kiến thức lớp 9/11; thầy kiểm tra
     SGK KNTT có yêu cầu phần ống dây ở Bài 14 không (nếu không, slide 12 dùng như phần mở rộng).
   - Câu hỏi luyện tập, ô chữ, hộp quà: tự soạn theo yêu cầu cần đạt (không lấy từ PowerPoint).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Không có video, không liên kết ngoài trang. */
window.BAI_GIANG = {
  ma: "vl12-bai14",
  tomTat: "../#/bai/bai-14-tu-truong",
  tieuDe: { vi: "Bài 14. Từ trường", en: "Lesson 14. Magnetic fields" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Từ trường", en: "Chapter III. Magnetic fields" },
      tieu: { vi: "Bài 14. Từ trường", en: "Lesson 14. Magnetic fields" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 19 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 19 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start Chapter Three: magnetic fields.", "Chào cả lớp. Hôm nay chúng ta bắt đầu Chương III: Từ trường."],
        ["Lesson 14 is about magnetic fields and magnetic field lines.", "Bài 14 tìm hiểu về từ trường và đường sức từ."],
        ["We will make field patterns with iron filings and magnets.", "Chúng ta sẽ tạo từ phổ bằng mạt sắt và nam châm."]
      ],
      lenh: [["Please sit in your groups of four or five.", "Các em ngồi theo nhóm 4–5 bạn."], ["Put your phones and bank cards away from the magnets.", "Để điện thoại và thẻ ngân hàng xa nam châm."]],
      tu: [["magnetic field", "/mæɡˈnetɪk fiːld/", "từ trường"], ["magnet", "/ˈmæɡnət/", "nam châm"], ["chapter", "/ˈtʃæptə(r)/", "chương"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 19, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Từ trường (tương tác từ, khái niệm), II. Đường sức từ – thí nghiệm từ phổ, định nghĩa, tính chất (slide 4–10). Tiết 2: từ trường của dòng điện thẳng và ống dây, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 11–21). Chuẩn bị cho mỗi nhóm: 1 nam châm thẳng, 1 nam châm chữ U, lọ mạt sắt, tấm nhựa trong (hoặc bìa cứng), vài la bàn nhỏ. Lưu ý: hai tệp PowerPoint của bài không đọc được bằng công cụ → bài soạn theo SGK và phụ lục."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Thực hiện thí nghiệm tạo ra các đường sức từ bằng dụng cụ đơn giản (mạt sắt và nam châm).", en: "**Knowledge:** Do an experiment to make magnetic field lines with simple equipment (iron filings and magnets)." },
          { vi: "**Kiến thức:** Nêu được khái niệm từ trường: trường lực gây ra bởi dòng điện hoặc nam châm; là một dạng của vật chất tồn tại xung quanh chúng.", en: "**Knowledge:** State what a magnetic field is: a force field produced by currents or magnets; a form of matter that exists around them." },
          { vi: "**Kiến thức:** Nêu được biểu hiện của từ trường: lực từ tác dụng lên một dòng điện hay một nam châm khác đặt trong đó.", en: "**Knowledge:** State how a magnetic field shows itself: a magnetic force acts on a current or another magnet placed in it." },
          { vi: "**Năng lực:** Vận dụng kiến thức để giải bài tập và giải thích một số vấn đề thực tế liên quan đến từ tính.", en: "**Skills:** Use this knowledge to solve exercises and explain some real-life problems about magnetism." },
          { vi: "**Phẩm chất:** Chăm học, chủ động tìm tài liệu; có trách nhiệm trong hoạt động nhóm; trung thực khi ghi kết quả thí nghiệm.", en: "**Attitudes:** Study hard and look for information; be responsible in group work; record experiment results honestly." }
        ], so: true },
        { p: { vi: "Nội dung: I. Từ trường · II. Đường sức từ (thí nghiệm từ phổ, tính chất, đường sức từ của dòng điện thẳng và ống dây)", en: "Outline: I. Magnetic fields · II. Magnetic field lines (field-pattern experiment, properties, field lines of a straight current and a solenoid)" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["First, we learn what a magnetic field is and how we can detect it.", "Thứ nhất, ta tìm hiểu từ trường là gì và phát hiện nó bằng cách nào."],
        ["Second, we make field lines with iron filings. Third, we use the ideas in real life.", "Thứ hai, ta tạo đường sức từ bằng mạt sắt. Thứ ba, ta vận dụng vào thực tế."]
      ],
      hoiGV: [["What objects can produce a magnetic field?", "Những vật nào có thể tạo ra từ trường?", "Magnets and electric currents (nam châm và dòng điện)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["iron filings", "/ˈaɪən ˈfaɪlɪŋz/", "mạt sắt"], ["magnetic field line", "/mæɡˈnetɪk fiːld laɪn/", "đường sức từ"], ["magnetism", "/ˈmæɡnətɪzəm/", "từ tính"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ."
    },

    /* ===== 3. Năng lực số & AI ===== */
    {
      phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc mô phỏng 3D và hình ảnh từ phổ của các loại nam châm và dòng điện.", en: "Search for and filter 3D simulations and pictures of the field patterns of magnets and currents." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Dùng phần mềm đồ hoạ vẽ sơ đồ đường sức từ, biểu diễn hướng của từ trường tại các điểm.", en: "Use graphics software to draw field-line diagrams and show the field direction at some points." }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Đề xuất công cụ cộng tác trực tuyến để nhóm cùng làm báo cáo thí nghiệm từ phổ bằng mạt sắt.", en: "Suggest online tools so your group can write the iron-filing experiment report together." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Dùng công cụ AI hoặc mô phỏng 3D nhận diện mẫu hình từ phổ trong ảnh thí nghiệm; so sánh hình ảnh từ trường do AI tạo ra với thực nghiệm.", en: "Use AI tools or 3D simulations to recognise field patterns in experiment photos; compare AI-made pictures of fields with the experiment." }],
            [{ vi: "AI – NLd", en: "AI – NLd" }, { vi: "Mô tả cấu trúc một hệ thống mô phỏng từ trường: dữ liệu nguồn từ → thuật toán vẽ đường sức → hiển thị đồ hoạ.", en: "Describe a field-simulation system: data about the sources → line-drawing algorithm → graphic display." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: nhận diện khả năng của AI trong việc trực quan hoá những thứ vô hình (đường sức từ), giúp con người hiểu khái niệm trừu tượng nhờ xử lí dữ liệu hình ảnh.", en: "AI goal: see how AI can make invisible things (field lines) visible and help people understand abstract ideas by processing image data." } }
      ],
      giang: [
        ["In this lesson we also practise digital skills.", "Trong bài này, chúng ta cũng rèn năng lực số."],
        ["You will search for simulations, draw field lines on a computer and write a group report online.", "Các em sẽ tìm mô phỏng, vẽ đường sức từ trên máy tính và cùng làm báo cáo nhóm trực tuyến."],
        ["We cannot see a magnetic field, but computers and AI can help us picture it.", "Ta không nhìn thấy từ trường, nhưng máy tính và AI giúp ta hình dung nó."]
      ],
      hoiGV: [["Can we see a magnetic field with our eyes?", "Mắt ta có nhìn thấy từ trường không?", "No. We see its effects: forces on compasses and iron filings (không, ta chỉ thấy tác dụng của nó)."]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["visualise", "/ˈvɪʒuəlaɪz/", "trực quan hoá"], ["invisible", "/ɪnˈvɪzəbl/", "vô hình"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Chỉ giới thiệu nhanh; hoạt động cụ thể ở slide 13–14 và nhiệm vụ về nhà (slide 21)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "MAGNET",
          hang: [
            { dap: "COMPASS", vt: 2, goiY: { vi: "Dụng cụ có kim nam châm, dùng để xác định phương hướng (7 chữ cái).", en: "A tool with a magnetic needle that shows directions (7 letters)." } },
            { dap: "ATTRACT", vt: 0, goiY: { vi: "Hai cực khác tên của hai nam châm thì … nhau (hút).", en: "Two unlike poles of two magnets … each other." } },
            { dap: "GRAVITY", vt: 0, goiY: { vi: "Lực hút của Trái Đất lên mọi vật (Vật lí 10).", en: "The pull of the Earth on all objects (Physics 10)." } },
            { dap: "NORTH", vt: 0, goiY: { vi: "Cực của kim la bàn luôn chỉ về phía Bắc địa lí.", en: "The pole of a compass needle that points to the geographic north." } },
            { dap: "ELECTRON", vt: 0, goiY: { vi: "Hạt mang điện âm chuyển động có hướng tạo thành dòng điện trong dây kim loại.", en: "The negative particle whose flow makes the current in a metal wire." } },
            { dap: "STEEL", vt: 1, goiY: { vi: "Hợp kim của sắt, sau khi bị nhiễm từ thì giữ từ tính lâu – dùng làm nam châm vĩnh cửu (5 chữ cái).", en: "An iron alloy that keeps its magnetism for a long time – used for permanent magnets (5 letters)." } }
          ],
          loiKet: { vi: "MAGNET – nam châm! Xung quanh nam châm có gì đặc biệt? Hôm nay ta tìm hiểu từ trường.", en: "MAGNET! What is special about the space around a magnet? Today we learn about magnetic fields." }
        } }
      ],
      giang: [
        ["Let's play a crossword game. There are six rows and one secret keyword.", "Chơi ô chữ nhé. Có sáu hàng ngang và một từ khoá bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["What do you think the keyword is?", "Em đoán từ khoá là gì?", "MAGNET (nam châm)."]],
      lenh: [["Team one, choose a row.", "Đội một chọn hàng."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["compass", "/ˈkʌmpəs/", "la bàn"], ["attract", "/əˈtrækt/", "hút"], ["steel", "/stiːl/", "thép"]],
      meo: "Tự soạn (chưa đối chiếu được phần khởi động trong PowerPoint). Ôn kiến thức KHTN 7, 9 về nam châm, la bàn và Vật lí 10 (trọng lực)."
    },

    /* ===== 5. Khởi động: tình huống ===== */
    {
      phut: 2,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Kim la bàn “nghe lời” ai?", en: "What makes a compass needle turn?" },
      khoi: [
        { ds: [
          { vi: "Để la bàn trên bàn: kim luôn nằm theo hướng Bắc – Nam.", en: "Put a compass on the table: the needle always lies north–south." },
          { vi: "Đưa một nam châm lại gần: kim quay theo nam châm.", en: "Bring a magnet near it: the needle turns towards the magnet." },
          { vi: "Đặt la bàn dưới một dây điện, rồi bật dòng điện: kim cũng bị lệch!", en: "Put the compass under a wire, then switch on the current: the needle also turns!" }
        ] },
        { p: { vi: "**Câu hỏi:** Không có gì chạm vào kim, vậy cái gì đã tác dụng lực lên kim la bàn?", en: "**Question:** Nothing touches the needle. So what exerts a force on it?" } }
      ],
      giang: [
        ["Look at this compass. Nothing touches the needle, but it turns.", "Nhìn chiếc la bàn này. Không có gì chạm vào kim, nhưng kim vẫn quay."],
        ["A magnet and an electric current can both turn it.", "Cả nam châm và dòng điện đều làm kim quay."],
        ["Discuss in your group: what is around the magnet and the wire?", "Thảo luận nhóm: xung quanh nam châm và dây điện có gì?"]
      ],
      hoiGV: [
        ["Why does a compass needle point north–south?", "Vì sao kim la bàn chỉ hướng Bắc – Nam?", "The Earth has a magnetic field (Trái Đất có từ trường)."],
        ["What is around a magnet that we cannot see?", "Xung quanh nam châm có thứ gì ta không nhìn thấy?", "A magnetic field (từ trường)."]
      ],
      lenh: [["Discuss in your group for one minute.", "Thảo luận nhóm trong một phút."], ["Write your answer on the board.", "Ghi câu trả lời lên bảng."]],
      tu: [["needle", "/ˈniːdl/", "kim"], ["turn", "/tɜːn/", "quay"], ["exert a force", "/ɪɡˈzɜːt ə fɔːs/", "tác dụng lực"]],
      meo: "Làm thật nếu có la bàn và pin: đặt dây dẫn song song phía trên kim, chạm nhanh hai đầu dây vào pin 1,5 V (chỉ chạm 1–2 giây vì gần như đoản mạch). Ghi dự đoán của nhóm, cuối tiết 1 quay lại câu hỏi."
    },

    /* ===== 6. I. Tương tác từ ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Từ trường", en: "Period 1 · I. Magnetic fields" },
      tieu: { vi: "1. Tương tác từ", en: "1. Magnetic interactions" },
      khoi: [
        { hinh: "vl12-bai14/tuong-tac-tu.svg", w: 960, h: 320,
          alt: "Ba hình: hai nam châm khác tên hút nhau, cùng tên đẩy nhau; dây dẫn có dòng điện làm kim nam châm phía dưới bị lệch; hai dây dẫn song song có dòng điện cùng chiều hút nhau",
          chu: { vi: "(a) nam châm – nam châm; (b) dòng điện – nam châm (thí nghiệm Oersted, nhìn từ trên xuống, dây đặt phía trên kim); (c) dòng điện – dòng điện.", en: "(a) magnet – magnet; (b) current – magnet (Oersted's experiment, top view, the wire is above the needle); (c) current – current." } },
        { p: { vi: "Tương tác giữa nam châm với nam châm, dòng điện với nam châm, dòng điện với dòng điện gọi là **tương tác từ**; lực tương tác gọi là **lực từ**. Hai dây song song: dòng điện cùng chiều thì **hút**, ngược chiều thì **đẩy**.", en: "Interactions between magnets, between a current and a magnet, and between currents are called **magnetic interactions**; the forces are **magnetic forces**. Two parallel wires: currents in the same direction **attract**, in opposite directions **repel**." } },
        { hoi: {
          cau: { vi: "Hai dây dẫn thẳng song song có dòng điện chạy **ngược chiều**. Hai dây sẽ", en: "Two parallel straight wires carry currents in **opposite** directions. The wires will" },
          chon: [
            { vi: "hút nhau.", en: "attract each other." },
            { vi: "đẩy nhau.", en: "repel each other." },
            { vi: "không tương tác.", en: "not interact." },
            { vi: "quay vuông góc với nhau.", en: "turn perpendicular to each other." }
          ],
          dung: 1,
          giai: { vi: "Dòng điện cùng chiều thì hút nhau, ngược chiều thì đẩy nhau.", en: "Currents in the same direction attract; in opposite directions they repel." }
        } }
      ],
      giang: [
        ["There are three kinds of magnetic interaction.", "Có ba loại tương tác từ."],
        ["Unlike poles attract and like poles repel.", "Hai cực khác tên hút nhau, cùng tên đẩy nhau."],
        ["In 1820, Oersted saw that a current can turn a compass needle.", "Năm 1820, Oersted thấy dòng điện có thể làm kim nam châm quay."],
        ["Two parallel currents in the same direction attract each other.", "Hai dòng điện song song cùng chiều thì hút nhau."]
      ],
      hoiGV: [
        ["What happens to the needle if we reverse the current?", "Nếu đổi chiều dòng điện, kim nam châm thế nào?", "It turns the other way (kim lệch theo chiều ngược lại)."],
        ["What does Oersted's experiment show?", "Thí nghiệm Oersted chứng tỏ điều gì?", "An electric current produces a magnetic field (dòng điện sinh ra từ trường)."]
      ],
      lenh: [["Look at picture (b). Which way does the needle turn?", "Nhìn hình (b). Kim quay về phía nào?"]],
      tu: [["magnetic interaction", "/mæɡˈnetɪk ˌɪntərˈækʃn/", "tương tác từ"], ["magnetic force", "/mæɡˈnetɪk fɔːs/", "lực từ"], ["repel", "/rɪˈpel/", "đẩy"], ["pole", "/pəʊl/", "cực"]],
      meo: "Theo SGK và trang bài học (mục I). Thí nghiệm Oersted năm 1820 là mốc lịch sử chắc chắn. Có thể cho 2 học sinh cầm 2 nam châm thẳng để cả lớp cảm nhận lực hút/đẩy. Hình (b): kim ban đầu dọc theo dây (hướng Bắc – Nam); khi có dòng điện, kim lệch."
    },

    /* ===== 7. I. Khái niệm từ trường ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Từ trường", en: "Period 1 · I. Magnetic fields" },
      tieu: { vi: "2. Khái niệm từ trường", en: "2. What is a magnetic field?" },
      khoi: [
        { ghiNho: [
          { vi: "**Từ trường** là trường lực gây ra bởi dòng điện hoặc nam châm; là một dạng của vật chất tồn tại xung quanh dòng điện hoặc nam châm.", en: "A **magnetic field** is a force field produced by electric currents or magnets; it is a form of matter that exists around currents or magnets." },
          { vi: "**Biểu hiện** của từ trường: sự xuất hiện của **lực từ** tác dụng lên một dòng điện hay một nam châm khác đặt trong đó.", en: "A magnetic field **shows itself** by a **magnetic force** acting on a current or another magnet placed in it." }
        ] },
        { ds: [
          { vi: "Dùng **kim nam châm nhỏ (nam châm thử)** để phát hiện từ trường: kim bị lực từ làm quay.", en: "We use a **small compass needle (test magnet)** to detect a magnetic field: the magnetic force turns the needle." },
          { vi: "**Hướng của từ trường** tại một điểm là hướng **Nam → Bắc** của kim nam châm thử nằm cân bằng tại điểm đó.", en: "The **direction of the magnetic field** at a point is the **south → north** direction of a test needle in equilibrium there." }
        ] },
        { hoi: {
          cau: { vi: "Ở đâu **không** có từ trường?", en: "Where is there **no** magnetic field?" },
          chon: [
            { vi: "Xung quanh một nam châm thẳng.", en: "Around a bar magnet." },
            { vi: "Xung quanh dây dẫn có dòng điện.", en: "Around a wire with a current." },
            { vi: "Xung quanh một điện tích đứng yên.", en: "Around a charge at rest." },
            { vi: "Xung quanh Trái Đất.", en: "Around the Earth." }
          ],
          dung: 2,
          giai: { vi: "Điện tích đứng yên chỉ tạo ra điện trường. Từ trường do nam châm hoặc dòng điện (điện tích chuyển động) gây ra; Trái Đất cũng có từ trường.", en: "A charge at rest only makes an electric field. Magnetic fields come from magnets or currents (moving charges); the Earth also has one." }
        } }
      ],
      giang: [
        ["A magnetic field is a force field around a magnet or a current.", "Từ trường là trường lực ở xung quanh nam châm hoặc dòng điện."],
        ["We cannot see it, but it is real. It is a form of matter.", "Ta không nhìn thấy nó, nhưng nó có thật. Nó là một dạng vật chất."],
        ["We detect it with a small compass needle.", "Ta phát hiện nó bằng một kim nam châm nhỏ."],
        ["The field points from the south pole to the north pole of the needle.", "Hướng của từ trường là hướng từ cực Nam sang cực Bắc của kim."]
      ],
      hoiGV: [
        ["How can you find out if there is a magnetic field at a point?", "Làm sao biết tại một điểm có từ trường hay không?", "Put a small compass there; if a force turns it, there is a field (đặt kim nam châm thử)."],
        ["Now answer the warm-up question: what turned the compass needle?", "Giờ trả lời câu hỏi khởi động: cái gì làm kim la bàn quay?", "The magnetic field of the magnet or of the current (từ trường)."]
      ],
      lenh: [["Copy the two key points into your notebook.", "Chép hai ý chính vào vở."]],
      tu: [["force field", "/ˈfɔːs fiːld/", "trường lực"], ["form of matter", "/fɔːm əv ˈmætə(r)/", "dạng vật chất"], ["test magnet", "/test ˈmæɡnət/", "nam châm thử"], ["equilibrium", "/ˌiːkwɪˈlɪbriəm/", "cân bằng"]],
      meo: "Khái niệm và biểu hiện ghi đúng câu chữ của Phụ lục I. Độ lớn cảm ứng từ B và đơn vị tesla học ở Bài 15 – ở đây chỉ nói “hướng của từ trường”. Gọi lại câu trả lời của các nhóm ở slide 5."
    },

    /* ===== 8. II. Thí nghiệm từ phổ ===== */
    {
      phut: 10,
      hd: { vi: "Tiết 1 · II. Đường sức từ", en: "Period 1 · II. Magnetic field lines" },
      tieu: { vi: "1. Thí nghiệm tạo từ phổ bằng mạt sắt", en: "1. Making field patterns with iron filings" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Dụng cụ:** nam châm thẳng, nam châm chữ U, mạt sắt, tấm nhựa trong (hoặc bìa cứng), vài la bàn nhỏ, điện thoại để chụp ảnh.", en: "**Equipment:** a bar magnet, a U-shaped magnet, iron filings, a clear plastic sheet (or card), some small compasses, a phone for photos." } },
            { p: { vi: "**An toàn:** không để mạt sắt dính trực tiếp vào nam châm; không dụi mắt; thu gom mạt sắt sau khi làm; để nam châm xa điện thoại, thẻ từ.", en: "**Safety:** do not let filings touch the magnet directly; do not rub your eyes; collect the filings afterwards; keep magnets away from phones and magnetic cards." } }
          ],
          [
            { ds: [
              { vi: "Đặt nam châm thẳng lên bàn, đặt tấm nhựa lên trên.", en: "Put the bar magnet on the table and the plastic sheet on top." },
              { vi: "Rắc đều một lớp mạt sắt mỏng lên tấm nhựa.", en: "Sprinkle a thin layer of iron filings evenly on the sheet." },
              { vi: "Gõ nhẹ vào tấm nhựa, quan sát mạt sắt sắp xếp lại.", en: "Tap the sheet gently and watch the filings line up." },
              { vi: "Chụp ảnh; đặt vài la bàn nhỏ quanh nam châm để biết chiều.", en: "Take a photo; put some small compasses around the magnet to find the direction." },
              { vi: "Lặp lại với nam châm chữ U, và với hai nam châm đặt gần nhau.", en: "Repeat with the U-shaped magnet, and with two magnets close together." }
            ], so: true }
          ]
        ] },
        { p: { vi: "**Kết quả:** mạt sắt bị nhiễm từ, sắp xếp thành những đường cong nối hai cực, dày ở gần các cực – gọi là **từ phổ**. Giữa hai cực nam châm chữ U, các đường gần như song song.", en: "**Result:** the filings become magnetised and line up along curves joining the two poles, dense near the poles – this is a **magnetic field pattern**. Between the poles of a U-shaped magnet, the lines are almost parallel." } }
      ],
      giang: [
        ["Now we do an experiment in groups.", "Bây giờ các nhóm làm thí nghiệm."],
        ["Put the plastic sheet on the magnet and sprinkle iron filings on it.", "Đặt tấm nhựa lên nam châm và rắc mạt sắt lên trên."],
        ["Tap the sheet gently. Each filing becomes a tiny magnet and lines up.", "Gõ nhẹ tấm nhựa. Mỗi hạt mạt sắt thành một nam châm nhỏ và xếp thẳng hàng."],
        ["Take a photo of your pattern. We will use it later.", "Chụp ảnh từ phổ của nhóm. Lát nữa ta sẽ dùng."]
      ],
      hoiGV: [
        ["Where are the filings most dense?", "Mạt sắt dày nhất ở đâu?", "Near the poles, where the field is strongest (gần các cực)."],
        ["Why do we tap the sheet?", "Vì sao phải gõ nhẹ tấm nhựa?", "To help the filings move and line up along the field (giúp mạt sắt dễ xoay theo từ trường)."]
      ],
      lenh: [["Group leaders, collect the equipment.", "Nhóm trưởng lên nhận dụng cụ."], ["You have six minutes. Then clean the table.", "Các em có sáu phút. Sau đó dọn bàn sạch sẽ."]],
      tu: [["magnetic field pattern", "/mæɡˈnetɪk fiːld ˈpætn/", "từ phổ"], ["sprinkle", "/ˈsprɪŋkl/", "rắc"], ["tap", "/tæp/", "gõ nhẹ"], ["magnetised", "/ˈmæɡnətaɪzd/", "bị nhiễm từ"]],
      meo: "Thí nghiệm theo yêu cầu cần đạt của Phụ lục I. Không có video (thay bằng thí nghiệm thật và hình ở slide 9). Mẹo: cho mạt sắt vào lọ có nắp rắc (lọ tiêu), hoặc để mạt sắt trong túi nhựa phẳng để không phải thu gom. Mỗi nhóm chụp ảnh từ phổ để dùng cho báo cáo (năng lực số 2.4.NC1a) và hoạt động AI (slide 14). Ghi kết quả trung thực, không lấy ảnh trên mạng thay ảnh của nhóm."
    },

    /* ===== 9. II. Đường sức từ ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · II. Đường sức từ", en: "Period 1 · II. Magnetic field lines" },
      tieu: { vi: "2. Đường sức từ là gì?", en: "2. What are magnetic field lines?" },
      khoi: [
        { hinh: "vl12-bai14/tu-pho-nam-cham.svg", w: 800, h: 400,
          alt: "Nam châm thẳng S màu xanh, N màu đỏ; các đường cong có mũi tên đi ra từ cực N, đi vào cực S; một kim nam châm thử phía trên có đầu đỏ chỉ sang trái theo đường sức",
          chu: { vi: "Đường sức từ của nam châm thẳng (sơ đồ).", en: "Magnetic field lines of a bar magnet (diagram)." } },
        { p: { vi: "**Đường sức từ** là những đường vẽ trong từ trường sao cho tiếp tuyến tại mỗi điểm có phương trùng với phương của từ trường tại điểm đó; chiều của đường sức là chiều của từ trường.", en: "**Magnetic field lines** are lines drawn in a field so that the tangent at each point lies along the field there; the direction of a line is the direction of the field." } }
      ],
      giang: [
        ["Field lines are drawn along the iron-filing pattern.", "Đường sức từ được vẽ theo hình dạng từ phổ mạt sắt."],
        ["At each point, the line shows the direction of the field.", "Tại mỗi điểm, đường sức chỉ hướng của từ trường."],
        ["A compass needle lies along the field line. Its north pole points along the line.", "Kim nam châm nằm dọc theo đường sức, cực Bắc của kim chỉ theo chiều đường sức."]
      ],
      hoiGV: [["Compare the diagram with your photo. Are they similar?", "So sánh sơ đồ với ảnh chụp của nhóm. Có giống nhau không?", "Yes, the filings follow the same curves (có, mạt sắt xếp theo các đường cong tương tự)."]],
      lenh: [["Draw three field lines of a bar magnet in your notebook.", "Vẽ ba đường sức từ của nam châm thẳng vào vở."]],
      tu: [["tangent", "/ˈtændʒənt/", "tiếp tuyến"], ["bar magnet", "/bɑː ˈmæɡnət/", "nam châm thẳng"], ["direction", "/dəˈrekʃn/", "hướng, chiều"]],
      meo: "Định nghĩa theo SGK và trang bài học. Hình vẽ tính bằng mô hình hai cực từ nên dạng đường cong gần giống thực tế. Nhấn mạnh: đường sức là hình vẽ tưởng tượng giúp biểu diễn từ trường, từ phổ là hình ảnh thật của mạt sắt."
    },

    /* ===== 10. II. Tính chất đường sức từ ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Đường sức từ", en: "Period 1 · II. Magnetic field lines" },
      tieu: { vi: "3. Tính chất của đường sức từ", en: "3. Properties of magnetic field lines" },
      khoi: [
        { ds: [
          { vi: "Qua mỗi điểm trong từ trường chỉ vẽ được **một** đường sức từ (các đường sức **không cắt nhau**).", en: "Only **one** field line passes through each point (field lines **never cross**)." },
          { vi: "Các đường sức từ là những **đường cong khép kín** (hoặc vô hạn ở hai đầu). Bên ngoài nam châm: đi ra từ cực **Bắc**, đi vào cực **Nam**.", en: "Field lines are **closed curves** (or endless at both ends). Outside a magnet they leave the **north** pole and enter the **south** pole." },
          { vi: "Nơi từ trường mạnh, đường sức **mau**; nơi từ trường yếu, đường sức **thưa**.", en: "Where the field is strong, the lines are **close together**; where it is weak, they are **far apart**." },
          { vi: "**Từ trường đều**: các đường sức là những đường thẳng **song song, cách đều** (ví dụ: giữa hai cực nam châm chữ U, trong lòng ống dây dài).", en: "**Uniform magnetic field**: the lines are **parallel, equally spaced** straight lines (e.g. between the poles of a U-shaped magnet, inside a long solenoid)." }
        ], so: true },
        { hoi: {
          cau: { vi: "Phát biểu nào về đường sức từ là **sai**?", en: "Which statement about field lines is **false**?" },
          chon: [
            { vi: "Hai đường sức từ có thể cắt nhau.", en: "Two field lines can cross." },
            { vi: "Đường sức mau ở nơi từ trường mạnh.", en: "Lines are close together where the field is strong." },
            { vi: "Bên ngoài nam châm, đường sức đi ra từ cực Bắc.", en: "Outside a magnet, lines leave the north pole." },
            { vi: "Đường sức của từ trường đều song song, cách đều.", en: "Lines of a uniform field are parallel and equally spaced." }
          ],
          dung: 0,
          giai: { vi: "Nếu hai đường sức cắt nhau thì tại giao điểm từ trường có hai hướng – vô lí. Vậy đường sức không cắt nhau.", en: "If two lines crossed, the field would have two directions at that point – impossible. So field lines never cross." }
        } }
      ],
      giang: [
        ["Field lines never cross each other.", "Các đường sức từ không bao giờ cắt nhau."],
        ["They are closed curves. Outside a magnet they go from north to south.", "Chúng là những đường cong khép kín. Bên ngoài nam châm, chúng đi từ cực Bắc sang cực Nam."],
        ["Close lines mean a strong field. Parallel, equally spaced lines mean a uniform field.", "Đường sức mau nghĩa là từ trường mạnh. Đường sức song song, cách đều nghĩa là từ trường đều."]
      ],
      hoiGV: [
        ["Where is the field of a bar magnet strongest? How do you know?", "Từ trường của nam châm thẳng mạnh nhất ở đâu? Vì sao em biết?", "Near the poles, because the lines are closest there (gần hai cực, đường sức mau nhất)."],
        ["Where can we find a uniform magnetic field?", "Ta tìm thấy từ trường đều ở đâu?", "Between the poles of a U-shaped magnet; inside a long solenoid (giữa hai cực nam châm chữ U, trong lòng ống dây)."]
      ],
      lenh: [["Find these properties in your photo of the field pattern.", "Tìm các tính chất này trên ảnh từ phổ của nhóm."]],
      tu: [["closed curve", "/kləʊzd kɜːv/", "đường cong khép kín"], ["cross", "/krɒs/", "cắt nhau"], ["uniform magnetic field", "/ˈjuːnɪfɔːm mæɡˈnetɪk fiːld/", "từ trường đều"], ["equally spaced", "/ˈiːkwəli speɪst/", "cách đều"]],
      meo: "Theo SGK và trang bài học (mục III). Kết thúc tiết 1 ở slide này. Nếu còn thời gian, cho các nhóm chỉ trên ảnh từ phổ: chỗ mau, chỗ thưa, vùng gần như đều giữa hai cực nam châm chữ U."
    },

    /* ===== 11. Đường sức từ của dòng điện thẳng ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · II. Đường sức từ", en: "Period 2 · II. Magnetic field lines" },
      tieu: { vi: "4. Từ trường của dòng điện thẳng dài", en: "4. The field of a long straight current" },
      khoi: [
        { hinh: "vl12-bai14/day-dan-thang.svg", w: 820, h: 400,
          alt: "Trái: dây dẫn thẳng đứng có dòng điện I hướng lên, các đường sức là những vòng tròn nằm ngang có mũi tên. Phải: nhìn từ trên xuống, dòng điện hướng ra khỏi trang, các đường tròn đồng tâm có chiều ngược chiều kim đồng hồ, kim nam châm tiếp tuyến",
          chu: { vi: "Đường sức từ của dòng điện thẳng dài: những đường tròn đồng tâm, nằm trong mặt phẳng vuông góc với dây.", en: "Field lines of a long straight current: concentric circles in planes perpendicular to the wire." } },
        { ghiNho: [
          { vi: "**Quy tắc nắm tay phải:** Nắm bàn tay phải sao cho ngón cái choãi ra chỉ chiều dòng điện, khi đó các ngón tay kia khum lại chỉ chiều của đường sức từ.", en: "**Right-hand grip rule:** Grip the wire with your right hand so that your thumb points along the current; your curled fingers show the direction of the field lines." }
        ] },
        { hoi: {
          cau: { vi: "Dây dẫn thẳng đứng có dòng điện chạy từ dưới lên. Nhìn từ trên xuống, đường sức từ quanh dây có chiều nào?", en: "A vertical wire carries a current flowing upwards. Viewed from above, which way do the field lines go?" },
          chon: [
            { vi: "Cùng chiều kim đồng hồ.", en: "Clockwise." },
            { vi: "Ngược chiều kim đồng hồ.", en: "Anticlockwise." },
            { vi: "Thẳng đứng hướng lên.", en: "Straight upwards." },
            { vi: "Hướng ra xa dây.", en: "Away from the wire." }
          ],
          dung: 1,
          giai: { vi: "Ngón cái hướng lên theo dòng điện (hướng về phía người nhìn), các ngón khum ngược chiều kim đồng hồ khi nhìn từ trên xuống.", en: "The thumb points up along the current (towards the viewer); the fingers curl anticlockwise when viewed from above." }
        } }
      ],
      giang: [
        ["Around a long straight wire, the field lines are circles.", "Quanh dây dẫn thẳng dài, các đường sức từ là những đường tròn."],
        ["The circles have their centres on the wire.", "Các đường tròn có tâm nằm trên dây dẫn."],
        ["Use your right hand: thumb along the current, fingers show the field.", "Dùng bàn tay phải: ngón cái theo chiều dòng điện, các ngón tay chỉ chiều đường sức."]
      ],
      hoiGV: [
        ["If we reverse the current, what happens to the field lines?", "Nếu đổi chiều dòng điện, đường sức từ thay đổi thế nào?", "They reverse direction (đường sức đổi chiều)."],
        ["Is the field stronger near the wire or far from it?", "Từ trường mạnh hơn ở gần dây hay xa dây?", "Near the wire (gần dây)."]
      ],
      lenh: [["Everyone, show me the right-hand grip rule.", "Cả lớp làm động tác quy tắc nắm tay phải."], ["Thumb up! Which way do your fingers curl?", "Ngón cái hướng lên! Các ngón tay khum theo chiều nào?"]],
      tu: [["right-hand grip rule", "/ˌraɪt hænd ˈɡrɪp ruːl/", "quy tắc nắm tay phải"], ["concentric circles", "/kənˈsentrɪk ˈsɜːklz/", "đường tròn đồng tâm"], ["perpendicular", "/ˌpɜːpənˈdɪkjələ(r)/", "vuông góc"], ["anticlockwise", "/ˌæntiˈklɒkwaɪz/", "ngược chiều kim đồng hồ"]],
      meo: "Theo trang bài học và kiến thức Vật lí 11 cũ/KHTN 9. Làm thí nghiệm nếu có: cắm dây thẳng đứng xuyên qua tấm bìa, rắc mạt sắt, cho dòng điện lớn (khoảng vài ampe, thời gian ngắn) – từ phổ là những vòng tròn đồng tâm. Hình phải: kim nam châm nằm tiếp tuyến với đường sức."
    },

    /* ===== 12. Ống dây ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Đường sức từ", en: "Period 2 · II. Magnetic field lines" },
      tieu: { vi: "5. Từ trường của ống dây có dòng điện", en: "5. The field of a current-carrying solenoid" },
      khoi: [
        { hinh: "vl12-bai14/ong-day.svg", w: 800, h: 400,
          alt: "Mặt cắt ống dây: hàng trên dòng điện hướng ra, hàng dưới hướng vào; bên trong các đường sức song song hướng sang phải, bên ngoài vòng lại như nam châm thẳng; đầu phải là N, đầu trái là S",
          chu: { vi: "Mặt cắt dọc ống dây: trong lòng ống, đường sức gần như song song (từ trường gần đều); bên ngoài giống nam châm thẳng.", en: "Cross-section of a solenoid: inside, the lines are almost parallel (nearly uniform field); outside, it looks like a bar magnet." } },
        { p: { vi: "**Quy tắc nắm tay phải cho ống dây:** khum các ngón tay phải theo chiều dòng điện trong các vòng dây, ngón cái choãi ra chỉ chiều đường sức từ trong lòng ống. Đường sức đi ra ở đầu **Bắc (N)**, đi vào ở đầu **Nam (S)** của ống dây.", en: "**Right-hand grip rule for a solenoid:** curl your right fingers along the current in the turns; your thumb shows the field direction inside. Field lines come out of the **north (N)** end and go into the **south (S)** end." } },
        { hoi: {
          cau: { vi: "Trong hình, nếu đổi chiều dòng điện trong ống dây thì đầu bên phải của ống trở thành", en: "In the diagram, if we reverse the current in the solenoid, the right end becomes" },
          chon: [
            { vi: "cực Bắc.", en: "a north pole." },
            { vi: "cực Nam.", en: "a south pole." },
            { vi: "không còn là cực từ.", en: "not a pole any more." },
            { vi: "cực Bắc mạnh hơn.", en: "a stronger north pole." }
          ],
          dung: 1,
          giai: { vi: "Đổi chiều dòng điện thì từ trường đổi chiều: đầu phải thành cực Nam, đầu trái thành cực Bắc.", en: "Reversing the current reverses the field: the right end becomes south, the left end north." }
        } }
      ],
      giang: [
        ["A solenoid is a long coil of wire.", "Ống dây là một cuộn dây dài."],
        ["Inside it, the field lines are almost parallel. Outside, it is like a bar magnet.", "Bên trong ống, đường sức gần như song song. Bên ngoài, ống dây giống một nam châm thẳng."],
        ["Curl your right fingers along the current. Your thumb points to the north end.", "Khum các ngón tay phải theo chiều dòng điện. Ngón cái chỉ đầu cực Bắc."]
      ],
      hoiGV: [["How can we make an electromagnet stronger?", "Làm thế nào để nam châm điện mạnh hơn?", "More current, more turns, an iron core (tăng dòng điện, tăng số vòng, thêm lõi sắt)."]],
      lenh: [["Look at the dots and crosses. Which way does the current flow?", "Nhìn các dấu chấm và dấu nhân. Dòng điện chạy theo chiều nào?"]],
      tu: [["solenoid", "/ˈsəʊlənɔɪd/", "ống dây"], ["coil", "/kɔɪl/", "cuộn dây"], ["turn", "/tɜːn/", "vòng dây"], ["electromagnet", "/ɪˌlektrəʊˈmæɡnət/", "nam châm điện"]],
      meo: "Quy ước: ⊙ dòng điện hướng ra khỏi mặt phẳng hình, ⊗ hướng vào. Hình tính từ mô hình hai hàng dòng điện. Thầy kiểm tra SGK KNTT Bài 14 có phần ống dây không; nếu không, dạy như phần mở rộng (chuẩn bị cho máy biến áp, cảm ứng điện từ ở Bài 16–18). Có thể cho học sinh nối ống dây với pin, rắc mạt sắt quanh ống."
    },

    /* ===== 13. Hoạt động năng lực số ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Hoạt động số: tìm, vẽ và cùng báo cáo", en: "Digital task: search, draw and report together" },
      khoi: [
        { ds: [
          { vi: "**Bước 1 – Tìm kiếm (1.1.NC1b):** dùng từ khoá tiếng Anh “bar magnet field lines simulation”, “solenoid magnetic field 3D”, “magnets and electromagnets simulation”. Lọc: ưu tiên trang của trường đại học, tổ chức giáo dục (ví dụ mô phỏng PhET của Đại học Colorado); so với SGK; tránh trang đòi cài ứng dụng lạ.", en: "**Step 1 – Search (1.1.NC1b):** use English keywords “bar magnet field lines simulation”, “solenoid magnetic field 3D”, “magnets and electromagnets simulation”. Filter: choose university or education sites (e.g. PhET simulations from the University of Colorado); compare with the textbook; avoid sites that ask you to install strange apps." },
          { vi: "**Bước 2 – Vẽ sơ đồ (3.1.NC1a):** dùng phần mềm đồ hoạ (hình vẽ trong phần mềm trình chiếu, GeoGebra…) vẽ đường sức từ của nam châm thẳng hoặc ống dây: có mũi tên chỉ chiều, chỗ mau – chỗ thưa; vẽ kim nam châm thử tại ba điểm A, B, C chỉ đúng hướng của từ trường.", en: "**Step 2 – Draw (3.1.NC1a):** use graphics software (shapes in presentation software, GeoGebra…) to draw the field lines of a bar magnet or a solenoid: arrows for direction, close and far-apart lines; draw a test needle at three points A, B, C pointing along the field." },
          { vi: "**Bước 3 – Cộng tác (2.4.NC1a):** nhóm đề xuất một công cụ cộng tác trực tuyến (tài liệu hoặc bài trình chiếu dùng chung, bảng ghi chú chung) để làm báo cáo thí nghiệm từ phổ: ảnh chụp mạt sắt của nhóm + sơ đồ vẽ + nhận xét. Phân công rõ, mỗi bạn ghi tên phần mình làm.", en: "**Step 3 – Collaborate (2.4.NC1a):** your group suggests an online tool (a shared document or slides, a shared notice board) for the field-pattern report: your iron-filing photo + your diagram + comments. Share the work and write your name on your part." }
        ], so: true },
        { p: { vi: "Không có mạng hoặc máy tính: vẽ sơ đồ trên giấy kẻ ô, chụp ảnh và gộp báo cáo vào một tệp chung khi về nhà.", en: "No internet or computers? Draw the diagram on squared paper, take a photo and put the report into one shared file at home." } }
      ],
      giang: [
        ["Now we practise digital skills in three steps: search, draw and work together.", "Bây giờ rèn năng lực số theo ba bước: tìm kiếm, vẽ và cộng tác."],
        ["Search with English keywords and choose reliable websites.", "Tìm bằng từ khoá tiếng Anh và chọn trang web đáng tin cậy."],
        ["Draw field lines with arrows. Then build one group report online.", "Vẽ đường sức có mũi tên. Sau đó làm chung một báo cáo nhóm trực tuyến."]
      ],
      hoiGV: [
        ["How do you know a simulation is reliable?", "Làm sao biết một mô phỏng đáng tin cậy?", "It comes from a university or education group and agrees with the textbook and our experiment (nguồn rõ ràng, khớp SGK và thí nghiệm)."],
        ["Which online tool will your group use? Why?", "Nhóm em dùng công cụ trực tuyến nào? Vì sao?", "A shared document/slides: everyone edits at the same time and we can see who wrote what (mọi người cùng sửa, xem được lịch sử)."]
      ],
      lenh: [["Work in pairs: one searches, one writes down the sources.", "Làm theo cặp: một bạn tìm, một bạn ghi nguồn."], ["Use your own photo, not a photo from the internet.", "Dùng ảnh của nhóm, không lấy ảnh trên mạng."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"], ["graphics software", "/ˈɡræfɪks ˈsɒftweə(r)/", "phần mềm đồ hoạ"], ["collaborate", "/kəˈlæbəreɪt/", "cộng tác"]],
      meo: "Hoạt động cho năng lực số 1.1.NC1b, 3.1.NC1a, 2.4.NC1a (Phụ lục I/III). Trang trình chiếu không nhúng liên kết ngoài – học sinh tự tìm theo từ khoá (đây chính là kĩ năng 1.1). Ở lớp làm bước 1 và phân công bước 3 (khoảng 7 phút); bước 2 và báo cáo hoàn thành ở nhà (slide 21). Nhắc trung thực: ảnh từ phổ phải là ảnh nhóm tự chụp."
    },

    /* ===== 14. AI: hệ thống mô phỏng từ trường ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Máy tính và AI “vẽ” từ trường thế nào?", en: "How do computers and AI “draw” a magnetic field?" },
      khoi: [
        { hinh: "vl12-bai14/he-thong-mo-phong.svg", w: 900, h: 330,
          alt: "Sơ đồ khối: đầu vào (nam châm, dòng điện, vị trí, độ lớn) → thuật toán (tính từ trường tại từng điểm, đi từng bước nhỏ theo hướng từ trường) → đầu ra (đường sức, mũi tên, đồ hoạ 2D/3D); mũi tên đến khối kiểm chứng: so sánh với từ phổ mạt sắt",
          chu: { vi: "Cấu trúc tổng thể của một hệ thống mô phỏng từ trường (NLd).", en: "The overall structure of a magnetic-field simulation system (NLd)." } },
        { ds: [
          { vi: "**Thuật toán vẽ đường sức:** bắt đầu từ một điểm gần cực N, tính hướng từ trường, đi một bước rất nhỏ theo hướng đó, lặp lại → được một đường sức (giống cách các hình trong bài này được vẽ).", en: "**Line-drawing algorithm:** start at a point near the N pole, find the field direction, move a tiny step that way, repeat → one field line (this is how the diagrams in this lesson were drawn)." },
          { vi: "**AI (NLc):** có thể nhận diện mẫu hình từ phổ trong ảnh chụp mạt sắt, hoặc tạo hình 3D. Nhưng ảnh do AI tạo ra có thể **sai** (đường sức cắt nhau, sai chiều…) → luôn so với thí nghiệm.", en: "**AI (NLc):** can recognise field patterns in photos of iron filings, or make 3D pictures. But AI-made pictures can be **wrong** (crossing lines, wrong direction…) → always compare with the experiment." }
        ] },
        { hoi: {
          cau: { vi: "Một ảnh do AI tạo ra vẽ hai đường sức từ cắt nhau ở gần nam châm. Em đánh giá thế nào?", en: "An AI-made picture shows two field lines crossing near a magnet. What do you think?" },
          chon: [
            { vi: "Đúng, vì AI vẽ rất đẹp.", en: "Correct, because the picture looks nice." },
            { vi: "Sai, vì đường sức từ không bao giờ cắt nhau.", en: "Wrong, because field lines never cross." },
            { vi: "Đúng, vì gần nam châm từ trường mạnh.", en: "Correct, because the field is strong near the magnet." },
            { vi: "Không thể kiểm tra được.", en: "We cannot check it." }
          ],
          dung: 1,
          giai: { vi: "Qua mỗi điểm chỉ có một đường sức. Hình ảnh của AI phải được kiểm chứng bằng kiến thức vật lí và thí nghiệm từ phổ.", en: "Only one field line passes through each point. AI pictures must be checked with physics and with the field-pattern experiment." }
        } }
      ],
      giang: [
        ["A simulation has three parts: input, algorithm and output.", "Một hệ thống mô phỏng có ba phần: đầu vào, thuật toán, đầu ra."],
        ["The algorithm finds the field direction and moves a tiny step, again and again.", "Thuật toán tìm hướng từ trường và đi một bước rất nhỏ, lặp đi lặp lại."],
        ["AI can help us see invisible fields, but we must check its pictures with experiments.", "AI giúp ta nhìn thấy từ trường vô hình, nhưng phải kiểm tra hình của nó bằng thí nghiệm."]
      ],
      hoiGV: [
        ["What is the input of a field simulation?", "Đầu vào của mô phỏng từ trường là gì?", "The magnets or currents: positions and strengths (vị trí, độ lớn của nam châm, dòng điện)."],
        ["Compare your photo with a simulation. What is different?", "So ảnh của nhóm với mô phỏng. Khác nhau ở điểm nào?", "Real filings are messy and only show a plane; the simulation is smooth and can be 3D (thực tế lộn xộn, chỉ trong một mặt phẳng)."]
      ],
      lenh: [["Name the three parts of the system.", "Kể tên ba phần của hệ thống."]],
      tu: [["input", "/ˈɪnpʊt/", "đầu vào"], ["algorithm", "/ˈælɡərɪðəm/", "thuật toán"], ["output", "/ˈaʊtpʊt/", "đầu ra"], ["pattern recognition", "/ˈpætn ˌrekəɡˈnɪʃn/", "nhận diện mẫu"]],
      meo: "Đáp ứng NLc, NLd (khung 3439) và mục tiêu tích hợp AI của Phụ lục I/III. Nói đúng mức: vẽ đường sức là thuật toán tính toán (không phải AI); AI (học máy) dùng để nhận diện ảnh hoặc tạo hình. Nếu có thời gian, cho học sinh dùng một công cụ AI tạo ảnh “magnetic field lines of a bar magnet” rồi soi lỗi theo các tính chất ở slide 10 (có thể giao về nhà)."
    },

    /* ===== 15. Luyện tập: câu hỏi nhanh ===== */
    {
      phut: 3,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: xác định hướng của từ trường", en: "Practice: find the field direction" },
      khoi: [
        { hoi: {
          cau: { vi: "Tại điểm M, kim nam châm thử nằm cân bằng có cực Bắc chỉ về hướng Đông. Hướng của từ trường tại M là", en: "At point M, a test needle in equilibrium has its north pole pointing east. The field direction at M is" },
          chon: [{ vi: "hướng Tây.", en: "west." }, { vi: "hướng Đông.", en: "east." }, { vi: "hướng Bắc.", en: "north." }, { vi: "hướng Nam.", en: "south." }],
          dung: 1,
          giai: { vi: "Hướng của từ trường là hướng Nam → Bắc của kim nam châm thử, tức là hướng Đông.", en: "The field points from the S pole to the N pole of the test needle, so it points east." }
        } },
        { hoi: {
          cau: { vi: "Đặt một kim nam châm nhỏ ở ngay phía trên chính giữa một nam châm thẳng (S bên trái, N bên phải). Cực Bắc của kim chỉ về", en: "A small compass is put just above the middle of a bar magnet (S on the left, N on the right). The north pole of the needle points" },
          chon: [{ vi: "bên trái (về phía cực S).", en: "to the left (towards S)." }, { vi: "bên phải (về phía cực N).", en: "to the right (towards N)." }, { vi: "thẳng lên.", en: "straight up." }, { vi: "thẳng xuống.", en: "straight down." }],
          dung: 0,
          giai: { vi: "Bên ngoài nam châm, đường sức đi từ N sang S; phía trên chính giữa, đường sức hướng từ phải sang trái nên cực Bắc của kim chỉ sang trái (xem hình slide 9).", en: "Outside the magnet, lines go from N to S; above the middle they point from right to left, so the needle's N pole points left (see the diagram on slide 9)." }
        } }
      ],
      giang: [["Read the question and choose the answer. Explain with the rule.", "Đọc câu hỏi và chọn đáp án. Giải thích bằng quy tắc."]],
      hoiGV: [["Why is the answer not to the right?", "Vì sao đáp án không phải bên phải?", "Outside the magnet the field goes from N to S (bên ngoài, từ trường đi từ N sang S)."]],
      lenh: [["Show me A, B, C or D with your fingers.", "Giơ ngón tay chọn A, B, C hoặc D."]],
      tu: [["east", "/iːst/", "hướng Đông"], ["west", "/west/", "hướng Tây"]],
      meo: "Tự soạn theo yêu cầu cần đạt (hướng của từ trường). Có thể đặt la bàn thật lên nam châm để học sinh kiểm chứng câu 2."
    },

    /* ===== 16. Luyện tập: hộp quà ===== */
    {
      phut: 6,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Vì sao mạt sắt sắp xếp thành từ phổ quanh nam châm?", en: "Why do iron filings line up into a pattern around a magnet?" },
              chon: ["Mạt sắt bị nhiễm từ, thành các nam châm nhỏ / they become tiny magnets", "Mạt sắt nhiễm điện / they become charged", "Do lực hấp dẫn / because of gravity", "Do gió / because of the wind"], dung: 0,
              dap: { vi: "Mạt sắt bị nhiễm từ, mỗi hạt như một kim nam châm nhỏ, xoay theo từ trường.", en: "The filings become magnetised; each one is like a tiny compass needle that turns along the field." } },
            { cau: { vi: "Bên ngoài nam châm, đường sức từ", en: "Outside a magnet, field lines" },
              chon: ["đi ra từ cực Nam, vào cực Bắc / leave S, enter N", "đi ra từ cực Bắc, vào cực Nam / leave N, enter S", "là đường thẳng / are straight lines", "cắt nhau ở hai cực / cross at the poles"], dung: 1,
              dap: { vi: "Đi ra từ cực Bắc, đi vào cực Nam.", en: "They leave the north pole and enter the south pole." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đường sức từ của dòng điện thẳng dài có dạng", en: "The field lines of a long straight current are" },
              chon: ["đường thẳng song song với dây / straight lines parallel to the wire", "đường tròn đồng tâm, tâm trên dây / concentric circles centred on the wire", "đường thẳng hướng ra xa dây / straight lines away from the wire", "đường xoắn ốc / spirals"], dung: 1,
              dap: { vi: "Những đường tròn đồng tâm, tâm nằm trên dây, trong mặt phẳng vuông góc với dây.", en: "Concentric circles centred on the wire, in planes perpendicular to it." } },
            { cau: { vi: "Từ trường đều có đường sức là", en: "The field lines of a uniform field are" },
              chon: ["đường cong khép kín / closed curves", "đường thẳng song song, cách đều / parallel, equally spaced straight lines", "đường tròn đồng tâm / concentric circles", "đường thẳng cắt nhau / crossing lines"], dung: 1,
              dap: { vi: "Đường thẳng song song, cách đều (ví dụ giữa hai cực nam châm chữ U).", en: "Parallel, equally spaced straight lines (e.g. between the poles of a U-shaped magnet)." } },
            { cau: { vi: "Biểu hiện của từ trường là gì?", en: "How does a magnetic field show itself?" },
              dap: { vi: "Lực từ tác dụng lên một dòng điện hay một nam châm khác đặt trong nó.", en: "A magnetic force acts on a current or another magnet placed in it." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Từ trường là một dạng vật chất tồn tại xung quanh nam châm và dòng điện.”", en: "Read aloud in English: “A magnetic field is a form of matter around magnets and electric currents.”" },
              dap: { vi: "“A magnetic field is a form of matter around magnets and electric currents.”", en: "“A magnetic field is a form of matter around magnets and electric currents.”" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["Team two, it's your turn.", "Đến lượt đội hai."], ["You have twenty seconds.", "Các em có hai mươi giây."]],
      tu: [["mystery box", "/ˈmɪstri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Tự soạn theo nội dung bài (chưa đối chiếu được bài tập trong PowerPoint). Câu “đọc to” giúp luyện câu định nghĩa bằng tiếng Anh."
    },

    /* ===== 17. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Từ trường quanh ta", en: "Magnetic fields around us" },
      khoi: [
        { ds: [
          { vi: "**La bàn:** Trái Đất có từ trường, giống một nam châm thẳng khổng lồ. Kim la bàn nằm theo đường sức từ của Trái Đất nên chỉ hướng Bắc – Nam địa lí (gần đúng).", en: "**Compass:** the Earth has a magnetic field, like a huge bar magnet. A compass needle lies along the Earth's field lines, so it points (roughly) geographic north–south." },
          { vi: "**Nam châm điện:** cần cẩu điện từ nâng sắt thép; bật dòng điện thì hút, tắt thì thả.", en: "**Electromagnets:** a crane magnet lifts iron and steel; switch the current on to hold, off to drop." },
          { vi: "**Giữ gìn đồ dùng:** không để nam châm gần thẻ từ, la bàn, ổ cứng…, vì từ trường có thể làm hỏng dữ liệu hoặc làm la bàn chỉ sai.", en: "**Take care:** keep magnets away from magnetic cards, compasses, hard disks…, because the field can damage data or make a compass point wrongly." }
        ] },
        { p: { vi: "**Câu hỏi:** Vì sao khi dùng la bàn, không nên đứng gần cột điện, xe máy hay loa lớn?", en: "**Question:** Why shouldn't you stand near power lines, motorbikes or big speakers when you use a compass?" } }
      ],
      giang: [
        ["The Earth is like a giant magnet. That is why a compass works.", "Trái Đất giống một nam châm khổng lồ. Vì vậy la bàn hoạt động được."],
        ["Other magnets and currents also make fields. They can make a compass point wrongly.", "Nam châm và dòng điện khác cũng tạo ra từ trường, có thể làm la bàn chỉ sai."]
      ],
      hoiGV: [["Why shouldn't you use a compass near a speaker?", "Vì sao không nên dùng la bàn gần loa?", "The speaker has a magnet; its field adds to the Earth's field and turns the needle (loa có nam châm, làm kim lệch)."]],
      lenh: [["Discuss with your partner and give two examples.", "Thảo luận với bạn bên cạnh và nêu hai ví dụ."]],
      tu: [["Earth's magnetic field", "/ɜːθs mæɡˈnetɪk fiːld/", "từ trường Trái Đất"], ["crane", "/kreɪn/", "cần cẩu"], ["speaker", "/ˈspiːkə(r)/", "loa"]],
      meo: "Vận dụng theo yêu cầu “giải thích một số vấn đề thực tế liên quan đến từ tính” (Phụ lục I). Nói “gần đúng” vì cực từ của Trái Đất không trùng cực địa lí – không cần đi sâu."
    },

    /* ===== 18. Củng cố: đúng/sai ===== */
    {
      phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi: Đúng hay sai?", en: "Game: True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Từ trường là một dạng vật chất tồn tại xung quanh nam châm hoặc dòng điện.", en: "A magnetic field is a form of matter around magnets or currents.", dung: true, giai: { vi: "Đúng.", en: "True." } },
            { vi: "Xung quanh một điện tích đứng yên có từ trường.", en: "There is a magnetic field around a charge at rest.", dung: false,
              giai: { vi: "Sai. Điện tích đứng yên chỉ có điện trường.", en: "False. A charge at rest only has an electric field." } },
            { vi: "Hướng của từ trường tại một điểm là hướng Nam → Bắc của kim nam châm thử nằm cân bằng tại đó.", en: "The field direction at a point is the S → N direction of a test needle in equilibrium there.", dung: true, giai: { vi: "Đúng.", en: "True." } },
            { vi: "Đường sức từ có thể cắt nhau ở gần các cực của nam châm.", en: "Field lines can cross near the poles of a magnet.", dung: false,
              giai: { vi: "Sai. Đường sức từ không bao giờ cắt nhau.", en: "False. Field lines never cross." } },
            { vi: "Hai dây dẫn song song có dòng điện cùng chiều thì đẩy nhau.", en: "Two parallel wires with currents in the same direction repel.", dung: false,
              giai: { vi: "Sai. Cùng chiều thì hút nhau.", en: "False. Same direction – they attract." } },
            { vi: "Nơi đường sức từ mau thì từ trường mạnh.", en: "Where the field lines are close together, the field is strong.", dung: true, giai: { vi: "Đúng.", en: "True." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."], ["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Tự soạn. Mỗi câu sai yêu cầu học sinh sửa lại thành câu đúng bằng tiếng Anh."
    },

    /* ---- Thêm: ghép thẻ ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ghép thẻ thuật ngữ Anh – Việt", en: "Match the English and Vietnamese terms" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["magnetic field", "từ trường"],
            ["magnetic force", "lực từ"],
            ["magnetic field line", "đường sức từ"],
            ["magnetic field pattern", "từ phổ"],
            ["iron filings", "mạt sắt"],
            ["test magnet", "nam châm thử"],
            ["uniform magnetic field", "từ trường đều"],
            ["right-hand grip rule", "quy tắc nắm tay phải"],
            ["solenoid", "ống dây"],
            ["north pole", "cực Bắc"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What is the Vietnamese for “magnetic field pattern”?", "“Magnetic field pattern” tiếng Việt là gì?", "Từ phổ."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Phần thêm. Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Thiếu thời gian thì giao về nhà."
    },

    /* ===== 20. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Tương tác từ: nam châm – nam châm, dòng điện – nam châm, dòng điện – dòng điện.", en: "Magnetic interactions: magnet – magnet, current – magnet, current – current." },
          { vi: "Từ trường là trường lực gây ra bởi dòng điện hoặc nam châm, là một dạng vật chất; biểu hiện: lực từ tác dụng lên dòng điện hay nam châm đặt trong đó.", en: "A magnetic field is a force field produced by currents or magnets, a form of matter; it shows itself by a magnetic force on a current or magnet in it." },
          { vi: "Từ phổ (mạt sắt) cho hình ảnh đường sức từ. Đường sức từ: không cắt nhau, khép kín, ra cực Bắc – vào cực Nam, mau ở nơi từ trường mạnh.", en: "Field patterns (iron filings) show the field lines. Field lines never cross, are closed, leave N and enter S, and are close where the field is strong." },
          { vi: "Dòng điện thẳng: đường sức là đường tròn đồng tâm; chiều theo quy tắc nắm tay phải. Ống dây: trong lòng gần đều, ngoài giống nam châm thẳng.", en: "Straight current: the lines are concentric circles; direction by the right-hand grip rule. Solenoid: nearly uniform inside, like a bar magnet outside." }
        ] }
      ],
      giang: [["Let's sum up the lesson together.", "Cùng tổng kết bài học."], ["Remember: field lines never cross.", "Nhớ: đường sức từ không bao giờ cắt nhau."]],
      hoiGV: [["What is a magnetic field?", "Từ trường là gì?", "A force field around magnets or currents, a form of matter."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["key point", "/kiː pɔɪnt/", "ý chính"]],
      meo: "Có thể cho học sinh tự nói lại từng ý bằng tiếng Anh trước khi bấm hiện."
    },

    /* ===== 21. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Ghi nhớ kiến thức; làm bài tập trong sách bài tập và đề luyện tập Bài 14 trên trang.", en: "Review the lesson; do the workbook exercises and the Lesson 14 practice test on the website." },
          { vi: "**Báo cáo nhóm (2.4.NC1a, 3.1.NC1a):** trên tài liệu dùng chung, nộp ảnh từ phổ mạt sắt của nhóm, sơ đồ đường sức vẽ bằng phần mềm (có kim nam châm thử tại 3 điểm), nhận xét so với mô phỏng. Ghi rõ ai làm phần nào; nếu dùng AI, ghi rõ AI giúp phần nào và em đã kiểm tra lại thế nào.", en: "**Group report (2.4.NC1a, 3.1.NC1a):** in a shared document, hand in your iron-filing photo, a field-line diagram drawn with software (with test needles at 3 points), and a comparison with a simulation. Write who did each part; if you used AI, say what it did and how you checked it." },
          { vi: "Chuẩn bị Bài 15. Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ: ôn quy tắc nắm tay phải.", en: "Prepare Lesson 15. Magnetic force on a current-carrying wire. Magnetic flux density: review the right-hand grip rule." }
        ], so: true }
      ],
      giang: [
        ["For homework, finish your group report online.", "Bài về nhà: hoàn thành báo cáo nhóm trực tuyến."],
        ["Use your own photo and write who did each part.", "Dùng ảnh của nhóm và ghi rõ ai làm phần nào."]
      ],
      hoiGV: [["What will you put in your report?", "Báo cáo của nhóm em gồm những gì?", "Photo, diagram, comparison, names (ảnh, sơ đồ, nhận xét, tên người làm)."]],
      lenh: [["Share the document with me before the next lesson.", "Chia sẻ tài liệu cho thầy/cô trước buổi học sau."]],
      tu: [["homework", "/ˈhəʊmwɜːk/", "bài về nhà"], ["report", "/rɪˈpɔːt/", "báo cáo"]],
      meo: "Sản phẩm đáp ứng năng lực số 2.4.NC1a, 3.1.NC1a (Phụ lục I/III). Tiêu chí gợi ý: ảnh thật của nhóm (2 điểm), sơ đồ đúng tính chất đường sức (4 điểm), so sánh với mô phỏng (2 điểm), phân công và ghi nguồn rõ ràng (2 điểm)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ.", en: "See you in Lesson 15. Magnetic force on a current-carrying wire. Magnetic flux density." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
