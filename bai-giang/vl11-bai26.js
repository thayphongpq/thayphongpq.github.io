/* Bài giảng song ngữ – Vật lí 11 – Chương IV. Dòng điện. Mạch điện –
   Bài 26. Thực hành: Đo suất điện động và điện trở trong của pin điện hoá
   NGUỒN ĐÃ ĐỐI CHIẾU (phần nào dùng nguồn nào)
   - Phân phối chương trình của trường: "THPT AN THỚI VAT LY - PPCT KHOI 11 -26-27(NLS).docx" (Drive), dòng Bài 26: tuần 33, tiết 65–66;
     yêu cầu cần đạt "Theo yêu cầu của bài thực hành"; năng lực số 1.3.NC1a "Sử dụng bảng tính số để nhập, tính toán tự động các giá trị
     trung bình và sai số thực nghiệm đo suất điện động, điện trở trong". Dòng Bài 23 của PPCT ghi yêu cầu cần đạt của chương trình cho bài
     thực hành này: "Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được suất điện động và điện trở trong
     của pin hoặc acquy bằng dụng cụ thực hành" → slide 1 (tuần, tiết), slide 2 (mục tiêu), slide 3 và 17 (1.3.NC1a).
   - Giáo án tích hợp AI + năng lực số của thầy: "Bài 26 - Thực hành Đo SĐĐ và điện trở trong pin điện hóa.docx" (Drive). Dùng cho: mục tiêu
     kiến thức, năng lực, phẩm chất (slide 2); năng lực số 1.1.NC1b (xem video AI khởi động) và 5.3.NC1a (nhập số liệu vào Excel/Google
     Sheets, dùng lệnh tính và vẽ biểu đồ) (slide 3, 5, 17); tiến trình: khởi động (video AI, nhắc lại U = ℰ − Ir, câu hỏi “làm thế nào đo
     được…”) → HĐ1 dụng cụ (câu hỏi gợi mở chọn dụng cụ đo, giới thiệu đồng hồ đa năng, đo thử điện trở dây) → HĐ2 thiết kế phương án (câu
     hỏi a, b, c SGK tr.111, chia 6–8 nhóm) → HĐ3 tiến hành (pin cũ, pin mới, Bảng 26.1, 26.2) → HĐ4 báo cáo, Hoạt động SGK tr.113 (nhận xét
     đồ thị; phương án khác: hệ hai phương trình) → luyện tập – vận dụng (Em có thể, Em có biết tr.113) → về nhà.
   - SGK Vật lí 11 tr.111–113 (đối chiếu qua trang lời giải vietjack.com): mở đầu tr.111; Hoạt động tr.111 (a, b, c); thí nghiệm
     tr.112 (10 bước với pin cũ, chọn hai điểm M, N trên đồ thị, r = (U_M − U_N)/(I_N − I_M), ước lượng sai số bằng đồ thị; pin mới làm
     tương tự, Bảng 26.2); Hoạt động tr.113; Em có thể tr.113.
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11, Lesson 26 (/home/claude/work/tap2/vl11-bai26.md): bản
     tiếng Anh I. Apparatus (7 dụng cụ), II. Experimental Design (câu a–c), III. Procedure A, B, Table 26.1/26.2 (No., R (Ω), U (V), I (A)),
     Figure 26.3 → câu lệnh tiếng Anh ở slide 8, 10, 12, 14 và khbd.clil.phieu. Tài liệu KHÔNG có bảng từ vựng, mục tiêu ngôn ngữ, đáp án cho
     bài này → bảng 10 từ (slide 4, khbd.clil.tuVung) do bài giảng tự soạn theo mẫu bảng của Bộ, từ lấy trong bản tiếng Anh của Bộ.
   - Trang tóm tắt bai/vl11-b26-thuc-hanh-suat-dien-dong.json: tên tiếng Anh của bài, thuật ngữ, vai trò của R₀, lưu ý không đóng mạch lâu,
     câu hỏi tự kiểm tra (câu 3: 20 mA – 1,540 V; 80 mA – 1,510 V → 0,5 Ω; 1,55 V; câu 5: 48 V/3,2 V = 15 pin), Em có biết pin lithium-ion.
   - Hình: tự vẽ trong vl11-bai26/ (bo-dung-cu.svg, so-do-mach.svg, do-thi-u-i.svg, sai-so.svg, ket-qua.svg). Trong SVG, suất điện động viết
     bằng chữ E nghiêng (phông serif) vì nhiều phông không có kí tự ℰ.
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - SỐ LIỆU MINH HOẠ (slide 15, 16, 17 và hình sai-so.svg, ket-qua.svg) do bài giảng tự tạo, KHÔNG phải số liệu SGK: R₀ = 10 Ω, R = 100; 70;
     40; 20; 10 Ω; pin cũ ℰ ≈ 1,40 V, r ≈ 2,0 Ω; pin mới ℰ ≈ 1,55 V, r ≈ 0,50 Ω (khớp ví dụ của trang tóm tắt); có thêm nhiễu nhỏ (±1–2 mV,
     ±0,1–0,2 mA), U/I ≈ R + R₀ (bỏ qua điện trở ampe kế). Hồi quy tuyến tính (tính lại bằng python, giống SLOPE/INTERCEPT/LINEST):
     pin cũ ℰ = 1,4000 V, r = 1,988 Ω (sai số chuẩn 0,0015 V; 0,040 Ω); pin mới ℰ = 1,5503 V, r = 0,5005 Ω (0,0015 V; 0,033 Ω). Sai số ước
     lượng bằng đồ thị (đường dốc nhất / ít dốc nhất vẫn qua mọi ô sai số ±0,3 mA, ±3 mV): pin cũ r từ 1,87 đến 2,10 Ω, ℰ từ 1,396 đến 1,403 V
     → ℰ = 1,400 ± 0,004 V, r = 2,0 ± 0,1 Ω; pin mới r từ 0,42 đến 0,58 Ω, ℰ từ 1,546 đến 1,553 V → ℰ = 1,550 ± 0,004 V, r = 0,50 ± 0,08 Ω.
   - Bảng "ví dụ xử lí kết quả" trong giáo án KHÔNG dùng được: số liệu không nhất quán (vd. R = 100 Ω, U = 1,25 V nhưng I = 0,01 A; lần 5
     I = 0,93 A; ℰ = 1,31 V, 1,46 V không khớp bảng) → thay bằng số liệu minh hoạ tự tạo ở trên.
   - Câu mở đầu SGK tr.111 theo vietjack ghi "suất điện động và điện trở trong giảm"; giáo án và trang tóm tắt ghi "suất điện động giảm và
     điện trở trong tăng" – bài giảng dùng cách ghi của giáo án (đúng với kết quả đo: pin cũ có r lớn hơn). Thầy so lại câu chữ trong sách.
   - Lời giải trên mạng (vietjack) cho Hoạt động tr.113 ghi "U và I tỉ lệ thuận" – SAI (U = ℰ − Ir, I tăng thì U giảm) → dùng làm câu hỏi
     "kiểm tra thông tin trên mạng/AI" ở slide 18.
   - Hoạt động tr.111 câu a: giáo án trả lời "có thể đo trực tiếp suất điện động"; bài giảng nói rõ: vôn kế số mắc vào hai cực khi mạch hở chỉ
     cho giá trị GẦN ĐÚNG của ℰ (có dòng rất nhỏ qua vôn kế); không đo được r bằng thang Ω (thang Ω dùng pin trong đồng hồ, chỉ dùng cho đoạn
     mạch không có nguồn).
   - Sơ đồ mạch (so-do-mach.svg) vẽ theo mô tả "nguồn nối tiếp K, ampe kế, biến trở R, điện trở bảo vệ R₀; vôn kế mắc vào hai cực nguồn" –
     chưa đối chiếu được hình vẽ Hình 26.2 SGK (thứ tự linh kiện có thể khác, vật lí không đổi). Kí hiệu suất điện động ℰ (giáo án viết ξ).
   - Em có biết tr.113 (pin lithium-ion khoảng 3,2 V mỗi pin, bộ 48 V, 60 V, 72 V) lấy theo trang tóm tắt; chưa đối chiếu được trang sách.
   - Thí nghiệm (slide 13): video Physics Online vSHGgmUy7Vc và video dự phòng c7DPdOZxv6Y chỉ kiểm tra được tiêu đề, kênh qua oEmbed – thầy
     xem trước để chọn đoạn; video AI khởi động của thầy (giáo án) thầy tự chiếu. Tên thanh trượt điện trở trong của PhET chưa xác minh.
   QUY ƯỚC DỮ LIỆU (như vl11-bai24.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu phẩy thập phân,
   tiếng Anh dấu chấm.
   Soạn 14/12/2026; mọi đáp số đã tính lại (1,98 Ω; 1,400 V; 0,50 Ω; 1,550 V; 0,5 Ω, 1,55 V; 2,0 Ω, 1,50 V; 0,5 Ω, 1,50 V; 15 pin; 1,00 V –
   0,20 W; 1,41 V – 0,40 W; 0,15 A < 200 mA; r_max 2,10 Ω, r_min 1,87 Ω). Thí nghiệm (slide 13): video Physics Online (YouTube vSHGgmUy7Vc)
   + PhET Circuit Construction Kit: DC. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (5'), HĐ2.1. (15'), HĐ2.2. (25'), HĐ2.3. (22'), HĐ3.1. (8'), HĐ4. (15'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai26",
 "tomTat": "../#/bai/bai-26-thuc-hanh-do-suat-dien-dong-va-dien-tro-trong-cua-pin-dien-hoa",
 "tieuDe": {
  "vi": "Bài 26. Thực hành: Đo suất điện động và điện trở trong của pin điện hoá",
  "en": "Lesson 26. Practical: measuring the emf and internal resistance of an electrochemical cell"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 33 (tiết 65–66) theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; video AI khởi động (nếu có); mạng Internet nếu dùng video và mô phỏng PhET.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; the AI-made warm-up video (if any); Internet for the video and the PhET simulation."
    },
    {
     "vi": "Một bộ thí nghiệm mẫu để giới thiệu: pin cũ, pin mới loại 1,5 V; biến trở 100 Ω; hai đồng hồ đo điện đa năng hiện số; điện trở bảo vệ R₀ (khoảng 10 Ω); công tắc K; dây nối; bảng lắp mạch.",
     "en": "One demonstration set: an old and a new 1.5 V cell; a 100 Ω variable resistor; two digital multimeters; a protective resistor R₀ (about 10 Ω); a switch K; connecting wires; a circuit board."
    },
    {
     "vi": "Phiếu từ vựng, phiếu bài tập, mẫu báo cáo thực hành; giấy kẻ ô li (giấy vẽ đồ thị); tệp bảng tính mẫu (Excel/Google Sheets) cho slide 17.",
     "en": "The vocabulary list, the worksheet and the lab report template; graph paper; a sample spreadsheet file (Excel/Google Sheets) for slide 17."
    }
   ],
   "hs": [
    {
     "vi": "Mỗi nhóm một bộ dụng cụ: 2 pin 1,5 V (1 cũ, 1 mới), biến trở 100 Ω, 2 đồng hồ đa năng hiện số, dây nối, công tắc K, điện trở bảo vệ R₀, bảng lắp mạch.",
     "en": "Each group: two 1.5 V cells (one old, one new), a 100 Ω variable resistor, two digital multimeters, wires, a switch K, a protective resistor R₀ and a circuit board."
    },
    {
     "vi": "Ôn Bài 24: U = ℰ − Ir, I = ℰ/(R + r); đọc trước SGK tr.111–113; thước kẻ, bút chì, máy tính cầm tay.",
     "en": "Review Lesson 24: U = ℰ − Ir, I = ℰ/(R + r); read pages 111–113; a ruler, a pencil and a calculator."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có Excel/Google Sheets (nếu có) để nhập số liệu và vẽ đồ thị.",
     "en": "One phone or computer per group with Excel/Google Sheets (if possible) to enter the data and plot the graph."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), câu lệnh tiếng Anh các bước thí nghiệm theo bản tiếng Anh của Bộ (slide 12) và phiếu bài tập; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The e.m.f. is equal to the intercept on the U-axis” và cách đọc số đo “one point three seven six volts”. Lớp khá: Mức 3 – nhóm viết phần nhận xét của báo cáo và trình bày đồ thị bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), the English instructions for the procedure from the training material (slide 12) and the worksheet, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The e.m.f. is equal to the intercept on the U-axis” and reading readings aloud, e.g. “one point three seven six volts”. Stronger classes: Level 3 – groups write the evaluation of their report and present their graph in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 26) KHÔNG có bảng từ vựng cho bài này → bảng 10 từ do bài giảng tự soạn theo mẫu (Key word(s) – Meaning – Word in context): các từ và nhiều câu ví dụ lấy từ bản tiếng Anh của Bộ (variable resistor, digital multimeter, protective resistor, terminal potential difference, best-fit straight line, intercept) và thuật ngữ của trang tóm tắt (electrochemical cell, slope); phiên âm Anh–Anh do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "electromotive force (e.m.f.)",
     "am": "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
     "nghia": "suất điện động",
     "cau": "The e.m.f. of the cell is equal to the intercept U₀ of the U–I graph."
    },
    {
     "tu": "internal resistance",
     "am": "/ɪnˈtɜːnl rɪˈzɪstəns/",
     "nghia": "điện trở trong",
     "cau": "An old cell has a larger internal resistance than a new cell."
    },
    {
     "tu": "electrochemical cell",
     "am": "/ɪˌlektrəʊˈkemɪkl sel/",
     "nghia": "pin điện hoá",
     "cau": "A 1.5 V dry cell is a common electrochemical cell."
    },
    {
     "tu": "variable resistor",
     "am": "/ˈveəriəbl rɪˈzɪstə(r)/",
     "nghia": "biến trở",
     "cau": "Adjust the variable resistor to 100 Ω."
    },
    {
     "tu": "protective resistor",
     "am": "/prəˈtektɪv rɪˈzɪstə(r)/",
     "nghia": "điện trở bảo vệ",
     "cau": "The protective resistor R₀ keeps the current from becoming too large."
    },
    {
     "tu": "digital multimeter",
     "am": "/ˈdɪdʒɪtl ˈmʌltimiːtə(r)/",
     "nghia": "đồng hồ đo điện đa năng hiện số",
     "cau": "Two digital multimeters are used as a voltmeter and an ammeter."
    },
    {
     "tu": "terminal potential difference",
     "am": "/ˈtɜːmɪnl pəˈtenʃl ˈdɪfrəns/",
     "nghia": "hiệu điện thế giữa hai cực của nguồn",
     "cau": "Record the terminal potential difference U and the current I in Table 26.1."
    },
    {
     "tu": "best-fit line",
     "am": "/ˌbest ˈfɪt laɪn/",
     "nghia": "đường thẳng đi gần nhất các điểm thực nghiệm",
     "cau": "Draw the best-fit straight line through the points."
    },
    {
     "tu": "intercept",
     "am": "/ˈɪntəsept/",
     "nghia": "giao điểm của đồ thị với trục (cắt trục)",
     "cau": "Extend the graph to intercept the vertical axis at U₀."
    },
    {
     "tu": "slope (gradient)",
     "am": "/sləʊp/, /ˈɡreɪdiənt/",
     "nghia": "độ dốc (của đồ thị)",
     "cau": "The internal resistance is equal to minus the slope of the U–I graph."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cách mắc dụng cụ",
       "en": "Describing how to connect the apparatus"
      },
      "mau": [
       "The ammeter is connected in series with the cell.",
       "The voltmeter is connected across the terminals of the cell."
      ]
     },
     {
      "chucNang": {
       "vi": "Ra lệnh, mô tả các bước",
       "en": "Giving and following instructions"
      },
      "mau": [
       "Adjust the variable resistor to 100 Ω. Close switch K. Record U and I. Open switch K.",
       "Repeat the steps four more times, gradually decreasing R."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả và đọc đồ thị",
       "en": "Describing and reading a graph"
      },
      "mau": [
       "The graph is a straight line sloping downwards: the larger the current, the smaller the terminal p.d.",
       "The e.m.f. is equal to the intercept on the U-axis. The internal resistance is equal to minus the slope."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả, nhận xét sai số",
       "en": "Reporting a result and evaluating errors"
      },
      "mau": [
       "The e.m.f. of the old cell is one point four zero zero plus or minus nought point nought nought four volts.",
       "The main source of error was the cell warming up while the switch was closed."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc tên dụng cụ, đọc số chỉ của đồng hồ, thực hiện các bước theo câu lệnh tiếng Anh, mô tả đồ thị U – I của pin cũ và pin mới, viết kết quả có sai số, viết phần nhận xét của báo cáo, chơi ô chữ, hộp quà, đúng/sai, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they name the apparatus, read the meters, follow the English instructions for each step, describe the U–I graphs of the old and new cells, write results with uncertainties, write the evaluation of their report, play the crossword, mystery boxes, true/false and matching games, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "U = ℰ − Ir; đồ thị U theo I là đường thẳng dốc xuống; ℰ = U₀ (giao điểm với trục U); r = (U_M − U_N)/(I_N − I_M) = − độ dốc; mạch đo, vai trò của R₀; ước lượng sai số bằng đồ thị; so sánh pin cũ và pin mới.",
     "en": "U = ℰ − Ir; the U–I graph is a straight line sloping downwards; ℰ = U₀ (the intercept on the U-axis); r = (U_M − U_N)/(I_N − I_M) = minus the slope; the circuit and the role of R₀; estimating uncertainties from the graph; comparing an old and a new cell."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả cách mắc, làm theo các bước, đọc đồ thị và báo cáo kết quả trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe the circuit, follow the steps, read the graph and report the results in group work, reports and games."
    },
    "cognition": {
     "vi": "Thiết kế phương án đo từ U = ℰ − Ir; giải thích vì sao không đo trực tiếp được r; ngoại suy đồ thị đến I = 0; ước lượng sai số bằng đường dốc nhất/ít dốc nhất; phát hiện lỗi trong lời giải trên mạng; so sánh đồ thị pin cũ và pin mới; đề xuất phương án khác.",
     "en": "Design the method from U = ℰ − Ir; explain why r cannot be measured directly; extrapolate the graph to I = 0; estimate uncertainties with the steepest and least steep lines; find the mistake in an online answer; compare the graphs of an old and a new cell; suggest another method."
    },
    "culture": {
     "vi": "Pin điện hoá trong đời sống: pin cũ làm đèn pin sáng yếu; pin lithium-ion của điện thoại, xe điện (Em có biết tr.113); thói quen tiết kiệm pin, thu gom pin cũ đúng nơi quy định; trung thực khi ghi số liệu.",
     "en": "Electrochemical cells in daily life: old cells make a torch dim; lithium-ion batteries in phones and electric vehicles (Did you know, p.113); saving batteries and recycling old cells properly; honesty when recording data."
    }
   },
   "phieu": {
    "tomTat": [
     "The terminal potential difference of a cell carrying a current I is U = ℰ − Ir. So the graph of U against I is a straight line sloping downwards.",
     "Circuit: the cell, switch K, an ammeter, a variable resistor R and a protective resistor R₀ are connected in series; a voltmeter is connected across the terminals of the cell. R₀ keeps the current from becoming too large.",
     "Change R to get five pairs of U and I. Plot U against I and draw the best-fit straight line. Extend it to I = 0: the intercept U₀ is the e.m.f. ℰ.",
     "Choose two points M and N on the line: r = (U_M − U_N)/(I_N − I_M), i.e. r is minus the slope. An old cell has a smaller e.m.f. and a larger internal resistance than a new cell."
    ],
    "viDu": {
     "de": "Two points are read from the best-fit line of an old cell: M (10 mA; 1.380 V) and N (60 mA; 1.281 V). Calculate the internal resistance and the e.m.f. of the cell.",
     "buoc": [
      "Step 1 – Convert the currents into amperes: I_M = 0.010 A, I_N = 0.060 A; U_M = 1.380 V, U_N = 1.281 V.",
      "Step 2 – Internal resistance: r = (U_M − U_N)/(I_N − I_M) = (1.380 − 1.281)/(0.060 − 0.010) = 0.099/0.050 ≈ 2.0 Ω (1.98 Ω).",
      "Step 3 – E.m.f.: from U = ℰ − Ir, ℰ = U_M + I_M r = 1.380 + 0.010 × 1.98 ≈ 1.400 V."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "On the graph of U against I for a cell, the intercept on the U-axis (I = 0) gives",
      "chon": [
       "the internal resistance.",
       "the e.m.f. of the cell.",
       "the short-circuit current.",
       "the resistance R₀."
      ],
      "dung": 1,
      "dap": "B. At I = 0, U = ℰ − 0 = ℰ, so U₀ = ℰ."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "variable resistor",
        "biến trở"
       ],
       [
        "protective resistor",
        "điện trở bảo vệ"
       ],
       [
        "intercept",
        "giao điểm với trục"
       ],
       [
        "slope",
        "độ dốc"
       ]
      ],
      "dap": "1 – biến trở; 2 – điện trở bảo vệ; 3 – giao điểm với trục; 4 – độ dốc."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The ammeter is connected in ______ with the cell. The voltmeter is connected ______ the terminals of the cell. The protective resistor keeps the ______ from becoming too large.",
      "dap": "series; across; current."
     },
     {
      "loai": "dungSai",
      "de": "A group measures U and I for a 1.5 V dry cell.",
      "y": [
       {
        "en": "The internal resistance can be measured directly with the ohm range of a multimeter.",
        "dung": false
       },
       {
        "en": "The U–I graph is a straight line sloping downwards.",
        "dung": true
       },
       {
        "en": "The internal resistance is equal to minus the slope of the U–I graph.",
        "dung": true
       },
       {
        "en": "Switch K should stay closed during the whole experiment.",
        "dung": false
       }
      ],
      "dap": "a False: the ohm range uses the meter's own cell and works only for a part of a circuit with no source. b True: U = ℰ − Ir. c True: slope = −r. d False: close K only while reading; otherwise the cell warms up and ℰ, r change."
     },
     {
      "loai": "giaiThich",
      "de": "(Experimental Design a) Can a digital multimeter be used to measure the e.m.f. and internal resistance of a cell directly? Explain your answer.",
      "dap": "E.m.f.: only approximately – a digital voltmeter across the cell in an open circuit takes a very small current, so U = ℰ − Ir is very slightly less than ℰ. Internal resistance: no – the ohm range drives its own current through the part being measured, so it only works for a part of a circuit that contains no source."
     },
     {
      "loai": "giaiThich",
      "de": "(Experimental Design b) To determine the e.m.f. and internal resistance of a cell, which physical quantities need to be measured?",
      "dap": "The terminal potential difference U and the current I through the cell, for several different values of the variable resistor R (at least two pairs; five pairs for a graph)."
     },
     {
      "loai": "tinh",
      "de": "For a new cell, two points on the U–I graph are (20 mA; 1.540 V) and (80 mA; 1.510 V). Calculate the internal resistance and the e.m.f. of the cell.",
      "dap": "r = (1.540 − 1.510)/(0.080 − 0.020) = 0.030/0.060 = 0.5 Ω; ℰ = 1.540 + 0.020 × 0.5 = 1.55 V."
     },
     {
      "loai": "tinh",
      "de": "Another method: with one value of R the readings are U₁ = 1.40 V, I₁ = 0.20 A; with another value they are U₂ = 1.25 V, I₂ = 0.50 A. Solve U₁ = ℰ − I₁r and U₂ = ℰ − I₂r to find ℰ and r.",
      "dap": "Subtract: 1.40 − 1.25 = (0.50 − 0.20)r, so r = 0.15/0.30 = 0.50 Ω; ℰ = 1.40 + 0.20 × 0.50 = 1.50 V."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why the circuit should not be left closed for a long time during the experiment.",
      "dap": "A current flows all the time, so the cell uses up its energy and warms up; its e.m.f. and internal resistance change during the measurement and the results become inaccurate (the cell also runs down)."
     },
     {
      "loai": "tinh",
      "de": "A lithium-ion cell has an e.m.f. of about 3.2 V. How many cells must be connected in series to make a 48 V battery pack?",
      "dap": "48/3.2 = 15 cells."
     }
    ],
    "nguon": "Phiếu theo bản tiếng Anh Lesson 26 của tài liệu dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT, Tập 2 – Lớp 11): câu giải thích a, b lấy đúng câu hỏi Experimental Design của Bộ; tài liệu không có tóm tắt, worked example và đáp án cho bài này → Summary, worked example (số liệu minh hoạ của bài giảng) và đáp án do bài giảng soạn; câu tính 1 và câu pin lithium-ion theo câu hỏi tự kiểm tra 3, 5 của trang tóm tắt; câu “another method” theo phương án khác trong giáo án của thầy (hệ hai phương trình). Đáp số đã tính lại: 1,98 Ω, 1,400 V; 0,5 Ω, 1,55 V; 0,50 Ω, 1,50 V; 15 pin."
   },
   "docCongThuc": [
    [
     "U = ℰ − Ir",
     "U equals epsilon minus I r",
     "The terminal p.d. is less than the e.m.f. by the drop Ir inside the cell."
    ],
    [
     "ℰ = U₀",
     "epsilon equals U nought",
     "The e.m.f. is the intercept of the U–I graph on the U-axis (I = 0)."
    ],
    [
     "r = (U_M − U_N)/(I_N − I_M)",
     "r equals, open bracket, U M minus U N, close bracket, over, open bracket, I N minus I M, close bracket",
     "The internal resistance from two points M and N on the best-fit line."
    ],
    [
     "r = 2.0 ± 0.1 Ω",
     "r equals two point nought plus or minus nought point one ohms",
     "Writing a result with its uncertainty."
    ],
    [
     "12.6 mA",
     "twelve point six milliamps",
     "Reading an ammeter."
    ],
    [
     "=SLOPE(C2:C6, D2:D6)",
     "equals SLOPE, C two to C six, D two to D six",
     "The spreadsheet function for the slope of the best-fit line."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Thiết kế (hoặc lựa chọn) được phương án đo ℰ và r dựa vào U = ℰ − Ir; vẽ đúng sơ đồ mạch, nêu được vai trò của R₀.",
      "en": "Designs (or chooses) a method to measure ℰ and r based on U = ℰ − Ir; draws the circuit correctly and states the role of R₀."
     },
     {
      "vi": "Lắp mạch đúng, an toàn (ampe kế nối tiếp, vôn kế song song, đúng thang đo, chỉ đóng K khi đọc số); đo được 5 cặp U, I cho pin cũ và pin mới, ghi số liệu trung thực.",
      "en": "Builds the circuit correctly and safely (ammeter in series, voltmeter in parallel, correct ranges, K closed only while reading); measures five pairs of U and I for the old and new cells and records them honestly."
     },
     {
      "vi": "Vẽ được đồ thị U – I, xác định ℰ = U₀ và r từ hai điểm M, N (hoặc bằng bảng tính), ước lượng được sai số; nhận xét được pin cũ – pin mới.",
      "en": "Plots the U–I graph, finds ℰ = U₀ and r from two points M and N (or with a spreadsheet), estimates the uncertainties and compares the old and new cells."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: e.m.f., internal resistance, variable resistor, protective resistor, digital multimeter, terminal potential difference, best-fit line, intercept, slope.",
      "en": "Uses the key words correctly: e.m.f., internal resistance, variable resistor, protective resistor, digital multimeter, terminal potential difference, best-fit line, intercept, slope."
     },
     {
      "vi": "Đọc được số đo và kết quả có sai số, ví dụ “one point three seven six volts”, “two point nought plus or minus nought point one ohms”.",
      "en": "Reads readings and results with uncertainties aloud, e.g. “one point three seven six volts”, “two point nought plus or minus nought point one ohms”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Trên đồ thị U – I, em đọc suất điện động ở đâu? (Đáp số: giao điểm của đường thẳng với trục U, ứng với I = 0)",
      "en": "Where on the U–I graph do you read the e.m.f.? (Answer: where the line meets the U-axis, at I = 0)"
     },
     {
      "vi": "Hai điểm trên đồ thị: (20 mA; 1,46 V) và (60 mA; 1,38 V). Tính r và ℰ. (Đáp số: 2,0 Ω; 1,50 V)",
      "en": "Two points on the graph: (20 mA; 1.46 V) and (60 mA; 1.38 V). Find r and ℰ. (Answer: 2.0 Ω; 1.50 V)"
     },
     {
      "vi": "Viết một câu tiếng Anh nêu tác dụng của điện trở bảo vệ R₀.",
      "en": "Write one English sentence about what the protective resistor R₀ is for."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Làm sao biết pin còn tốt? (5 phút)",
     "en": "Activity 1. Warm-up: how can we tell if a battery is still good? (5 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Đặt vấn đề từ thực tế",
     "en": "Posing a problem from real life"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; nhận ra vấn đề: pin dùng lâu thì ℰ giảm, r tăng – làm sao đo được hai đại lượng này (1.1.NC1b).",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; see the problem: an old cell has a smaller ℰ and a larger r – how can we measure them? (1.1.NC1b)."
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.3.NC1a, 1.1.NC1b, 5.3.NC1a; bảng 10 từ vựng; video AI khởi động của GV (nếu có); câu hỏi mở đầu SGK tr.111; nhắc lại U = ℰ − Ir; ô chữ 5 hàng, từ khoá SLOPE.",
     "en": "Objectives; digital skills 1.3.NC1a, 1.1.NC1b, 5.3.NC1a; the 10-word vocabulary list; T's AI-made warm-up video (if any); the opening question on p.111; recalling U = ℰ − Ir; a 5-row crossword with the keyword SLOPE."
    },
    "sanPham": {
     "vi": "Câu trả lời ban đầu (đo U và I, dùng U = ℰ − Ir); câu trả lời câu hỏi trong video; từ khoá SLOPE.",
     "en": "First answers (measure U and I, use U = ℰ − Ir); answers to the question in the video; the keyword SLOPE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm, GV đọc mẫu từ khó (slide 4); chiếu video AI khởi động (nếu có), nêu ví dụ pin cũ – pin mới, gọi học sinh nhắc lại công thức liên hệ ℰ, r, đặt câu hỏi SGK tr.111 (slide 5); tổ chức ô chữ (slide 6).",
      "en": "T introduces the lesson, the objectives and the digital skills (slides 1–3); T hands out the vocabulary list, Ss read silently, T models difficult words (slide 4); T shows the AI warm-up video (if any), gives the old-cell example, asks Ss to recall the formula linking ℰ and r, and asks the question on p.111 (slide 5); T runs the crossword (slide 6).",
      "noi": [
       [
        "Today is a practical lesson. We will measure the e.m.f. and internal resistance of a cell.",
        "Hôm nay là bài thực hành. Ta sẽ đo suất điện động và điện trở trong của một pin."
       ],
       [
        "Watch the video and answer the question in it.",
        "Xem video và trả lời câu hỏi trong đó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; xem video, thảo luận cặp câu hỏi mở đầu; các đội giải ô chữ.",
      "en": "Ss read the list and repeat after T; watch the video and discuss the opening question in pairs; teams solve the crossword.",
      "noi": [
       [
        "Listen and repeat: variable resistor, intercept, slope.",
        "Nghe và nhắc lại: variable resistor, intercept, slope."
       ]
      ]
     },
     "baoCao": {
      "vi": "1–2 học sinh ngẫu nhiên trình bày suy nghĩ; đội đoán đúng từ khoá được cộng điểm.",
      "en": "One or two random Ss share their ideas; the team that finds the keyword gets points.",
      "noi": [
       [
        "What do we need to measure? Any ideas?",
        "Ta cần đo những đại lượng nào? Em có ý tưởng gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tiếp nhận câu trả lời, dẫn vào bài: hôm nay ta thiết kế và làm thí nghiệm đo ℰ và r của pin cũ và pin mới.",
      "en": "T accepts the answers and leads in: today we design and carry out an experiment to measure ℰ and r of an old and a new cell.",
      "noi": [
       [
        "The keyword is SLOPE. The slope of a graph will give us the internal resistance.",
        "Từ khoá là SLOPE. Độ dốc của đồ thị sẽ cho ta điện trở trong."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Thiết kế phương án thí nghiệm (15 phút)",
     "en": "Activity 2.1. Planning the experiment (15 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Thảo luận nhóm, giải quyết vấn đề",
     "en": "Group discussion, problem solving"
    },
    "mucTieu": {
     "vi": "Từ U = ℰ − Ir nhận ra đồ thị U – I là đường thẳng, đọc được ℰ và r trên đồ thị; lựa chọn được dụng cụ đo phù hợp; biết dùng đồng hồ đa năng hiện số làm vôn kế, ampe kế. Thảo luận nhóm trả lời câu hỏi a, b, c (SGK tr.111), thiết kế được phương án và sơ đồ mạch đo ℰ, r của pin điện hoá (yêu cầu cần đạt).",
     "en": "See from U = ℰ − Ir that the U–I graph is a straight line and read ℰ and r from it; choose suitable apparatus; use a digital multimeter as a voltmeter and as an ammeter. Discuss questions a, b, c (p.111) in groups and design a method and a circuit to measure ℰ and r of a cell (the required outcome)."
    },
    "noiDung": {
     "vi": "Đồ thị U – I: ℰ = U₀, r = − độ dốc; 7 dụng cụ (Hình 26.1); câu hỏi gợi mở của giáo án (dụng cụ đo U, I; vì sao dùng đồng hồ hiện số); chức năng, thang đo, cổng cắm, cách mắc của đồng hồ đa năng; đo thử điện trở dây dẫn. Câu hỏi a, b, c SGK tr.111 (Experimental Design của Bộ); đáp án; sơ đồ mạch (vẽ lại theo Hình 26.2): pin – K – ampe kế – R – R₀ nối tiếp, vôn kế mắc vào hai cực pin; vai trò của R₀.",
     "en": "The U–I graph: ℰ = U₀, r = minus the slope; the 7 pieces of apparatus (Figure 26.1); the lesson plan's guiding questions (instruments for U and I; why digital meters); functions, ranges, sockets and connections of a multimeter; measuring the resistance of a wire as a test. Questions a, b, c on p.111 (Experimental Design in the training material); answers; the circuit (redrawn after Figure 26.2): cell – K – ammeter – R – R₀ in series, the voltmeter across the cell; the role of R₀."
    },
    "sanPham": {
     "vi": "Câu trả lời các câu hỏi gợi mở; danh sách dụng cụ trong vở; số đo thử điện trở dây dẫn. Phương án của nhóm trên giấy A0/bảng phụ; sơ đồ mạch và câu trả lời a, b, c trong vở.",
     "en": "Answers to the guiding questions; the apparatus list in notebooks; a test reading of a wire's resistance. Each group's plan on poster paper or a mini-board; the circuit and the answers to a, b, c in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu đồ thị U – I, hỏi ℰ và r nằm ở đâu trên đồ thị (slide 7); đặt câu hỏi gợi mở chọn dụng cụ, chiếu Hình 26.1 (slide 8); giới thiệu đồng hồ đa năng hiện số, hướng dẫn đo thử điện trở dây dẫn (slide 9). GV chia lớp 6–8 nhóm, giao câu hỏi a, b, c (slide 10), hướng dẫn thiết kế phương án phù hợp.",
      "en": "T shows the U–I graph and asks where ℰ and r are on it (slide 7); asks the guiding questions on choosing apparatus and shows Figure 26.1 (slide 8); introduces the digital multimeter and guides a test measurement of a wire's resistance (slide 9). T makes 6–8 groups, sets questions a, b, c (slide 10) and guides Ss towards a suitable design.",
      "noi": [
       [
        "Which instruments can measure the potential difference and the current?",
        "Dụng cụ nào đo được hiệu điện thế và cường độ dòng điện?"
       ],
       [
        "Work in groups. Answer questions a, b and c, then draw your circuit.",
        "Làm việc nhóm. Trả lời câu a, b, c rồi vẽ sơ đồ mạch."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK, thảo luận cặp, quan sát bộ dụng cụ mẫu; mỗi nhóm đo thử điện trở một đoạn dây. Nhóm đọc SGK, thảo luận, vẽ sơ đồ mạch lên bảng phụ.",
      "en": "Ss read the book, discuss in pairs and look at the demonstration set; each group measures the resistance of a wire as a test. Groups read the book, discuss and draw their circuit on a mini-board.",
      "noi": [
       [
        "Turn the dial to the ohm range and touch the two ends of the wire.",
        "Vặn núm sang thang ôm và chạm que đo vào hai đầu dây."
       ],
       [
        "Where do you put the voltmeter? Why?",
        "Em đặt vôn kế ở đâu? Vì sao?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện học sinh trả lời, gọi tên dụng cụ bằng tiếng Việt và tiếng Anh; các nhóm khác bổ sung. Đại diện nhóm trình bày phương án; các nhóm khác nhận xét, bổ sung.",
      "en": "Student speakers answer and name the apparatus in Vietnamese and English; other groups add ideas. Group speakers present their plans; other groups comment.",
      "noi": [
       [
        "Name the apparatus in English, please.",
        "Em gọi tên dụng cụ bằng tiếng Anh nhé."
       ],
       [
        "Group three, explain your circuit, please.",
        "Nhóm 3 giải thích sơ đồ mạch nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dùng hai đồng hồ đa năng hiện số (một làm vôn kế, một làm ampe kế) vì pin có U, I nhỏ, cần số đo chính xác; danh sách 7 dụng cụ. GV chốt phương án (slide 11): đo nhiều cặp U, I bằng cách thay đổi R, vẽ đồ thị U – I, ℰ = U₀, r từ hai điểm M, N; R₀ giới hạn dòng điện; học sinh ghi vở.",
      "en": "T concludes: we use two digital multimeters (one as a voltmeter, one as an ammeter) because U and I are small and we need accurate readings; the list of 7 pieces of apparatus. T confirms the method (slide 11): measure several pairs of U and I by changing R, plot U against I, ℰ = U₀, r from two points M and N; R₀ limits the current; Ss take notes.",
      "noi": [
       [
        "Ammeter in series, voltmeter in parallel.",
        "Ampe kế nối tiếp, vôn kế song song."
       ],
       [
        "R nought protects the cell and the meters.",
        "R₀ bảo vệ pin và đồng hồ đo."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tiến hành đo (25 phút)",
     "en": "Activity 2.2. Taking measurements (25 min)"
    },
    "slide": [
     12,
     14
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Thực hành theo nhóm, phân vai; làm việc theo trạm",
     "en": "Group practical, role play; station rotation"
    },
    "mucTieu": {
     "vi": "Nắm được các bước tiến hành với pin cũ, pin mới và quy tắc an toàn trước khi đo. Lắp ráp được dụng cụ, tiến hành thí nghiệm nhanh, chính xác; ghi số liệu vào Bảng 26.1, 26.2; nhập số liệu vào bảng tính (5.3.NC1a, 1.3.NC1a).",
     "en": "Know the steps for the old and the new cell and the safety rules before measuring. Assemble the apparatus and carry out the experiment quickly and accurately; record data in Tables 26.1 and 26.2; enter the data into a spreadsheet (5.3.NC1a, 1.3.NC1a)."
    },
    "noiDung": {
     "vi": "Các bước 1–10 SGK tr.112 (câu lệnh tiếng Anh theo bản của Bộ); thay pin mới, lặp lại; lưu ý chỉ đóng K khi đọc số; đúng thang đo. Video thí nghiệm thật (Physics Online) và PhET Circuit Construction Kit: DC (phần thêm); các nhóm đo 5 cặp U, I với pin cũ, pin mới.",
     "en": "Steps 1–10 on p.112 (English instructions from the training material); replace with the new cell and repeat; close K only while reading; correct ranges. A real experiment video (Physics Online) and PhET Circuit Construction Kit: DC (extra); groups measure five pairs of U and I for the old and new cells."
    },
    "sanPham": {
     "vi": "Bảng các bước trong vở; học sinh nhắc lại được các bước bằng tiếng Anh đơn giản. Bảng 26.1, 26.2 đầy đủ số liệu; tệp bảng tính của nhóm (nếu có máy).",
     "en": "The steps in notebooks; Ss can repeat the steps in simple English. Completed Tables 26.1 and 26.2; each group's spreadsheet file (if a device is available)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu các bước, đọc mẫu câu lệnh tiếng Anh, nhấn mạnh an toàn. GV (nếu có thời gian) chiếu 1–2 phút video thí nghiệm thật hoặc làm mẫu trên PhET (slide 13); yêu cầu các nhóm đo theo SGK, nhập số liệu vào Excel/Google Sheets (slide 14).",
      "en": "T shows the steps, reads the English instructions aloud and stresses safety. T (if there is time) shows 1–2 minutes of the real experiment video or a PhET demo (slide 13); asks groups to measure as in the book and enter the data into Excel/Google Sheets (slide 14).",
      "noi": [
       [
        "Close the switch only while you read the meters.",
        "Chỉ đóng khoá K khi đọc số đồng hồ."
       ],
       [
        "You have fourteen minutes for both cells.",
        "Các em có mười bốn phút cho cả hai pin."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc theo, sắp xếp lại thứ tự các bước (thẻ bước) theo cặp. Nhóm lắp mạch, GV kiểm tra mạch trước khi đóng K; đo, ghi số liệu, đổi vai sau mỗi pin.",
      "en": "Ss read after T and put step cards in order in pairs. Groups build the circuit; T checks each circuit before K is closed; Ss measure, record and change roles after each cell.",
      "noi": [
       [
        "Put the steps in the right order.",
        "Sắp xếp các bước theo đúng thứ tự."
       ],
       [
        "Raise your hand. I will check your circuit before you close the switch.",
        "Giơ tay. Thầy/cô kiểm tra mạch trước khi các em đóng khoá."
       ]
      ]
     },
     "baoCao": {
      "vi": "1–2 cặp đọc lại thứ tự các bước. Các nhóm nộp bảng số liệu gốc; GV ghi nhanh vài giá trị lên bảng để so sánh.",
      "en": "One or two pairs read the steps in order. Groups hand in their raw data; T writes some values on the board to compare.",
      "noi": [
       [
        "What is step three?",
        "Bước 3 là gì?"
       ],
       [
        "Read your first pair of readings, please.",
        "Đọc cặp số đo đầu tiên của nhóm nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các bước, phân công vai trong nhóm (lắp mạch, đọc vôn kế, đọc ampe kế, ghi số liệu), dặn chuẩn bị đo ở tiết 2. GV nhận xét thao tác, an toàn, tính trung thực của số liệu; chuyển sang xử lí số liệu.",
      "en": "T confirms the steps, gives roles in each group (builder, voltmeter reader, ammeter reader, recorder) and tells Ss to get ready to measure in period 2. T comments on technique, safety and honest recording; then moves on to processing the data.",
      "noi": [
       [
        "Next period, every group will measure two cells.",
        "Tiết sau, mỗi nhóm sẽ đo hai pin."
       ],
       [
        "Good work. Now let's turn the numbers into a graph.",
        "Làm tốt lắm. Giờ ta biến các con số thành đồ thị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Xử lí số liệu, đánh giá kết quả (22 phút)",
     "en": "Activity 2.3. Processing data and judging the results (22 min)"
    },
    "slide": [
     15,
     19
    ],
    "tiet": 2,
    "phut": 22,
    "phuongPhap": {
     "vi": "Vẽ đồ thị, thảo luận nhóm; so sánh kết quả giữa các nhóm",
     "en": "Plotting graphs, group discussion; comparing results between groups"
    },
    "mucTieu": {
     "vi": "Vẽ được đồ thị U – I, xác định ℰ, r và ước lượng sai số bằng đồ thị; dùng bảng tính số tự động tính ℰ, r và sai số (1.3.NC1a), vẽ biểu đồ (5.3.NC1a); kiểm tra câu trả lời của AI/bảng tính. Nhận xét dạng đồ thị, quan hệ U – I của pin cũ, pin mới; đề xuất phương án khác (Hoạt động tr.113); phát hiện thông tin sai trên mạng; biết viết báo cáo thực hành.",
     "en": "Plot the U–I graph, find ℰ and r and estimate the uncertainties from the graph; use a spreadsheet to calculate ℰ, r and their uncertainties automatically (1.3.NC1a) and to draw the chart (5.3.NC1a); check AI/spreadsheet answers. Comment on the shape of the graphs and the U–I relationship for the old and new cells; suggest another method (Activity, p.113); spot wrong information online; know how to write the lab report."
    },
    "noiDung": {
     "vi": "ℰ = U₀; r = (U_M − U_N)/(I_N − I_M); đường dốc nhất/ít dốc nhất; ví dụ số liệu minh hoạ hai pin; hàm SLOPE, INTERCEPT, LINEST; biểu đồ phân tán có đường xu hướng. Hoạt động tr.113 (1, 2); lời giải trên mạng ghi “U và I tỉ lệ thuận”; phương án hệ hai phương trình; cấu trúc báo cáo thực hành.",
     "en": "ℰ = U₀; r = (U_M − U_N)/(I_N − I_M); the steepest and least steep lines; a worked example with sample data for two cells; SLOPE, INTERCEPT and LINEST; a scatter chart with a trendline. Activity on p.113 (1, 2); an online answer saying “U is directly proportional to I”; the two-equation method; the structure of a lab report."
    },
    "sanPham": {
     "vi": "Đồ thị U – I của hai pin trên giấy kẻ ô; kết quả ℰ = … ± … V, r = … ± … Ω; tệp bảng tính có công thức và biểu đồ. Câu trả lời Hoạt động tr.113; báo cáo thực hành của nhóm.",
     "en": "U–I graphs of the two cells on graph paper; results ℰ = … ± … V, r = … ± … Ω; a spreadsheet with formulas and a chart. Answers to the Activity on p.113; each group's lab report."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn vẽ đồ thị và ước lượng sai số (slide 15), phân tích ví dụ số liệu minh hoạ (slide 16), hướng dẫn nhập công thức bảng tính và kiểm tra câu trả lời của AI (slide 17). GV giao Hoạt động tr.113 và câu kiểm tra thông tin trên mạng (slide 18); phát mẫu báo cáo (slide 19).",
      "en": "T shows how to plot the graph and estimate the uncertainties (slide 15), analyses the sample data (slide 16) and shows the spreadsheet formulas and how to check an AI answer (slide 17). T sets the Activity on p.113 and the question about the online answer (slide 18); hands out the report template (slide 19).",
      "noi": [
       [
        "Do not join the dots. Draw one straight line closest to all the points.",
        "Không nối các điểm. Vẽ một đường thẳng đi gần nhất tất cả các điểm."
       ],
       [
        "Compare the graphs of the old cell and the new cell.",
        "So sánh đồ thị của pin cũ và pin mới."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm vẽ đồ thị trên giấy kẻ ô, chọn M, N, tính r, ℰ; nhóm có máy nhập công thức, so sánh kết quả với đồ thị tay. Nhóm thảo luận, viết báo cáo; ghi nguyên nhân sai số.",
      "en": "Groups plot the graph on graph paper, choose M and N and calculate r and ℰ; groups with a device type the formulas and compare with their hand-drawn graph. Groups discuss and write the report, including the sources of error.",
      "noi": [
       [
        "Choose M and N far apart on the line, not on your data points.",
        "Chọn M, N cách xa nhau trên đường thẳng, không nhất thiết là điểm đo."
       ],
       [
        "Write one sentence about the main source of error.",
        "Viết một câu về nguyên nhân sai số chính."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm trình bày kết quả (khuyến khích tiếng Anh); so sánh kết quả tay và bảng tính. 1–2 nhóm trình bày kết quả trước lớp; các nhóm khác so sánh.",
      "en": "Two groups present their results (in English if possible) and compare the hand and spreadsheet results. One or two groups present their results; other groups compare.",
      "noi": [
       [
        "Read your result with its uncertainty.",
        "Đọc kết quả kèm sai số."
       ],
       [
        "Is the online answer right? Why not?",
        "Lời giải trên mạng đúng không? Vì sao không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách ghi kết quả (sai số 1 chữ số có nghĩa); nhấn mạnh: bảng tính và AI tính nhanh nhưng phải kiểm tra đơn vị (mA hay A) và so với đồ thị. GV chốt: đồ thị là đường thẳng dốc xuống (U giảm khi I tăng, không phải tỉ lệ thuận); pin cũ: ℰ nhỏ hơn, r lớn hơn; thu báo cáo (hoặc giao hoàn thiện ở nhà).",
      "en": "T confirms how to write results (uncertainty to 1 significant figure); stresses that spreadsheets and AI are fast but we must check the units (mA or A) and compare with the graph. T concludes: the graph is a straight line sloping downwards (U decreases as I increases – not directly proportional); the old cell has a smaller ℰ and a larger r; T collects the reports (or sets them for homework).",
      "noi": [
       [
        "A computer is fast, but you must check the units.",
        "Máy tính nhanh nhưng các em phải kiểm tra đơn vị."
       ],
       [
        "Lower and steeper means an old cell.",
        "Thấp hơn và dốc hơn nghĩa là pin cũ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập (8 phút)",
     "en": "Activity 3.1. Practice (8 min)"
    },
    "slide": [
     20,
     20
    ],
    "tiet": 2,
    "phut": 8,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D",
     "en": "A–B–C–D answer cards"
    },
    "mucTieu": {
     "vi": "Củng cố cách mắc mạch, đọc đồ thị, tính ℰ, r; giải thích vì sao không đóng mạch lâu (Em có thể tr.113); liên hệ pin lithium-ion (Em có biết tr.113).",
     "en": "Consolidate the circuit, reading the graph and calculating ℰ and r; explain why the circuit should not stay closed (You can, p.113); link to lithium-ion batteries (Did you know, p.113)."
    },
    "noiDung": {
     "vi": "8 hộp quà (7 câu hỏi, 1 hộp may mắn); Em có thể tr.113; Em có biết tr.113; bài pin cũ – pin mới mắc với bóng đèn 5 Ω; 6 câu đúng/sai (thêm).",
     "en": "8 mystery boxes (7 questions, 1 lucky box); You can (p.113); Did you know (p.113); old and new cells with a 5 Ω bulb; 6 true/false statements (extra)."
    },
    "sanPham": {
     "vi": "Đáp án và giải thích ngắn; câu trả lời Em có thể; 48 V/3,2 V = 15 pin; U = 1,00 V và 1,41 V.",
     "en": "Answers with short explanations; the answer to You can; 48 V/3.2 V = 15 cells; U = 1.00 V and 1.41 V."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phổ biến luật hộp quà (slide 20); chiếu Em có thể, Em có biết và bài bóng đèn (slide 21); đúng/sai nếu còn giờ (slide 22).",
      "en": "T explains the mystery box rules (slide 20); shows You can, Did you know and the bulb problem (slide 21); true/false if there is time (slide 22).",
      "noi": [
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, tính nhanh, trả lời; cá nhân làm bài bóng đèn.",
      "en": "Teams choose boxes, calculate and answer; Ss do the bulb problem alone.",
      "noi": [
       [
        "You have thirty seconds.",
        "Các em có ba mươi giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện đội trả lời, giải thích; 1 học sinh chữa bài bóng đèn.",
      "en": "Team speakers answer and explain; one student presents the bulb problem.",
      "noi": [
       [
        "Why is the bulb dimmer with the old cell?",
        "Vì sao đèn sáng yếu hơn khi dùng pin cũ?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết điểm, nhắc lỗi hay gặp (quên đổi mA sang A; nối các điểm thay vì vẽ đường thẳng; trục U bắt đầu từ 0 làm đồ thị quá dẹt).",
      "en": "T totals the points and repeats common mistakes (forgetting to change mA into A; joining the dots instead of drawing a straight line; starting the U-axis at 0 so the graph is too flat).",
      "noi": [
       [
        "Remember: milliamps to amps, divide by one thousand.",
        "Nhớ: đổi mA sang A thì chia cho một nghìn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (15 phút)",
     "en": "Activity 4. Application and summary (15 min)"
    },
    "slide": [
     21,
     25
    ],
    "tiet": 2,
    "phut": 15,
    "phuongPhap": {
     "vi": "Giới thiệu sản phẩm, nhận xét theo bảng kiểm",
     "en": "Product presentation, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Củng cố cách mắc mạch, đọc đồ thị, tính ℰ, r; giải thích vì sao không đóng mạch lâu (Em có thể tr.113); liên hệ pin lithium-ion (Em có biết tr.113). Ôn từ vựng; hệ thống cách đo ℰ, r; nhận nhiệm vụ về nhà, chuẩn bị ôn tập chương IV.",
     "en": "Consolidate the circuit, reading the graph and calculating ℰ and r; explain why the circuit should not stay closed (You can, p.113); link to lithium-ion batteries (Did you know, p.113). Review the key words; summarise how to measure ℰ and r; receive the homework and get ready for the Chapter IV review."
    },
    "noiDung": {
     "vi": "8 hộp quà (7 câu hỏi, 1 hộp may mắn); Em có thể tr.113; Em có biết tr.113; bài pin cũ – pin mới mắc với bóng đèn 5 Ω; 6 câu đúng/sai (thêm). Ghép thẻ 10 cặp; Em đã học; phiếu ra lớp; hoàn thiện báo cáo, sách bài tập; nhiệm vụ PhET.",
     "en": "8 mystery boxes (7 questions, 1 lucky box); You can (p.113); Did you know (p.113); old and new cells with a 5 Ω bulb; 6 true/false statements (extra). A 10-pair matching game; the summary; the exit ticket; finishing the report and the workbook; the PhET task."
    },
    "sanPham": {
     "vi": "Đáp án và giải thích ngắn; câu trả lời Em có thể; 48 V/3,2 V = 15 pin; U = 1,00 V và 1,41 V. Kết quả ghép thẻ; phiếu ra lớp.",
     "en": "Answers with short explanations; the answer to You can; 48 V/3.2 V = 15 cells; U = 1.00 V and 1.41 V. The matching results; exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phổ biến luật hộp quà (slide 20); chiếu Em có thể, Em có biết và bài bóng đèn (slide 21); đúng/sai nếu còn giờ (slide 22). GV tổ chức ghép thẻ, chiếu tổng kết, phát phiếu ra lớp, giao nhiệm vụ về nhà.",
      "en": "T explains the mystery box rules (slide 20); shows You can, Did you know and the bulb problem (slide 21); true/false if there is time (slide 22). T runs the matching game, shows the summary, hands out exit tickets and sets the homework.",
      "noi": [
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, tính nhanh, trả lời; cá nhân làm bài bóng đèn. Học sinh ghép thẻ, trả lời phiếu ra lớp; các nhóm thu dọn dụng cụ, tháo pin khỏi mạch.",
      "en": "Teams choose boxes, calculate and answer; Ss do the bulb problem alone. Ss match the cards and answer the exit ticket; groups tidy up and take the cells out of the circuits.",
      "noi": [
       [
        "You have thirty seconds.",
        "Các em có ba mươi giây."
       ],
       [
        "Take the cells out and switch off the multimeters.",
        "Tháo pin ra và tắt đồng hồ đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện đội trả lời, giải thích; 1 học sinh chữa bài bóng đèn. Học sinh nộp phiếu; vài em đọc câu trả lời.",
      "en": "Team speakers answer and explain; one student presents the bulb problem. Ss hand in the tickets; some read their answers aloud.",
      "noi": [
       [
        "Why is the bulb dimmer with the old cell?",
        "Vì sao đèn sáng yếu hơn khi dùng pin cũ?"
       ],
       [
        "Read your answer to the class.",
        "Đọc câu trả lời cho cả lớp nghe."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết điểm, nhắc lỗi hay gặp (quên đổi mA sang A; nối các điểm thay vì vẽ đường thẳng; trục U bắt đầu từ 0 làm đồ thị quá dẹt). GV nhận xét tiết thực hành, dặn hoàn thiện báo cáo và chuẩn bị ôn tập chương IV.",
      "en": "T totals the points and repeats common mistakes (forgetting to change mA into A; joining the dots instead of drawing a straight line; starting the U-axis at 0 so the graph is too flat). T comments on the practical and asks Ss to finish the report and get ready for the Chapter IV review.",
      "noi": [
       [
        "Remember: milliamps to amps, divide by one thousand.",
        "Nhớ: đổi mA sang A thì chia cho một nghìn."
       ],
       [
        "Next time we will review Chapter Four. Goodbye, class!",
        "Buổi sau ta ôn tập chương IV. Chào cả lớp!"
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
    "vi": "Chương IV. Dòng điện. Mạch điện",
    "en": "Chapter IV. Electric current. Circuits"
   },
   "tieu": {
    "vi": "Bài 26. Thực hành: Đo suất điện động và điện trở trong của pin điện hoá",
    "en": "Lesson 26. Practical: measuring the emf and internal resistance of an electrochemical cell"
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
      "vi": "Thời lượng: 2 tiết · Tuần 33, tiết 65–66 (theo kế hoạch giáo dục) · Phòng thực hành",
      "en": "Time: 2 periods · Week 33, periods 65–66 (school teaching plan) · Physics lab"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today is a practical lesson: Lesson 26.",
     "Chào cả lớp. Hôm nay là bài thực hành: Bài 26."
    ],
    [
     "We will measure the e.m.f. and the internal resistance of a cell.",
     "Ta sẽ đo suất điện động và điện trở trong của một pin."
    ],
    [
     "You will compare an old cell and a new cell.",
     "Các em sẽ so sánh một pin cũ và một pin mới."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 111, please.",
     "Các em mở sách trang 111."
    ],
    [
     "Sit in your lab groups. Do not touch the apparatus yet.",
     "Ngồi theo nhóm thực hành. Chưa chạm vào dụng cụ."
    ]
   ],
   "tu": [
    [
     "practical",
     "/ˈpræktɪkl/",
     "bài thực hành"
    ],
    [
     "cell",
     "/sel/",
     "pin"
    ],
    [
     "measure",
     "/ˈmeʒə(r)/",
     "đo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đặt vấn đề từ thực tế — Bài 2 tiết (PPCT của trường: tuần 33, tiết 65–66, năng lực số 1.3.NC1a). Tiết 1: từ vựng, khởi động, cơ sở của phép đo, dụng cụ, đồng hồ đa năng, thiết kế phương án, các bước và an toàn (slide 1–12). Tiết 2: đo pin cũ, pin mới; xử lí số liệu, sai số, bảng tính; nhận xét, báo cáo; luyện tập, vận dụng, củng cố (slide 13–25). Slide 13 (thí nghiệm) và 22 (đúng/sai) là phần thêm. Chuẩn bị trước: mỗi nhóm 1 pin cũ (đã dùng gần hết) và 1 pin mới cùng loại 1,5 V; R₀ khoảng 10 Ω."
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
       "vi": "**Kiến thức:** Thảo luận để thiết kế phương án hoặc lựa chọn phương án đo suất điện động và điện trở trong của pin điện hoá (dựa vào U = ℰ − Ir).",
       "en": "**Knowledge:** Discuss and design (or choose) a method to measure the e.m.f. and internal resistance of an electrochemical cell (based on U = ℰ − Ir)."
      },
      {
       "vi": "**Năng lực:** Lắp ráp được dụng cụ, tiến hành thí nghiệm nhanh, chính xác; đo được ℰ và r của pin cũ, pin mới bằng dụng cụ thực hành.",
       "en": "**Skills:** Assemble the apparatus and carry out the experiment quickly and accurately; measure ℰ and r of an old and a new cell with lab equipment."
      },
      {
       "vi": "**Năng lực:** Vẽ được đồ thị U – I, xác định ℰ, r từ đồ thị và ước lượng được sai số của phép đo; nhận xét được kết quả.",
       "en": "**Skills:** Plot the U–I graph, find ℰ and r from it and estimate the uncertainty of the measurement; evaluate the results."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức giải thích một số hiện tượng thực tế (pin cũ, không đóng mạch lâu).",
       "en": "**Skills:** Use what you learn to explain real situations (old cells, not keeping the circuit closed)."
      },
      {
       "vi": "**Phẩm chất:** Chăm chỉ, trung thực, trách nhiệm trong học tập và thí nghiệm; an toàn điện.",
       "en": "**Attitudes:** Be hard-working, honest and responsible in learning and lab work; work safely with electricity."
      }
     ]
    },
    {
     "p": {
      "vi": "Nội dung: I. Dụng cụ thí nghiệm · II. Thiết kế phương án thí nghiệm · III. Tiến hành thí nghiệm · IV. Kết quả thí nghiệm",
      "en": "Outline: I. Apparatus · II. Experimental design · III. Procedure · IV. Results"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "Today you are the scientists. You will design the experiment yourselves.",
     "Hôm nay các em là nhà khoa học. Các em tự thiết kế thí nghiệm."
    ],
    [
     "At the end, every group will report its results with uncertainties.",
     "Cuối bài, mỗi nhóm báo cáo kết quả kèm sai số."
    ]
   ],
   "hoiGV": [
    [
     "What does “estimate the uncertainty” mean?",
     "“Ước lượng sai số” nghĩa là gì?",
     "Say how far the true value may be from our result, e.g. ± 0.1 Ω (cho biết giá trị thật có thể lệch bao nhiêu so với kết quả)."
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
     "design",
     "/dɪˈzaɪn/",
     "thiết kế"
    ],
    [
     "uncertainty",
     "/ʌnˈsɜːtnti/",
     "sai số (độ bất định)"
    ],
    [
     "evaluate",
     "/ɪˈvæljueɪt/",
     "nhận xét, đánh giá"
    ]
   ],
   "meo": "Mục tiêu theo PPCT của trường (Bài 26: “Theo yêu cầu của bài thực hành”; yêu cầu cần đạt của chương trình ghi ở dòng Bài 23: “Thảo luận để thiết kế phương án hoặc lựa chọn phương án và thực hiện phương án, đo được suất điện động và điện trở trong của pin hoặc acquy bằng dụng cụ thực hành”) và mục tiêu kiến thức, năng lực vật lí, phẩm chất trong giáo án của thầy (tiến hành nhanh, chính xác; ước lượng sai số; vận dụng giải thích thực tế)."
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Dùng bảng tính số (Excel/Google Sheets) để nhập số liệu, tự động tính ℰ, r và sai số thực nghiệm (slide 17).",
         "en": "Use a spreadsheet (Excel/Google Sheets) to enter the data and calculate ℰ, r and their uncertainties automatically (slide 17)."
        }
       ],
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Quan sát video (video AI khởi động, video thí nghiệm thật), tìm và chọn lọc thông tin trong môi trường số (slide 5, 13, 18).",
         "en": "Watch videos (the AI warm-up video, a real experiment video) and find and select information in a digital environment (slides 5, 13, 18)."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng công cụ số (bảng tính, biểu đồ, mô phỏng PhET) để tạo ra kết quả và sản phẩm: đồ thị U – I, báo cáo (slide 13, 17, 19).",
         "en": "Use digital tools (spreadsheets, charts, the PhET simulation) to create results and products: the U–I graph and the report (slides 13, 17, 19)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Nguyên tắc: AI và bảng tính là trợ lí – mọi kết quả máy đưa ra đều được kiểm tra bằng đồ thị vẽ tay, đơn vị và định luật vật lí.",
      "en": "Rule: AI and spreadsheets are assistants – every computer result is checked against the hand-drawn graph, the units and the laws of physics."
     }
    }
   ],
   "giang": [
    [
     "Today a spreadsheet will do the long calculations for us.",
     "Hôm nay bảng tính sẽ làm giúp ta các phép tính dài."
    ],
    [
     "But we will always check the computer with our own graph.",
     "Nhưng ta luôn kiểm tra máy tính bằng đồ thị của chính mình."
    ]
   ],
   "hoiGV": [
    [
     "If a spreadsheet says r = 0.002 Ω for a dry cell, what might be wrong?",
     "Nếu bảng tính cho r = 0,002 Ω với một pin khô, có thể sai ở đâu?",
     "The current was entered in mA, not in A (nhập I bằng mA chứ không phải A)."
    ]
   ],
   "tu": [
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "chart",
     "/tʃɑːt/",
     "biểu đồ"
    ],
    [
     "automatically",
     "/ˌɔːtəˈmætɪkli/",
     "tự động"
    ]
   ],
   "meo": "Mã 1.3.NC1a lấy đúng PPCT của trường (dòng Bài 26); 1.1.NC1b và 5.3.NC1a lấy theo giáo án AI của thầy (khởi động bằng video AI; nhập số liệu vào Excel/Google Sheets, dùng lệnh tính và vẽ biểu đồ ở HĐ3). Không có mạng: bảng tính offline (Excel, LibreOffice) hoặc kẻ bảng và vẽ đồ thị trên giấy kẻ ô li; bỏ video."
  },
  {
   "phut": 4,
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
        "electromotive force (e.m.f.)",
        "suất điện động",
        "The e.m.f. of the cell is equal to the intercept U₀ of the U–I graph."
       ],
       [
        "internal resistance",
        "điện trở trong",
        "An old cell has a larger internal resistance than a new cell."
       ],
       [
        "electrochemical cell",
        "pin điện hoá",
        "A 1.5 V dry cell is a common electrochemical cell."
       ],
       [
        "variable resistor",
        "biến trở",
        "Adjust the variable resistor to 100 Ω."
       ],
       [
        "protective resistor",
        "điện trở bảo vệ",
        "The protective resistor R₀ keeps the current from becoming too large."
       ],
       [
        "digital multimeter",
        "đồng hồ đo điện đa năng hiện số",
        "Two digital multimeters are used as a voltmeter and an ammeter."
       ],
       [
        "terminal potential difference",
        "hiệu điện thế giữa hai cực của nguồn",
        "Record the terminal potential difference U and the current I in Table 26.1."
       ],
       [
        "best-fit line",
        "đường thẳng đi gần nhất các điểm",
        "Draw the best-fit straight line through the points."
       ],
       [
        "intercept",
        "giao điểm với trục",
        "Extend the graph to intercept the vertical axis at U₀."
       ],
       [
        "slope (gradient)",
        "độ dốc",
        "The internal resistance is equal to minus the slope of the U–I graph."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Suất điện động bằng giao điểm của đồ thị với trục U.”",
       "en": "Useful language: “The e.m.f. is equal to the intercept on the U-axis.”"
      },
      {
       "vi": "Mẫu câu: “Đồ thị là đường thẳng dốc xuống: dòng điện càng lớn, hiệu điện thế càng nhỏ.”",
       "en": "Useful language: “The graph is a straight line sloping downwards: the larger the current, the smaller the p.d.”"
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
     "Listen and repeat: variable resistor, multimeter, intercept, gradient.",
     "Nghe và nhắc lại: variable resistor, multimeter, intercept, gradient."
    ],
    [
     "Slope and gradient mean the same thing: how steep a line is.",
     "Slope và gradient cùng nghĩa: đường thẳng dốc đến mức nào."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “biến trở”?",
     "Từ nào có nghĩa là “biến trở”?",
     "Variable resistor."
    ],
    [
     "Where is the stress in “electrochemical”?",
     "Trọng âm của “electrochemical” ở đâu?",
     "e-lec-tro-CHEM-i-cal (âm tiết thứ tư)."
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
    ],
    [
     "Keep this list on your desk.",
     "Để bảng từ này trên bàn."
    ]
   ],
   "tu": [
    [
     "variable resistor",
     "/ˈveəriəbl rɪˈzɪstə(r)/",
     "biến trở"
    ],
    [
     "multimeter",
     "/ˈmʌltimiːtə(r)/",
     "đồng hồ đa năng"
    ],
    [
     "intercept",
     "/ˈɪntəsept/",
     "giao điểm với trục"
    ],
    [
     "gradient",
     "/ˈɡreɪdiənt/",
     "độ dốc"
    ]
   ],
   "meo": "Tài liệu tập huấn Tập 2 – Lớp 11 có bản tiếng Anh của Lesson 26 nhưng KHÔNG có bảng từ vựng → bảng 10 từ do bài giảng tự soạn theo mẫu của Bộ (Key word(s) – Meaning – Word in context); câu ví dụ của variable resistor, terminal potential difference, best-fit line, intercept lấy nguyên câu lệnh trong bản tiếng Anh của Bộ. Theo tài liệu tập huấn: phát phiếu từ vựng đầu bài, học sinh đọc thầm, GV đọc mẫu 2–3 từ khó (electrochemical /ɪˌlektrəʊˈkemɪkl/, multimeter /ˈmʌltimiːtə/, gradient /ˈɡreɪdiənt/); cuối bài kiểm tra bằng ghép thẻ (slide 23)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Làm sao biết pin còn tốt?",
    "en": "Period 1 · Activity 1. Warm-up: how can we tell if a battery is still good?"
   },
   "tieu": {
    "vi": "Pin dùng lâu thì “yếu” đi. Làm sao đo được ℰ và r?",
    "en": "Cells get “weak” with use. How can we measure ℰ and r?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Mở đầu (SGK tr.111):** Pin điện hoá sau một thời gian sử dụng thì suất điện động giảm, điện trở trong tăng, đến một mức nào đó sẽ cần thay pin mới. Làm thế nào đo được suất điện động và điện trở trong của pin điện hoá bằng dụng cụ thí nghiệm?",
      "en": "**Opening question (p.111):** After a cell has been used for some time, its e.m.f. decreases and its internal resistance increases, until it has to be replaced. How can we measure the e.m.f. and the internal resistance of a cell with lab equipment?"
     }
    },
    {
     "p": {
      "vi": "**Nhắc lại (Bài 24):** Hiệu điện thế giữa hai cực của nguồn khi có dòng điện I: **U = ℰ − Ir**. Mạch hở (I = 0) thì U = ℰ.",
      "en": "**Recall (Lesson 24):** The terminal p.d. of a source carrying a current I: **U = ℰ − Ir**. In an open circuit (I = 0), U = ℰ."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo U = ℰ − Ir, muốn tìm cả ℰ và r của một pin, ta cần đo",
       "en": "From U = ℰ − Ir, to find both ℰ and r of a cell we need to measure"
      },
      "chon": [
       {
        "vi": "chỉ hiệu điện thế U khi mạch hở",
        "en": "only U in an open circuit"
       },
       {
        "vi": "các cặp giá trị U và I với ít nhất hai giá trị khác nhau của điện trở mạch ngoài",
        "en": "pairs of U and I for at least two different values of the external resistance"
       },
       {
        "vi": "chỉ cường độ dòng điện I",
        "en": "only the current I"
       },
       {
        "vi": "điện trở trong bằng thang ôm của đồng hồ",
        "en": "r with the ohm range of a multimeter"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Có hai ẩn ℰ và r nên cần ít nhất hai phương trình U = ℰ − Ir, tức là hai cặp (U, I) khác nhau; đo nhiều cặp rồi vẽ đồ thị sẽ chính xác hơn.",
       "en": "There are two unknowns, ℰ and r, so we need at least two equations U = ℰ − Ir, i.e. two different pairs (U, I); measuring many pairs and drawing a graph is more accurate."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the short video and answer its question.",
     "Xem đoạn video ngắn và trả lời câu hỏi trong đó."
    ],
    [
     "An old cell still looks the same, but it is weaker. Its e.m.f. is smaller and its internal resistance is larger.",
     "Pin cũ trông vẫn vậy nhưng yếu hơn. Suất điện động nhỏ hơn và điện trở trong lớn hơn."
    ],
    [
     "How can we measure these two quantities? Discuss with your partner.",
     "Làm sao đo được hai đại lượng này? Thảo luận với bạn bên cạnh."
    ]
   ],
   "hoiGV": [
    [
     "What is the formula that links U, ℰ, I and r?",
     "Công thức liên hệ U, ℰ, I và r là gì?",
     "U = ℰ − Ir (U equals epsilon minus I r)."
    ],
    [
     "How many unknowns are there? How many readings do we need?",
     "Có mấy ẩn? Cần ít nhất mấy lần đo?",
     "Two unknowns, so at least two pairs of U and I (hai ẩn, ít nhất hai cặp U, I)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn trong một phút."
    ]
   ],
   "tu": [
    [
     "old cell",
     "/əʊld sel/",
     "pin cũ"
    ],
    [
     "replace",
     "/rɪˈpleɪs/",
     "thay thế"
    ],
    [
     "unknown",
     "/ˌʌnˈnəʊn/",
     "ẩn số"
    ]
   ],
   "meo": "Theo khởi động của giáo án: chiếu video AI do thầy tạo, học sinh trả lời câu hỏi trong video (1.1.NC1b); nêu ví dụ pin cũ; gọi học sinh nhắc lại U = ℰ − Ir; đặt câu hỏi SGK tr.111. Câu mở đầu ghi theo giáo án (“suất điện động giảm, điện trở trong tăng”); trang lời giải vietjack chép là “suất điện động và điện trở trong giảm” – thầy so lại sách. Không có video: GV cầm pin cũ, pin mới, đo nhanh U khi hở mạch (gần bằng nhau) rồi hỏi “vậy pin cũ yếu ở đâu?”."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Làm sao biết pin còn tốt?",
    "en": "Period 1 · Activity 1. Warm-up: how can we tell if a battery is still good?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "SLOPE",
      "hang": [
       {
        "dap": "SWITCH",
        "vt": 0,
        "goiY": {
         "vi": "Công tắc K dùng để đóng, ngắt mạch (tiếng Anh).",
         "en": "The device K used to open and close the circuit."
        }
       },
       {
        "dap": "VOLTMETER",
        "vt": 2,
        "goiY": {
         "vi": "Dụng cụ đo hiệu điện thế, mắc song song (tiếng Anh).",
         "en": "The instrument that measures potential difference, connected in parallel."
        }
       },
       {
        "dap": "OHM",
        "vt": 0,
        "goiY": {
         "vi": "Đơn vị của điện trở (tiếng Anh).",
         "en": "The unit of resistance."
        }
       },
       {
        "dap": "PROTECTIVE",
        "vt": 0,
        "goiY": {
         "vi": "Điện trở bảo vệ R₀ là “… resistor”.",
         "en": "R₀ is called the … resistor."
        }
       },
       {
        "dap": "AMMETER",
        "vt": 3,
        "goiY": {
         "vi": "Dụng cụ đo cường độ dòng điện, mắc nối tiếp (tiếng Anh).",
         "en": "The instrument that measures current, connected in series."
        }
       }
      ],
      "loiKet": {
       "vi": "SLOPE – độ dốc. Hôm nay độ dốc của đồ thị U – I sẽ cho ta điện trở trong r của pin.",
       "en": "SLOPE – today the slope of the U–I graph will give us the internal resistance r of the cell."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with five rows.",
     "Chơi ô chữ năm hàng nhé."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword? What does it mean in Vietnamese?",
     "Từ khoá là gì? Nghĩa tiếng Việt là gì?",
     "SLOPE – độ dốc."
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
     "switch",
     "/swɪtʃ/",
     "công tắc"
    ],
    [
     "voltmeter",
     "/ˈvəʊltmiːtə(r)/",
     "vôn kế"
    ],
    [
     "ammeter",
     "/ˈæmiːtə(r)/",
     "ampe kế"
    ]
   ],
   "meo": "Ô chữ gọi tên các dụng cụ của bài. Hàng VOLTMETER: chữ thứ 3 (L); AMMETER: chữ thứ 4 (E); các hàng còn lại chữ đầu. Từ khoá SLOPE dẫn vào ý chính: r = − độ dốc của đồ thị U – I."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "U = ℰ − Ir: đồ thị U theo I là đường thẳng dốc xuống",
    "en": "U = ℰ − Ir: the graph of U against I is a straight line sloping downwards"
   },
   "khoi": [
    {
     "hinh": "vl11-bai26/do-thi-u-i.svg",
     "w": 800,
     "h": 380,
     "alt": "Đồ thị U theo I: các điểm thực nghiệm nằm gần một đường thẳng dốc xuống; kéo dài đường thẳng cắt trục U tại U₀ = ℰ; hai điểm M, N trên đường thẳng cho r = (U_M − U_N)/(I_N − I_M); trục U không bắt đầu từ 0",
     "chu": {
      "vi": "Đồ thị U – I (minh hoạ cách đọc ℰ và r, theo hướng dẫn SGK tr.112, Hình 26.3).",
      "en": "The U–I graph (how to read ℰ and r, as in the book, p.112, Figure 26.3)."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "So với y = ax + b: U = (−r)·I + ℰ ⇒ **ℰ = U₀** (giao điểm với trục U, I = 0) và **r = − độ dốc = (U_M − U_N)/(I_N − I_M)**.",
       "en": "Compare with y = ax + b: U = (−r)I + ℰ, so **ℰ = U₀** (the intercept on the U-axis, I = 0) and **r = minus the slope = (U_M − U_N)/(I_N − I_M)**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai pin có đồ thị U – I song song với nhau. Hai pin đó có",
       "en": "Two cells have parallel U–I graphs. The two cells have"
      },
      "chon": [
       {
        "vi": "cùng suất điện động",
        "en": "the same e.m.f."
       },
       {
        "vi": "cùng điện trở trong",
        "en": "the same internal resistance"
       },
       {
        "vi": "cùng ℰ và cùng r",
        "en": "the same ℰ and r"
       },
       {
        "vi": "điện trở trong bằng 0",
        "en": "zero internal resistance"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Hai đường thẳng song song có cùng độ dốc, mà độ dốc = −r ⇒ cùng r (ℰ có thể khác nhau).",
       "en": "Parallel lines have the same slope, and the slope is −r, so the cells have the same r (their ℰ may differ)."
      }
     }
    }
   ],
   "giang": [
    [
     "U equals epsilon minus I r. This is like y equals a x plus b.",
     "U = ℰ − Ir giống như y = ax + b."
    ],
    [
     "So the graph of U against I is a straight line sloping downwards.",
     "Vậy đồ thị U theo I là một đường thẳng dốc xuống."
    ],
    [
     "Where the line meets the U-axis, I is zero, so U equals the e.m.f.",
     "Tại chỗ đường thẳng cắt trục U, I bằng 0 nên U bằng suất điện động."
    ],
    [
     "The steeper the line, the larger the internal resistance.",
     "Đường thẳng càng dốc, điện trở trong càng lớn."
    ]
   ],
   "hoiGV": [
    [
     "In y = ax + b, what plays the role of a and b here?",
     "Trong y = ax + b, ở đây a và b là gì?",
     "a = −r (the slope), b = ℰ (the intercept) (a = −r, b = ℰ)."
    ],
    [
     "Why does the U-axis not start at zero?",
     "Vì sao trục U không bắt đầu từ 0?",
     "U changes only a little (about 0.1 V), so we zoom in to see the slope clearly (U thay đổi rất ít nên phóng to trục U)."
    ]
   ],
   "lenh": [
    [
     "Copy the two key formulas into your notebook.",
     "Chép hai công thức chính vào vở."
    ]
   ],
   "tu": [
    [
     "extend",
     "/ɪkˈstend/",
     "kéo dài"
    ],
    [
     "vertical axis",
     "/ˈvɜːtɪkl ˈæksɪs/",
     "trục tung"
    ],
    [
     "steep",
     "/stiːp/",
     "dốc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thảo luận nhóm, giải quyết vấn đề — Cơ sở lí thuyết theo trang tóm tắt (mục III) và câu c của Hoạt động tr.111 trong giáo án (đo U, I, vẽ đồ thị, ℰ = U₀ khi I = 0, chọn M, N xác định r). Kí hiệu hai điểm M, N theo SGK/tài liệu Bộ (trang tóm tắt dùng P, Q). Nhấn mạnh trục U nên chọn từ khoảng 1,2 V trở lên để thấy rõ độ dốc."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "I. Dụng cụ thí nghiệm",
    "en": "I. Apparatus"
   },
   "khoi": [
    {
     "hinh": "vl11-bai26/bo-dung-cu.svg",
     "w": 800,
     "h": 400,
     "alt": "Bộ dụng cụ: (1) hai pin 1,5 V (pin mới, pin cũ) trong đế pin, (2) biến trở con chạy 100 Ω, (3) hai đồng hồ đa năng hiện số đặt ở thang DCV và DCA, (4) dây nối, (5) công tắc K, (6) điện trở bảo vệ R₀, (7) bảng lắp mạch",
     "chu": {
      "vi": "Vẽ lại đơn giản theo Hình 26.1 SGK.",
      "en": "Simplified drawing after Figure 26.1."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi gợi mở (giáo án):** Dụng cụ nào đo được hiệu điện thế và cường độ dòng điện? Pin điện hoá cho hiệu điện thế và dòng điện nhỏ – nên chọn dụng cụ đo nào để số liệu chính xác hơn?",
      "en": "**Guiding questions (lesson plan):** Which instruments measure potential difference and current? A cell gives a small p.d. and a small current – which instruments give more accurate readings?"
     }
    }
   ],
   "giang": [
    [
     "Here is the apparatus: two dry cells, a variable resistor, two digital multimeters, wires, a switch, a protective resistor and a circuit board.",
     "Đây là dụng cụ: hai pin khô, một biến trở, hai đồng hồ đa năng hiện số, dây nối, công tắc, điện trở bảo vệ và bảng lắp mạch."
    ],
    [
     "One cell is old and one cell is new.",
     "Một pin cũ, một pin mới."
    ],
    [
     "Digital meters can show small changes, like one millivolt.",
     "Đồng hồ hiện số hiển thị được thay đổi nhỏ, cỡ một mi-li-vôn."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use digital multimeters, not old needle meters?",
     "Vì sao dùng đồng hồ hiện số mà không dùng đồng hồ kim?",
     "U changes only by millivolts; digital meters read 0.001 V and 0.1 mA clearly (U chỉ thay đổi cỡ mV; đồng hồ hiện số đọc rõ 0,001 V và 0,1 mA)."
    ],
    [
     "Why do we need two multimeters?",
     "Vì sao cần hai đồng hồ?",
     "One as a voltmeter, one as an ammeter, read at the same time (một làm vôn kế, một làm ampe kế, đọc cùng lúc)."
    ]
   ],
   "lenh": [
    [
     "Check that your group has all seven items.",
     "Kiểm tra nhóm có đủ bảy dụng cụ."
    ],
    [
     "Point to the variable resistor.",
     "Chỉ vào biến trở."
    ]
   ],
   "tu": [
    [
     "dry cell",
     "/ˌdraɪ ˈsel/",
     "pin khô"
    ],
    [
     "circuit board",
     "/ˈsɜːkɪt bɔːd/",
     "bảng lắp mạch"
    ],
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "dụng cụ thí nghiệm"
    ]
   ],
   "meo": "Danh sách 7 dụng cụ theo SGK tr.111 (Hình 26.1), giáo án HĐ1 và bản tiếng Anh của Bộ (I. Apparatus (1)–(7)); câu hỏi gợi mở theo giáo án. Hình vẽ lại đơn giản, số trên màn hình đồng hồ (1.376 V; 12.6 mA) là lần đo 1 của số liệu minh hoạ (slide 16). GV chuẩn bị pin cũ đã dùng gần hết (đo hở mạch khoảng 1,3–1,45 V) để kết quả khác rõ pin mới."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "Dùng đồng hồ đa năng hiện số làm vôn kế, ampe kế",
    "en": "Using a digital multimeter as a voltmeter and as an ammeter"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Dùng làm",
        "en": "Used as"
       },
       {
        "vi": "Vặn núm đến",
        "en": "Turn the dial to"
       },
       {
        "vi": "Que đo",
        "en": "Test leads"
       },
       {
        "vi": "Cách mắc",
        "en": "Connection"
       }
      ],
      "hang": [
       [
        {
         "vi": "Vôn kế",
         "en": "Voltmeter"
        },
        {
         "vi": "DCV, thang 2 V (hoặc 20 V)",
         "en": "DCV, 2 V range (or 20 V)"
        },
        {
         "vi": "Đỏ: VΩ · Đen: COM",
         "en": "Red: VΩ · Black: COM"
        },
        {
         "vi": "Song song, vào hai cực pin",
         "en": "In parallel, across the cell"
        }
       ],
       [
        {
         "vi": "Ampe kế",
         "en": "Ammeter"
        },
        {
         "vi": "DCA, thang 200 mA",
         "en": "DCA, 200 mA range"
        },
        {
         "vi": "Đỏ: mA · Đen: COM",
         "en": "Red: mA · Black: COM"
        },
        {
         "vi": "Nối tiếp trong mạch",
         "en": "In series in the circuit"
        }
       ],
       [
        {
         "vi": "Ôm kế",
         "en": "Ohmmeter"
        },
        {
         "vi": "Ω",
         "en": "Ω"
        },
        {
         "vi": "Đỏ: VΩ · Đen: COM",
         "en": "Red: VΩ · Black: COM"
        },
        {
         "vi": "Chỉ đo khi đã ngắt nguồn",
         "en": "Only with no source in that part"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Que đỏ vào cổng (+) của mạch: số đo âm nghĩa là mắc ngược cực.",
       "en": "Red lead to the (+) side: a negative reading means the leads are reversed."
      },
      {
       "vi": "**Không bao giờ** mắc đồng hồ đang ở thang mA (hoặc A) vào hai cực pin: ampe kế có điện trở rất nhỏ ⇒ đoản mạch, đứt cầu chì đồng hồ.",
       "en": "**Never** connect a meter on the mA (or A) range across a cell: an ammeter has a very small resistance, so it short-circuits the cell and blows the meter's fuse."
      },
      {
       "vi": "Thử: đo điện trở một đoạn dây dẫn bằng thang Ω (mạch không có nguồn).",
       "en": "Try it: measure the resistance of a wire with the Ω range (no source in the circuit)."
      }
     ]
    }
   ],
   "giang": [
    [
     "To use the multimeter as a voltmeter, turn the dial to DC volts.",
     "Để dùng làm vôn kế, vặn núm sang vôn một chiều."
    ],
    [
     "To use it as an ammeter, turn the dial to DC milliamps and move the red lead to the milliamp socket.",
     "Để dùng làm ampe kế, vặn núm sang mi-li-ampe một chiều và chuyển que đỏ sang cổng mA."
    ],
    [
     "Never put an ammeter across a cell.",
     "Không bao giờ mắc ampe kế vào hai cực pin."
    ]
   ],
   "hoiGV": [
    [
     "The largest current in this experiment is about 0.15 A. Which range do you choose?",
     "Dòng lớn nhất trong thí nghiệm khoảng 0,15 A. Em chọn thang nào?",
     "The 200 mA DC range (thang DCA 200 mA)."
    ],
    [
     "The voltmeter shows −1.52. What happened?",
     "Vôn kế chỉ −1,52. Chuyện gì xảy ra?",
     "The leads are reversed; swap them (mắc ngược cực, đổi hai que đo)."
    ]
   ],
   "lenh": [
    [
     "Turn the dial to the ohm range and measure the wire.",
     "Vặn núm sang thang ôm và đo đoạn dây."
    ],
    [
     "Switch off the meter after use.",
     "Tắt đồng hồ sau khi dùng."
    ]
   ],
   "tu": [
    [
     "dial",
     "/ˈdaɪəl/",
     "núm vặn"
    ],
    [
     "range",
     "/reɪndʒ/",
     "thang đo"
    ],
    [
     "socket",
     "/ˈsɒkɪt/",
     "cổng cắm"
    ],
    [
     "fuse",
     "/fjuːz/",
     "cầu chì"
    ]
   ],
   "meo": "Theo giáo án HĐ1: GV giới thiệu đồng hồ đo điện đa năng hiện số, chức năng, cách mắc để đo các đại lượng; hướng dẫn học sinh đo thử điện trở của dây dẫn. Tên cổng (VΩ, mA, COM) và thang đo theo loại đồng hồ thông dụng (DT-830, DT-9205…) – thầy chỉnh theo đồng hồ của trường. Dòng lớn nhất ước tính khi R = 0: I = ℰ/(R₀ + r) = 1,55/(10 + 0,5) ≈ 0,15 A < 200 mA (pin mới, R₀ = 10 Ω)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "II. Thiết kế phương án – thảo luận nhóm",
    "en": "II. Experimental design – group discussion"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "a) Có thể sử dụng đồng hồ đo điện đa năng để đo trực tiếp suất điện động và điện trở trong của nguồn điện không? Tại sao?",
       "en": "a) Can a digital multimeter be used to measure the e.m.f. and internal resistance of a cell directly? Explain your answer."
      },
      {
       "vi": "b) Để xác định suất điện động và điện trở trong của pin, cần đo các đại lượng nào?",
       "en": "b) To determine the e.m.f. and internal resistance of a cell, which physical quantities need to be measured?"
      },
      {
       "vi": "c) Thiết kế phương án thí nghiệm để đo suất điện động và điện trở trong của pin điện hoá.",
       "en": "c) Design an experiment to determine the e.m.f. and internal resistance of a dry cell."
      }
     ]
    },
    {
     "p": {
      "vi": "**Gợi ý:** vẽ sơ đồ mạch với các dụng cụ ở slide 8; chỉ rõ chỗ mắc vôn kế, ampe kế; nói cách thay đổi dòng điện; nói cách tính ℰ, r từ số đo.",
      "en": "**Hints:** draw a circuit with the apparatus on slide 8; show where the voltmeter and ammeter go; say how you will change the current; say how you will get ℰ and r from the readings."
     }
    }
   ],
   "giang": [
    [
     "Work in groups of five or six. Answer questions a, b and c.",
     "Làm việc nhóm năm, sáu bạn. Trả lời câu a, b và c."
    ],
    [
     "Then draw your circuit on the mini-board.",
     "Sau đó vẽ sơ đồ mạch lên bảng phụ."
    ],
    [
     "You have five minutes.",
     "Các em có năm phút."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the current when you make R smaller?",
     "Dòng điện thay đổi thế nào khi giảm R?",
     "It becomes larger (tăng): I = ℰ/(R + R₀ + r)."
    ],
    [
     "Is the voltmeter reading in an open circuit exactly ℰ?",
     "Số chỉ vôn kế khi mạch hở có đúng bằng ℰ không?",
     "Almost, but a tiny current flows through the voltmeter, so it is slightly less (gần bằng, hơi nhỏ hơn vì có dòng rất nhỏ qua vôn kế)."
    ]
   ],
   "lenh": [
    [
     "Write your group's answers on the mini-board.",
     "Viết câu trả lời của nhóm lên bảng phụ."
    ],
    [
     "One speaker from each group, please.",
     "Mỗi nhóm cử một bạn trình bày."
    ]
   ],
   "tu": [
    [
     "determine",
     "/dɪˈtɜːmɪn/",
     "xác định"
    ],
    [
     "directly",
     "/dəˈrektli/",
     "trực tiếp"
    ],
    [
     "mini-board",
     "/ˈmɪni bɔːd/",
     "bảng phụ"
    ]
   ],
   "meo": "Ba câu hỏi theo Hoạt động SGK tr.111 (giáo án HĐ2) và bản tiếng Anh của Bộ (II. Experimental Design a–c, giữ nguyên câu tiếng Anh). Giáo án: chia lớp 6–8 nhóm. Đáp án ở slide 11. Nhóm khá có thể tự đề xuất phương án hai lần đo (hệ hai phương trình) – để dành cho slide 18."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "Phương án đo và sơ đồ mạch điện",
    "en": "The method and the circuit"
   },
   "khoi": [
    {
     "hinh": "vl11-bai26/so-do-mach.svg",
     "w": 800,
     "h": 380,
     "alt": "Sơ đồ mạch: pin (ℰ, r) nối tiếp công tắc K, ampe kế A, biến trở R (0–100 Ω) và điện trở bảo vệ R₀; vôn kế V mắc vào hai cực của pin; dòng điện I đi ra từ cực dương của pin",
     "chu": {
      "vi": "Sơ đồ mạch đo ℰ và r (vẽ theo mô tả mạch của bài; Hình 26.2 SGK có thể xếp linh kiện khác thứ tự).",
      "en": "The circuit for measuring ℰ and r (drawn from the description; Figure 26.2 may show the parts in a different order)."
     }
    },
    {
     "ds": [
      {
       "vi": "**a)** ℰ: chỉ đo **gần đúng** bằng vôn kế mắc vào hai cực khi mạch hở (vẫn có dòng rất nhỏ qua vôn kế). r: **không** đo trực tiếp được – thang Ω dùng pin trong đồng hồ, chỉ đo đoạn mạch không có nguồn.",
       "en": "**a)** ℰ: only **approximately**, with a voltmeter across the cell in an open circuit (a tiny current still flows through the voltmeter). r: **cannot** be measured directly – the Ω range uses the meter's own cell and works only for a part of a circuit with no source."
      },
      {
       "vi": "**b)** Đo hiệu điện thế U giữa hai cực pin và cường độ dòng điện I qua pin, với nhiều giá trị của biến trở R.",
       "en": "**b)** Measure the terminal p.d. U and the current I through the cell for several values of the variable resistor R."
      },
      {
       "vi": "**c)** Mắc mạch như hình; giảm dần R để có 5 cặp (U, I); vẽ đồ thị U – I, ℰ = U₀, r từ hai điểm M, N. **R₀** giữ cho dòng điện không quá lớn khi R nhỏ, bảo vệ pin và đồng hồ.",
       "en": "**c)** Build the circuit shown; decrease R step by step to get five pairs (U, I); plot U against I, ℰ = U₀, r from two points M and N. **R₀** keeps the current from becoming too large when R is small, protecting the cell and the meters."
      }
     ]
    }
   ],
   "giang": [
    [
     "The cell, the switch, the ammeter, the variable resistor and R nought are in series.",
     "Pin, công tắc, ampe kế, biến trở và R₀ mắc nối tiếp."
    ],
    [
     "The voltmeter is connected across the cell, so it reads the terminal potential difference.",
     "Vôn kế mắc vào hai cực pin nên đo hiệu điện thế giữa hai cực."
    ],
    [
     "When we make R smaller, the current gets larger and U gets smaller.",
     "Khi giảm R, dòng điện tăng và U giảm."
    ]
   ],
   "hoiGV": [
    [
     "What would happen without R nought when R is set to zero?",
     "Nếu không có R₀ mà đặt R = 0 thì sao?",
     "Almost a short circuit: a very large current, the cell heats up and the meter fuse may blow (gần như đoản mạch: dòng rất lớn, pin nóng, có thể đứt cầu chì đồng hồ)."
    ],
    [
     "Which terminal of the ammeter is joined to the positive side of the cell?",
     "Cực nào của ampe kế nối về phía cực dương của pin?",
     "Its positive (red, mA) terminal (cực dương – que đỏ, cổng mA)."
    ]
   ],
   "lenh": [
    [
     "Copy the circuit into your notebook.",
     "Vẽ sơ đồ mạch vào vở."
    ],
    [
     "Compare it with your group's design.",
     "So sánh với phương án của nhóm."
    ]
   ],
   "tu": [
    [
     "in series",
     "/ɪn ˈsɪəriːz/",
     "mắc nối tiếp"
    ],
    [
     "across",
     "/əˈkrɒs/",
     "mắc vào hai đầu (song song)"
    ],
    [
     "protect",
     "/prəˈtekt/",
     "bảo vệ"
    ]
   ],
   "meo": "Đáp án a, b, c theo giáo án HĐ2 và trang tóm tắt; câu a bổ sung ý “gần đúng” cho ℰ (giáo án ghi “có thể đo trực tiếp suất điện động”). Sơ đồ: nguồn nối tiếp K, A, R, R₀; vôn kế mắc vào hai cực nguồn (mô tả của trang tóm tắt) – thầy so với Hình 26.2 SGK. Chiều dòng điện: ra từ cực dương (vạch dài) của pin; que đỏ của hai đồng hồ nối về phía cực dương."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "III. Tiến hành thí nghiệm – pin cũ trước, pin mới sau",
    "en": "III. Procedure – the old cell first, then the new cell"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**A. Với pin cũ** (SGK tr.112)",
         "en": "**A. Experiment using a used dry cell**"
        }
       },
       {
        "ds": [
         {
          "vi": "Bố trí thí nghiệm theo sơ đồ (slide 11).",
          "en": "Set up the circuit as shown on slide 11."
         },
         {
          "vi": "Điều chỉnh biến trở đến giá trị 100 Ω.",
          "en": "Adjust the variable resistor to 100 Ω."
         },
         {
          "vi": "Đóng khoá K, bật hai đồng hồ đo.",
          "en": "Close switch K and switch on the voltmeter and ammeter."
         },
         {
          "vi": "Ghi U và I vào Bảng 26.1. **Ngắt khoá K.**",
          "en": "Record U and I in Table 26.1. **Open switch K.**"
         },
         {
          "vi": "Lặp lại bước 2–4 thêm 4 lần, giảm dần R.",
          "en": "Repeat steps 2–4 four more times, gradually decreasing R."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Xử lí** (bước 6–10) và **B. Với pin mới**",
         "en": "**Processing** (steps 6–10) and **B. Using a new dry cell**"
        }
       },
       {
        "ds": [
         {
          "vi": "Vẽ các điểm (I trục hoành, U trục tung), vẽ đường thẳng đi gần nhất các điểm; kéo dài cắt trục U tại U₀ = ℰ.",
          "en": "Plot the points (I horizontal, U vertical) and draw the best-fit straight line; extend it to meet the U-axis at U₀ = ℰ."
         },
         {
          "vi": "Chọn hai điểm M, N trên đường thẳng, tính r; ước lượng sai số bằng đồ thị.",
          "en": "Choose two points M and N on the line and calculate r; estimate the uncertainty from the graph."
         },
         {
          "vi": "Thay pin mới, lặp lại, ghi Bảng 26.2.",
          "en": "Replace the used cell with the new cell, repeat and record in Table 26.2."
         }
        ]
       }
      ]
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**An toàn:** GV kiểm tra mạch trước khi đóng K; chỉ đóng K khi đọc số rồi ngắt ngay; không nối tắt hai cực pin; không để ampe kế mắc song song với pin.",
       "en": "**Safety:** T checks the circuit before K is closed; close K only while reading, then open it at once; never join the cell's terminals with a wire; never put the ammeter across the cell."
      }
     ]
    }
   ],
   "giang": [
    [
     "Listen to the steps. First the old cell, then the new cell.",
     "Nghe các bước. Pin cũ trước, pin mới sau."
    ],
    [
     "Adjust R. Close the switch. Read U and I. Open the switch. Then change R.",
     "Chỉnh R. Đóng khoá. Đọc U và I. Ngắt khoá. Rồi đổi R."
    ],
    [
     "Keep the switch closed for only a few seconds each time.",
     "Mỗi lần chỉ đóng khoá vài giây."
    ]
   ],
   "hoiGV": [
    [
     "Why do we open switch K after each reading?",
     "Vì sao ngắt khoá K sau mỗi lần đọc?",
     "So that the cell does not run down or warm up; ℰ and r stay the same (để pin không bị tiêu hao, nóng lên; ℰ và r không đổi)."
    ],
    [
     "In which order do we change R: up or down?",
     "Ta thay đổi R theo chiều nào?",
     "Down, from 100 Ω to smaller values, so I increases (giảm dần từ 100 Ω)."
    ]
   ],
   "lenh": [
    [
     "Put the steps in the right order with your partner.",
     "Cùng bạn sắp xếp các bước đúng thứ tự."
    ],
    [
     "Choose your roles: builder, voltmeter reader, ammeter reader, recorder.",
     "Chọn vai: người lắp mạch, người đọc vôn kế, người đọc ampe kế, người ghi số liệu."
    ]
   ],
   "tu": [
    [
     "procedure",
     "/prəˈsiːdʒə(r)/",
     "các bước tiến hành"
    ],
    [
     "adjust",
     "/əˈdʒʌst/",
     "điều chỉnh"
    ],
    [
     "gradually",
     "/ˈɡrædʒuəli/",
     "dần dần"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thực hành theo nhóm, phân vai; làm việc theo trạm — Các bước theo SGK tr.112 (giáo án HĐ3) và câu lệnh tiếng Anh nguyên văn trong bản của Bộ (III. Procedure A, B; bản của Bộ đánh số 10–19 do lỗi định dạng – bài giảng đánh lại 1–5). Lưu ý không đóng mạch lâu theo trang tóm tắt và Em có thể tr.113. Gợi ý giá trị R: 100; 70; 40; 20; 10 Ω. Hết tiết 1: phân vai, dặn tiết 2 vào đo ngay."
  },
  {
   "them": true,
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "Xem thí nghiệm thật và thử trên mạch ảo trước khi đo",
    "en": "Watch a real experiment and try a virtual circuit before you measure"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo điện trở trong của pin (Physics Online, thí nghiệm thật)",
          "en": "Working out internal resistance (Physics Online, a real practical)"
         },
         "yt": "vSHGgmUy7Vc",
         "nguon": "YouTube – kênh Physics Online, miễn phí",
         "ghi": {
          "vi": "Video thực hành A-level (Anh): mắc mạch có pin, biến trở, vôn kế, ampe kế, đo các cặp U, I và vẽ đồ thị để tìm ℰ và r. Thầy xem trước để chọn đoạn 1–2 phút; có thể tắt tiếng, thầy giảng song ngữ.",
          "en": "An A-level practical video (UK): a circuit with a cell, a variable resistor, a voltmeter and an ammeter; pairs of U and I are measured and plotted to find ℰ and r. Preview it and choose a 1–2 minute clip; the sound can be off."
         },
         "kiem": "14/12/2026: YouTube oEmbed (https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=vSHGgmUy7Vc&format=json) trả tiêu đề “Working Out Internal Resistance - A Level Physics Practical”, kênh Physics Online; chưa xem được nội dung video (trang YouTube chặn công cụ đọc) – thầy xem trước. Dự phòng: c7DPdOZxv6Y – “EMF & Internal resistance practical! (A-level Physics)”, kênh Captain Physics (oEmbed cùng ngày)",
         "ds": [
          {
           "vi": "Quan sát: vôn kế mắc vào đâu, ampe kế mắc thế nào?",
           "en": "Watch: where is the voltmeter connected? How is the ammeter connected?"
          },
          {
           "vi": "Khi giảm điện trở mạch ngoài, số chỉ vôn kế và ampe kế thay đổi thế nào?",
           "en": "When the external resistance decreases, how do the voltmeter and ammeter readings change?"
          },
          {
           "vi": "Họ đọc ℰ và r ở đâu trên đồ thị?",
           "en": "Where on the graph do they read ℰ and r?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mô phỏng PhET: Bộ lắp mạch điện một chiều",
          "en": "PhET simulation: Circuit Construction Kit: DC"
         },
         "url": "https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "ghi": {
          "vi": "Làm được trên điện thoại; có bản tiếng Việt (đổi locale=vi). Dùng để tập lắp mạch và kiểm tra cách xử lí số liệu (ℰ, r đã biết trước).",
          "en": "Works on phones; a Vietnamese version is available (locale=vi). Use it to practise the circuit and test the data processing (ℰ and r are known in advance)."
         },
         "kiem": "14/12/2026: tải trang bằng công cụ đọc web, tiêu đề “Circuit Construction Kit: DC”",
         "ds": [
          {
           "vi": "Màn hình Lab: pin, công tắc, ampe kế nối tiếp, điện trở 100 Ω (đổi giá trị được) và R₀ = 10 Ω; vôn kế vào hai cực pin. Đặt pin 1,5 V, điện trở trong khoảng 2 Ω (thanh điện trở của pin).",
           "en": "Lab screen: a battery, a switch, an ammeter in series, a 100 Ω resistor (its value can be changed) and R₀ = 10 Ω; the voltmeter across the battery. Set the battery to 1.5 V and its internal resistance to about 2 Ω (the battery resistance slider)."
          },
          {
           "vi": "Đổi R: 100; 70; 40; 20; 10 Ω, ghi U, I; vẽ đồ thị, tính ℰ, r rồi so với giá trị đã đặt.",
           "en": "Change R: 100, 70, 40, 20, 10 Ω and record U and I; plot the graph, find ℰ and r and compare them with the values you set."
          }
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First, watch a real practical from a school in England.",
     "Trước hết, xem một bài thực hành thật ở một trường bên Anh."
    ],
    [
     "Notice the order: change R, read the voltmeter and the ammeter, then plot.",
     "Chú ý thứ tự: đổi R, đọc vôn kế và ampe kế, rồi vẽ đồ thị."
    ],
    [
     "In the simulation we know the true values, so we can test our method.",
     "Trên mô phỏng ta biết trước giá trị thật nên có thể kiểm tra phương pháp."
    ]
   ],
   "hoiGV": [
    [
     "In the video, does the voltmeter reading go up or down as the current increases?",
     "Trong video, số chỉ vôn kế tăng hay giảm khi dòng điện tăng?",
     "Down (giảm), because U = ℰ − Ir."
    ],
    [
     "In PhET you set r = 2 Ω. Your graph gives 1.9 Ω. Is that good?",
     "Trên PhET đặt r = 2 Ω, đồ thị cho 1,9 Ω. Như vậy có tốt không?",
     "Yes, it is close (5% difference) (khá tốt, lệch 5%)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs: one student changes R, one records U and I.",
     "Làm theo cặp: một bạn đổi R, một bạn ghi U và I."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "slider",
     "/ˈslaɪdə(r)/",
     "thanh trượt"
    ],
    [
     "true value",
     "/truː ˈvæljuː/",
     "giá trị thật"
    ]
   ],
   "meo": "Slide thêm (1.1.NC1b – khai thác video; 5.3.NC1a – dùng mô phỏng tạo số liệu). Video vSHGgmUy7Vc chỉ kiểm tra được tiêu đề và kênh qua oEmbed (14/12/2026); thầy xem trước để chọn đoạn, hoặc dùng video dự phòng c7DPdOZxv6Y (Captain Physics). Tên thanh điện trở trong của pin trên PhET có thể khác giữa các phiên bản (Battery Resistance/Internal Resistance). Không có mạng: bỏ slide, GV làm mẫu đo 1–2 lần trên bộ dụng cụ thật."
  },
  {
   "phut": 14,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "Các nhóm đo và ghi Bảng 26.1 (pin cũ), Bảng 26.2 (pin mới)",
    "en": "Groups measure and fill in Table 26.1 (old cell) and Table 26.2 (new cell)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bảng 26.1 – Pin cũ**",
         "en": "**Table 26.1 – Old cell**"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "Lần",
           "en": "No."
          },
          {
           "vi": "R (Ω)",
           "en": "R (Ω)"
          },
          {
           "vi": "U (V)",
           "en": "U (V)"
          },
          {
           "vi": "I (mA)",
           "en": "I (mA)"
          }
         ],
         "hang": [
          [
           "1",
           "100",
           "…",
           "…"
          ],
          [
           "2",
           "…",
           "…",
           "…"
          ],
          [
           "3",
           "…",
           "…",
           "…"
          ],
          [
           "4",
           "…",
           "…",
           "…"
          ],
          [
           "5",
           "…",
           "…",
           "…"
          ]
         ]
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Bảng 26.2 – Pin mới**",
         "en": "**Table 26.2 – New cell**"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "Lần",
           "en": "No."
          },
          {
           "vi": "R (Ω)",
           "en": "R (Ω)"
          },
          {
           "vi": "U (V)",
           "en": "U (V)"
          },
          {
           "vi": "I (mA)",
           "en": "I (mA)"
          }
         ],
         "hang": [
          [
           "1",
           "100",
           "…",
           "…"
          ],
          [
           "2",
           "…",
           "…",
           "…"
          ],
          [
           "3",
           "…",
           "…",
           "…"
          ],
          [
           "4",
           "…",
           "…",
           "…"
          ],
          [
           "5",
           "…",
           "…",
           "…"
          ]
         ]
        }
       }
      ]
     ]
    },
    {
     "ds": [
      {
       "vi": "Ghi đủ các chữ số đồng hồ hiển thị (vd. 1,376 V; 12,6 mA); ghi cả số đo “lạ”, không sửa số.",
       "en": "Write all the digits the meter shows (e.g. 1.376 V; 12.6 mA); record strange readings too – never change a number."
      },
      {
       "vi": "Nhóm có máy: nhập ngay vào bảng tính (cột I đổi ra A) – xem slide 17.",
       "en": "Groups with a device: type the data into a spreadsheet at once (convert I into A) – see slide 17."
      }
     ]
    }
   ],
   "giang": [
    [
     "Now it's your turn. You have fourteen minutes for both cells.",
     "Đến lượt các em. Các em có mười bốn phút cho cả hai pin."
    ],
    [
     "Raise your hand when your circuit is ready. I will check it.",
     "Giơ tay khi lắp xong mạch. Thầy/cô sẽ kiểm tra."
    ],
    [
     "Close the switch, read, open the switch. Then change R.",
     "Đóng khoá, đọc số, ngắt khoá. Rồi đổi R."
    ]
   ],
   "hoiGV": [
    [
     "As R goes down, what happens to your readings?",
     "Khi R giảm, số đo của nhóm thay đổi thế nào?",
     "I goes up and U goes down (I tăng, U giảm)."
    ],
    [
     "Which cell gives the larger U for the same R?",
     "Với cùng R, pin nào cho U lớn hơn?",
     "Usually the new cell (thường là pin mới)."
    ]
   ],
   "lenh": [
    [
     "Start measuring now. Fourteen minutes!",
     "Bắt đầu đo. Mười bốn phút!"
    ],
    [
     "Change roles after the first cell.",
     "Đổi vai sau pin thứ nhất."
    ],
    [
     "Open the switch before you change R.",
     "Ngắt khoá trước khi đổi R."
    ]
   ],
   "tu": [
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số đo, số chỉ"
    ],
    [
     "milliamp",
     "/ˈmɪliæmp/",
     "mi-li-ampe"
    ],
    [
     "data table",
     "/ˈdeɪtə ˈteɪbl/",
     "bảng số liệu"
    ]
   ],
   "meo": "Bảng theo mẫu Bảng 26.1, 26.2 (giáo án ghi I (mA); bản của Bộ ghi I (A)) – ghi mA cho dễ đọc, đổi ra A khi tính. Năng lực số 5.3.NC1a, 1.3.NC1a: giáo án hướng dẫn nhập số liệu vào Excel/Google Sheets trên thiết bị cá nhân ngay khi đo. GV đi kiểm tra mạch từng nhóm trước khi đóng K. Phẩm chất trung thực: nộp bảng số liệu gốc cuối tiết. Pin cũ nên khác rõ pin mới; nếu hai pin cho số gần như nhau, GV cho nhóm đổi pin cũ khác."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Vẽ đồ thị, tính ℰ, r và ước lượng sai số bằng đồ thị",
    "en": "Plotting the graph, finding ℰ and r, estimating the uncertainty from the graph"
   },
   "khoi": [
    {
     "hinh": "vl11-bai26/sai-so.svg",
     "w": 800,
     "h": 380,
     "alt": "Đồ thị U – I của pin cũ (số liệu minh hoạ) với 5 ô sai số; đường khớp nhất r = 1,99 Ω, đường dốc nhất 2,10 Ω, đường ít dốc nhất 1,87 Ω vẫn đi qua mọi ô; Δr ≈ 0,1 Ω, Δℰ ≈ 0,004 V",
     "chu": {
      "vi": "Ước lượng sai số bằng đồ thị – pin cũ, số liệu minh hoạ (slide 16).",
      "en": "Estimating the uncertainty from the graph – old cell, sample data (slide 16)."
     }
    },
    {
     "ds": [
      {
       "vi": "Vẽ ô sai số quanh mỗi điểm (theo sai số của đồng hồ); vẽ **đường dốc nhất** và **đường ít dốc nhất** vẫn đi qua mọi ô.",
       "en": "Draw an error box around each point (from the meter errors); draw the **steepest** and the **least steep** lines that still pass through every box."
      },
      {
       "vi": "**Δr ≈ (r_max − r_min)/2**; **Δℰ ≈ (ℰ_max − ℰ_min)/2**; ghi **ℰ = ℰ̄ ± Δℰ**, **r = r̄ ± Δr** (sai số 1 chữ số có nghĩa).",
       "en": "**Δr ≈ (r_max − r_min)/2**; **Δℰ ≈ (ℰ_max − ℰ_min)/2**; write **ℰ = ℰ̄ ± Δℰ**, **r = r̄ ± Δr** (uncertainty to 1 significant figure)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Do not join the dots. Draw one straight line closest to all the points.",
     "Không nối các điểm. Vẽ một đường thẳng đi gần nhất tất cả các điểm."
    ],
    [
     "Then draw the steepest line and the least steep line that still pass through all the boxes.",
     "Rồi vẽ đường dốc nhất và đường ít dốc nhất vẫn đi qua mọi ô."
    ],
    [
     "Half the difference of their slopes is the uncertainty in r.",
     "Một nửa hiệu độ dốc của chúng là sai số của r."
    ]
   ],
   "hoiGV": [
    [
     "Why should M and N be far apart?",
     "Vì sao nên chọn M và N cách xa nhau?",
     "The differences U_M − U_N and I_N − I_M are larger, so the reading errors matter less (hiệu số lớn hơn nên sai số đọc ảnh hưởng ít hơn)."
    ],
    [
     "Steepest line 2.10 Ω, least steep line 1.87 Ω. What is Δr?",
     "Đường dốc nhất 2,10 Ω, ít dốc nhất 1,87 Ω. Δr bằng bao nhiêu?",
     "Δr ≈ (2.10 − 1.87)/2 ≈ 0.1 Ω."
    ]
   ],
   "lenh": [
    [
     "Use a sharp pencil and a ruler.",
     "Dùng bút chì nhọn và thước kẻ."
    ],
    [
     "Choose a scale so that the points fill most of the graph paper.",
     "Chọn tỉ lệ để các điểm chiếm gần hết tờ giấy kẻ ô."
    ]
   ],
   "tu": [
    [
     "error box",
     "/ˈerə(r) bɒks/",
     "ô sai số"
    ],
    [
     "steepest",
     "/ˈstiːpɪst/",
     "dốc nhất"
    ],
    [
     "significant figure",
     "/sɪɡˈnɪfɪkənt ˈfɪɡə(r)/",
     "chữ số có nghĩa"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Vẽ đồ thị, thảo luận nhóm; so sánh kết quả giữa các nhóm — Bước 6–10 SGK tr.112 (bước 10: ước lượng sai số bằng đồ thị). Cách ước lượng bằng đường dốc nhất/ít dốc nhất là cách làm thông dụng (bài giảng chọn); ô sai số minh hoạ ±0,3 mA, ±3 mV. Đã tính lại bằng chương trình: hai đường thẳng giới hạn qua mọi ô: r_max = 2,10 Ω (ℰ = 1,403 V), r_min = 1,87 Ω (ℰ = 1,396 V) ⇒ Δr = 0,115 ≈ 0,1 Ω; Δℰ = 0,0036 ≈ 0,004 V. Kết quả pin cũ: ℰ = 1,400 ± 0,004 V; r = 2,0 ± 0,1 Ω. Lớp đại trà có thể chỉ yêu cầu ℰ, r từ M, N và nêu nhận xét định tính về sai số."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Ví dụ xử lí kết quả (số liệu minh hoạ, R₀ = 10 Ω)",
    "en": "Worked example (sample data, R₀ = 10 Ω)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Lần",
        "en": "No."
       },
       {
        "vi": "R (Ω)",
        "en": "R (Ω)"
       },
       {
        "vi": "Pin cũ: U (V)",
        "en": "Old cell: U (V)"
       },
       {
        "vi": "Pin cũ: I (mA)",
        "en": "Old cell: I (mA)"
       },
       {
        "vi": "Pin mới: U (V)",
        "en": "New cell: U (V)"
       },
       {
        "vi": "Pin mới: I (mA)",
        "en": "New cell: I (mA)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "1,376",
         "en": "1.376"
        },
        {
         "vi": "12,6",
         "en": "12.6"
        },
        {
         "vi": "1,542",
         "en": "1.542"
        },
        {
         "vi": "14,0",
         "en": "14.0"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "70",
         "en": "70"
        },
        {
         "vi": "1,364",
         "en": "1.364"
        },
        {
         "vi": "17,0",
         "en": "17.0"
        },
        {
         "vi": "1,541",
         "en": "1.541"
        },
        {
         "vi": "19,4",
         "en": "19.4"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "1,348",
         "en": "1.348"
        },
        {
         "vi": "26,9",
         "en": "26.9"
        },
        {
         "vi": "1,535",
         "en": "1.535"
        },
        {
         "vi": "30,6",
         "en": "30.6"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "1,312",
         "en": "1.312"
        },
        {
         "vi": "44,0",
         "en": "44.0"
        },
        {
         "vi": "1,527",
         "en": "1.527"
        },
        {
         "vi": "50,9",
         "en": "50.9"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "1,274",
         "en": "1.274"
        },
        {
         "vi": "63,4",
         "en": "63.4"
        },
        {
         "vi": "1,511",
         "en": "1.511"
        },
        {
         "vi": "75,8",
         "en": "75.8"
        }
       ]
      ]
     }
    },
    {
     "hinh": "vl11-bai26/ket-qua.svg",
     "w": 800,
     "h": 380,
     "alt": "Đồ thị U – I của hai pin theo số liệu minh hoạ: pin mới (ô vuông) đường thẳng ít dốc, cắt trục U tại 1,550 V, r ≈ 0,50 Ω; pin cũ (hình tròn) đường thẳng thấp hơn và dốc hơn, cắt trục U tại 1,400 V, r ≈ 2,0 Ω",
     "chu": {
      "vi": "Đồ thị của hai pin (số liệu minh hoạ, đường hồi quy kéo dài đến I = 0).",
      "en": "Graphs of the two cells (sample data, best-fit lines extended to I = 0)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Pin cũ:** M (10 mA; 1,380 V), N (60 mA; 1,281 V) ⇒ r = (1,380 − 1,281)/(0,060 − 0,010) = 0,099/0,050 ≈ 2,0 Ω; ℰ = U₀ ≈ 1,380 + 0,010·1,98 = 1,400 V. **Kết quả: ℰ = 1,400 ± 0,004 V; r = 2,0 ± 0,1 Ω.**",
       "en": "**Old cell:** M (10 mA; 1.380 V), N (60 mA; 1.281 V), so r = (1.380 − 1.281)/(0.060 − 0.010) = 0.099/0.050 ≈ 2.0 Ω; ℰ = U₀ ≈ 1.380 + 0.010 × 1.98 = 1.400 V. **Result: ℰ = 1.400 ± 0.004 V; r = 2.0 ± 0.1 Ω.**"
      },
      {
       "vi": "**Pin mới:** M (10 mA; 1,545 V), N (70 mA; 1,515 V) ⇒ r = 0,030/0,060 = 0,50 Ω; ℰ ≈ 1,545 + 0,010·0,50 = 1,550 V. **Kết quả: ℰ = 1,550 ± 0,004 V; r = 0,50 ± 0,08 Ω.**",
       "en": "**New cell:** M (10 mA; 1.545 V), N (70 mA; 1.515 V), so r = 0.030/0.060 = 0.50 Ω; ℰ ≈ 1.545 + 0.010 × 0.50 = 1.550 V. **Result: ℰ = 1.550 ± 0.004 V; r = 0.50 ± 0.08 Ω.**"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kiểm tra số liệu: ở lần đo 3 của pin cũ, tỉ số U/I gần bằng",
       "en": "Check the data: in reading 3 of the old cell, U/I is close to"
      },
      "chon": [
       {
        "vi": "40 Ω = R",
        "en": "40 Ω = R"
       },
       {
        "vi": "50 Ω = R + R₀",
        "en": "50 Ω = R + R₀"
       },
       {
        "vi": "2 Ω = r",
        "en": "2 Ω = r"
       },
       {
        "vi": "52 Ω = R + R₀ + r",
        "en": "52 Ω = R + R₀ + r"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "U/I = 1,348/0,0269 ≈ 50,1 Ω = R + R₀: vôn kế đo hiệu điện thế giữa hai cực pin, cũng là hiệu điện thế trên toàn mạch ngoài (R + R₀, bỏ qua điện trở ampe kế).",
       "en": "U/I = 1.348/0.0269 ≈ 50.1 Ω = R + R₀: the voltmeter reads the p.d. across the cell, which is also the p.d. across the whole external circuit (R + R₀, ignoring the ammeter)."
      }
     }
    }
   ],
   "giang": [
    [
     "Here is an example with sample data for both cells.",
     "Đây là ví dụ với số liệu minh hoạ cho cả hai pin."
    ],
    [
     "The new cell's line is higher and flatter. The old cell's line is lower and steeper.",
     "Đường của pin mới cao hơn và thoải hơn. Đường của pin cũ thấp hơn và dốc hơn."
    ],
    [
     "Remember to change milliamps into amps before you calculate r.",
     "Nhớ đổi mi-li-ampe sang ampe trước khi tính r."
    ]
   ],
   "hoiGV": [
    [
     "Read the old cell's result aloud in English.",
     "Đọc kết quả của pin cũ bằng tiếng Anh.",
     "Epsilon equals one point four zero zero plus or minus nought point nought nought four volts; r equals two point nought plus or minus nought point one ohms."
    ],
    [
     "How many times larger is r of the old cell?",
     "r của pin cũ lớn gấp mấy lần pin mới?",
     "About 4 times (2.0/0.50 = 4) (khoảng 4 lần)."
    ]
   ],
   "lenh": [
    [
     "Now process your own data in the same way.",
     "Giờ xử lí số liệu của nhóm theo cách tương tự."
    ]
   ],
   "tu": [
    [
     "sample data",
     "/ˈsɑːmpl ˈdeɪtə/",
     "số liệu minh hoạ"
    ],
    [
     "convert",
     "/kənˈvɜːt/",
     "đổi (đơn vị)"
    ],
    [
     "flatter",
     "/ˈflætə(r)/",
     "thoải hơn"
    ]
   ],
   "meo": "SỐ LIỆU MINH HOẠ do bài giảng tự tạo (không phải số liệu SGK; giáo án có bảng ví dụ nhưng số liệu không nhất quán nên không dùng). Tạo theo ℰ, r của ví dụ trang tóm tắt (pin cũ 1,40 V – 2,0 Ω; pin mới 1,55 V – 0,5 Ω), R₀ = 10 Ω, thêm nhiễu nhỏ; U/I ≈ R + R₀ (110; 80; 50; 30; 20 Ω). Hồi quy (tính lại): pin cũ ℰ = 1,4000 V, r = 1,988 Ω; pin mới ℰ = 1,5503 V, r = 0,5005 Ω. M, N đọc trên đường hồi quy (U tại 10 mA: 1,3801 V và 1,5453 V; tại 60 mA: 1,2807 V; tại 70 mA: 1,5153 V). Sai số bằng đồ thị (ô ±0,3 mA, ±3 mV): pin mới r từ 0,42 đến 0,58 Ω, ℰ từ 1,546 đến 1,553 V."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Bảng tính tự động tính ℰ, r và sai số – kiểm tra máy và AI",
    "en": "A spreadsheet calculates ℰ, r and their uncertainties – checking the computer and AI"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**1.3.NC1a – Bảng tính** (pin cũ; cột D = I đổi ra A):",
         "en": "**1.3.NC1a – Spreadsheet** (old cell; column D = I in A):"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "A: Lần",
           "en": "A: No."
          },
          {
           "vi": "B: R (Ω)",
           "en": "B: R (Ω)"
          },
          {
           "vi": "C: U (V)",
           "en": "C: U (V)"
          },
          {
           "vi": "D: I (A)",
           "en": "D: I (A)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "100",
            "en": "100"
           },
           {
            "vi": "1,376",
            "en": "1.376"
           },
           {
            "vi": "0,0126",
            "en": "0.0126"
           }
          ],
          [
           {
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           }
          ],
          [
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "10",
            "en": "10"
           },
           {
            "vi": "1,274",
            "en": "1.274"
           },
           {
            "vi": "0,0634",
            "en": "0.0634"
           }
          ]
         ]
        }
       },
       {
        "ds": [
         {
          "vi": "r: =-SLOPE(C2:C6,D2:D6) → 1,99 Ω",
          "en": "r: =-SLOPE(C2:C6,D2:D6) → 1.99 Ω"
         },
         {
          "vi": "ℰ: =INTERCEPT(C2:C6,D2:D6) → 1,400 V",
          "en": "ℰ: =INTERCEPT(C2:C6,D2:D6) → 1.400 V"
         },
         {
          "vi": "Δr: =INDEX(LINEST(C2:C6,D2:D6,TRUE,TRUE),2,1) → 0,04 Ω; Δℰ: thay 2,1 bằng 2,2 → 0,002 V",
          "en": "Δr: =INDEX(LINEST(C2:C6,D2:D6,TRUE,TRUE),2,1) → 0.04 Ω; Δℰ: change 2,1 into 2,2 → 0.002 V"
         },
         {
          "vi": "**5.3.NC1a – Biểu đồ:** chọn cột D, C → biểu đồ phân tán → thêm đường xu hướng tuyến tính, hiện phương trình: y = −1,988x + 1,400.",
          "en": "**5.3.NC1a – Chart:** select columns D and C → scatter chart → add a linear trendline and show its equation: y = −1.988x + 1.400."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**AI là trợ lí – em là người kiểm tra:**",
         "en": "**AI is the assistant – you are the checker:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Có thể hỏi chatbot: “Viết công thức Excel tính độ dốc và tung độ gốc”, hoặc dán bảng số liệu nhờ tính ℰ, r.",
          "en": "You may ask a chatbot: “Write the Excel formulas for the slope and the intercept”, or paste the table and ask for ℰ and r."
         },
         {
          "vi": "**Kiểm tra 1 – Đơn vị:** I nhập bằng mA thì độ dốc nhỏ đi 1 000 lần (r ra 0,002 Ω là sai).",
          "en": "**Check 1 – Units:** if I is entered in mA, the slope is 1000 times too small (r = 0.002 Ω is wrong)."
         },
         {
          "vi": "**Kiểm tra 2 – Hợp lí:** ℰ phải lớn hơn mọi giá trị U đo được và gần số chỉ vôn kế khi hở mạch; r > 0.",
          "en": "**Check 2 – Common sense:** ℰ must be larger than every measured U and close to the open-circuit reading; r > 0."
         },
         {
          "vi": "**Kiểm tra 3 – Đồ thị:** so với ℰ, r đọc trên đồ thị vẽ tay; lệch nhiều thì tìm lỗi nhập số.",
          "en": "**Check 3 – Graph:** compare with ℰ and r from your hand-drawn graph; if they differ a lot, look for a typing error."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Type your data into the spreadsheet. Change milliamps into amps in column D.",
     "Nhập số liệu vào bảng tính. Đổi mi-li-ampe sang ampe ở cột D."
    ],
    [
     "The SLOPE function gives minus r. The INTERCEPT function gives the e.m.f.",
     "Hàm SLOPE cho −r. Hàm INTERCEPT cho suất điện động."
    ],
    [
     "A chatbot can help with formulas, but you must check its answer.",
     "Chatbot có thể giúp viết công thức nhưng các em phải kiểm tra câu trả lời."
    ]
   ],
   "hoiGV": [
    [
     "Why do we put a minus sign in front of SLOPE?",
     "Vì sao đặt dấu trừ trước SLOPE?",
     "The slope of the U–I graph is −r, so r = −slope (độ dốc bằng −r)."
    ],
    [
     "A chatbot says ℰ = 1.20 V for the old cell. Is that possible?",
     "Chatbot nói ℰ của pin cũ là 1,20 V. Có thể không?",
     "No: every measured U (up to 1.376 V) must be less than ℰ (không: mọi U đo được đều phải nhỏ hơn ℰ)."
    ]
   ],
   "lenh": [
    [
     "Type the formulas and compare with your graph.",
     "Gõ công thức và so sánh với đồ thị của nhóm."
    ],
    [
     "Save your file and share it with your teacher.",
     "Lưu tệp và chia sẻ cho thầy/cô."
    ]
   ],
   "tu": [
    [
     "function",
     "/ˈfʌŋkʃn/",
     "hàm (bảng tính)"
    ],
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ],
    [
     "scatter chart",
     "/ˈskætə tʃɑːt/",
     "biểu đồ phân tán"
    ]
   ],
   "meo": "Hoạt động năng lực số theo PPCT (1.3.NC1a: “Sử dụng bảng tính số để nhập, tính toán tự động các giá trị trung bình và sai số thực nghiệm”) và giáo án (5.3.NC1a: nhập Excel/Google Sheets, dùng lệnh tính và tính năng vẽ biểu đồ). Đường hồi quy là “giá trị trung bình” của các điểm; sai số của bảng tính (LINEST) là sai số chuẩn thống kê, thường nhỏ hơn sai số ước lượng bằng đồ thị (slide 15) – lớp đại trà chỉ cần SLOPE, INTERCEPT. Đã tính lại với số liệu pin cũ: −SLOPE = 1,988 Ω; INTERCEPT = 1,4000 V; sai số chuẩn 0,040 Ω và 0,0015 V. Máy cài tiếng Việt có thể dùng dấu “;” thay “,” trong công thức. Làm được khi không có mạng: Excel/LibreOffice offline, hoặc máy tính cầm tay chế độ hồi quy (REG/STAT). Câu chatbot là tình huống giả định để luyện kiểm tra, không trích từ một chatbot cụ thể."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Nhận xét, đánh giá kết quả – đề xuất phương án khác",
    "en": "Evaluating the results – suggesting another method"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**1. Nhận xét đồ thị (SGK tr.113):** với cả pin cũ và pin mới, đồ thị U theo I là **đường thẳng dốc xuống**: I tăng thì U giảm (U = ℰ − Ir). Đồ thị pin cũ **thấp hơn** (ℰ nhỏ hơn) và **dốc hơn** (r lớn hơn).",
       "en": "**1. The graphs (p.113):** for both cells the U–I graph is a **straight line sloping downwards**: as I increases, U decreases (U = ℰ − Ir). The old cell's line is **lower** (smaller ℰ) and **steeper** (larger r)."
      },
      {
       "vi": "**2. Phương án khác:** chỉ cần hai lần đo với hai giá trị R: U₁ = ℰ − I₁r và U₂ = ℰ − I₂r ⇒ **r = (U₁ − U₂)/(I₂ − I₁)**, ℰ = U₁ + I₁r. Nhanh hơn nhưng kém chính xác hơn vẽ đồ thị nhiều điểm.",
       "en": "**2. Another method:** only two readings with two values of R: U₁ = ℰ − I₁r and U₂ = ℰ − I₂r, so **r = (U₁ − U₂)/(I₂ − I₁)**, ℰ = U₁ + I₁r. It is quicker but less accurate than a many-point graph."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một trang lời giải trên mạng viết: “Đồ thị là đường thẳng, U và I tỉ lệ thuận với nhau.” Nhận định nào đúng?",
       "en": "An answer website says: “The graph is a straight line, so U is directly proportional to I.” Which statement is correct?"
      },
      "chon": [
       {
        "vi": "Đúng, vì đồ thị là đường thẳng",
        "en": "Correct, because the graph is a straight line"
       },
       {
        "vi": "Sai: U giảm khi I tăng và đồ thị không đi qua gốc toạ độ, nên U không tỉ lệ thuận với I",
        "en": "Wrong: U decreases as I increases and the line does not pass through the origin, so U is not proportional to I"
       },
       {
        "vi": "Đúng với pin mới, sai với pin cũ",
        "en": "Correct for the new cell, wrong for the old cell"
       },
       {
        "vi": "Sai, vì U tỉ lệ nghịch với I",
        "en": "Wrong, because U is inversely proportional to I"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "U = ℰ − Ir là hàm bậc nhất có hệ số góc âm: không đi qua gốc toạ độ nên không tỉ lệ thuận; cũng không tỉ lệ nghịch (UI không bằng hằng số). Thông tin trên mạng (hay của AI) cũng cần kiểm tra bằng công thức.",
       "en": "U = ℰ − Ir is a linear function with a negative slope: it does not pass through the origin, so it is not direct proportion; it is not inverse proportion either (UI is not constant). Information online (or from AI) must be checked with the formula too."
      }
     }
    }
   ],
   "giang": [
    [
     "Compare the two graphs. Which one is lower? Which one is steeper?",
     "So sánh hai đồ thị. Đường nào thấp hơn? Đường nào dốc hơn?"
    ],
    [
     "A straight line does not always mean direct proportion.",
     "Đường thẳng không phải lúc nào cũng là tỉ lệ thuận."
    ],
    [
     "Direct proportion needs a line through the origin.",
     "Tỉ lệ thuận cần đường thẳng đi qua gốc toạ độ."
    ]
   ],
   "hoiGV": [
    [
     "Which graph belongs to the old cell? How do you know?",
     "Đồ thị nào của pin cũ? Vì sao em biết?",
     "The lower and steeper one: smaller ℰ, larger r (đường thấp hơn và dốc hơn)."
    ],
    [
     "Why is a five-point graph better than two readings?",
     "Vì sao đồ thị 5 điểm tốt hơn hai lần đo?",
     "Random errors partly cancel; we can spot a bad reading (sai số ngẫu nhiên bù trừ một phần; phát hiện được số đo hỏng)."
    ]
   ],
   "lenh": [
    [
     "Discuss questions 1 and 2 in your group.",
     "Thảo luận câu 1 và 2 trong nhóm."
    ]
   ],
   "tu": [
    [
     "directly proportional",
     "/dəˌrektli prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "origin",
     "/ˈɒrɪdʒɪn/",
     "gốc toạ độ"
    ],
    [
     "accurate",
     "/ˈækjərət/",
     "chính xác"
    ]
   ],
   "meo": "Hoạt động SGK tr.113 (giáo án HĐ4): 1. Nhận xét dạng đồ thị và mối quan hệ U, I với pin cũ, pin mới; 2. Phương án khác – theo giáo án: lập hệ U₁ = ξ − I₁r, U₂ = ξ − I₂r. Câu hỏi nhanh dùng lời giải của vietjack (ghi “U và I tỉ lệ thuận” – sai) để luyện đánh giá độ tin cậy của thông tin số (1.1.NC1b). Bài tập hai lần đo: phiếu bài tập (1,40 V – 0,20 A; 1,25 V – 0,50 A → 0,50 Ω; 1,50 V)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Báo cáo thực hành",
    "en": "The lab report"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mục đích; cơ sở lí thuyết (U = ℰ − Ir; ℰ = U₀; r = − độ dốc).",
       "en": "Aim; theory (U = ℰ − Ir; ℰ = U₀; r = minus the slope)."
      },
      {
       "vi": "Dụng cụ; sơ đồ mạch; các bước tiến hành.",
       "en": "Apparatus; circuit diagram; procedure."
      },
      {
       "vi": "Bảng 26.1, 26.2; hai đồ thị U – I trên giấy kẻ ô (hoặc biểu đồ bảng tính).",
       "en": "Tables 26.1 and 26.2; two U–I graphs on graph paper (or spreadsheet charts)."
      },
      {
       "vi": "Kết quả: ℰ = … ± … V; r = … ± … Ω cho mỗi pin.",
       "en": "Results: ℰ = … ± … V; r = … ± … Ω for each cell."
      },
      {
       "vi": "Nhận xét: so sánh pin cũ – pin mới; nguyên nhân sai số (pin nóng lên khi đóng mạch lâu, đọc số khi số nhảy, điện trở dây nối và tiếp xúc, sai số đồng hồ); đề xuất cải tiến.",
       "en": "Evaluation: compare the old and new cells; sources of error (the cell warming up, reading a changing display, the resistance of wires and contacts, meter errors); improvements."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Mẫu câu nhận xét: “The old cell has a smaller e.m.f. and a larger internal resistance than the new cell.” · “The main source of error was …”",
      "en": "Sentence frames: “The old cell has a smaller e.m.f. and a larger internal resistance than the new cell.” · “The main source of error was …”"
     }
    }
   ],
   "giang": [
    [
     "Each group writes one lab report.",
     "Mỗi nhóm viết một báo cáo thực hành."
    ],
    [
     "In the evaluation, compare the two cells and give the main source of error.",
     "Trong phần nhận xét, so sánh hai pin và nêu nguyên nhân sai số chính."
    ]
   ],
   "hoiGV": [
    [
     "What was the main source of error in your group?",
     "Nguyên nhân sai số chính của nhóm em là gì?",
     "E.g. the display kept changing; the switch stayed closed too long (vd. số nhảy; đóng khoá quá lâu)."
    ],
    [
     "How could you improve the experiment?",
     "Có thể cải tiến thí nghiệm thế nào?",
     "More readings, a wider range of current, close K only briefly, a data logger (đo nhiều điểm hơn, khoảng dòng rộng hơn, đóng K thật nhanh, dùng bộ thu thập số liệu)."
    ]
   ],
   "lenh": [
    [
     "Write the evaluation in English if you can.",
     "Viết phần nhận xét bằng tiếng Anh nếu có thể."
    ],
    [
     "Hand in your raw data with the report.",
     "Nộp kèm bảng số liệu gốc."
    ]
   ],
   "tu": [
    [
     "lab report",
     "/læb rɪˈpɔːt/",
     "báo cáo thực hành"
    ],
    [
     "source of error",
     "/sɔːs əv ˈerə(r)/",
     "nguyên nhân sai số"
    ],
    [
     "improvement",
     "/ɪmˈpruːvmənt/",
     "cải tiến"
    ]
   ],
   "meo": "Giáo án HĐ4: “GV yêu cầu HS viết báo cáo thí nghiệm”. Thầy phát mẫu báo cáo thực hành của trường (bài giảng không kèm liên kết). Lớp khá (Mức 3 CLIL): viết phần nhận xét bằng tiếng Anh. Thiếu giờ: thu bảng số liệu gốc, giao hoàn thiện báo cáo ở nhà (slide 24)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3.1. Luyện tập",
    "en": "Period 2 · Activity 3.1. Practice"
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
         "vi": "Trong mạch đo ℰ và r, ampe kế được mắc",
         "en": "In the circuit for measuring ℰ and r, the ammeter is connected"
        },
        "chon": [
         "song song với pin / in parallel with the cell",
         "nối tiếp với pin / in series with the cell",
         "song song với R₀ / in parallel with R₀",
         "vào hai cực vôn kế / across the voltmeter"
        ],
        "dung": 1,
        "dap": {
         "vi": "Ampe kế mắc nối tiếp để đo dòng điện qua pin.",
         "en": "The ammeter is in series so that it measures the current through the cell."
        }
       },
       {
        "cau": {
         "vi": "Đồ thị U – I của một pin cắt trục U tại 1,48 V. Suất điện động của pin là",
         "en": "The U–I graph of a cell meets the U-axis at 1.48 V. The e.m.f. of the cell is"
        },
        "chon": [
         "0 V",
         "1,48 V / 1.48 V",
         "nhỏ hơn 1,48 V / less than 1.48 V",
         "chưa đủ dữ kiện / not enough data"
        ],
        "dung": 1,
        "dap": {
         "vi": "Tại I = 0: U = ℰ ⇒ ℰ = U₀ = 1,48 V.",
         "en": "At I = 0, U = ℰ, so ℰ = U₀ = 1.48 V."
        }
       },
       {
        "cau": {
         "vi": "Hai điểm trên đồ thị: M (10 mA; 1,48 V), N (50 mA; 1,40 V). Điện trở trong của pin là",
         "en": "Two points on the graph: M (10 mA; 1.48 V) and N (50 mA; 1.40 V). The internal resistance is"
        },
        "chon": [
         "0,002 Ω / 0.002 Ω",
         "0,5 Ω / 0.5 Ω",
         "2 Ω",
         "8 Ω"
        ],
        "dung": 2,
        "dap": {
         "vi": "r = (1,48 − 1,40)/(0,050 − 0,010) = 0,08/0,04 = 2 Ω. (0,002 Ω là đáp số khi quên đổi mA sang A.)",
         "en": "r = (1.48 − 1.40)/(0.050 − 0.010) = 0.08/0.04 = 2 Ω. (0.002 Ω comes from forgetting to change mA into A.)"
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
         "vi": "Điện trở bảo vệ R₀ trong mạch có tác dụng",
         "en": "The protective resistor R₀ in the circuit"
        },
        "chon": [
         "làm tăng suất điện động / increases the e.m.f.",
         "giữ cho dòng điện không quá lớn khi R nhỏ / keeps the current from becoming too large when R is small",
         "đo điện trở trong / measures the internal resistance",
         "làm vôn kế chỉ đúng ℰ / makes the voltmeter read exactly ℰ"
        ],
        "dung": 1,
        "dap": {
         "vi": "R₀ giới hạn dòng điện, bảo vệ pin và đồng hồ đo khi biến trở ở giá trị nhỏ.",
         "en": "R₀ limits the current and protects the cell and meters when the variable resistor is small."
        }
       },
       {
        "cau": {
         "vi": "Dòng điện trong thí nghiệm khoảng 10–150 mA. Đặt đồng hồ dùng làm ampe kế ở thang",
         "en": "The current in the experiment is about 10–150 mA. Set the multimeter used as an ammeter to the range"
        },
        "chon": [
         "DCV 2 V",
         "DCA 20 mA",
         "DCA 200 mA",
         "Ω 200"
        ],
        "dung": 2,
        "dap": {
         "vi": "Thang DCA 200 mA đo được tới 200 mA; thang 20 mA quá nhỏ, DCV và Ω không đo dòng điện.",
         "en": "The 200 mA DC range reads up to 200 mA; the 20 mA range is too small, and DCV and Ω do not measure current."
        }
       },
       {
        "cau": {
         "vi": "Lần 1: U₁ = 1,40 V, I₁ = 0,20 A; lần 2: U₂ = 1,25 V, I₂ = 0,50 A. Suất điện động của pin là",
         "en": "Reading 1: U₁ = 1.40 V, I₁ = 0.20 A; reading 2: U₂ = 1.25 V, I₂ = 0.50 A. The e.m.f. of the cell is"
        },
        "chon": [
         "1,25 V / 1.25 V",
         "1,40 V / 1.40 V",
         "1,50 V / 1.50 V",
         "1,65 V / 1.65 V"
        ],
        "dung": 2,
        "dap": {
         "vi": "r = (1,40 − 1,25)/(0,50 − 0,20) = 0,5 Ω; ℰ = 1,40 + 0,20·0,5 = 1,50 V.",
         "en": "r = (1.40 − 1.25)/(0.50 − 0.20) = 0.5 Ω; ℰ = 1.40 + 0.20 × 0.5 = 1.50 V."
        }
       },
       {
        "cau": {
         "vi": "So với đồ thị U – I của pin mới, đồ thị của pin cũ cùng loại",
         "en": "Compared with the U–I graph of a new cell, the graph of an old cell of the same type is"
        },
        "chon": [
         "cao hơn và ít dốc hơn / higher and less steep",
         "thấp hơn và dốc hơn / lower and steeper",
         "trùng nhau / the same",
         "đi lên / sloping upwards"
        ],
        "dung": 1,
        "dap": {
         "vi": "Pin cũ có ℰ nhỏ hơn (cắt trục U thấp hơn) và r lớn hơn (dốc hơn).",
         "en": "An old cell has a smaller ℰ (meets the U-axis lower) and a larger r (steeper)."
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
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D — Câu hỏi do bài giảng soạn theo nội dung bài (giáo án không có quiz cho bài này). Đã tính lại: hộp 3 – 2 Ω (bẫy 0,002 Ω khi quên đổi mA); hộp 7 – r = 0,5 Ω, ℰ = 1,50 V; hộp 6 – dòng lớn nhất ≈ 0,15 A nên chọn 200 mA."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em có thể – Em có biết (SGK tr.113)",
    "en": "You can – Did you know (p.113)"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Em có thể:** Giải thích tại sao trong khi tiến hành thí nghiệm không nên đóng mạch điện trong thời gian dài. → Pin liên tục cung cấp dòng điện nên tiêu hao năng lượng và nóng lên; ℰ và r thay đổi ngay trong lúc đo, kết quả kém chính xác (và pin nhanh hết).",
      "en": "**You can:** Explain why the circuit should not be closed for a long time during the experiment. → The cell supplies a current all the time, so it loses energy and warms up; ℰ and r change during the measurement and the results are less accurate (and the cell runs down)."
     }
    },
    {
     "p": {
      "vi": "**Em có biết:** Pin lithium-ion (điện thoại, máy tính, xe điện) nhẹ, lưu trữ nhiều năng lượng, sạc nhanh, sạc được nhiều lần. Mỗi pin khoảng 3,2 V, ghép thành bộ 48 V, 60 V, 72 V… ⇒ bộ 48 V cần 48/3,2 = **15 pin** mắc nối tiếp.",
      "en": "**Did you know:** Lithium-ion cells (phones, laptops, electric vehicles) are light, store a lot of energy, charge quickly and can be recharged many times. Each cell is about 3.2 V, combined into 48 V, 60 V, 72 V… packs, so a 48 V pack needs 48/3.2 = **15 cells** in series."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Mắc lần lượt pin cũ (ℰ = 1,40 V; r = 2,0 Ω) và pin mới (ℰ = 1,55 V; r = 0,50 Ω) với bóng đèn R = 5,0 Ω. Hiệu điện thế trên đèn lần lượt là",
       "en": "The old cell (ℰ = 1.40 V; r = 2.0 Ω) and then the new cell (ℰ = 1.55 V; r = 0.50 Ω) are connected to a bulb with R = 5.0 Ω. The p.d. across the bulb is"
      },
      "chon": [
       {
        "vi": "1,40 V và 1,55 V",
        "en": "1.40 V and 1.55 V"
       },
       {
        "vi": "1,00 V và 1,41 V",
        "en": "1.00 V and 1.41 V"
       },
       {
        "vi": "0,20 V và 0,28 V",
        "en": "0.20 V and 0.28 V"
       },
       {
        "vi": "1,41 V và 1,00 V",
        "en": "1.41 V and 1.00 V"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Pin cũ: I = 1,40/(5,0 + 2,0) = 0,20 A, U = 0,20·5,0 = 1,00 V (P = 0,20 W). Pin mới: I = 1,55/5,5 ≈ 0,28 A, U ≈ 1,41 V (P ≈ 0,40 W). Đèn dùng pin cũ sáng yếu hơn hẳn dù ℰ chỉ kém 0,15 V – do r lớn.",
       "en": "Old cell: I = 1.40/(5.0 + 2.0) = 0.20 A, U = 0.20 × 5.0 = 1.00 V (P = 0.20 W). New cell: I = 1.55/5.5 ≈ 0.28 A, U ≈ 1.41 V (P ≈ 0.40 W). The bulb is much dimmer with the old cell although ℰ is only 0.15 V lower – because r is large."
      }
     }
    }
   ],
   "giang": [
    [
     "Why should we open the switch quickly after each reading?",
     "Vì sao phải ngắt khoá ngay sau mỗi lần đọc?"
    ],
    [
     "An electric motorbike battery is many lithium-ion cells in series.",
     "Acquy xe máy điện gồm nhiều pin lithium-ion mắc nối tiếp."
    ],
    [
     "With the old cell, the bulb gets only half the power.",
     "Với pin cũ, bóng đèn chỉ nhận được một nửa công suất."
    ]
   ],
   "hoiGV": [
    [
     "How many 3.2 V cells make a 72 V pack? Is that a whole number?",
     "Bao nhiêu pin 3,2 V tạo bộ 72 V? Có phải số nguyên không?",
     "72/3.2 = 22.5 – not whole, so real packs use cells of a slightly different voltage or a nominal value (không nguyên: bộ thật dùng pin có điện áp danh định khác một chút)."
    ],
    [
     "Why is the bulb dim with the old cell?",
     "Vì sao đèn sáng yếu khi dùng pin cũ?",
     "Its large r takes a big share of the e.m.f.: Ir = 0.40 V (r lớn chiếm nhiều suất điện động: Ir = 0,40 V)."
    ]
   ],
   "lenh": [
    [
     "Work alone, then compare with your partner.",
     "Làm cá nhân, rồi so với bạn."
    ]
   ],
   "tu": [
    [
     "lithium-ion",
     "/ˈlɪθiəm ˈaɪən/",
     "li-ti – ion"
    ],
    [
     "battery pack",
     "/ˈbætri pæk/",
     "bộ pin"
    ],
    [
     "dim",
     "/dɪm/",
     "sáng yếu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Giới thiệu sản phẩm, nhận xét theo bảng kiểm — Em có thể tr.113 theo giáo án (luyện tập – vận dụng) và trang tóm tắt; Em có biết tr.113 (pin lithium-ion, khoảng 3,2 V mỗi pin, bộ 48 V, 60 V, 72 V) lấy theo trang tóm tắt – chưa đối chiếu được trang sách. Câu bóng đèn do bài giảng soạn từ số liệu minh hoạ; đã tính: 0,20 A – 1,00 V – 0,20 W; 0,2818 A – 1,409 V – 0,397 W; 15 pin; 72/3,2 = 22,5."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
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
        "vi": "Trong mạch đo, ampe kế mắc nối tiếp với pin, vôn kế mắc vào hai cực pin.",
        "en": "In the circuit, the ammeter is in series with the cell and the voltmeter is across the cell.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Có thể đo điện trở trong của pin bằng thang Ω của đồng hồ đa năng.",
        "en": "The internal resistance of a cell can be measured with the Ω range of a multimeter.",
        "dung": false,
        "giai": {
         "vi": "Sai. Thang Ω chỉ dùng cho đoạn mạch không có nguồn.",
         "en": "False. The Ω range works only for a part of a circuit with no source."
        }
       },
       {
        "vi": "Đồ thị U theo I của pin là đường thẳng đi lên.",
        "en": "The U–I graph of a cell is a straight line sloping upwards.",
        "dung": false,
        "giai": {
         "vi": "Sai. U = ℰ − Ir: đường thẳng dốc xuống.",
         "en": "False. U = ℰ − Ir: the line slopes downwards."
        }
       },
       {
        "vi": "Giao điểm của đồ thị U – I với trục U cho biết suất điện động.",
        "en": "The intercept of the U–I graph on the U-axis gives the e.m.f.",
        "dung": true,
        "giai": {
         "vi": "Đúng: I = 0 thì U = ℰ.",
         "en": "True: when I = 0, U = ℰ."
        }
       },
       {
        "vi": "Đồ thị càng dốc thì điện trở trong càng lớn.",
        "en": "The steeper the graph, the larger the internal resistance.",
        "dung": true,
        "giai": {
         "vi": "Đúng: độ dốc = −r.",
         "en": "True: the slope is −r."
        }
       },
       {
        "vi": "Nên đóng khoá K suốt thời gian đo cho số liệu ổn định.",
        "en": "Switch K should stay closed during the whole experiment to keep the readings steady.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chỉ đóng K khi đọc số; đóng lâu pin nóng lên, ℰ và r thay đổi.",
         "en": "False. Close K only while reading; otherwise the cell warms up and ℰ and r change."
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
     "Why can't the ohm range measure r?",
     "Vì sao thang ôm không đo được r?",
     "The cell's own e.m.f. disturbs the meter's current; the Ω range needs a circuit with no source (suất điện động của pin làm sai dòng điện của đồng hồ)."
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
    ]
   ],
   "meo": "Slide thêm. Câu 2, 3, 6 khắc sâu ba sai lầm hay gặp (đo r bằng thang Ω; nghĩ U tăng theo I; đóng mạch liên tục). Thiếu giờ: giao về nhà."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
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
        "electromotive force",
        "suất điện động"
       ],
       [
        "internal resistance",
        "điện trở trong"
       ],
       [
        "electrochemical cell",
        "pin điện hoá"
       ],
       [
        "variable resistor",
        "biến trở"
       ],
       [
        "protective resistor",
        "điện trở bảo vệ"
       ],
       [
        "digital multimeter",
        "đồng hồ đa năng hiện số"
       ],
       [
        "terminal potential difference",
        "hiệu điện thế giữa hai cực nguồn"
       ],
       [
        "best-fit line",
        "đường thẳng đi gần nhất các điểm"
       ],
       [
        "intercept",
        "giao điểm với trục"
       ],
       [
        "slope",
        "độ dốc"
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
     "What do the intercept and the slope of the U–I graph tell us?",
     "Giao điểm với trục U và độ dốc của đồ thị U – I cho biết gì?",
     "The intercept is ℰ; minus the slope is r (giao điểm là ℰ; − độ dốc là r)."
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
   "meo": "Theo tài liệu tập huấn: kiểm tra nhanh từ vựng cuối bài – 10 cặp đúng bảng từ ở slide 4 (tự soạn). Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we have learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Mạch đo: pin – K – ampe kế – biến trở R – R₀ nối tiếp; vôn kế vào hai cực pin; **R₀** giới hạn dòng điện.",
       "en": "Circuit: cell – K – ammeter – variable resistor R – R₀ in series; voltmeter across the cell; **R₀** limits the current."
      },
      {
       "vi": "**U = ℰ − Ir**: đồ thị U – I là đường thẳng dốc xuống; **ℰ = U₀** (giao với trục U); **r = (U_M − U_N)/(I_N − I_M)**.",
       "en": "**U = ℰ − Ir**: the U–I graph is a straight line sloping downwards; **ℰ = U₀** (the intercept on the U-axis); **r = (U_M − U_N)/(I_N − I_M)**."
      },
      {
       "vi": "Chỉ đóng K khi đọc số; ước lượng sai số bằng đường dốc nhất/ít dốc nhất; pin cũ: ℰ nhỏ hơn, r lớn hơn.",
       "en": "Close K only while reading; estimate uncertainties with the steepest and least steep lines; an old cell has a smaller ℰ and a larger r."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Hoàn thiện báo cáo thực hành (đồ thị, kết quả có sai số, nhận xét); nộp buổi sau.",
       "en": "Finish the lab report (graphs, results with uncertainties, evaluation); hand it in next lesson."
      },
      {
       "vi": "Làm phiếu bài tập và bài tập Sách bài tập Vật lí 11 Bài 26.",
       "en": "Do the worksheet and the Physics 11 workbook exercises for Lesson 26."
      },
      {
       "vi": "**PhET (5.3.NC1a):** đặt pin 1,5 V, r = 1 Ω; đo 5 cặp U, I; tìm ℰ, r bằng bảng tính và so với giá trị đã đặt.",
       "en": "**PhET (5.3.NC1a):** set a 1.5 V battery with r = 1 Ω; measure five pairs of U and I; find ℰ and r with a spreadsheet and compare them with the set values."
      },
      {
       "vi": "Chuẩn bị ôn tập chương IV. Dòng điện. Mạch điện.",
       "en": "Get ready for the review of Chapter IV. Electric current. Circuits."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Let's sum up: measure U and I, plot the graph, read the intercept and the slope.",
     "Cùng tổng kết: đo U và I, vẽ đồ thị, đọc giao điểm và độ dốc."
    ],
    [
     "Finish your lab report at home.",
     "Về nhà hoàn thiện báo cáo thực hành."
    ]
   ],
   "hoiGV": [
    [
     "Two points (20 mA; 1.46 V) and (60 mA; 1.38 V). Find r and ℰ.",
     "Hai điểm (20 mA; 1,46 V) và (60 mA; 1,38 V). Tìm r và ℰ.",
     "r = 0.08/0.04 = 2.0 Ω; ℰ = 1.46 + 0.020 × 2.0 = 1.50 V."
    ]
   ],
   "lenh": [
    [
     "Answer the exit ticket on a small piece of paper.",
     "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
    ],
    [
     "Take the cells out and switch off the meters.",
     "Tháo pin ra và tắt đồng hồ."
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
   "meo": "Tổng kết theo SGK tr.111–113 và trang tóm tắt; hướng dẫn về nhà theo giáo án (xem lại bài 26, sách bài tập) và PPCT (tuần 34: ôn tập kiểm tra cuối kì II). Phiếu ra lớp (khbd.clil.danhGia.exit): đọc ℰ ở đâu; (20 mA; 1,46 V), (60 mA; 1,38 V) → 2,0 Ω; 1,50 V; một câu tiếng Anh về R₀."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở buổi ôn tập chương IV. Dòng điện. Mạch điện.",
      "en": "See you in the Chapter IV review: electric current and circuits."
     }
    }
   ],
   "giang": [
    [
     "Thank you for your hard work in the lab today. Goodbye, class!",
     "Cảm ơn các em đã làm việc chăm chỉ trong phòng thực hành hôm nay. Chào cả lớp!"
    ]
   ],
   "lenh": [
    [
     "Please tidy your bench and put the cells back in the box.",
     "Các em dọn bàn và để pin lại vào hộp."
    ]
   ]
  }
 ]
};
