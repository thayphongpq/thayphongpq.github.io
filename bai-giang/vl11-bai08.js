/* Bài giảng song ngữ – Vật lí 11 – Chương II. Sóng – Bài 8. Mô tả sóng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 8. Mô tả sóng.pptx" (Drive id 1L5Fsy1qal-UttPyWCtnn0hWEsiMv4bsG, 4,7 MB, đọc được chữ):
     mục tiêu; 3 mục I. Thí nghiệm tạo sóng mặt nước, II. Giải thích sự tạo thành sóng, III. Các đại lượng đặc trưng của sóng;
     câu hỏi Hình 8.1 (nguồn sóng, phương truyền sóng, miếng xốp); điểm cùng pha – ngược pha – vuông pha; định nghĩa sóng cơ;
     hai nguyên nhân tạo sóng; sự lệch pha (Hình 8.2); làm việc nhóm 4 nhóm (biên độ – bước sóng; chu kì – tần số; tần số góc – tốc độ;
     cường độ sóng); sơ đồ tổng kết; 6 câu trắc nghiệm luyện tập; bài vận dụng con thuyền (SGK Câu 1 tr.35); dặn dò Ôn – Luyện – Rèn.
   - SGK Vật lí 11, Bài 8 tr.32–36 (đọc chữ OCR từ Drive id 1MzUrVuGA6sJMMV1xMQB6477GnX3UMOIN): Hình 8.1 kênh tạo sóng, Hình 8.2
     quá trình truyền sóng, Hình 8.3 đồ thị (u – x), định nghĩa các đại lượng, I = E/(S·Δt), Em có biết, câu hỏi đề xuất cách đo trên hồ,
     bài tập 1–3, Em đã học, Em có thể.
   - Phụ lục III Vật lí 11: Bài 8 – 2 tiết, Tuần 9, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính); năng lực số
     1.3.NC1b (tổ chức dữ liệu bước sóng, biên độ, tần số), 3.1.NC1a (tạo nội dung số: vẽ đồ thị hình sin, sơ đồ sóng),
     5.2.NC1c (tuỳ chỉnh thông số phần mềm mô phỏng sóng); mục tiêu AI: nhận diện mẫu (pattern recognition) đồ thị sóng hình sin,
     tự động xác định đặc trưng của sóng; khung 3439: NLc (dùng công cụ AI/mô phỏng tự xác định bước sóng, biên độ; so với đọc đồ thị
     thủ công), NLd (cấu trúc hệ thống AI mô phỏng sóng: đầu vào – mô hình – hiển thị).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11, "Lesson 8 – Describing waves": bảng từ vựng,
     Summary, Worksheet 8 (ví dụ mẫu + 5 bài) → slide 4, khbd.clil.
   - Trang tóm tắt bai/vl11-b08-mo-ta-song.json (tên tiếng Anh "Lesson 8. Describing waves", thuật ngữ, ví dụ).
   - Hình: dùng lại ../bai/hinh/vl11-b08-buoc-song.svg (đồ thị u – x); hình mới trong vl11-bai08/: thi-nghiem-song-nuoc.svg (Hình 8.1 vẽ lại),
     lan-truyen-song.svg (Hình 8.2 vẽ lại, tính điểm theo u = A sin(ωt − 2πx/λ)), do-thi-u-t.svg (màn hình dao động kí), ai-nhan-dien-song.svg.
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - PPT slide 1–2 còn chữ của tệp mẫu gốc ("Trung Tâm GDNN - GDTX Bình Tân, GV: Võ Hoàng Anh Tuấn", "Nhà thơ Nguyễn Khuyến…",
     "NOTE: To change images…") → bỏ, thầy nên xoá trong tệp PPT.
   - PPT Câu 5 (bước sóng) có HAI đáp án đúng (A và B đều là định nghĩa trong SGK) → bài giảng sửa phương án B thành
     "quãng đường sóng truyền được trong hai chu kì" để chỉ còn A đúng.
   - PPT Câu 4 phương án A "3.108 m/s" mất số mũ (3·10⁸ m/s) và âm không truyền được trong chân không → giữ là phương án sai, viết lại số mũ.
     Câu 2 phương án A "Rắn, khí nà lỏng" → sửa chính tả "và". Câu 3 hỏi "cường độ âm" (Bài 9/10) → đổi thành "cường độ sóng" cho đúng bài.
   - PPT nhóm 3 "Tần số góc ω" không có trong SGK Bài 8 → chỉ nhắc ω = 2πf như kiến thức Bài 2, không thêm mục riêng.
   - Tài liệu tập huấn: hàng "wave speed" trong bảng bị lệch cột (in "wave speed | wave speed (v)" rồi "tốc độ sóng" ở hàng dưới) và
     "wavelength ()" mất kí hiệu → bài giảng ghép lại "wave speed (v) – tốc độ truyền sóng" và "wavelength (λ)". Các công thức trong
     Summary/Worked example bị mất → dựng lại: λ = vT = v/f; T = 1/f = 0.040 s; v = 0.080 × 25 = 2.0 m/s.
   - SGK Câu 2 (Hình 8.4, đồ thị u – t trên dao động kí): chữ OCR không cho biết một chu kì chiếm mấy ô → bài giảng VẼ LẠI hình minh hoạ
     (một chu kì = 5 ô = 5 ms → f = 200 Hz). THẦY ĐỐI CHIẾU số ô trong Hình 8.4 SGK in; nếu khác thì sửa đáp số slide 20.
   - Định nghĩa sóng cơ theo SGK (Em đã học): "những biến dạng cơ lan truyền trong môi trường đàn hồi" (PPT cũng ghi vậy).
   - Câu hỏi Hình 8.2d (SGK): đáp án do bài giảng tự viết (SGK không có đáp án): M, N lệch pha π/2; N, P lệch pha π/2; M, P ngược pha;
     O và Q (cách nhau λ) đồng pha.
   - Mọi đáp số đã tính lại: con thuyền T = 40/24 ≈ 1,67 s, v = 2 m/s, λ ≈ 3,33 m, A = 12 cm; phao 10 lần/18 s → T = 2 s, v = 1 m/s;
     440 Hz → λ ≈ 0,77 m; Worksheet 8: 16 000 Hz; 96 m/s; 2,0 Hz – 0,50 s – 1,2 m; 0,25 s – 2,4 m/s – 5,0 cm – 0,60 m; I = 6/(2·3) = 1 W/m².
   - Thí nghiệm: PhET "Wave on a String" và "Waves Intro" (kiểm tra 14/12/2026). Không dùng video bài giảng của người khác.
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,77), tiếng Anh dùng dấu chấm (0.77).
   Soạn 14/12/2026 theo hướng dẫn chung bài giảng VL11 (cấu trúc như VL10/VL12): 24 slide, 2 tiết (tiết 1: slide 1–11, tiết 2: slide 12–24). */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (16'), HĐ2.2. (23'), HĐ2.3. (14'), HĐ3.1. (18'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai08",
 "tomTat": "../#/bai/bai-8-mo-ta-song",
 "tieuDe": {
  "vi": "Bài 8. Mô tả sóng",
  "en": "Lesson 8. Describing waves"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 9 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET Wave on a String, Waves Intro.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulations Wave on a String and Waves Intro."
    },
    {
     "vi": "Bộ thí nghiệm tạo sóng mặt nước (kênh tạo sóng, Hình 8.1) nếu trường có; hoặc chậu nước, miếng xốp nhỏ, que gõ nhịp.",
     "en": "A water-wave channel (Figure 8.1) if the school has one; or a basin of water, a small piece of foam and a stick to tap the water."
    },
    {
     "vi": "Một sợi dây mềm dài 3–4 m (hoặc lò xo mềm) để học sinh rung tạo sóng; phiếu học tập 4 nhóm; phiếu từ vựng.",
     "en": "A soft rope 3–4 m long (or a slinky) for students to make waves; worksheets for 4 groups; the vocabulary list."
    },
    {
     "vi": "Tệp bảng tính mẫu (cột x, u; biểu đồ đường) cho hoạt động năng lực số; bản in bảng số liệu (x, u) cho lớp không có máy.",
     "en": "A sample spreadsheet (columns x, u; line chart) for the digital task; a printed (x, u) data table for classes without computers."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay.",
     "en": "Physics 11 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 1–3 (biên độ, chu kì, tần số, pha, độ lệch pha của dao động điều hoà); đọc trước SGK tr.32–36.",
     "en": "Review Lessons 1–3 (amplitude, period, frequency, phase, phase difference in SHM); read pages 32–36."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính) nếu có.",
     "en": "One phone or computer per group with a spreadsheet app if possible."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm trình bày 2 phút bằng tiếng Anh cách đo chu kì, bước sóng, tốc độ sóng trên mặt hồ (slide 20) và làm toàn bộ Worksheet 8. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – each group gives a 2-minute English talk on how to measure the period, wavelength and wave speed on a lake (slide 20) and does the whole Worksheet 8. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 8 – Describing waves, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); hàng wave speed bị lệch cột và kí hiệu λ bị mất trong tài liệu đã được ghép lại; phiên âm do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "wave",
     "am": "/weɪv/",
     "nghia": "sóng",
     "cau": "Water waves transfer energy across the surface of the water."
    },
    {
     "tu": "mechanical wave",
     "am": "/məˈkænɪkl weɪv/",
     "nghia": "sóng cơ",
     "cau": "Sound is an example of a mechanical wave."
    },
    {
     "tu": "medium",
     "am": "/ˈmiːdiəm/",
     "nghia": "môi trường",
     "cau": "Water is the medium through which water waves propagate."
    },
    {
     "tu": "propagation",
     "am": "/ˌprɒpəˈɡeɪʃn/",
     "nghia": "lan truyền",
     "cau": "The propagation of the wave can be observed across the water surface."
    },
    {
     "tu": "crest",
     "am": "/krest/",
     "nghia": "đỉnh sóng",
     "cau": "The distance between two consecutive crests is one wavelength."
    },
    {
     "tu": "trough",
     "am": "/trɒf/",
     "nghia": "hõm sóng (đáy sóng)",
     "cau": "The trough is halfway between two neighbouring crests."
    },
    {
     "tu": "wavelength (λ)",
     "am": "/ˈweɪvleŋθ/",
     "nghia": "bước sóng",
     "cau": "The wavelength is measured from one crest to the next crest."
    },
    {
     "tu": "period (T)",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The wave has a period of 0.20 s."
    },
    {
     "tu": "wave speed (v)",
     "am": "/weɪv spiːd/",
     "nghia": "tốc độ truyền sóng",
     "cau": "The wave speed depends on the properties of the medium."
    },
    {
     "tu": "wave intensity",
     "am": "/weɪv ɪnˈtensəti/",
     "nghia": "cường độ sóng",
     "cau": "The wave intensity decreases as the wave spreads out from the source."
    },
    {
     "tu": "phase difference",
     "am": "/feɪz ˈdɪfrəns/",
     "nghia": "độ lệch pha",
     "cau": "Two points one wavelength apart have zero phase difference and oscillate in phase."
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
       "The wavelength is the distance the wave travels in one period.",
       "Wave intensity is the energy carried per unit time through a unit area perpendicular to the direction of travel."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hiện tượng quan sát được",
       "en": "Describing what we observe"
      },
      "mau": [
       "The cork only bobs up and down; it does not move away with the wave.",
       "The ripples spread out from the source."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc đồ thị u – x",
       "en": "Reading a u–x graph"
      },
      "mau": [
       "The amplitude is the maximum displacement from the equilibrium position.",
       "The distance between two neighbouring crests is one wavelength."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "Lambda equals v times T, so the wavelength is … metres.",
       "The wave speed is … metres per second."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu bằng tiếng Anh khi mô tả miếng xốp trong thí nghiệm, nêu định nghĩa sóng cơ, đọc đồ thị u – x, đọc công thức λ = vT, báo cáo số đo trong mô phỏng, giải thích cách đo sóng trên mặt hồ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the cork in the experiment, define a mechanical wave, read a u–x graph, read the formula lambda equals v T, report their simulation readings, explain how to measure waves on a lake and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Sóng cơ; nguồn sóng, môi trường, phương truyền sóng; hai nguyên nhân tạo sóng; sự lệch pha giữa các phần tử; đồ thị (u – x); biên độ, chu kì, tần số, tốc độ truyền sóng, bước sóng, cường độ sóng; λ = vT = v/f; I = E/(S·Δt).",
     "en": "Mechanical waves; the source, the medium and the direction of travel; two causes of a wave; the phase difference between particles; the u–x graph; amplitude, period, frequency, wave speed, wavelength, intensity; λ = vT = v/f; I = E/(SΔt)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thí nghiệm, đọc đồ thị, định nghĩa đại lượng và báo cáo kết quả trong làm việc nhóm, mô phỏng và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe the experiment, read graphs, define quantities and report results in group work, the simulation and the games."
    },
    "cognition": {
     "vi": "Từ quan sát (miếng xốp chỉ nhấp nhô) đến khái quát định nghĩa; suy luận độ lệch pha theo khoảng cách (λ/4 → π/2); rút ra λ = vT từ định nghĩa tốc độ; thiết kế phương án đo sóng trên mặt hồ; so sánh cách AI tìm đỉnh sóng với đọc đồ thị thủ công.",
     "en": "From observation (the cork only bobs) to a general definition; reasoning about the phase difference from distance (λ/4 gives π/2); deriving λ = vT from the definition of speed; planning how to measure waves on a lake; comparing how AI finds crests with reading a graph by hand."
    },
    "culture": {
     "vi": "Sóng biển, sóng trên mặt hồ, phao câu cá; sóng âm của đàn guitar; sóng thần và hệ thống cảnh báo sớm – gần gũi với học sinh vùng biển Phú Quốc.",
     "en": "Sea waves, ripples on a lake, fishing floats; sound waves from a guitar; tsunamis and early-warning systems – familiar to students living by the sea in Phu Quoc."
    }
   },
   "phieu": {
    "tomTat": [
     "A mechanical wave is a mechanical disturbance (oscillation) that travels through an elastic medium. The particles of the medium only oscillate about their equilibrium positions; the wave carries energy, not matter.",
     "The wave speed is the speed at which the disturbance propagates through the medium. It depends on the properties of the medium.",
     "The relationship between wavelength λ, period T, frequency f and wave speed v is: λ = vT = v/f.",
     "The phase difference between particles oscillating along the direction of wave propagation determines the shape of the wave. Two points one wavelength apart oscillate in phase."
    ],
    "viDu": {
     "de": "An oscillator is used to generate a transverse wave on a stretched string. The wavelength of the wave is 8.0 cm when the frequency of the oscillator is 25 Hz. Calculate: a) the period of the wave; b) the speed of the wave.",
     "buoc": [
      "Step 1 – Write the known values: λ = 8.0 cm = 0.080 m (convert to SI units), f = 25 Hz. Unknown: T and v.",
      "Step 2 – a) The period is the reciprocal of the frequency: T = 1/f = 1/25 = 0.040 s.",
      "Step 3 – b) The wave speed is given by v = λf = 0.080 × 25 = 2.0 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which statement about a mechanical wave travelling on water is correct?",
      "chon": [
       "The water particles move away from the source with the wave.",
       "The water particles only oscillate about their equilibrium positions.",
       "The wave can travel through a vacuum.",
       "The wave carries matter but not energy."
      ],
      "dung": 1,
      "dap": "B. The particles only oscillate in place; the wave carries energy (and the state of oscillation), not matter."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "crest",
        "đỉnh sóng"
       ],
       [
        "trough",
        "hõm sóng"
       ],
       [
        "wavelength",
        "bước sóng"
       ],
       [
        "medium",
        "môi trường"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ]
      ],
      "dap": "1 – đỉnh sóng; 2 – hõm sóng; 3 – bước sóng; 4 – môi trường; 5 – độ lệch pha."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The wavelength is the distance the wave travels in one ______. Two neighbouring crests are separated by one ______. The wave speed depends on the properties of the ______.",
      "dap": "period; wavelength; medium."
     },
     {
      "loai": "tinh",
      "de": "Sound is a mechanical wave that can be transmitted through a solid. Calculate the frequency of a sound wave with a wavelength of 0.40 m travelling through aluminium at a speed of 6400 m/s.",
      "dap": "f = v/λ = 6400/0.40 = 16 000 Hz."
     },
     {
      "loai": "tinh",
      "de": "A guitar string vibrates with a frequency of 80 Hz. Calculate the speed of the transverse waves on the guitar string if the wavelength is 1.20 m.",
      "dap": "v = λf = 1.20 × 80 = 96 m/s."
     },
     {
      "loai": "tinh",
      "de": "On a calm lake, a person rocks a boat to generate water waves. The boat completes 24 oscillations in 40 s. Each oscillation produces a wave crest that is 12 cm above the undisturbed water surface. A wave crest reaches the shore, which is 10 m from the boat, after 5 s. Determine: a) the period of the boat's oscillation; b) the speed of the wave; c) the wavelength; d) the amplitude.",
      "dap": "a) T = 40/24 ≈ 1.67 s. b) v = 10/5 = 2 m/s. c) λ = vT = 2 × 1.67 ≈ 3.33 m. d) A = 12 cm."
     },
     {
      "loai": "tinh",
      "de": "A wave generator produces 30 oscillations in 15 s. The waves travel along the surface of water at a speed of 2.4 m/s. Calculate: a) the frequency; b) the period; c) the wavelength of the waves.",
      "dap": "a) f = 30/15 = 2.0 Hz. b) T = 1/f = 0.50 s. c) λ = v/f = 2.4/2.0 = 1.2 m."
     },
     {
      "loai": "tinh",
      "de": "A vibrating source produces water waves with an amplitude of 5.0 cm. The source oscillates at a frequency of 4.0 Hz, and the waves have a wavelength of 0.60 m. Calculate: a) the period; b) the wave speed; c) the maximum displacement of a particle from its equilibrium position; d) the distance travelled by the wave during one period.",
      "dap": "a) T = 1/4.0 = 0.25 s. b) v = λf = 0.60 × 4.0 = 2.4 m/s. c) 5.0 cm (the amplitude). d) 0.60 m (one wavelength)."
     },
     {
      "loai": "dungSai",
      "de": "A sine wave on water has a frequency of 2.0 Hz and a wavelength of 0.50 m.",
      "y": [
       {
        "en": "The period of the wave is 0.50 s.",
        "dung": true
       },
       {
        "en": "The wave speed is 4.0 m/s.",
        "dung": false
       },
       {
        "en": "Two points 0.25 m apart along the direction of travel oscillate in antiphase.",
        "dung": true
       },
       {
        "en": "If the source frequency is doubled in the same medium, the wave speed doubles.",
        "dung": false
       }
      ],
      "dap": "a True: T = 1/f = 0.50 s. b False: v = λf = 0.50 × 2.0 = 1.0 m/s. c True: 0.25 m = λ/2, so the phase difference is π. d False: the wave speed depends only on the medium; the wavelength halves instead."
     },
     {
      "loai": "giaiThich",
      "de": "A fishing float bobs up and down as waves pass, but it does not drift towards the shore. Explain why, using the idea of a mechanical wave.",
      "dap": "In a mechanical wave, only the oscillation (the state of motion and the energy) travels through the medium. Each water particle, and the float on it, only oscillates about its equilibrium position, so the float moves up and down in place."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 8, Lesson 8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ ví dụ mẫu (dựng lại công thức bị mất: T = 0.040 s, v = 2.0 m/s) và 5 bài của tài liệu (đã tính lại: 16 000 Hz; 96 m/s; 1.67 s – 2 m/s – 3.33 m – 12 cm; 2.0 Hz – 0.50 s – 1.2 m; 0.25 s – 2.4 m/s – 5.0 cm – 0.60 m); thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích."
   },
   "docCongThuc": [
    [
     "λ = vT",
     "lambda equals v times T",
     "The wavelength is the distance the wave travels in one period."
    ],
    [
     "λ = v/f",
     "lambda equals v over f",
     "The wavelength equals the wave speed divided by the frequency."
    ],
    [
     "v = λf",
     "v equals lambda times f",
     "The wave speed equals the wavelength times the frequency."
    ],
    [
     "f = 1/T",
     "f equals one over T",
     "The frequency is the reciprocal of the period."
    ],
    [
     "I = E/(SΔt)",
     "I equals E over S delta t",
     "Wave intensity: the energy per unit area per unit time, in watts per square metre."
    ],
    [
     "Δφ = 2πd/λ",
     "delta phi equals two pi d over lambda",
     "The phase difference between two points a distance d apart along the direction of travel."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được định nghĩa sóng cơ, nguồn sóng, môi trường, phương truyền sóng; giải thích được vì sao miếng xốp chỉ dao động tại chỗ.",
      "en": "States the definition of a mechanical wave, the source, the medium and the direction of travel; explains why the cork only oscillates in place."
     },
     {
      "vi": "Đọc được biên độ, bước sóng từ đồ thị (u – x); xác định được hai điểm cùng pha, ngược pha, vuông pha.",
      "en": "Reads the amplitude and the wavelength from a u–x graph; identifies points in phase, in antiphase and with a phase difference of π/2."
     },
     {
      "vi": "Vận dụng λ = vT = v/f và I = E/(S·Δt) giải bài tập, có đơn vị; đề xuất được cách đo chu kì, bước sóng, tốc độ sóng.",
      "en": "Uses λ = vT = v/f and I = E/(SΔt) to solve problems with units; suggests how to measure the period, wavelength and wave speed."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: mechanical wave, medium, crest, trough, wavelength, wave speed, wave intensity, phase difference.",
      "en": "Uses the key words correctly: mechanical wave, medium, crest, trough, wavelength, wave speed, wave intensity, phase difference."
     },
     {
      "vi": "Đọc công thức “lambda equals v times T” và nêu định nghĩa bước sóng bằng tiếng Anh.",
      "en": "Reads “lambda equals v times T” and defines the wavelength in English."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Định nghĩa bước sóng bằng tiếng Anh.",
      "en": "Define the wavelength in English."
     },
     {
      "vi": "Sóng có tần số 50 Hz, tốc độ 20 m/s. Tính bước sóng. (Đáp số: 0,4 m)",
      "en": "A wave has a frequency of 50 Hz and a speed of 20 m/s. Find its wavelength. (Answer: 0.4 m)"
     },
     {
      "vi": "Khi sóng truyền qua, phao câu cá có trôi theo sóng không? Trả lời bằng một câu tiếng Anh.",
      "en": "When a wave passes, does a fishing float move along with it? Answer in one English sentence."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Mẩu xốp có trôi theo sóng không? (6 phút)",
     "en": "Activity 1. Warm-up: does a piece of foam travel with the wave? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Dự đoán – quan sát",
     "en": "Predict – observe"
    },
    "mucTieu": {
     "vi": "Nêu được các loại sóng thường gặp; ôn biên độ, chu kì, tần số của dao động; nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng.",
     "en": "Name common waves; review amplitude, period and frequency of oscillations; know the objectives, digital skills and AI goals; meet the key words."
    },
    "noiDung": {
     "vi": "Mục tiêu (Phụ lục I); năng lực số 1.3.NC1b, 3.1.NC1a, 5.2.NC1c, khung AI NLc, NLd; bảng từ vựng Lesson 8; câu hỏi mở đầu SGK tr.32 (sóng nước, sóng âm, sóng vô tuyến, sóng địa chấn); ô chữ 4 hàng, từ khoá WAVE.",
     "en": "Objectives; digital skills and AI goals; the Lesson 8 vocabulary list; the opening question on page 32 (water, sound, radio and seismic waves); a 4-row crossword with the keyword WAVE."
    },
    "sanPham": {
     "vi": "Danh sách các loại sóng học sinh kể; dự đoán ban đầu “sóng mang nước đi” hay “không”; từ khoá WAVE.",
     "en": "Ss' list of waves; their first prediction “a wave carries the water away” or not; the keyword WAVE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu chương Sóng, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4); nêu câu hỏi mở đầu và câu hỏi dự đoán (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the chapter on waves, the objectives, digital skills and AI goals (slides 1–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T asks the opening question and a prediction question (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Today we start Chapter Two: Waves. Lesson 8 is Describing waves.",
        "Hôm nay chúng ta bắt đầu Chương II: Sóng. Bài 8 là Mô tả sóng."
       ],
       [
        "Here is the vocabulary list. Read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba."
       ],
       [
        "What kinds of waves do you know?",
        "Các em biết những loại sóng nào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; kể tên các loại sóng; chọn đáp án dự đoán; các đội giải ô chữ bằng tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; they name kinds of waves; they choose a prediction; teams solve the crossword in English.",
      "noi": [
       [
        "Listen and repeat: wavelength, trough, propagation.",
        "Nghe và nhắc lại: wavelength, trough, propagation."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh kể tên sóng bằng tiếng Anh (water waves, sound waves, radio waves, seismic waves); đội đoán đúng từ khoá được thưởng điểm.",
      "en": "Some Ss name waves in English (water waves, sound waves, radio waves, seismic waves); the team that guesses the keyword gets bonus points.",
      "noi": [
       [
        "Does a wave carry the water away? What do you think?",
        "Sóng có mang nước đi không? Các em nghĩ sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: sóng có ở khắp nơi; để biết sóng hình thành thế nào và có đặc điểm gì, ta làm thí nghiệm tạo sóng mặt nước.",
      "en": "T concludes: waves are everywhere; to find out how a wave is formed and what its features are, we do the water-wave experiment.",
      "noi": [
       [
        "Let's do an experiment to find out.",
        "Cùng làm thí nghiệm để tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Sóng là gì? (16 phút)",
     "en": "Activity 2.1. What is a wave? (16 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Thí nghiệm nhóm với dây mềm",
     "en": "Group experiment with a soft rope"
    },
    "mucTieu": {
     "vi": "Mô tả được thí nghiệm Hình 8.1; chỉ ra nguồn sóng, môi trường truyền sóng, phương truyền sóng; nêu được miếng xốp chỉ dao động tại chỗ; nêu được định nghĩa sóng cơ. Nêu được hai nguyên nhân tạo sóng; mô tả được quá trình truyền sóng qua các thời điểm T/4, T/2, 3T/4, T; xác định được các điểm cùng pha, ngược pha, vuông pha.",
     "en": "Describe the experiment in Figure 8.1; identify the source, the medium and the direction of travel; notice that the cork only bobs in place; define a mechanical wave. State the two causes of a wave; describe how the wave travels at T/4, T/2, 3T/4 and T; identify points in phase, in antiphase and with a phase difference of π/2."
    },
    "noiDung": {
     "vi": "Hình 8.1: đĩa D, vật tạo sóng O, miếng xốp C, tấm chống phản xạ; mặt cắt nước dạng hình sin; câu hỏi SGK tr.32 về miếng xốp; sóng cơ là biến dạng cơ lan truyền trong môi trường đàn hồi, không truyền được trong chân không. Lực liên kết giữa các phần tử nước; nguồn dao động bên ngoài; Hình 8.2: M cách O λ/4 trễ pha π/2, N cách O λ/2 trễ pha π; câu hỏi SGK tr.33 về Hình 8.2d.",
     "en": "Figure 8.1: disc D, source O, cork C, the absorber; the sine-shaped water surface; the question on page 32 about the cork; a mechanical wave is a mechanical disturbance travelling through an elastic medium and cannot travel through a vacuum. The forces between water particles; the external source of oscillation; Figure 8.2: M, λ/4 from O, lags by π/2; N, λ/2 from O, lags by π; the question on page 33 about Figure 8.2d."
    },
    "sanPham": {
     "vi": "Câu trả lời: O là nguồn sóng, nước là môi trường, OC là phương truyền sóng; miếng xốp chỉ nhấp nhô tại chỗ; định nghĩa sóng cơ trong vở. Hai nguyên nhân trong vở; bảng điểm cùng pha – ngược pha – vuông pha.",
     "en": "Answers: O is the source, water is the medium, OC is the direction of travel; the cork only bobs in place; the definition in notebooks. The two causes in notebooks; the table of points in phase, in antiphase and at π/2."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm thí nghiệm (hoặc chiếu Hình 8.1), giao câu hỏi “Where is the source? What is the medium? Does the cork move away?” (slide 7–8). GV cho 3 học sinh đứng hàng, khoác tay nhau làm “phần tử nước”: bạn đầu hàng ngồi xuống – đứng lên, các bạn sau làm theo (slide 9); chiếu Hình 8.2 từng thời điểm (slide 15); giao câu hỏi Hình 8.2d theo cặp (slide 16).",
      "en": "T does the experiment (or shows Figure 8.1) and asks “Where is the source? What is the medium? Does the cork move away?” (slides 7–8). T asks 3 Ss to stand in a row, arm in arm, as “water particles”: the first one squats and stands up, the others follow (slide 9); T shows Figure 8.2 step by step (slide 15); pairs answer the question about Figure 8.2d (slide 16).",
      "noi": [
       [
        "Watch the cork. Does it move away with the wave?",
        "Quan sát miếng xốp. Nó có chạy ra xa theo sóng không?"
       ],
       [
        "You are water particles. Hold arms and follow the person in front of you.",
        "Các em là các phần tử nước. Khoác tay nhau và làm theo bạn phía trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát theo cặp, thảo luận; một số em thử gõ nhẹ mặt nước trong chậu có thả miếng xốp. Học sinh quan sát “sóng người”, rút ra vai trò lực liên kết; đọc Hình 8.2, tính độ lệch pha theo khoảng cách.",
      "en": "Ss observe in pairs and discuss; some Ss tap the water in a basin with a floating piece of foam. Ss watch the “human wave” and see the role of the forces between particles; they read Figure 8.2 and work out the phase difference from the distance.",
      "noi": [
       [
        "Tap the water gently and watch the foam.",
        "Gõ nhẹ mặt nước và quan sát miếng xốp."
       ],
       [
        "M is a quarter of a wavelength from O. What is the phase difference?",
        "M cách O một phần tư bước sóng. Độ lệch pha là bao nhiêu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp trả lời bằng câu tiếng Anh ngắn (“The cork only bobs up and down”); lớp nhận xét. Học sinh trình bày: “O and Q are in phase; M and P are in antiphase”; lớp góp ý.",
      "en": "A pair answers with a short English sentence (“The cork only bobs up and down”); the class comments. Ss present: “O and Q are in phase; M and P are in antiphase”; the class comments.",
      "noi": [
       [
        "The cork only bobs up and down. It does not move away.",
        "Miếng xốp chỉ nhấp nhô. Nó không chạy ra xa."
       ],
       [
        "Points one wavelength apart oscillate in phase.",
        "Hai điểm cách nhau một bước sóng dao động cùng pha."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa sóng cơ; sóng truyền dao động (năng lượng), không truyền vật chất; sóng cơ không truyền được trong chân không. GV chốt: sóng cần nguồn dao động và lực liên kết; sự lệch pha giữa các phần tử trên phương truyền tạo nên hình ảnh của sóng; cách nhau λ: cùng pha, λ/2: ngược pha, λ/4: vuông pha.",
      "en": "T gives the definition of a mechanical wave; a wave carries the oscillation (energy), not matter; mechanical waves cannot travel through a vacuum. T concludes: a wave needs a source and the forces between particles; the phase difference between particles along the direction of travel makes the shape of the wave; λ apart: in phase, λ/2: antiphase, λ/4: π/2.",
      "noi": [
       [
        "A mechanical wave needs a medium.",
        "Sóng cơ cần có môi trường."
       ],
       [
        "The phase difference makes the shape of the wave.",
        "Sự lệch pha tạo nên hình dạng của sóng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Các đại lượng đặc trưng. Biểu thức v = λf (23 phút)",
     "en": "Activity 2.2. Wave quantities. v = λf (23 min)"
    },
    "slide": [
     10,
     14
    ],
    "tiet": 1,
    "phut": 23,
    "phuongPhap": {
     "vi": "Đọc đồ thị; suy luận từng bước",
     "en": "Reading graphs; step-by-step reasoning"
    },
    "mucTieu": {
     "vi": "Từ đồ thị (u – x), mô tả được sóng qua biên độ, bước sóng, chu kì, tần số, tốc độ và cường độ sóng; rút ra được λ = vT = v/f. Đo được bước sóng, chu kì trong mô phỏng; tính được tốc độ sóng; giải được ví dụ mẫu.",
     "en": "From a u–x graph, describe a wave by its amplitude, wavelength, period, frequency, speed and intensity; derive λ = vT = v/f. Measure the wavelength and period in a simulation; calculate the wave speed; solve the worked examples."
    },
    "noiDung": {
     "vi": "Hình 8.3 đồ thị (u – x); định nghĩa A, T, f, v, λ; λ = vT = v/f; Em có biết: tốc độ truyền sóng chỉ phụ thuộc môi trường; cường độ sóng I = E/(S·Δt), đơn vị W/m². PhET Wave on a String (thước, đồng hồ, chế độ Oscillate) và Waves Intro (mặt nước); ví dụ mẫu tài liệu tập huấn (8,0 cm, 25 Hz) và ví dụ phao (10 lần nhô lên trong 18 s).",
     "en": "Figure 8.3, the u–x graph; definitions of A, T, f, v, λ; λ = vT = v/f; the wave speed depends only on the medium; wave intensity I = E/(SΔt) in W/m². PhET Wave on a String (ruler, timer, Oscillate mode) and Waves Intro (water); the worked example from the training guide (8.0 cm, 25 Hz) and the float example (10 rises in 18 s)."
    },
    "sanPham": {
     "vi": "Phiếu nhóm (4 nhóm như PPT: biên độ – bước sóng; chu kì – tần số; tốc độ; cường độ sóng); công thức trong vở. Bảng số đo λ, T, v của nhóm; lời giải ví dụ.",
     "en": "Group worksheets (4 groups as in the PowerPoint: amplitude and wavelength; period and frequency; speed; intensity); the formulas in notebooks. Each group's table of λ, T and v; the worked solutions."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia 4 nhóm theo PPT, mỗi nhóm đọc SGK tr.34 và định nghĩa một cặp đại lượng trong 5 phút (slide 10–12). GV mở mô phỏng, giao: “Measure the wavelength with the ruler and the period with the timer. Then work out v.” (slide 13); chiếu ví dụ (slide 14).",
      "en": "T divides the class into 4 groups as in the PowerPoint; each group reads page 34 and defines one pair of quantities in 5 minutes (slides 10–12). T opens the simulation and says: “Measure the wavelength with the ruler and the period with the timer. Then work out v.” (slide 13); T shows the examples (slide 14).",
      "noi": [
       [
        "Group one: amplitude and wavelength. Group two: period and frequency.",
        "Nhóm 1: biên độ và bước sóng. Nhóm 2: chu kì và tần số."
       ],
       [
        "Measure the wavelength with the ruler.",
        "Đo bước sóng bằng thước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc SGK, ghi định nghĩa, kí hiệu, đơn vị; chỉ trên đồ thị u – x; nhóm 3 rút ra λ = vT từ định nghĩa tốc độ. Nhóm đo, ghi số, tính v = λ/T; đổi tần số và quan sát λ thay đổi, v không đổi; làm ví dụ.",
      "en": "Groups read the textbook and write the definition, symbol and unit; they point to them on the u–x graph; group 3 derives λ = vT from the definition of speed. Groups measure, record and calculate v = λ/T; they change the frequency and see λ change while v stays the same; they do the examples.",
      "noi": [
       [
        "Show the wavelength on the graph.",
        "Chỉ bước sóng trên đồ thị."
       ],
       [
        "Change the frequency. What happens to the wavelength?",
        "Đổi tần số. Bước sóng thay đổi thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện từng nhóm trình bày (khuyến khích một câu tiếng Anh: “The wavelength is the distance the wave travels in one period”). Nhóm báo cáo số đo bằng tiếng Anh (“The wavelength is … centimetres”); hai học sinh lên bảng giải ví dụ.",
      "en": "Each group presents (one English sentence is encouraged: “The wavelength is the distance the wave travels in one period”). Groups report their readings in English (“The wavelength is … centimetres”); two Ss solve the examples on the board.",
      "noi": [
       [
        "Lambda equals v times T.",
        "Lambda bằng v nhân T."
       ],
       [
        "The wave speed is about … centimetres per second.",
        "Tốc độ sóng khoảng … xentimét trên giây."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt bảng đại lượng và công thức λ = vT = v/f, I = E/(S·Δt); nhấn mạnh tốc độ truyền sóng chỉ phụ thuộc môi trường. GV chốt: tần số tăng thì bước sóng giảm, tốc độ không đổi (cùng môi trường); 10 lần nhô lên ứng với 9 chu kì.",
      "en": "T sums up the quantities and the formulas λ = vT = v/f and I = E/(SΔt); the wave speed depends only on the medium. T concludes: when the frequency rises, the wavelength falls and the speed stays the same (same medium); 10 rises means 9 periods.",
      "noi": [
       [
        "The wave speed depends only on the medium.",
        "Tốc độ truyền sóng chỉ phụ thuộc vào môi trường."
       ],
       [
        "Ten rises make nine periods.",
        "Mười lần nhô lên ứng với chín chu kì."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Liên hệ giữa sóng và dao động của phần tử môi trường (14 phút)",
     "en": "Activity 2.3. Waves and the oscillation of particles in the medium (14 min)"
    },
    "slide": [
     15,
     17
    ],
    "tiet": 2,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phân tích đồ thị, trao đổi cặp",
     "en": "Graph analysis, pair discussion"
    },
    "mucTieu": {
     "vi": "Nêu được hai nguyên nhân tạo sóng; mô tả được quá trình truyền sóng qua các thời điểm T/4, T/2, 3T/4, T; xác định được các điểm cùng pha, ngược pha, vuông pha. Tổ chức số liệu (x, u) thành bảng, vẽ đồ thị hình sin (1.3.NC1b, 3.1.NC1a); đóng vai “thuật toán” tìm đỉnh để xác định λ, A; mô tả hệ thống AI đầu vào – xử lí – hiển thị (NLc, NLd).",
     "en": "State the two causes of a wave; describe how the wave travels at T/4, T/2, 3T/4 and T; identify points in phase, in antiphase and with a phase difference of π/2. Organise (x, u) data in a table and plot a sine graph (1.3.NC1b, 3.1.NC1a); act as a peak-finding “algorithm” to find λ and A; describe an AI system input – processing – display (NLc, NLd)."
    },
    "noiDung": {
     "vi": "Lực liên kết giữa các phần tử nước; nguồn dao động bên ngoài; Hình 8.2: M cách O λ/4 trễ pha π/2, N cách O λ/2 trễ pha π; câu hỏi SGK tr.33 về Hình 8.2d. Bảng 11 số đo u theo x (có sai số nhỏ); quy tắc tìm đỉnh: điểm lớn hơn hai điểm bên cạnh; λ = khoảng cách hai đỉnh liền kề, A = trung bình (uₘₐₓ − uₘᵢₙ)/2; sơ đồ khối hệ thống AI; so sánh với đọc đồ thị thủ công.",
     "en": "The forces between water particles; the external source of oscillation; Figure 8.2: M, λ/4 from O, lags by π/2; N, λ/2 from O, lags by π; the question on page 33 about Figure 8.2d. A table of 11 readings of u against x (with small errors); the peak rule: a point bigger than both neighbours; λ = distance between neighbouring peaks, A = average (uₘₐₓ − uₘᵢₙ)/2; the block diagram of the AI system; comparing it with reading a graph by hand."
    },
    "sanPham": {
     "vi": "Hai nguyên nhân trong vở; bảng điểm cùng pha – ngược pha – vuông pha. Kết quả λ = 40 cm, A ≈ 3,0 cm; sơ đồ khối trong vở; (nếu có máy) đồ thị trên bảng tính.",
     "en": "The two causes in notebooks; the table of points in phase, in antiphase and at π/2. The results λ = 40 cm, A ≈ 3.0 cm; the block diagram in notebooks; (with computers) the spreadsheet graph."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho 3 học sinh đứng hàng, khoác tay nhau làm “phần tử nước”: bạn đầu hàng ngồi xuống – đứng lên, các bạn sau làm theo (slide 9); chiếu Hình 8.2 từng thời điểm (slide 15); giao câu hỏi Hình 8.2d theo cặp (slide 16). GV chiếu bảng số liệu và quy tắc “A peak is a point bigger than both neighbours”; giao nhóm làm “máy” tìm đỉnh (slide 17).",
      "en": "T asks 3 Ss to stand in a row, arm in arm, as “water particles”: the first one squats and stands up, the others follow (slide 9); T shows Figure 8.2 step by step (slide 15); pairs answer the question about Figure 8.2d (slide 16). T shows the data table and the rule “A peak is a point bigger than both neighbours”; groups act as the “machine” and find the peaks (slide 17).",
      "noi": [
       [
        "You are water particles. Hold arms and follow the person in front of you.",
        "Các em là các phần tử nước. Khoác tay nhau và làm theo bạn phía trước."
       ],
       [
        "You are the computer. Follow the rule and find the peaks.",
        "Các em là máy tính. Làm theo quy tắc và tìm các đỉnh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát “sóng người”, rút ra vai trò lực liên kết; đọc Hình 8.2, tính độ lệch pha theo khoảng cách. Nhóm tìm đỉnh, hõm, tính λ và A; nhóm có máy nhập bảng tính, vẽ biểu đồ đường; so sánh hai cách.",
      "en": "Ss watch the “human wave” and see the role of the forces between particles; they read Figure 8.2 and work out the phase difference from the distance. Groups find the peaks and troughs and calculate λ and A; groups with computers type the data into a spreadsheet and draw a line chart; they compare the two ways.",
      "noi": [
       [
        "M is a quarter of a wavelength from O. What is the phase difference?",
        "M cách O một phần tư bước sóng. Độ lệch pha là bao nhiêu?"
       ],
       [
        "Type the data into two columns, x and u.",
        "Nhập số liệu vào hai cột x và u."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trình bày: “O and Q are in phase; M and P are in antiphase”; lớp góp ý. Nhóm báo cáo λ, A và nhận xét: máy nhanh, không mỏi, nhưng cần dữ liệu đúng và người kiểm tra.",
      "en": "Ss present: “O and Q are in phase; M and P are in antiphase”; the class comments. Groups report λ and A and comment: the machine is fast and never tired, but it needs good data and a person to check it.",
      "noi": [
       [
        "Points one wavelength apart oscillate in phase.",
        "Hai điểm cách nhau một bước sóng dao động cùng pha."
       ],
       [
        "The peaks are at 0, 40 and 80 centimetres, so the wavelength is 40 centimetres.",
        "Các đỉnh ở 0, 40 và 80 cm nên bước sóng là 40 cm."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: sóng cần nguồn dao động và lực liên kết; sự lệch pha giữa các phần tử trên phương truyền tạo nên hình ảnh của sóng; cách nhau λ: cùng pha, λ/2: ngược pha, λ/4: vuông pha. GV chốt: AI nhận diện mẫu hình sin bằng các quy tắc như vậy, xử lí được rất nhiều số liệu; con người chọn dữ liệu và đánh giá kết quả.",
      "en": "T concludes: a wave needs a source and the forces between particles; the phase difference between particles along the direction of travel makes the shape of the wave; λ apart: in phase, λ/2: antiphase, λ/4: π/2. T concludes: AI recognises sine patterns with rules like this and can handle huge amounts of data; people choose the data and judge the results.",
      "noi": [
       [
        "The phase difference makes the shape of the wave.",
        "Sự lệch pha tạo nên hình dạng của sóng."
       ],
       [
        "AI finds patterns, but we must check the results.",
        "AI tìm ra mẫu, nhưng ta phải kiểm tra kết quả."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập (18 phút)",
     "en": "Activity 3.1. Practice (18 min)"
    },
    "slide": [
     18,
     19
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân",
     "en": "A–B–C–D answer cards; individual"
    },
    "mucTieu": {
     "vi": "Củng cố định nghĩa sóng cơ, bước sóng, tốc độ truyền sóng, cường độ sóng; vận dụng λ = vT = v/f.",
     "en": "Consolidate the definitions of mechanical wave, wavelength, wave speed and intensity; use λ = vT = v/f."
    },
    "noiDung": {
     "vi": "6 câu trắc nghiệm của PPT (đã sửa Câu 2, 4, 5) trong trò hộp quà; 6 nhận định đúng/sai.",
     "en": "The 6 multiple-choice questions from the PowerPoint (questions 2, 4 and 5 corrected) in the mystery-box game; 6 true/false statements."
    },
    "sanPham": {
     "vi": "Đáp án đúng, điểm của các đội.",
     "en": "Correct answers and team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức trò hộp quà 4 đội (slide 18) và đúng/sai giơ thẻ (slide 19).",
      "en": "T runs the mystery-box game with 4 teams (slide 18) and the true/false card game (slide 19).",
      "noi": [
       [
        "Team three, choose a box.",
        "Đội ba chọn hộp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội thảo luận 30 giây mỗi câu; giơ thẻ Đúng/Sai.",
      "en": "Teams discuss each question for 30 seconds; Ss show True/False cards.",
      "noi": [
       [
        "You have thirty seconds.",
        "Các em có ba mươi giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời, giải thích ngắn; trả lời bằng tiếng Anh được +2 điểm.",
      "en": "Teams answer and explain briefly; English answers get 2 points.",
      "noi": [
       [
        "Why is it false?",
        "Vì sao sai?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các lỗi hay gặp: nhầm “khoảng cách hai điểm cùng pha” với “gần nhau nhất”; nghĩ tốc độ sóng phụ thuộc tần số.",
      "en": "T points out common mistakes: forgetting “nearest” in the wavelength definition; thinking the wave speed depends on the frequency.",
      "noi": [
       [
        "Remember the word “nearest”.",
        "Nhớ chữ “gần nhau nhất”."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (13 phút)",
     "en": "Activity 4. Application and summary (13 min)"
    },
    "slide": [
     20,
     24
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Trao đổi sản phẩm, nhận xét theo bảng kiểm",
     "en": "Exchanging products, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Đề xuất được cách đo chu kì, bước sóng, tốc độ sóng trên mặt hồ; tính được tần số từ đồ thị (u – t); trả lời câu hỏi SGK. Ôn từ vựng; hệ thống hoá kiến thức; biết nhiệm vụ về nhà và chuẩn bị Bài 9.",
     "en": "Suggest how to measure the period, wavelength and speed of waves on a lake; find the frequency from a u–t graph; answer the textbook questions. Review the key words; sum up the lesson; know the homework and prepare Lesson 9."
    },
    "noiDung": {
     "vi": "Câu hỏi SGK tr.35 về hồ nước; Câu 2 (đồ thị dao động kí, vẽ lại); Câu 3 (đổi tần số nguồn: tốc độ không đổi). Trò ghép thẻ 10 cặp từ; ghi nhớ; dặn dò Ôn – Luyện – Rèn theo PPT; phiếu ra lớp.",
     "en": "The lake question on page 35; question 2 (the oscilloscope graph, redrawn); question 3 (changing the source frequency: the speed stays the same). A 10-pair card-matching game; key points; homework (review – practise – train) as in the PowerPoint; the exit ticket."
    },
    "sanPham": {
     "vi": "Phương án đo của nhóm; f = 200 Hz; đáp án D. Thẻ ghép đúng; sơ đồ tư duy (về nhà); phiếu ra lớp.",
     "en": "Each group's measuring plan; f = 200 Hz; answer D. Correctly matched cards; a mind map (homework); the exit ticket."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhóm đề xuất cách đo trên hồ trong 2 phút; chiếu đồ thị dao động kí. GV tổ chức ghép thẻ (slide 21), chiếu tổng kết (slide 22), giao về nhà (slide 23) và phát phiếu ra lớp.",
      "en": "T asks groups to suggest how to measure on a lake in 2 minutes; T shows the oscilloscope graph. T runs the card game (slide 21), shows the summary (slide 22), sets the homework (slide 23) and hands out the exit ticket.",
      "noi": [
       [
        "How can you measure the period of the waves on a lake?",
        "Làm sao đo chu kì sóng trên mặt hồ?"
       ],
       [
        "Match the English words with their meanings.",
        "Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận, đếm số ô trong một chu kì. Học sinh ghép thẻ, đọc to ghi nhớ, làm phiếu ra lớp 3 phút.",
      "en": "Groups discuss and count the squares in one period. Ss match the cards, read the key points aloud and do the 3-minute exit ticket.",
      "noi": [
       [
        "Count the squares in one period.",
        "Đếm số ô trong một chu kì."
       ],
       [
        "Read the summary aloud together.",
        "Cùng đọc to phần tổng kết."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày (lớp khá trình bày bằng tiếng Anh: “First, we count… Then, we measure…”). Nộp phiếu ra lớp; GV gọi ngẫu nhiên 2 em nói định nghĩa bước sóng bằng tiếng Anh.",
      "en": "A group member presents (stronger classes in English: “First, we count… Then, we measure…”). Ss hand in the exit ticket; T calls 2 random Ss to define the wavelength in English.",
      "noi": [
       [
        "First, we count the rises of a float. Then, we measure the time.",
        "Đầu tiên, ta đếm số lần phao nhô lên. Sau đó, ta đo thời gian."
       ],
       [
        "Define the wavelength in English, please.",
        "Em định nghĩa bước sóng bằng tiếng Anh."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt phương án: T = t/(N − 1); λ = khoảng cách hai đỉnh liền kề; v = λ/T hoặc v = d/t. GV nhận xét tiết học, giới thiệu Bài 9. Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ.",
      "en": "T sums up: T = t/(N − 1); λ = distance between neighbouring crests; v = λ/T or v = d/t. T comments on the lesson and introduces Lesson 9: Transverse waves, longitudinal waves and energy transfer.",
      "noi": [
       [
        "Remember: N rises make N minus one periods.",
        "Nhớ: N lần nhô lên ứng với N − 1 chu kì."
       ],
       [
        "Next time: transverse and longitudinal waves.",
        "Buổi sau: sóng ngang và sóng dọc."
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
    "vi": "Chương II. Sóng",
    "en": "Chapter II. Waves"
   },
   "tieu": {
    "vi": "Bài 8. Mô tả sóng",
    "en": "Lesson 8. Describing waves"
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
      "vi": "Thời lượng: 2 tiết · Tuần 9 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 9 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start Chapter Two: Waves.",
     "Chào cả lớp. Hôm nay chúng ta bắt đầu Chương II: Sóng."
    ],
    [
     "Our first lesson is Lesson 8: Describing waves.",
     "Bài đầu tiên là Bài 8: Mô tả sóng."
    ],
    [
     "We will see how a wave is formed and which quantities describe it.",
     "Ta sẽ tìm hiểu sóng hình thành thế nào và những đại lượng nào mô tả nó."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 32, please.",
     "Các em mở sách trang 32."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "wave",
     "/weɪv/",
     "sóng"
    ],
    [
     "describe",
     "/dɪˈskraɪb/",
     "mô tả"
    ],
    [
     "chapter",
     "/ˈtʃæptə(r)/",
     "chương"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Dự đoán – quan sát — Bài 2 tiết (Phụ lục III: tuần 9, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Thí nghiệm tạo sóng mặt nước, II. Giải thích sự tạo thành sóng (slide 1–16). Tiết 2: III. Các đại lượng đặc trưng, thí nghiệm ảo, ví dụ, năng lực số/AI, luyện tập, vận dụng, củng cố (slide 10–24). Nội dung theo PowerPoint “VL11 Bài 8. Mô tả sóng.pptx” của thầy (bỏ các chữ còn sót của tệp mẫu ở slide 1–2 PPT) và SGK tr.32–36."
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
       "vi": "**Kiến thức:** Nêu được định nghĩa sóng cơ; giải thích được sự tạo thành sóng và sự lệch pha giữa các phần tử trên phương truyền sóng.",
       "en": "**Knowledge:** Define a mechanical wave; explain how a wave is formed and the phase difference between particles along the direction of travel."
      },
      {
       "vi": "**Kiến thức:** Từ đồ thị độ dịch chuyển – khoảng cách (u – x), mô tả được sóng qua các khái niệm bước sóng, biên độ, tần số, tốc độ và cường độ sóng.",
       "en": "**Knowledge:** From a displacement–distance (u–x) graph, describe a wave using wavelength, amplitude, frequency, speed and intensity."
      },
      {
       "vi": "**Kiến thức:** Từ định nghĩa của tốc độ, tần số và bước sóng, rút ra được biểu thức v = λf và vận dụng λ = vT = v/f.",
       "en": "**Knowledge:** From the definitions of speed, frequency and wavelength, derive v = λf and use λ = vT = v/f."
      },
      {
       "vi": "**Năng lực:** Quan sát thí nghiệm, đề xuất cách đo các đại lượng đặc trưng của sóng; làm việc nhóm, trình bày bằng tiếng Việt và tiếng Anh.",
       "en": "**Skills:** Observe an experiment and suggest how to measure the quantities of a wave; work in groups and present in Vietnamese and English."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, trung thực khi ghi số liệu, có trách nhiệm trong nhóm.",
       "en": "**Attitudes:** Study hard, record data honestly and be responsible in your group."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Thí nghiệm tạo sóng mặt nước · II. Giải thích sự tạo thành sóng · III. Các đại lượng đặc trưng của sóng",
      "en": "Outline: I. The water-wave experiment · II. How a wave is formed · III. Characteristic quantities of a wave"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can read a wave graph and use the formula lambda equals v times T.",
     "Cuối bài, các em đọc được đồ thị sóng và dùng được công thức λ = vT."
    ]
   ],
   "hoiGV": [
    [
     "Which quantities of an oscillation do you remember from Lessons 1 to 3?",
     "Em còn nhớ những đại lượng nào của dao động ở Bài 1–3?",
     "Amplitude, period, frequency, phase (biên độ, chu kì, tần số, pha)."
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
     "mechanical wave",
     "/məˈkænɪkl weɪv/",
     "sóng cơ"
    ],
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "độ dịch chuyển, li độ"
    ],
    [
     "intensity",
     "/ɪnˈtensəti/",
     "cường độ"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của Chương trình (Phụ lục I) và slide “Mục tiêu bài học” của PPT (định nghĩa sóng cơ, tốc độ, tần số, chu kì, bước sóng, pha; mối liên hệ về pha; vận dụng công thức tính bước sóng). Ba mục lớn theo đúng SGK và PPT."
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
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức, sắp xếp số liệu bước sóng, biên độ, tần số (từ mô phỏng, bảng đo) thành bảng có cấu trúc.",
         "en": "Organise data on wavelength, amplitude and frequency (from simulations and tables) into a structured table."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo nội dung số: vẽ đồ thị hình sin u – x trên bảng tính, sơ đồ sóng.",
         "en": "Create digital content: plot a sine u–x graph in a spreadsheet and draw a wave diagram."
        }
       ],
       [
        {
         "vi": "5.2.NC1c",
         "en": "5.2.NC1c"
        },
        {
         "vi": "Tuỳ chỉnh thông số trong phần mềm mô phỏng sóng (tần số, biên độ, độ căng) để thấy mối liên hệ giữa các đại lượng.",
         "en": "Adjust settings in a wave simulation (frequency, amplitude, tension) to see how the quantities are related."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ có thuật toán để tự xác định bước sóng, biên độ từ dữ liệu số; so sánh với đọc đồ thị thủ công.",
         "en": "Use a tool with an algorithm to find the wavelength and amplitude from data; compare it with reading the graph by hand."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả hệ thống AI mô phỏng sóng: đầu vào (tần số, tốc độ) → mô hình toán học → hiển thị hình dạng sóng.",
         "en": "Describe a wave-simulating AI system: input (frequency, speed) → mathematical model → display of the wave shape."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận diện khả năng của AI trong nhận diện mẫu (pattern recognition) đồ thị sóng hình sin và tự động xác định các đặc trưng của sóng.",
      "en": "AI goal: see how AI can recognise patterns in sine wave graphs and find the features of a wave automatically."
     }
    }
   ],
   "giang": [
    [
     "Today a computer can find the crests of a wave by itself.",
     "Ngày nay máy tính có thể tự tìm các đỉnh sóng."
    ],
    [
     "We will play the role of that algorithm with a small data table.",
     "Chúng ta sẽ đóng vai thuật toán đó với một bảng số liệu nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "Where do we see wave graphs analysed by computers?",
     "Ở đâu ta thấy máy tính phân tích đồ thị sóng?",
     "Earthquake and tsunami warning systems, sound apps, heart monitors (cảnh báo động đất – sóng thần, ứng dụng âm thanh, máy điện tim)."
    ]
   ],
   "tu": [
    [
     "pattern recognition",
     "/ˈpætn ˌrekəɡˈnɪʃn/",
     "nhận diện mẫu"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục III (Bài 8: 1.3.NC1b, 3.1.NC1a, 5.2.NC1c; NLc, NLd). Hoạt động cụ thể: slide 13 (5.2.NC1c – chỉnh thông số mô phỏng) và slide 17 (1.3.NC1b, 3.1.NC1a, NLc, NLd – làm được cả khi không có mạng)."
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
        "wave",
        "sóng",
        "Water waves transfer energy across the surface of the water."
       ],
       [
        "mechanical wave",
        "sóng cơ",
        "Sound is an example of a mechanical wave."
       ],
       [
        "medium",
        "môi trường",
        "Water is the medium through which water waves propagate."
       ],
       [
        "propagation",
        "lan truyền",
        "The propagation of the wave can be observed across the water surface."
       ],
       [
        "crest",
        "đỉnh sóng",
        "The distance between two consecutive crests is one wavelength."
       ],
       [
        "trough",
        "hõm sóng (đáy sóng)",
        "The trough is halfway between two neighbouring crests."
       ],
       [
        "wavelength (λ)",
        "bước sóng",
        "The wavelength is measured from one crest to the next crest."
       ],
       [
        "period (T)",
        "chu kì",
        "The wave has a period of 0.20 s."
       ],
       [
        "wave speed (v)",
        "tốc độ truyền sóng",
        "The wave speed depends on the properties of the medium."
       ],
       [
        "wave intensity",
        "cường độ sóng",
        "The wave intensity decreases as the wave spreads out from the source."
       ],
       [
        "phase difference",
        "độ lệch pha",
        "Two points one wavelength apart have zero phase difference and oscillate in phase."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Bước sóng là quãng đường sóng truyền được trong một chu kì.”",
       "en": "Useful language: “The wavelength is the distance the wave travels in one period.”"
      },
      {
       "vi": "Mẫu câu: “Miếng xốp chỉ nhấp nhô tại chỗ, nó không chạy theo sóng.”",
       "en": "Useful language: “The cork only bobs up and down; it does not move along with the wave.”"
      },
      {
       "vi": "Mẫu câu: “Lambda bằng v nhân T.”",
       "en": "Useful language: “Lambda equals v times T.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: wavelength, trough, propagation, medium.",
     "Nghe và nhắc lại: wavelength, trough, propagation, medium."
    ],
    [
     "You don't have to learn them by heart now. Keep the list on your desk.",
     "Các em chưa cần học thuộc. Để bảng từ trên bàn."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “hõm sóng”?",
     "Từ nào có nghĩa là “hõm sóng”?",
     "Trough /trɒf/."
    ],
    [
     "What is the plural of “medium”?",
     "Số nhiều của “medium” là gì?",
     "Media (hoặc mediums)."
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
     "trough",
     "/trɒf/",
     "hõm sóng"
    ],
    [
     "propagation",
     "/ˌprɒpəˈɡeɪʃn/",
     "sự lan truyền"
    ],
    [
     "wavelength",
     "/ˈweɪvleŋθ/",
     "bước sóng"
    ],
    [
     "medium",
     "/ˈmiːdiəm/",
     "môi trường"
    ]
   ],
   "meo": "Bảng từ lấy đúng bảng từ vựng “Lesson 8 – Describing waves” (tài liệu tập huấn Bộ GD&ĐT, Tập 2 – Lớp 11). Tài liệu in lệch cột ở hàng wave speed và mất kí hiệu λ ở hàng wavelength → đã ghép lại. Đầu bài phát phiếu từ vựng (nút “Phiếu cho học sinh”), học sinh đọc thầm, GV đọc mẫu 2–3 từ khó (trough /trɒf/, propagation, wavelength /ˈweɪvleŋθ/ – chú ý âm /ŋθ/); không dịch cả bảng. Cuối bài kiểm tra bằng trò ghép thẻ (slide 21). Tài liệu không có amplitude, frequency – đã học ở Bài 1–2, nhắc ở slide 10–11."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Mẩu xốp có trôi theo sóng không?",
    "en": "Period 1 · Activity 1. Warm-up: does a piece of foam travel with the wave?"
   },
   "tieu": {
    "vi": "Sóng được hình thành như thế nào?",
    "en": "How is a wave formed?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Mở đầu (SGK tr.32):** Trong cuộc sống, ta thường gặp sóng nước, sóng âm, sóng vô tuyến, sóng địa chấn… Vậy sóng được hình thành như thế nào và có những đặc điểm gì?",
      "en": "**Opening (p.32):** In daily life we meet water waves, sound waves, radio waves, seismic waves… How is a wave formed, and what are its features?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ném hòn đá xuống hồ có chiếc lá nổi. Khi sóng lan tới, em dự đoán chiếc lá sẽ",
       "en": "A stone falls into a pond with a floating leaf. When the ripples reach the leaf, you predict that it will"
      },
      "chon": [
       {
        "vi": "trôi ra xa theo sóng.",
        "en": "drift away with the waves."
       },
       {
        "vi": "chỉ nhấp nhô lên xuống tại chỗ.",
        "en": "only bob up and down in place."
       },
       {
        "vi": "chìm xuống đáy hồ.",
        "en": "sink to the bottom."
       },
       {
        "vi": "trôi về phía hòn đá.",
        "en": "move towards the stone."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Chiếc lá chỉ nhấp nhô tại chỗ: sóng truyền dao động và năng lượng, không mang nước đi. Ta sẽ kiểm tra bằng thí nghiệm Hình 8.1.",
       "en": "The leaf only bobs in place: a wave carries the oscillation and energy, not the water. We will check this with the experiment in Figure 8.1."
      }
     }
    }
   ],
   "giang": [
    [
     "Name some waves you know.",
     "Kể tên vài loại sóng em biết."
    ],
    [
     "Here is a question: does a wave carry the water away?",
     "Câu hỏi đặt ra: sóng có mang nước đi không?"
    ],
    [
     "Make a prediction. We will check it soon.",
     "Hãy dự đoán. Ta sẽ kiểm tra ngay sau đây."
    ]
   ],
   "hoiGV": [
    [
     "Have you seen a fishing float on the sea? What does it do when waves come?",
     "Em đã thấy phao câu trên biển chưa? Khi có sóng nó làm gì?",
     "It goes up and down (nó nhấp nhô lên xuống)."
    ]
   ],
   "lenh": [
    [
     "Vote with your hands: A, B, C or D.",
     "Giơ tay biểu quyết: A, B, C hay D."
    ]
   ],
   "tu": [
    [
     "seismic wave",
     "/ˈsaɪzmɪk weɪv/",
     "sóng địa chấn"
    ],
    [
     "radio wave",
     "/ˈreɪdiəʊ weɪv/",
     "sóng vô tuyến"
    ],
    [
     "ripple",
     "/ˈrɪpl/",
     "gợn sóng"
    ]
   ],
   "meo": "Câu hỏi mở đầu lấy từ SGK tr.32 (PPT không có slide khởi động riêng). Câu dự đoán chiếc lá là phần bài giảng thêm để tạo mâu thuẫn nhận thức, dẫn vào câu hỏi miếng xốp ở slide 8 – học sinh vùng biển Phú Quốc quen hình ảnh phao câu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Mẩu xốp có trôi theo sóng không?",
    "en": "Period 1 · Activity 1. Warm-up: does a piece of foam travel with the wave?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "WAVE",
      "hang": [
       {
        "dap": "WATER",
        "vt": 0,
        "goiY": {
         "vi": "Môi trường của sóng trên mặt hồ (5 chữ cái).",
         "en": "The medium of ripples on a lake (5 letters)."
        }
       },
       {
        "dap": "AMPLITUDE",
        "vt": 0,
        "goiY": {
         "vi": "Li độ cực đại của vật dao động (Bài 2).",
         "en": "The maximum displacement of an oscillating object (Lesson 2)."
        }
       },
       {
        "dap": "VACUUM",
        "vt": 0,
        "goiY": {
         "vi": "Chân không – nơi sóng âm không truyền được.",
         "en": "Empty space where sound cannot travel."
        }
       },
       {
        "dap": "ENERGY",
        "vt": 0,
        "goiY": {
         "vi": "Năng lượng – thứ mà sóng truyền đi.",
         "en": "What a wave carries from place to place."
        }
       }
      ],
      "loiKet": {
       "vi": "WAVE – sóng: dao động lan truyền trong môi trường, mang theo năng lượng.",
       "en": "WAVE – an oscillation travelling through a medium and carrying energy."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with four rows.",
     "Chơi ô chữ bốn hàng nhé."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "WAVE."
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
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "vacuum",
     "/ˈvækjuːm/",
     "chân không"
    ],
    [
     "energy",
     "/ˈenədʒi/",
     "năng lượng"
    ]
   ],
   "meo": "Trò chơi khởi động thêm theo kết cấu bài (PPT không có); ôn biên độ (Bài 2) và gợi ý trước hai ý chính: sóng truyền năng lượng, sóng cơ không truyền được trong chân không."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sóng là gì?",
    "en": "Period 1 · Activity 2.1. What is a wave?"
   },
   "tieu": {
    "vi": "I. Thí nghiệm tạo sóng mặt nước",
    "en": "I. The water-wave experiment"
   },
   "khoi": [
    {
     "hinh": "vl11-bai08/thi-nghiem-song-nuoc.svg",
     "w": 800,
     "h": 400,
     "alt": "Kênh tạo sóng: đĩa D làm vật O dao động lên xuống, gợn sóng hình sin lan tới miếng xốp C",
     "chu": {
      "vi": "Hình 8.1 (vẽ lại). Quay đĩa D, vật tạo sóng O dao động lên xuống; mặt nước tại O biến dạng thành gợn sóng lan đi xa.",
      "en": "Figure 8.1 (redrawn). Turning disc D makes the source O move up and down; the water at O forms ripples that spread out."
     }
    },
    {
     "ds": [
      {
       "vi": "**Tiến hành:** đặt miếng xốp nhỏ C trên mặt nước, quay đĩa D. Quan sát qua thành kênh: mặt cắt của nước có dạng **hình sin**.",
       "en": "**Method:** put a small cork C on the water and turn disc D. Looking through the side of the channel, the water surface has a **sine** shape."
      },
      {
       "vi": "O là **nguồn sóng**, nước là **môi trường truyền sóng**, đường thẳng OC là **phương truyền sóng**.",
       "en": "O is the **source**, water is the **medium**, the line OC is the **direction of travel**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the wave channel. The disc moves the source up and down.",
     "Quan sát kênh tạo sóng. Đĩa làm vật tạo sóng dao động lên xuống."
    ],
    [
     "Ripples spread out from O. Through the glass, the water surface looks like a sine curve.",
     "Gợn sóng lan ra từ O. Nhìn qua thành kính, mặt nước có dạng đường hình sin."
    ],
    [
     "O is the source, water is the medium, and OC is the direction of travel.",
     "O là nguồn sóng, nước là môi trường, OC là phương truyền sóng."
    ]
   ],
   "hoiGV": [
    [
     "Where is the source of the wave?",
     "Nguồn sóng ở đâu?",
     "At O, the vibrating object (tại O, vật tạo sóng)."
    ],
    [
     "Why is there an absorber at the end of the channel?",
     "Vì sao cuối kênh có tấm chống phản xạ?",
     "To stop the waves from bouncing back (để sóng không phản xạ ngược lại)."
    ]
   ],
   "lenh": [
    [
     "Watch carefully and don't touch the water.",
     "Quan sát kĩ, không chạm vào nước."
    ]
   ],
   "tu": [
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ],
    [
     "channel",
     "/ˈtʃænl/",
     "kênh, máng"
    ],
    [
     "absorber",
     "/əbˈzɔːbə(r)/",
     "tấm hấp thụ, chống phản xạ"
    ],
    [
     "direction of travel",
     "/dəˈrekʃn əv ˈtrævl/",
     "phương truyền sóng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thí nghiệm nhóm với dây mềm — Theo PPT slide “Thực hiện thí nghiệm Hình 8.1 cho biết dao động của miếng xốp như thế nào? Đâu là nguồn sóng? Phương truyền sóng?” và SGK tr.32. Hình 8.1 vẽ lại (vl11-bai08/thi-nghiem-song-nuoc.svg). Trường không có kênh tạo sóng: dùng chậu nước + miếng xốp, gõ nhịp đều bằng que, hoặc mô phỏng PhET Waves Intro (slide 13)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sóng là gì?",
    "en": "Period 1 · Activity 2.1. What is a wave?"
   },
   "tieu": {
    "vi": "Miếng xốp có chạy theo sóng không? Sóng cơ là gì?",
    "en": "Does the cork move with the wave? What is a mechanical wave?"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "(SGK tr.32) Quan sát miếng xốp trong thí nghiệm Hình 8.1. Miếng xốp có chuyển động ra xa nguồn cùng với sóng không?",
       "en": "(p.32) Watch the cork in Figure 8.1. Does it move away from the source with the wave?"
      },
      "chon": [
       {
        "vi": "Có, miếng xốp trôi ra xa cùng với sóng.",
        "en": "Yes, it drifts away with the wave."
       },
       {
        "vi": "Không, miếng xốp chỉ dao động quanh một vị trí cân bằng xác định.",
        "en": "No, it only oscillates about a fixed equilibrium position."
       },
       {
        "vi": "Miếng xốp đứng yên hoàn toàn.",
        "en": "It stays completely still."
       },
       {
        "vi": "Miếng xốp trôi về phía nguồn O.",
        "en": "It moves towards the source O."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Miếng xốp chỉ dao động quanh vị trí cân bằng, không chạy theo sóng: chỉ có dao động (pha dao động, năng lượng) được truyền đi.",
       "en": "The cork only oscillates about its equilibrium position: only the oscillation (its phase and energy) travels, not the water."
      }
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Sóng cơ** là những biến dạng cơ lan truyền trong một môi trường đàn hồi (rắn, lỏng, khí).",
       "en": "A **mechanical wave** is a mechanical disturbance that travels through an elastic medium (solid, liquid or gas)."
      },
      {
       "vi": "Khi sóng truyền đi, các phần tử môi trường chỉ dao động quanh vị trí cân bằng; **sóng truyền dao động và năng lượng, không truyền vật chất**.",
       "en": "As a wave travels, the particles of the medium only oscillate about their equilibrium positions; **a wave carries oscillation and energy, not matter**."
      },
      {
       "vi": "Sóng cơ **không truyền được trong chân không**.",
       "en": "Mechanical waves **cannot travel through a vacuum**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the cork. It goes up and down, but it stays in the same place.",
     "Nhìn miếng xốp. Nó lên xuống nhưng vẫn ở chỗ cũ."
    ],
    [
     "So the water does not travel with the wave. Only the oscillation travels.",
     "Vậy nước không đi theo sóng. Chỉ có dao động được truyền đi."
    ],
    [
     "A mechanical wave needs a medium. It cannot travel through a vacuum.",
     "Sóng cơ cần môi trường. Nó không truyền được trong chân không."
    ]
   ],
   "hoiGV": [
    [
     "Can we hear an explosion on the Moon from the Earth?",
     "Từ Trái Đất có nghe được tiếng nổ trên Mặt Trăng không?",
     "No, sound cannot travel through the vacuum of space (không, âm không truyền qua chân không)."
    ],
    [
     "Then what does a wave carry?",
     "Vậy sóng mang theo cái gì?",
     "Energy and the state of oscillation (năng lượng và trạng thái dao động)."
    ]
   ],
   "lenh": [
    [
     "Write the definition in your notebook.",
     "Ghi định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "mechanical wave",
     "/məˈkænɪkl weɪv/",
     "sóng cơ"
    ],
    [
     "elastic medium",
     "/ɪˈlæstɪk ˈmiːdiəm/",
     "môi trường đàn hồi"
    ],
    [
     "bob",
     "/bɒb/",
     "nhấp nhô"
    ],
    [
     "equilibrium position",
     "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "vị trí cân bằng"
    ]
   ],
   "meo": "Theo PPT (“Quan sát miếng xốp… có chuyển động ra xa nguồn cùng với sóng không?”, “Nêu định nghĩa về sóng cơ?”, Note: sóng cơ là những biến dạng cơ lan truyền trong môi trường đàn hồi, không truyền được trong chân không) và SGK (Em đã học). Quay lại câu dự đoán chiếc lá ở slide 5."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sóng là gì?",
    "en": "Period 1 · Activity 2.1. What is a wave?"
   },
   "tieu": {
    "vi": "II.1. Vì sao có sóng? Hai nguyên nhân",
    "en": "II.1. Why is there a wave? Two causes"
   },
   "khoi": [
    {
     "p": {
      "vi": "Các phần tử nước sát nguồn O dao động theo phương thẳng đứng. Nhờ **lực liên kết** giữa các phần tử nước mà phần tử ở M (gần O) dao động theo, rồi đến phần tử ở N (gần M)… Dao động được truyền từ điểm này sang điểm khác tạo nên sóng.",
      "en": "The water particles next to the source O oscillate vertically. Because of the **forces between water particles**, the particles at M (near O) start to oscillate, then those at N (near M)… The oscillation is passed from point to point and forms a wave."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Hai nguyên nhân tạo nên sóng truyền trong một môi trường: (1) **nguồn dao động** từ bên ngoài tác dụng lên môi trường; (2) **lực liên kết** giữa các phần tử của môi trường.",
       "en": "Two causes of a wave in a medium: (1) an external **source of oscillation** acting on the medium; (2) the **forces between the particles** of the medium."
      }
     ]
    },
    {
     "p": {
      "vi": "**Thử ngay – “sóng người”:** 6 bạn đứng hàng ngang, khoác tay nhau. Bạn đầu hàng ngồi xuống rồi đứng lên; mỗi bạn làm theo bạn bên cạnh, chậm hơn một chút.",
      "en": "**Try it – a “human wave”:** 6 students stand in a row, arm in arm. The first one squats and stands up; each student copies the neighbour, a little later."
     }
    }
   ],
   "giang": [
    [
     "The source pushes the first particles. The forces between particles pass the motion on.",
     "Nguồn đẩy các phần tử đầu tiên. Lực liên kết giữa các phần tử truyền chuyển động đi tiếp."
    ],
    [
     "Let's make a human wave. Each of you copies your neighbour a little later.",
     "Cùng làm sóng người. Mỗi em làm theo bạn bên cạnh chậm hơn một chút."
    ],
    [
     "Did anyone leave their place? No. But the wave moved along the row.",
     "Có bạn nào rời chỗ không? Không. Nhưng sóng đã chạy dọc hàng."
    ]
   ],
   "hoiGV": [
    [
     "What happens if you let go of your neighbour's arm?",
     "Nếu buông tay bạn bên cạnh thì sao?",
     "The wave stops there: no force between particles, no wave (sóng dừng lại: không có lực liên kết thì không có sóng)."
    ],
    [
     "What are the two causes of a wave?",
     "Hai nguyên nhân tạo nên sóng là gì?",
     "A source of oscillation and the forces between particles (nguồn dao động và lực liên kết)."
    ]
   ],
   "lenh": [
    [
     "Six volunteers, please come to the front.",
     "Sáu bạn xung phong lên phía trước."
    ],
    [
     "Hold arms with your neighbours.",
     "Khoác tay bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "cause",
     "/kɔːz/",
     "nguyên nhân"
    ],
    [
     "force between particles",
     "/fɔːs bɪˈtwiːn ˈpɑːtɪklz/",
     "lực liên kết giữa các phần tử"
    ],
    [
     "neighbour",
     "/ˈneɪbə(r)/",
     "bên cạnh, lân cận"
    ]
   ],
   "meo": "Theo PPT (“Nhờ có lực liên kết giữa các phần tử nước…”, “Có 2 nguyên nhân tạo nên sóng…”) và SGK II.1 tr.33. Hoạt động “sóng người” là phần bài giảng thêm (1–2 phút), giúp học sinh thấy vai trò lực liên kết; nhắc học sinh làm nhẹ nhàng, giữ trật tự."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các đại lượng đặc trưng. Biểu thức v = λf",
    "en": "Period 1 · Activity 2.2. Wave quantities. v = λf"
   },
   "tieu": {
    "vi": "III. Đồ thị (u – x). Biên độ sóng và bước sóng",
    "en": "III. The u–x graph. Amplitude and wavelength"
   },
   "khoi": [
    {
     "hinh": "../bai/hinh/vl11-b08-buoc-song.svg",
     "w": 560,
     "h": 300,
     "alt": "Đồ thị u – x của sóng hình sin, chỉ rõ bước sóng λ giữa hai đỉnh và biên độ A",
     "chu": {
      "vi": "Hình 8.3. Đồ thị (u – x): u là li độ của phần tử môi trường ở vị trí x trên phương truyền sóng tại một thời điểm t.",
      "en": "Figure 8.3. The u–x graph: u is the displacement of the particle at position x along the direction of travel at one instant t."
     }
    },
    {
     "ds": [
      {
       "vi": "**Biên độ sóng A:** độ dịch chuyển lớn nhất của phần tử sóng khỏi vị trí cân bằng (đơn vị m, cm). Biên độ càng lớn, phần tử dao động càng mạnh.",
       "en": "**Amplitude A:** the maximum displacement of a particle from its equilibrium position (unit: m, cm). The bigger the amplitude, the stronger the oscillation."
      },
      {
       "vi": "**Bước sóng λ:** quãng đường sóng truyền được trong một chu kì; cũng là khoảng cách giữa hai điểm **gần nhau nhất** trên phương truyền sóng dao động cùng pha (ví dụ hai đỉnh sóng liên tiếp). Đơn vị: mét.",
       "en": "**Wavelength λ:** the distance the wave travels in one period; also the distance between the **nearest** two points along the direction of travel that oscillate in phase (e.g. two neighbouring crests). Unit: metre."
      }
     ]
    }
   ],
   "giang": [
    [
     "This is a u–x graph. It is like a photo of the wave at one instant.",
     "Đây là đồ thị u – x. Nó giống như bức ảnh chụp sóng tại một thời điểm."
    ],
    [
     "The amplitude is the maximum displacement from the equilibrium position.",
     "Biên độ là độ dịch chuyển lớn nhất khỏi vị trí cân bằng."
    ],
    [
     "The distance between two neighbouring crests is one wavelength.",
     "Khoảng cách giữa hai đỉnh sóng liền kề là một bước sóng."
    ]
   ],
   "hoiGV": [
    [
     "The distance between 5 neighbouring crests is 1 m. What is the wavelength?",
     "Khoảng cách giữa 5 đỉnh sóng liên tiếp là 1 m. Bước sóng bằng bao nhiêu?",
     "5 crests make 4 gaps: λ = 1/4 = 0.25 m (5 đỉnh có 4 khoảng: λ = 0,25 m)."
    ],
    [
     "Is the distance from a crest to the next trough one wavelength?",
     "Khoảng cách từ đỉnh tới hõm kế tiếp có phải là một bước sóng không?",
     "No, it is half a wavelength (không, đó là nửa bước sóng)."
    ]
   ],
   "lenh": [
    [
     "Group one, show the wavelength and the amplitude on the graph.",
     "Nhóm 1 chỉ bước sóng và biên độ trên đồ thị."
    ]
   ],
   "tu": [
    [
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "crest",
     "/krest/",
     "đỉnh sóng"
    ],
    [
     "trough",
     "/trɒf/",
     "hõm sóng"
    ],
    [
     "instant",
     "/ˈɪnstənt/",
     "thời điểm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đọc đồ thị; suy luận từng bước — Theo PPT phần “Làm việc nhóm” (Nhóm 1: biên độ, bước sóng) và các slide “Biên độ sóng (A)”, “Bước sóng”; SGK III tr.34, Hình 8.3 (dùng lại hình trang tóm tắt ../bai/hinh/vl11-b08-buoc-song.svg). PPT ghi “độ lệch lớn nhất”, SGK ghi “độ dịch chuyển lớn nhất” – dùng chữ SGK. Nhấn mạnh chữ “gần nhau nhất” (lỗi hay gặp ở câu trắc nghiệm slide 18). Có thể chia 4 nhóm ngay đầu tiết 2 như PPT (5 phút), rồi dùng slide 10–12 để chốt."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các đại lượng đặc trưng. Biểu thức v = λf",
    "en": "Period 1 · Activity 2.2. Wave quantities. v = λf"
   },
   "tieu": {
    "vi": "Chu kì, tần số, tốc độ truyền sóng. Liên hệ λ = vT = v/f",
    "en": "Period, frequency, wave speed. The relation λ = vT = v/f"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Chu kì T** của sóng bằng chu kì dao động của phần tử sóng (đơn vị: giây). **Tần số** f = 1/T (đơn vị: Hz).",
       "en": "**Period T** of a wave equals the period of oscillation of the particles (unit: second). **Frequency** f = 1/T (unit: Hz)."
      },
      {
       "vi": "**Tốc độ truyền sóng v:** tốc độ lan truyền dao động trong không gian (m/s).",
       "en": "**Wave speed v:** how fast the oscillation travels through space (m/s)."
      }
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "Trong một chu kì T, sóng truyền được quãng đường λ, nên v = λ/T: **λ = vT = v/f** (hay v = λf).",
       "en": "In one period T, the wave travels a distance λ, so v = λ/T: **λ = vT = v/f** (or v = λf)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Em có biết?** Tốc độ truyền sóng chỉ phụ thuộc vào tính chất của môi trường (tính đàn hồi, mật độ, nhiệt độ), không phụ thuộc vào tần số của nguồn. Thường v(rắn) > v(lỏng) > v(khí). Khi sóng truyền sang môi trường khác, **tần số không đổi**, tốc độ và bước sóng thay đổi.",
      "en": "**Did you know?** The wave speed depends only on the properties of the medium (elasticity, density, temperature), not on the source frequency. Usually v(solid) > v(liquid) > v(gas). When a wave enters another medium, **the frequency stays the same**, while the speed and wavelength change."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Sóng âm tần số 440 Hz truyền trong không khí với tốc độ 340 m/s. Bước sóng xấp xỉ",
       "en": "A 440 Hz sound wave travels through air at 340 m/s. Its wavelength is about"
      },
      "chon": [
       {
        "vi": "0,77 m.",
        "en": "0.77 m."
       },
       {
        "vi": "1,29 m.",
        "en": "1.29 m."
       },
       {
        "vi": "150 km.",
        "en": "150 km."
       },
       {
        "vi": "0,13 m.",
        "en": "0.13 m."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "λ = v/f = 340/440 ≈ 0,77 m.",
       "en": "λ = v/f = 340/440 ≈ 0.77 m."
      }
     }
    }
   ],
   "giang": [
    [
     "The period of the wave is the period of each particle.",
     "Chu kì của sóng là chu kì dao động của mỗi phần tử."
    ],
    [
     "In one period, the wave travels one wavelength. So lambda equals v times T.",
     "Trong một chu kì sóng truyền được một bước sóng. Vậy λ = vT."
    ],
    [
     "The wave speed depends only on the medium, not on the frequency.",
     "Tốc độ sóng chỉ phụ thuộc môi trường, không phụ thuộc tần số."
    ]
   ],
   "hoiGV": [
    [
     "A wave has a frequency of 50 Hz and a speed of 20 m/s. Find the wavelength.",
     "Sóng có tần số 50 Hz, tốc độ 20 m/s. Tính bước sóng.",
     "λ = v/f = 20/50 = 0.4 m."
    ],
    [
     "If we double the frequency in the same medium, what happens to the wavelength?",
     "Tăng gấp đôi tần số trong cùng môi trường thì bước sóng thế nào?",
     "It halves, because v stays the same (giảm một nửa vì v không đổi)."
    ]
   ],
   "lenh": [
    [
     "Group two and group three, present your answers.",
     "Nhóm 2 và nhóm 3 trình bày."
    ]
   ],
   "tu": [
    [
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "frequency",
     "/ˈfriːkwənsi/",
     "tần số"
    ],
    [
     "wave speed",
     "/weɪv spiːd/",
     "tốc độ truyền sóng"
    ],
    [
     "reciprocal",
     "/rɪˈsɪprəkl/",
     "nghịch đảo"
    ]
   ],
   "meo": "Theo PPT (Nhóm 2: chu kì, tần số; Nhóm 3: tần số góc, tốc độ truyền sóng; slide “Tốc độ truyền sóng (v)”, “Chú ý: rắn – lỏng – khí; truyền sang môi trường khác thì tần số không đổi”; Note “Tốc độ truyền sóng chỉ phụ thuộc vào tính chất của môi trường…”) và SGK tr.34 (Em có biết). Tần số góc ω = 2πf của PPT không có trong SGK Bài 8 – chỉ nhắc miệng (đã học Bài 2). Câu 440 Hz lấy từ trang tóm tắt (tính lại 0,7727 m)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các đại lượng đặc trưng. Biểu thức v = λf",
    "en": "Period 1 · Activity 2.2. Wave quantities. v = λf"
   },
   "tieu": {
    "vi": "Cường độ sóng",
    "en": "Wave intensity"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Cường độ sóng I** là năng lượng sóng truyền qua một đơn vị diện tích vuông góc với phương truyền sóng trong một đơn vị thời gian: **I = E/(S·Δt)**. Đơn vị: J/(s·m²) = **W/m²**.",
       "en": "**Wave intensity I** is the wave energy passing through a unit area perpendicular to the direction of travel per unit time: **I = E/(SΔt)**. Unit: J/(s·m²) = **W/m²**."
      }
     ]
    },
    {
     "p": {
      "vi": "E là năng lượng sóng truyền qua diện tích S vuông góc với phương truyền sóng trong thời gian Δt. Vì E/Δt là công suất P nên cũng viết I = P/S.",
      "en": "E is the wave energy passing through an area S perpendicular to the direction of travel in a time Δt. Since E/Δt is the power P, we can also write I = P/S."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Sóng mang năng lượng 6 J truyền qua diện tích 2 m² (vuông góc với phương truyền) trong 3 s. Cường độ sóng bằng",
       "en": "A wave carries 6 J of energy through an area of 2 m² (perpendicular to its direction of travel) in 3 s. Its intensity is"
      },
      "chon": [
       {
        "vi": "1 W/m².",
        "en": "1 W/m²."
       },
       {
        "vi": "9 W/m².",
        "en": "9 W/m²."
       },
       {
        "vi": "4 W/m².",
        "en": "4 W/m²."
       },
       {
        "vi": "36 W/m².",
        "en": "36 W/m²."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "I = E/(S·Δt) = 6/(2 · 3) = 1 W/m².",
       "en": "I = E/(SΔt) = 6/(2 × 3) = 1 W/m²."
      }
     }
    }
   ],
   "giang": [
    [
     "Wave intensity tells us how much energy a wave carries through each square metre every second.",
     "Cường độ sóng cho biết mỗi giây sóng mang bao nhiêu năng lượng qua mỗi mét vuông."
    ],
    [
     "The unit is watts per square metre.",
     "Đơn vị là oát trên mét vuông."
    ],
    [
     "The intensity decreases as the wave spreads out from the source.",
     "Cường độ giảm khi sóng lan rộng ra xa nguồn."
    ]
   ],
   "hoiGV": [
    [
     "Why is a sound quieter when you are far from the loudspeaker?",
     "Vì sao đứng xa loa thì nghe nhỏ hơn?",
     "The energy spreads over a bigger area, so the intensity is smaller (năng lượng trải trên diện tích lớn hơn nên cường độ nhỏ hơn)."
    ]
   ],
   "lenh": [
    [
     "Group four, read the definition aloud.",
     "Nhóm 4 đọc to định nghĩa."
    ]
   ],
   "tu": [
    [
     "wave intensity",
     "/weɪv ɪnˈtensəti/",
     "cường độ sóng"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ],
    [
     "watt per square metre",
     "/wɒt pə skweə ˈmiːtə(r)/",
     "oát trên mét vuông"
    ]
   ],
   "meo": "Theo PPT (Nhóm 4: cường độ sóng; slide “Cường độ sóng (I)” – đơn vị bị mất khi đọc, dựng lại W/m² theo SGK) và SGK tr.34: I = E/(S·Δt). Bài tập 6 J – 2 m² – 3 s là ví dụ bài giảng thêm (tính lại 1 W/m²). Sự truyền năng lượng của sóng học kĩ ở Bài 9."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các đại lượng đặc trưng. Biểu thức v = λf",
    "en": "Period 1 · Activity 2.2. Wave quantities. v = λf"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: đo bước sóng, chu kì và tính tốc độ sóng",
    "en": "Virtual lab: measure the wavelength and period, then find the wave speed"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Sóng trên sợi dây (PhET Wave on a String)",
          "en": "Wave on a String (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/wave-on-a-string/latest/wave-on-a-string_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "14/12/2026: mở trong trình duyệt, tiêu đề trang “Wave on a String”",
         "ds": [
          {
           "vi": "Chọn Oscillate (dao động), No End (đầu dây tự do, không phản xạ); bật Rulers (thước) và Timer (đồng hồ).",
           "en": "Choose Oscillate and No End; turn on the Rulers and the Timer."
          },
          {
           "vi": "Bấm tạm dừng, dùng thước đo khoảng cách giữa hai đỉnh liền kề → λ.",
           "en": "Pause, then use the ruler to measure the distance between two neighbouring crests: λ."
          },
          {
           "vi": "Dùng đồng hồ đo thời gian 10 dao động của một điểm trên dây → T; tính v = λ/T.",
           "en": "Use the timer to measure 10 oscillations of a point on the string: T. Work out v = λ/T."
          },
          {
           "vi": "Tăng tần số (Frequency): λ giảm, v không đổi. Giảm độ căng (Tension): v giảm (môi trường thay đổi).",
           "en": "Increase the frequency: λ gets shorter, v stays the same. Reduce the tension: v falls (the medium has changed)."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Sóng mặt nước (PhET Waves Intro – màn hình Water)",
          "en": "Waves Intro – the Water screen (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/waves-intro/latest/waves-intro_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "14/12/2026: mở trong trình duyệt, tiêu đề trang “Waves Intro”",
         "ds": [
          {
           "vi": "Chọn màn hình Water, bật vòi nhỏ giọt: gợn sóng tròn lan ra như Hình 8.1.",
           "en": "Choose the Water screen and turn on the dripping tap: circular ripples spread out as in Figure 8.1."
          },
          {
           "vi": "Bật Side View (nhìn ngang) để thấy mặt cắt hình sin; dùng thước đo λ.",
           "en": "Turn on the Side View to see the sine-shaped cross-section; measure λ with the tape measure."
          },
          {
           "vi": "Đổi tần số, biên độ; quan sát bước sóng và độ cao gợn sóng thay đổi.",
           "en": "Change the frequency and amplitude; watch the wavelength and the height of the ripples change."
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
     "Let's measure a wave in a virtual lab.",
     "Cùng đo một sóng trong phòng thí nghiệm ảo."
    ],
    [
     "Pause the string and measure the distance between two neighbouring crests.",
     "Tạm dừng sợi dây và đo khoảng cách giữa hai đỉnh liền kề."
    ],
    [
     "Time ten oscillations, then divide by ten to get the period.",
     "Đo thời gian mười dao động rồi chia mười để được chu kì."
    ],
    [
     "Now increase the frequency. What happens to the wavelength and the speed?",
     "Giờ tăng tần số. Bước sóng và tốc độ thay đổi thế nào?"
    ]
   ],
   "hoiGV": [
    [
     "Why do we time ten oscillations instead of one?",
     "Vì sao đo thời gian mười dao động chứ không phải một?",
     "To reduce the error (để giảm sai số)."
    ],
    [
     "What changes the wave speed in the simulation?",
     "Trong mô phỏng, điều gì làm thay đổi tốc độ sóng?",
     "The tension (the medium), not the frequency (độ căng – tức là môi trường, không phải tần số)."
    ]
   ],
   "lenh": [
    [
     "Record your readings in the table.",
     "Ghi số đo vào bảng."
    ],
    [
     "Change only one setting at a time.",
     "Mỗi lần chỉ thay đổi một thông số."
    ]
   ],
   "tu": [
    [
     "virtual lab",
     "/ˈvɜːtʃuəl læb/",
     "phòng thí nghiệm ảo"
    ],
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng, độ căng"
    ],
    [
     "ruler",
     "/ˈruːlə(r)/",
     "thước"
    ],
    [
     "timer",
     "/ˈtaɪmə(r)/",
     "đồng hồ bấm giờ"
    ]
   ],
   "meo": "Slide thêm (góc thí nghiệm): năng lực số 5.2.NC1c (tuỳ chỉnh thông số phần mềm mô phỏng sóng) theo Phụ lục III. Cần mạng: “▶ Mở ngay trên slide” hoặc “↗ Mở tab mới”. Bản tiếng Việt: thay locale=en bằng locale=vi trong đường dẫn. Không có mạng: dùng sợi dây mềm 3–4 m cho học sinh rung thật, hoặc bỏ qua slide này (thiếu giờ). Số đo ghi vào bảng để dùng ở slide 17 (1.3.NC1b)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các đại lượng đặc trưng. Biểu thức v = λf",
    "en": "Period 1 · Activity 2.2. Wave quantities. v = λf"
   },
   "tieu": {
    "vi": "Ví dụ: tính chu kì, tần số, tốc độ, bước sóng",
    "en": "Worked examples: period, frequency, speed, wavelength"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Ví dụ 1 (Worksheet 8, tài liệu tập huấn):** Sóng ngang trên dây có bước sóng 8,0 cm khi tần số nguồn là 25 Hz. Tính a) chu kì; b) tốc độ sóng.",
      "en": "**Example 1 (Worksheet 8, training guide):** A transverse wave on a string has a wavelength of 8.0 cm when the source frequency is 25 Hz. Find a) the period; b) the wave speed."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi đơn vị: λ = 8,0 cm = 0,080 m; f = 25 Hz.",
       "en": "Convert: λ = 8.0 cm = 0.080 m; f = 25 Hz."
      },
      {
       "vi": "a) T = 1/f = 1/25 = 0,040 s.",
       "en": "a) T = 1/f = 1/25 = 0.040 s."
      },
      {
       "vi": "b) v = λf = 0,080 · 25 = 2,0 m/s.",
       "en": "b) v = λf = 0.080 × 25 = 2.0 m/s."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Ví dụ 2:** Một chiếc phao nhô lên 10 lần trong 18 s; khoảng cách giữa hai đỉnh sóng liên tiếp là 2 m. Tính chu kì, tần số, tốc độ truyền sóng.",
      "en": "**Example 2:** A float rises 10 times in 18 s; the distance between two neighbouring crests is 2 m. Find the period, frequency and wave speed."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chu kì của sóng trong Ví dụ 2 là",
       "en": "The period of the wave in Example 2 is"
      },
      "chon": [
       {
        "vi": "1,8 s.",
        "en": "1.8 s."
       },
       {
        "vi": "2 s.",
        "en": "2 s."
       },
       {
        "vi": "0,5 s.",
        "en": "0.5 s."
       },
       {
        "vi": "9 s.",
        "en": "9 s."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "10 lần nhô lên ứng với 9 khoảng thời gian bằng một chu kì: T = 18/9 = 2 s; f = 0,5 Hz; λ = 2 m nên v = λ/T = 1 m/s.",
       "en": "10 rises make 9 periods: T = 18/9 = 2 s; f = 0.5 Hz; λ = 2 m, so v = λ/T = 1 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "First, convert the wavelength to metres.",
     "Đầu tiên, đổi bước sóng ra mét."
    ],
    [
     "The period is the reciprocal of the frequency.",
     "Chu kì là nghịch đảo của tần số."
    ],
    [
     "Careful: ten rises make only nine periods.",
     "Cẩn thận: mười lần nhô lên chỉ ứng với chín chu kì."
    ]
   ],
   "hoiGV": [
    [
     "Why do 10 rises make 9 periods, not 10?",
     "Vì sao 10 lần nhô lên chỉ là 9 chu kì?",
     "We start timing at the first rise, so there are 9 gaps between 10 rises (bắt đầu tính từ lần nhô thứ nhất, giữa 10 lần có 9 khoảng)."
    ]
   ],
   "lenh": [
    [
     "Two volunteers, solve the examples on the board.",
     "Hai bạn xung phong lên bảng giải ví dụ."
    ]
   ],
   "tu": [
    [
     "convert",
     "/kənˈvɜːt/",
     "đổi (đơn vị)"
    ],
    [
     "float",
     "/fləʊt/",
     "phao"
    ],
    [
     "worked example",
     "/wɜːkt ɪɡˈzɑːmpl/",
     "ví dụ mẫu"
    ]
   ],
   "meo": "Ví dụ 1 là “Worked example” của Worksheet 8 (tài liệu tập huấn Bộ GD&ĐT, Lesson 8; công thức trong tài liệu bị mất → dựng lại, đáp số 0,040 s và 2,0 m/s). Ví dụ 2 lấy từ trang tóm tắt bài (tính lại: T = 2 s, f = 0,5 Hz, v = 1 m/s). Lỗi hay gặp: lấy 18/10."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa sóng và dao động của phần tử môi trường",
    "en": "Period 2 · Activity 2.3. Waves and the oscillation of particles in the medium"
   },
   "tieu": {
    "vi": "II.2. Sự lệch pha của các phần tử trên phương truyền sóng",
    "en": "II.2. The phase difference between particles along the direction of travel"
   },
   "khoi": [
    {
     "hinh": "vl11-bai08/lan-truyen-song.svg",
     "w": 800,
     "h": 500,
     "alt": "Hình dạng sóng mặt nước tại các thời điểm T/4, T/2, 3T/4, T; các điểm O, M, N, P, Q cách nhau λ/4",
     "chu": {
      "vi": "Hình 8.2 (vẽ lại). Sóng hình sin truyền từ O theo phương Ox; chấm đỏ là nơi sóng vừa truyền tới.",
      "en": "Figure 8.2 (redrawn). A sine wave travels from O along Ox; the red dot shows how far the wave has reached."
     }
    },
    {
     "ds": [
      {
       "vi": "t = 0: phần tử tại O bắt đầu đi lên. t = T/4: O lên tới biên, sóng tới M cách O một đoạn vT/4 = λ/4; M **trễ pha π/2** so với O.",
       "en": "t = 0: the particle at O starts moving up. t = T/4: O reaches its highest point and the wave reaches M, vT/4 = λ/4 from O; M **lags O by π/2**."
      },
      {
       "vi": "t = T/2: O về vị trí cân bằng, M lên tới biên, sóng tới N cách O một đoạn vT/2 = λ/2; N trễ pha π/2 so với M, **trễ pha π** so với O.",
       "en": "t = T/2: O is back at equilibrium, M is at its highest point, the wave reaches N, vT/2 = λ/2 from O; N lags M by π/2 and **lags O by π**."
      },
      {
       "vi": "**Sự lệch pha** giữa các phần tử dao động trên phương truyền sóng tạo nên **hình ảnh của sóng**.",
       "en": "**The phase difference** between particles along the direction of travel makes **the shape of the wave**."
      }
     ]
    }
   ],
   "giang": [
    [
     "At time zero, the particle at O starts to move up. The others are still at rest.",
     "Tại thời điểm 0, phần tử tại O bắt đầu đi lên. Các phần tử khác còn đứng yên."
    ],
    [
     "After a quarter of a period, the wave reaches M. M is a quarter of a wavelength from O.",
     "Sau một phần tư chu kì, sóng tới M. M cách O một phần tư bước sóng."
    ],
    [
     "M starts later, so M lags behind O by pi over two.",
     "M bắt đầu muộn hơn nên M trễ pha π/2 so với O."
    ],
    [
     "After one full period, the wave has travelled one wavelength.",
     "Sau đúng một chu kì, sóng truyền được một bước sóng."
    ]
   ],
   "hoiGV": [
    [
     "How far does the wave travel in half a period?",
     "Trong nửa chu kì sóng truyền được bao xa?",
     "Half a wavelength, λ/2 (nửa bước sóng)."
    ],
    [
     "Is N moving up or down at t = T/2?",
     "Tại t = T/2, N đang đi lên hay đi xuống?",
     "N is just starting to move up, like O at t = 0 (N vừa bắt đầu đi lên, giống O lúc t = 0)."
    ]
   ],
   "lenh": [
    [
     "Look at each row of the figure from top to bottom.",
     "Nhìn từng hàng của hình từ trên xuống."
    ]
   ],
   "tu": [
    [
     "lag behind",
     "/læɡ bɪˈhaɪnd/",
     "trễ (pha) so với"
    ],
    [
     "phase",
     "/feɪz/",
     "pha"
    ],
    [
     "at rest",
     "/ət rest/",
     "đứng yên"
    ],
    [
     "quarter",
     "/ˈkwɔːtə(r)/",
     "một phần tư"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Phân tích đồ thị, trao đổi cặp — Theo PPT slide “Sự lệch pha của các phần tử môi trường trên phương truyền sóng” (các thời điểm T/4, T/2, 3T/4, T; công thức trong PPT bị mất khi đọc → dựng lại theo SGK II.2 tr.33: d = vT/4 = λ/4, trễ pha π/2; d = vT/2 = λ/2, trễ pha π). Hình 8.2 vẽ lại bằng u = A sin(ωt − 2πx/λ). Có thể cho học sinh “sóng người” ở slide 9 dừng lại đúng các thời điểm để minh hoạ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa sóng và dao động của phần tử môi trường",
    "en": "Period 2 · Activity 2.3. Waves and the oscillation of particles in the medium"
   },
   "tieu": {
    "vi": "Điểm nào cùng pha, ngược pha, vuông pha?",
    "en": "Which points are in phase, in antiphase, or π/2 out of phase?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.33):** Trong đồ thị của sóng Hình 8.2d (hàng t = T), những điểm nào trong các điểm O, M, N, P, Q trên phương Ox dao động lệch pha π/2, ngược pha, đồng pha với nhau?",
      "en": "**Question (p.33):** In Figure 8.2d (the row t = T), which of the points O, M, N, P, Q on Ox oscillate π/2 out of phase, in antiphase, or in phase?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Khoảng cách",
        "en": "Distance apart"
       },
       {
        "vi": "Độ lệch pha",
        "en": "Phase difference"
       },
       {
        "vi": "Các cặp điểm",
        "en": "Pairs of points"
       }
      ],
      "hang": [
       [
        {
         "vi": "λ/4",
         "en": "λ/4"
        },
        {
         "vi": "π/2 (vuông pha)",
         "en": "π/2"
        },
        {
         "vi": "O và M; M và N; N và P; P và Q",
         "en": "O and M; M and N; N and P; P and Q"
        }
       ],
       [
        {
         "vi": "λ/2",
         "en": "λ/2"
        },
        {
         "vi": "π (ngược pha)",
         "en": "π (antiphase)"
        },
        {
         "vi": "O và N; M và P; N và Q",
         "en": "O and N; M and P; N and Q"
        }
       ],
       [
        {
         "vi": "λ",
         "en": "λ"
        },
        {
         "vi": "2π (cùng pha)",
         "en": "2π (in phase)"
        },
        {
         "vi": "O và Q",
         "en": "O and Q"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai điểm gần nhau nhất trên phương truyền sóng dao động **cùng pha** cách nhau",
       "en": "The two nearest points along the direction of travel that oscillate **in phase** are"
      },
      "chon": [
       {
        "vi": "λ/4.",
        "en": "λ/4 apart."
       },
       {
        "vi": "λ/2.",
        "en": "λ/2 apart."
       },
       {
        "vi": "λ.",
        "en": "λ apart."
       },
       {
        "vi": "2λ.",
        "en": "2λ apart."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Cách nhau một bước sóng thì độ lệch pha 2π: cùng pha. Đây cũng là một cách định nghĩa bước sóng (slide 12).",
       "en": "One wavelength apart gives a phase difference of 2π: in phase. This is also a way to define the wavelength (slide 12)."
      }
     }
    }
   ],
   "giang": [
    [
     "Points one wavelength apart oscillate in phase.",
     "Hai điểm cách nhau một bước sóng dao động cùng pha."
    ],
    [
     "Points half a wavelength apart oscillate in antiphase.",
     "Hai điểm cách nhau nửa bước sóng dao động ngược pha."
    ],
    [
     "Points a quarter of a wavelength apart are pi over two out of phase.",
     "Hai điểm cách nhau một phần tư bước sóng dao động vuông pha."
    ]
   ],
   "hoiGV": [
    [
     "Look at M and P. One is at a trough, the other at a crest. Are they in phase?",
     "Nhìn M và P: một điểm ở hõm, một điểm ở đỉnh. Chúng cùng pha không?",
     "No, they are in antiphase (không, chúng ngược pha)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh một phút."
    ]
   ],
   "tu": [
    [
     "in phase",
     "/ɪn feɪz/",
     "cùng pha"
    ],
    [
     "in antiphase",
     "/ɪn ˈæntifeɪz/",
     "ngược pha"
    ],
    [
     "out of phase",
     "/aʊt əv feɪz/",
     "lệch pha"
    ]
   ],
   "meo": "Theo câu hỏi SGK tr.33 và PPT (“Hãy chỉ ra những điểm dao động cùng pha, ngược pha và vuông pha?” – “Những điểm cách nhau một bước sóng… cùng pha, nửa bước sóng… ngược pha, ¼ bước sóng… vuông pha”). SGK không có đáp án; bảng do bài giảng lập theo Hình 8.2d vẽ lại (O, M, N, P, Q cách đều λ/4). Hết tiết 1."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa sóng và dao động của phần tử môi trường",
    "en": "Period 2 · Activity 2.3. Waves and the oscillation of particles in the medium"
   },
   "tieu": {
    "vi": "Em là “thuật toán”: tìm đỉnh sóng từ số liệu",
    "en": "You are the “algorithm”: find the crests from the data"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một cảm biến đo li độ u của mặt nước tại các vị trí x (cùng một thời điểm):",
      "en": "A sensor measures the displacement u of the water surface at positions x (at the same instant):"
     }
    },
    {
     "bang": {
      "dau": [
       "x (cm)",
       "0",
       "10",
       "20",
       "30",
       "40",
       "50",
       "60",
       "70",
       "80",
       "90",
       "100"
      ],
      "hang": [
       [
        {
         "vi": "u (cm)",
         "en": "u (cm)"
        },
        {
         "vi": "2,9",
         "en": "2.9"
        },
        {
         "vi": "0,1",
         "en": "0.1"
        },
        {
         "vi": "−3,0",
         "en": "−3.0"
        },
        {
         "vi": "−0,1",
         "en": "−0.1"
        },
        {
         "vi": "3,1",
         "en": "3.1"
        },
        {
         "vi": "0,0",
         "en": "0.0"
        },
        {
         "vi": "−2,9",
         "en": "−2.9"
        },
        {
         "vi": "0,1",
         "en": "0.1"
        },
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "−0,1",
         "en": "−0.1"
        },
        {
         "vi": "−3,1",
         "en": "−3.1"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**Quy tắc (thuật toán):** một điểm là **đỉnh** nếu u lớn hơn u của hai điểm bên cạnh; **hõm** nếu nhỏ hơn hai điểm bên cạnh (điểm ở hai đầu bảng: so với một điểm bên cạnh).",
       "en": "**Rule (algorithm):** a point is a **crest** if its u is bigger than both neighbours; a **trough** if it is smaller than both (for the first and last points: compare with the one neighbour)."
      },
      {
       "vi": "λ = khoảng cách hai đỉnh liền kề; A = (trung bình u ở đỉnh − trung bình u ở hõm)/2.",
       "en": "λ = the distance between neighbouring crests; A = (mean u at crests − mean u at troughs)/2."
      },
      {
       "vi": "**Không có máy:** làm trên giấy. **Có máy:** nhập hai cột x, u vào bảng tính, vẽ biểu đồ đường (1.3.NC1b, 3.1.NC1a).",
       "en": "**No computer:** do it on paper. **With a computer:** type columns x and u into a spreadsheet and draw a line chart (1.3.NC1b, 3.1.NC1a)."
      }
     ]
    },
    {
     "hinh": "vl11-bai08/ai-nhan-dien-song.svg",
     "w": 800,
     "h": 260,
     "alt": "Sơ đồ khối hệ thống AI nhận diện đồ thị sóng: đầu vào, xử lí tìm đỉnh, kết quả, hiển thị",
     "chu": {
      "vi": "Hệ thống AI nhận diện đồ thị sóng: đầu vào → xử lí → kết quả → hiển thị (NLd).",
      "en": "A wave-recognising AI system: input → processing → output → display (NLd)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo quy tắc trên, bước sóng và biên độ của sóng là",
       "en": "Using the rule, the wavelength and amplitude of the wave are"
      },
      "chon": [
       {
        "vi": "λ = 40 cm, A ≈ 3,0 cm.",
        "en": "λ = 40 cm, A ≈ 3.0 cm."
       },
       {
        "vi": "λ = 20 cm, A ≈ 3,0 cm.",
        "en": "λ = 20 cm, A ≈ 3.0 cm."
       },
       {
        "vi": "λ = 40 cm, A ≈ 6,1 cm.",
        "en": "λ = 40 cm, A ≈ 6.1 cm."
       },
       {
        "vi": "λ = 80 cm, A ≈ 3,1 cm.",
        "en": "λ = 80 cm, A ≈ 3.1 cm."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đỉnh tại x = 0; 40; 80 cm → λ = 40 cm. Trung bình u ở đỉnh = (2,9 + 3,1 + 3,0)/3 = 3,0 cm; ở hõm = (−3,0 − 2,9 − 3,1)/3 = −3,0 cm → A = (3,0 + 3,0)/2 = 3,0 cm. Lấy trung bình nhiều đỉnh giúp giảm sai số đo.",
       "en": "Crests at x = 0, 40 and 80 cm, so λ = 40 cm. Mean u at crests = (2.9 + 3.1 + 3.0)/3 = 3.0 cm; at troughs = (−3.0 − 2.9 − 3.1)/3 = −3.0 cm, so A = (3.0 + 3.0)/2 = 3.0 cm. Averaging several crests reduces the measurement error."
      }
     }
    }
   ],
   "giang": [
    [
     "Imagine you are a computer. You only have numbers, not a picture.",
     "Hãy tưởng tượng em là máy tính. Em chỉ có các con số, không có hình."
    ],
    [
     "Follow the rule: a crest is bigger than both of its neighbours.",
     "Làm theo quy tắc: đỉnh lớn hơn cả hai điểm bên cạnh."
    ],
    [
     "This is how AI recognises patterns in wave graphs, but much faster and with millions of numbers.",
     "AI nhận diện mẫu trong đồ thị sóng như vậy, nhưng nhanh hơn rất nhiều và với hàng triệu con số."
    ]
   ],
   "hoiGV": [
    [
     "Is the machine better than reading the graph by hand?",
     "Máy có tốt hơn đọc đồ thị bằng tay không?",
     "Faster and never tired, but it needs good data and a person to check (nhanh, không mỏi, nhưng cần dữ liệu tốt và người kiểm tra)."
    ],
    [
     "If the sensor gives a wrong number, what can happen?",
     "Nếu cảm biến đo sai một số thì sao?",
     "The algorithm may find a false crest, so we must check the result (thuật toán có thể nhận nhầm đỉnh, cần kiểm tra lại)."
    ]
   ],
   "lenh": [
    [
     "Work in your group and find the crests.",
     "Làm theo nhóm và tìm các đỉnh."
    ],
    [
     "Type the data into two columns.",
     "Nhập số liệu vào hai cột."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "peak",
     "/piːk/",
     "đỉnh"
    ],
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "kết quả, đầu ra"
    ]
   ],
   "meo": "Hoạt động năng lực số/AI theo Phụ lục III (1.3.NC1b, 3.1.NC1a; mục tiêu AI nhận diện mẫu đồ thị hình sin; NLc so với đọc đồ thị thủ công; NLd sơ đồ đầu vào – mô hình – hiển thị), làm được cả khi không có mạng (bảng in). Số liệu do bài giảng tạo từ u = 3cos(2πx/40) cm cộng sai số ±0,1 cm. Liên hệ: hệ thống cảnh báo sóng thần dùng cảm biến và thuật toán phân tích sóng."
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
         "vi": "Câu 1. Chọn phát biểu đúng khi nói về sóng cơ học.",
         "en": "Question 1. Choose the correct statement about mechanical waves."
        },
        "chon": [
         "A. Là quá trình lan truyền trong không gian của các phần tử vật chất / the travel of particles of matter through space",
         "B. Là quá trình lan truyền của dao động theo thời gian / the spreading of an oscillation in time",
         "C. Là những dao động cơ học lan truyền trong môi trường vật chất theo thời gian / mechanical oscillations travelling through a material medium",
         "D. Là sự lan truyền của biên độ theo thời gian / the travel of the amplitude in time"
        ],
        "dung": 2,
        "dap": {
         "vi": "C. Sóng cơ là dao động (biến dạng) cơ lan truyền trong môi trường; các phần tử vật chất không đi theo sóng.",
         "en": "C. A mechanical wave is a mechanical oscillation (disturbance) travelling through a medium; the particles do not travel with the wave."
        }
       },
       {
        "cau": {
         "vi": "Câu 2. Tốc độ truyền sóng cơ giảm dần trong các môi trường theo thứ tự nào?",
         "en": "Question 2. In which order of media does the speed of a mechanical wave decrease?"
        },
        "chon": [
         "A. Rắn, khí và lỏng / solid, gas, liquid",
         "B. Khí, lỏng và rắn / gas, liquid, solid",
         "C. Rắn, lỏng và khí / solid, liquid, gas",
         "D. Lỏng, khí và rắn / liquid, gas, solid"
        ],
        "dung": 2,
        "dap": {
         "vi": "C. Thường v(rắn) > v(lỏng) > v(khí).",
         "en": "C. Usually v(solid) > v(liquid) > v(gas)."
        }
       },
       {
        "cau": {
         "vi": "Câu 3. Cường độ sóng được xác định bởi",
         "en": "Question 3. Wave intensity is defined as"
        },
        "chon": [
         "A. Áp suất tại một điểm khi sóng truyền qua / the pressure at a point as the wave passes",
         "B. Năng lượng sóng truyền qua một đơn vị diện tích vuông góc với phương truyền trong một đơn vị thời gian / the energy passing through a unit area perpendicular to the direction of travel per unit time",
         "C. Bình phương biên độ tại một điểm / the square of the amplitude at a point",
         "D. Áp suất và biên độ / the pressure and the amplitude"
        ],
        "dung": 1,
        "dap": {
         "vi": "B. I = E/(S·Δt), đơn vị W/m².",
         "en": "B. I = E/(SΔt), in W/m²."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm.",
         "en": "Lucky box! Your team gets two points."
        }
       },
       {
        "cau": {
         "vi": "Câu 4. Chọn phát biểu đúng. Tốc độ truyền âm",
         "en": "Question 4. Choose the correct statement. The speed of sound"
        },
        "chon": [
         "A. Lớn nhất trong chân không, bằng 3·10⁸ m/s / is greatest in a vacuum, 3 × 10⁸ m/s",
         "B. Tăng khi mật độ vật chất của môi trường giảm / rises when the density of the medium falls",
         "C. Tăng khi độ đàn hồi của môi trường càng lớn / rises when the medium is more elastic",
         "D. Giảm khi nhiệt độ của môi trường tăng / falls when the temperature rises"
        ],
        "dung": 2,
        "dap": {
         "vi": "C. Âm không truyền được trong chân không (A sai); môi trường càng đàn hồi, tốc độ càng lớn.",
         "en": "C. Sound cannot travel through a vacuum (A is wrong); the more elastic the medium, the faster the sound."
        }
       },
       {
        "cau": {
         "vi": "Câu 5. Bước sóng được định nghĩa là",
         "en": "Question 5. The wavelength is defined as"
        },
        "chon": [
         "A. Khoảng cách giữa hai điểm gần nhau nhất trên cùng một phương truyền sóng dao động cùng pha / the distance between the nearest two points on the same line of travel that oscillate in phase",
         "B. Quãng đường sóng truyền được trong hai chu kì / the distance the wave travels in two periods",
         "C. Khoảng cách giữa hai điểm trên cùng một phương truyền sóng dao động cùng pha / the distance between any two points on the same line of travel that oscillate in phase",
         "D. Quãng đường sóng truyền được trong nửa chu kì / the distance the wave travels in half a period"
        ],
        "dung": 0,
        "dap": {
         "vi": "A. (C thiếu chữ “gần nhau nhất”; trong một chu kì – không phải hai chu kì hay nửa chu kì – sóng truyền được λ.)",
         "en": "A. (C misses the word “nearest”; the wave travels λ in one period – not two periods or half a period.)"
        }
       },
       {
        "cau": {
         "vi": "Câu 6. Công thức liên hệ tốc độ truyền sóng v, bước sóng λ, chu kì T và tần số f là",
         "en": "Question 6. The relation between wave speed v, wavelength λ, period T and frequency f is"
        },
        "chon": [
         "A. λ = vf = v/T",
         "B. λT = vf",
         "C. λ = vT = v/f",
         "D. v = λT = λ/f"
        ],
        "dung": 2,
        "dap": {
         "vi": "C. λ = vT = v/f.",
         "en": "C. λ = vT = v/f."
        }
       },
       {
        "cau": {
         "vi": "Câu 7 (SGK tr.35). Thuyền dao động 24 lần trong 40 s, tạo sóng cao 12 cm so với mặt hồ yên lặng; ngọn sóng tới bờ cách thuyền 10 m sau 5 s. Tìm a) chu kì; b) tốc độ sóng; c) bước sóng; d) biên độ.",
         "en": "Question 7 (p.35). A boat makes 24 oscillations in 40 s, producing waves 12 cm above the calm lake; a crest reaches the shore 10 m away after 5 s. Find a) the period; b) the wave speed; c) the wavelength; d) the amplitude."
        },
        "dap": {
         "vi": "a) T = 40/24 ≈ 1,67 s; b) v = 10/5 = 2 m/s; c) λ = vT = 2 · 1,67 ≈ 3,33 m; d) A = 12 cm.",
         "en": "a) T = 40/24 ≈ 1.67 s; b) v = 10/5 = 2 m/s; c) λ = vT = 2 × 1.67 ≈ 3.33 m; d) A = 12 cm."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play Mystery boxes. Each team chooses a box.",
     "Chơi Hộp quà bí mật. Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "In question 5, why is C wrong?",
     "Ở câu 5, vì sao C sai?",
     "It misses the word “nearest” (thiếu chữ “gần nhau nhất”)."
    ]
   ],
   "lenh": [
    [
     "Team four, choose a box.",
     "Đội bốn chọn hộp."
    ],
    [
     "You have thirty seconds.",
     "Các em có ba mươi giây."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "elastic",
     "/ɪˈlæstɪk/",
     "đàn hồi"
    ],
    [
     "density",
     "/ˈdensəti/",
     "mật độ, khối lượng riêng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân — Câu 1–6 là 6 câu “Luyện tập” của PPT (đáp án: C, C, B, C, A, C), ĐÃ SỬA: Câu 2 “khí nà lỏng” → “khí và lỏng”; Câu 3 “cường độ âm” → “cường độ sóng” (đúng bài); Câu 4 “3.108 m/s” mất số mũ → 3·10⁸ m/s; Câu 5 PPT có hai đáp án đúng (A và B “quãng đường sóng truyền đi được trong một chu kì”) → sửa B thành “trong hai chu kì”. Câu 7 là bài “Vận dụng” của PPT (SGK Câu 1 tr.35), tính lại: 1,67 s; 2 m/s; 3,33 m; 12 cm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3.1. Luyện tập",
    "en": "Period 2 · Activity 3.1. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Đúng hay sai?",
    "en": "Game: True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.",
      "en": "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Sóng cơ truyền được trong chân không.",
        "en": "Mechanical waves can travel through a vacuum.",
        "dung": false,
        "giai": {
         "vi": "Sai. Sóng cơ cần môi trường đàn hồi (rắn, lỏng, khí).",
         "en": "False. A mechanical wave needs an elastic medium (solid, liquid or gas)."
        }
       },
       {
        "vi": "Khi sóng truyền qua, các phần tử môi trường chỉ dao động quanh vị trí cân bằng.",
        "en": "As a wave passes, the particles of the medium only oscillate about their equilibrium positions.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Sóng truyền dao động và năng lượng, không truyền vật chất.",
         "en": "True. A wave carries oscillation and energy, not matter."
        }
       },
       {
        "vi": "Khoảng cách giữa hai đỉnh sóng liền kề bằng một bước sóng.",
        "en": "The distance between two neighbouring crests is one wavelength.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Trong cùng một môi trường, tăng tần số của nguồn thì tốc độ truyền sóng tăng.",
        "en": "In the same medium, increasing the source frequency increases the wave speed.",
        "dung": false,
        "giai": {
         "vi": "Sai. Tốc độ chỉ phụ thuộc môi trường; tần số tăng thì bước sóng giảm.",
         "en": "False. The speed depends only on the medium; when the frequency rises, the wavelength falls."
        }
       },
       {
        "vi": "Khi sóng truyền từ môi trường này sang môi trường khác, tần số của sóng không đổi.",
        "en": "When a wave goes from one medium into another, its frequency stays the same.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Tần số do nguồn quyết định; tốc độ và bước sóng thay đổi.",
         "en": "True. The source sets the frequency; the speed and wavelength change."
        }
       },
       {
        "vi": "Hai điểm trên phương truyền sóng cách nhau λ/2 dao động cùng pha.",
        "en": "Two points λ/2 apart along the direction of travel oscillate in phase.",
        "dung": false,
        "giai": {
         "vi": "Sai. Cách nhau λ/2 thì ngược pha.",
         "en": "False. λ/2 apart means in antiphase."
        }
       },
       {
        "vi": "Đơn vị của cường độ sóng là W/m².",
        "en": "The unit of wave intensity is W/m².",
        "dung": true,
        "giai": {
         "vi": "Đúng: J/(s·m²) = W/m².",
         "en": "True: J/(s·m²) = W/m²."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "True or false? Show your cards when I say “Go”.",
     "Đúng hay sai? Giơ thẻ khi thầy/cô nói “Go”."
    ]
   ],
   "hoiGV": [
    [
     "Why is the fourth statement false?",
     "Vì sao câu thứ tư sai?",
     "The wave speed depends only on the medium (tốc độ sóng chỉ phụ thuộc môi trường)."
    ]
   ],
   "lenh": [
    [
     "Show your cards. Go!",
     "Giơ thẻ. Bắt đầu!"
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "nhận định, phát biểu"
    ],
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
   "meo": "Trò chơi đúng/sai thêm theo kết cấu bài, ôn các ý trong Note của PPT (sóng cơ không truyền trong chân không; tốc độ chỉ phụ thuộc môi trường; truyền sang môi trường khác thì tần số không đổi) và câu hỏi Hình 8.2d."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: đo sóng trên mặt hồ, đọc đồ thị dao động kí",
    "en": "Application: measuring waves on a lake, reading an oscilloscope"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.35):** Quan sát hồ nước rộng có gợn sóng lan qua. Hãy đề xuất cách đo chu kì, bước sóng, tốc độ truyền sóng trên mặt nước.",
      "en": "**Question (p.35):** Ripples cross a wide lake. Suggest how to measure the period, wavelength and wave speed on the water."
     }
    },
    {
     "ds": [
      {
       "vi": "**Chu kì:** đếm N lần một chiếc lá (phao) nhô lên trong thời gian t → T = t/(N − 1).",
       "en": "**Period:** count N rises of a leaf (float) in a time t, so T = t/(N − 1)."
      },
      {
       "vi": "**Bước sóng:** đo khoảng cách giữa hai đỉnh sóng liền kề (hai cọc mốc, thước dây; hoặc ảnh chụp có vật chuẩn) – đo nhiều đỉnh rồi chia.",
       "en": "**Wavelength:** measure the distance between neighbouring crests (two marker posts and a tape; or a photo with a reference object) – measure several crests and divide."
      },
      {
       "vi": "**Tốc độ:** v = λ/T, hoặc đo thời gian t một đỉnh sóng đi giữa hai mốc cách nhau d: v = d/t.",
       "en": "**Speed:** v = λ/T, or time a crest moving between two markers a distance d apart: v = d/t."
      }
     ]
    },
    {
     "hinh": "vl11-bai08/do-thi-u-t.svg",
     "w": 800,
     "h": 430,
     "alt": "Đồ thị u – t của một sóng âm trên màn hình dao động kí, mỗi ô ngang 1 ms, một chu kì chiếm 5 ô",
     "chu": {
      "vi": "Tương tự SGK Câu 2 (Hình 8.4): đồ thị (u – t) của sóng âm trên dao động kí (hình vẽ lại).",
      "en": "Like question 2 in the textbook (Figure 8.4): the u–t graph of a sound wave on an oscilloscope (redrawn)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Mỗi ô ngang ứng với 1 ms. Tần số của sóng âm trong hình là",
       "en": "Each horizontal square is 1 ms. The frequency of the sound wave in the figure is"
      },
      "chon": [
       {
        "vi": "200 Hz.",
        "en": "200 Hz."
       },
       {
        "vi": "100 Hz.",
        "en": "100 Hz."
       },
       {
        "vi": "500 Hz.",
        "en": "500 Hz."
       },
       {
        "vi": "5 Hz.",
        "en": "5 Hz."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Một chu kì chiếm 5 ô: T = 5 ms = 0,005 s → f = 1/T = 200 Hz.",
       "en": "One period covers 5 squares: T = 5 ms = 0.005 s, so f = 1/T = 200 Hz."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "(SGK Câu 3) Trong thí nghiệm Hình 8.1, nếu thay đổi tần số dao động của nguồn thì đại lượng nào **không** thay đổi?",
       "en": "(Question 3) In Figure 8.1, if the source frequency changes, which quantity does **not** change?"
      },
      "chon": [
       {
        "vi": "Chu kì sóng.",
        "en": "The period."
       },
       {
        "vi": "Bước sóng.",
        "en": "The wavelength."
       },
       {
        "vi": "Tần số sóng.",
        "en": "The frequency."
       },
       {
        "vi": "Tốc độ truyền sóng.",
        "en": "The wave speed."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "D. Tốc độ truyền sóng chỉ phụ thuộc môi trường (nước).",
       "en": "D. The wave speed depends only on the medium (water)."
      }
     }
    }
   ],
   "giang": [
    [
     "How can we measure the period of waves on a lake? Discuss in your group.",
     "Làm sao đo chu kì sóng trên mặt hồ? Thảo luận nhóm."
    ],
    [
     "First, we count the rises of a float. Then, we measure the time.",
     "Đầu tiên, ta đếm số lần phao nhô lên. Sau đó, ta đo thời gian."
    ],
    [
     "On the oscilloscope, count the squares in one period.",
     "Trên dao động kí, đếm số ô trong một chu kì."
    ]
   ],
   "hoiGV": [
    [
     "Why do we measure several wavelengths and divide?",
     "Vì sao đo nhiều bước sóng rồi chia?",
     "To reduce the error (để giảm sai số)."
    ],
    [
     "How long is one period on the screen?",
     "Một chu kì trên màn hình dài bao nhiêu?",
     "5 squares, so 5 ms (5 ô, tức 5 ms)."
    ]
   ],
   "lenh": [
    [
     "Two minutes to discuss. Then one person presents.",
     "Hai phút thảo luận. Sau đó một bạn trình bày."
    ]
   ],
   "tu": [
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí"
    ],
    [
     "marker post",
     "/ˈmɑːkə pəʊst/",
     "cọc mốc"
    ],
    [
     "reference object",
     "/ˈrefrəns ˈɒbdʒɪkt/",
     "vật chuẩn (để so kích thước)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trao đổi sản phẩm, nhận xét theo bảng kiểm — Theo SGK tr.35 (câu hỏi đề xuất cách đo trên hồ; bài tập 2, 3). PPT không có phần này (PPT dùng bài con thuyền – đã đưa vào hộp quà slide 18). THẦY CẦN XEM LẠI: Hình 8.4 SGK đọc chữ không ra số ô một chu kì; hình ở đây VẼ LẠI với 5 ô = 5 ms → 200 Hz. Nếu dùng đúng Hình 8.4 SGK in thì đếm lại số ô và sửa đáp án. Lớp khá: trình bày phương án bằng tiếng Anh (First, Then, Finally)."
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
        "mechanical wave",
        "sóng cơ"
       ],
       [
        "medium",
        "môi trường"
       ],
       [
        "propagation",
        "sự lan truyền"
       ],
       [
        "crest",
        "đỉnh sóng"
       ],
       [
        "trough",
        "hõm sóng"
       ],
       [
        "wavelength",
        "bước sóng"
       ],
       [
        "wave speed",
        "tốc độ truyền sóng"
       ],
       [
        "wave intensity",
        "cường độ sóng"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ],
       [
        "in antiphase",
        "ngược pha"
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
     "What is the distance between a crest and the next trough?",
     "Khoảng cách từ đỉnh tới hõm kế tiếp là bao nhiêu?",
     "Half a wavelength (nửa bước sóng)."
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
   "meo": "Kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: các cặp lấy đúng bảng từ vựng slide 4 (thêm in antiphase từ slide 16). Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Sóng cơ là những biến dạng cơ lan truyền trong môi trường đàn hồi; không truyền được trong chân không; sóng truyền dao động và năng lượng, không truyền vật chất.",
       "en": "A mechanical wave is a mechanical disturbance travelling through an elastic medium; it cannot travel through a vacuum; it carries oscillation and energy, not matter."
      },
      {
       "vi": "Hai nguyên nhân tạo sóng: nguồn dao động và lực liên kết giữa các phần tử. Sự lệch pha giữa các phần tử trên phương truyền sóng tạo nên hình ảnh của sóng.",
       "en": "Two causes of a wave: a source of oscillation and the forces between particles. The phase difference between particles along the direction of travel makes the shape of the wave."
      },
      {
       "vi": "Biên độ A; chu kì T, tần số f = 1/T; tốc độ v; bước sóng λ = vT = v/f; cường độ sóng I = E/(S·Δt) (W/m²).",
       "en": "Amplitude A; period T, frequency f = 1/T; speed v; wavelength λ = vT = v/f; intensity I = E/(SΔt) (W/m²)."
      },
      {
       "vi": "Cách nhau λ: cùng pha; λ/2: ngược pha; λ/4: vuông pha. Tốc độ truyền sóng chỉ phụ thuộc môi trường.",
       "en": "λ apart: in phase; λ/2: in antiphase; λ/4: π/2 out of phase. The wave speed depends only on the medium."
      }
     ]
    },
    {
     "p": {
      "vi": "Em có thể: tìm được các đại lượng đặc trưng của sóng từ đồ thị (u – x) của sóng.",
      "en": "You can now find the quantities of a wave from its u–x graph."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: lambda equals v times T.",
     "Cùng tổng kết. Nhớ: λ = vT."
    ]
   ],
   "hoiGV": [
    [
     "What does a wave carry: matter or energy?",
     "Sóng mang theo vật chất hay năng lượng?",
     "Energy (năng lượng)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo sơ đồ tổng kết “Mô tả SÓNG” của PPT (định nghĩa – giải thích – các đại lượng – công thức) và mục Em đã học, Em có thể của SGK tr.36."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Ôn:** học phần sóng cơ, các đặc trưng của sóng; vẽ sơ đồ tư duy bài 8 (có thể vẽ trên máy – 3.1.NC1a).",
       "en": "**Review:** mechanical waves and their quantities; draw a mind map of Lesson 8 (you may draw it on a computer – 3.1.NC1a)."
      },
      {
       "vi": "**Luyện:** làm bài tập còn lại trong SGK; Worksheet 8 (phiếu tiếng Anh) và đề luyện tập Bài 8 trên trang.",
       "en": "**Practise:** finish the textbook exercises, Worksheet 8 (English) and the Lesson 8 practice test on the website."
      },
      {
       "vi": "**Rèn (năng lực số, AI):** mở PhET Wave on a String, ghi bảng 5 lần đo (f, λ, T, v) vào bảng tính; nhận xét v khi đổi f (1.3.NC1b, 5.2.NC1c).",
       "en": "**Train (digital, AI):** open PhET Wave on a String and record 5 sets of readings (f, λ, T, v) in a spreadsheet; comment on v when f changes (1.3.NC1b, 5.2.NC1c)."
      },
      {
       "vi": "Chuẩn bị Bài 9. Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ: sóng ngang, sóng dọc là gì? Sóng truyền năng lượng thế nào? Sóng âm?",
       "en": "Prepare Lesson 9. Transverse waves. Longitudinal waves. Energy transfer by mechanical waves: what are transverse and longitudinal waves? How does a wave carry energy? What is a sound wave?"
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, draw a mind map and finish Worksheet 8.",
     "Bài về nhà: vẽ sơ đồ tư duy và làm Worksheet 8."
    ],
    [
     "Next time: transverse and longitudinal waves.",
     "Buổi sau: sóng ngang và sóng dọc."
    ]
   ],
   "hoiGV": [
    [
     "What will you record in the spreadsheet?",
     "Em sẽ ghi gì vào bảng tính?",
     "Frequency, wavelength, period and speed (tần số, bước sóng, chu kì, tốc độ)."
    ]
   ],
   "lenh": [
    [
     "Hand in your exit ticket before you leave.",
     "Nộp phiếu ra lớp trước khi về."
    ]
   ],
   "tu": [
    [
     "mind map",
     "/maɪnd mæp/",
     "sơ đồ tư duy"
    ],
    [
     "transverse wave",
     "/ˈtrænzvɜːs weɪv/",
     "sóng ngang"
    ],
    [
     "longitudinal wave",
     "/ˌlɒŋɡɪˈtjuːdɪnl weɪv/",
     "sóng dọc"
    ]
   ],
   "meo": "Theo slide “Dặn dò” của PPT (ÔN – LUYỆN – RÈN; chuẩn bị Bài 9 với 3 câu hỏi: định nghĩa sóng ngang, sóng dọc; giải thích quá trình truyền năng lượng; sóng âm). Phần năng lực số/AI thêm theo Phụ lục III. Phiếu ra lớp: xem khbd.clil.danhGia.exit."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 9. Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ.",
      "en": "See you in Lesson 9. Transverse waves. Longitudinal waves. Energy transfer by mechanical waves."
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
     "Please tidy up your desks before you leave.",
     "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
