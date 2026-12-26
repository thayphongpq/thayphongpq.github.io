/* Bài giảng song ngữ – Vật lí 11 – Chương III. Điện trường – Bài 20. Điện thế
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 20. Điện thế.pptx" (Drive, 2,7 MB, đọc được chữ nhưng rất ngắn): mở đầu “Đường dây điện
     cao thế – Từ ‘thế’ được hiểu như thế nào?”; dàn ý I. Điện thế, II. Mối liên hệ giữa điện thế và cường độ điện trường;
     định nghĩa “Điện thế tại một điểm trong điện trường đặc trưng cho điện trường tại điểm đó về thế năng, được xác định bằng công
     dịch chuyển một đơn vị điện tích dương từ vô cực về điểm đó”; mục “Mối liên hệ giữa điện thế với thế năng điện”; hình hai bản
     phẳng (+ / −) với các điểm M, N, M’, N’. Công thức và hình trong PPT bị mất khi đọc → dựng lại theo SGK, mọi đáp số tính lại.
   - SGK Vật lí 11, Bài 20, tr.79–82 (trang PDF 80–83 = trang sách + 1), đọc bằng Drive viewer, chụp màn hình từng phần trang
     (14/12/2026): câu hỏi mở đầu tr.79 (cao thế, trung thế, hạ thế; “thế” liên quan thế năng điện Bài 19?); I. Điện thế tại một điểm
     trong điện trường – hoạt động 1, 2a, 2b; định nghĩa; V = A/q (20.1), A là công dịch chuyển q từ vô cực về M; vôn, kilôvôn; lưu ý
     (giá trị đại số; mốc: vô cực, bản âm, mặt đất); U_MN = V_M − V_N (20.2); Em có biết tr.80 (điện áp, biến áp; hạ thế < 1 kV, trung thế
     1–66 kV, cao thế > 66 kV; hành lang an toàn: > 1 kV là cao thế); II. Mối liên hệ giữa điện thế và cường độ điện trường – hoạt động
     A_NM = (V_M − V_N)q = U_MN·q (20.3); câu hỏi tế bào quang điện Hình 20.1 (U_AK = 45 V); W_M = V_M·q (20.4); câu hỏi thế năng
     electron tại điểm có V = 1 000 V; tr.81: E_M = E_N = E = U_MN/d_MN = (V_M − V_N)/MN‾ (20.5), Hình 20.2, phát biểu cho điện trường
     bất kì; Bài tập ví dụ Hình 20.3 (nguồn 36 V, mốc bản âm: V_M = E·h; M chính giữa: 18 V); tr.82: câu hỏi điện trường Trái Đất
     114 V/m, cách mặt đất 5 m; Em đã học; Em có thể.
   - Phụ lục III Vật lí 11: 2 tiết, tuần 24–25, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác);
     năng lực số 1.1.NC1b (tìm kiếm, khai thác học liệu số về điện thế, hiệu điện thế), 5.2.NC1b (dùng công cụ số tính liên hệ E – U),
     1.3.NC1b (tổ chức, sắp xếp dữ liệu điện thế tại các điểm trong môi trường số có cấu trúc); mục tiêu AI: nhận thức cách hệ thống AI
     xử lí dữ liệu để mô phỏng, tính các đại lượng năng lượng trong điện trường; khung 3439: NLc (quy trình xử lí dữ liệu của AI: thu
     thập điện tích, vị trí → tính qua mô hình toán học → xuất điện thế; dùng công cụ tìm kiếm thông minh), NLd (cấu trúc hệ thống
     mô phỏng điện thế: đầu vào, thuật toán tính năng lượng, kết quả hiển thị đồ hoạ).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11: bảng từ vựng Lesson 20 – Electric potential (4 từ:
     electric potential, potential difference, electric potential energy, reference potential), Summary, Worksheet 20 (ví dụ mẫu,
     câu 1–4: các giá trị số bị mất khi đọc → tự chọn số, ghi rõ ở phieu.nguon), giáo án mẫu LESSON 20 (4 hoạt động: Warm-up ôn
     thế năng điện; điện thế tại một điểm; liên hệ điện thế – cường độ điện trường; Application: vì sao sét hay đánh vào cây cao,
     đỉnh toà nhà).
   - Trang tóm tắt bai/vl11-b20-dien-the.json (tên tiếng Anh “Electric potential”, thuật ngữ, ví dụ 300 V và electron qua 100 V,
     câu tự kiểm tra 1–5).
   - Hình: tự vẽ trong vl11-bai20/ (do-cao.svg, hai-ban.svg, hinh-20-3.svg, set.svg). Không dùng ảnh chụp, không video.
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - Định nghĩa và công thức theo đúng SGK: V = A/q (20.1) với A là công (thế năng cung cấp) để dịch chuyển q từ vô cực về M (PPT
     của thầy trùng SGK); tài liệu tập huấn viết “công của lực điện dịch chuyển từ điểm đó ra vô cực” – cùng giá trị, chỉ nhắc trong meo.
     Công thức (20.3) của SGK là công dịch chuyển q từ N đến M: A_NM = U_MN·q; bài giảng nói thêm (meo, slide 9) rằng công của lực điện
     khi q đi từ M đến N cũng bằng q·U_MN (dùng trong ví dụ và trò chơi).
   - Câu hỏi/bài tập SGK đã đưa vào kèm số trang (tr.79 hoạt động, tr.80 tế bào quang điện và thế năng electron, tr.81 bài tập ví dụ,
     tr.82 điện trường Trái Đất); đáp số SGK không in – bài giảng tự tính: q = 1 C; 7,2·10⁻¹⁸ J; −1,6·10⁻¹⁶ J; 18 V; 570 V.
     Các câu khác (trang tóm tắt, Worksheet 20, trò chơi) là bổ sung. Electron-vôn (eV) ở slide 10 là mở rộng.
   - Hình 20.1 (tế bào quang điện), 20.2 không vẽ lại; Hình 20.3 vẽ lại (hinh-20-3.svg); hai-ban.svg theo hình M, N, M’, N’ trong PPT.
   - Bảng từ vựng của Bộ chỉ có 4 từ; slide 4 và clil.tuVung thêm 2 từ tự soạn (volt, voltmeter – lấy từ thuật ngữ trang tóm tắt),
     có ghi rõ.
   - Phần vận dụng “sét” dùng mô hình đơn giản E = U/d; thực tế điện trường còn tập trung mạnh ở đỉnh nhọn – đã nói rõ trong meo.
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu phẩy thập phân,
   tiếng Anh dấu chấm. Kí hiệu như vl11-bai16, vl11-bai19: thế năng điện W, công A, điện thế V, hiệu điện thế U, cường độ điện trường E.
   Soạn 14/12/2026 theo PPT của thầy + SGK tr.79–82 + Phụ lục III + tài liệu tập huấn Tập 2 + trang tóm tắt; mọi đáp số đã tính lại
   (SGK: 1 C; 7,2·10⁻¹⁸ J; −1,6·10⁻¹⁶ J; 18 V; 570 V; khác: 300 V;
   1,6·10⁻¹⁷ J = 100 eV; 5,9·10⁶ m/s; 100 V và −100 V; 1,5·10⁻⁴ J; 100 V; 6 000 V/m; 3,2·10⁻¹⁷ J; −1,0·10⁻⁴ J; 2,0·10⁻⁴ J;
   4 000 V/m, 80 V; 5 000 V/m, 150 V, 4,5·10⁻⁷ J; 300 V, 200 V, −3,2·10⁻¹⁷ J; 40, 80, 120, 160 V).
   Thí nghiệm: PhET Charges and Fields (slide 11) và PhET Capacitor Lab: Basics (slide 15), kiểm tra 14/12/2026 bằng trình duyệt. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 7 hoạt động HĐ1. (7'), HĐ2.1. (25'), HĐ3.1. (13'), HĐ2.2. (20'), HĐ2.3. (25'), HĐ3.2. (25'), HĐ4. (20'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai20",
 "tomTat": "../#/bai/bai-20-dien-the",
 "tieuDe": {
  "vi": "Bài 20. Điện thế",
  "en": "Lesson 20. Electric potential"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 24–25 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulations."
    },
    {
     "vi": "Một pin 1,5 V hoặc 9 V và một vôn kế (đồng hồ vạn năng) để minh hoạ hiệu điện thế; ảnh/hình vẽ đường dây điện cao thế.",
     "en": "A 1.5 V or 9 V battery and a voltmeter (multimeter) to show a potential difference; a picture of high-voltage power lines."
    },
    {
     "vi": "Phiếu từ vựng, phiếu bài tập (Worksheet 20); tệp bảng tính mẫu (cột x, V, W) cho hoạt động năng lực số.",
     "en": "The vocabulary list and Worksheet 20; a sample spreadsheet (columns x, V, W) for the digital-skills task."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay, thước kẻ.",
     "en": "Physics 11 textbook, notebook, calculator, ruler."
    },
    {
     "vi": "Ôn Bài 18 (điện trường đều, E = U/d) và Bài 19 (công của lực điện A = qEd, thế năng điện); đọc trước Bài 20.",
     "en": "Review Lesson 18 (uniform field, E = U/d) and Lesson 19 (work of the electric force A = qEd, electric potential energy); read Lesson 20."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính (nếu có) để tìm kiếm học liệu số và dùng bảng tính.",
     "en": "One phone or computer per group (if possible) to search for digital resources and use a spreadsheet."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 20 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The potential decreases along the field lines” và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm trình bày 2 phút bằng tiếng Anh vì sao sét hay đánh vào cây cao và cách phòng tránh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en (có thể theo giáo án mẫu LESSON 20 của tài liệu).",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 20 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The potential decreases along the field lines” and a few English questions. Stronger classes: Level 3 – groups give a 2-minute English talk on why lightning often strikes tall trees and how to stay safe. Advanced classes: Level 4 – teach the whole lesson in English, following the English column (or the sample LESSON 20 plan in the training book)."
   },
   "nguonTu": "Bốn từ đầu (electric potential, potential difference, electric potential energy, reference potential), nghĩa và câu ví dụ lấy đúng bảng từ vựng Lesson 20 – Electric potential, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); hai từ volt, voltmeter do bài giảng thêm (theo thuật ngữ trang tóm tắt), câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "electric potential",
     "am": "/ɪˈlektrɪk pəˈtenʃl/",
     "nghia": "điện thế",
     "cau": "The electric potential is higher near the positive terminal of the battery."
    },
    {
     "tu": "potential difference",
     "am": "/pəˈtenʃl ˈdɪfrəns/",
     "nghia": "hiệu điện thế",
     "cau": "The potential difference across the resistor is 15 V."
    },
    {
     "tu": "electric potential energy",
     "am": "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng điện",
     "cau": "The electric potential energy of a positive charge increases as it moves towards the positive plate."
    },
    {
     "tu": "reference potential",
     "am": "/ˈrefrəns pəˈtenʃl/",
     "nghia": "mốc điện thế",
     "cau": "The negative plate is often chosen as the reference potential in a uniform electric field."
    },
    {
     "tu": "volt (V)",
     "am": "/vəʊlt/",
     "nghia": "vôn",
     "cau": "One volt is one joule per coulomb."
    },
    {
     "tu": "voltmeter",
     "am": "/ˈvəʊltmiːtə(r)/",
     "nghia": "vôn kế",
     "cau": "We measure the potential difference between two points with a voltmeter."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa một đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "The electric potential at a point is the electric potential energy per unit positive charge at that point.",
       "The potential difference between M and N is the work done by the electric force per unit charge moving from M to N."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc công thức, nêu đơn vị",
       "en": "Reading formulae and units"
      },
      "mau": [
       "V M equals W M over q.",
       "U M N equals V M minus V N, measured in volts.",
       "One volt is one joule per coulomb."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả xu hướng",
       "en": "Describing a trend"
      },
      "mau": [
       "Along the field lines, the potential decreases.",
       "A positive charge moves from a higher potential to a lower potential."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân",
       "en": "Explaining a cause"
      },
      "mau": [
       "Lightning often strikes tall trees because the distance to the cloud is smaller, so the electric field is stronger.",
       "A bird on a power line is safe because both feet are at almost the same potential."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi giải thích từ “thế”, đọc công thức V = W/q, U = Ed, mô tả “điện thế giảm dọc theo đường sức”, trình bày bài tập ví dụ, kiểm tra bảng dự đoán của AI, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they explain the word “potential”, read V = W/q and U = Ed aloud, describe “the potential decreases along the field lines”, present the worked example, check the AI table, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Điện thế V = A/q (20.1), W_M = V_M·q (20.4); đơn vị vôn (1 V = 1 J/C), kilôvôn; mốc điện thế; hiệu điện thế U_MN = V_M − V_N (20.2), A_NM = U_MN·q (20.3); E = U_MN/d_MN = (V_M − V_N)/MN (20.5), điện trường đều U = Ed; điện thế giảm dọc theo đường sức.",
     "en": "Electric potential V = A/q (20.1), W_M = V_M q (20.4); the volt (1 V = 1 J/C), the kilovolt; the reference potential; potential difference U_MN = V_M − V_N (20.2), A_NM = U_MN q (20.3); E = U_MN/d_MN = (V_M − V_N)/MN (20.5), in a uniform field U = Ed; the potential decreases along the field lines."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, đọc công thức, mô tả xu hướng và giải thích hiện tượng trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to define, read formulae, describe trends and explain phenomena in group work, reports and games."
    },
    "cognition": {
     "vi": "So sánh tương tự độ cao – điện thế; từ thế năng điện suy ra đại lượng không phụ thuộc q; lập luận dấu của U, chiều chuyển động của điện tích; suy luận U = Ed từ A = qEd; đánh giá dự đoán của AI bằng công thức.",
     "en": "Compare height and potential; derive a quantity that does not depend on q from potential energy; reason about the sign of U and the direction a charge moves; derive U = Ed from A = qEd; check an AI prediction with a formula."
    },
    "culture": {
     "vi": "Đường dây 500 kV Bắc – Nam, “cao thế, hạ thế” trong đời sống; pin 1,5 V, ắc quy 12 V; an toàn khi có giông sét: không trú dưới cây cao; nhà vật lí Alessandro Volta và đơn vị vôn.",
     "en": "The 500 kV North–South power line, “high voltage, low voltage” in daily life; 1.5 V batteries, 12 V car batteries; lightning safety: never shelter under a tall tree; the physicist Alessandro Volta and the volt."
    }
   },
   "phieu": {
    "tomTat": [
     "The electric potential at a point M is the work needed to bring a unit positive charge from infinity to M: V = A/q; it is related to potential energy by V_M = W_M/q. Its unit is the volt: 1 V = 1 J/C.",
     "The potential difference between M and N: U_MN = V_M − V_N; the work done to move q from N to M is A_NM = U_MN q. It is measured with a voltmeter.",
     "In a uniform electric field: U_MN = E·d, where d is the distance between M and N measured along a field line; so E = U/d (unit V/m). The potential decreases along the field lines."
    ],
    "viDu": {
     "de": "A positive charge of 2.0 μC moves from point A, where the electric potential is 150 V, to point B, where the electric potential is 50 V. Calculate the work done by the electric field on the charge.",
     "buoc": [
      "Step 1 – Identify the known values: q = 2.0 × 10⁻⁶ C, V_A = 150 V, V_B = 50 V.",
      "Step 2 – Find the potential difference: U_AB = V_A − V_B = 150 − 50 = 100 V.",
      "Step 3 – Use A_AB = qU_AB = 2.0 × 10⁻⁶ × 100 = 2.0 × 10⁻⁴ J. The work is positive: the positive charge moves to a lower potential, so the field does positive work."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A positive charge is released from rest and moves freely in a uniform electric field. Which statement is correct?",
      "chon": [
       "The electric potential and the electric potential energy of the charge both increase.",
       "The electric potential decreases, and the electric potential energy decreases.",
       "The electric potential increases, but the electric potential energy decreases.",
       "The electric potential remains constant, but the electric potential energy decreases."
      ],
      "dung": 1,
      "dap": "B. A free positive charge moves along the field lines, towards a lower potential; its potential energy W = qV also decreases (it turns into kinetic energy)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "electric potential",
        "điện thế"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ],
       [
        "electric potential energy",
        "thế năng điện"
       ],
       [
        "reference potential",
        "mốc điện thế"
       ]
      ],
      "dap": "1 – điện thế; 2 – hiệu điện thế; 3 – thế năng điện; 4 – mốc điện thế."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The unit of electric potential is the ______. One volt equals one ______ per coulomb. Along the field lines, the potential ______.",
      "dap": "volt (V); joule; decreases."
     },
     {
      "loai": "dungSai",
      "de": "Points M and N are in an electric field. V_M = 120 V and V_N = 20 V.",
      "y": [
       {
        "en": "U_MN = 100 V.",
        "dung": true
       },
       {
        "en": "U_NM = 100 V.",
        "dung": false
       },
       {
        "en": "The electric force does 3.0 × 10⁻⁴ J of work on a charge of +3.0 μC moving from M to N.",
        "dung": true
       },
       {
        "en": "An electron released at rest between M and N moves towards N.",
        "dung": false
       }
      ],
      "dap": "a True: 120 − 20 = 100 V. b False: U_NM = −100 V. c True: A = qU = 3.0 × 10⁻⁶ × 100 = 3.0 × 10⁻⁴ J. d False: an electron moves towards the higher potential, i.e. towards M."
     },
     {
      "loai": "tinh",
      "de": "Two large parallel metal plates are 5.0 cm apart and connected to a 200 V DC power supply. The negative plate is taken as the reference potential (V = 0). a) Derive the relationship between the electric potential V at a point between the plates and the electric field strength E. b) Calculate the electric potential at point P, which is 2.0 cm above the negative plate.",
      "dap": "a) Moving a distance x from the negative plate against the field, V = E·x. b) E = U/d = 200/0.050 = 4.0 × 10³ V/m; V_P = 4.0 × 10³ × 0.020 = 80 V."
     },
     {
      "loai": "tinh",
      "de": "Two parallel metal plates are 8.0 cm apart and connected to a 400 V power supply. The negative plate is the reference potential. Point P is 3.0 cm from the negative plate. Calculate: a) the electric field strength between the plates; b) the electric potential at P; c) the electric potential energy of a charge of +3.0 nC placed at P.",
      "dap": "a) E = 400/0.080 = 5.0 × 10³ V/m. b) V_P = 5.0 × 10³ × 0.030 = 150 V. c) W = qV_P = 3.0 × 10⁻⁹ × 150 = 4.5 × 10⁻⁷ J."
     },
     {
      "loai": "tinh",
      "de": "A uniform electric field has a strength of 2.0 × 10³ V/m. Points A and B lie on the same field line, 0.15 m apart, and the field points from A to B. If the electric potential at A is 500 V, calculate: a) the potential difference between A and B; b) the electric potential at B; c) the electric potential energy of an electron at B.",
      "dap": "a) U_AB = Ed = 2.0 × 10³ × 0.15 = 300 V. b) V_B = V_A − U_AB = 500 − 300 = 200 V. c) W = qV_B = −1.6 × 10⁻¹⁹ × 200 = −3.2 × 10⁻¹⁷ J."
     },
     {
      "loai": "giaiThich",
      "de": "A bird stands with both feet on a high-voltage power line. Explain why it is safe, while a person touching the line and the ground at the same time is in great danger.",
      "dap": "The bird's two feet are on the same wire, very close together, so they are at almost the same potential: the potential difference across the bird is almost zero and almost no current flows through it. A person touching the line and the ground has a huge potential difference (thousands of volts) across the body, so a large current flows."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 20, Lesson 20 – Electric potential, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ nguyên lời ví dụ mẫu và câu 1–4, nhưng các giá trị số trong tài liệu bị mất khi đọc nên bài giảng tự chọn số (2,0 μC, 150 V, 50 V → 2,0·10⁻⁴ J; 5,0 cm, 200 V → 4 000 V/m, 80 V; 8,0 cm, 400 V, 3,0 cm, 3,0 nC → 5 000 V/m, 150 V, 4,5·10⁻⁷ J; 2,0·10³ V/m, 0,15 m, 500 V → 300 V, 200 V, −3,2·10⁻¹⁷ J); thêm câu nối cột, điền khuyết, đúng/sai (theo câu tự kiểm tra trang tóm tắt), giải thích (chim đậu trên dây điện)."
   },
   "docCongThuc": [
    [
     "V = A/q (20.1)",
     "V equals A over q",
     "The electric potential at M: the work needed to bring q from infinity to M, per unit charge."
    ],
    [
     "W_M = V_M q (20.4)",
     "W M equals V M times q",
     "Potential energy of a charge q placed at M."
    ],
    [
     "1 V = 1 J/C",
     "one volt equals one joule per coulomb",
     "The unit of electric potential and potential difference."
    ],
    [
     "U_MN = V_M − V_N (20.2)",
     "U M N equals V M minus V N",
     "The potential difference between M and N."
    ],
    [
     "A_NM = (V_M − V_N)q = U_MN q (20.3)",
     "A N M equals V M minus V N, times q, equals U M N times q",
     "The work done to move q from N to M."
    ],
    [
     "E = U_MN/d_MN = (V_M − V_N)/MN (20.5)",
     "E equals U M N over d M N",
     "In a uniform field (or for two very close points on a field line); so U = E d."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được định nghĩa điện thế, hiệu điện thế; viết đúng V = A/q, V_M = W_M/q, U_MN = V_M − V_N, A_NM = U_MN·q; nêu đơn vị vôn và 1 V = 1 J/C.",
      "en": "States the definitions of electric potential and potential difference; writes V = A/q, V_M = W_M/q, U_MN = V_M − V_N and A_NM = U_MN q correctly; gives the volt and 1 V = 1 J/C."
     },
     {
      "vi": "Vận dụng U = Ed, E = U/d trong điện trường đều; xác định đúng dấu của U và chiều chuyển động của điện tích dương, electron.",
      "en": "Uses U = Ed and E = U/d in a uniform field; finds the sign of U and the direction a positive charge or an electron moves."
     },
     {
      "vi": "Giải thích hiện tượng thực tế: chim đậu trên dây điện, sét đánh cây cao, cột thu lôi.",
      "en": "Explains real situations: a bird on a power line, lightning striking tall trees, lightning rods."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electric potential, potential difference, electric potential energy, reference potential, volt, voltmeter.",
      "en": "Uses the key words correctly: electric potential, potential difference, electric potential energy, reference potential, volt, voltmeter."
     },
     {
      "vi": "Đọc được “U M N equals V M minus V N”; nói câu “Along the field lines, the potential decreases”.",
      "en": "Reads “U M N equals V M minus V N” aloud; says “Along the field lines, the potential decreases”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “One volt equals one … per …”.",
      "en": "Complete: “One volt equals one … per …”."
     },
     {
      "vi": "V_A = 50 V, V_B = 20 V. Tính U_AB và U_BA. (Đáp số: 30 V; −30 V)",
      "en": "V_A = 50 V, V_B = 20 V. Find U_AB and U_BA. (Answer: 30 V; −30 V)"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của potential difference và reference potential.",
      "en": "Give the Vietnamese meaning of potential difference and reference potential."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Từ “thế” trong “cao thế” nghĩa là gì? (7 phút)",
     "en": "Activity 1. Warm-up: what does 'potential' mean in 'high-voltage line'? (7 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Đặt vấn đề từ thực tế; hỏi – đáp",
     "en": "Posing a problem from real life; question and answer"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; ôn thế năng điện; nêu được vấn đề: “thế” trong “cao thế” nghĩa là gì?",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; review electric potential energy; raise the question: what does “potential” in “high potential (voltage)” mean?"
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.1.NC1b, 5.2.NC1b, 1.3.NC1b, AI NLc, NLd; bảng từ vựng Lesson 20; câu hỏi mở đầu SGK tr.79 (đường dây cao thế, trung thế, hạ thế – “thế” hiểu thế nào, có liên quan thế năng điện Bài 19?), trùng PPT của thầy; ôn thế năng điện (Bài 19); ô chữ 7 hàng, từ khoá VOLTAGE.",
     "en": "Objectives; digital skills and AI goals; the Lesson 20 vocabulary list; the opening question on p.79 (high-, medium- and low-voltage lines – what does “potential” mean, is it related to the potential energy of Lesson 19?), also in the teacher's slides; review electric potential energy (Lesson 19); a 7-row crossword with the keyword VOLTAGE."
    },
    "sanPham": {
     "vi": "Câu trả lời ôn tập về thế năng điện; dự đoán nghĩa của từ “thế”; từ khoá VOLTAGE.",
     "en": "Review answers on electric potential energy; a guess at the meaning of “potential”; the keyword VOLTAGE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, đọc mẫu (slide 4); chiếu ảnh đường dây cao thế, hỏi nghĩa từ “thế”, gọi học sinh nhắc lại khái niệm và biểu thức thế năng điện (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the lesson, the objectives and digital/AI goals (slides 1–3); T hands out the vocabulary list and models the words (slide 4); T shows high-voltage lines, asks what “potential” means and asks Ss to recall electric potential energy and its formula (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Who can remind the class about electric potential energy?",
        "Em nào nhắc lại cho cả lớp khái niệm thế năng điện?"
       ],
       [
        "What does the word “potential” mean in “high potential”?",
        "Từ “thế” trong “cao thế” nghĩa là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; cá nhân nhớ lại biểu thức thế năng điện ở Bài 19; các đội giải ô chữ.",
      "en": "Ss read the list and repeat after T; individuals recall the potential-energy formulae of Lesson 19; teams solve the crossword.",
      "noi": [
       [
        "Listen and repeat: electric potential, potential difference.",
        "Nghe và nhắc lại: electric potential, potential difference."
       ]
      ]
     },
     "baoCao": {
      "vi": "1–2 học sinh lên bảng viết biểu thức thế năng điện; đội đoán đúng từ khoá được cộng điểm.",
      "en": "1–2 Ss write the formulae for potential energy on the board; the team that finds the keyword gets points.",
      "noi": [
       [
        "Could someone write the expression on the board?",
        "Một bạn lên bảng viết biểu thức nhé?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: thế năng điện W_M phụ thuộc cả điện tích q; ta cần một đại lượng chỉ đặc trưng cho điện trường tại M – đó là điện thế.",
      "en": "T concludes: the potential energy W_M depends on the charge q; we need a quantity that describes only the field at M – the electric potential.",
      "noi": [
       [
        "Potential energy depends on q. Today we find a quantity that does not.",
        "Thế năng phụ thuộc q. Hôm nay ta tìm một đại lượng không phụ thuộc q."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Điện thế tại một điểm trong điện trường (25 phút)",
     "en": "Activity 2.1. Electric potential at a point (25 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phát hiện vấn đề từ bảng số liệu; nghĩ cá nhân – trao đổi cặp – chia sẻ",
     "en": "Spotting the problem in a data table; think – pair – share"
    },
    "mucTieu": {
     "vi": "Nêu được định nghĩa điện thế, biểu thức V = A/q (20.1); đơn vị vôn, kilôvôn; điện thế có giá trị đại số, phụ thuộc mốc điện thế.",
     "en": "State the definition of electric potential and V = A/q (20.1); the volt and kilovolt; potential is an algebraic quantity and depends on the reference."
    },
    "noiDung": {
     "vi": "Tương tự độ cao trong trọng trường; hoạt động SGK tr.79 (câu 1, 2a, 2b); định nghĩa (SGK, trùng PPT); V = A/q (20.1); 1 V = 1 J/C, 1 kV = 1 000 V; lưu ý về mốc điện thế (vô cực, bản âm, mặt đất); Em có biết tr.80 (hạ thế, trung thế, cao thế).",
     "en": "The height analogy; the activity on p.79 (questions 1, 2a, 2b); the definition (textbook, same as the teacher's slides); V = A/q (20.1); 1 V = 1 J/C, 1 kV = 1000 V; notes on the reference (infinity, the negative plate, the Earth); Did you know on p.80 (low, medium and high voltage)."
    },
    "sanPham": {
     "vi": "Định nghĩa, biểu thức trong vở; câu trả lời câu hỏi nhanh về W = qV.",
     "en": "The definition and formulae in notebooks; answers to the quick question on W = qV."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình tương tự độ cao, yêu cầu so sánh W_t = mgh với W = qV (slide 7); yêu cầu đọc định nghĩa, đơn vị, mốc điện thế (slide 8).",
      "en": "T shows the height analogy and asks Ss to compare W_t = mgh with W = qV (slide 7); Ss read the definition, the unit and the reference (slide 8).",
      "noi": [
       [
        "Compare the ball on the hill with the charge between the plates.",
        "So sánh quả bóng trên dốc với điện tích giữa hai bản."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, rút ra W/q không phụ thuộc q; ghi định nghĩa; làm câu hỏi nhanh.",
      "en": "Ss discuss in pairs and find that W/q does not depend on q; they write the definition and answer the quick question.",
      "noi": [
       [
        "Double the charge. What happens to W? What happens to W over q?",
        "Tăng gấp đôi điện tích. W thế nào? W/q thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh đọc định nghĩa bằng tiếng Việt và tiếng Anh; chọn đáp án.",
      "en": "Ss read the definition in Vietnamese and English and choose an answer.",
      "noi": [
       [
        "Read the definition aloud, please.",
        "Em đọc to định nghĩa nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa, đơn vị vôn, điện thế vô hướng, có thể âm hoặc dương tuỳ mốc.",
      "en": "T concludes: the definition, the volt; potential is a scalar and can be positive or negative depending on the reference.",
      "noi": [
       [
        "Potential is energy per unit charge.",
        "Điện thế là năng lượng trên một đơn vị điện tích."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập về điện thế (13 phút)",
     "en": "Activity 3.1. Practice: electric potential (13 min)"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 1,
    "phut": 13,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân rồi trao đổi cặp",
     "en": "A–B–C–D answer cards; individual work, then pair discussion"
    },
    "mucTieu": {
     "vi": "Củng cố định nghĩa điện thế, hiệu điện thế, công thức A = qU.",
     "en": "Consolidate the definitions of potential and potential difference, and A = qU."
    },
    "noiDung": {
     "vi": "Câu tự kiểm tra trang tóm tắt: đơn vị điện thế; V_M = 120 V, V_N = 20 V; q = 3·10⁻⁶ C qua 50 V.",
     "en": "Self-check questions from the summary page: the unit of potential; V_M = 120 V, V_N = 20 V; q = 3 × 10⁻⁶ C through 50 V."
    },
    "sanPham": {
     "vi": "Đáp án: vôn; 100 V và −100 V; 1,5·10⁻⁴ J.",
     "en": "Answers: the volt; 100 V and −100 V; 1.5 × 10⁻⁴ J."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu 3 câu, yêu cầu làm cá nhân 3 phút.",
      "en": "T shows 3 questions; Ss work alone for 3 minutes.",
      "noi": [
       [
        "You have three minutes. Work on your own.",
        "Các em có ba phút. Làm cá nhân."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm bài, so sánh với bạn bên cạnh.",
      "en": "Ss answer and compare with a partner.",
      "noi": [
       [
        "Check your answer with your partner.",
        "Kiểm tra đáp án với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nêu đáp án và cách tính.",
      "en": "Ss give the answers and explain the calculation.",
      "noi": [
       [
        "Why is U N M negative?",
        "Vì sao U_NM âm?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt U_NM = −U_MN và A = qU; dẫn sang mối liên hệ giữa U và E.",
      "en": "T concludes: U_NM = −U_MN and A = qU; T leads into the link between U and E.",
      "noi": [
       [
        "Now, how is U related to the field strength E?",
        "Giờ U liên hệ với cường độ điện trường E thế nào?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Hiệu điện thế và công của lực điện (20 phút)",
     "en": "Activity 2.2. Potential difference and the work done by the electric force (20 min)"
    },
    "slide": [
     10,
     12
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Suy luận từ kiến thức đã học; hợp tác nhóm",
     "en": "Reasoning from prior knowledge; group cooperation"
    },
    "mucTieu": {
     "vi": "Nêu được U_MN = V_M − V_N (20.2), A_NM = U_MN·q (20.3), W_M = V_M·q (20.4); dùng vôn kế; vận dụng tính công, thế năng, động năng; quan sát điện thế bằng mô phỏng.",
     "en": "State U_MN = V_M − V_N (20.2), A_NM = U_MN q (20.3) and W_M = V_M q (20.4); use a voltmeter; calculate work, potential energy and kinetic energy; observe potential in a simulation."
    },
    "noiDung": {
     "vi": "Hiệu điện thế (20.2), U_NM = −U_MN, vôn kế; hoạt động SGK tr.80 chứng minh (20.3); câu hỏi tế bào quang điện Hình 20.1 (U_AK = 45 V: 7,2·10⁻¹⁸ J) và thế năng electron tại V = 1 000 V (−1,6·10⁻¹⁶ J); ví dụ 1 (300 V), ví dụ 2 (electron qua 100 V: 1,6·10⁻¹⁷ J) của trang tóm tắt; mô phỏng PhET Charges and Fields.",
     "en": "Potential difference (20.2), U_NM = −U_MN, the voltmeter; the activity on p.80 proving (20.3); the photocell question with Figure 20.1 (U_AK = 45 V: 7.2 × 10⁻¹⁸ J) and the potential energy of an electron at V = 1000 V (−1.6 × 10⁻¹⁶ J); summary-page example 1 (300 V) and example 2 (an electron through 100 V: 1.6 × 10⁻¹⁷ J); the PhET Charges and Fields simulation."
    },
    "sanPham": {
     "vi": "Lời giải hai ví dụ; số đo điện thế ở vài điểm trong mô phỏng.",
     "en": "Solutions to the two examples; potential readings at several points in the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV dùng pin và vôn kế minh hoạ, nêu định nghĩa hiệu điện thế (slide 10); giao giải ví dụ trên bảng con (slide 11); mở mô phỏng, giao đo điện thế (slide 12).",
      "en": "T uses a battery and a voltmeter, then gives the definition of potential difference (slide 10); Ss solve the examples on mini-boards (slide 11); T opens the simulation and asks Ss to measure potentials (slide 12).",
      "noi": [
       [
        "The voltmeter reads 1.5 volts. What does it measure?",
        "Vôn kế chỉ 1,5 vôn. Nó đo đại lượng gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh ghi bài, giải ví dụ; theo dõi mô phỏng, ghi số đo vào bảng.",
      "en": "Ss take notes and solve the examples; they watch the simulation and record readings in a table.",
      "noi": [
       [
        "Move the voltmeter closer to the positive charge. What happens?",
        "Đưa vôn kế lại gần điện tích dương. Điều gì xảy ra?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ bảng con; 1 em trình bày ví dụ 2 bằng tiếng Anh; nhóm báo cáo số đo.",
      "en": "Ss hold up mini-boards; one student presents example 2 in English; groups report their readings.",
      "noi": [
       [
        "Step one, step two, step three – please explain.",
        "Bước một, hai, ba – em giải thích nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt U_MN = V_M − V_N, A_NM = U_MN·q, W_M = V_M·q; điện tích dương tự chuyển động về nơi điện thế thấp, electron về nơi điện thế cao.",
      "en": "T concludes: U_MN = V_M − V_N, A_NM = U_MN q, W_M = V_M q; a free positive charge moves to a lower potential, an electron to a higher potential.",
      "noi": [
       [
        "Positive charges roll downhill; electrons roll uphill.",
        "Điện tích dương “lăn xuống dốc”, electron “lăn lên dốc”."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Liên hệ giữa cường độ điện trường và điện thế (25 phút)",
     "en": "Activity 2.3. Field strength and potential (25 min)"
    },
    "slide": [
     13,
     15
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "GV hướng dẫn – cùng làm – tự làm",
     "en": "Teacher guides – do together – do alone"
    },
    "mucTieu": {
     "vi": "Suy ra và vận dụng U_MN = Ed, E = U/d trong điện trường đều; nêu được điện thế giảm dọc theo đường sức; tính điện thế tại một điểm giữa hai bản.",
     "en": "Derive and use U_MN = Ed and E = U/d in a uniform field; state that the potential decreases along the field lines; find the potential at a point between two plates."
    },
    "noiDung": {
     "vi": "Hình hai bản M, N, M’, N’ (PPT của thầy), Hình 20.2 SGK; (18.1) → E = U_MN/d_MN = (V_M − V_N)/MN (20.5), U = Ed; đơn vị V/m; điện trường bất kì (M, N rất gần); Bài tập ví dụ SGK tr.81 (Hình 20.3, 36 V: V_M = E·h, 18 V); câu hỏi SGK tr.82 (114 V/m, 5 m: 570 V); mô phỏng PhET Capacitor Lab: Basics.",
     "en": "The two-plate figure with M, N, M’, N’ (teacher's slides), Figure 20.2; (18.1) → E = U_MN/d_MN = (V_M − V_N)/MN (20.5), U = Ed; the unit V/m; any field (M, N very close); the worked example on p.81 (Figure 20.3, 36 V: V_M = E h, 18 V); the question on p.82 (114 V/m, 5 m: 570 V); the PhET Capacitor Lab: Basics simulation."
    },
    "sanPham": {
     "vi": "Công thức (20.5) và U = Ed trong vở; lời giải bài tập ví dụ SGK (V_M = E·h; 18 V) và câu hỏi tr.82 (570 V); số liệu U, d, E từ mô phỏng.",
     "en": "Formula (20.5) and U = Ed in notebooks; solutions to the textbook worked example (V_M = E h; 18 V) and the p.82 question (570 V); U, d, E data from the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình hai bản, giao đọc SGK tr.81 và dùng (18.1) suy ra (20.5) (slide 13); giao bài tập ví dụ SGK tr.81 và câu hỏi tr.82 (slide 14); mở mô phỏng tụ điện (slide 15).",
      "en": "T shows the two-plate figure and asks Ss to read p.81 and use (18.1) to get (20.5) (slide 13); T sets the worked example on p.81 and the question on p.82 (slide 14); T opens the capacitor simulation (slide 15).",
      "noi": [
       [
        "Use the work formula from Lesson 19. Divide by q.",
        "Dùng công thức tính công ở Bài 19. Chia cho q."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh suy luận theo cặp, giải bài tập ví dụ (V_M = E·h; 18 V) và câu hỏi tr.82; ghi số liệu mô phỏng.",
      "en": "Ss derive in pairs, solve the worked example (V_M = E h; 18 V) and the p.82 question; they record simulation data.",
      "noi": [
       [
        "Is d the length of MN or the length of M'N'?",
        "d là độ dài MN hay M’N’?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng trình bày suy luận; đọc to “U equals E times d”.",
      "en": "Ss present the derivation on the board and read “U equals E times d” aloud.",
      "noi": [
       [
        "Read it with me: U equals E times d.",
        "Đọc cùng thầy/cô: U bằng E nhân d."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt U = Ed, E = U/d (V/m), d đo dọc theo đường sức; điện thế giảm dọc theo chiều đường sức.",
      "en": "T concludes: U = Ed, E = U/d (V/m), d is measured along a field line; the potential decreases along the field lines.",
      "noi": [
       [
        "Along the field lines, the potential decreases.",
        "Dọc theo đường sức, điện thế giảm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập tổng hợp (25 phút)",
     "en": "Activity 3.2. Mixed practice (25 min)"
    },
    "slide": [
     16,
     19
    ],
    "tiet": 3,
    "phut": 25,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân rồi trao đổi cặp",
     "en": "A–B–C–D answer cards; individual work, then pair discussion"
    },
    "mucTieu": {
     "vi": "Vận dụng A = qU và U = Ed giải bài tập theo 3 bước. Mô tả hệ thống mô phỏng điện thế (đầu vào – thuật toán – đầu ra); tổ chức dữ liệu V theo x thành bảng; dùng công thức đánh giá dự đoán của AI (NLc, NLd, 1.3.NC1b, 5.2.NC1b). Củng cố điện thế, hiệu điện thế, U = Ed, A = qU qua trắc nghiệm nhanh.",
     "en": "Use A = qU and U = Ed to solve problems in 3 steps. Describe a potential simulator (input – algorithm – output); organise V–x data in a table; use a formula to judge an AI prediction (NLc, NLd, 1.3.NC1b, 5.2.NC1b). Consolidate potential, potential difference, U = Ed and A = qU through quick quizzes."
    },
    "noiDung": {
     "vi": "Ví dụ mẫu Worksheet 20 (2,0 μC từ 150 V đến 50 V: 2,0·10⁻⁴ J); hai bản cách 4 cm, E = 2 500 V/m: U = 100 V. Sơ đồ khối; bảng “trợ lý AI” với hai bản cách 5 cm, U = 200 V, x = 1; 2; 3; 4 cm; phát hiện hàng sai (80 V thay vì 120 V – AI lấy nhầm mốc bản dương). 8 hộp quà (7 câu + 1 hộp may mắn); 7 câu đúng/sai.",
     "en": "The Worksheet 20 worked example (2.0 μC from 150 V to 50 V: 2.0 × 10⁻⁴ J); plates 4 cm apart, E = 2500 V/m: U = 100 V. The block diagram; an “AI assistant” table for plates 5 cm apart, U = 200 V, x = 1, 2, 3, 4 cm; finding the wrong row (80 V instead of 120 V – the AI used the positive plate as the reference). 8 mystery boxes (7 questions + 1 lucky box); 7 true/false statements."
    },
    "sanPham": {
     "vi": "Lời giải trên bảng con. Sơ đồ khối trong vở; bảng đã điền; kết luận về lỗi của AI. Đáp án và giải thích ngắn; bảng điểm các đội.",
     "en": "Solutions on mini-boards. A block diagram in notebooks; the completed table; a conclusion about the AI's mistake. Answers with short explanations; the team scoreboard."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu đề, yêu cầu giải trên bảng con theo 3 bước. GV giới thiệu sơ đồ khối, giao điền bảng bằng máy tính cầm tay (không cần mạng; có mạng thì dùng bảng tính). GV phổ biến luật: đội chọn hộp, 30 giây thảo luận, trả lời tiếng Anh +2, tiếng Việt +1; đúng/sai 15 giây mỗi câu.",
      "en": "T shows the problems and asks Ss to solve them on mini-boards in 3 steps. T shows the block diagram and asks Ss to fill in the table with calculators (no Internet needed; with Internet, use a spreadsheet). T explains the rules: a team chooses a box, has 30 seconds to discuss, +2 for English, +1 for Vietnamese; 15 seconds for each true/false statement.",
      "noi": [
       [
        "Solve it on the mini-board. Hold it up when you finish.",
        "Giải trên bảng con. Làm xong giơ lên."
       ],
       [
        "Here is an AI assistant's table. Let's check it with V equals E times x.",
        "Đây là bảng của một trợ lý AI. Cùng kiểm tra bằng V = E·x."
       ],
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đổi đơn vị, thay số, ghi đơn vị. Học sinh tính E, V; so sánh, tìm hàng sai, đoán lỗi. Các đội chọn hộp, thảo luận, trả lời; cả lớp giơ thẻ đúng/sai.",
      "en": "Ss convert units, substitute and write the unit. Ss calculate E and V, compare, find the wrong row and guess the mistake. Teams choose boxes, discuss and answer; the whole class holds up true/false cards.",
      "noi": [
       [
        "Change centimetres into metres first.",
        "Đổi xentimét ra mét trước."
       ],
       [
        "Fill in the table with your calculator.",
        "Dùng máy tính cầm tay điền vào bảng."
       ],
       [
        "Hold up your cards now!",
        "Giơ thẻ lên nào!"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ bảng; 1 em trình bày bằng tiếng Anh. Học sinh nêu hàng sai và giải thích bằng tiếng Anh. Đại diện đội trả lời và giải thích; GV mở đáp án.",
      "en": "Ss hold up their boards; one student presents in English. Ss name the wrong row and explain it in English. Team speakers answer and explain; T shows the answer.",
      "noi": [
       [
        "Is the work positive or negative? Why?",
        "Công dương hay âm? Vì sao?"
       ],
       [
        "Which row is wrong? Why?",
        "Hàng nào sai? Vì sao?"
       ],
       [
        "Explain your answer in one sentence.",
        "Giải thích bằng một câu."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy trình 3 bước và lỗi hay gặp (quên đổi cm → m, nhầm thứ tự V_M − V_N). GV chốt: điện thế phụ thuộc mốc; AI có thể sai nếu dữ liệu đầu vào (mốc) không rõ; luôn kiểm tra bằng định luật vật lí. GV tổng kết điểm, nhắc lỗi hay gặp (dấu của U, electron đi về nơi điện thế cao).",
      "en": "T concludes with the 3-step method and common mistakes (forgetting cm → m, mixing up the order V_M − V_N). T concludes: potential depends on the reference; an AI can be wrong if the input (the reference) is unclear; always check with physics. T totals the points and repeats common mistakes (the sign of U; electrons move to a higher potential).",
      "noi": [
       [
        "Always write U M N as V M minus V N.",
        "Luôn viết U_MN là V_M trừ V_N."
       ],
       [
        "Always state your reference potential.",
        "Luôn nêu rõ mốc điện thế."
       ],
       [
        "Well done, everyone!",
        "Các em làm tốt lắm!"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (20 phút)",
     "en": "Activity 4. Application and summary (20 min)"
    },
    "slide": [
     20,
     24
    ],
    "tiet": 3,
    "phut": 20,
    "phuongPhap": {
     "vi": "HS chỉ dẫn cho bạn; nhận xét theo bảng kiểm",
     "en": "Students explain to each other; feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Dùng khái niệm hiệu điện thế và E = U/d giải thích vì sao sét hay đánh vào cây cao, đỉnh nhà; vì sao chim đậu trên dây điện không bị giật. Ôn từ vựng; hệ thống kiến thức; nhận nhiệm vụ về nhà.",
     "en": "Use potential difference and E = U/d to explain why lightning often strikes tall trees and rooftops, and why birds on power lines are safe. Review the key words; summarise the lesson; receive the homework."
    },
    "noiDung": {
     "vi": "Hoạt động Application của giáo án mẫu Lesson 20 (sét đánh cây cao, đỉnh toà nhà); cột thu lôi; chim trên dây điện; an toàn khi giông sét. Ghép thẻ 10 cặp; Em đã học; phiếu ra lớp; Worksheet 20; nhiệm vụ bảng tính/AI.",
     "en": "The Application activity of the sample Lesson 20 plan (lightning and tall trees, rooftops); lightning rods; birds on power lines; lightning safety. A 10-pair matching game; the summary; the exit ticket; Worksheet 20; the spreadsheet/AI task."
    },
    "sanPham": {
     "vi": "Lời giải thích 1 phút; 3 quy tắc an toàn khi có giông. Kết quả ghép thẻ; phiếu ra lớp.",
     "en": "A 1-minute explanation; 3 safety rules for thunderstorms. The matching results; exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình sét, giao suy nghĩ cá nhân rồi trao đổi cặp: vì sao sét hay đánh vào cây cao? GV tổ chức ghép thẻ, chiếu tổng kết, phát phiếu ra lớp, giao nhiệm vụ về nhà.",
      "en": "T shows the lightning figure; Ss think alone, then discuss in pairs: why does lightning often strike tall trees? T runs the matching game, shows the summary, hands out exit tickets and sets the homework.",
      "noi": [
       [
        "Take a moment to think: why does lightning strike tall trees?",
        "Suy nghĩ một chút: vì sao sét hay đánh vào cây cao?"
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh dùng E = U/d lập luận; thảo luận câu hỏi chim trên dây điện. Học sinh ghép thẻ, trả lời phiếu ra lớp.",
      "en": "Ss reason with E = U/d and discuss the bird on the power line. Ss match the cards and answer the exit ticket.",
      "noi": [
       [
        "The cloud and the ground have a huge potential difference.",
        "Giữa mây và mặt đất có hiệu điện thế rất lớn."
       ],
       [
        "Answer the exit ticket on a small piece of paper.",
        "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 cặp trình bày (khuyến khích bằng tiếng Anh). Học sinh nộp phiếu ra lớp.",
      "en": "Two pairs present (in English if possible). Ss hand in their exit tickets.",
      "noi": [
       [
        "Who wants to present?",
        "Em nào muốn trình bày?"
       ],
       [
        "Please hand in your tickets.",
        "Các em nộp phiếu nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: khoảng cách nhỏ hơn → điện trường mạnh hơn → không khí dễ bị đánh thủng; không trú mưa dưới cây cao; cột thu lôi dẫn sét xuống đất. GV nhận xét tiết học, dặn chuẩn bị Bài 21. Tụ điện.",
      "en": "T concludes: a smaller distance → a stronger field → the air breaks down more easily; never shelter under a tall tree; a lightning rod leads the lightning to the ground. T comments on the lesson and asks Ss to prepare Lesson 21. Capacitors.",
      "noi": [
       [
        "Never shelter under a tall tree in a storm.",
        "Không bao giờ trú dưới cây cao khi có giông."
       ],
       [
        "Next time: capacitors. Goodbye, class!",
        "Buổi sau: tụ điện. Chào cả lớp!"
       ]
      ]
     }
    }
   }
  ]
 },
 "slides": [
  {
   "bia": true,
   "phut": 1,
   "hd": {
    "vi": "Chương III. Điện trường",
    "en": "Chapter III. Electric field"
   },
   "tieu": {
    "vi": "Bài 20. Điện thế",
    "en": "Lesson 20. Electric potential"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 11",
      "en": "Physics 11"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 24–25 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 24–25 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 20: Electric potential.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 20: Điện thế."
    ],
    [
     "In Lesson 19 we met electric potential energy. Today we find a quantity that describes the field itself.",
     "Ở Bài 19 ta đã biết thế năng điện. Hôm nay ta tìm một đại lượng đặc trưng cho chính điện trường."
    ],
    [
     "You will also understand what “high voltage” on a power line means.",
     "Các em cũng sẽ hiểu “cao thế” trên đường dây điện nghĩa là gì."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 20, please.",
     "Các em mở sách Bài 20."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "electric potential",
     "/ɪˈlektrɪk pəˈtenʃl/",
     "điện thế"
    ],
    [
     "potential energy",
     "/pəˈtenʃl ˈenədʒi/",
     "thế năng"
    ],
    [
     "voltage",
     "/ˈvəʊltɪdʒ/",
     "điện áp, hiệu điện thế"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đặt vấn đề từ thực tế; hỏi – đáp — Bài 2 tiết (Phụ lục III: tuần 24–25, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác). Tiết 1: từ vựng, khởi động, I. Điện thế, hiệu điện thế, ví dụ, mô phỏng PhET Charges and Fields (slide 1–12). Tiết 2: luyện tập nhanh, II. Liên hệ giữa điện thế và cường độ điện trường, bài tập ví dụ, năng lực số/AI, trò chơi, vận dụng, củng cố (slide 9–24). Giáo án mẫu của tài liệu tập huấn dạy bài này trong 1 tiết (Warm-up 5', điện thế 15', liên hệ E – V 15', vận dụng 10') – lớp chuyên sâu có thể rút gọn theo giáo án đó."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Sau bài học này, em sẽ…",
    "en": "After this lesson, you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Kiến thức:** Định nghĩa được điện thế tại một điểm và hiệu điện thế giữa hai điểm; nêu được đơn vị vôn (V).",
       "en": "**Knowledge:** Define the electric potential at a point and the potential difference between two points; state the unit volt (V)."
      },
      {
       "vi": "**Kiến thức:** Nêu được mối liên hệ giữa điện thế và thế năng điện, giữa hiệu điện thế và cường độ điện trường đều.",
       "en": "**Knowledge:** State how potential is related to potential energy, and how potential difference is related to the strength of a uniform field."
      },
      {
       "vi": "**Năng lực:** Vận dụng được V = A/q, V_M = W_M/q, U_MN = V_M − V_N, A_NM = U_MN·q, E = U_MN/d_MN để giải bài tập và giải thích hiện tượng thực tế.",
       "en": "**Skills:** Use V = A/q, V_M = W_M/q, U_MN = V_M − V_N, A_NM = U_MN q and E = U_MN/d_MN to solve problems and explain real situations."
      },
      {
       "vi": "**Phẩm chất:** Có ý thức an toàn điện, an toàn khi giông sét; trung thực khi báo cáo số liệu.",
       "en": "**Attitudes:** Be aware of electrical and lightning safety; be honest when reporting data."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Điện thế · II. Mối liên hệ giữa điện thế và cường độ điện trường",
      "en": "Outline: I. Electric potential · II. The link between electric potential and electric field strength"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can calculate the potential difference between two points.",
     "Cuối bài, các em tính được hiệu điện thế giữa hai điểm."
    ],
    [
     "You will also explain why lightning often strikes tall trees.",
     "Các em cũng sẽ giải thích được vì sao sét hay đánh vào cây cao."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between “potential” and “potential difference”?",
     "“Điện thế” và “hiệu điện thế” khác nhau thế nào?",
     "Potential is at one point; potential difference is between two points (điện thế tại một điểm; hiệu điện thế giữa hai điểm)."
    ]
   ],
   "lenh": [
    [
     "Read after me, please.",
     "Các em đọc theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "define",
     "/dɪˈfaɪn/",
     "định nghĩa"
    ],
    [
     "potential difference",
     "/pəˈtenʃl ˈdɪfrəns/",
     "hiệu điện thế"
    ],
    [
     "volt",
     "/vəʊlt/",
     "vôn"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của chương trình (Phụ lục I): “Định nghĩa được điện thế tại một điểm; nêu được mối liên hệ giữa điện thế và cường độ điện trường” và mục tiêu bài trên trang tóm tắt (định nghĩa điện thế, hiệu điện thế; vận dụng U_MN, U = Ed; đơn vị vôn) và mục “Em có thể” SGK tr.82. Hai mục lớn I, II theo SGK (tên mục I trong SGK: “Điện thế tại một điểm trong điện trường”), trùng dàn ý PowerPoint của thầy."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số & AI trong bài",
    "en": "Digital skills & AI in this lesson"
   },
   "tieu": {
    "vi": "Năng lực số và trí tuệ nhân tạo (AI)",
    "en": "Digital competence and artificial intelligence (AI)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mã",
        "en": "Code"
       },
       {
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Dùng kĩ thuật tìm kiếm để tự khai thác học liệu số, bài giảng điện tử, mô phỏng giúp hiểu khái niệm điện thế, hiệu điện thế.",
         "en": "Use search techniques to find digital resources, e-lessons and simulations that help you understand potential and potential difference."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Chọn công cụ số phù hợp (máy tính cầm tay, bảng tính, mô phỏng) để tính liên hệ giữa cường độ điện trường E và hiệu điện thế U.",
         "en": "Choose suitable digital tools (calculator, spreadsheet, simulation) to calculate the link between field strength E and potential difference U."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức, sắp xếp dữ liệu điện thế tại các điểm khác nhau thành bảng có cấu trúc để phân tích quan hệ giữa lực và năng lượng.",
         "en": "Organise data on the potential at different points in a structured table to analyse the link between force and energy."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày quy trình xử lí dữ liệu của AI: thu thập điện tích, vị trí → tính qua mô hình toán học → xuất kết quả điện thế; dùng công cụ tìm kiếm thông minh.",
         "en": "Explain how an AI processes data: collect charges and positions → calculate with a mathematical model → output the potential; use smart search tools."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống mô phỏng điện thế: dữ liệu đầu vào, thuật toán tính năng lượng, kết quả hiển thị đồ hoạ.",
         "en": "Describe a potential simulator: input data, an algorithm that calculates energy, and graphical output."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: hiểu cách hệ thống AI xử lí dữ liệu để mô phỏng và tính các đại lượng năng lượng “vô hình” trong điện trường – và biết kiểm tra lại kết quả bằng công thức vật lí.",
      "en": "AI goal: understand how AI systems process data to simulate and calculate the “invisible” energy quantities in an electric field – and check the results with physics formulae."
     }
    }
   ],
   "giang": [
    [
     "Potential is invisible, so simulations help us “see” it.",
     "Điện thế không nhìn thấy được, nên mô phỏng giúp ta “thấy” nó."
    ],
    [
     "A simulator takes inputs, uses a formula, and shows the output as numbers or colours.",
     "Mô phỏng nhận đầu vào, dùng công thức, rồi hiện đầu ra bằng số hoặc màu."
    ],
    [
     "But we always check the computer with physics.",
     "Nhưng ta luôn kiểm tra máy tính bằng vật lí."
    ]
   ],
   "hoiGV": [
    [
     "What are the inputs and the output of a potential simulator?",
     "Đầu vào và đầu ra của một mô phỏng điện thế là gì?",
     "Inputs: charges and positions; output: the potential V (đầu vào: điện tích, vị trí; đầu ra: điện thế V)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ]
   ],
   "meo": "Bảng ghi đúng mã năng lực số và khung 3439 (NLc, NLd) của Phụ lục III, Bài 20. Hoạt động cụ thể: slide 12 và 15 (mô phỏng PhET – 1.1, NLc), slide 17 (hệ thống tính điện thế, bảng dữ liệu V theo x, kiểm tra dự đoán của AI – 1.3, 5.2, NLc, NLd), slide 23 (bảng tính về nhà)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ vựng của bài – đọc thầm cột “Dùng trong câu”",
    "en": "Key words of the lesson – read the “Word in context” column"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word(s)"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       },
       {
        "vi": "Dùng trong câu",
        "en": "Word in context"
       }
      ],
      "hang": [
       [
        "electric potential",
        "điện thế",
        "The electric potential is higher near the positive terminal of the battery."
       ],
       [
        "potential difference",
        "hiệu điện thế",
        "The potential difference across the resistor is 15 V."
       ],
       [
        "electric potential energy",
        "thế năng điện",
        "The electric potential energy of a positive charge increases as it moves towards the positive plate."
       ],
       [
        "reference potential",
        "mốc điện thế",
        "The negative plate is often chosen as the reference potential in a uniform electric field."
       ],
       [
        "volt (V) *",
        "vôn",
        "One volt is one joule per coulomb."
       ],
       [
        "voltmeter *",
        "vôn kế",
        "We measure the potential difference between two points with a voltmeter."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Điện thế tại một điểm là thế năng điện của một đơn vị điện tích dương đặt tại điểm đó.”",
       "en": "Useful language: “The electric potential at a point is the electric potential energy per unit positive charge at that point.”"
      },
      {
       "vi": "Mẫu câu: “Dọc theo chiều đường sức, điện thế giảm.”",
       "en": "Useful language: “Along the field lines, the potential decreases.”"
      },
      {
       "vi": "(*) Hai từ cuối do bài giảng thêm; bốn từ đầu đúng bảng từ vựng Lesson 20 của Bộ GD&ĐT.",
       "en": "(*) The last two words are added by this lesson; the first four come from the Ministry's Lesson 20 vocabulary list."
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: potential, potential difference, reference potential.",
     "Nghe và nhắc lại: potential, potential difference, reference potential."
    ],
    [
     "Notice the stress: po-TEN-tial.",
     "Chú ý trọng âm: po-TEN-tial."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “mốc điện thế”?",
     "Từ nào có nghĩa là “mốc điện thế”?",
     "Reference potential."
    ],
    [
     "Which plate is chosen as the reference potential in the example?",
     "Trong câu ví dụ, bản nào được chọn làm mốc điện thế?",
     "The negative plate (bản âm)."
    ]
   ],
   "lenh": [
    [
     "Read the third column silently.",
     "Đọc thầm cột thứ ba."
    ],
    [
     "Listen and repeat after me.",
     "Nghe và nhắc lại theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "potential",
     "/pəˈtenʃl/",
     "thế, tiềm năng"
    ],
    [
     "reference",
     "/ˈrefrəns/",
     "mốc, quy chiếu"
    ],
    [
     "terminal",
     "/ˈtɜːmɪnl/",
     "cực (của pin)"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 20 – Electric potential): 4 từ đầu lấy đúng bảng của Bộ; volt, voltmeter do bài giảng thêm (có dấu *). Phát phiếu từ vựng đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu từ khó (potential /pəˈtenʃl/ – trọng âm âm tiết 2); không bắt học thuộc. Cuối bài kiểm tra bằng trò ghép thẻ (slide 21). Lưu ý học sinh: trong tiếng Anh đời sống “voltage” thường dùng thay cho potential difference."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Từ “thế” trong “cao thế” nghĩa là gì?",
    "en": "Period 1 · Activity 1. Warm-up: what does 'potential' mean in 'high-voltage line'?"
   },
   "tieu": {
    "vi": "Đường dây điện cao thế – từ “thế” được hiểu như thế nào?",
    "en": "High-voltage power lines – what does the word “potential” mean?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Khởi động (SGK tr.79):** Trong thực tế, chúng ta gặp những đường dây dẫn điện cao thế, trung thế, hạ thế. Từ **“thế”** ở đây được hiểu như thế nào? Có liên quan tới thế năng điện đã học ở Bài 19 hay không?",
      "en": "**Warm-up (p.79):** In real life we see high-voltage, medium-voltage and low-voltage power lines. What does the word **“potential”** (voltage) mean here? Is it related to the electric potential energy of Lesson 19?"
     }
    },
    {
     "p": {
      "vi": "**Nhớ lại (Bài 19):** Thế năng điện của điện tích q tại M: trong điện trường đều W_M = qEd (d tính từ M đến bản âm); trong điện trường bất kì, W_M bằng công A cần thực hiện để đưa q từ vô cực về M (công thức 19.3, 19.4). W_M tỉ lệ với q.",
      "en": "**Recall (Lesson 19):** the potential energy of a charge q at M: in a uniform field W_M = qEd (d measured from M to the negative plate); in any field, W_M equals the work A needed to bring q from infinity to M (formulae 19.3, 19.4). W_M is proportional to q."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đặt lần lượt q và 2q tại cùng một điểm M. Tỉ số W_M/q",
       "en": "Place q and then 2q at the same point M. The ratio W_M/q"
      },
      "chon": [
       {
        "vi": "tăng gấp đôi.",
        "en": "doubles."
       },
       {
        "vi": "giảm một nửa.",
        "en": "halves."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       },
       {
        "vi": "bằng 0.",
        "en": "is zero."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "W_M tỉ lệ với q nên W_M/q không đổi – nó chỉ phụ thuộc điện trường tại M. Đại lượng này chính là điện thế tại M.",
       "en": "W_M is proportional to q, so W_M/q stays the same – it depends only on the field at M. This quantity is the electric potential at M."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at these high-voltage power lines. What does “high voltage” mean?",
     "Nhìn đường dây cao thế này. “Cao thế” nghĩa là gì?"
    ],
    [
     "Who can remind the class about electric potential energy?",
     "Em nào nhắc lại cho cả lớp khái niệm thế năng điện?"
    ],
    [
     "Potential energy depends on the charge. Today we divide it by the charge.",
     "Thế năng phụ thuộc điện tích. Hôm nay ta chia nó cho điện tích."
    ]
   ],
   "hoiGV": [
    [
     "Could someone write the expression for electric potential energy in a uniform field?",
     "Một bạn lên bảng viết biểu thức thế năng điện trong điện trường đều?",
     "W = qEd (d: distance to the negative plate – khoảng cách tới bản âm)."
    ],
    [
     "What do you think “potential” means in “high potential”?",
     "Theo em “thế” trong “cao thế” nghĩa là gì?",
     "Free answers; lead to: the electric potential is high (tự do; dẫn tới: điện thế cao)."
    ]
   ],
   "lenh": [
    [
     "Think for one minute, then share with your partner.",
     "Suy nghĩ một phút rồi chia sẻ với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "high voltage",
     "/haɪ ˈvəʊltɪdʒ/",
     "cao thế, điện áp cao"
    ],
    [
     "power line",
     "/ˈpaʊə laɪn/",
     "đường dây điện"
    ],
    [
     "infinity",
     "/ɪnˈfɪnəti/",
     "vô cực"
    ]
   ],
   "meo": "Câu hỏi mở đầu chép đúng SGK tr.79 (ảnh “Đường dây điện cao thế”); PowerPoint của thầy (slide 1–2) dùng cùng câu hỏi. Kết hợp hoạt động Warm-up của giáo án mẫu Lesson 20 trong tài liệu tập huấn (yêu cầu học sinh nhắc lại khái niệm và biểu thức thế năng điện trong điện trường đều và bất kì). Không cần trả lời ngay “thế” là gì – ghi các ý kiến lên góc bảng, quay lại ở slide 8. Đường dây 500 kV Bắc – Nam là ví dụ gần gũi; trong tiếng Anh “high voltage” = hiệu điện thế (điện áp) cao."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Từ “thế” trong “cao thế” nghĩa là gì?",
    "en": "Period 1 · Activity 1. Warm-up: what does 'potential' mean in 'high-voltage line'?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "VOLTAGE",
      "hang": [
       {
        "dap": "VOLTMETER",
        "vt": 0,
        "goiY": {
         "vi": "Dụng cụ đo hiệu điện thế giữa hai điểm (tiếng Anh).",
         "en": "The instrument that measures the potential difference between two points."
        }
       },
       {
        "dap": "COULOMB",
        "vt": 1,
        "goiY": {
         "vi": "Đơn vị điện tích trong hệ SI.",
         "en": "The SI unit of charge."
        }
       },
       {
        "dap": "FIELD",
        "vt": 3,
        "goiY": {
         "vi": "Electric … – điện trường.",
         "en": "Electric … – the space around a charge where it exerts a force."
        }
       },
       {
        "dap": "TERMINAL",
        "vt": 0,
        "goiY": {
         "vi": "Cực dương, cực âm của pin trong tiếng Anh: positive …, negative ….",
         "en": "The positive and negative … of a battery."
        }
       },
       {
        "dap": "PLATE",
        "vt": 2,
        "goiY": {
         "vi": "Hai … kim loại phẳng song song tích điện trái dấu tạo ra điện trường đều.",
         "en": "Two parallel metal … with opposite charges make a uniform field."
        }
       },
       {
        "dap": "LIGHTNING",
        "vt": 2,
        "goiY": {
         "vi": "Tia lửa điện khổng lồ giữa đám mây và mặt đất khi trời giông.",
         "en": "A giant electric spark between a cloud and the ground in a storm."
        }
       },
       {
        "dap": "ELECTRON",
        "vt": 0,
        "goiY": {
         "vi": "Hạt mang điện tích −1,6·10⁻¹⁹ C.",
         "en": "The particle with a charge of −1.6 × 10⁻¹⁹ C."
        }
       }
      ],
      "loiKet": {
       "vi": "VOLTAGE – điện áp (hiệu điện thế): từ tiếng Anh đời thường cho “cao thế, hạ thế”.",
       "en": "VOLTAGE – the everyday English word for potential difference: “high voltage”, “low voltage”."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with seven rows.",
     "Chơi ô chữ bảy hàng nhé."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "VOLTAGE (điện áp, hiệu điện thế)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ]
   ],
   "tu": [
    [
     "crossword",
     "/ˈkrɒswɜːd/",
     "ô chữ"
    ],
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ]
   ],
   "meo": "Phần thêm của bài giảng (không có trong PPT). Từ khoá VOLTAGE nối với câu hỏi “cao thế” ở slide 5. Thiếu giờ: bỏ trò chơi, chỉ hỏi nhanh 2–3 hàng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Điện thế tại một điểm trong điện trường",
    "en": "Period 1 · Activity 2.1. Electric potential at a point"
   },
   "tieu": {
    "vi": "Điện thế tại một điểm trong điện trường",
    "en": "The electric potential at a point in an electric field"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai20/do-cao.svg",
        "w": 800,
        "h": 400,
        "alt": "So sánh: quả bóng trên dốc có thế năng mgh so với mặt đất; điện tích dương giữa hai bản có thế năng qV so với bản âm",
        "chu": {
         "vi": "Độ cao h ↔ điện thế V: thế năng trọng trường mgh, thế năng điện qV.",
         "en": "Height h ↔ potential V: gravitational energy mgh, electric energy qV."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**Điện thế** tại một điểm trong điện trường đặc trưng cho điện trường tại điểm đó **về thế năng**, được xác định bằng công dịch chuyển một đơn vị điện tích dương từ vô cực về điểm đó.",
          "en": "The **electric potential** at a point describes the field at that point **in terms of potential energy**; it equals the work needed to bring a unit positive charge from infinity to that point."
         },
         {
          "vi": "**V = A/q** (20.1), trong đó A là công dịch chuyển điện tích q từ vô cực về điểm M (bằng thế năng W_M cung cấp cho q).",
          "en": "**V = A/q** (20.1), where A is the work done to move the charge q from infinity to point M (equal to the potential energy W_M given to q)."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Hoạt động (SGK tr.79):** 1. Để đặt q vào M cần cung cấp thế năng W_M, tương ứng công A dịch chuyển q từ vô cực về M – vận dụng (19.3), (19.4) để thu được V = A/q. 2a) Dự đoán V đặc trưng cho đại lượng nào của điện trường. 2b) Xác định độ lớn q khi V có giá trị bằng công A.",
      "en": "**Activity (p.79):** 1. To place q at M we must give it potential energy W_M, i.e. do work A moving q from infinity to M – use (19.3) and (19.4) to get V = A/q. 2a) Predict which property of the field V describes. 2b) Find the size of q when V equals the work A."
     }
    }
   ],
   "giang": [
    [
     "A ball high on a hill has a lot of potential energy. Height describes the place, not the ball.",
     "Quả bóng trên cao có nhiều thế năng. Độ cao đặc trưng cho vị trí, không phải cho quả bóng."
    ],
    [
     "In the same way, the electric potential describes a point in the field, not the charge.",
     "Tương tự, điện thế đặc trưng cho một điểm trong điện trường, không phải cho điện tích."
    ],
    [
     "The electric potential at a point is the potential energy per unit positive charge at that point.",
     "Điện thế tại một điểm là thế năng điện của một đơn vị điện tích dương đặt tại điểm đó."
    ]
   ],
   "hoiGV": [
    [
     "Double the charge. What happens to W? What happens to W over q?",
     "Tăng gấp đôi điện tích. W thế nào? W/q thế nào?",
     "W doubles; W/q stays the same (W gấp đôi; W/q không đổi)."
    ],
    [
     "In the gravity picture, which quantity plays the role of the charge q?",
     "Trong hình trọng trường, đại lượng nào đóng vai trò điện tích q?",
     "The mass m (khối lượng m); g·h plays the role of V."
    ],
    [
     "Activity 2b: what is q when V equals the work A?",
     "Hoạt động 2b: q bằng bao nhiêu khi V có giá trị bằng công A?",
     "q = 1 C – V is the work per one coulomb (q = 1 C – V là công cho một culông)."
    ]
   ],
   "lenh": [
    [
     "Compare the two pictures with your partner.",
     "So sánh hai hình với bạn bên cạnh."
    ],
    [
     "Write the definition in your notebook.",
     "Ghi định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "unit positive charge",
     "/ˈjuːnɪt ˈpɒzətɪv tʃɑːdʒ/",
     "đơn vị điện tích dương"
    ],
    [
     "work done",
     "/wɜːk dʌn/",
     "công thực hiện"
    ],
    [
     "describe",
     "/dɪˈskraɪb/",
     "đặc trưng, mô tả"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Phát hiện vấn đề từ bảng số liệu; nghĩ cá nhân – trao đổi cặp – chia sẻ — Theo SGK tr.79 (mục I. Điện thế tại một điểm trong điện trường): hoạt động 1, 2a, 2b; định nghĩa in nghiêng và công thức V = A/q (20.1) chép đúng SGK (PPT của thầy trùng SGK). Đáp án gợi ý: 2a) V đặc trưng cho điện trường tại M về thế năng (khả năng tạo thế năng cho điện tích đặt tại đó); 2b) q = 1 C. A trong (20.1) là công cung cấp để đưa q từ vô cực về M (= W_M). Tài liệu tập huấn (Summary, giáo án mẫu) lại nói “công của lực điện dịch chuyển đơn vị điện tích dương từ điểm đó ra vô cực” – cùng giá trị; khi dạy theo SGK. Hình tương tự độ cao tự vẽ (phần thêm), giúp học sinh hình dung “thế” = “độ cao điện”."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Điện thế tại một điểm trong điện trường",
    "en": "Period 1 · Activity 2.1. Electric potential at a point"
   },
   "tieu": {
    "vi": "Đơn vị vôn. Mốc điện thế",
    "en": "The volt. The reference potential"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đơn vị của điện thế là **vôn (V)**, ngoài ra còn dùng **kilôvôn (kV)**, 1 kV = 1 000 V. Từ (20.1): **1 V = 1 J/C**.",
       "en": "The unit of potential is the **volt (V)**; the **kilovolt (kV)** is also used, 1 kV = 1000 V. From (20.1): **1 V = 1 J/C**."
      },
      {
       "vi": "**Lưu ý (SGK tr.79):** a) Điện thế có **giá trị đại số** (có thể dương, âm hoặc bằng 0).",
       "en": "**Note (p.79):** a) Potential is an **algebraic value** (it can be positive, negative or zero)."
      },
      {
       "vi": "b) Cũng như chọn mốc thế năng, ngoài việc chọn **mốc điện thế** ở vô cực, trong điện trường đều giữa hai bản phẳng người ta thường chọn mốc là **bản nhiễm điện âm**; còn **mặt đất** thường được chọn làm mốc trong thực tiễn cuộc sống và kĩ thuật.",
       "en": "b) Like choosing a zero of potential energy, besides taking the **reference potential** at infinity, in the uniform field between two plates we usually take the **negative plate**; in everyday life and engineering the **Earth** is usually the reference."
      },
      {
       "vi": "**Em có biết (SGK tr.80):** Hiệu điện thế còn gọi là **điện áp**; thiết bị biến đổi điện áp là **biến áp**. Lưới điện Việt Nam: điện áp < 1 kV là **hạ thế**, từ 1 kV đến 66 kV là **trung thế**, > 66 kV là **cao thế** (theo quy định hành lang an toàn lưới điện thì > 1 kV đã gọi là cao thế). → “Thế” trong “cao thế” chính là điện thế (điện áp).",
       "en": "**Did you know (p.80):** potential difference is also called **voltage**; a device that changes voltage is a **transformer**. In Vietnam's grid: below 1 kV is **low voltage**, 1 kV to 66 kV is **medium voltage**, above 66 kV is **high voltage** (under the power-line safety rules, above 1 kV already counts as high voltage). → “Potential” in “high potential” means voltage."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu hỏi SGK tr.80: Thế năng điện của một electron đặt tại điểm M có điện thế bằng 1 000 V là",
       "en": "Question (p.80): the electric potential energy of an electron placed at point M where the potential is 1000 V is"
      },
      "chon": [
       {
        "vi": "1,6·10⁻¹⁶ J",
        "en": "1.6 × 10⁻¹⁶ J"
       },
       {
        "vi": "−1,6·10⁻¹⁶ J",
        "en": "−1.6 × 10⁻¹⁶ J"
       },
       {
        "vi": "−1,6·10⁻²² J",
        "en": "−1.6 × 10⁻²² J"
       },
       {
        "vi": "−6,25·10²¹ J",
        "en": "−6.25 × 10²¹ J"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "W_M = V_M·q (20.4) = 1 000 · (−1,6·10⁻¹⁹) = −1,6·10⁻¹⁶ J. Điện tích âm đặt ở nơi điện thế dương thì thế năng âm.",
       "en": "W_M = V_M q (20.4) = 1000 × (−1.6 × 10⁻¹⁹) = −1.6 × 10⁻¹⁶ J. A negative charge at a positive potential has negative potential energy."
      }
     }
    }
   ],
   "giang": [
    [
     "The unit of electric potential is the volt. One volt is one joule per coulomb.",
     "Đơn vị điện thế là vôn. Một vôn bằng một jun trên culông."
    ],
    [
     "Like height, potential needs a zero level. We call it the reference potential.",
     "Giống độ cao, điện thế cần một mức 0. Ta gọi là mốc điện thế."
    ],
    [
     "Potential is a scalar. It has no direction, but it can be negative.",
     "Điện thế là đại lượng vô hướng. Nó không có hướng nhưng có thể âm."
    ]
   ],
   "hoiGV": [
    [
     "Prove that one volt equals one joule per coulomb.",
     "Chứng minh 1 V = 1 J/C.",
     "V = W/q, so the unit is J/C (V = W/q nên đơn vị là J/C)."
    ],
    [
     "Can the potential at a point be negative?",
     "Điện thế tại một điểm có thể âm không?",
     "Yes, it depends on the reference (có, tuỳ mốc điện thế)."
    ]
   ],
   "lenh": [
    [
     "Write the unit and the reference in your notebook.",
     "Ghi đơn vị và mốc điện thế vào vở."
    ]
   ],
   "tu": [
    [
     "scalar quantity",
     "/ˈskeɪlə ˈkwɒntəti/",
     "đại lượng vô hướng"
    ],
    [
     "reference potential",
     "/ˈrefrəns pəˈtenʃl/",
     "mốc điện thế"
    ],
    [
     "joule per coulomb",
     "/dʒuːl pə ˈkuːlɒm/",
     "jun trên culông"
    ]
   ],
   "meo": "Theo SGK tr.79 (đơn vị vôn, kilôvôn; Lưu ý a, b về giá trị đại số và mốc điện thế), Em có biết tr.80 (điện áp, biến áp; hạ thế, trung thế, cao thế) và câu hỏi SGK tr.80 (thế năng electron tại điểm có V = 1 000 V – đáp số SGK không in, đã tính −1,6·10⁻¹⁶ J; công thức W_M = V_M·q (20.4) giới thiệu kĩ ở slide 10). Phần Em có biết trả lời câu hỏi mở đầu. Kể thêm: đơn vị vôn mang tên Alessandro Volta (người chế tạo pin điện đầu tiên, năm 1800)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Luyện tập về điện thế",
    "en": "Period 1 · Activity 3.1. Practice: electric potential"
   },
   "tieu": {
    "vi": "Ôn nhanh: điện thế và hiệu điện thế",
    "en": "Quick review: potential and potential difference"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Câu 1.** Đơn vị của điện thế là gì?",
       "en": "**Question 1.** What is the unit of electric potential?"
      },
      {
       "vi": "**Câu 2.** V_M = 120 V, V_N = 20 V. Tính U_MN và U_NM.",
       "en": "**Question 2.** V_M = 120 V and V_N = 20 V. Find U_MN and U_NM."
      },
      {
       "vi": "**Câu 3.** Tính công của lực điện khi điện tích q = 3·10⁻⁶ C di chuyển giữa hai điểm có hiệu điện thế 50 V.",
       "en": "**Question 3.** Find the work done by the electric force when a charge q = 3 × 10⁻⁶ C moves between two points with a potential difference of 50 V."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đáp án đúng của câu 2 là",
       "en": "The correct answer to question 2 is"
      },
      "chon": [
       {
        "vi": "U_MN = 140 V; U_NM = −140 V",
        "en": "U_MN = 140 V; U_NM = −140 V"
       },
       {
        "vi": "U_MN = 100 V; U_NM = 100 V",
        "en": "U_MN = 100 V; U_NM = 100 V"
       },
       {
        "vi": "U_MN = 100 V; U_NM = −100 V",
        "en": "U_MN = 100 V; U_NM = −100 V"
       },
       {
        "vi": "U_MN = −100 V; U_NM = 100 V",
        "en": "U_MN = −100 V; U_NM = 100 V"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Câu 1: vôn (V). Câu 2: U_MN = 120 − 20 = 100 V; U_NM = −100 V. Câu 3: A = qU = 3·10⁻⁶ · 50 = 1,5·10⁻⁴ J.",
       "en": "Q1: the volt (V). Q2: U_MN = 120 − 20 = 100 V; U_NM = −100 V. Q3: A = qU = 3 × 10⁻⁶ × 50 = 1.5 × 10⁻⁴ J."
      }
     }
    }
   ],
   "giang": [
    [
     "Welcome back. Let's start with three quick questions.",
     "Chào các em. Ta bắt đầu bằng ba câu hỏi nhanh."
    ],
    [
     "You have three minutes. Work on your own.",
     "Các em có ba phút. Làm cá nhân."
    ]
   ],
   "hoiGV": [
    [
     "Why is U N M negative?",
     "Vì sao U_NM âm?",
     "N has a lower potential than M (N có điện thế thấp hơn M)."
    ]
   ],
   "lenh": [
    [
     "Check your answer with your partner.",
     "Kiểm tra đáp án với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "review",
     "/rɪˈvjuː/",
     "ôn tập"
    ],
    [
     "negative",
     "/ˈneɡətɪv/",
     "âm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân rồi trao đổi cặp — Câu 1, 2, 5 phần “Câu hỏi tự kiểm tra” trên trang tóm tắt bài 20 (đã tính lại: vôn; 100 V và −100 V; 1,5·10⁻⁴ J). Dùng để khởi động tiết 2; tiết 1 dài thì chuyển slide này thành bài củng cố cuối tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Hiệu điện thế và công của lực điện",
    "en": "Period 2 · Activity 2.2. Potential difference and the work done by the electric force"
   },
   "tieu": {
    "vi": "Hiệu điện thế giữa hai điểm",
    "en": "The potential difference between two points"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Hiệu điện thế** U_MN mà ta đo được (bằng **vôn kế**) chính là hiệu giữa điện thế tại M và điện thế tại N: **U_MN = V_M − V_N** (20.2). Hiệu điện thế và điện thế có chung đơn vị là vôn; U_NM = −U_MN.",
       "en": "The **potential difference** U_MN that we measure (with a **voltmeter**) is the potential at M minus the potential at N: **U_MN = V_M − V_N** (20.2). Potential difference and potential share the unit volt; U_NM = −U_MN."
      },
      {
       "vi": "**Hoạt động (SGK tr.80):** vận dụng V = A/q chứng tỏ công thực hiện để dịch chuyển điện tích q từ N đến M bằng **A_NM = (V_M − V_N)q = U_MN·q** (20.3).",
       "en": "**Activity (p.80):** use V = A/q to show that the work done to move a charge q from N to M is **A_NM = (V_M − V_N)q = U_MN q** (20.3)."
      },
      {
       "vi": "Điện thế gắn với điện trường, thế năng điện gắn với điện tích đặt trong điện trường; công A trong (20.1) chính là thế năng W_M: **W_M = V_M·q** (20.4).",
       "en": "Potential belongs to the field; potential energy belongs to a charge placed in the field; the work A in (20.1) is the potential energy W_M: **W_M = V_M q** (20.4)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.80, Hình 20.1):** Tế bào quang điện chân không có catôt K (cực âm) phát xạ electron khi được chiếu sáng và anôt A (cực dương). Đặt U_AK = 45 V vào hai cực. Tính công của điện trường khi dịch chuyển electron từ catôt tới anôt.",
      "en": "**Question (p.80, Figure 20.1):** a vacuum photocell has a cathode K (negative) that emits electrons when light falls on it and an anode A (positive). U_AK = 45 V is applied. Find the work done by the field when an electron moves from the cathode to the anode."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Công của điện trường khi electron đi từ K tới A (U_AK = 45 V) là",
       "en": "The work done by the field as an electron moves from K to A (U_AK = 45 V) is"
      },
      "chon": [
       {
        "vi": "−7,2·10⁻¹⁸ J",
        "en": "−7.2 × 10⁻¹⁸ J"
       },
       {
        "vi": "7,2·10⁻¹⁸ J",
        "en": "7.2 × 10⁻¹⁸ J"
       },
       {
        "vi": "7,2·10⁻²⁰ J",
        "en": "7.2 × 10⁻²⁰ J"
       },
       {
        "vi": "2,8·10²⁰ J",
        "en": "2.8 × 10²⁰ J"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Công của lực điện khi q đi từ K đến A: A = q(V_K − V_A) = q·U_KA = (−1,6·10⁻¹⁹)·(−45) = 7,2·10⁻¹⁸ J > 0 (electron tự đi về nơi điện thế cao hơn, lực điện sinh công dương).",
       "en": "Work of the electric force as q moves from K to A: A = q(V_K − V_A) = qU_KA = (−1.6 × 10⁻¹⁹) × (−45) = 7.2 × 10⁻¹⁸ J > 0 (the electron moves by itself to a higher potential, so the field does positive work)."
      }
     }
    }
   ],
   "giang": [
    [
     "The potential difference between M and N is V M minus V N.",
     "Hiệu điện thế giữa M và N bằng V_M trừ V_N."
    ],
    [
     "The work done to move q from N to M is U M N times q.",
     "Công dịch chuyển q từ N đến M bằng U_MN nhân q."
    ],
    [
     "We measure it with a voltmeter. Look: this battery gives one point five volts.",
     "Ta đo bằng vôn kế. Nhìn này: pin này cho 1,5 vôn."
    ]
   ],
   "hoiGV": [
    [
     "Use V equals A over q to prove formula 20.3.",
     "Dùng V = A/q chứng minh công thức (20.3).",
     "A_NM = A_∞M − A_∞N = V_M q − V_N q = (V_M − V_N)q (đưa q từ ∞ về M bằng đi ∞ → N rồi N → M)."
    ],
    [
     "What does a voltmeter measure: potential or potential difference?",
     "Vôn kế đo điện thế hay hiệu điện thế?",
     "Potential difference between its two probes (hiệu điện thế giữa hai que đo)."
    ],
    [
     "If U M N is positive, which point has the higher potential?",
     "Nếu U_MN dương thì điểm nào có điện thế cao hơn?",
     "M (điểm M)."
    ]
   ],
   "lenh": [
    [
     "Watch the voltmeter reading.",
     "Quan sát số chỉ của vôn kế."
    ],
    [
     "Copy the formula into your notebook.",
     "Chép công thức vào vở."
    ]
   ],
   "tu": [
    [
     "potential difference",
     "/pəˈtenʃl ˈdɪfrəns/",
     "hiệu điện thế"
    ],
    [
     "voltmeter",
     "/ˈvəʊltmiːtə(r)/",
     "vôn kế"
    ],
    [
     "probe",
     "/prəʊb/",
     "que đo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Suy luận từ kiến thức đã học; hợp tác nhóm — Theo SGK tr.79–80: (20.2) cuối mục I; hoạt động chứng minh (20.3), câu hỏi tế bào quang điện Hình 20.1 và (20.4) ở đầu mục II (bài giảng gom lại một slide; Hình 20.1 không vẽ lại – chiếu SGK). Đáp số câu tế bào quang điện SGK không in, đã tính 7,2·10⁻¹⁸ J. Lưu ý: A_NM trong (20.3) là công dịch chuyển q từ N đến M (công cung cấp); công của LỰC ĐIỆN khi q đi từ M đến N cũng bằng U_MN·q – dùng trong các ví dụ và trò chơi. Câu ví dụ của bảng từ Bộ: “The potential difference across the resistor is 15 V”. Biểu diễn: dùng đồng hồ vạn năng đo pin 1,5 V hoặc 9 V; đảo hai que đo thấy số chỉ đổi dấu → minh hoạ U_NM = −U_MN. Nhấn mạnh: hiệu điện thế không phụ thuộc cách chọn mốc."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Hiệu điện thế và công của lực điện",
    "en": "Period 2 · Activity 2.2. Potential difference and the work done by the electric force"
   },
   "tieu": {
    "vi": "Ví dụ: tính hiệu điện thế và động năng",
    "en": "Examples: potential difference and kinetic energy"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 1.** Lực điện thực hiện công 6·10⁻⁴ J khi điện tích q = 2·10⁻⁶ C di chuyển từ M đến N. Tính U_MN.",
         "en": "**Example 1.** The electric force does 6 × 10⁻⁴ J of work when a charge q = 2 × 10⁻⁶ C moves from M to N. Find U_MN."
        }
       },
       {
        "p": {
         "vi": "**Giải:** A_MN = U_MN·q ⇒ U_MN = A_MN/q = 6·10⁻⁴/(2·10⁻⁶) = **300 V**.",
         "en": "**Solution:** A_MN = U_MN q ⇒ U_MN = A_MN/q = 6 × 10⁻⁴/(2 × 10⁻⁶) = **300 V**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Một electron được tăng tốc từ trạng thái nghỉ qua hiệu điện thế 100 V. Tính động năng electron thu được.",
         "en": "**Example 2.** An electron starts from rest and is accelerated through a potential difference of 100 V. Find the kinetic energy it gains."
        }
       },
       {
        "p": {
         "vi": "**Giải:** A = |q|U = 1,6·10⁻¹⁹ · 100 = 1,6·10⁻¹⁷ J. Theo định lí động năng: **Wđ = 1,6·10⁻¹⁷ J**.",
         "en": "**Solution:** A = |q|U = 1.6 × 10⁻¹⁹ × 100 = 1.6 × 10⁻¹⁷ J. By the work–energy theorem: **K = 1.6 × 10⁻¹⁷ J**."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Mở rộng:** Tốc độ electron v = √(2Wđ/m) = √(2·1,6·10⁻¹⁷/9,1·10⁻³¹) ≈ 5,9·10⁶ m/s. Người ta còn dùng đơn vị năng lượng **electron-vôn**: 1 eV = 1,6·10⁻¹⁹ J (năng lượng electron thu được khi đi qua hiệu điện thế 1 V) → Wđ = 100 eV.",
      "en": "**Extension:** the electron's speed v = √(2K/m) = √(2 × 1.6 × 10⁻¹⁷/9.1 × 10⁻³¹) ≈ 5.9 × 10⁶ m/s. Physicists also use the **electronvolt**: 1 eV = 1.6 × 10⁻¹⁹ J (the energy an electron gains through 1 V) → K = 100 eV."
     }
    }
   ],
   "giang": [
    [
     "Example one: divide the work by the charge.",
     "Ví dụ một: lấy công chia cho điện tích."
    ],
    [
     "Example two: the field does work on the electron, and the work becomes kinetic energy.",
     "Ví dụ hai: điện trường sinh công lên electron, công biến thành động năng."
    ],
    [
     "The electron moves towards the higher potential, so the field does positive work.",
     "Electron đi về phía điện thế cao hơn nên lực điện sinh công dương."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use the modulus of q in Example 2?",
     "Vì sao ở ví dụ 2 dùng |q|?",
     "The electron moves to a higher potential: A = qU_MN with q < 0 and U_MN < 0, so A > 0 (electron đi về nơi điện thế cao, q < 0 và U_MN < 0 nên A > 0)."
    ],
    [
     "What is the kinetic energy in electronvolts?",
     "Động năng tính ra electron-vôn bằng bao nhiêu?",
     "100 eV."
    ]
   ],
   "lenh": [
    [
     "Solve Example 1 on your mini-board.",
     "Giải ví dụ 1 trên bảng con."
    ],
    [
     "Hold up your boards.",
     "Giơ bảng lên."
    ]
   ],
   "tu": [
    [
     "accelerate",
     "/əkˈseləreɪt/",
     "tăng tốc"
    ],
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ],
    [
     "electronvolt",
     "/ɪˈlektrɒn vəʊlt/",
     "electron-vôn"
    ]
   ],
   "meo": "Hai ví dụ lấy từ trang tóm tắt (mục III), đã tính lại: 300 V; 1,6·10⁻¹⁷ J. Phần tốc độ và electron-vôn là MỞ RỘNG (5,9·10⁶ m/s, m = 9,1·10⁻³¹ kg) – chỉ dùng cho lớp khá; electron-vôn sẽ gặp lại ở Vật lí 12 (Vật lí hạt nhân)."
  },
  {
   "them": true,
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Hiệu điện thế và công của lực điện",
    "en": "Period 2 · Activity 2.2. Potential difference and the work done by the electric force"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: đo điện thế quanh điện tích",
    "en": "Virtual lab: measuring the potential around charges"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Điện tích và điện trường (PhET Charges and Fields)",
       "en": "Charges and Fields (PhET)"
      },
      "url": "https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_all.html?locale=en",
      "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
      "kiem": "14/12/2026: mở bằng trình duyệt, trang tải được, tiêu đề “Charges and Fields 1.0.69”",
      "ds": [
       {
        "vi": "Kéo một điện tích +1 nC vào giữa màn hình. Bật “Voltage” để thấy màu điện thế (đỏ: cao, xanh: thấp).",
        "en": "Drag a +1 nC charge to the middle of the screen. Turn on “Voltage” to see the potential as colours (red: high, blue: low)."
       },
       {
        "vi": "Kéo dụng cụ đo điện thế (voltmeter) tới các điểm cách điện tích 1 m, 2 m, 3 m; ghi điện thế vào bảng. Điện thế thay đổi thế nào khi ra xa?",
        "en": "Drag the voltage sensor to points 1 m, 2 m and 3 m from the charge; record the potential in a table. How does it change further away?"
       },
       {
        "vi": "Bấm nút bút chì để vẽ đường đẳng thế (các điểm cùng điện thế). Di chuyển dọc một đường đẳng thế: số chỉ có đổi không?",
        "en": "Press the pencil button to draw an equipotential line (points with the same potential). Move along it: does the reading change?"
       },
       {
        "vi": "Thay bằng điện tích −1 nC: điện thế mang dấu gì? Mốc điện thế của mô phỏng đặt ở đâu?",
        "en": "Use a −1 nC charge instead: what is the sign of the potential? Where is the reference potential in the simulation?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Quanh một điện tích dương, khi đi ra xa điện tích thì điện thế",
       "en": "Around a positive charge, as you move away from the charge, the potential"
      },
      "chon": [
       {
        "vi": "tăng.",
        "en": "increases."
       },
       {
        "vi": "giảm (về 0 ở rất xa).",
        "en": "decreases (towards zero far away)."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       },
       {
        "vi": "đổi dấu.",
        "en": "changes sign."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Điện thế giảm dần khi ra xa điện tích dương (cùng chiều đường sức) và tiến về 0 ở rất xa (mốc ở vô cực).",
       "en": "The potential decreases away from a positive charge (along the field lines) and tends to zero far away (reference at infinity)."
      }
     }
    }
   ],
   "giang": [
    [
     "Potential is invisible, but the simulation shows it with colours and numbers.",
     "Điện thế không nhìn thấy được, nhưng mô phỏng hiện nó bằng màu và số."
    ],
    [
     "Move the sensor away from the positive charge. The reading gets smaller.",
     "Đưa đầu đo ra xa điện tích dương. Số chỉ nhỏ dần."
    ],
    [
     "Along an equipotential line, the potential is the same everywhere.",
     "Dọc theo một đường đẳng thế, điện thế ở mọi điểm như nhau."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the reading far from all charges?",
     "Ở rất xa mọi điện tích, số chỉ thế nào?",
     "It goes to zero – the reference is at infinity (về 0 – mốc ở vô cực)."
    ],
    [
     "Does a charge need work to move along an equipotential line?",
     "Di chuyển điện tích dọc đường đẳng thế có tốn công không?",
     "No, U = 0 so A = 0 (không, U = 0 nên A = 0)."
    ]
   ],
   "lenh": [
    [
     "Record the readings in a table: distance and potential.",
     "Ghi số đo vào bảng: khoảng cách và điện thế."
    ],
    [
     "Search for one more potential simulation and share the link with your group.",
     "Tìm thêm một mô phỏng điện thế và chia sẻ đường dẫn với nhóm."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "đầu đo, cảm biến"
    ],
    [
     "equipotential line",
     "/ˌiːkwipəˈtenʃl laɪn/",
     "đường đẳng thế"
    ],
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số chỉ"
    ]
   ],
   "meo": "Slide thêm (14/12/2026): mô phỏng PhET Charges and Fields – gắn năng lực số 1.1.NC1b (khai thác học liệu số) và 1.3.NC1b (ghi số đo vào bảng có cấu trúc), NLc (mô phỏng xuất điện thế từ dữ liệu điện tích, vị trí). Cần mạng: “▶ Mở ngay trên slide” hoặc “↗ Mở tab mới”; có bản tiếng Việt: đổi locale=en thành locale=vi. Điện thế quanh điện tích điểm (V = kQ/r) không bắt buộc trong bài – chỉ cần học sinh thấy V giảm khi ra xa điện tích dương. Thiếu giờ: GV biểu diễn bước 1–2 (3 phút)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa cường độ điện trường và điện thế",
    "en": "Period 2 · Activity 2.3. Field strength and potential"
   },
   "tieu": {
    "vi": "Mối liên hệ giữa cường độ điện trường và hiệu điện thế",
    "en": "The link between field strength and potential difference"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai20/hai-ban.svg",
        "w": 800,
        "h": 420,
        "alt": "Hai bản phẳng song song: bản dương ở trên, bản âm ở dưới, đường sức hướng xuống; điểm M, N và hình chiếu M’, N’ trên một đường sức, d = M’N’; thang điện thế giảm dần từ bản dương xuống bản âm",
        "chu": {
         "vi": "Hình trong PPT của thầy: d = M’N’ đo dọc theo đường sức; điện thế giảm theo chiều đường sức.",
         "en": "Figure from the teacher's slides: d = M’N’ is measured along a field line; the potential decreases along the field."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Trong điện trường đều, điện tích thử dương chuyển động dọc theo một đường sức từ M đến N (Hình 20.2 SGK): chiều của E⃗ hướng theo **chiều giảm của điện thế**.",
          "en": "In a uniform field a positive test charge moves along a field line from M to N (Figure 20.2): E⃗ points in the direction of **decreasing potential**."
         },
         {
          "vi": "Áp dụng (18.1): **E_M = E_N = E = U_MN/d_MN = (V_M − V_N)/MN‾** (20.5) (MN‾: độ dài đại số, chiều dương là chiều đường sức). Suy ra **U = E·d**; đơn vị E: **V/m**.",
          "en": "Using (18.1): **E_M = E_N = E = U_MN/d_MN = (V_M − V_N)/MN‾** (20.5) (MN‾: algebraic length, positive along the field). So **U = E·d**; unit of E: **V/m**."
         },
         {
          "vi": "Trong điện trường đều, độ lớn cường độ điện trường bằng **độ giảm của điện thế dọc theo một đơn vị độ dài đường sức**.",
          "en": "In a uniform field, the field strength equals **the drop in potential per unit length along a field line**."
         },
         {
          "vi": "Với điện trường bất kì, (20.5) vẫn dùng được khi M, N ở rất gần nhau: cường độ điện trường tại M có độ lớn bằng thương của hiệu điện thế giữa hai điểm M, N trên một đoạn nhỏ đường sức chia cho độ dài đại số của đoạn đường sức đó.",
          "en": "For any field, (20.5) still applies when M and N are very close: the field strength at M equals the potential difference between M and N on a short piece of field line divided by the algebraic length of that piece."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The field points in the direction in which the potential decreases.",
     "Điện trường hướng theo chiều điện thế giảm."
    ],
    [
     "E equals U M N over d M N. So U equals E times d.",
     "E bằng U_MN chia d_MN. Vậy U bằng E nhân d."
    ],
    [
     "Remember: d is measured along a field line, not along the path.",
     "Nhớ: d đo dọc theo đường sức, không phải dọc theo đường đi."
    ]
   ],
   "hoiGV": [
    [
     "Is d the length of MN or the length of M'N'?",
     "d là độ dài MN hay M’N’?",
     "M'N' – the projection on a field line (M’N’ – hình chiếu lên đường sức)."
    ],
    [
     "Show that one volt per metre equals one newton per coulomb.",
     "Chứng tỏ 1 V/m = 1 N/C.",
     "V/m = J/(C·m) = N·m/(C·m) = N/C."
    ]
   ],
   "lenh": [
    [
     "Recall formula 18.1 from Lesson 18.",
     "Nhớ lại công thức (18.1) ở Bài 18."
    ],
    [
     "Read it with me: U equals E times d.",
     "Đọc cùng thầy/cô: U bằng E nhân d."
    ]
   ],
   "tu": [
    [
     "uniform electric field",
     "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
     "điện trường đều"
    ],
    [
     "field line",
     "/fiːld laɪn/",
     "đường sức điện"
    ],
    [
     "projection",
     "/prəˈdʒekʃn/",
     "hình chiếu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV hướng dẫn – cùng làm – tự làm — Theo SGK tr.81: chiều E⃗ là chiều giảm điện thế, công thức (20.5) dựa vào (18.1) Bài 18, kết luận “độ giảm điện thế dọc một đơn vị độ dài đường sức”, phát biểu cho điện trường bất kì (in nghiêng – chép đúng SGK); Hình 20.2 (điện tích thử chuyển động dọc một đường sức) không vẽ lại, dùng hình hai bản M, N, M’, N’ của PowerPoint của thầy (mục II, vẽ lại). Có thể giải thích thêm bằng công: A = qEd ⇒ U = A/q = Ed. Hoạt động 3 của giáo án mẫu Lesson 20 cùng nội dung. Trường hợp M, N nằm trên cùng một đường thẳng vuông góc với đường sức: d = 0 nên U = 0."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa cường độ điện trường và điện thế",
    "en": "Period 2 · Activity 2.3. Field strength and potential"
   },
   "tieu": {
    "vi": "Bài tập ví dụ (SGK tr.81): điện thế tại một điểm giữa hai bản phẳng",
    "en": "Worked example (p.81): the potential at a point between two plates"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai20/hinh-20-3.svg",
        "w": 800,
        "h": 380,
        "alt": "Hai bản phẳng song song nối nguồn 36 V, bản dương ở trên, bản âm ở dưới; điểm M cách bản âm khoảng h, N là giao của đường sức qua M với bản âm; khoảng cách hai bản d",
        "chu": {
         "vi": "Hình 20.3 (vẽ lại): mốc điện thế là bản nhiễm điện âm.",
         "en": "Figure 20.3 (redrawn): the negative plate is the reference potential."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Hai bản phẳng kim loại song song cách nhau d, nối với nguồn điện một chiều có hiệu điện thế 36 V; chọn bản nhiễm điện âm làm mốc. a) Xác định mối liên hệ giữa điện thế và cường độ điện trường tại một điểm trong điện trường đều giữa hai bản. b) Tính điện thế tại M nằm chính giữa khe hở của hai bản.",
         "en": "Two parallel metal plates d apart are connected to a 36 V DC supply; the negative plate is the reference. a) Find the relation between the potential and the field strength at a point in the uniform field between the plates. b) Find the potential at M, exactly halfway between the plates."
        }
       },
       {
        "ds": [
         {
          "vi": "a) N trên bản âm: V_N = 0; MN‾ = h > 0 (thuận chiều đường sức). Theo (20.5): E_M = (V_M − V_N)/MN‾ ⇒ **V_M = E_M·h**.",
          "en": "a) N is on the negative plate: V_N = 0; MN‾ = h > 0 (along the field). By (20.5): E_M = (V_M − V_N)/MN‾ ⇒ **V_M = E_M h**."
         },
         {
          "vi": "b) h = d/2: V_M = E·h = (U/d)·(d/2) = 36/2 = **18 V**.",
          "en": "b) h = d/2: V_M = E h = (U/d)(d/2) = 36/2 = **18 V**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu hỏi SGK tr.82: Điện trường của Trái Đất là 114 V/m. Chọn mặt đất làm mốc, điện thế tại một điểm cách mặt đất 5 m là",
       "en": "Question (p.82): the Earth's electric field is 114 V/m. With the ground as the reference, the potential at a point 5 m above the ground is"
      },
      "chon": [
       {
        "vi": "22,8 V",
        "en": "22.8 V"
       },
       {
        "vi": "570 V",
        "en": "570 V"
       },
       {
        "vi": "−570 V",
        "en": "−570 V"
       },
       {
        "vi": "119 V",
        "en": "119 V"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "V = E·h = 114 · 5 = 570 V (điện trường Trái Đất hướng thẳng đứng xuống dưới, nên càng lên cao điện thế càng lớn).",
       "en": "V = E h = 114 × 5 = 570 V (the Earth's field points vertically down, so the potential increases with height)."
      }
     }
    }
   ],
   "giang": [
    [
     "Take the negative plate as zero. The potential at M is E times h.",
     "Chọn bản âm làm mốc 0. Điện thế tại M bằng E nhân h."
    ],
    [
     "Halfway between the plates, the potential is half of 36 volts: 18 volts.",
     "Ở chính giữa hai bản, điện thế bằng một nửa 36 V: 18 V."
    ],
    [
     "Along the field lines, the potential decreases.",
     "Dọc theo đường sức, điện thế giảm."
    ]
   ],
   "hoiGV": [
    [
     "What is the potential of the positive plate?",
     "Điện thế của bản dương bằng bao nhiêu?",
     "36 V (h = d)."
    ],
    [
     "The field points from A to B. Which point has the higher potential? Where does an electron go?",
     "Đường sức hướng từ A đến B. Điểm nào có điện thế cao hơn? Electron đi về đâu?",
     "V_A > V_B; the electron moves towards A (V_A > V_B; electron đi về phía A)."
    ]
   ],
   "lenh": [
    [
     "Solve part a with your partner, then part b on your own.",
     "Làm ý a với bạn bên cạnh, rồi tự làm ý b."
    ]
   ],
   "tu": [
    [
     "gap",
     "/ɡæp/",
     "khe hở"
    ],
    [
     "halfway",
     "/ˌhɑːfˈweɪ/",
     "ở chính giữa"
    ],
    [
     "DC power supply",
     "/ˌdiː ˈsiː ˈpaʊə səˌplaɪ/",
     "nguồn điện một chiều"
    ]
   ],
   "meo": "Bài tập ví dụ chép đúng SGK tr.81 (Hình 20.3 vẽ lại; lời giải theo SGK: V_M = E_M·h; V_M = 18 V) và câu hỏi SGK tr.82 (điện trường Trái Đất 114 V/m, cách mặt đất 5 m – SGK không in đáp số, đã tính 570 V). Tương ứng Worksheet 20, câu 2 của tài liệu tập huấn. Câu ví dụ của bảng từ Bộ: “The negative plate is often chosen as the reference potential in a uniform electric field” – cho học sinh đọc lại."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa cường độ điện trường và điện thế",
    "en": "Period 2 · Activity 2.3. Field strength and potential"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: hai bản phẳng nối với pin – kiểm tra E = U/d",
    "en": "Virtual lab: two plates and a battery – testing E = U/d"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Tụ điện: cơ bản (PhET Capacitor Lab: Basics)",
       "en": "Capacitor Lab: Basics (PhET)"
      },
      "url": "https://phet.colorado.edu/sims/html/capacitor-lab-basics/latest/capacitor-lab-basics_all.html?locale=en",
      "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
      "kiem": "14/12/2026: mở bằng trình duyệt, trang tải được, tiêu đề “Capacitor Lab: Basics”",
      "ds": [
       {
        "vi": "Chọn màn hình “Capacitance”. Bật “Electric Field” để thấy đường sức giữa hai bản.",
        "en": "Choose the “Capacitance” screen. Turn on “Electric Field” to see the field lines between the plates."
       },
       {
        "vi": "Kéo thanh trượt pin tới 1,5 V. Kéo vôn kế (Voltmeter) đặt hai que đo lên hai bản: số chỉ U = ?",
        "en": "Set the battery slider to 1.5 V. Drag the voltmeter and put its probes on the two plates: U = ?"
       },
       {
        "vi": "Giữ nguyên U, tăng khoảng cách giữa hai bản (mũi tên xanh): đường sức thưa đi hay dày lên? E tăng hay giảm?",
        "en": "Keep U fixed and increase the plate separation (green arrow): do the field lines get sparser or denser? Does E increase or decrease?"
       },
       {
        "vi": "Tính E = U/d với d đọc trên mô phỏng (ví dụ U = 1,5 V, d = 5,0 mm → E = 300 V/m).",
        "en": "Calculate E = U/d using the d shown (e.g. U = 1.5 V, d = 5.0 mm → E = 300 V/m)."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The battery keeps the potential difference between the plates fixed.",
     "Pin giữ hiệu điện thế giữa hai bản không đổi."
    ],
    [
     "Pull the plates apart. The field lines get sparser, so E gets smaller.",
     "Kéo hai bản ra xa. Đường sức thưa đi, nên E nhỏ đi."
    ],
    [
     "E equals U over d: bigger d, smaller E.",
     "E bằng U chia d: d lớn hơn, E nhỏ hơn."
    ]
   ],
   "hoiGV": [
    [
     "If d is doubled and U is fixed, what happens to E?",
     "Nếu d tăng gấp đôi, U không đổi thì E thế nào?",
     "E is halved (E giảm một nửa)."
    ],
    [
     "Calculate E for U = 1.5 V and d = 5.0 mm.",
     "Tính E khi U = 1,5 V, d = 5,0 mm.",
     "E = 1.5/0.0050 = 300 V/m."
    ]
   ],
   "lenh": [
    [
     "Change one quantity at a time.",
     "Mỗi lần chỉ thay đổi một đại lượng."
    ]
   ],
   "tu": [
    [
     "plate separation",
     "/pleɪt ˌsepəˈreɪʃn/",
     "khoảng cách giữa hai bản"
    ],
    [
     "sparse",
     "/spɑːs/",
     "thưa"
    ],
    [
     "battery",
     "/ˈbætri/",
     "pin, ắc quy"
    ]
   ],
   "meo": "Slide thêm (14/12/2026): mô phỏng PhET Capacitor Lab: Basics – năng lực số 5.2.NC1b (dùng công cụ số để tính liên hệ E – U). Cần mạng; có bản tiếng Việt (đổi locale=en thành locale=vi). Không cần nói về điện dung – sẽ học ở Bài 21 (Tụ điện); slide này còn là cầu nối sang bài sau. Đã tính: 1,5/0,005 = 300 V/m. Thiếu giờ: GV biểu diễn bước 3 (2 phút)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ3.2. Luyện tập tổng hợp",
    "en": "Period 3 · Activity 3.2. Mixed practice"
   },
   "tieu": {
    "vi": "Bài tập ví dụ: công của lực điện, hiệu điện thế giữa hai bản",
    "en": "Worked example: work of the field, potential difference between plates"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bài 1 (Worksheet 20).** Điện tích dương 2,0 μC di chuyển từ điểm A có điện thế 150 V đến điểm B có điện thế 50 V. Tính công của lực điện.",
         "en": "**Problem 1 (Worksheet 20).** A positive charge of 2.0 μC moves from point A, where the potential is 150 V, to point B, where the potential is 50 V. Calculate the work done by the electric field."
        }
       },
       {
        "ds": [
         {
          "vi": "Bước 1: q = 2,0·10⁻⁶ C; V_A = 150 V; V_B = 50 V.",
          "en": "Step 1: q = 2.0 × 10⁻⁶ C; V_A = 150 V; V_B = 50 V."
         },
         {
          "vi": "Bước 2: U_AB = V_A − V_B = 100 V.",
          "en": "Step 2: U_AB = V_A − V_B = 100 V."
         },
         {
          "vi": "Bước 3: A_AB = qU_AB = 2,0·10⁻⁶ · 100 = **2,0·10⁻⁴ J** (công dương).",
          "en": "Step 3: A_AB = qU_AB = 2.0 × 10⁻⁶ × 100 = **2.0 × 10⁻⁴ J** (positive work)."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài 2.** Hai bản kim loại phẳng song song cách nhau 4 cm, cường độ điện trường giữa hai bản là 2 500 V/m. Tính hiệu điện thế giữa hai bản.",
         "en": "**Problem 2.** Two parallel metal plates are 4 cm apart and the field strength between them is 2500 V/m. Find the potential difference between the plates."
        }
       },
       {
        "ds": [
         {
          "vi": "Đổi d = 4 cm = 0,04 m.",
          "en": "Convert d = 4 cm = 0.04 m."
         },
         {
          "vi": "U = E·d = 2 500 · 0,04 = **100 V**.",
          "en": "U = E·d = 2500 × 0.04 = **100 V**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Step one, list the data. Step two, find U. Step three, use A equals q U.",
     "Bước một, tóm tắt dữ kiện. Bước hai, tìm U. Bước ba, dùng A = qU."
    ],
    [
     "The positive charge moves to a lower potential, so the work is positive.",
     "Điện tích dương đi về nơi điện thế thấp hơn nên công dương."
    ],
    [
     "In Problem 2, change centimetres into metres first.",
     "Ở bài 2, đổi xentimét ra mét trước."
    ]
   ],
   "hoiGV": [
    [
     "What would the work be if the charge moved from B back to A?",
     "Nếu điện tích đi ngược từ B về A thì công bằng bao nhiêu?",
     "−2.0 × 10⁻⁴ J (U_BA = −100 V)."
    ],
    [
     "Is the work positive or negative? Why?",
     "Công dương hay âm? Vì sao?",
     "Positive: q > 0 and U_AB > 0 (dương: q > 0, U_AB > 0)."
    ]
   ],
   "lenh": [
    [
     "Solve it on the mini-board. Hold it up when you finish.",
     "Giải trên bảng con. Làm xong giơ lên."
    ]
   ],
   "tu": [
    [
     "worked example",
     "/wɜːkt ɪɡˈzɑːmpl/",
     "bài tập ví dụ"
    ],
    [
     "convert",
     "/kənˈvɜːt/",
     "đổi (đơn vị)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân rồi trao đổi cặp — Bài 1 theo lời ví dụ mẫu Worksheet 20 của tài liệu tập huấn (giá trị số trong tài liệu bị mất khi đọc – bài giảng tự chọn 2,0 μC, 150 V, 50 V; đã tính 2,0·10⁻⁴ J). Bài 2 là câu tự kiểm tra 3 trên trang tóm tắt (100 V). Lỗi hay gặp: quên đổi cm → m; viết U_AB = V_B − V_A."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ3.2. Luyện tập tổng hợp",
    "en": "Period 3 · Activity 3.2. Mixed practice"
   },
   "tieu": {
    "vi": "Hệ thống tính điện thế – AI có đúng không?",
    "en": "A potential calculator – is the AI right?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Sơ đồ khối (NLd):** Đầu vào (U = 200 V, d = 5,0 cm, vị trí x tính từ bản âm, điện tích q) → Thuật toán (E = U/d; V = E·x; W = q·V) → Đầu ra (bảng V, W; tô màu điện thế giữa hai bản).",
      "en": "**Block diagram (NLd):** Input (U = 200 V, d = 5.0 cm, position x from the negative plate, charge q) → Algorithm (E = U/d; V = E·x; W = q·V) → Output (a table of V and W; colours showing the potential between the plates)."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "x (cm)",
        "en": "x (cm)"
       },
       {
        "vi": "“Trợ lý AI” dự đoán V (V)",
        "en": "“AI assistant” predicts V (V)"
       },
       {
        "vi": "Em tính V = E·x (V)",
        "en": "Your V = E·x (V)"
       },
       {
        "vi": "AI đúng hay sai?",
        "en": "Is the AI right?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1,0",
         "en": "1.0"
        },
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "2,0",
         "en": "2.0"
        },
        {
         "vi": "80",
         "en": "80"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "80",
         "en": "80"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "4,0",
         "en": "4.0"
        },
        {
         "vi": "160",
         "en": "160"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "“Trợ lý AI” dự đoán sai ở hàng nào?",
       "en": "In which row is the “AI assistant” wrong?"
      },
      "chon": [
       {
        "vi": "x = 1,0 cm",
        "en": "x = 1.0 cm"
       },
       {
        "vi": "x = 2,0 cm",
        "en": "x = 2.0 cm"
       },
       {
        "vi": "x = 3,0 cm",
        "en": "x = 3.0 cm"
       },
       {
        "vi": "x = 4,0 cm",
        "en": "x = 4.0 cm"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "E = 200/0,050 = 4 000 V/m → V = 40; 80; 120; 160 V. Ở x = 3,0 cm AI cho 80 V: nó đo x từ BẢN DƯƠNG (V = 200 − 4 000·0,03 = 80 V), tức là dùng nhầm mốc. Bài học: dữ liệu đầu vào (mốc điện thế) phải rõ ràng; luôn kiểm tra kết quả AI bằng công thức.",
       "en": "E = 200/0.050 = 4000 V/m → V = 40, 80, 120, 160 V. At x = 3.0 cm the AI gives 80 V: it measured x from the POSITIVE plate (V = 200 − 4000 × 0.03 = 80 V), so it used the wrong reference. Lesson: the input (the reference) must be clear; always check AI results with a formula."
      }
     }
    }
   ],
   "giang": [
    [
     "Every simulator has three parts: input, algorithm and output.",
     "Mọi mô phỏng có ba phần: đầu vào, thuật toán và đầu ra."
    ],
    [
     "Here is an AI assistant's table. Let's check it with V equals E times x.",
     "Đây là bảng của một trợ lý AI. Cùng kiểm tra bằng V = E·x."
    ],
    [
     "Always state your reference potential.",
     "Luôn nêu rõ mốc điện thế."
    ]
   ],
   "hoiGV": [
    [
     "What mistake did the AI make?",
     "AI đã mắc lỗi gì?",
     "It measured x from the positive plate – the wrong reference (đo x từ bản dương – nhầm mốc)."
    ],
    [
     "How could a spreadsheet help here?",
     "Bảng tính giúp gì ở đây?",
     "Type V = E*x once and fill down for many points (gõ V = E*x một lần rồi kéo xuống cho nhiều điểm)."
    ]
   ],
   "lenh": [
    [
     "Fill in the table with your calculator.",
     "Dùng máy tính cầm tay điền vào bảng."
    ],
    [
     "Draw the block diagram in your notebook.",
     "Vẽ sơ đồ khối vào vở."
    ]
   ],
   "tu": [
    [
     "block diagram",
     "/blɒk ˈdaɪəɡræm/",
     "sơ đồ khối"
    ],
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ]
   ],
   "meo": "Hoạt động năng lực số/AI làm được cả khi không có mạng (giấy + máy tính cầm tay), theo Phụ lục III Bài 20: mục tiêu AI “nhận thức cách hệ thống AI xử lí dữ liệu để mô phỏng và tính các đại lượng năng lượng trừu tượng trong điện trường”; NLc (quy trình thu thập điện tích, vị trí → mô hình toán học → xuất điện thế), NLd (cấu trúc hệ thống: dữ liệu đầu vào, thuật toán tính năng lượng, kết quả đồ hoạ); 1.3.NC1b (tổ chức dữ liệu điện thế tại các điểm thành bảng), 5.2.NC1b (dùng công cụ số tính E – U). Số liệu “AI dự đoán” do bài giảng đặt ra (một hàng sai có chủ ý). Có mạng: nhập vào bảng tính (cột x, V = E*x, W = q*V) và vẽ đồ thị V – x (đường thẳng qua gốc)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ3.2. Luyện tập tổng hợp",
    "en": "Period 3 · Activity 3.2. Mixed practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà bí mật",
    "en": "Game: Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Đơn vị của điện thế là",
         "en": "The unit of electric potential is"
        },
        "chon": [
         "V/m",
         "V",
         "J",
         "C"
        ],
        "dung": 1,
        "dap": {
         "vi": "Vôn (V); 1 V = 1 J/C. V/m là đơn vị cường độ điện trường.",
         "en": "The volt (V); 1 V = 1 J/C. V/m is the unit of field strength."
        }
       },
       {
        "cau": {
         "vi": "V_M = 120 V, V_N = 20 V. Hiệu điện thế U_MN là",
         "en": "V_M = 120 V and V_N = 20 V. The potential difference U_MN is"
        },
        "chon": [
         "140 V",
         "100 V",
         "−100 V",
         "6 V"
        ],
        "dung": 1,
        "dap": {
         "vi": "U_MN = V_M − V_N = 120 − 20 = 100 V.",
         "en": "U_MN = V_M − V_N = 120 − 20 = 100 V."
        }
       },
       {
        "cau": {
         "vi": "Điện tích q = 3·10⁻⁶ C di chuyển giữa hai điểm có hiệu điện thế 50 V. Công của lực điện là",
         "en": "A charge q = 3 × 10⁻⁶ C moves through a potential difference of 50 V. The work done by the electric force is"
        },
        "chon": [
         "1,5·10⁻⁴ J / 1.5 × 10⁻⁴ J",
         "6·10⁻⁸ J / 6 × 10⁻⁸ J",
         "1,67·10⁷ J / 1.67 × 10⁷ J",
         "1,5·10⁻⁵ J / 1.5 × 10⁻⁵ J"
        ],
        "dung": 0,
        "dap": {
         "vi": "A = qU = 3·10⁻⁶ · 50 = 1,5·10⁻⁴ J.",
         "en": "A = qU = 3 × 10⁻⁶ × 50 = 1.5 × 10⁻⁴ J."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.",
         "en": "Lucky box! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Hai bản phẳng song song cách nhau 4 cm, E = 2 500 V/m. Hiệu điện thế giữa hai bản là",
         "en": "Two parallel plates are 4 cm apart and E = 2500 V/m. The potential difference between them is"
        },
        "chon": [
         "62,5 V / 62.5 V",
         "100 V",
         "10 000 V",
         "1 V"
        ],
        "dung": 1,
        "dap": {
         "vi": "U = E·d = 2 500 · 0,04 = 100 V.",
         "en": "U = E·d = 2500 × 0.04 = 100 V."
        }
       },
       {
        "cau": {
         "vi": "Hai bản phẳng cách nhau 2 mm được nối với nguồn 12 V. Cường độ điện trường giữa hai bản là",
         "en": "Two plates 2 mm apart are connected to a 12 V supply. The field strength between them is"
        },
        "chon": [
         "24 V/m",
         "6 000 V/m / 6000 V/m",
         "600 V/m",
         "6 V/m"
        ],
        "dung": 1,
        "dap": {
         "vi": "E = U/d = 12/0,002 = 6 000 V/m.",
         "en": "E = U/d = 12/0.002 = 6000 V/m."
        }
       },
       {
        "cau": {
         "vi": "Một electron được tăng tốc từ trạng thái nghỉ qua hiệu điện thế 200 V. Động năng electron thu được là",
         "en": "An electron starts from rest and is accelerated through 200 V. The kinetic energy it gains is"
        },
        "chon": [
         "3,2·10⁻¹⁷ J / 3.2 × 10⁻¹⁷ J",
         "1,6·10⁻¹⁷ J / 1.6 × 10⁻¹⁷ J",
         "3,2·10⁻²¹ J / 3.2 × 10⁻²¹ J",
         "1,25·10²¹ J / 1.25 × 10²¹ J"
        ],
        "dung": 0,
        "dap": {
         "vi": "Wđ = |q|U = 1,6·10⁻¹⁹ · 200 = 3,2·10⁻¹⁷ J (= 200 eV).",
         "en": "K = |q|U = 1.6 × 10⁻¹⁹ × 200 = 3.2 × 10⁻¹⁷ J (= 200 eV)."
        }
       },
       {
        "cau": {
         "vi": "Điện tích q = −2 μC đặt tại điểm M có điện thế V_M = 50 V. Thế năng điện của q tại M là",
         "en": "A charge q = −2 μC is placed at point M where V_M = 50 V. Its electric potential energy at M is"
        },
        "chon": [
         "+1,0·10⁻⁴ J / +1.0 × 10⁻⁴ J",
         "−1,0·10⁻⁴ J / −1.0 × 10⁻⁴ J",
         "−2,5·10⁻⁸ J / −2.5 × 10⁻⁸ J",
         "−25 J"
        ],
        "dung": 1,
        "dap": {
         "vi": "W_M = qV_M = −2·10⁻⁶ · 50 = −1,0·10⁻⁴ J.",
         "en": "W_M = qV_M = −2 × 10⁻⁶ × 50 = −1.0 × 10⁻⁴ J."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "It's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ],
    [
     "One box is a lucky box. Good luck!",
     "Có một hộp may mắn. Chúc các em may mắn!"
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Free choice – any box from 1 to 8 (tuỳ đội chọn)."
    ]
   ],
   "lenh": [
    [
     "You have thirty seconds to discuss with your team.",
     "Các em có 30 giây để bàn với đội."
    ],
    [
     "Can you say it in English?",
     "Em nói bằng tiếng Anh được không?"
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "supply",
     "/səˈplaɪ/",
     "nguồn điện"
    ]
   ],
   "meo": "PowerPoint của thầy không có phần trắc nghiệm luyện tập → 7 câu do bài giảng soạn theo trang tóm tắt (câu tự kiểm tra 1, 2, 3, 5) và nội dung bài; mọi đáp số đã tính lại (100 V; 1,5·10⁻⁴ J; 100 V; 6 000 V/m; 3,2·10⁻¹⁷ J; −1,0·10⁻⁴ J). Mỗi hộp chỉ một phương án đúng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ3.2. Luyện tập tổng hợp",
    "en": "Period 3 · Activity 3.2. Mixed practice"
   },
   "tieu": {
    "vi": "Đúng hay sai?",
    "en": "True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi câu 15 giây: giơ thẻ ✔ ĐÚNG hoặc ✘ SAI.",
      "en": "15 seconds for each statement: hold up ✔ TRUE or ✘ FALSE."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Điện thế là đại lượng vectơ.",
        "en": "Electric potential is a vector quantity.",
        "dung": false,
        "giai": {
         "vi": "Sai. Điện thế là đại lượng vô hướng (có thể âm, dương).",
         "en": "False. Potential is a scalar (it can be positive or negative)."
        }
       },
       {
        "vi": "Dọc theo chiều đường sức, điện thế giảm.",
        "en": "Along the field lines, the potential decreases.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "U_MN = −U_NM.",
        "en": "U_MN = −U_NM.",
        "dung": true,
        "giai": {
         "vi": "Đúng: U_MN = V_M − V_N = −(V_N − V_M).",
         "en": "True: U_MN = V_M − V_N = −(V_N − V_M)."
        }
       },
       {
        "vi": "1 V = 1 J/C.",
        "en": "1 V = 1 J/C.",
        "dung": true,
        "giai": {
         "vi": "Đúng: V = W/q.",
         "en": "True: V = W/q."
        }
       },
       {
        "vi": "Điện thế tại một điểm luôn luôn dương.",
        "en": "The potential at a point is always positive.",
        "dung": false,
        "giai": {
         "vi": "Sai. Giá trị điện thế phụ thuộc mốc; có thể âm (ví dụ gần điện tích âm khi mốc ở vô cực).",
         "en": "False. It depends on the reference; it can be negative (e.g. near a negative charge with the reference at infinity)."
        }
       },
       {
        "vi": "Electron thả không vận tốc đầu trong điện trường sẽ chuyển động về nơi có điện thế thấp hơn.",
        "en": "An electron released from rest in an electric field moves towards a lower potential.",
        "dung": false,
        "giai": {
         "vi": "Sai. Electron mang điện âm, chuyển động về nơi điện thế cao hơn.",
         "en": "False. The electron is negative, so it moves towards a higher potential."
        }
       },
       {
        "vi": "Trong điện trường đều, hai điểm nằm trên một đường thẳng vuông góc với đường sức có hiệu điện thế bằng 0.",
        "en": "In a uniform field, two points on a line perpendicular to the field lines have zero potential difference.",
        "dung": true,
        "giai": {
         "vi": "Đúng: hình chiếu lên đường sức d = 0 nên U = Ed = 0.",
         "en": "True: the projection on a field line is d = 0, so U = Ed = 0."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen carefully. True or false?",
     "Nghe kĩ nhé. Đúng hay sai?"
    ],
    [
     "Explain your answer in one sentence.",
     "Giải thích bằng một câu."
    ]
   ],
   "hoiGV": [
    [
     "Why does an electron move to a higher potential?",
     "Vì sao electron đi về nơi điện thế cao hơn?",
     "The force on a negative charge is opposite to the field (lực lên điện tích âm ngược chiều điện trường)."
    ]
   ],
   "lenh": [
    [
     "Hold up your cards now!",
     "Giơ thẻ lên nào!"
    ]
   ],
   "tu": [
    [
     "true",
     "/truː/",
     "đúng"
    ],
    [
     "false",
     "/fɔːls/",
     "sai"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ]
   ],
   "meo": "Câu 1, 5 khắc sâu điện thế là đại lượng vô hướng, phụ thuộc mốc; câu 6 là lỗi hay gặp nhất (dấu của electron); câu 7 chuẩn bị cho khái niệm mặt đẳng thế (đã thấy trong mô phỏng slide 12)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 3 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: vì sao sét hay đánh vào cây cao? Vì sao chim đậu trên dây điện không bị giật?",
    "en": "Application: why does lightning strike tall trees? Why are birds on power lines safe?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai20/set.svg",
        "w": 800,
        "h": 400,
        "alt": "Đám mây tích điện âm phía trên mặt đất; cây cao gần mây hơn mặt đất (d₂ nhỏ hơn d₁) và bị sét đánh; toà nhà có cột thu lôi nối đất",
        "chu": {
         "vi": "Cùng hiệu điện thế mây – đất, khoảng cách nhỏ hơn thì điện trường mạnh hơn.",
         "en": "For the same cloud–ground potential difference, a smaller distance means a stronger field."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Sét:** giữa đáy mây và mặt đất có hiệu điện thế rất lớn (hàng chục, hàng trăm triệu vôn). Ngọn cây cao, đỉnh nhà nối với đất (V ≈ 0) nhưng **gần mây hơn** → theo E = U/d, điện trường ở đó **mạnh hơn** → không khí dễ bị đánh thủng (khoảng 3·10⁶ V/m), sét đánh vào đó.",
          "en": "**Lightning:** there is a huge potential difference (tens or hundreds of millions of volts) between the cloud base and the ground. A tall tree or a rooftop is connected to the ground (V ≈ 0) but is **closer to the cloud** → by E = U/d the field there is **stronger** → the air breaks down more easily (about 3 × 10⁶ V/m), so lightning strikes there."
         },
         {
          "vi": "**Cột thu lôi** đặt cao hơn nhà, nối đất: “đón” sét và dẫn điện tích xuống đất an toàn. **Không trú mưa dưới cây cao** khi có giông.",
          "en": "A **lightning rod** is higher than the building and connected to the ground: it “catches” the lightning and leads the charge safely into the ground. **Never shelter under a tall tree** in a storm."
         },
         {
          "vi": "**Chim trên dây điện:** hai chân đậu trên cùng một dây, rất gần nhau → điện thế gần như bằng nhau, U ≈ 0 → hầu như không có dòng điện qua chim.",
          "en": "**A bird on a power line:** both feet are on the same wire, very close together → almost the same potential, U ≈ 0 → almost no current flows through the bird."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Take a moment to think: why does lightning have a tendency to strike tall trees?",
     "Suy nghĩ một chút: vì sao sét có xu hướng đánh vào cây cao?"
    ],
    [
     "The top of the tree is closer to the cloud, so the electric field there is stronger.",
     "Ngọn cây gần mây hơn nên điện trường ở đó mạnh hơn."
    ],
    [
     "A bird is safe because there is almost no potential difference between its feet.",
     "Chim an toàn vì giữa hai chân hầu như không có hiệu điện thế."
    ]
   ],
   "hoiGV": [
    [
     "Why is it dangerous to touch a power line while standing on the ground?",
     "Vì sao đứng dưới đất chạm vào dây điện lại nguy hiểm?",
     "There is a huge potential difference between the line and the ground across your body (giữa dây và đất có hiệu điện thế rất lớn đặt lên cơ thể)."
    ],
    [
     "Give three safety rules for a thunderstorm.",
     "Nêu ba quy tắc an toàn khi có giông sét.",
     "Stay indoors; never shelter under a tall tree; keep away from metal poles and water (ở trong nhà; không trú dưới cây cao; tránh xa cột kim loại, mặt nước)."
    ]
   ],
   "lenh": [
    [
     "Explain it to your partner in one minute.",
     "Giải thích cho bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "lightning rod",
     "/ˈlaɪtnɪŋ rɒd/",
     "cột thu lôi"
    ],
    [
     "thunderstorm",
     "/ˈθʌndəstɔːm/",
     "cơn giông"
    ],
    [
     "break down",
     "/breɪk daʊn/",
     "(không khí) bị đánh thủng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): HS chỉ dẫn cho bạn; nhận xét theo bảng kiểm — Theo hoạt động 4 (Application) của giáo án mẫu Lesson 20 trong tài liệu tập huấn: “Why does lightning have a tendency to strike tall trees or the tops of skyscrapers?”. Mô hình E = U/d chỉ là gần đúng (điện trường giữa mây và đất không đều); thực tế điện trường còn tập trung rất mạnh ở các đỉnh nhọn (ngọn cây, đầu cột thu lôi) – nói thêm cho lớp khá, sẽ rõ hơn khi học chuyên đề. Các số “hàng chục, hàng trăm triệu vôn” và điện trường đánh thủng không khí khoảng 3·10⁶ V/m là bậc độ lớn thường dẫn, không cần học thuộc. Lớp khá: trình bày 2 phút bằng tiếng Anh (Mức 3 CLIL)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 3 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "electric potential",
        "điện thế"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ],
       [
        "electric potential energy",
        "thế năng điện"
       ],
       [
        "reference potential",
        "mốc điện thế"
       ],
       [
        "volt",
        "vôn"
       ],
       [
        "voltmeter",
        "vôn kế"
       ],
       [
        "scalar quantity",
        "đại lượng vô hướng"
       ],
       [
        "uniform electric field",
        "điện trường đều"
       ],
       [
        "field line",
        "đường sức điện"
       ],
       [
        "lightning rod",
        "cột thu lôi"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Match the cards.",
     "Cùng ôn từ mới. Ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What is the Vietnamese for “reference potential”?",
     "“Reference potential” tiếng Việt là gì?",
     "Mốc điện thế."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép, nối"
    ]
   ],
   "meo": "Theo tài liệu tập huấn: kiểm tra nhanh từ vựng cuối bài – 4 cặp đầu đúng bảng từ vựng Lesson 20 của Bộ, 6 cặp thêm từ bài học. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 3 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Điện thế tại một điểm trong điện trường đặc trưng cho điện trường tại điểm đó về thế năng, được xác định bằng công dịch chuyển một đơn vị điện tích dương từ vô cực về điểm đó: V = A/q. Đơn vị vôn (V).",
       "en": "The potential at a point describes the field at that point in terms of potential energy; it equals the work done to move a unit positive charge from infinity to that point: V = A/q. Unit: the volt (V)."
      },
      {
       "vi": "Điện thế có mối liên hệ với thế năng điện: V_M = W_M/q. Hiệu điện thế U_MN = V_M − V_N; công dịch chuyển q từ N đến M: A_NM = U_MN·q.",
       "en": "Potential is related to potential energy: V_M = W_M/q. Potential difference U_MN = V_M − V_N; the work to move q from N to M: A_NM = U_MN q."
      },
      {
       "vi": "Mối liên hệ giữa cường độ điện trường và điện thế của hai điểm M, N trong điện trường đều dọc theo đường sức: E_M = E_N = (V_M − V_N)/MN‾ (⇒ U = E·d). Dọc theo chiều đường sức, điện thế giảm.",
       "en": "In a uniform field, for two points M and N on a field line: E_M = E_N = (V_M − V_N)/MN‾ (⇒ U = E d). Along the field lines, the potential decreases."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: “cao thế” là điện thế (hiệu điện thế so với mặt đất) rất cao – hàng trăm nghìn vôn trên đường dây 500 kV.",
      "en": "Back to the warm-up: “high voltage” means a very high potential (potential difference from the ground) – hundreds of thousands of volts on a 500 kV line."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Potential is energy per unit charge, and along the field lines it decreases.",
     "Cùng tổng kết. Điện thế là năng lượng trên một đơn vị điện tích, và dọc theo đường sức nó giảm."
    ]
   ],
   "hoiGV": [
    [
     "V A is 50 volts and V B is 20 volts. Find U A B and U B A.",
     "V_A = 50 V, V_B = 20 V. Tính U_AB và U_BA.",
     "30 V and −30 V."
    ]
   ],
   "lenh": [
    [
     "Answer the exit ticket on a small piece of paper.",
     "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "exit ticket",
     "/ˈeksɪt ˈtɪkɪt/",
     "phiếu ra lớp"
    ]
   ],
   "meo": "Theo mục “Em đã học” SGK tr.82 (3 ý, chép đúng) và Summary của tài liệu tập huấn Lesson 20. Mục “Em có thể” SGK tr.82: giải thích ý nghĩa hiệu điện thế; tính thế năng điện của điện tích trong điện trường; tính công dịch chuyển q từ N đến M – đã luyện ở slide 8, 9, 12, 16, 18. Phiếu ra lớp (khbd.clil.danhGia.exit): hoàn thành “One volt equals one … per …”; V_A = 50 V, V_B = 20 V → U_AB = 30 V, U_BA = −30 V; nghĩa của potential difference và reference potential."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 3 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Học bài; làm bài tập Sách bài tập Vật lí 11 Bài 20 và đề luyện tập Bài 20 trên trang; hoàn thành Worksheet 20 (câu 2–4).",
       "en": "Study the lesson; do the Physics 11 workbook exercises for Lesson 20, the Lesson 20 practice test on the website and Worksheet 20 (questions 2–4)."
      },
      {
       "vi": "**Năng lực số (1.3.NC1b, 5.2.NC1b):** lập bảng tính cột x (0 → 5 cm), V = E·x, W = q·V cho hai bản cách 5 cm, U = 200 V, q = +1 nC; vẽ đồ thị V – x.",
       "en": "**Digital skills (1.3.NC1b, 5.2.NC1b):** make a spreadsheet with columns x (0 → 5 cm), V = E·x and W = q·V for plates 5 cm apart, U = 200 V, q = +1 nC; plot the V–x graph."
      },
      {
       "vi": "**AI (NLc, NLd):** hỏi một trợ lý AI “Tính điện thế tại điểm cách bản âm 3 cm” (không nói mốc) – kiểm tra câu trả lời, ghi lại AI đã chọn mốc nào; vẽ sơ đồ đầu vào – thuật toán – đầu ra.",
       "en": "**AI (NLc, NLd):** ask an AI assistant to “find the potential 3 cm from the negative plate” (without giving the reference) – check its answer and note which reference it chose; draw the input – algorithm – output diagram."
      },
      {
       "vi": "Chuẩn bị Bài 21. Tụ điện.",
       "en": "Prepare Lesson 21. Capacitors."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish Worksheet 20 and make the spreadsheet.",
     "Về nhà, hoàn thành Worksheet 20 và làm bảng tính."
    ],
    [
     "Next time: capacitors.",
     "Buổi sau: tụ điện."
    ]
   ],
   "hoiGV": [
    [
     "What shape is the V–x graph?",
     "Đồ thị V theo x có dạng gì?",
     "A straight line through the origin (đường thẳng qua gốc toạ độ)."
    ]
   ],
   "lenh": [
    [
     "Share your spreadsheet with the class before next week.",
     "Chia sẻ bảng tính với lớp trước tuần sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ],
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ],
    [
     "capacitor",
     "/kəˈpæsɪtə(r)/",
     "tụ điện"
    ]
   ],
   "meo": "Nhiệm vụ về nhà đáp ứng năng lực số 1.3.NC1b, 5.2.NC1b và NLc, NLd (Phụ lục III). Đáp số bảng tính: E = 4 000 V/m; V = 0; 40; 80; 120; 160; 200 V tại x = 0 → 5 cm; W = q·V = 0 → 2,0·10⁻⁷ J. Học sinh không có máy: làm trên giấy kẻ ô."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 21. Tụ điện.",
      "en": "See you in Lesson 21. Capacitors."
     }
    }
   ],
   "giang": [
    [
     "Thank you for your attention. Goodbye, class!",
     "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"
    ]
   ],
   "lenh": [
    [
     "Please tidy up before you leave.",
     "Các em thu dọn gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
