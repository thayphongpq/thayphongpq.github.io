/* Bài giảng song ngữ – Vật lí 11 – Chương II. Sóng – Bài 12. Giao thoa sóng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 12. Giao thoa sóng.pptx" (Drive id 1tTShjEPpMHpsU9t-U7Rh4oaxZNBi22yJ, 0,7 MB) – ĐỌC ĐƯỢC CHỮ nhưng rất
     ngắn: Khởi động; I. Hiện tượng giao thoa của hai sóng mặt nước (1. Thí nghiệm – hình S1, S2, vân giao thoa, vân trung tâm, đứng yên,
     dao động cực đại; 2. Giải thích – định nghĩa giao thoa, vân giao thoa; 3. Điều kiện để xảy ra giao thoa – nguồn kết hợp, sóng kết hợp,
     "hiện tượng đặc trưng của sóng"); II. Thí nghiệm của Young về giao thoa ánh sáng (1. Thí nghiệm – hình mượn có dòng chữ "facebook:vatlytrucquan";
     2. Công thức xác định bước sóng – sơ đồ F1, F2, a, D, d1, d2, x, O, A; điều kiện vân sáng/vân tối; vị trí vân sáng/vân tối). Công thức,
     hình, video trong PPT không đọc được → dựng lại theo SGK, vẽ SVG. PPT không có phần luyện tập, trò chơi, về nhà → bài giảng bổ sung.
   - SGK Vật lí 11 tr.48–51 (chữ OCR Drive id 1MzUrVuGA6sJMMV1xMQB6477GnX3UMOIN): khởi động hai loa + micro + dao động kí (điểm L to, B nhỏ);
     I.1 Thí nghiệm (đèn chiếu, cần rung một/hai quả cầu, khay nước đáy trong, gương 45°; Bước 1–3; Hình 12.1, 12.2); I.2 Giải thích (a: mỗi nguồn phát
     sóng tròn như khi không có nguồn khác; điểm cách nguồn kλ đồng pha, (k + 1/2)λ ngược pha với nguồn; b: điểm đứng yên – hai sóng ngược pha, điểm dao
     động mạnh – hai sóng đồng pha; hypebol nét đứt/nét liền; định nghĩa); I.3 Điều kiện (cùng phương, cùng tần số, độ lệch pha không đổi; nguồn kết
     hợp, sóng kết hợp; giao thoa là hiện tượng đặc trưng của sóng); câu hỏi "Giải thích hiện tượng nêu ở mục khởi động"; II.1 Thí nghiệm Young
     (Hình 12.3 laze, hai khe F1, F2, a = 0,10 đến 0,15 mm; Hình 12.4; câu hỏi ánh sáng trắng); II.2 Công thức λ = ia/D (Hình 12.5), điều kiện và vị trí
     vân sáng, vân tối; 3 câu luyện tập; Em đã học; Em có thể.
   - Phụ lục III Vật lí 11: Bài 12 – 2 tiết, tuần 13, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác); năng lực số
     2.4.NC1a (đề xuất Google Docs, Padlet để nhóm cùng thảo luận, đồng sáng tạo báo cáo về điều kiện quan sát được hệ vân giao thoa), 5.2.NC1b (áp dụng
     phần mềm mô phỏng giao thoa ánh sáng qua hai khe để thấy hệ vân thay đổi khi đổi bước sóng hoặc khoảng cách nguồn), 3.1.NC1a (tạo nội dung số: vẽ sơ
     đồ giao thoa, biểu diễn vị trí cực đại, cực tiểu bằng công cụ đồ hoạ); mục tiêu AI: nhận thức khả năng của AI trong mô phỏng, dự báo các mẫu hình phức
     tạp (hệ vân giao thoa) từ dữ liệu đầu vào; khung 3439: NLc (dùng công cụ mô phỏng tích hợp thuật toán thông minh dự đoán khoảng vân khi đổi bước sóng,
     khoảng cách khe; hiểu sơ lược quy trình AI xử lí dữ liệu vào để xuất hình hệ vân), NLd (mô tả cấu trúc đơn giản của hệ thống AI mô phỏng giao thoa:
     dữ liệu nguồn sóng, mô hình toán học chồng chất sóng, kết quả hiển thị đồ hoạ).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh – Tập 2, Lớp 11 (Bộ GD&ĐT), Lesson 12 – Interference: bảng từ vựng 7 từ (interference, coherent
     sources, constructive interference, destructive interference, interference pattern, fringe, central bright fringe) – slide 4 và khbd.clil.tuVung lấy
     ĐÚNG bảng này; Summary; Worksheet 12 (ví dụ mẫu laze He–Ne: 12 khoảng vân = 1,80 cm; 6 câu – nhiều số liệu a, D bị mất khi đọc tệp).
   - Trang tóm tắt bai/vl11-b12-giao-thoa-song.json (tên tiếng Anh "Lesson 12. Wave interference", thuật ngữ, Ví dụ 1: d2 − d1 = 6 cm = 3λ → cực đại;
     Ví dụ 2: a = 1 mm, D = 2 m, λ = 0,6 μm → i = 1,2 mm, x3 = 3,6 mm; mô phỏng PhET wave-interference).
   - Hình: tự vẽ trong vl11-bai12/ (giao-thoa-mat-nuoc.svg theo Hình 12.2 với S1S2 = 4λ, các hypebol tính theo d2 − d1 = kλ và (k + 1/2)λ;
     chong-chat-song.svg minh hoạ hai sóng gặp nhau cùng pha/ngược pha; so-do-young.svg gộp Hình 12.3 và 12.5). Thư mục bai/hinh chưa có hình Bài 12.
   - Giáo án Word (Drive 1NsJsdTLyQbje9YPoJ1hwXKdJYgyN2Rr2): chưa đọc (PPT + SGK + phụ lục đã đủ nội dung).
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - PPT slide "2. Giải thích" viết "Hiện tượng hai sóng gặp nhau tạo nên các gợn sóng ổn định gọi là hiện tượng giao thoa ÁNH SÁNG. Các GỢI sóng ổn định…"
     → đang nói về sóng mặt nước: sửa thành "giao thoa của hai sóng", "gợn sóng" (đúng SGK tr.49). Tiêu đề PPT "giao thoa của hai song mặt nước" thiếu dấu
     (→ "sóng"); nhãn hình "Dd cực đại" → "dao động cực đại". Tệp .pptx gốc vẫn còn các lỗi này (thầy tự sửa).
   - PPT slide Young có hình mượn ghi "facebook:vatlytrucquan" (bản quyền hình của trang khác) → bài giảng dùng hình tự vẽ so-do-young.svg và video
     thí nghiệm thật của MIT.
   - SGK (chữ OCR) mất công thức: điều kiện cực đại d2 − d1 = kλ, cực tiểu d2 − d1 = (k + 1/2)λ (hai nguồn cùng pha) và Young: λ = ia/D, vân sáng
     d2 − d1 = kλ, x = kλD/a; vân tối d2 − d1 = (k + 1/2)λ, x = (k + 1/2)λD/a – đã dựng lại theo trang tóm tắt và nhãn trong PPT; thầy đối chiếu SGK in.
     SGK không ghi rõ công thức d2 − d1 cho sóng nước trong chữ OCR (chỉ nói đồng pha/ngược pha) – bài giảng đưa vào slide 10 như trang tóm tắt.
   - Luyện tập SGK đã tính lại: 1) λ = 20/40 = 0,5 cm → khoảng cách hai cực đại cạnh nhau trên S1S2 = λ/2 = 0,25 cm. 2) λ = ia/D = 3,6·10⁻³ × 0,2·10⁻³/1,2
     = 6·10⁻⁷ m = 0,6 μm; f = c/λ = 5·10¹⁴ Hz. 3) 12 vân sáng liên tiếp = 11 khoảng vân: i = 52/11 ≈ 4,73 mm; λ = 4,727·10⁻³ × 0,15·10⁻³/1,20 ≈ 5,91·10⁻⁷ m
     ≈ 0,59 μm (lưu ý học sinh hay chia 12 → 0,54 μm, sai).
   - Worksheet 12 (tài liệu tập huấn) mất số liệu a, D của ví dụ mẫu → phiếu chọn a = 0,40 mm, D = 0,95 m: i = 1,80 cm/12 = 1,5 mm, λ = 1,5·10⁻³ × 0,40·10⁻³/0,95
     ≈ 6,32·10⁻⁷ m = 632 nm (phù hợp laze He–Ne 633 nm). Câu 1: λ = 48/32 = 1,5 cm → 0,75 cm. Câu 4: λ = 0,80/25 = 3,2 cm → 1,6 cm. Câu 5: i = 546·10⁻⁹ × 1,50/0,25·10⁻³
     ≈ 3,28 mm. Bài vận dụng bút laze (tự soạn): 6 vân sáng liên tiếp cách nhau 32,5 mm → i = 6,5 mm; λ = 6,5·10⁻³ × 0,20·10⁻³/2,00 = 650 nm.
     Tất cả đã tính lại.
   - Thí nghiệm (slide 12, phần thêm): PhET "Giao thoa sóng" (Wave Interference, tiếng Việt) + video thật "Ripple Tank: Interference of Two Point Sources"
     (MIT Physics Instructional Resources Lab); slide 13 có thêm video thật "Optics: Fraunhofer diffraction – two slits" (MIT OpenCourseWare) – thầy xem
     trước để chọn đoạn chiếu.
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu phẩy thập phân, tiếng Anh dấu chấm.
   Soạn 14/12/2026 theo PowerPoint của thầy + SGK + Phụ lục III + tài liệu tập huấn Tập 2 (Lesson 12); mọi đáp số đã tính lại. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (24'), HĐ3.1. (15'), HĐ2.2. (18'), HĐ3.2. (14'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai12",
 "tomTat": "../#/bai/bai-12-giao-thoa-song",
 "tieuDe": {
  "vi": "Bài 12. Giao thoa sóng",
  "en": "Lesson 12. Wave interference"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 13 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET Giao thoa sóng và video thí nghiệm.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET Wave Interference simulation and the experiment videos."
    },
    {
     "vi": "Bộ thí nghiệm giao thoa sóng nước (khay nước đáy trong, cần rung hai quả cầu, máy phát tần số, đèn chiếu) nếu trường có; nếu không thì dùng mô phỏng và video.",
     "en": "A ripple tank set (clear-bottomed tray, vibrator with two dippers, signal generator, lamp) if the school has one; otherwise use the simulation and the videos."
    },
    {
     "vi": "Bút laze (đèn chỉ bảng) và một tấm phim có hai khe hẹp (hoặc tấm kính bôi muội đèn rạch hai vạch) để chiếu vân giao thoa lên tường; nhắc an toàn: không chiếu laze vào mắt.",
     "en": "A laser pointer and a double-slit slide (or a smoked glass plate with two scratched lines) to show fringes on the wall; safety: never shine a laser into anyone's eyes."
    },
    {
     "vi": "Hai loa nhỏ nối cùng một nguồn phát âm (điện thoại phát âm tần 1 000 Hz) để học sinh đi lại nghe chỗ to, chỗ nhỏ (thí nghiệm khởi động).",
     "en": "Two small speakers connected to the same tone source (a phone playing a 1 000 Hz tone) so Ss can walk around and hear loud and quiet spots (warm-up demo)."
    },
    {
     "vi": "Phiếu học tập (phiếu từ vựng, phiếu bài tập tiếng Anh, bảng dữ liệu a – D – λ – i cho hoạt động dự đoán khoảng vân); thư mục lớp hoặc Google Docs/Padlet dùng chung.",
     "en": "Worksheets (vocabulary list, English practice worksheet, an a – D – λ – i data table for predicting fringe spacing); a shared class folder or Google Docs/Padlet."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay, thước kẻ, compa.",
     "en": "Physics 11 textbook, notebook, calculator, ruler, compasses."
    },
    {
     "vi": "Ôn Bài 8 (bước sóng λ, v = λf, độ lệch pha, đồng pha – ngược pha) và Bài 11 (ánh sáng là sóng điện từ, c = 3·10⁸ m/s); đọc trước SGK tr.48–51.",
     "en": "Review Lesson 8 (wavelength λ, v = λf, phase difference, in phase and out of phase) and Lesson 11 (light is an electromagnetic wave, c = 3 × 10⁸ m/s); read pages 48–51."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính bảng (nếu được phép) để mở mô phỏng và tài liệu chung.",
     "en": "One phone or tablet per group (if allowed) to open the simulation and the shared document."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh (constructive or destructive?). Lớp khá: Mức 3 – mỗi nhóm vẽ sơ đồ giao thoa bằng công cụ số và thuyết trình 2 phút bằng tiếng Anh “How to see an interference pattern”. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions (constructive or destructive?). Stronger classes: Level 3 – each group draws an interference diagram with a digital tool and gives a 2-minute English talk “How to see an interference pattern”. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12 – Interference, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất (bảng của Bộ có 7 từ). Phiên âm IPA Anh–Anh do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "interference",
     "am": "/ˌɪntəˈfɪərəns/",
     "nghia": "giao thoa sóng",
     "cau": "Interference occurs when two coherent waves overlap."
    },
    {
     "tu": "coherent sources",
     "am": "/kəʊˈhɪərənt ˈsɔːsɪz/",
     "nghia": "nguồn kết hợp",
     "cau": "Young's double-slit experiment requires coherent sources."
    },
    {
     "tu": "constructive interference",
     "am": "/kənˈstrʌktɪv ˌɪntəˈfɪərəns/",
     "nghia": "giao thoa tăng cường",
     "cau": "Constructive interference forms bright fringes in the interference pattern."
    },
    {
     "tu": "destructive interference",
     "am": "/dɪˈstrʌktɪv ˌɪntəˈfɪərəns/",
     "nghia": "giao thoa triệt tiêu",
     "cau": "Destructive interference produces dark fringes on the screen."
    },
    {
     "tu": "interference pattern",
     "am": "/ˌɪntəˈfɪərəns ˈpætn/",
     "nghia": "hệ vân giao thoa",
     "cau": "The screen showed a clear interference pattern of bright and dark fringes."
    },
    {
     "tu": "fringe",
     "am": "/frɪndʒ/",
     "nghia": "vân",
     "cau": "The central fringe is the brightest fringe in Young's experiment."
    },
    {
     "tu": "central bright fringe",
     "am": "/ˈsentrəl braɪt frɪndʒ/",
     "nghia": "vân sáng trung tâm",
     "cau": "The central bright fringe is located directly opposite the midpoint between the two slits."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, nêu điều kiện",
       "en": "Defining and stating conditions"
      },
      "mau": [
       "Coherent sources are sources that have the same frequency and a constant phase difference.",
       "Interference occurs only if the two sources are coherent."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân – kết quả",
       "en": "Explaining cause and effect"
      },
      "mau": [
       "The two waves arrive in phase, so they reinforce each other.",
       "Because the waves are out of phase, they cancel each other out."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hình, hệ vân",
       "en": "Describing a pattern"
      },
      "mau": [
       "Bright and dark fringes alternate on the screen.",
       "The fringes are equally spaced; the central fringe is bright."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, dự đoán",
       "en": "Calculating and predicting"
      },
      "mau": [
       "The fringe spacing equals lambda D over a.",
       "If the slit separation doubles, the fringe spacing halves."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả hình giao thoa sóng nước, giải thích điểm dao động mạnh – đứng yên bằng “in phase / out of phase”, mô tả hệ vân ánh sáng, đọc công thức i = λD/a, nêu dự đoán khi đổi a, D, λ trong mô phỏng và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the water-wave pattern, explain strong and still points with “in phase / out of phase”, describe the light fringes, read out i = λD/a, state predictions when a, D or λ changes in the simulation and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Hiện tượng giao thoa của hai sóng mặt nước; giải thích bằng sự gặp nhau đồng pha – ngược pha; điều kiện cực đại d2 − d1 = kλ, cực tiểu d2 − d1 = (k + 1/2)λ (hai nguồn cùng pha); nguồn kết hợp; thí nghiệm Young; i = λD/a, λ = ia/D; vị trí vân sáng, vân tối.",
     "en": "Interference of two water waves; explanation by waves meeting in phase or out of phase; maxima d2 − d1 = kλ, minima d2 − d1 = (k + 1/2)λ (in-phase sources); coherent sources; Young's experiment; i = λD/a, λ = ia/D; positions of bright and dark fringes."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, giải thích, tính toán trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to describe, explain and calculate in group work, reports and games."
    },
    "cognition": {
     "vi": "Quan sát – mô tả hình giao thoa, suy luận từ sóng nước sang sóng âm, ánh sáng; vận dụng công thức để tính và dự đoán; nhận ra giao thoa là bằng chứng của tính chất sóng; đánh giá kết quả mô phỏng có AI.",
     "en": "Observing and describing interference patterns, reasoning from water waves to sound and light; using formulas to calculate and predict; recognising interference as evidence of wave behaviour; judging the output of AI-assisted simulations."
    },
    "culture": {
     "vi": "Thomas Young (1801) và cuộc tranh luận ánh sáng là hạt hay sóng; tai nghe chống ồn; đo bước sóng bút laze trong lớp học.",
     "en": "Thomas Young (1801) and the debate on whether light is a particle or a wave; noise-cancelling headphones; measuring the wavelength of a laser pointer in class."
    }
   },
   "phieu": {
    "tomTat": [
     "Coherent sources are two sources that have the same frequency and maintain a constant phase difference over time. The waves produced by two coherent sources are called coherent waves.",
     "Interference is the phenomenon that occurs when two coherent waves overlap. Where the two waves are always in phase, constructive interference gives maximum amplitude; where they are always out of phase, destructive interference gives minimum (or zero) amplitude.",
     "For two in-phase sources, a maximum occurs where d2 − d1 = kλ and a minimum where d2 − d1 = (k + 1/2)λ. Neighbouring maxima on the line joining the sources are λ/2 apart.",
     "The wavelength of light can be found from Young's experiment: λ = ia/D, where a is the slit separation, D is the distance from the slits to the screen and i is the fringe spacing."
    ],
    "viDu": {
     "de": "In a Young's double-slit experiment using light from a helium–neon laser, a student obtained these results: width of 12 fringe spacings = 1.80 cm; separation of the slits a = 0.40 mm; distance from the slits to the screen D = 0.95 m. Calculate the wavelength of the light in nm.",
     "buoc": [
      "Step 1 – Calculate the fringe spacing in metres: i = 1.80 cm ÷ 12 = 0.15 cm = 1.5 × 10⁻³ m.",
      "Step 2 – Convert the other values to metres: a = 0.40 mm = 0.40 × 10⁻³ m; D = 0.95 m.",
      "Step 3 – Substitute into λ = ia/D: λ = (1.5 × 10⁻³ × 0.40 × 10⁻³) ÷ 0.95 ≈ 6.32 × 10⁻⁷ m ≈ 632 nm (red light, close to 633 nm for a helium–neon laser)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two sources on a water surface produce a stable interference pattern. Which statement about the two sources must be true?",
      "chon": [
       "They have the same amplitude but any frequencies.",
       "They have the same frequency and a constant phase difference.",
       "They are placed exactly one wavelength apart.",
       "They oscillate with a phase difference that changes with time."
      ],
      "dung": 1,
      "dap": "B. A stable pattern needs coherent sources: the same frequency (and direction of oscillation) and a constant phase difference."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "coherent sources",
        "nguồn kết hợp"
       ],
       [
        "destructive interference",
        "giao thoa triệt tiêu"
       ],
       [
        "fringe",
        "vân"
       ],
       [
        "interference pattern",
        "hệ vân giao thoa"
       ]
      ],
      "dap": "1 – nguồn kết hợp; 2 – giao thoa triệt tiêu; 3 – vân; 4 – hệ vân giao thoa."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Where two waves arrive in ______, they reinforce each other and give ______ interference. Where they arrive out of phase, they cancel and give ______ interference. On a screen these places appear as bright and dark ______.",
      "dap": "phase; constructive; destructive; fringes."
     },
     {
      "loai": "tinh",
      "de": "In the experiment of Figure 12.1, the speed of the water waves is 48 cm s⁻¹ and the vibration source has a frequency of 32 Hz. Calculate the distance between two adjacent points of constructive interference on the line joining the sources.",
      "dap": "λ = v/f = 48/32 = 1.5 cm; adjacent maxima are λ/2 = 0.75 cm apart."
     },
     {
      "loai": "tinh",
      "de": "Green light from a mercury lamp has a wavelength of 546 nm. The slit separation is 0.25 mm and the screen is 1.50 m from the slits. Calculate the separation between adjacent bright fringes.",
      "dap": "i = λD/a = 546 × 10⁻⁹ × 1.50 ÷ (0.25 × 10⁻³) ≈ 3.28 × 10⁻³ m ≈ 3.28 mm."
     },
     {
      "loai": "dungSai",
      "de": "Two coherent point sources, 10.0 cm apart, produce circular water waves of frequency 25.0 Hz. The speed of the waves is 0.80 m/s.",
      "y": [
       {
        "en": "The wavelength of the water waves is 3.2 cm.",
        "dung": true
       },
       {
        "en": "Adjacent antinodes on the line joining the sources are 3.2 cm apart.",
        "dung": false
       },
       {
        "en": "The midpoint of the two sources is a point of constructive interference if the sources are in phase.",
        "dung": true
       },
       {
        "en": "If the frequency of one source changes slightly, the pattern stays stable.",
        "dung": false
       }
      ],
      "dap": "a True: λ = 0.80/25.0 = 0.032 m = 3.2 cm. b False: they are λ/2 = 1.6 cm apart. c True: d2 − d1 = 0 there. d False: the sources would no longer be coherent, so the pattern moves and disappears."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why interference of light is evidence that light behaves as a wave.",
      "dap": "Interference is a characteristic property of waves: only waves can cancel each other (dark fringes) and reinforce each other (bright fringes). Particles would simply add up and could not produce dark fringes where both beams overlap."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 12, Lesson 12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): ví dụ mẫu laze He–Ne (tệp mất số liệu a, D → bài giảng chọn a = 0,40 mm, D = 0,95 m, λ ≈ 632 nm), câu 1 (0,75 cm), câu 4 viết thành đúng/sai (3,2 cm; 1,6 cm), câu 5 (3,28 mm); thêm câu trắc nghiệm, nối cột, điền khuyết và câu giải thích. Câu 2, 3, 6 của Worksheet bị mất số liệu khi đọc tệp nên không dùng (câu 3 SGK có nội dung tương tự – ở slide 16)."
   },
   "docCongThuc": [
    [
     "d₂ − d₁ = kλ",
     "d two minus d one equals k lambda",
     "Condition for a maximum (in-phase sources): the path difference is a whole number of wavelengths."
    ],
    [
     "d₂ − d₁ = (k + ½)λ",
     "d two minus d one equals k plus a half, times lambda",
     "Condition for a minimum: the path difference is an odd number of half wavelengths."
    ],
    [
     "i = λD/a",
     "i equals lambda D over a",
     "The fringe spacing equals the wavelength times the slit–screen distance, divided by the slit separation."
    ],
    [
     "λ = ia/D",
     "lambda equals i a over D",
     "The wavelength found from Young's experiment."
    ],
    [
     "x = ki",
     "x equals k i",
     "Position of the bright fringe of order k, measured from the central bright fringe."
    ],
    [
     "f = c/λ",
     "f equals c over lambda",
     "The frequency of light from its wavelength (c = 3 × 10⁸ m/s)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả được hiện tượng giao thoa của hai sóng mặt nước; nêu được điều kiện để quan sát được hệ vân giao thoa (hai nguồn kết hợp).",
      "en": "Describes the interference of two water waves; states the condition for seeing an interference pattern (two coherent sources)."
     },
     {
      "vi": "Giải thích được điểm dao động cực đại, cực tiểu bằng sự gặp nhau đồng pha, ngược pha; xác định được một điểm là cực đại hay cực tiểu từ d2 − d1.",
      "en": "Explains maxima and minima by waves meeting in phase or out of phase; decides whether a point is a maximum or a minimum from d2 − d1."
     },
     {
      "vi": "Vận dụng được i = λD/a, λ = ia/D, x = ki có đổi đơn vị đúng; biết số khoảng vân = số vân − 1.",
      "en": "Uses i = λD/a, λ = ia/D and x = ki with correct unit conversions; knows that the number of fringe spacings is the number of fringes minus one."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: interference, coherent sources, constructive/destructive interference, fringe, interference pattern.",
      "en": "Uses the key words correctly: interference, coherent sources, constructive/destructive interference, fringe, interference pattern."
     },
     {
      "vi": "Nói được câu nguyên nhân – kết quả (…in phase, so…) và câu dự đoán (If…, the fringe spacing…) bằng tiếng Anh.",
      "en": "Says cause–effect sentences (…in phase, so…) and prediction sentences (If…, the fringe spacing…) in English."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai điều kiện để hai nguồn là nguồn kết hợp. (Trả lời bằng tiếng Anh.)",
      "en": "State the two conditions for two sources to be coherent. (Answer in English.)"
     },
     {
      "vi": "Thí nghiệm Young: a = 0,5 mm, D = 1 m, λ = 0,5 μm. Tính khoảng vân. (Đáp số: 1 mm)",
      "en": "Young's experiment: a = 0.5 mm, D = 1 m, λ = 0.5 μm. Find the fringe spacing. (Answer: 1 mm)"
     },
     {
      "vi": "Viết nghĩa của constructive interference và destructive interference.",
      "en": "Give the meaning of constructive interference and destructive interference."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Hai sóng gặp nhau thì sao? (6 phút)",
     "en": "Activity 1. Warm-up: what happens when two waves meet? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Dự đoán",
     "en": "Prediction"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số – AI; làm quen từ vựng; nêu được vấn đề: vì sao trước hai loa có chỗ âm rất to, chỗ âm rất nhỏ xen kẽ; ôn λ, đồng pha, ngược pha.",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; raise the problem: why are there loud and quiet spots in turn in front of two speakers; review λ, in phase and out of phase."
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 2.4.NC1a, 5.2.NC1b, 3.1.NC1a, AI NLc, NLd; bảng 7 từ vựng của Bộ; tình huống khởi động SGK tr.48 (hai loa, micro, dao động kí, điểm L và B); ô chữ 5 hàng, từ khoá PHASE.",
     "en": "Objectives; digital skills and AI goals; the 7-word vocabulary list; the warm-up situation on page 48 (two speakers, a microphone, an oscilloscope, points L and B); a 5-row crossword with the keyword PHASE."
    },
    "sanPham": {
     "vi": "Dự đoán ban đầu của học sinh về chỗ to – chỗ nhỏ; từ khoá PHASE.",
     "en": "Ss' first predictions about the loud and quiet spots; the keyword PHASE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm, GV đọc mẫu từ khó (slide 4); GV cho hai loa cùng phát âm 1 000 Hz, mời vài học sinh đi ngang trước loa, nêu câu hỏi SGK (slide 5); tổ chức ô chữ (slide 6).",
      "en": "T introduces the objectives, digital skills and AI goals (slides 1–3); T hands out the vocabulary list, Ss read silently and T models difficult words (slide 4); T plays a 1 000 Hz tone from two speakers, invites some Ss to walk across in front of them and asks the question from the textbook (slide 5); T runs the crossword (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we study wave interference.",
        "Chào cả lớp. Hôm nay ta học giao thoa sóng."
       ],
       [
        "Walk slowly in front of the speakers. What do you hear?",
        "Đi chậm trước hai loa. Em nghe thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc từ, nhắc lại theo GV; nghe và chỉ ra chỗ to, chỗ nhỏ; thảo luận cặp đôi 1 phút, chọn đáp án; các đội giải ô chữ bằng tiếng Anh.",
      "en": "Ss read and repeat the words; they listen and point out loud and quiet spots; they discuss in pairs for one minute and choose an answer; teams solve the crossword in English.",
      "noi": [
       [
        "Listen and repeat: interference, coherent, destructive.",
        "Nghe và nhắc lại: interference, coherent, destructive."
       ],
       [
        "Here it is loud; here it is quiet.",
        "Ở đây to; ở đây nhỏ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp nêu dự đoán; đội đoán đúng từ khoá được cộng điểm.",
      "en": "Pair speakers give their predictions; the team that guesses the keyword gets points.",
      "noi": [
       [
        "Maybe the two sounds add up in some places and cancel in others.",
        "Có lẽ hai âm cộng lại ở chỗ này và triệt tiêu ở chỗ khác."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi nhận, chưa chốt; dẫn vào bài: tìm hiểu hiện tượng giao thoa với sóng nước rồi quay lại giải thích.",
      "en": "T accepts the ideas without giving the answer yet and leads in: we study interference with water waves and then come back to explain it.",
      "noi": [
       [
        "Let's find out with water waves first.",
        "Cùng tìm hiểu với sóng nước trước."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Giao thoa của hai sóng mặt nước (24 phút)",
     "en": "Activity 2.1. Interference of two water waves (24 min)"
    },
    "slide": [
     7,
     12
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Thí nghiệm biểu diễn: dự đoán – quan sát – giải thích",
     "en": "Demonstration experiment: predict – observe – explain"
    },
    "mucTieu": {
     "vi": "Mô tả được thí nghiệm và hình ảnh giao thoa của hai sóng mặt nước; giải thích được điểm dao động cực đại, điểm đứng yên bằng sự gặp nhau đồng pha, ngược pha; phát biểu định nghĩa giao thoa, vân giao thoa. Viết được điều kiện cực đại, cực tiểu với hai nguồn cùng pha; nêu được điều kiện để xảy ra giao thoa (nguồn kết hợp); giải thích được tình huống khởi động. Dùng mô phỏng (5.2.NC1b) để thấy hệ vân thay đổi khi đổi tần số (bước sóng) và khoảng cách hai nguồn; đối chiếu với thí nghiệm thật.",
     "en": "Describe the experiment and the interference pattern of two water waves; explain strong and still points by waves meeting in phase or out of phase; state the definitions of interference and interference fringes. Write the conditions for maxima and minima with in-phase sources; state the condition for interference (coherent sources); explain the warm-up situation. Use the simulation (5.2.NC1b) to see how the pattern changes when the frequency (wavelength) and the source separation change; compare with a real experiment."
    },
    "noiDung": {
     "vi": "Thí nghiệm SGK tr.48 (Bước 1–3, Hình 12.1); Hình 12.2 vẽ lại (hypebol cực đại nét liền, cực tiểu nét đứt); giải thích a), b) SGK tr.49; hình chồng chất hai sóng cùng pha/ngược pha; định nghĩa. d2 − d1 = kλ (cực đại), d2 − d1 = (k + 1/2)λ (cực tiểu); khoảng cách hai cực đại liền kề trên S1S2 bằng λ/2; Ví dụ 1 trang tóm tắt; nguồn kết hợp, sóng kết hợp; giao thoa là hiện tượng đặc trưng của sóng; trả lời câu hỏi khởi động. PhET Giao thoa sóng (màn hình Giao thoa, nước, hai nguồn); video khay sóng thật của MIT.",
     "en": "The experiment on page 48 (steps 1–3, Figure 12.1); Figure 12.2 redrawn (maxima as solid hyperbolas, minima as dashed ones); explanations a) and b) on page 49; the superposition figure for in-phase and out-of-phase waves; definitions. d2 − d1 = kλ (maxima), d2 − d1 = (k + 1/2)λ (minima); neighbouring maxima on S1S2 are λ/2 apart; Example 1 of the summary page; coherent sources and waves; interference as a characteristic property of waves; answering the warm-up question. PhET Wave Interference (Interference screen, water, two sources); a real ripple tank video from MIT."
    },
    "sanPham": {
     "vi": "Mô tả hình giao thoa; câu giải thích “đồng pha → tăng cường, ngược pha → triệt tiêu”; định nghĩa trong vở. Đáp án ví dụ (cực đại bậc 3); điều kiện nguồn kết hợp; lời giải thích chỗ to – nhỏ trước hai loa. Hai nhận xét: tần số tăng (λ giảm) → vân dày hơn; hai nguồn xa nhau hơn → nhiều vân hơn.",
     "en": "A description of the pattern; the explanation “in phase → reinforce, out of phase → cancel”; the definitions in notebooks. The answer to the example (a 3rd-order maximum); the conditions for coherent sources; the explanation of loud and quiet spots in front of two speakers. Two observations: higher frequency (shorter λ) → closer lines; sources further apart → more lines."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm thí nghiệm khay nước (hoặc chiếu hình, video), yêu cầu học sinh so sánh hình ảnh một nguồn và hai nguồn; chiếu Hình 12.2, giao câu hỏi; chiếu hình chồng chất, yêu cầu giải thích. GV dẫn dắt từ “cách nguồn kλ thì đồng pha” đến điều kiện hiệu đường đi; giao ví dụ; yêu cầu học sinh đọc mục I.3 và trả lời câu hỏi SGK tr.49. GV mở mô phỏng (hoặc video), giao nhiệm vụ đổi từng thông số một và ghi nhận xét.",
      "en": "T does the ripple tank experiment (or shows a figure or video) and asks Ss to compare one source with two sources; T shows Figure 12.2 and asks questions; T shows the superposition figure and asks Ss to explain. T leads from “kλ from the source means in phase” to the path-difference conditions; T sets the example; T asks Ss to read section I.3 and answer the question on page 49. T opens the simulation (or the video) and asks Ss to change one setting at a time and note what happens.",
      "noi": [
       [
        "Compare one source with two sources. What is new?",
        "So sánh một nguồn với hai nguồn. Có gì mới?"
       ],
       [
        "Which lines are still? Which lines oscillate strongly?",
        "Đường nào đứng yên? Đường nào dao động mạnh?"
       ],
       [
        "What is the path difference at the midpoint?",
        "Hiệu đường đi tại trung điểm là bao nhiêu?"
       ],
       [
        "Read section three and find two conditions.",
        "Đọc mục 3 và tìm hai điều kiện."
       ],
       [
        "Change only one thing at a time.",
        "Mỗi lần chỉ thay đổi một thông số."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, mô tả bằng tiếng Việt và tiếng Anh; thảo luận cặp đôi, cộng hai đồ thị sóng trên hình chồng chất. Học sinh tính d2 − d1, so sánh với λ; đọc SGK, gạch chân điều kiện; thảo luận câu khởi động. Nhóm thao tác mô phỏng hoặc theo dõi trên màn hình chung, ghi nhận xét bằng tiếng Anh.",
      "en": "Ss observe and describe in Vietnamese and English; they discuss in pairs and add the two wave graphs in the superposition figure. Ss calculate d2 − d1 and compare it with λ; they read the textbook and underline the conditions; they discuss the warm-up question. Groups use the simulation or watch on the main screen and write their observations in English.",
      "noi": [
       [
        "Crest meets crest: the water moves twice as much.",
        "Đỉnh gặp đỉnh: nước dao động gấp đôi."
       ],
       [
        "Crest meets trough: the water stays still.",
        "Đỉnh gặp hõm: nước đứng yên."
       ],
       [
        "Six centimetres is three wavelengths, so it is a maximum.",
        "Sáu xăng-ti-mét là ba bước sóng nên là cực đại."
       ],
       [
        "If the frequency increases, the lines get closer.",
        "Nếu tần số tăng, các vân sít lại."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp đôi trình bày giải thích; học sinh phát biểu định nghĩa. Học sinh trình bày lời giải; một học sinh giải thích chỗ to – nhỏ trước hai loa. Nhóm báo cáo hai nhận xét; so với video thật.",
      "en": "Pairs present their explanations; Ss state the definitions. Ss present the solution; one student explains the loud and quiet spots in front of the speakers. Groups report two observations and compare them with the real video.",
      "noi": [
       [
        "The two waves arrive in phase, so they reinforce each other.",
        "Hai sóng tới đồng pha nên tăng cường nhau."
       ],
       [
        "At L the two sounds arrive in phase; at B they arrive out of phase.",
        "Tại L hai âm tới đồng pha; tại B chúng tới ngược pha."
       ],
       [
        "The real ripple tank looks like the simulation.",
        "Khay sóng thật giống mô phỏng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mỗi nguồn phát sóng tròn như khi đứng riêng; điểm hai sóng đồng pha dao động cực đại, ngược pha đứng yên; hiện tượng hai sóng gặp nhau tạo các gợn sóng ổn định là giao thoa. GV chốt điều kiện cực đại, cực tiểu, khoảng cách λ/2; điều kiện nguồn kết hợp; quá trình nào gây ra giao thoa thì là quá trình sóng. GV khẳng định: mô phỏng tính theo mô hình chồng chất sóng, khớp thí nghiệm; chuyển sang ánh sáng.",
      "en": "T concludes: each source sends out circular waves as if it were alone; where the waves are in phase the water oscillates most, where they are out of phase it stays still; two waves meeting to form stable ripples is interference. T confirms the conditions for maxima and minima, the λ/2 spacing and the condition for coherent sources; anything that shows interference is a wave process. T confirms: the simulation is computed from the superposition model and agrees with experiment; next we look at light.",
      "noi": [
       [
        "Interference: two waves meet and make a stable pattern.",
        "Giao thoa: hai sóng gặp nhau tạo hình ổn định."
       ],
       [
        "Interference is a fingerprint of waves.",
        "Giao thoa là “dấu vân tay” của sóng."
       ],
       [
        "Now let's see if light can interfere too.",
        "Giờ xem ánh sáng có giao thoa không."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập về hiện tượng giao thoa (15 phút)",
     "en": "Activity 3.1. Practice: interference (15 min)"
    },
    "slide": [
     13,
     13
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; làm bài đúng – sai",
     "en": "A–B–C–D answer cards; true/false exercise"
    },
    "mucTieu": {
     "vi": "Vận dụng λ = v/f, khoảng cách λ/2, λ = ia/D, f = c/λ; dự đoán khoảng vân khi đổi a, D, λ và mô tả cấu trúc hệ thống mô phỏng có AI (NLc, NLd); tạo sơ đồ giao thoa bằng công cụ số (3.1.NC1a), cộng tác số (2.4.NC1a); củng cố qua trò chơi.",
     "en": "Apply λ = v/f, the λ/2 spacing, λ = ia/D and f = c/λ; predict the fringe spacing when a, D or λ changes and describe the structure of an AI-assisted simulation (NLc, NLd); draw an interference diagram with a digital tool (3.1.NC1a) and collaborate online (2.4.NC1a); review through games."
    },
    "noiDung": {
     "vi": "3 câu luyện tập SGK tr.51 (0,25 cm; 0,6 μm và 5·10¹⁴ Hz; 0,59 μm); bảng dự đoán khoảng vân (3,28 mm; 1,64 mm; …); sơ đồ hệ AI mô phỏng: dữ liệu vào – mô hình chồng chất – hình hệ vân; hộp quà 8 ô; đúng/sai 6 câu.",
     "en": "The 3 practice questions on page 51 (0.25 cm; 0.6 μm and 5 × 10¹⁴ Hz; 0.59 μm); the fringe-spacing prediction table (3.28 mm; 1.64 mm; …); a diagram of an AI simulation system: input data – superposition model – pattern image; 8 mystery boxes; 6 true/false statements."
    },
    "sanPham": {
     "vi": "Lời giải bài tập; bảng dự đoán của nhóm đăng lên Padlet/giấy; sơ đồ 3 khối của hệ thống mô phỏng; điểm đội.",
     "en": "Worked solutions; each group's prediction table posted on Padlet or paper; the 3-block diagram of the simulation system; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao 3 bài SGK (cá nhân rồi cặp đôi), bảng dự đoán khoảng vân cho nhóm; tổ chức hộp quà và đúng/sai.",
      "en": "T sets the 3 textbook problems (individually, then in pairs) and the prediction table for groups; T runs the mystery boxes and the true/false game.",
      "noi": [
       [
        "Work on your own for three minutes, then check with your partner.",
        "Tự làm ba phút rồi kiểm tra với bạn."
       ],
       [
        "Predict first, then check with the formula.",
        "Dự đoán trước rồi kiểm tra bằng công thức."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm bài; nhóm điền bảng dự đoán, vẽ sơ đồ ba khối, đăng lên Padlet (hoặc giấy A0); các đội chọn hộp, giơ thẻ đúng/sai.",
      "en": "Ss solve the problems; groups fill in the prediction table, draw the three-block diagram and post it on Padlet (or A0 paper); teams choose boxes and show true/false cards.",
      "noi": [
       [
        "Twelve bright fringes make eleven fringe spacings.",
        "Mười hai vân sáng là mười một khoảng vân."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trình bày lời giải; nhóm đọc dự đoán và nêu ba khối của hệ thống mô phỏng; đội trả lời hộp quà.",
      "en": "Ss present solutions; groups read out their predictions and name the three blocks of the simulation system; teams answer the boxes.",
      "noi": [
       [
        "If the slit separation doubles, the fringe spacing halves.",
        "Nếu khoảng cách hai khe tăng gấp đôi, khoảng vân giảm một nửa."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chữa bài, lưu ý đổi đơn vị và đếm khoảng vân; chốt: mô phỏng/AI tính rất nhanh từ mô hình chồng chất sóng, nhưng kết quả phải được kiểm chứng bằng công thức và thí nghiệm; cập nhật bảng điểm.",
      "en": "T corrects the work, stressing unit conversions and counting fringe spacings; concludes that simulations and AI compute fast from the superposition model, but results must be checked with formulas and experiments; updates the scoreboard.",
      "noi": [
       [
        "A computer is fast, but we must check its answer.",
        "Máy tính nhanh, nhưng ta phải kiểm tra kết quả."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Giao thoa ánh sáng qua hai khe hẹp (18 phút)",
     "en": "Activity 2.2. Interference of light through a double slit (18 min)"
    },
    "slide": [
     14,
     16
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phân tích hình vẽ thí nghiệm; đo trên hình",
     "en": "Analysing the experiment diagram; measuring on the figure"
    },
    "mucTieu": {
     "vi": "Mô tả được thí nghiệm Young và hệ vân; giải thích được ánh sáng có tính chất sóng; vận dụng được i = λD/a, λ = ia/D, vị trí vân sáng, vân tối.",
     "en": "Describe Young's experiment and the fringe pattern; explain that light behaves as a wave; use i = λD/a, λ = ia/D and the positions of bright and dark fringes."
    },
    "noiDung": {
     "vi": "Hình 12.3, 12.5 vẽ lại; video laze qua hai khe; câu hỏi ánh sáng trắng; điều kiện vân sáng, vân tối; công thức khoảng vân; Ví dụ 2 trang tóm tắt (i = 1,2 mm; x3 = 3,6 mm).",
     "en": "Figures 12.3 and 12.5 redrawn; a laser double-slit video; the white-light question; conditions for bright and dark fringes; the fringe-spacing formula; Example 2 of the summary page (i = 1.2 mm; x3 = 3.6 mm)."
    },
    "sanPham": {
     "vi": "Câu trả lời “vân trung tâm màu trắng”; công thức trong vở; lời giải ví dụ.",
     "en": "The answer “the central fringe is white”; the formulas in notebooks; the worked example."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu laze qua hai khe lên tường (hoặc video), chiếu sơ đồ; yêu cầu học sinh so sánh với sóng nước; dẫn dắt điều kiện vân sáng, vân tối; giao ví dụ.",
      "en": "T shines a laser through a double slit onto the wall (or plays the video) and shows the diagram; Ss compare it with water waves; T leads to the conditions for bright and dark fringes and sets the example.",
      "noi": [
       [
        "What do you see on the wall?",
        "Các em thấy gì trên tường?"
       ],
       [
        "Bright fringe or dark fringe: which one is constructive?",
        "Vân sáng hay vân tối: vân nào là tăng cường?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, mô tả hệ vân; chỉ d1, d2, a, D, i trên sơ đồ; tính ví dụ.",
      "en": "Ss observe and describe the fringes; they point out d1, d2, a, D and i on the diagram; they work out the example.",
      "noi": [
       [
        "The fringes are equally spaced.",
        "Các vân cách đều nhau."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trình bày lời giải, đọc công thức bằng tiếng Anh.",
      "en": "Ss present the solution and read the formula in English.",
      "noi": [
       [
        "i equals lambda D over a.",
        "i bằng lambda nhân D chia a."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vân sáng là chỗ hai sóng ánh sáng tăng cường, vân tối là chỗ triệt tiêu → ánh sáng có tính chất sóng; công thức λ = ia/D dùng để đo bước sóng ánh sáng.",
      "en": "T concludes: bright fringes are where the light waves reinforce, dark fringes where they cancel, so light behaves as a wave; λ = ia/D lets us measure the wavelength of light.",
      "noi": [
       [
        "Young's experiment shows that light is a wave.",
        "Thí nghiệm Young chứng tỏ ánh sáng là sóng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập về khoảng vân (14 phút)",
     "en": "Activity 3.2. Practice: fringe spacing (14 min)"
    },
    "slide": [
     17,
     19
    ],
    "tiet": 2,
    "phut": 14,
    "phuongPhap": {
     "vi": "GV làm mẫu – HS tự làm",
     "en": "Teacher models – students work alone"
    },
    "mucTieu": {
     "vi": "Vận dụng λ = v/f, khoảng cách λ/2, λ = ia/D, f = c/λ; dự đoán khoảng vân khi đổi a, D, λ và mô tả cấu trúc hệ thống mô phỏng có AI (NLc, NLd); tạo sơ đồ giao thoa bằng công cụ số (3.1.NC1a), cộng tác số (2.4.NC1a); củng cố qua trò chơi.",
     "en": "Apply λ = v/f, the λ/2 spacing, λ = ia/D and f = c/λ; predict the fringe spacing when a, D or λ changes and describe the structure of an AI-assisted simulation (NLc, NLd); draw an interference diagram with a digital tool (3.1.NC1a) and collaborate online (2.4.NC1a); review through games."
    },
    "noiDung": {
     "vi": "3 câu luyện tập SGK tr.51 (0,25 cm; 0,6 μm và 5·10¹⁴ Hz; 0,59 μm); bảng dự đoán khoảng vân (3,28 mm; 1,64 mm; …); sơ đồ hệ AI mô phỏng: dữ liệu vào – mô hình chồng chất – hình hệ vân; hộp quà 8 ô; đúng/sai 6 câu.",
     "en": "The 3 practice questions on page 51 (0.25 cm; 0.6 μm and 5 × 10¹⁴ Hz; 0.59 μm); the fringe-spacing prediction table (3.28 mm; 1.64 mm; …); a diagram of an AI simulation system: input data – superposition model – pattern image; 8 mystery boxes; 6 true/false statements."
    },
    "sanPham": {
     "vi": "Lời giải bài tập; bảng dự đoán của nhóm đăng lên Padlet/giấy; sơ đồ 3 khối của hệ thống mô phỏng; điểm đội.",
     "en": "Worked solutions; each group's prediction table posted on Padlet or paper; the 3-block diagram of the simulation system; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao 3 bài SGK (cá nhân rồi cặp đôi), bảng dự đoán khoảng vân cho nhóm; tổ chức hộp quà và đúng/sai.",
      "en": "T sets the 3 textbook problems (individually, then in pairs) and the prediction table for groups; T runs the mystery boxes and the true/false game.",
      "noi": [
       [
        "Work on your own for three minutes, then check with your partner.",
        "Tự làm ba phút rồi kiểm tra với bạn."
       ],
       [
        "Predict first, then check with the formula.",
        "Dự đoán trước rồi kiểm tra bằng công thức."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm bài; nhóm điền bảng dự đoán, vẽ sơ đồ ba khối, đăng lên Padlet (hoặc giấy A0); các đội chọn hộp, giơ thẻ đúng/sai.",
      "en": "Ss solve the problems; groups fill in the prediction table, draw the three-block diagram and post it on Padlet (or A0 paper); teams choose boxes and show true/false cards.",
      "noi": [
       [
        "Twelve bright fringes make eleven fringe spacings.",
        "Mười hai vân sáng là mười một khoảng vân."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trình bày lời giải; nhóm đọc dự đoán và nêu ba khối của hệ thống mô phỏng; đội trả lời hộp quà.",
      "en": "Ss present solutions; groups read out their predictions and name the three blocks of the simulation system; teams answer the boxes.",
      "noi": [
       [
        "If the slit separation doubles, the fringe spacing halves.",
        "Nếu khoảng cách hai khe tăng gấp đôi, khoảng vân giảm một nửa."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chữa bài, lưu ý đổi đơn vị và đếm khoảng vân; chốt: mô phỏng/AI tính rất nhanh từ mô hình chồng chất sóng, nhưng kết quả phải được kiểm chứng bằng công thức và thí nghiệm; cập nhật bảng điểm.",
      "en": "T corrects the work, stressing unit conversions and counting fringe spacings; concludes that simulations and AI compute fast from the superposition model, but results must be checked with formulas and experiments; updates the scoreboard.",
      "noi": [
       [
        "A computer is fast, but we must check its answer.",
        "Máy tính nhanh, nhưng ta phải kiểm tra kết quả."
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
     "vi": "Vận dụng λ = ia/D đo bước sóng bút laze; nêu ứng dụng của giao thoa; ôn từ vựng; tổng kết bài.",
     "en": "Use λ = ia/D to measure the wavelength of a laser pointer; give applications of interference; review the vocabulary; sum up the lesson."
    },
    "noiDung": {
     "vi": "Bài đo bước sóng bút laze (650 nm); tai nghe chống ồn; ghép thẻ 10 cặp; Em đã học; nhiệm vụ về nhà (đề luyện tập, vẽ sơ đồ giao thoa bằng công cụ số, tìm hiểu mô phỏng có AI); phiếu ra lớp.",
     "en": "The laser pointer problem (650 nm); noise-cancelling headphones; a 10-pair matching game; the summary; homework (practice test, drawing an interference diagram with a digital tool, reading about an AI simulation); the exit ticket."
    },
    "sanPham": {
     "vi": "Đáp số 650 nm; phiếu ra lớp.",
     "en": "The answer 650 nm; exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao bài vận dụng; tổ chức ghép thẻ; chiếu tổng kết, giao bài về nhà và phiếu ra lớp.",
      "en": "T sets the application problem, runs the matching game, shows the summary, sets homework and the exit ticket.",
      "noi": [
       [
        "Count the fringe spacings first.",
        "Đếm số khoảng vân trước."
       ],
       [
        "Who wants to come to the board?",
        "Em nào xung phong lên bảng?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải bài; lên bảng ghép thẻ; làm phiếu ra lớp.",
      "en": "Ss solve the problem; they come to the board to match cards; they complete the exit ticket.",
      "noi": [
       [
        "The wavelength is 650 nanometres: red light.",
        "Bước sóng là 650 na-nô-mét: ánh sáng đỏ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh trình bày lời giải; học sinh đọc kết quả bằng tiếng Anh.",
      "en": "One student presents the solution; Ss read out results in English.",
      "noi": [
       [
        "Headphones use destructive interference to cancel noise.",
        "Tai nghe dùng giao thoa triệt tiêu để khử tiếng ồn."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết bài, công bố đội điểm cao, nhắc chuẩn bị Bài 13. Sóng dừng.",
      "en": "T sums up the lesson, announces the top teams and reminds Ss to prepare Lesson 13. Stationary waves.",
      "noi": [
       [
        "Let's sum up: in phase – bright, out of phase – dark.",
        "Tổng kết: đồng pha – sáng, ngược pha – tối."
       ],
       [
        "Thank you, class. See you next time.",
        "Cảm ơn cả lớp. Hẹn gặp lại."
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
   "hd": {
    "vi": "Chương II. Sóng",
    "en": "Chapter II. Waves"
   },
   "tieu": {
    "vi": "Bài 12. Giao thoa sóng",
    "en": "Lesson 12. Wave interference"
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
      "vi": "Thời lượng: 2 tiết · Tuần 13 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 13 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 12: wave interference.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 12: giao thoa sóng."
    ],
    [
     "What happens when two waves meet? Do they just add up, or can they cancel each other?",
     "Điều gì xảy ra khi hai sóng gặp nhau? Chúng chỉ cộng vào nhau, hay có thể triệt tiêu nhau?"
    ],
    [
     "We will play in teams, so please sit in your groups.",
     "Chúng ta sẽ chơi theo đội, các em ngồi theo nhóm nhé."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 48, please.",
     "Các em mở sách trang 48."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "interference",
     "/ˌɪntəˈfɪərəns/",
     "giao thoa"
    ],
    [
     "wave",
     "/weɪv/",
     "sóng"
    ],
    [
     "overlap",
     "/ˌəʊvəˈlæp/",
     "chồng lên nhau, gặp nhau"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Dự đoán — Bài 2 tiết (Phụ lục III: tuần 13, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác). Tiết 1 (slide 1–12): mục tiêu, từ vựng, khởi động hai loa, I. Giao thoa của hai sóng mặt nước (thí nghiệm, giải thích, điều kiện cực đại – cực tiểu, nguồn kết hợp), góc thí nghiệm. Tiết 2 (slide 14–24): II. Thí nghiệm Young, công thức khoảng vân, luyện tập, năng lực số/AI, trò chơi, vận dụng, tổng kết. Bảng điểm đội của bài giảng dùng chung cho cả bài (+1 trả lời tiếng Việt, +2 tiếng Anh)."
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
       "vi": "**Kiến thức:** Thực hiện thí nghiệm (hoặc dùng tài liệu đa phương tiện), thảo luận để nêu được các điều kiện cần thiết để quan sát được hệ vân giao thoa.",
       "en": "**Knowledge:** Do an experiment (or use multimedia), discuss and state the conditions needed to see an interference pattern."
      },
      {
       "vi": "**Kiến thức:** Giải thích được sự hình thành vân cực đại, cực tiểu; vận dụng được biểu thức i = λD/a cho giao thoa ánh sáng qua hai khe hẹp.",
       "en": "**Knowledge:** Explain how maxima and minima form; use the expression i = λD/a for the interference of light through two narrow slits."
      },
      {
       "vi": "**Năng lực:** Quan sát, mô tả, giải thích; tính toán, dự đoán bằng công thức; dùng mô phỏng và công cụ số; hiểu sơ lược cách mô phỏng có AI tạo ra hình hệ vân.",
       "en": "**Skills:** Observe, describe and explain; calculate and predict with formulas; use simulations and digital tools; outline how an AI-assisted simulation produces an interference pattern."
      },
      {
       "vi": "**Phẩm chất:** Trung thực khi ghi số liệu, hợp tác khi làm việc nhóm; an toàn khi dùng laze.",
       "en": "**Attitudes:** Record data honestly and cooperate in groups; use lasers safely."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Hiện tượng giao thoa của hai sóng mặt nước (thí nghiệm, giải thích, điều kiện) · II. Thí nghiệm của Young về giao thoa ánh sáng (thí nghiệm, công thức xác định bước sóng)",
      "en": "Outline: I. Interference of two water waves (experiment, explanation, conditions) · II. Young's experiment on the interference of light (experiment, formula for the wavelength)"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "The key question is: under what conditions can we see an interference pattern?",
     "Câu hỏi then chốt là: với điều kiện nào ta quan sát được hệ vân giao thoa?"
    ],
    [
     "At the end, we will even measure the wavelength of light.",
     "Cuối bài, ta còn đo được bước sóng của ánh sáng."
    ]
   ],
   "hoiGV": [
    [
     "What does “condition” mean?",
     "“Condition” nghĩa là gì?",
     "Something that must be true for something else to happen (điều kiện)."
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
     "condition",
     "/kənˈdɪʃn/",
     "điều kiện"
    ],
    [
     "pattern",
     "/ˈpætn/",
     "hình, hệ (vân)"
    ],
    [
     "slit",
     "/slɪt/",
     "khe hẹp"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của Chương trình Vật lí 2018 (Phụ lục I: thực hiện thí nghiệm hoặc dùng tài liệu đa phương tiện, thảo luận để nêu được các điều kiện cần thiết để quan sát được hệ vân giao thoa; vận dụng được biểu thức i = λD/a cho giao thoa ánh sáng qua hai khe hẹp) và mục “Em có thể” SGK tr.51 (từ giao thoa sóng nước, giải thích giao thoa của sóng âm, ánh sáng). Hai mục lớn theo SGK và PPT."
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
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác số (Google Docs, Padlet) để nhóm cùng thảo luận, viết báo cáo về điều kiện quan sát được hệ vân giao thoa.",
         "en": "Suggest online tools (Google Docs, Padlet) for the group to discuss and write a report on the conditions for seeing an interference pattern."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng giao thoa (sóng nước, ánh sáng qua hai khe) để thấy hệ vân thay đổi khi đổi bước sóng hoặc khoảng cách hai nguồn.",
         "en": "Use an interference simulation (water waves, light through two slits) to see how the pattern changes when the wavelength or the source separation changes."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Vẽ sơ đồ giao thoa, biểu diễn vị trí cực đại, cực tiểu bằng công cụ đồ hoạ trên máy tính (hoặc slide).",
         "en": "Draw an interference diagram showing the maxima and minima with a computer graphics tool (or slides)."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ mô phỏng có thuật toán thông minh để dự đoán khoảng vân khi đổi bước sóng, khoảng cách khe; hiểu sơ lược cách máy xử lí dữ liệu vào để xuất hình hệ vân.",
         "en": "Use a simulation tool with smart algorithms to predict the fringe spacing when the wavelength or slit separation changes; outline how the computer turns input data into a fringe pattern."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc đơn giản của hệ thống mô phỏng giao thoa: dữ liệu nguồn sóng → mô hình toán học chồng chất sóng → hình ảnh hệ vân.",
         "en": "Describe the simple structure of an interference simulation system: wave-source data → mathematical superposition model → image of the fringes."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận thức được khả năng của AI trong việc mô phỏng và dự báo các mẫu hình phức tạp (như hệ vân giao thoa) dựa trên dữ liệu đầu vào.",
      "en": "AI goal: understand how AI can simulate and predict complex patterns (such as interference patterns) from input data."
     }
    }
   ],
   "giang": [
    [
     "Computers can draw an interference pattern before we do the experiment.",
     "Máy tính có thể vẽ hệ vân giao thoa trước khi ta làm thí nghiệm."
    ],
    [
     "But a computer only follows a model. We must check its predictions with real measurements.",
     "Nhưng máy tính chỉ làm theo mô hình. Ta phải kiểm tra dự đoán của nó bằng phép đo thật."
    ]
   ],
   "hoiGV": [
    [
     "What does a simulation need as input to draw an interference pattern?",
     "Mô phỏng cần dữ liệu vào gì để vẽ hệ vân?",
     "The wavelength, the distance between the sources and the distance to the screen (bước sóng, khoảng cách hai nguồn, khoảng cách tới màn)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "input data",
     "/ˈɪnpʊt ˈdeɪtə/",
     "dữ liệu đầu vào"
    ]
   ],
   "meo": "Bảng theo đúng mã năng lực số và khung 3439 (NLc, NLd) của Phụ lục III, Bài 12. Hoạt động cụ thể: slide 12 (5.2.NC1b – mô phỏng PhET), slide 18 (NLc, NLd, 3.1.NC1a, 2.4.NC1a – dự đoán khoảng vân, sơ đồ hệ thống mô phỏng, chia sẻ bảng nhóm), slide 23 (về nhà: vẽ sơ đồ giao thoa bằng công cụ số)."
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
        "interference",
        "giao thoa sóng",
        "Interference occurs when two coherent waves overlap."
       ],
       [
        "coherent sources",
        "nguồn kết hợp",
        "Young's double-slit experiment requires coherent sources."
       ],
       [
        "constructive interference",
        "giao thoa tăng cường",
        "Constructive interference forms bright fringes in the interference pattern."
       ],
       [
        "destructive interference",
        "giao thoa triệt tiêu",
        "Destructive interference produces dark fringes on the screen."
       ],
       [
        "interference pattern",
        "hệ vân giao thoa",
        "The screen showed a clear interference pattern of bright and dark fringes."
       ],
       [
        "fringe",
        "vân",
        "The central fringe is the brightest fringe in Young's experiment."
       ],
       [
        "central bright fringe",
        "vân sáng trung tâm",
        "The central bright fringe is located directly opposite the midpoint between the two slits."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Hai sóng tới đồng pha nên chúng tăng cường lẫn nhau.”",
       "en": "Useful language: “The two waves arrive in phase, so they reinforce each other.”"
      },
      {
       "vi": "Mẫu câu: “Giao thoa chỉ xảy ra khi hai nguồn là nguồn kết hợp.”",
       "en": "Useful language: “Interference occurs only if the two sources are coherent.”"
      },
      {
       "vi": "Mẫu câu: “Nếu khoảng cách hai khe tăng gấp đôi thì khoảng vân giảm một nửa.”",
       "en": "Useful language: “If the slit separation doubles, the fringe spacing halves.”"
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
     "Listen and repeat: interference, coherent, constructive, destructive, fringe.",
     "Nghe và nhắc lại: interference, coherent, constructive, destructive, fringe."
    ],
    [
     "You don't have to learn them by heart now. Keep the list on your desk.",
     "Các em chưa cần học thuộc. Để bảng từ trên bàn nhé."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “vân”?",
     "Từ nào có nghĩa là “vân”?",
     "Fringe."
    ],
    [
     "Constructive or destructive: which one makes dark fringes?",
     "Tăng cường hay triệt tiêu: loại nào tạo vân tối?",
     "Destructive interference (giao thoa triệt tiêu)."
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
     "coherent",
     "/kəʊˈhɪərənt/",
     "kết hợp (cùng tần số, lệch pha không đổi)"
    ],
    [
     "constructive",
     "/kənˈstrʌktɪv/",
     "tăng cường"
    ],
    [
     "destructive",
     "/dɪˈstrʌktɪv/",
     "triệt tiêu"
    ],
    [
     "fringe",
     "/frɪndʒ/",
     "vân"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 12): 7 từ khoá lấy đúng bảng của Bộ để cả tổ dùng thống nhất. Đầu bài phát phiếu từ vựng, học sinh đọc thầm cột Word in context, GV đọc mẫu từ khó phát âm (coherent /kəʊˈhɪərənt/, interference /ˌɪntəˈfɪərəns/ – trọng âm âm tiết 3); không dịch cả bảng, không bắt học thuộc. Cuối bài kiểm tra nhanh bằng ghép thẻ (slide 21) và phiếu ra lớp."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Hai sóng gặp nhau thì sao?",
    "en": "Period 1 · Activity 1. Warm-up: what happens when two waves meet?"
   },
   "tieu": {
    "vi": "Hai loa giống nhau: vì sao có chỗ âm to, chỗ âm nhỏ?",
    "en": "Two identical speakers: why are some places loud and others quiet?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Khởi động (SGK tr.48):** Cho hai loa giống nhau cùng phát âm thanh (cùng nối với một máy phát âm tần). Dịch chuyển một micro nối với dao động kí phía trước hai loa thì thấy có những điểm biên độ sóng âm rất lớn (L) và những điểm biên độ rất bé (B) nằm xen kẽ. Hiện tượng thú vị này giải thích như thế nào?",
      "en": "**Warm-up (p.48):** Two identical speakers play the same sound (both connected to one signal generator). When a microphone connected to an oscilloscope is moved in front of them, there are points where the sound amplitude is very large (L) and points where it is very small (B), in turn. How can we explain this?"
     }
    },
    {
     "p": {
      "vi": "**Làm thử:** thầy/cô cho hai loa cùng phát âm 1 000 Hz; vài bạn bịt một tai, đi chậm ngang trước loa và giơ tay khi nghe âm nhỏ hẳn đi.",
      "en": "**Try it:** the teacher plays a 1 000 Hz tone from two speakers; a few students cover one ear, walk slowly across in front of them and raise a hand when the sound becomes much quieter."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dự đoán: tại các điểm B (âm rất nhỏ), hai sóng âm từ hai loa",
       "en": "Predict: at points B (very quiet), the two sound waves from the speakers"
      },
      "chon": [
       {
        "vi": "không tới được điểm B.",
        "en": "do not reach point B."
       },
       {
        "vi": "tới B và luôn ngược pha nhau nên triệt tiêu nhau.",
        "en": "reach B always out of phase, so they cancel each other."
       },
       {
        "vi": "tới B và luôn đồng pha nhau.",
        "en": "reach B always in phase."
       },
       {
        "vi": "bị không khí hấp thụ hết.",
        "en": "are completely absorbed by the air."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Cả hai sóng đều tới B, nhưng tại đó chúng luôn ngược pha nên triệt tiêu nhau; tại L chúng luôn đồng pha nên tăng cường nhau. Đó là hiện tượng giao thoa – ta sẽ chứng minh với sóng nước.",
       "en": "Both waves reach B, but there they are always out of phase and cancel; at L they are always in phase and reinforce each other. This is interference – we will show it with water waves."
      }
     }
    }
   ],
   "giang": [
    [
     "Listen. Here the sound is loud. Move a little: now it is quiet.",
     "Nghe này. Ở đây âm to. Dịch một chút: giờ âm nhỏ."
    ],
    [
     "Two speakers, but less sound? How is that possible?",
     "Hai loa mà âm lại nhỏ hơn? Sao có thể như vậy?"
    ]
   ],
   "hoiGV": [
    [
     "If we switch off one speaker, are there still quiet spots?",
     "Nếu tắt một loa, còn chỗ âm nhỏ hẳn không?",
     "No, the sound fades smoothly with distance (không, âm chỉ nhỏ dần theo khoảng cách)."
    ],
    [
     "What do you think: can two waves cancel each other?",
     "Em nghĩ sao: hai sóng có thể triệt tiêu nhau không?",
     "Yes, if a crest meets a trough (có, khi đỉnh sóng gặp hõm sóng)."
    ]
   ],
   "lenh": [
    [
     "Cover one ear and walk slowly.",
     "Bịt một tai và đi chậm."
    ],
    [
     "Raise your hand when it gets quiet.",
     "Giơ tay khi âm nhỏ đi."
    ]
   ],
   "tu": [
    [
     "loudspeaker",
     "/ˌlaʊdˈspiːkə(r)/",
     "loa"
    ],
    [
     "microphone",
     "/ˈmaɪkrəfəʊn/",
     "micro"
    ],
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí"
    ]
   ],
   "meo": "Theo PPT slide “Khởi động” (chữ trống – hình không đọc được) và câu mở đầu SGK tr.48 (hai loa, micro, dao động kí, điểm L, B). Làm thật: dùng hai loa nhỏ nối chung một điện thoại (dây chia), âm 1 000 Hz (λ ≈ 34 cm) – đặt loa cách nhau khoảng 1 m, lớp yên lặng; phòng nhiều tiếng vang thì hiệu ứng yếu. Chưa chốt – quay lại ở slide 11."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Hai sóng gặp nhau thì sao?",
    "en": "Period 1 · Activity 1. Warm-up: what happens when two waves meet?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "PHASE",
      "hang": [
       {
        "dap": "PERIOD",
        "vt": 0,
        "goiY": {
         "vi": "Chu kì T – thời gian để phần tử thực hiện một dao động toàn phần.",
         "en": "T – the time for one complete oscillation."
        }
       },
       {
        "dap": "HERTZ",
        "vt": 0,
        "goiY": {
         "vi": "Đơn vị của tần số (kí hiệu Hz).",
         "en": "The unit of frequency (symbol Hz)."
        }
       },
       {
        "dap": "AMPLITUDE",
        "vt": 0,
        "goiY": {
         "vi": "Biên độ – độ lệch lớn nhất khỏi vị trí cân bằng.",
         "en": "The largest displacement from the equilibrium position."
        }
       },
       {
        "dap": "SPEED",
        "vt": 0,
        "goiY": {
         "vi": "Tốc độ truyền sóng v = λf.",
         "en": "How fast a wave travels: v = λf."
        }
       },
       {
        "dap": "ENERGY",
        "vt": 0,
        "goiY": {
         "vi": "Sóng truyền đại lượng này đi xa mà không truyền vật chất (Bài 9).",
         "en": "Waves carry this far away without carrying matter (Lesson 9)."
        }
       }
      ],
      "loiKet": {
       "vi": "PHASE – pha: hôm nay ta thấy hai sóng gặp nhau đồng pha thì tăng cường, ngược pha thì triệt tiêu.",
       "en": "PHASE – today we see that two waves meeting in phase reinforce each other, and out of phase they cancel."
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
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "PHASE (pha)."
    ],
    [
     "Two points move up and down together. Are they in phase or out of phase?",
     "Hai điểm cùng lên cùng xuống. Chúng đồng pha hay ngược pha?",
     "In phase (đồng pha)."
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
     "phase",
     "/feɪz/",
     "pha"
    ],
    [
     "in phase",
     "/ɪn feɪz/",
     "đồng pha"
    ],
    [
     "out of phase",
     "/aʊt əv feɪz/",
     "ngược pha"
    ]
   ],
   "meo": "Trò chơi khởi động thêm theo kết cấu bài (ôn Bài 8, 9: T, Hz, A, v = λf, năng lượng; từ khoá PHASE dẫn vào ý đồng pha – ngược pha). Nếu thiếu giờ, bỏ trò chơi này và chuyển thẳng sang slide 7."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Giao thoa của hai sóng mặt nước",
    "en": "Period 1 · Activity 2.1. Interference of two water waves"
   },
   "tieu": {
    "vi": "I. Hiện tượng giao thoa của hai sóng mặt nước – 1. Thí nghiệm",
    "en": "I. Interference of two water waves – 1. Experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Chuẩn bị (SGK tr.48):** đèn chiếu; cần rung gắn một quả cầu; cần rung gắn hai quả cầu S₁, S₂; khay nước đáy trong suốt; máy phát tần số; gương phẳng đặt nghiêng 45° so với đáy khay để hắt hình ảnh lên màn thẳng đứng.",
         "en": "**Apparatus (p.48):** a lamp; a vibrator with one dipper; a vibrator with two dippers S₁, S₂; a clear-bottomed tray of water; a signal generator; a plane mirror at 45° to the tray to project the image onto a vertical screen."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Bước 1:** cho cần rung một quả cầu dao động, quan sát hình ảnh sóng trên màn.",
          "en": "**Step 1:** make the one-dipper vibrator oscillate and watch the waves on the screen."
         },
         {
          "vi": "**Bước 2:** cho cần rung hai quả cầu dao động, quan sát và rút ra nhận xét.",
          "en": "**Step 2:** make the two-dipper vibrator oscillate, watch and comment."
         },
         {
          "vi": "**Bước 3:** dùng bút nối các điểm dao động cực đại (đường liền), nối các điểm dao động cực tiểu (đường đứt).",
          "en": "**Step 3:** with a pen, join the points of maximum oscillation (solid lines) and the points of minimum oscillation (dashed lines)."
         }
        ],
        "so": true
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Với cần rung MỘT quả cầu, hình ảnh trên màn là",
       "en": "With the ONE-dipper vibrator, the screen shows"
      },
      "chon": [
       {
        "vi": "các đường hypebol đứng yên.",
        "en": "still hyperbolas."
       },
       {
        "vi": "các vòng tròn sáng, tối đồng tâm xen kẽ, lan ra xa tâm.",
        "en": "alternating bright and dark concentric circles spreading out from the centre."
       },
       {
        "vi": "các đường thẳng song song.",
        "en": "parallel straight lines."
       },
       {
        "vi": "mặt nước phẳng lặng.",
        "en": "a calm, flat surface."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Một nguồn tạo sóng tròn: các vòng tròn đồng tâm sáng, tối xen kẽ lan truyền từ tâm dao động ra xa (SGK tr.48).",
       "en": "One source makes circular waves: bright and dark concentric circles spread out from the source (p.48)."
      }
     }
    }
   ],
   "giang": [
    [
     "First, one dipper: we see circular ripples spreading out.",
     "Đầu tiên, một quả cầu: ta thấy các gợn tròn lan ra."
    ],
    [
     "Now two dippers on the same vibrator. Look carefully: some lines are still, some lines move strongly.",
     "Giờ hai quả cầu trên cùng một cần rung. Nhìn kĩ: có đường đứng yên, có đường dao động rất mạnh."
    ],
    [
     "The bright and dark lines on the screen are images of the ripples.",
     "Các đường sáng, tối trên màn là ảnh của các gợn sóng."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use a mirror at 45 degrees?",
     "Vì sao dùng gương nghiêng 45 độ?",
     "To project the image of the water surface onto a vertical screen so the class can see it (để hắt ảnh mặt nước lên màn thẳng đứng cho cả lớp xem)."
    ],
    [
     "Why are both dippers fixed to the same vibrator?",
     "Vì sao hai quả cầu gắn trên cùng một cần rung?",
     "So that they oscillate with the same frequency and in phase (để chúng dao động cùng tần số, cùng pha)."
    ]
   ],
   "lenh": [
    [
     "Watch the screen carefully.",
     "Quan sát kĩ màn hình."
    ],
    [
     "Compare step one and step two.",
     "So sánh bước một và bước hai."
    ]
   ],
   "tu": [
    [
     "vibrator",
     "/vaɪˈbreɪtə(r)/",
     "cần rung"
    ],
    [
     "ripple tank",
     "/ˈrɪpl tæŋk/",
     "khay (bể) tạo sóng nước"
    ],
    [
     "dipper",
     "/ˈdɪpə(r)/",
     "quả cầu (mũi) chạm mặt nước"
    ],
    [
     "signal generator",
     "/ˈsɪɡnəl ˈdʒenəreɪtə(r)/",
     "máy phát tần số"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thí nghiệm biểu diễn: dự đoán – quan sát – giải thích — Theo PPT slide “I. Hiện tượng giao thoa của hai sóng mặt nước – 1. Thí nghiệm” (hình S1, S2) và SGK tr.48 (Chuẩn bị, Bước 1–3, Hình 12.1). Trường có bộ khay sóng thì làm thật (tắt bớt đèn lớp); không có thì chiếu video khay sóng thật ở slide 12 ngay tại đây (đoạn đầu 1–2 phút). Câu hỏi thứ hai dẫn tới khái niệm nguồn kết hợp ở slide 11."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Giao thoa của hai sóng mặt nước",
    "en": "Period 1 · Activity 2.1. Interference of two water waves"
   },
   "tieu": {
    "vi": "Kết quả: các vân cực đại và cực tiểu ổn định",
    "en": "Result: stable lines of maxima and minima"
   },
   "khoi": [
    {
     "p": {
      "vi": "Với cần rung hai quả cầu, ảnh của các gợn sóng trên màn là các đường sáng, tối **ổn định** (không chạy đi). Nối các điểm dao động cực đại được các đường cong nét liền; nối các điểm đứng yên được các đường cong nét đứt – đều là các đường **hypebol** nhận S₁, S₂ làm tiêu điểm; đường trung trực của S₁S₂ là vân cực đại trung tâm.",
      "en": "With two dippers, the images of the ripples are **stable** bright and dark lines (they do not move away). Joining the points of maximum oscillation gives solid curves; joining the still points gives dashed curves – all are **hyperbolas** with foci S₁ and S₂; the perpendicular bisector of S₁S₂ is the central maximum."
     }
    },
    {
     "hinh": "vl11-bai12/giao-thoa-mat-nuoc.svg",
     "w": 800,
     "h": 480,
     "alt": "Hai nguồn S1, S2 cách nhau 4 bước sóng; đường trung trực và các hypebol nét liền màu đỏ là vân cực đại ứng với k = 0, ±1, ±2, ±3; các hypebol nét đứt màu xanh là vân cực tiểu",
     "chu": {
      "vi": "Giao thoa của hai sóng mặt nước (vẽ lại theo Hình 12.2 SGK, S₁S₂ = 4λ): nét liền – cực đại, nét đứt – cực tiểu.",
      "en": "Interference of two water waves (redrawn after textbook Figure 12.2, S₁S₂ = 4λ): solid lines – maxima, dashed lines – minima."
     }
    }
   ],
   "giang": [
    [
     "The solid red lines are lines of maximum oscillation: the water moves up and down very strongly there.",
     "Các đường liền màu đỏ là vân cực đại: nước ở đó dao động rất mạnh."
    ],
    [
     "The dashed blue lines are lines of minimum oscillation: the water there is almost still.",
     "Các đường đứt màu xanh là vân cực tiểu: nước ở đó gần như đứng yên."
    ],
    [
     "Maxima and minima alternate, and the pattern does not move. We call it a stable pattern.",
     "Cực đại và cực tiểu xen kẽ, và hình không chạy đi. Ta gọi là hình ổn định."
    ]
   ],
   "hoiGV": [
    [
     "What is the shape of these lines?",
     "Các đường này có hình dạng gì?",
     "Hyperbolas; the middle one is a straight line (hypebol; đường giữa là đường thẳng)."
    ],
    [
     "Count the maxima between S1 and S2 in the figure.",
     "Đếm số vân cực đại giữa S1 và S2 trên hình.",
     "Seven: k = 0, ±1, ±2, ±3 (bảy vân)."
    ]
   ],
   "lenh": [
    [
     "Point to a line of maxima.",
     "Chỉ vào một vân cực đại."
    ],
    [
     "Draw this figure in your notebook.",
     "Vẽ hình này vào vở."
    ]
   ],
   "tu": [
    [
     "maximum (pl. maxima)",
     "/ˈmæksɪməm/",
     "cực đại"
    ],
    [
     "minimum (pl. minima)",
     "/ˈmɪnɪməm/",
     "cực tiểu"
    ],
    [
     "hyperbola",
     "/haɪˈpɜːbələ/",
     "đường hypebol"
    ],
    [
     "stable",
     "/ˈsteɪbl/",
     "ổn định"
    ]
   ],
   "meo": "Theo PPT slide thí nghiệm (nhãn “Vân giao thoa”, “Đứng yên”, “Vân trung tâm”, “Dd cực đại” – lỗi gõ, đúng là “dao động cực đại”) và SGK tr.48–49 (Kết quả, Hình 12.2). Hình tự vẽ với S₁S₂ = 4λ, các hypebol tính đúng theo |d₂ − d₁| = kλ (cực đại) và (k + ½)λ (cực tiểu), dùng tiếp ở slide 10 (trên S₁S₂ hai cực đại liền kề cách nhau λ/2). SGK tr.48 (Bước 3) gọi các điểm dao động cực đại trên màn là “các điểm tối” – thầy đối chiếu SGK in, không cần đi sâu vì sao ảnh sáng/tối."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Giao thoa của hai sóng mặt nước",
    "en": "Period 1 · Activity 2.1. Interference of two water waves"
   },
   "tieu": {
    "vi": "2. Giải thích – hai sóng gặp nhau",
    "en": "2. Explanation – two waves meet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**a)** Mỗi nguồn phát ra một sóng có các gợn sóng là những đường tròn, giống hệt như khi không có nguồn kia bên cạnh. Điểm cách nguồn một khoảng **kλ** dao động **đồng pha** với nguồn; điểm cách nguồn **(k + ½)λ** dao động **ngược pha** với nguồn.",
       "en": "**a)** Each source sends out a wave with circular ripples, exactly as if the other source were not there. A point **kλ** from a source oscillates **in phase** with it; a point **(k + ½)λ** away oscillates **out of phase** with it."
      },
      {
       "vi": "**b)** Hai nguồn giống hệt nhau, dao động vuông góc với mặt nước. Tại điểm hai sóng tới **ngược pha** → triệt tiêu nhau → **đứng yên**; tại điểm hai sóng tới **đồng pha** → tăng cường nhau → dao động **rất mạnh**.",
       "en": "**b)** The two sources are identical and oscillate perpendicular to the water surface. Where the two waves arrive **out of phase**, they cancel → the water is **still**; where they arrive **in phase**, they reinforce → the water oscillates **very strongly**."
      }
     ]
    },
    {
     "hinh": "vl11-bai12/chong-chat-song.svg",
     "w": 800,
     "h": 340,
     "alt": "Bên trái: hai sóng cùng pha cộng lại thành sóng có biên độ gấp đôi. Bên phải: hai sóng ngược pha cộng lại thành đường thẳng, biên độ bằng 0",
     "chu": {
      "vi": "Hai sóng cùng biên độ gặp nhau: cùng pha → biên độ 2A (tăng cường); ngược pha → biên độ 0 (triệt tiêu).",
      "en": "Two waves of equal amplitude meet: in phase → amplitude 2A (constructive); out of phase → amplitude 0 (destructive)."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Hiện tượng hai sóng gặp nhau tạo nên các gợn sóng ổn định gọi là hiện tượng **giao thoa** của hai sóng. Các gợn sóng ổn định gọi là các **vân giao thoa**.",
       "en": "Two waves meeting and producing stable ripples is called the **interference** of the two waves. The stable ripples are called **interference fringes**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Each source makes its own circular waves, as if the other one were not there.",
     "Mỗi nguồn tạo sóng tròn riêng của nó, như thể nguồn kia không có ở đó."
    ],
    [
     "Where a crest meets a crest, the water rises twice as high: constructive interference.",
     "Chỗ đỉnh gặp đỉnh, nước dâng cao gấp đôi: giao thoa tăng cường."
    ],
    [
     "Where a crest meets a trough, they cancel and the water stays still: destructive interference.",
     "Chỗ đỉnh gặp hõm, chúng triệt tiêu và nước đứng yên: giao thoa triệt tiêu."
    ]
   ],
   "hoiGV": [
    [
     "Two waves of amplitude 2 cm meet in phase. What is the resulting amplitude?",
     "Hai sóng biên độ 2 cm gặp nhau đồng pha. Biên độ tổng hợp là bao nhiêu?",
     "4 cm (2A)."
    ],
    [
     "And if they meet out of phase?",
     "Còn nếu gặp nhau ngược pha?",
     "0 cm: the water stays still (0 cm: đứng yên)."
    ]
   ],
   "lenh": [
    [
     "Add the two waves point by point.",
     "Cộng hai sóng từng điểm một."
    ],
    [
     "Copy the definition into your notebook.",
     "Chép định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "in phase",
     "/ɪn feɪz/",
     "đồng pha"
    ],
    [
     "out of phase",
     "/aʊt əv feɪz/",
     "ngược pha"
    ],
    [
     "reinforce",
     "/ˌriːɪnˈfɔːs/",
     "tăng cường"
    ],
    [
     "cancel (out)",
     "/ˈkænsl/",
     "triệt tiêu"
    ],
    [
     "superposition",
     "/ˌsuːpəpəˈzɪʃn/",
     "sự chồng chất (sóng)"
    ]
   ],
   "meo": "Theo SGK tr.48–49 (mục 2a, 2b) và PPT slide “2. Giải thích”. ĐÃ SỬA trên bài giảng: PPT viết “gọi là hiện tượng giao thoa ánh sáng. Các gợi sóng ổn định…” → đúng là “giao thoa của hai sóng”, “gợn sóng” (SGK tr.49). Hình chồng chất do bài giảng thêm để học sinh “thấy” phép cộng hai sóng; cho học sinh dùng hai tay mô phỏng: hai tay cùng lên xuống (cùng pha) và ngược nhau (ngược pha)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Giao thoa của hai sóng mặt nước",
    "en": "Period 1 · Activity 2.1. Interference of two water waves"
   },
   "tieu": {
    "vi": "Vị trí cực đại, cực tiểu (hai nguồn cùng pha)",
    "en": "Positions of maxima and minima (in-phase sources)"
   },
   "khoi": [
    {
     "p": {
      "vi": "Xét điểm M cách hai nguồn S₁, S₂ lần lượt d₁, d₂. Hiệu **d₂ − d₁** gọi là hiệu đường đi của hai sóng tới M.",
      "en": "Consider a point M at distances d₁ and d₂ from the sources S₁ and S₂. The difference **d₂ − d₁** is the path difference of the two waves arriving at M."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Điều kiện",
        "en": "Condition"
       },
       {
        "vi": "Tại M",
        "en": "At M"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cực đại",
         "en": "Maximum"
        },
        {
         "vi": "d₂ − d₁ = kλ (k = 0, ±1, ±2, …)",
         "en": "d₂ − d₁ = kλ (k = 0, ±1, ±2, …)"
        },
        {
         "vi": "Hai sóng tới đồng pha → dao động mạnh nhất (biên độ 2A)",
         "en": "The waves arrive in phase → strongest oscillation (amplitude 2A)"
        }
       ],
       [
        {
         "vi": "Cực tiểu",
         "en": "Minimum"
        },
        {
         "vi": "d₂ − d₁ = (k + ½)λ",
         "en": "d₂ − d₁ = (k + ½)λ"
        },
        {
         "vi": "Hai sóng tới ngược pha → đứng yên",
         "en": "The waves arrive out of phase → no oscillation"
        }
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Trên đoạn S₁S₂, hai cực đại (hoặc hai cực tiểu) liền kề cách nhau **λ/2**; cực đại và cực tiểu liền kề cách nhau λ/4. Trung điểm của S₁S₂ là cực đại (k = 0).",
       "en": "On the segment S₁S₂, neighbouring maxima (or minima) are **λ/2** apart; a maximum and the next minimum are λ/4 apart. The midpoint of S₁S₂ is a maximum (k = 0)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "(Ví dụ) Hai nguồn kết hợp cùng pha trên mặt nước, bước sóng 2 cm. Điểm M cách hai nguồn 10 cm và 16 cm. M là",
       "en": "(Example) Two in-phase coherent sources on water produce waves of wavelength 2 cm. A point M is 10 cm and 16 cm from the sources. M is"
      },
      "chon": [
       {
        "vi": "cực tiểu.",
        "en": "a minimum."
       },
       {
        "vi": "cực đại bậc 3.",
        "en": "a third-order maximum."
       },
       {
        "vi": "cực đại bậc 6.",
        "en": "a sixth-order maximum."
       },
       {
        "vi": "không phải cực đại, cũng không phải cực tiểu.",
        "en": "neither a maximum nor a minimum."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "d₂ − d₁ = 16 − 10 = 6 cm = 3λ (số nguyên lần bước sóng) → M là cực đại, k = 3.",
       "en": "d₂ − d₁ = 16 − 10 = 6 cm = 3λ (a whole number of wavelengths) → M is a maximum, k = 3."
      }
     }
    }
   ],
   "giang": [
    [
     "The path difference decides everything.",
     "Hiệu đường đi quyết định tất cả."
    ],
    [
     "A whole number of wavelengths: the waves arrive in phase, so we get a maximum.",
     "Số nguyên lần bước sóng: hai sóng tới đồng pha, ta có cực đại."
    ],
    [
     "A whole number plus a half: the waves arrive out of phase, so we get a minimum.",
     "Số nguyên cộng một nửa: hai sóng tới ngược pha, ta có cực tiểu."
    ]
   ],
   "hoiGV": [
    [
     "What is the path difference at the midpoint of S1S2?",
     "Hiệu đường đi tại trung điểm S1S2 là bao nhiêu?",
     "Zero, so it is a maximum (bằng 0 nên là cực đại)."
    ],
    [
     "λ = 4 cm and d2 − d1 = 6 cm. Maximum or minimum?",
     "λ = 4 cm và d2 − d1 = 6 cm. Cực đại hay cực tiểu?",
     "6 = 1.5λ, so it is a minimum (cực tiểu)."
    ]
   ],
   "lenh": [
    [
     "Calculate the path difference first.",
     "Tính hiệu đường đi trước."
    ],
    [
     "Compare it with the wavelength.",
     "So sánh với bước sóng."
    ]
   ],
   "tu": [
    [
     "path difference",
     "/pɑːθ ˈdɪfrəns/",
     "hiệu đường đi"
    ],
    [
     "whole number",
     "/həʊl ˈnʌmbə(r)/",
     "số nguyên"
    ],
    [
     "midpoint",
     "/ˈmɪdpɔɪnt/",
     "trung điểm"
    ]
   ],
   "meo": "Điều kiện cực đại, cực tiểu theo trang tóm tắt bai/vl11-b12 (mục II) và nhãn “Dd cực đại” trong PPT; SGK tr.49 (chữ OCR) chỉ nêu ý đồng pha – ngược pha, không thấy công thức → thầy đối chiếu SGK in, có thể chỉ dạy ở mức định tính nếu muốn bám sát sách. Ví dụ = Ví dụ 1 trang tóm tắt (đã tính lại: 6 cm = 3λ). Chỉ áp dụng cho hai nguồn CÙNG PHA – nhắc học sinh."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Giao thoa của hai sóng mặt nước",
    "en": "Period 1 · Activity 2.1. Interference of two water waves"
   },
   "tieu": {
    "vi": "3. Điều kiện để xảy ra giao thoa",
    "en": "3. Conditions for interference"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Để xảy ra giao thoa, hai nguồn sóng phải: **dao động cùng phương, cùng tần số** và có **độ lệch pha không đổi** theo thời gian.",
       "en": "For interference to occur, the two sources must **oscillate in the same direction with the same frequency** and have a **constant phase difference** over time."
      },
      {
       "vi": "Hai nguồn như vậy gọi là hai **nguồn kết hợp**. Hai sóng do hai nguồn kết hợp phát ra gọi là hai **sóng kết hợp**.",
       "en": "Such sources are called **coherent sources**. The waves they produce are called **coherent waves**."
      },
      {
       "vi": "Giao thoa là hiện tượng **đặc trưng của sóng**: quá trình vật lí nào gây ra được giao thoa thì tất yếu là một quá trình sóng.",
       "en": "Interference is a **characteristic property of waves**: any physical process that shows interference must be a wave process."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "(Câu hỏi SGK tr.49) Quay lại khởi động: trước hai loa có chỗ âm rất to (L), chỗ âm rất nhỏ (B) vì",
       "en": "(Question p.49) Back to the warm-up: in front of the two speakers there are very loud spots (L) and very quiet spots (B) because"
      },
      "chon": [
       {
        "vi": "loa phát âm lúc to lúc nhỏ.",
        "en": "the speakers play the sound louder and quieter in turn."
       },
       {
        "vi": "hai loa là hai nguồn kết hợp; sóng âm giao thoa: tại L hai sóng đồng pha, tại B hai sóng ngược pha.",
        "en": "the speakers are coherent sources; the sound waves interfere: at L the waves are in phase, at B they are out of phase."
       },
       {
        "vi": "âm bị phản xạ ở tường.",
        "en": "the sound is reflected by the walls."
       },
       {
        "vi": "micro bị hỏng ở các điểm B.",
        "en": "the microphone does not work at points B."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Hai loa giống nhau nối cùng một máy phát âm tần → cùng tần số, độ lệch pha không đổi → hai nguồn kết hợp. Sóng âm giao thoa: L là cực đại (đồng pha), B là cực tiểu (ngược pha).",
       "en": "Two identical speakers driven by one signal generator have the same frequency and a constant phase difference, so they are coherent sources. The sound waves interfere: L is a maximum (in phase), B is a minimum (out of phase)."
      }
     }
    }
   ],
   "giang": [
    [
     "Two conditions: the same frequency and a constant phase difference.",
     "Hai điều kiện: cùng tần số và độ lệch pha không đổi."
    ],
    [
     "Two speakers on the same generator are coherent sources, so sound can interfere too.",
     "Hai loa nối cùng một máy phát là hai nguồn kết hợp, nên âm cũng giao thoa."
    ],
    [
     "If something shows interference, it must be a wave.",
     "Cái gì giao thoa được thì chắc chắn là sóng."
    ]
   ],
   "hoiGV": [
    [
     "Two speakers play music from two different phones. Do we get a stable interference pattern?",
     "Hai loa phát nhạc từ hai điện thoại khác nhau. Có hệ vân giao thoa ổn định không?",
     "No, the sources are not coherent (không, vì không phải nguồn kết hợp)."
    ],
    [
     "Why do we fix both dippers to the same vibrator?",
     "Vì sao gắn hai quả cầu vào cùng một cần rung?",
     "To make them coherent sources (để có hai nguồn kết hợp)."
    ]
   ],
   "lenh": [
    [
     "Underline the two conditions in your textbook.",
     "Gạch chân hai điều kiện trong sách."
    ]
   ],
   "tu": [
    [
     "coherent sources",
     "/kəʊˈhɪərənt ˈsɔːsɪz/",
     "nguồn kết hợp"
    ],
    [
     "coherent waves",
     "/kəʊˈhɪərənt weɪvz/",
     "sóng kết hợp"
    ],
    [
     "phase difference",
     "/feɪz ˈdɪfrəns/",
     "độ lệch pha"
    ],
    [
     "characteristic",
     "/ˌkærəktəˈrɪstɪk/",
     "đặc trưng"
    ]
   ],
   "meo": "Theo PPT slide “3. Điều kiện để xảy ra giao thoa” và SGK tr.49 (mục 3, câu hỏi “Giải thích hiện tượng nêu ở mục khởi động”). Năng lực số 2.4.NC1a: nếu có thời gian, cho nhóm ghi “điều kiện quan sát được hệ vân giao thoa” vào Google Docs/Padlet chung (hoặc giấy A0) – hoàn thiện ở slide 18."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Giao thoa của hai sóng mặt nước",
    "en": "Period 1 · Activity 2.1. Interference of two water waves"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo và video thật: giao thoa sóng nước",
    "en": "Virtual lab and real video: interference of water waves"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Giao thoa sóng nước (mô phỏng 3D của Góc Lý Tin)",
          "en": "Water-wave interference (Góc Lý Tin 3D simulation)"
         },
         "url": "../mo-phong/vl11-giao-thoa.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "19/12/2026: mở thử trên trang; v = 30 cm/s, f = 20 Hz cho λ = 1,5 cm; bảng tính (d₂ − d₁)/λ khớp tính tay",
         "ds": [
          {
           "vi": "Đặt S₁S₂ = 5,0 cm, f = 20 Hz. Bảng hiện λ = 1,5 cm.",
           "en": "Set S₁S₂ = 5.0 cm and f = 20 Hz. The table shows λ = 1.5 cm."
          },
          {
           "vi": "Chạm vào một điểm trên đường dao động mạnh, bấm Ghi số đo. Làm với 3 đường khác nhau.",
           "en": "Tap a point on a strongly vibrating line and press Record reading. Do this on 3 different lines."
          },
          {
           "vi": "Chạm vào 2 điểm trên đường đứng yên, ghi số đo.",
           "en": "Tap 2 points on still lines and record."
          },
          {
           "vi": "Máy yếu: bấm Xem 2D.",
           "en": "Slow device: press 2D view."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Khay sóng: giao thoa của hai nguồn điểm (video thí nghiệm thật)",
          "en": "Ripple tank: interference of two point sources (real video)"
         },
         "yt": "UMkAXvWIRY4",
         "nguon": "YouTube – MIT Physics Instructional Resources Lab (phòng thí nghiệm trình diễn của Viện Công nghệ Massachusetts), miễn phí",
         "kiem": "14/12/2026: YouTube oEmbed trả 200, tiêu đề “Ripple Tank: Interference of Two Point Sources (P1) [3B50.20]”, kênh MIT Physics Instructional Resources Lab",
         "ds": [
          {
           "vi": "Đối chiếu với hình slide 8: chỉ ra các vân đứng yên (cực tiểu) toả ra từ giữa hai nguồn.",
           "en": "Compare with the figure on slide 8: point out the still lines (minima) fanning out from between the sources."
          },
          {
           "vi": "Dừng video khi đổi tần số hoặc khoảng cách nguồn; so với dự đoán từ mô phỏng.",
           "en": "Pause when the frequency or the source separation changes; compare with your predictions from the simulation."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Khay sóng: giao thoa của hai nguồn điểm (video thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: Ripple tank: interference of two point sources (real video)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/UMkAXvWIRY4",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video UMkAXvWIRY4 có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's test our ideas with a virtual lab and a real ripple tank.",
     "Cùng kiểm tra ý tưởng bằng phòng thí nghiệm ảo và khay sóng thật."
    ],
    [
     "Change only one thing at a time: first the frequency, then the distance between the sources.",
     "Mỗi lần chỉ đổi một thứ: trước là tần số, sau là khoảng cách hai nguồn."
    ],
    [
     "If the frequency increases, the wavelength decreases and the lines get closer.",
     "Nếu tần số tăng, bước sóng giảm và các vân sít lại."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the pattern when the sources move further apart?",
     "Hình giao thoa thay đổi thế nào khi hai nguồn xa nhau hơn?",
     "There are more lines of maxima and minima (có nhiều vân cực đại, cực tiểu hơn)."
    ],
    [
     "Does the real ripple tank agree with the simulation?",
     "Khay sóng thật có khớp mô phỏng không?",
     "Yes, the same stable pattern (có, cùng một hình ổn định)."
    ]
   ],
   "lenh": [
    [
     "Change only one setting at a time.",
     "Mỗi lần chỉ thay đổi một thông số."
    ],
    [
     "Pause the video here.",
     "Dừng video ở đây."
    ]
   ],
   "tu": [
    [
     "frequency",
     "/ˈfriːkwənsi/",
     "tần số"
    ],
    [
     "separation",
     "/ˌsepəˈreɪʃn/",
     "khoảng cách (giữa hai vật)"
    ],
    [
     "setting",
     "/ˈsetɪŋ/",
     "thông số cài đặt"
    ]
   ],
   "meo": "Phần thêm (theo yêu cầu có slide thí nghiệm) – thay video/hình mượn trong PPT. Năng lực số 5.2.NC1b (dùng mô phỏng để thấy hệ vân thay đổi khi đổi bước sóng, khoảng cách nguồn). Video của phòng thí nghiệm trình diễn Vật lí MIT (thí nghiệm thật, không lời giảng dài) – thầy xem trước để chọn đoạn. Không có mạng: bỏ slide này, dùng hình slide 8. Kết quả mong đợi: f tăng → λ giảm → vân sít lại; S₁S₂ tăng → nhiều vân hơn (số cực đại trên S₁S₂ ≈ 2·S₁S₂/λ + 1). — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Luyện tập về hiện tượng giao thoa",
    "en": "Period 1 · Activity 3.1. Practice: interference"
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
         "vi": "Hai nguồn kết hợp là hai nguồn",
         "en": "Two coherent sources are sources that"
        },
        "chon": [
         "cùng biên độ. / have the same amplitude.",
         "cùng tần số và có độ lệch pha không đổi. / have the same frequency and a constant phase difference.",
         "đặt cách nhau đúng một bước sóng. / are exactly one wavelength apart.",
         "có độ lệch pha thay đổi theo thời gian. / have a phase difference that changes with time."
        ],
        "dung": 1,
        "dap": {
         "vi": "B. Cùng phương, cùng tần số, độ lệch pha không đổi theo thời gian.",
         "en": "B. The same direction of oscillation, the same frequency and a constant phase difference."
        }
       },
       {
        "cau": {
         "vi": "Hai nguồn cùng pha, λ = 4 cm. Điểm M có d₂ − d₁ = 6 cm là",
         "en": "Two in-phase sources, λ = 4 cm. Point M has d₂ − d₁ = 6 cm. M is"
        },
        "chon": [
         "cực đại bậc 1. / a first-order maximum.",
         "cực tiểu. / a minimum.",
         "cực đại bậc 6. / a sixth-order maximum.",
         "cực đại trung tâm. / the central maximum."
        ],
        "dung": 1,
        "dap": {
         "vi": "6 cm = 1,5λ = (1 + ½)λ → cực tiểu.",
         "en": "6 cm = 1.5λ = (1 + ½)λ → a minimum."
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
         "vi": "Thí nghiệm Young: λ = 0,5 μm, a = 1 mm, D = 2 m. Khoảng vân bằng",
         "en": "Young's experiment: λ = 0.5 μm, a = 1 mm, D = 2 m. The fringe spacing is"
        },
        "chon": [
         "0,25 mm / 0.25 mm",
         "1 mm / 1 mm",
         "4 mm / 4 mm",
         "0,1 mm / 0.1 mm"
        ],
        "dung": 1,
        "dap": {
         "vi": "i = λD/a = 0,5·10⁻⁶ × 2 / 10⁻³ = 10⁻³ m = 1 mm.",
         "en": "i = λD/a = 0.5 × 10⁻⁶ × 2 ÷ 10⁻³ = 10⁻³ m = 1 mm."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: i = λD/a",
         "en": "Read aloud in English: i = λD/a"
        },
        "dap": {
         "vi": "“i equals lambda D over a” – khoảng vân bằng bước sóng nhân khoảng cách tới màn chia khoảng cách hai khe.",
         "en": "“i equals lambda D over a” – the fringe spacing equals the wavelength times the screen distance divided by the slit separation."
        }
       },
       {
        "cau": {
         "vi": "Khoảng cách giữa 5 vân sáng liên tiếp là 8 mm. Khoảng vân bằng",
         "en": "The distance across 5 neighbouring bright fringes is 8 mm. The fringe spacing is"
        },
        "chon": [
         "1,6 mm / 1.6 mm",
         "2 mm / 2 mm",
         "8 mm / 8 mm",
         "40 mm / 40 mm"
        ],
        "dung": 1,
        "dap": {
         "vi": "5 vân sáng liên tiếp có 4 khoảng vân: i = 8/4 = 2 mm.",
         "en": "5 bright fringes span 4 fringe spacings: i = 8 ÷ 4 = 2 mm."
        }
       },
       {
        "cau": {
         "vi": "Trong thí nghiệm Young, nếu tăng D gấp đôi (giữ nguyên a, λ) thì khoảng vân",
         "en": "In Young's experiment, if D is doubled (a and λ unchanged), the fringe spacing"
        },
        "chon": [
         "giảm một nửa. / halves.",
         "không đổi. / stays the same.",
         "tăng gấp đôi. / doubles.",
         "tăng gấp bốn. / becomes four times larger."
        ],
        "dung": 2,
        "dap": {
         "vi": "i = λD/a tỉ lệ thuận với D → tăng gấp đôi.",
         "en": "i = λD/a is directly proportional to D, so it doubles."
        }
       },
       {
        "cau": {
         "vi": "Vì sao hai đèn pin chiếu chồng lên tường không tạo ra vân giao thoa?",
         "en": "Why do two torches shining on the same wall not produce interference fringes?"
        },
        "dap": {
         "vi": "Hai đèn pin không phải nguồn kết hợp: ánh sáng của chúng có độ lệch pha thay đổi liên tục và hỗn loạn, nên vân (nếu có) thay đổi quá nhanh, mắt chỉ thấy độ sáng cộng lại.",
         "en": "The two torches are not coherent sources: the phase difference of their light changes randomly all the time, so any pattern changes far too quickly and we only see the brightness add up."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp nào?",
     "Box number … (hộp số …)."
    ]
   ],
   "lenh": [
    [
     "Team three, it's your turn.",
     "Đến lượt đội ba."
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
     "torch",
     "/tɔːtʃ/",
     "đèn pin"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; làm bài đúng – sai — PPT không có phần củng cố → trò chơi do bài giảng thêm, bao quát mục I–II (đã tính lại: 1,5λ → cực tiểu; i = 1 mm; i = 8/4 = 2 mm; D gấp đôi → i gấp đôi). Câu 2 theo câu tự kiểm tra 2 của trang tóm tắt; câu 7 theo câu tự kiểm tra 4."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Giao thoa ánh sáng qua hai khe hẹp",
    "en": "Period 2 · Activity 2.2. Interference of light through a double slit"
   },
   "tieu": {
    "vi": "II. Thí nghiệm của Young (Y-âng) về giao thoa ánh sáng – 1. Thí nghiệm",
    "en": "II. Young's experiment on the interference of light – 1. Experiment"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ánh sáng từ nguồn laze chiếu vào hai khe hẹp F₁, F₂ rất gần nhau (a cỡ 0,10 – 0,15 mm). Hai khe là **hai nguồn kết hợp**. Trên màn quan sát E, trong vùng hai chùm sáng gặp nhau có các **vạch sáng, vạch tối xen kẽ, cách đều nhau** – hệ vân giao thoa của ánh sáng.",
      "en": "Light from a laser falls on two very close narrow slits F₁ and F₂ (a about 0.10 – 0.15 mm). The slits act as **two coherent sources**. On the screen E, where the two beams overlap, there are **equally spaced bright and dark fringes in turn** – the interference pattern of light."
     }
    },
    {
     "ds": [
      {
       "vi": "**Vạch sáng:** hai sóng ánh sáng **tăng cường** nhau. **Vạch tối:** hai sóng ánh sáng **triệt tiêu** nhau → ánh sáng có **tính chất sóng**.",
       "en": "**Bright fringes:** the light waves **reinforce** each other. **Dark fringes:** they **cancel** each other → light **behaves as a wave**."
      }
     ]
    },
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai12/so-do-young.svg",
        "w": 800,
        "h": 420,
        "alt": "Sơ đồ thí nghiệm Young: nguồn laze, hai khe F1, F2 cách nhau a, màn E cách hai khe D; điểm A trên màn cách vân trung tâm O một đoạn x, đường đi d1, d2; trên màn có các vân sáng, tối xen kẽ, khoảng vân i",
        "chu": {
         "vi": "Sơ đồ thí nghiệm Young (vẽ lại theo Hình 12.3 và 12.5 SGK; a phóng to để dễ nhìn).",
         "en": "Young's experiment (redrawn after textbook Figures 12.3 and 12.5; a is exaggerated for clarity)."
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Laze qua hai khe hẹp (video thí nghiệm thật)",
          "en": "Laser through two slits (real video)"
         },
         "yt": "x_0TWhJ1nh4",
         "nguon": "YouTube – MIT OpenCourseWare (MIT Video Demonstrations in Lasers and Optics), miễn phí",
         "kiem": "14/12/2026: YouTube oEmbed trả 200, tiêu đề “Optics: Fraunhofer diffraction - two slits | MIT Video Demonstrations in Lasers and Optics”, kênh MIT OpenCourseWare",
         "ds": [
          {
           "vi": "Quan sát các vân sáng, tối xen kẽ trên màn khi laze chiếu qua hai khe.",
           "en": "Watch the bright and dark fringes on the screen when the laser shines through two slits."
          },
          {
           "vi": "Hoặc làm thật: bút laze + tấm phim hai khe, chiếu lên tường cách 2 m. Không chiếu laze vào mắt.",
           "en": "Or do it for real: a laser pointer and a double-slit slide, onto a wall 2 m away. Never shine a laser into anyone's eyes."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Laze qua hai khe hẹp (video thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: Laser through two slits (real video)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/x_0TWhJ1nh4",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video x_0TWhJ1nh4 có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "(Câu hỏi SGK tr.50) Nếu thay nguồn laze bằng bóng đèn dây tóc phát ánh sáng trắng thì vân sáng chính giữa có màu",
       "en": "(Question p.50) If the laser is replaced by a filament lamp giving white light, the central bright fringe is"
      },
      "chon": [
       {
        "vi": "đỏ.",
        "en": "red."
       },
       {
        "vi": "tím.",
        "en": "violet."
       },
       {
        "vi": "trắng.",
        "en": "white."
       },
       {
        "vi": "đen (vân tối).",
        "en": "black (a dark fringe)."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Tại O, d₂ − d₁ = 0 với mọi bước sóng → vân sáng của mọi màu trùng nhau → vân chính giữa màu trắng; hai bên là các dải màu (tím ở trong, đỏ ở ngoài) vì khoảng vân phụ thuộc λ.",
       "en": "At O, d₂ − d₁ = 0 for every wavelength, so the bright fringes of all colours overlap and the central fringe is white; on each side there are coloured bands (violet inside, red outside) because the fringe spacing depends on λ."
      }
     }
    }
   ],
   "giang": [
    [
     "In 1801 Thomas Young passed light through two narrow slits.",
     "Năm 1801, Thomas Young cho ánh sáng đi qua hai khe hẹp."
    ],
    [
     "Light plus light can give darkness! Only waves can do that.",
     "Ánh sáng cộng ánh sáng có thể thành bóng tối! Chỉ sóng mới làm được vậy."
    ],
    [
     "The two slits act like the two dippers in the ripple tank: they are coherent sources.",
     "Hai khe giống hai quả cầu trong khay sóng: chúng là hai nguồn kết hợp."
    ]
   ],
   "hoiGV": [
    [
     "Which fringes come from constructive interference?",
     "Vân nào do giao thoa tăng cường?",
     "The bright fringes (vân sáng)."
    ],
    [
     "Why must the slits be very narrow and very close together?",
     "Vì sao hai khe phải rất hẹp và rất gần nhau?",
     "So that the beams spread and overlap and the fringes are far enough apart to see (để hai chùm loe ra, chồng lên nhau và khoảng vân đủ lớn để nhìn thấy)."
    ]
   ],
   "lenh": [
    [
     "Look at the wall, please.",
     "Các em nhìn lên tường."
    ],
    [
     "Never look into the laser beam.",
     "Tuyệt đối không nhìn vào tia laze."
    ]
   ],
   "tu": [
    [
     "double slit",
     "/ˈdʌbl slɪt/",
     "hai khe hẹp"
    ],
    [
     "laser",
     "/ˈleɪzə(r)/",
     "laze"
    ],
    [
     "screen",
     "/skriːn/",
     "màn"
    ],
    [
     "bright fringe",
     "/braɪt frɪndʒ/",
     "vân sáng"
    ],
    [
     "dark fringe",
     "/dɑːk frɪndʒ/",
     "vân tối"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Phân tích hình vẽ thí nghiệm; đo trên hình — Theo PPT slide “II. Thí nghiệm của Young – 1. Thí nghiệm” và SGK tr.49–50 (Hình 12.3, 12.4, câu hỏi ánh sáng trắng). PPT dùng hình mượn có dòng chữ “facebook:vatlytrucquan” → bài giảng thay bằng hình tự vẽ và video MIT. SGK (chữ OCR) ghi “a=0,10 a 0,15 (mm)” – hiểu là a từ 0,10 đến 0,15 mm. Làm thật với bút laze đỏ: chỉ GV cầm, chiếu lên tường, không để học sinh nghịch."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Giao thoa ánh sáng qua hai khe hẹp",
    "en": "Period 2 · Activity 2.2. Interference of light through a double slit"
   },
   "tieu": {
    "vi": "2. Công thức xác định bước sóng λ của ánh sáng",
    "en": "2. Formula for the wavelength λ of light"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trên sơ đồ (Hình 12.5): O – vân sáng chính giữa; **a** = F₁F₂ – khoảng cách giữa hai khe; **D** – khoảng cách từ hai khe đến màn; **i** – **khoảng vân**: khoảng cách giữa hai vân sáng (hoặc hai vân tối) liên tiếp.",
      "en": "In the diagram (Figure 12.5): O – the central bright fringe; **a** = F₁F₂ – the slit separation; **D** – the distance from the slits to the screen; **i** – the **fringe spacing**: the distance between two neighbouring bright (or dark) fringes."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Điều kiện tại A",
        "en": "Condition at A"
       },
       {
        "vi": "Vị trí (tính từ O)",
        "en": "Position (from O)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Vân sáng",
         "en": "Bright fringe"
        },
        {
         "vi": "d₂ − d₁ = kλ, k = 0, ±1, ±2, …",
         "en": "d₂ − d₁ = kλ, k = 0, ±1, ±2, …"
        },
        {
         "vi": "x = kλD/a = ki",
         "en": "x = kλD/a = ki"
        }
       ],
       [
        {
         "vi": "Vân tối",
         "en": "Dark fringe"
        },
        {
         "vi": "d₂ − d₁ = (k + ½)λ",
         "en": "d₂ − d₁ = (k + ½)λ"
        },
        {
         "vi": "x = (k + ½)λD/a = (k + ½)i",
         "en": "x = (k + ½)λD/a = (k + ½)i"
        }
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Khoảng vân: **i = λD/a**. Đo a, D và i, ta tính được bước sóng ánh sáng: **λ = ia/D**.",
       "en": "Fringe spacing: **i = λD/a**. Measuring a, D and i gives the wavelength of light: **λ = ia/D**."
      },
      {
       "vi": "Đổi đơn vị về mét trước khi thay số (1 mm = 10⁻³ m; 1 μm = 10⁻⁶ m; 1 nm = 10⁻⁹ m). n vân sáng liên tiếp có **(n − 1)** khoảng vân.",
       "en": "Convert to metres before substituting (1 mm = 10⁻³ m; 1 μm = 10⁻⁶ m; 1 nm = 10⁻⁹ m). n neighbouring bright fringes span **(n − 1)** fringe spacings."
      }
     ]
    }
   ],
   "giang": [
    [
     "The fringe spacing equals lambda D over a.",
     "Khoảng vân bằng lambda nhân D chia a."
    ],
    [
     "If we move the screen further away, the fringes spread out. If the slits are closer together, the fringes also spread out.",
     "Nếu đưa màn ra xa, các vân giãn ra. Nếu hai khe gần nhau hơn, các vân cũng giãn ra."
    ],
    [
     "We can measure i, a and D with a ruler, and then calculate a wavelength of less than one micrometre!",
     "Ta đo i, a, D bằng thước rồi tính được bước sóng nhỏ hơn một micromet!"
    ]
   ],
   "hoiGV": [
    [
     "What happens to i if D is doubled?",
     "i thay đổi thế nào nếu D tăng gấp đôi?",
     "It doubles (tăng gấp đôi)."
    ],
    [
     "Red light or violet light: which gives wider fringes?",
     "Ánh sáng đỏ hay tím cho khoảng vân rộng hơn?",
     "Red, because it has a longer wavelength (đỏ, vì bước sóng dài hơn)."
    ],
    [
     "Five neighbouring bright fringes: how many fringe spacings?",
     "Năm vân sáng liên tiếp có mấy khoảng vân?",
     "Four (bốn)."
    ]
   ],
   "lenh": [
    [
     "Copy the table into your notebook.",
     "Chép bảng vào vở."
    ],
    [
     "Read the formula aloud in English.",
     "Đọc to công thức bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "fringe spacing",
     "/frɪndʒ ˈspeɪsɪŋ/",
     "khoảng vân"
    ],
    [
     "slit separation",
     "/slɪt ˌsepəˈreɪʃn/",
     "khoảng cách hai khe"
    ],
    [
     "order (of a fringe)",
     "/ˈɔːdə(r)/",
     "bậc (của vân)"
    ],
    [
     "central bright fringe",
     "/ˈsentrəl braɪt frɪndʒ/",
     "vân sáng trung tâm"
    ]
   ],
   "meo": "Theo PPT 3 slide “2. Công thức xác định bước sóng λ ánh sáng” (bước sóng; điều kiện tại A có vân sáng/vân tối; vị trí vân sáng/vân tối – công thức trong PPT không đọc được) và SGK tr.50 (Hình 12.5, λ = ia/D). Công thức dựng lại: d₂ − d₁ = kλ / (k + ½)λ; x = kλD/a, x = (k + ½)λD/a. Nhấn mạnh lỗi hay gặp: quên đổi đơn vị, đếm n vân thành n khoảng vân. Cách nhớ: i = λD/a (“lấy Đi chia a”)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Giao thoa ánh sáng qua hai khe hẹp",
    "en": "Period 2 · Activity 2.2. Interference of light through a double slit"
   },
   "tieu": {
    "vi": "Ví dụ: tính khoảng vân và vị trí vân sáng",
    "en": "Worked example: fringe spacing and the position of a bright fringe"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Ví dụ.** Trong thí nghiệm Young, a = 1 mm, D = 2 m, ánh sáng có λ = 0,6 μm. Tính khoảng vân và vị trí vân sáng bậc 3.",
      "en": "**Example.** In Young's experiment, a = 1 mm, D = 2 m and λ = 0.6 μm. Find the fringe spacing and the position of the third-order bright fringe."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi đơn vị: a = 10⁻³ m; λ = 0,6·10⁻⁶ m; D = 2 m.",
       "en": "Convert: a = 10⁻³ m; λ = 0.6 × 10⁻⁶ m; D = 2 m."
      },
      {
       "vi": "i = λD/a = 0,6·10⁻⁶ × 2 / 10⁻³ = 1,2·10⁻³ m = **1,2 mm**.",
       "en": "i = λD/a = 0.6 × 10⁻⁶ × 2 ÷ 10⁻³ = 1.2 × 10⁻³ m = **1.2 mm**."
      },
      {
       "vi": "Vân sáng bậc 3: x = 3i = **3,6 mm** (về mỗi phía của vân trung tâm).",
       "en": "Third-order bright fringe: x = 3i = **3.6 mm** (on each side of the central fringe)."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cũng thí nghiệm trên, vân tối thứ nhất (gần O nhất) cách vân trung tâm",
       "en": "In the same experiment, the first dark fringe (closest to O) is at a distance from the central fringe of"
      },
      "chon": [
       {
        "vi": "0,6 mm.",
        "en": "0.6 mm."
       },
       {
        "vi": "1,2 mm.",
        "en": "1.2 mm."
       },
       {
        "vi": "1,8 mm.",
        "en": "1.8 mm."
       },
       {
        "vi": "0,3 mm.",
        "en": "0.3 mm."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vân tối thứ nhất ứng với k = 0: x = (0 + ½)i = 0,5 × 1,2 = 0,6 mm.",
       "en": "The first dark fringe has k = 0: x = (0 + ½)i = 0.5 × 1.2 = 0.6 mm."
      }
     }
    }
   ],
   "giang": [
    [
     "Step one: convert everything to metres.",
     "Bước một: đổi tất cả ra mét."
    ],
    [
     "Step two: i equals lambda D over a, which is 1.2 millimetres.",
     "Bước hai: i bằng lambda D chia a, bằng 1,2 mi-li-mét."
    ],
    [
     "The third bright fringe is three fringe spacings from the centre.",
     "Vân sáng bậc ba cách vân trung tâm ba khoảng vân."
    ]
   ],
   "hoiGV": [
    [
     "Where is the second dark fringe?",
     "Vân tối thứ hai ở đâu?",
     "x = 1.5i = 1.8 mm."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. You have three minutes.",
     "Làm theo cặp trong ba phút."
    ]
   ],
   "tu": [
    [
     "convert",
     "/kənˈvɜːt/",
     "đổi (đơn vị)"
    ],
    [
     "micrometre",
     "/ˈmaɪkrəʊmiːtə(r)/",
     "micromet (μm)"
    ],
    [
     "millimetre",
     "/ˈmɪlimiːtə(r)/",
     "mi-li-mét"
    ]
   ],
   "meo": "Ví dụ 2 của trang tóm tắt bai/vl11-b12 (đã tính lại: i = 1,2 mm; x₃ = 3,6 mm); thêm câu vân tối thứ nhất (0,6 mm) và thứ hai (1,8 mm). Phương án 1,8 mm là vân tối thứ hai – nhiễu có chủ ý."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về khoảng vân",
    "en": "Period 2 · Activity 3.2. Practice: fringe spacing"
   },
   "tieu": {
    "vi": "Luyện tập (SGK tr.51)",
    "en": "Practice (p.51)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**1.** Trong thí nghiệm ở Hình 12.1, tốc độ truyền sóng trên mặt nước là 20 cm/s, cần rung có tần số 40 Hz. Tính khoảng cách giữa hai điểm cực đại giao thoa cạnh nhau trên đoạn thẳng S₁S₂.",
       "en": "**1.** In the experiment of Figure 12.1, the wave speed on the water is 20 cm/s and the vibrator frequency is 40 Hz. Find the distance between two neighbouring maxima on the segment S₁S₂."
      },
      {
       "vi": "**2.** Trong một thí nghiệm Young về giao thoa ánh sáng với a = 0,2 mm, D = 1,2 m, người ta đo được i = 3,6 mm. Tính bước sóng λ và tần số f của bức xạ.",
       "en": "**2.** In a Young's experiment with a = 0.2 mm and D = 1.2 m, the fringe spacing is measured as i = 3.6 mm. Find the wavelength λ and the frequency f of the light."
      },
      {
       "vi": "**3.** Trong một thí nghiệm Young, biết a = 0,15 mm, D = 1,20 m, khoảng cách giữa 12 vân sáng liên tiếp là 52 mm. Tính bước sóng ánh sáng.",
       "en": "**3.** In a Young's experiment, a = 0.15 mm and D = 1.20 m; the distance across 12 neighbouring bright fringes is 52 mm. Find the wavelength of the light."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bước sóng ở câu 3 xấp xỉ",
       "en": "The wavelength in question 3 is about"
      },
      "chon": [
       {
        "vi": "0,54 μm.",
        "en": "0.54 μm."
       },
       {
        "vi": "0,59 μm.",
        "en": "0.59 μm."
       },
       {
        "vi": "0,65 μm.",
        "en": "0.65 μm."
       },
       {
        "vi": "5,9 μm.",
        "en": "5.9 μm."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "12 vân sáng liên tiếp có 11 khoảng vân: i = 52/11 ≈ 4,73 mm. λ = ia/D = 4,73·10⁻³ × 0,15·10⁻³ / 1,20 ≈ 5,9·10⁻⁷ m ≈ 0,59 μm. (Chia 12 sẽ ra 0,54 μm – sai.)",
       "en": "12 neighbouring bright fringes span 11 fringe spacings: i = 52/11 ≈ 4.73 mm. λ = ia/D = 4.73 × 10⁻³ × 0.15 × 10⁻³ ÷ 1.20 ≈ 5.9 × 10⁻⁷ m ≈ 0.59 μm. (Dividing by 12 gives 0.54 μm – wrong.)"
      }
     }
    },
    {
     "p": {
      "vi": "**Đáp số:** 1) λ = v/f = 20/40 = 0,5 cm → hai cực đại cạnh nhau cách λ/2 = **0,25 cm**. 2) λ = ia/D = 3,6·10⁻³ × 0,2·10⁻³ / 1,2 = 6·10⁻⁷ m = **0,6 μm**; f = c/λ = 3·10⁸ / 6·10⁻⁷ = **5·10¹⁴ Hz**. 3) **≈ 0,59 μm**.",
      "en": "**Answers:** 1) λ = v/f = 20/40 = 0.5 cm → neighbouring maxima are λ/2 = **0.25 cm** apart. 2) λ = ia/D = 3.6 × 10⁻³ × 0.2 × 10⁻³ ÷ 1.2 = 6 × 10⁻⁷ m = **0.6 μm**; f = c/λ = 3 × 10⁸ ÷ 6 × 10⁻⁷ = **5 × 10¹⁴ Hz**. 3) **≈ 0.59 μm**."
     }
    }
   ],
   "giang": [
    [
     "Question one: neighbouring maxima on S1S2 are half a wavelength apart.",
     "Câu một: hai cực đại cạnh nhau trên S1S2 cách nhau nửa bước sóng."
    ],
    [
     "Question two: light travels at three times ten to the eight metres per second, so f equals c over lambda.",
     "Câu hai: ánh sáng truyền với tốc độ ba nhân mười mũ tám mét trên giây, nên f bằng c chia lambda."
    ],
    [
     "Question three: be careful! Twelve bright fringes make only eleven fringe spacings.",
     "Câu ba: cẩn thận! Mười hai vân sáng chỉ có mười một khoảng vân."
    ]
   ],
   "hoiGV": [
    [
     "What colour is light of wavelength 0.6 micrometres?",
     "Ánh sáng bước sóng 0,6 micromet có màu gì?",
     "Orange (da cam), between yellow and red."
    ],
    [
     "Why is the answer to question one not 0.5 cm?",
     "Vì sao đáp số câu một không phải 0,5 cm?",
     "0.5 cm is λ; neighbouring maxima on S1S2 are λ/2 apart (0,5 cm là λ; hai cực đại cạnh nhau cách λ/2)."
    ]
   ],
   "lenh": [
    [
     "Work on your own for three minutes, then check with your partner.",
     "Tự làm ba phút rồi kiểm tra với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "neighbouring",
     "/ˈneɪbərɪŋ/",
     "liền kề, cạnh nhau"
    ],
    [
     "radiation",
     "/ˌreɪdiˈeɪʃn/",
     "bức xạ"
    ],
    [
     "speed of light",
     "/spiːd əv laɪt/",
     "tốc độ ánh sáng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV làm mẫu – HS tự làm — Theo 3 câu luyện tập SGK tr.51 (đã tính lại): 1) 0,25 cm; 2) 0,6 μm, 5·10¹⁴ Hz; 3) i = 52/11 = 4,727 mm, λ = 5,909·10⁻⁷ m ≈ 0,59 μm. Câu 3 là bẫy đếm vân: nhiều học sinh chia 12 → 0,54 μm (đưa vào phương án nhiễu). Có thể giao câu 3 cho nhóm khá, câu 1–2 cho cả lớp."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số & AI · Digital skills & AI",
    "en": "Digital skills & AI"
   },
   "tieu": {
    "vi": "Mô phỏng thông minh: dự đoán hệ vân từ dữ liệu đầu vào",
    "en": "Smart simulations: predicting a fringe pattern from input data"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Cấu trúc một hệ thống mô phỏng giao thoa (NLd):** ① Dữ liệu vào: bước sóng λ, khoảng cách hai nguồn a, khoảng cách tới màn D → ② Mô hình toán học: cộng (chồng chất) hai sóng tại từng điểm, tính hiệu đường đi d₂ − d₁ → ③ Kết quả đồ hoạ: hình hệ vân sáng – tối, khoảng vân.",
      "en": "**Structure of an interference simulation system (NLd):** ① Input data: wavelength λ, source separation a, screen distance D → ② Mathematical model: add (superpose) the two waves at every point, using the path difference d₂ − d₁ → ③ Graphical output: the image of bright and dark fringes and the fringe spacing."
     }
    },
    {
     "p": {
      "vi": "**Nhiệm vụ nhóm (làm được không cần mạng, NLc):** dự đoán khoảng vân rồi kiểm tra bằng i = λD/a. Ánh sáng xanh lục của đèn thuỷ ngân λ = 546 nm, a = 0,25 mm, D = 1,50 m. a) Tính i. b) Dự đoán i khi a tăng gấp đôi; khi D giảm còn 0,75 m; khi thay bằng laze đỏ 650 nm (giữ a, D ban đầu).",
      "en": "**Group task (no Internet needed, NLc):** predict the fringe spacing, then check with i = λD/a. Green mercury light λ = 546 nm, a = 0.25 mm, D = 1.50 m. a) Find i. b) Predict i when a is doubled; when D is reduced to 0.75 m; when a 650 nm red laser is used instead (original a and D)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khoảng vân ở câu a) xấp xỉ",
       "en": "The fringe spacing in a) is about"
      },
      "chon": [
       {
        "vi": "0,33 mm.",
        "en": "0.33 mm."
       },
       {
        "vi": "3,28 mm.",
        "en": "3.28 mm."
       },
       {
        "vi": "32,8 mm.",
        "en": "32.8 mm."
       },
       {
        "vi": "1,64 mm.",
        "en": "1.64 mm."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "i = 546·10⁻⁹ × 1,50 / 0,25·10⁻³ ≈ 3,28·10⁻³ m = 3,28 mm. b) a gấp đôi → i ≈ 1,64 mm; D = 0,75 m → i ≈ 1,64 mm; λ = 650 nm → i = 3,9 mm.",
       "en": "i = 546 × 10⁻⁹ × 1.50 ÷ (0.25 × 10⁻³) ≈ 3.28 × 10⁻³ m = 3.28 mm. b) a doubled → i ≈ 1.64 mm; D = 0.75 m → i ≈ 1.64 mm; λ = 650 nm → i = 3.9 mm."
      }
     }
    },
    {
     "p": {
      "vi": "**Chia sẻ (2.4.NC1a, 3.1.NC1a):** nhóm vẽ sơ đồ ba khối và bảng dự đoán bằng công cụ đồ hoạ/slide (hoặc giấy A0), đăng lên Padlet/Google Docs của lớp.",
      "en": "**Share (2.4.NC1a, 3.1.NC1a):** each group draws the three-block diagram and the prediction table with a graphics tool or slides (or on A0 paper) and posts it on the class Padlet or Google Docs."
     }
    }
   ],
   "giang": [
    [
     "A simulation needs input data, a mathematical model and a way to show the result.",
     "Một mô phỏng cần dữ liệu vào, một mô hình toán học và cách hiển thị kết quả."
    ],
    [
     "Predict first, then check with the formula. If the slit separation doubles, the fringe spacing halves.",
     "Dự đoán trước rồi kiểm tra bằng công thức. Nếu khoảng cách hai khe tăng gấp đôi, khoảng vân giảm một nửa."
    ],
    [
     "AI tools can predict patterns very fast, but they are only as good as their model and their data.",
     "Công cụ AI dự đoán hình mẫu rất nhanh, nhưng chỉ đúng khi mô hình và dữ liệu đúng."
    ]
   ],
   "hoiGV": [
    [
     "If someone types a wrong wavelength into the simulation, what happens?",
     "Nếu nhập sai bước sóng vào mô phỏng thì sao?",
     "The pattern will be wrong: wrong input, wrong output (hình sẽ sai: dữ liệu vào sai thì kết quả sai)."
    ],
    [
     "How can we check a computer prediction?",
     "Làm sao kiểm tra dự đoán của máy tính?",
     "Compare it with the formula and with a real experiment (so với công thức và thí nghiệm thật)."
    ]
   ],
   "lenh": [
    [
     "Predict first, then calculate.",
     "Dự đoán trước, tính sau."
    ],
    [
     "Post your group's table on the class Padlet.",
     "Đăng bảng của nhóm lên Padlet của lớp."
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ]
   ],
   "meo": "Hoạt động năng lực số & AI theo Phụ lục III Bài 12: mục tiêu AI (khả năng của AI mô phỏng, dự báo mẫu hình phức tạp từ dữ liệu đầu vào), NLc (dự đoán khoảng vân khi đổi λ, khoảng cách khe; quy trình xử lí dữ liệu vào → hình hệ vân), NLd (cấu trúc: dữ liệu nguồn sóng – mô hình chồng chất – đồ hoạ); 3.1.NC1a (vẽ sơ đồ bằng công cụ đồ hoạ), 2.4.NC1a (chia sẻ trên Padlet/Google Docs). Số liệu theo Worksheet 12 câu 5 (đã tính lại: 3,276 mm ≈ 3,28 mm; 1,64 mm; λ = 650 nm → i = 650·10⁻⁹ × 1,5/0,25·10⁻³ = 3,9 mm). Có mạng: kiểm tra dự đoán bằng màn hình “Khe” của PhET Giao thoa sóng (chọn ánh sáng)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về khoảng vân",
    "en": "Period 2 · Activity 3.2. Practice: fringe spacing"
   },
   "tieu": {
    "vi": "Trò chơi: Đúng hay sai?",
    "en": "Game: True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi câu 15 giây. Giơ thẻ ✔ ĐÚNG hoặc ✘ SAI.",
      "en": "15 seconds for each statement. Show ✔ TRUE or ✘ FALSE."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Tại điểm hai sóng kết hợp tới ngược pha, phần tử môi trường dao động với biên độ cực đại.",
        "en": "Where two coherent waves arrive out of phase, the particles oscillate with maximum amplitude.",
        "dung": false,
        "giai": {
         "vi": "Sai. Ngược pha → triệt tiêu → biên độ cực tiểu (đứng yên nếu hai sóng cùng biên độ).",
         "en": "False. Out of phase → they cancel → minimum amplitude (no oscillation if the amplitudes are equal)."
        }
       },
       {
        "vi": "Hiện tượng giao thoa là hiện tượng đặc trưng của sóng.",
        "en": "Interference is a characteristic property of waves.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Quá trình nào gây ra giao thoa thì là quá trình sóng.",
         "en": "True. Any process that shows interference is a wave process."
        }
       },
       {
        "vi": "Trên đoạn nối hai nguồn, hai cực đại liền kề cách nhau một bước sóng.",
        "en": "On the line joining the sources, neighbouring maxima are one wavelength apart.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chúng cách nhau λ/2.",
         "en": "False. They are λ/2 apart."
        }
       },
       {
        "vi": "Thí nghiệm Young chứng tỏ ánh sáng có tính chất sóng.",
        "en": "Young's experiment shows that light behaves as a wave.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Có vân tối – nơi ánh sáng cộng ánh sáng thành bóng tối.",
         "en": "True. There are dark fringes, where light plus light gives darkness."
        }
       },
       {
        "vi": "Tăng khoảng cách giữa hai khe thì khoảng vân tăng.",
        "en": "If the slit separation increases, the fringe spacing increases.",
        "dung": false,
        "giai": {
         "vi": "Sai. i = λD/a tỉ lệ nghịch với a: a tăng thì i giảm.",
         "en": "False. i = λD/a is inversely proportional to a: a larger a gives a smaller i."
        }
       },
       {
        "vi": "Với ánh sáng trắng, vân sáng trung tâm có màu trắng.",
        "en": "With white light, the central bright fringe is white.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Tại O, vân sáng của mọi màu trùng nhau.",
         "en": "True. At O the bright fringes of all colours overlap."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen carefully. True or false? You have fifteen seconds.",
     "Nghe kĩ. Đúng hay sai? Các em có mười lăm giây."
    ]
   ],
   "hoiGV": [
    [
     "Why is the fifth statement false?",
     "Vì sao câu thứ năm sai?",
     "Because i is inversely proportional to a (vì i tỉ lệ nghịch với a)."
    ]
   ],
   "lenh": [
    [
     "Show your cards now.",
     "Giơ thẻ lên."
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
     "inversely proportional",
     "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ]
   ],
   "meo": "Trò chơi luyện tập theo kết cấu bài, tổng hợp mục I–II và “Em đã học”. Nếu thiếu giờ chỉ chơi 4 câu đầu."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: đo bước sóng ánh sáng của bút laze",
    "en": "Application: measuring the wavelength of a laser pointer"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một nhóm học sinh chiếu bút laze qua tấm phim có hai khe cách nhau a = 0,20 mm lên bức tường cách khe D = 2,00 m. Đo được khoảng cách giữa 6 vân sáng liên tiếp là 32,5 mm. Tính bước sóng ánh sáng của bút laze.",
      "en": "A group of students shines a laser pointer through a slide with two slits a = 0.20 mm apart onto a wall D = 2.00 m away. The distance across 6 neighbouring bright fringes is 32.5 mm. Find the wavelength of the laser light."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bước sóng ánh sáng của bút laze bằng",
       "en": "The wavelength of the laser light is"
      },
      "chon": [
       {
        "vi": "542 nm.",
        "en": "542 nm."
       },
       {
        "vi": "650 nm.",
        "en": "650 nm."
       },
       {
        "vi": "6,5 μm.",
        "en": "6.5 μm."
       },
       {
        "vi": "325 nm.",
        "en": "325 nm."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "6 vân sáng → 5 khoảng vân: i = 32,5/5 = 6,5 mm. λ = ia/D = 6,5·10⁻³ × 0,20·10⁻³ / 2,00 = 6,5·10⁻⁷ m = 650 nm (ánh sáng đỏ).",
       "en": "6 bright fringes → 5 fringe spacings: i = 32.5 ÷ 5 = 6.5 mm. λ = ia/D = 6.5 × 10⁻³ × 0.20 × 10⁻³ ÷ 2.00 = 6.5 × 10⁻⁷ m = 650 nm (red light)."
      }
     }
    },
    {
     "ds": [
      {
       "vi": "**Giao thoa quanh ta:** tai nghe chống ồn phát sóng âm ngược pha với tiếng ồn để triệt tiêu nó; màu sắc trên bong bóng xà phòng, vết dầu loang trên mặt đường ướt cũng do giao thoa ánh sáng.",
       "en": "**Interference around us:** noise-cancelling headphones send out sound out of phase with the noise to cancel it; the colours of soap bubbles and oil films on a wet road also come from the interference of light."
      }
     ]
    }
   ],
   "giang": [
    [
     "With a ruler, a laser and two slits, we can measure a wavelength smaller than one micrometre.",
     "Với thước, bút laze và hai khe, ta đo được bước sóng nhỏ hơn một micromet."
    ],
    [
     "Count the fringe spacings first: six fringes, five spacings.",
     "Đếm số khoảng vân trước: sáu vân, năm khoảng vân."
    ],
    [
     "Headphones use destructive interference to cancel noise.",
     "Tai nghe dùng giao thoa triệt tiêu để khử tiếng ồn."
    ]
   ],
   "hoiGV": [
    [
     "How could you make the measurement more accurate?",
     "Làm sao để phép đo chính xác hơn?",
     "Measure across many fringes and a long distance D (đo qua nhiều vân và đặt màn xa)."
    ],
    [
     "How do noise-cancelling headphones work?",
     "Tai nghe chống ồn hoạt động thế nào?",
     "They make a sound wave out of phase with the noise, so the two cancel (tạo sóng âm ngược pha với tiếng ồn để triệt tiêu)."
    ]
   ],
   "lenh": [
    [
     "Count the fringe spacings first.",
     "Đếm số khoảng vân trước."
    ],
    [
     "Never shine the laser into anyone's eyes.",
     "Không bao giờ chiếu laze vào mắt người khác."
    ]
   ],
   "tu": [
    [
     "laser pointer",
     "/ˈleɪzə ˈpɔɪntə(r)/",
     "bút laze"
    ],
    [
     "noise-cancelling",
     "/ˈnɔɪz ˌkænsəlɪŋ/",
     "chống ồn (khử ồn)"
    ],
    [
     "soap bubble",
     "/səʊp ˈbʌbl/",
     "bong bóng xà phòng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trao đổi sản phẩm, nhận xét theo bảng kiểm — Bài vận dụng tự soạn theo mục “Em có thể” SGK tr.51 (đã tính lại: i = 6,5 mm; λ = 650 nm – đúng loại bút laze đỏ thông dụng 630–680 nm). Có bút laze và phim hai khe thì cho nhóm đo thật và so sánh với số in trên bút. Màu bong bóng xà phòng (giao thoa màng mỏng) chỉ giới thiệu, không giải thích chi tiết."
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
        "interference",
        "giao thoa sóng"
       ],
       [
        "coherent sources",
        "nguồn kết hợp"
       ],
       [
        "constructive interference",
        "giao thoa tăng cường"
       ],
       [
        "destructive interference",
        "giao thoa triệt tiêu"
       ],
       [
        "interference pattern",
        "hệ vân giao thoa"
       ],
       [
        "fringe",
        "vân"
       ],
       [
        "central bright fringe",
        "vân sáng trung tâm"
       ],
       [
        "fringe spacing",
        "khoảng vân"
       ],
       [
        "path difference",
        "hiệu đường đi"
       ],
       [
        "in phase",
        "đồng pha"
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
     "What is the opposite of constructive interference?",
     "Ngược với giao thoa tăng cường là gì?",
     "Destructive interference (giao thoa triệt tiêu)."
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
   "meo": "Kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: 7 cặp đầu lấy đúng bảng từ vựng slide 4 (Lesson 12), thêm fringe spacing, path difference, in phase. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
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
       "vi": "Hai **nguồn kết hợp**: cùng tần số (cùng phương dao động) và có độ lệch pha không đổi theo thời gian; chúng phát ra hai sóng kết hợp.",
       "en": "Two **coherent sources** have the same frequency (and direction of oscillation) and a constant phase difference; they produce coherent waves."
      },
      {
       "vi": "**Giao thoa:** hai sóng kết hợp gặp nhau, có những điểm hai sóng luôn đồng pha → biên độ cực đại; những điểm luôn ngược pha → biên độ cực tiểu. Hai nguồn cùng pha: cực đại d₂ − d₁ = kλ, cực tiểu d₂ − d₁ = (k + ½)λ.",
       "en": "**Interference:** when two coherent waves meet, points where they are always in phase have maximum amplitude, points where they are always out of phase have minimum amplitude. In-phase sources: maxima d₂ − d₁ = kλ, minima d₂ − d₁ = (k + ½)λ."
      },
      {
       "vi": "**Thí nghiệm Young** chứng tỏ ánh sáng có tính chất sóng. Khoảng vân i = λD/a; bước sóng **λ = ia/D**; vân sáng x = ki, vân tối x = (k + ½)i.",
       "en": "**Young's experiment** shows that light behaves as a wave. Fringe spacing i = λD/a; wavelength **λ = ia/D**; bright fringes at x = ki, dark fringes at x = (k + ½)i."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: hai loa là hai nguồn kết hợp; L là điểm cực đại, B là điểm cực tiểu của giao thoa sóng âm.",
      "en": "Back to the warm-up: the two speakers are coherent sources; L is a maximum and B is a minimum of the sound interference pattern."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up: in phase means a maximum, out of phase means a minimum.",
     "Cùng tổng kết: đồng pha là cực đại, ngược pha là cực tiểu."
    ]
   ],
   "hoiGV": [
    [
     "What does Young's experiment tell us about light?",
     "Thí nghiệm Young cho ta biết gì về ánh sáng?",
     "Light behaves as a wave (ánh sáng có tính chất sóng)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo “Em đã học” SGK tr.51, Summary của tài liệu tập huấn Lesson 12 và tóm tắt của trang bài học; gọi lại câu hỏi khởi động SGK tr.48."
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
       "vi": "Học lí thuyết Bài 12; làm bài tập Sách bài tập Vật lí 11 và đề luyện tập Bài 12 trên trang.",
       "en": "Learn the theory of Lesson 12; do the Physics 11 workbook exercises and the Lesson 12 practice test on the website."
      },
      {
       "vi": "**Tạo nội dung số (3.1.NC1a):** dùng phần mềm vẽ (hoặc slide) vẽ sơ đồ giao thoa hai nguồn S₁S₂ = 3λ, đánh dấu các vân cực đại, cực tiểu; ghi chú bằng tiếng Anh.",
       "en": "**Create digital content (3.1.NC1a):** use a drawing tool (or slides) to draw the interference pattern of two sources with S₁S₂ = 3λ, marking the maxima and minima; label it in English."
      },
      {
       "vi": "**Cộng tác (2.4.NC1a):** nhóm hoàn thiện báo cáo “Điều kiện để quan sát được hệ vân giao thoa” trên Google Docs/Padlet chung của lớp.",
       "en": "**Collaborate (2.4.NC1a):** each group finishes the report “Conditions for seeing an interference pattern” in the class Google Docs or Padlet."
      },
      {
       "vi": "**AI (NLc, NLd):** dùng mô phỏng (PhET Giao thoa sóng, màn hình Khe) đổi bước sóng và khoảng cách khe, so với dự đoán bằng công thức; viết 3 câu: dữ liệu vào – mô hình – kết quả.",
       "en": "**AI (NLc, NLd):** use a simulation (PhET Wave Interference, Slits screen) to change the wavelength and slit separation and compare with your predictions from the formula; write 3 sentences: input data – model – output."
      },
      {
       "vi": "Chuẩn bị Bài 13. Sóng dừng.",
       "en": "Prepare Lesson 13. Stationary waves."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, draw an interference pattern with a digital tool and label it in English.",
     "Bài về nhà: vẽ hình giao thoa bằng công cụ số và ghi chú bằng tiếng Anh."
    ],
    [
     "Next time we study stationary waves.",
     "Buổi sau ta học sóng dừng."
    ]
   ],
   "hoiGV": [
    [
     "With S1S2 = 3λ, how many maxima lie between the sources?",
     "Với S1S2 = 3λ, có bao nhiêu cực đại giữa hai nguồn?",
     "Five: k = 0, ±1, ±2 (năm cực đại)."
    ]
   ],
   "lenh": [
    [
     "Post your work before the next lesson.",
     "Đăng bài trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "stationary wave",
     "/ˈsteɪʃənri weɪv/",
     "sóng dừng"
    ],
    [
     "label",
     "/ˈleɪbl/",
     "ghi chú, dán nhãn"
    ]
   ],
   "meo": "PPT không có nhiệm vụ về nhà → bài giảng bổ sung theo Phụ lục III (3.1.NC1a, 2.4.NC1a, NLc, NLd). Đáp án câu hỏi: S₁S₂ = 3λ → |d₂ − d₁| < 3λ → k = 0, ±1, ±2: 5 cực đại (không tính hai nguồn)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 13. Sóng dừng.",
      "en": "See you in Lesson 13. Stationary waves."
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
