/* Bài giảng song ngữ – Vật lí 11 – Chương I. Dao động – Bài 2. Mô tả dao động điều hoà
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 2. Mô tả dao động điều hòa.pptx" (Drive 11SqTsSBbaEFY_jeimuWq2xbwbHoBEL17, 5 MB, đọc được chữ):
     kiểm tra bài cũ trò chơi “Mảnh ghép” 9 câu + hình bí mật (động cơ đốt trong / động cơ điện); làm việc nhóm ghép mảnh vào bảng các đại lượng
     đặc trưng (li độ, biên độ, tần số góc, chu kì, tần số, pha ban đầu, pha tại t); Phiếu học tập 1 (vị trí 1–5 trên đồ thị, phần chu kì);
     4 bước xác định pha ban đầu; Phiếu học tập 2 (pha ban đầu từ đồ thị); Phiếu học tập 3 (chứng minh độ lệch pha không đổi; sớm/trễ/cùng/ngược pha;
     hai dao động cùng pha khác biên độ; Hình 2.5 hai con lắc); Phiếu học tập 4 (luyện tập); ô chữ BIÊN ĐỘ – LI ĐỘ – TẦN SỐ – CHU KÌ – PHA;
     vận dụng điện tâm đồ (mỗi ô ngang 0,12 s).
   - Phụ lục III Vật lí 11: Bài 2 – 2 tiết, Tuần 2, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác.
     Năng lực số: 1.2.NC1b (đánh giá dữ liệu số từ đồ thị li độ – thời gian), 2.4.NC1a (Google Docs/Padlet cùng phân tích độ lệch pha),
     5.4.NC1a (tự đánh giá năng lực số cần cải thiện, vd. kĩ năng đọc đồ thị số hoá). Mục tiêu AI: đánh giá tính chính xác của các thuật toán xử lí
     đồ thị AI khi phân tích trạng thái dao động và độ lệch pha. Khung 3439: NLc (AI dùng dữ liệu “huấn luyện” mô hình dự báo li độ; đánh giá độ tin cậy
     của mô phỏng số so với thực tế), NLb (trung thực, liêm chính khi dùng kết quả phân tích độ lệch pha từ AI trong báo cáo).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11, Lesson 2 – Describing simple harmonic motion: bảng từ vựng 6 từ
     (period, frequency, angular frequency, phase difference, in phase, antiphase), Summary, Worksheet 2 (ví dụ mẫu + 4 câu).
   - SGK Vật lí 11, Bài 2 (bản chữ OCR): câu hỏi mở đầu; I. các đại lượng đặc trưng (Hình 2.1); tần số góc (2.2); II. pha ban đầu (Hình 2.2, 2.3),
     độ lệch pha (Hình 2.4, 2.5); III. Ví dụ 1 (Hình 2.6), Ví dụ 2 (Hình 2.7); Luyện tập 1, 2; câu hỏi 1, 2; Em đã học.
   - Trang tóm tắt bai/vl11-b02-mo-ta-dao-dong.json (tên tiếng Anh, thuật ngữ); hình dùng lại ../bai/hinh/vl11-b02-do-thi-li-do.svg;
     hình mới tự vẽ trong vl11-bai02/ (hinh-2-1, vi-tri-1-5, hai-dao-dong, xac-dinh-pha, cung-nguoc-pha, hai-con-lac, vi-du-1, vi-du-2, dien-tam-do).
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - PPT “Mảnh ghép” không có đáp án (đáp án nằm trong hình) → tính lại: 1B, 2B, 3A, 5C (2πt), 6B (20 rad), 7A (0,5π), 8D (π), 9D (6 cm).
     Câu 4 mất đề (chỉ còn 10 cm; 6 m; 6 cm) → bỏ.
   - PPT Phiếu 4 Câu 1: x₁ = 10cos(100πt − π), x₂ = 10cos(100πt + π): PPT chọn D. 2π – đúng về số học, nhưng cần nói rõ Δφ = 2π nghĩa là hai dao động
     CÙNG PHA (pha ban đầu −π và π cùng một trạng thái; SGK quy ước φ trong khoảng −π đến π). Bài giảng giữ đáp án 2π và thêm ý này.
   - Công thức, đồ thị trong PPT và SGK mất khi đọc → vẽ lại: Hình 2.1 dựng theo các vạch đọc được (x tới ±0,2 m; t 0,1…0,8 s) với x = 0,2cos(5πt) m
     → A = 0,2 m, T = 0,4 s, f = 2,5 Hz, ω = 5π rad/s; x = 0 tại t = 0,1; 0,3; 0,5; 0,7 s; x = 0,1 m tại t = 1/15 s ≈ 0,067 s; 1/3 s ≈ 0,333 s;
     7/15 s ≈ 0,467 s; 11/15 s ≈ 0,733 s. THẦY ĐỐI CHIẾU Hình 2.1 SGK in (nếu đồ thị SGK không bắt đầu ở biên dương thì các thời điểm khác đi).
   - Hình 2.3 SGK (con lắc, x tính bằng cm) không đọc được số → bài giảng vẽ đồ thị riêng x = 4cos(πt + π/2) cm để luyện cách xác định pha ban đầu.
   - Hình 2.5 SGK: bài giảng vẽ con lắc 1 ở biên, con lắc 2 ở VTCB đi về phía biên đó → con lắc 1 sớm pha π/2 (T/4). Thầy xem lại hướng mũi tên trong SGK.
   - Luyện tập 2 SGK: pha ban đầu của con lắc thứ nhất bị mất chữ (“x = 20cos(20πt + …)”) → lời giải viết tổng quát x₂ = 20cos(20πt + φ₁ ± π/2) cm.
   - Ví dụ 2 SGK (Hình 2.7, t tính bằng ms): không đọc được số trên trục t → hình chỉ thể hiện quan hệ pha (A sớm pha π/2 so với B).
   - Vận dụng điện tâm đồ: hình trong PPT bị mất → hình vẽ lại với hai đỉnh R cách nhau 7 ô → T = 7 · 0,12 = 0,84 s, f ≈ 1,19 Hz ≈ 71 nhịp/phút
     (số ô là số tự chọn; thay theo hình của thầy nếu khác).
   - Tài liệu tập huấn: câu ví dụ của angular frequency và antiphase mất số (“… of .”, “… of radians”) → điền 4π rad/s và π radians.
     Worksheet 2 câu 3 mất phương trình hạt thứ nhất → chọn x₁ = 4cos(2πt) cm; câu 4 (Figure 2.1) mất hình → bỏ; ví dụ mẫu mất công thức → soạn ví dụ mẫu mới.
   - Yêu cầu cần đạt ghi theo Chương trình GDPT 2018 môn Vật lí (Phụ lục I chưa mở lại để đối chiếu từng chữ).
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,5), tiếng Anh dùng dấu chấm (0.5).
   Soạn 14/12/2026 theo PowerPoint của thầy, Phụ lục III, tài liệu tập huấn Tập 2 – Lớp 11, SGK; tính lại mọi đáp số
   (0,5 s; 2 Hz; 4π rad/s; 2,5π rad; 0,2 s; 10π rad/s; 20 rad; 7π/3 rad; 2,5 cm; 0,25 s; 8π rad/s; 0,84 s; 71 nhịp/phút). Thí nghiệm: Walter Fendt
   “Spring pendulum” và PhET “Con lắc” (Pendulum Lab, tiếng Việt), kiểm tra 14/12/2026 bằng trình duyệt. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (24'), HĐ3.1. (15'), HĐ2.2. (20'), HĐ3.2. (12'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai02",
 "tomTat": "../#/bai/bai-2-mo-ta-dao-dong-dieu-hoa",
 "tieuDe": {
  "vi": "Bài 2. Mô tả dao động điều hoà",
  "en": "Lesson 2. Describing simple harmonic motion"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 2 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; bảng phấn; mạng Internet nếu dùng mô phỏng Walter Fendt và PhET.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; the board; Internet for the Walter Fendt and PhET simulations."
    },
    {
     "vi": "Bộ “mảnh ghép” in sẵn (kí hiệu, định nghĩa, đơn vị, công thức) và bảng trống các đại lượng đặc trưng cho mỗi nhóm.",
     "en": "Printed “puzzle pieces” (symbols, definitions, units, formulas) and an empty table of characteristic quantities for each group."
    },
    {
     "vi": "Phiếu học tập 1–4 (đồ thị vị trí 1–5, pha ban đầu, độ lệch pha, luyện tập); một con lắc đơn hoặc con lắc lò xo để minh hoạ.",
     "en": "Worksheets 1–4 (positions 1–5 on a graph, initial phase, phase difference, practice); a simple pendulum or a spring–mass system for a demonstration."
    },
    {
     "vi": "Bảng dữ liệu cảm biến và hai “mô hình AI” in sẵn (slide 21); Padlet hoặc Google Docs dùng chung của lớp.",
     "en": "A printed sensor data table and two “AI models” (slide 21); a shared class Padlet or Google Doc."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay (để chế độ radian), thước kẻ.",
     "en": "Physics 11 textbook, notebook, calculator (in radian mode), ruler."
    },
    {
     "vi": "Ôn Bài 1 (dao động điều hoà, phương trình x = A cos(ωt + φ)); đọc trước SGK Bài 2.",
     "en": "Review Lesson 1 (simple harmonic motion, x = A cos(ωt + φ)); read Lesson 2 in the textbook."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính (nếu có) để mở mô phỏng và đăng kết quả lên Padlet/Google Docs.",
     "en": "One phone or computer per group (if possible) to open the simulations and post results on Padlet or Google Docs."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, đọc công thức và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm trình bày bảng các đại lượng đặc trưng và lời giải Ví dụ 1 bằng tiếng Anh (2 phút), làm cả Worksheet 2. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, reading formulas aloud and a few English questions. Stronger classes: Level 3 – groups present the table of characteristic quantities and the solution of Example 1 in English (2 minutes) and do the whole of Worksheet 2. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Sáu từ khoá đầu (period, frequency, angular frequency, phase difference, in phase, antiphase), nghĩa và câu ví dụ theo bảng từ vựng Lesson 2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); hai câu bị mất số đã điền (4π rad/s, π radians). Bốn từ cuối (amplitude, displacement, initial phase, phase) tổ bổ sung theo SGK, ghi rõ là bổ sung.",
   "tuVung": [
    {
     "tu": "period",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The pendulum has a period of 2.0 s, so it completes one oscillation every 2 seconds."
    },
    {
     "tu": "frequency",
     "am": "/ˈfriːkwənsi/",
     "nghia": "tần số",
     "cau": "A tuning fork with a frequency of 256 Hz produces 256 oscillations every second."
    },
    {
     "tu": "angular frequency",
     "am": "/ˈæŋɡjələ ˈfriːkwənsi/",
     "nghia": "tần số góc",
     "cau": "The oscillator has an angular frequency of 4π rad/s."
    },
    {
     "tu": "phase difference",
     "am": "/feɪz ˈdɪfrəns/",
     "nghia": "độ lệch pha",
     "cau": "Phase difference describes how far one oscillation is ahead of or behind another."
    },
    {
     "tu": "in phase",
     "am": "/ɪn feɪz/",
     "nghia": "cùng pha",
     "cau": "Two objects oscillating in phase reach their maximum displacement at the same time."
    },
    {
     "tu": "antiphase",
     "am": "/ˈæntifeɪz/",
     "nghia": "ngược pha",
     "cau": "Two objects oscillating in antiphase move in opposite directions and have a phase difference of π radians."
    },
    {
     "tu": "amplitude (bổ sung)",
     "am": "/ˈæmplɪtjuːd/",
     "nghia": "biên độ",
     "cau": "The amplitude is the maximum displacement of the object from the equilibrium position."
    },
    {
     "tu": "displacement (bổ sung)",
     "am": "/dɪsˈpleɪsmənt/",
     "nghia": "li độ",
     "cau": "The displacement x tells us where the object is, measured from the equilibrium position."
    },
    {
     "tu": "initial phase (bổ sung)",
     "am": "/ɪˈnɪʃl feɪz/",
     "nghia": "pha ban đầu",
     "cau": "The initial phase tells us where the object is and which way it moves at t = 0."
    },
    {
     "tu": "phase (bổ sung)",
     "am": "/feɪz/",
     "nghia": "pha (dao động)",
     "cau": "The phase ωt + φ describes the state of the oscillation at time t."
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
       "The period is the time taken for one complete oscillation.",
       "Frequency is the number of complete oscillations per second."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc đồ thị li độ – thời gian",
       "en": "Reading a displacement–time graph"
      },
      "mau": [
       "From the graph, the amplitude is 20 centimetres and the period is 2 seconds.",
       "At t = 0, the object is at the positive extreme position."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc công thức, tính toán có đơn vị",
       "en": "Reading formulas and calculating with units"
      },
      "mau": [
       "Omega equals two pi f, so omega is four pi radians per second.",
       "The phase at t = 2.5 s is 2.5 pi radians."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh hai dao động",
       "en": "Comparing two oscillations"
      },
      "mau": [
       "Oscillation A leads oscillation B by a quarter of a period.",
       "The two oscillations are in antiphase: when one is at +A, the other is at −A."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi ghép mảnh vào bảng đại lượng, đọc đồ thị (vị trí 1–5, Hình 2.1, Ví dụ 1), đọc công thức ω = 2πf, so sánh pha hai con lắc, đánh giá “mô hình AI” và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they match the puzzle pieces, read graphs (positions 1–5, Figure 2.1, Example 1), read ω = 2πf aloud, compare the phases of two pendulums, judge the “AI models” and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Li độ, biên độ, chu kì, tần số, tần số góc (ω = 2πf = 2π/T); pha, pha ban đầu; độ lệch pha của hai dao động cùng chu kì; cùng pha, ngược pha, sớm pha, trễ pha.",
     "en": "Displacement, amplitude, period, frequency, angular frequency (ω = 2πf = 2π/T); phase and initial phase; the phase difference of two oscillations with the same period; in phase, antiphase, leading, lagging."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa đại lượng, đọc đồ thị, đọc công thức và so sánh hai dao động khi làm nhóm, báo cáo và chơi trò chơi.",
     "en": "Use the key words and the sentence frames in b) to define quantities, read graphs, read formulas aloud and compare two oscillations in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ đồ thị và phương trình rút ra các đại lượng đặc trưng; suy luận ω từ tính tuần hoàn của hàm cos; chứng minh độ lệch pha không đổi; đánh giá độ tin cậy của mô hình dự báo li độ.",
     "en": "Get the characteristic quantities from graphs and equations; derive ω from the periodicity of the cosine function; prove that the phase difference is constant; judge how reliable a model that predicts displacement is."
    },
    "culture": {
     "vi": "Con lắc đồng hồ, động cơ đốt trong; nhịp tim trên điện tâm đồ; trung thực khi dùng kết quả AI trong báo cáo.",
     "en": "Pendulum clocks and engines; the heartbeat on an electrocardiogram (ECG); honesty when using AI results in reports."
    }
   },
   "phieu": {
    "tomTat": [
     "Period T is the time taken for one complete oscillation. Frequency f is the number of complete oscillations per unit time; its unit is the hertz (Hz) or 1/s.",
     "The angular frequency (in rad/s) is given by ω = 2πf = 2π/T.",
     "The phase ωt + φ gives the state of the oscillation at time t; the initial phase φ gives the state at t = 0.",
     "The phase difference between two simple harmonic motions of the same frequency is constant: Δφ = φ₁ − φ₂."
    ],
    "viDu": {
     "de": "The displacement (in cm) of an oscillating particle is x = 5cos(4πt + π/3), where t is the time in seconds. Determine: (a) the amplitude, angular frequency, frequency and period; (b) the initial phase and the phase at t = 0.5 s; (c) the displacement of the particle at t = 0.5 s.",
     "buoc": [
      "Step 1 – Compare with x = A cos(ωt + φ): A = 5 cm, ω = 4π rad/s, φ = π/3 rad.",
      "Step 2 – Use the formulas: f = ω/(2π) = 4π/(2π) = 2 Hz; T = 1/f = 0.5 s. The phase at t = 0.5 s is 4π × 0.5 + π/3 = 2π + π/3 = 7π/3 rad.",
      "Step 3 – Substitute t = 0.5 s: x = 5cos(7π/3) = 5cos(π/3) = 2.5 cm (after one full period the particle is back in the same state as at t = 0)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which quantity describes the time lag between two simple harmonic motions with the same period?",
      "chon": [
       "Displacement.",
       "Phase.",
       "Initial phase.",
       "Phase difference."
      ],
      "dung": 3,
      "dap": "D. The phase difference Δφ = 2πΔt/T is constant and tells us how far one oscillation is ahead of the other."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "period",
        "chu kì"
       ],
       [
        "angular frequency",
        "tần số góc"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ],
       [
        "antiphase",
        "ngược pha"
       ]
      ],
      "dap": "1 – chu kì; 2 – tần số góc; 3 – độ lệch pha; 4 – ngược pha."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The period is the time taken for one ______ oscillation. Frequency is the number of complete oscillations per ______.",
      "dap": "complete; second (unit time)."
     },
     {
      "loai": "dungSai",
      "de": "A mass on a spring oscillates up and down. The highest point is 0.10 m above the lowest point. The mass completes 200 oscillations in 20 s.",
      "y": [
       {
        "en": "The amplitude of the oscillation is 10 cm.",
        "dung": false
       },
       {
        "en": "The period of the oscillation is 100 ms.",
        "dung": true
       },
       {
        "en": "The frequency of the oscillation is 0.1 Hz.",
        "dung": false
       },
       {
        "en": "A graph showing 2.5 complete oscillations covers 0.25 s.",
        "dung": true
       }
      ],
      "dap": "a False: A = 0.10/2 = 0.05 m = 5 cm. b True: T = 20/200 = 0.1 s = 100 ms. c False: f = 1/T = 10 Hz. d True: 2.5 × 0.1 s = 0.25 s."
     },
     {
      "loai": "tinh",
      "de": "A particle undergoes simple harmonic motion with an amplitude of 12 cm and a frequency of 4.0 Hz. At t = 0 it is at its maximum negative displacement. Determine the period, the angular frequency, the initial phase and the equation of the oscillation.",
      "dap": "T = 1/f = 0.25 s; ω = 2πf = 8π rad/s ≈ 25.1 rad/s; at t = 0, x = −A so cos φ = −1 and φ = π rad; x = 12cos(8πt + π) (cm)."
     },
     {
      "loai": "tinh",
      "de": "The first particle oscillates according to x₁ = 4cos(2πt) (cm). A second particle has the same amplitude and frequency but leads the first by one-sixth of a period. Write the equation of motion of the second particle.",
      "dap": "Δφ = 2π × (1/6) = π/3 rad; the second particle leads, so φ₂ = 0 + π/3: x₂ = 4cos(2πt + π/3) (cm)."
     },
     {
      "loai": "giaiThich",
      "de": "Why do scientists and engineers use the phase difference rather than the phase itself?",
      "dap": "The phase ωt + φ changes with time, but for two oscillations with the same period the phase difference (ωt + φ₁) − (ωt + φ₂) = φ₁ − φ₂ does not depend on the moment of observation, so it is a fixed, useful number."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 2, Lesson 2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): câu 1 (lò xo, 200 dao động trong 20 s) viết thành câu đúng/sai; câu 2 giữ nguyên số (T = 0,25 s, ω = 8π rad/s, φ = π); câu 3 bản chữ mất phương trình hạt thứ nhất nên chọn x₁ = 4cos(2πt) cm; câu 4 (Figure 2.1) mất hình nên bỏ; ví dụ mẫu mất công thức nên soạn lại. Thêm câu chọn (SGK câu hỏi 1), nối cột, điền khuyết, câu giải thích."
   },
   "docCongThuc": [
    [
     "x = A cos(ωt + φ)",
     "x equals A cos of omega t plus phi",
     "The equation of simple harmonic motion."
    ],
    [
     "f = 1/T",
     "f equals one over T",
     "Frequency is the reciprocal of the period."
    ],
    [
     "ω = 2πf = 2π/T",
     "omega equals two pi f, which equals two pi over T",
     "Angular frequency in radians per second."
    ],
    [
     "Δφ = φ₁ − φ₂",
     "delta phi equals phi one minus phi two",
     "The phase difference of two oscillations with the same period."
    ],
    [
     "Δφ = 2πΔt/T",
     "delta phi equals two pi delta t over T",
     "A time lag of a quarter of a period gives a phase difference of pi over two."
    ],
    [
     "1 Hz = 1 s⁻¹",
     "one hertz equals one per second",
     "One complete oscillation every second."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng định nghĩa, kí hiệu, đơn vị của biên độ, chu kì, tần số, tần số góc, pha ban đầu, độ lệch pha.",
      "en": "Gives correct definitions, symbols and units of amplitude, period, frequency, angular frequency, initial phase and phase difference."
     },
     {
      "vi": "Đọc được A, T, f, ω, φ từ đồ thị li độ – thời gian hoặc phương trình; viết được phương trình dao động.",
      "en": "Reads A, T, f, ω and φ from a displacement–time graph or an equation; writes the equation of an oscillation."
     },
     {
      "vi": "Xác định được độ lệch pha, nhận biết hai dao động cùng pha, ngược pha, sớm pha, trễ pha.",
      "en": "Finds the phase difference and recognises oscillations that are in phase, in antiphase, leading or lagging."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: period, frequency, angular frequency, phase difference, in phase, antiphase.",
      "en": "Uses the key words correctly: period, frequency, angular frequency, phase difference, in phase, antiphase."
     },
     {
      "vi": "Đọc đúng công thức “omega equals two pi f” và nêu kết quả có đơn vị (“two hertz”, “four pi radians per second”).",
      "en": "Reads “omega equals two pi f” correctly and gives results with units (“two hertz”, “four pi radians per second”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Một vật thực hiện 10 dao động trong 5 s. Tính T, f, ω. (Đáp số: 0,5 s; 2 Hz; 4π rad/s)",
      "en": "An object makes 10 oscillations in 5 s. Find T, f and ω. (Answer: 0.5 s; 2 Hz; 4π rad/s)"
     },
     {
      "vi": "Hai dao động x₁ = 3cos(πt) cm và x₂ = 3cos(πt + π) cm cùng pha hay ngược pha? (Ngược pha)",
      "en": "Are x₁ = 3cos(πt) cm and x₂ = 3cos(πt + π) cm in phase or in antiphase? (In antiphase)"
     },
     {
      "vi": "Viết nghĩa của period, angular frequency, phase difference.",
      "en": "Give the meaning of period, angular frequency and phase difference."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Hai dao động khác nhau ở điểm nào? (6 phút)",
     "en": "Activity 1. Warm-up: how are the two oscillations different? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Quan sát, đặt vấn đề",
     "en": "Observation, posing a problem"
    },
    "mucTieu": {
     "vi": "Ôn khái niệm dao động, dao động tuần hoàn, dao động điều hoà, pha; nắm mục tiêu, năng lực số, AI và từ vựng; nảy sinh nhu cầu tìm các đại lượng mô tả dao động.",
     "en": "Review oscillation, periodic motion, SHM and phase; know the objectives, digital skills, AI goals and key words; feel the need for quantities that describe an oscillation."
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.2.NC1b, 2.4.NC1a, 5.4.NC1a, AI NLc, NLb; bảng từ vựng Lesson 2; trò chơi hộp quà “Mảnh ghép” 8 câu (PPT); câu hỏi mở đầu SGK: cần những đại lượng nào để vẽ đồ thị, viết phương trình dao động?",
     "en": "Objectives; digital skills and AI goals; the Lesson 2 vocabulary list; the 8-question “Puzzle” box game (teacher's slides); the opening question: which quantities do we need to draw the graph and write the equation?"
    },
    "sanPham": {
     "vi": "Đáp án 8 câu; hình bí mật (động cơ đốt trong); dự đoán: A, T (hoặc f, ω), φ.",
     "en": "Answers to the 8 questions; the secret picture (an engine); the prediction: A, T (or f, ω), φ."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu angular, antiphase (slide 4); chia 4 đội chơi “Mảnh ghép” (slide 5); nêu câu hỏi mở đầu (slide 6).",
      "en": "T introduces the lesson, the objectives, digital skills and AI goals (slides 1–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models angular and antiphase (slide 4); T forms 4 teams for the “Puzzle” game (slide 5); T asks the opening question (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we learn how to describe simple harmonic motion.",
        "Chào cả lớp. Hôm nay ta học cách mô tả dao động điều hoà."
       ],
       [
        "Choose a box and answer the question.",
        "Chọn một ô và trả lời câu hỏi."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; các đội chọn ô, trả lời câu hỏi ôn Bài 1; cặp đôi thảo luận câu hỏi mở đầu.",
      "en": "Ss read the vocabulary list and repeat after T; teams choose boxes and answer the Lesson 1 questions; pairs discuss the opening question.",
      "noi": [
       [
        "Listen and repeat: period, frequency, angular frequency.",
        "Nghe và nhắc lại: period, frequency, angular frequency."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời đúng được lật mảnh ghép, đoán hình bí mật; vài học sinh nêu dự đoán các đại lượng cần biết.",
      "en": "Teams with correct answers turn over puzzle pieces and guess the secret picture; some Ss say which quantities they think we need.",
      "noi": [
       [
        "What do we need to know to draw this graph?",
        "Cần biết gì để vẽ đồ thị này?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt đáp án, nhận xét đội; dẫn vào bài: cần biết biên độ, chu kì (tần số, tần số góc) và pha ban đầu.",
      "en": "T confirms the answers and comments on the teams; T leads in: we need the amplitude, the period (frequency, angular frequency) and the initial phase.",
      "noi": [
       [
        "We need the amplitude, the period and the initial phase. Let's learn them today.",
        "Ta cần biên độ, chu kì và pha ban đầu. Hôm nay cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Biên độ, chu kì, tần số, tần số góc (24 phút)",
     "en": "Activity 2.1. Amplitude, period, frequency and angular frequency (24 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Đọc đồ thị; nghĩ cá nhân – trao đổi cặp – chia sẻ",
     "en": "Reading graphs; think – pair – share"
    },
    "mucTieu": {
     "vi": "Nêu được định nghĩa li độ, biên độ, chu kì, tần số, đơn vị và công thức f = 1/T = N/Δt. Xác định A, T, f từ đồ thị; nêu được định nghĩa tần số góc và công thức ω = 2πf = 2π/T; liên hệ vị trí trên đồ thị với phần chu kì.",
     "en": "Define displacement, amplitude, period and frequency, with units and f = 1/T = N/Δt. Find A, T and f from a graph; define angular frequency and use ω = 2πf = 2π/T; link positions on the graph with parts of a period."
    },
    "noiDung": {
     "vi": "Đồ thị li độ – thời gian; li độ x, biên độ A (quỹ đạo dài 2A); chu kì T (s), tần số f (Hz); làm việc nhóm ghép mảnh vào bảng (PPT, 5 phút). Câu hỏi Hình 2.1 SGK; suy ra ω từ x = A cos[ω(t + T)] = A cos ωt; Phiếu học tập 1: vị trí 1–5, ¼, ½, ¾, 1 chu kì.",
     "en": "The displacement–time graph; displacement x, amplitude A (path length 2A); period T (s), frequency f (Hz); group work matching pieces into the table (5 minutes). The Figure 2.1 questions; deriving ω from A cos[ω(t + T)] = A cos ωt; Worksheet 1: positions 1–5 and ¼, ½, ¾, 1 period."
    },
    "sanPham": {
     "vi": "Bảng các đại lượng đặc trưng hoàn chỉnh của mỗi nhóm; ghi chép định nghĩa trong vở. A = 0,2 m, T = 0,4 s, f = 2,5 Hz, ω = 5π rad/s; Phiếu học tập 1 hoàn chỉnh.",
     "en": "Each group's completed table of characteristic quantities; definitions in notebooks. A = 0.2 m, T = 0.4 s, f = 2.5 Hz, ω = 5π rad/s; completed Worksheet 1."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu đồ thị (slide 7), hỏi “Where is the object at the top of the graph?”; slide 8 nêu ví dụ 20 dao động trong 10 s; slide 9 phát mảnh ghép, giao 5 phút. GV giao cặp đọc Hình 2.1 (slide 10); dẫn dắt chứng minh ω = 2π/T (slide 11); phát Phiếu học tập 1 (slide 12).",
      "en": "T shows the graph (slide 7) and asks “Where is the object at the top of the graph?”; slide 8 gives the example of 20 oscillations in 10 s; slide 9: T hands out the pieces and gives 5 minutes. T asks pairs to read Figure 2.1 (slide 10); T guides the proof of ω = 2π/T (slide 11); T hands out Worksheet 1 (slide 12).",
      "noi": [
       [
        "The amplitude is the maximum displacement from the equilibrium position.",
        "Biên độ là độ dịch chuyển cực đại tính từ vị trí cân bằng."
       ],
       [
        "Work in groups. Put the pieces into the table. You have five minutes.",
        "Làm nhóm. Đặt các mảnh vào bảng. Các em có năm phút."
       ],
       [
        "Read the amplitude and the period from the graph.",
        "Đọc biên độ và chu kì trên đồ thị."
       ],
       [
        "After one period, the cosine repeats. So omega T equals two pi.",
        "Sau một chu kì, hàm cos lặp lại. Vậy ωT bằng 2π."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK mục I, đọc A, T trên đồ thị, tính f; nhóm ghép mảnh (kí hiệu, định nghĩa, đơn vị, công thức). Cặp đôi đọc đồ thị, tính f, ω; cá nhân điền Phiếu học tập 1 (vị trí, chiều chuyển động, phần chu kì).",
      "en": "Ss read part I of the textbook, read A and T on the graph and work out f; groups match the pieces (symbols, definitions, units, formulas). Pairs read the graph and work out f and ω; individuals fill in Worksheet 1 (position, direction of motion, fraction of a period).",
      "noi": [
       [
        "Which piece goes here?",
        "Mảnh nào đặt ở đây?"
       ],
       [
        "At position two, where is the object and which way is it moving?",
        "Ở vị trí 2, vật ở đâu và đang đi theo chiều nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm dán bảng lên bảng lớp, đọc định nghĩa bằng tiếng Anh; nhóm khác nhận xét, sửa. Học sinh trình bày kết quả, đọc “omega equals five pi radians per second”; lớp bổ sung.",
      "en": "Two groups put their tables on the board and read the definitions in English; other groups comment and correct. Ss present their results and read “omega equals five pi radians per second”; the class adds comments.",
      "noi": [
       [
        "The period is the time taken for one complete oscillation.",
        "Chu kì là thời gian thực hiện một dao động toàn phần."
       ],
       [
        "From position one to position three, the object completes half an oscillation.",
        "Từ vị trí 1 đến vị trí 3, vật thực hiện nửa dao động."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt bảng chuẩn; nhấn mạnh A, T, f không phụ thuộc thời điểm quan sát nên là đại lượng đặc trưng. GV chốt: ω = 2πf = 2π/T (rad/s); A, T, f, ω là bốn đại lượng đặc trưng; kết thúc tiết 1, giao đọc trước mục II.",
      "en": "T shows the correct table and stresses that A, T and f do not depend on the moment of observation, so they characterise the oscillation. T concludes: ω = 2πf = 2π/T (rad/s); A, T, f and ω are the four characteristic quantities; end of period 1 – Ss read part II at home.",
      "noi": [
       [
        "Amplitude, period and frequency do not change with time.",
        "Biên độ, chu kì và tần số không đổi theo thời gian."
       ],
       [
        "Remember: omega equals two pi f equals two pi over T.",
        "Nhớ: ω = 2πf = 2π/T."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập về chu kì, tần số, tần số góc (15 phút)",
     "en": "Activity 3.1. Practice: period, frequency and angular frequency (15 min)"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân",
     "en": "A–B–C–D answer cards; individual"
    },
    "mucTieu": {
     "vi": "Xác định A, T, f từ đồ thị; nêu được định nghĩa tần số góc và công thức ω = 2πf = 2π/T; liên hệ vị trí trên đồ thị với phần chu kì.",
     "en": "Find A, T and f from a graph; define angular frequency and use ω = 2πf = 2π/T; link positions on the graph with parts of a period."
    },
    "noiDung": {
     "vi": "Câu hỏi Hình 2.1 SGK; suy ra ω từ x = A cos[ω(t + T)] = A cos ωt; Phiếu học tập 1: vị trí 1–5, ¼, ½, ¾, 1 chu kì.",
     "en": "The Figure 2.1 questions; deriving ω from A cos[ω(t + T)] = A cos ωt; Worksheet 1: positions 1–5 and ¼, ½, ¾, 1 period."
    },
    "sanPham": {
     "vi": "A = 0,2 m, T = 0,4 s, f = 2,5 Hz, ω = 5π rad/s; Phiếu học tập 1 hoàn chỉnh.",
     "en": "A = 0.2 m, T = 0.4 s, f = 2.5 Hz, ω = 5π rad/s; completed Worksheet 1."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao cặp đọc Hình 2.1 (slide 10); dẫn dắt chứng minh ω = 2π/T (slide 11); phát Phiếu học tập 1 (slide 12).",
      "en": "T asks pairs to read Figure 2.1 (slide 10); T guides the proof of ω = 2π/T (slide 11); T hands out Worksheet 1 (slide 12).",
      "noi": [
       [
        "Read the amplitude and the period from the graph.",
        "Đọc biên độ và chu kì trên đồ thị."
       ],
       [
        "After one period, the cosine repeats. So omega T equals two pi.",
        "Sau một chu kì, hàm cos lặp lại. Vậy ωT bằng 2π."
       ]
      ]
     },
     "thucHien": {
      "vi": "Cặp đôi đọc đồ thị, tính f, ω; cá nhân điền Phiếu học tập 1 (vị trí, chiều chuyển động, phần chu kì).",
      "en": "Pairs read the graph and work out f and ω; individuals fill in Worksheet 1 (position, direction of motion, fraction of a period).",
      "noi": [
       [
        "At position two, where is the object and which way is it moving?",
        "Ở vị trí 2, vật ở đâu và đang đi theo chiều nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trình bày kết quả, đọc “omega equals five pi radians per second”; lớp bổ sung.",
      "en": "Ss present their results and read “omega equals five pi radians per second”; the class adds comments.",
      "noi": [
       [
        "From position one to position three, the object completes half an oscillation.",
        "Từ vị trí 1 đến vị trí 3, vật thực hiện nửa dao động."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ω = 2πf = 2π/T (rad/s); A, T, f, ω là bốn đại lượng đặc trưng; kết thúc tiết 1, giao đọc trước mục II.",
      "en": "T concludes: ω = 2πf = 2π/T (rad/s); A, T, f and ω are the four characteristic quantities; end of period 1 – Ss read part II at home.",
      "noi": [
       [
        "Remember: omega equals two pi f equals two pi over T.",
        "Nhớ: ω = 2πf = 2π/T."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Pha ban đầu. Độ lệch pha (20 phút)",
     "en": "Activity 2.2. Initial phase. Phase difference (20 min)"
    },
    "slide": [
     13,
     18
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "So sánh hai đồ thị; trao đổi cặp",
     "en": "Comparing two graphs; pair discussion"
    },
    "mucTieu": {
     "vi": "Nêu được ý nghĩa của pha và pha ban đầu; xác định pha ban đầu từ đồ thị hoặc điều kiện ban đầu. Chứng minh độ lệch pha không đổi, bằng độ lệch pha ban đầu; nhận biết sớm pha, trễ pha, cùng pha, ngược pha; liên hệ Δφ = 2πΔt/T.",
     "en": "Explain phase and initial phase; find the initial phase from a graph or from the starting conditions. Prove that the phase difference is constant and equals the difference of the initial phases; recognise leading, lagging, in phase and antiphase; use Δφ = 2πΔt/T."
    },
    "noiDung": {
     "vi": "Hình 2.2: hai dao động cùng chu kì, cùng biên độ, φ₁ = 0, φ₂ = −π/2; φ trong khoảng −π đến π; 4 bước xác định φ (PPT); Phiếu học tập 2 với đồ thị x = 4cos(πt + π/2) cm. Phiếu học tập 3: câu 1 chứng minh; câu 2 bốn trường hợp; Hình 2.4 cùng pha – ngược pha; Hình 2.5 hai con lắc; mô phỏng Walter Fendt (đồ thị li độ) và PhET Con lắc (hai con lắc lệch pha).",
     "en": "Figure 2.2: two oscillations with the same period and amplitude, φ₁ = 0, φ₂ = −π/2; φ from −π to π; 4 steps to find φ; Worksheet 2 with the graph x = 4cos(πt + π/2) cm. Worksheet 3: question 1 – the proof; question 2 – four cases; Figure 2.4 in phase and antiphase; Figure 2.5 two pendulums; the Walter Fendt simulation (displacement graph) and PhET Pendulum Lab (two pendulums out of phase)."
    },
    "sanPham": {
     "vi": "Kết luận ý nghĩa pha ban đầu; Phiếu học tập 2: t = 0 vật ở VTCB đi theo chiều âm, φ = π/2. Lời chứng minh Δφ = φ₁ − φ₂; bảng 4 trường hợp; đáp án Hình 2.5: con lắc 1 sớm pha π/2 (T/4).",
     "en": "The meaning of the initial phase; Worksheet 2: at t = 0 the object is at equilibrium moving in the negative direction, φ = π/2. The proof Δφ = φ₁ − φ₂; the table of 4 cases; the Figure 2.5 answer: pendulum 1 leads by π/2 (T/4)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 2.2, hỏi vị trí và hướng của từng vật lúc t = 0 (slide 13); chiếu 4 bước và giao Phiếu học tập 2 theo nhóm (slide 14). GV giao nhóm chứng minh (slide 15); chiếu Hình 2.4 và bảng 4 trường hợp (slide 16); chiếu Hình 2.5 (slide 17); nếu có mạng, mở mô phỏng (slide 18).",
      "en": "T shows Figure 2.2 and asks where each object is and which way it moves at t = 0 (slide 13); T shows the 4 steps and gives Worksheet 2 to groups (slide 14). T asks groups to do the proof (slide 15); T shows Figure 2.4 and the table of 4 cases (slide 16); T shows Figure 2.5 (slide 17); with Internet, T opens the simulations (slide 18).",
      "noi": [
       [
        "At t equals zero, where is object one? Where is object two?",
        "Lúc t = 0, vật 1 ở đâu? Vật 2 ở đâu?"
       ],
       [
        "Prove that the phase difference does not change with time.",
        "Chứng minh độ lệch pha không đổi theo thời gian."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc đồ thị, áp dụng 4 bước: x(0) = A cos φ, xét dấu vận tốc, chọn φ. Nhóm viết hiệu hai pha, rút gọn ωt; so sánh φ₁, φ₂; quan sát hai con lắc trong mô phỏng, ước lượng độ lệch thời gian.",
      "en": "Groups read the graph and use the 4 steps: x(0) = A cos φ, check the sign of the velocity, choose φ. Groups subtract the two phases and cancel ωt; they compare φ₁ and φ₂; they watch two pendulums in the simulation and estimate the time lag.",
      "noi": [
       [
        "Cos phi equals zero and the object moves down, so phi is plus pi over two.",
        "cos φ = 0 và vật đi xuống nên φ = +π/2."
       ],
       [
        "Omega t cancels out, so the difference is phi one minus phi two.",
        "ωt triệt tiêu, nên hiệu là φ₁ − φ₂."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày; nhóm khác phản biện vì sao không chọn −π/2. Nhóm trình bày lời chứng minh; học sinh nói “Pendulum one leads pendulum two by a quarter of a period”.",
      "en": "A group member presents; other groups argue why it is not −π/2. Groups present the proof; Ss say “Pendulum one leads pendulum two by a quarter of a period”.",
      "noi": [
       [
        "Why is it not minus pi over two?",
        "Vì sao không phải −π/2?"
       ],
       [
        "Which pendulum leads, and by how much?",
        "Con lắc nào sớm pha hơn, và sớm hơn bao nhiêu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: pha ban đầu cho biết lúc t = 0 vật ở đâu và đi về phía nào; v > 0 thì φ < 0, v < 0 thì φ > 0. GV chốt: độ lệch pha không đổi nên quan trọng hơn pha trong khoa học, kĩ thuật; cùng pha Δφ = 2kπ, ngược pha Δφ = (2k + 1)π.",
      "en": "T concludes: the initial phase tells us where the object is at t = 0 and which way it moves; if v > 0 then φ < 0, if v < 0 then φ > 0. T concludes: the phase difference is constant, so it matters more than the phase in science and engineering; in phase Δφ = 2kπ, antiphase Δφ = (2k + 1)π.",
      "noi": [
       [
        "The initial phase tells us where the object starts and which way it goes.",
        "Pha ban đầu cho biết vật bắt đầu ở đâu và đi về phía nào."
       ],
       [
        "In phase: they move together. In antiphase: they move in opposite directions.",
        "Cùng pha: chuyển động giống nhau. Ngược pha: chuyển động ngược nhau."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập đọc đồ thị, độ lệch pha (12 phút)",
     "en": "Activity 3.2. Practice: reading graphs and phase difference (12 min)"
    },
    "slide": [
     19,
     23
    ],
    "tiet": 2,
    "phut": 12,
    "phuongPhap": {
     "vi": "Cá nhân rồi trao đổi cặp",
     "en": "Individual work, then pair discussion"
    },
    "mucTieu": {
     "vi": "Vận dụng đọc đồ thị, viết phương trình, tính pha, xác định độ lệch pha; đánh giá dữ liệu số và độ tin cậy của mô hình dự báo (1.2.NC1b, 2.4.NC1a, 5.4.NC1a, NLc, NLb). Củng cố định nghĩa và công thức; giải nhanh bài tập về A, T, f, ω, φ, Δφ.",
     "en": "Read graphs, write equations, work out phases and phase differences; evaluate digital data and how reliable a prediction model is (1.2.NC1b, 2.4.NC1a, 5.4.NC1a, NLc, NLb). Consolidate definitions and formulas; solve quick problems on A, T, f, ω, φ and Δφ."
    },
    "noiDung": {
     "vi": "Ví dụ 1 (Hình 2.6): A = 20 cm, T = 2 s, f = 0,5 Hz, ω = π rad/s, φ = 0, x = 20cos(πt) cm, pha lúc 2,5 s là 2,5π rad; Ví dụ 2 (Hình 2.7): A sớm pha π/2 so với B; bảng dữ liệu cảm biến và hai mô hình AI. 6 câu đúng/sai tính giờ; hộp quà: quỹ đạo 12 cm, pha lúc t = 2 s, Luyện tập 1, 2 SGK, Phiếu học tập 4 câu 1, độ lệch pha π.",
     "en": "Example 1 (Figure 2.6): A = 20 cm, T = 2 s, f = 0.5 Hz, ω = π rad/s, φ = 0, x = 20cos(πt) cm, phase 2.5π rad at 2.5 s; Example 2 (Figure 2.7): A leads B by π/2; a sensor data table and two AI models. 6 timed true/false statements; mystery boxes: a 12 cm path, the phase at t = 2 s, textbook practice 1 and 2, Worksheet 4 question 1, a phase difference of π."
    },
    "sanPham": {
     "vi": "Lời giải hai ví dụ; nhận xét “mô hình A khớp dữ liệu, mô hình B sai”; phiếu tự đánh giá năng lực số. Câu trả lời của các đội; điểm đội.",
     "en": "Solutions of the two examples; the judgement “model A fits the data, model B does not”; a digital-skills self-check. Team answers; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn Ví dụ 1 theo 3 bước (slide 19), giao cặp làm Ví dụ 2 (slide 20); phát bảng dữ liệu, giao nhóm so sánh hai mô hình (slide 21). GV tổ chức trò chơi đúng/sai (slide 22) và hộp quà (slide 23) theo 4 đội.",
      "en": "T guides Example 1 in 3 steps (slide 19) and asks pairs to do Example 2 (slide 20); T hands out the data table and asks groups to compare the two models (slide 21). T runs the true/false game (slide 22) and the mystery boxes (slide 23) with 4 teams.",
      "noi": [
       [
        "Read the amplitude and the period first. Then work out omega.",
        "Đọc biên độ và chu kì trước. Sau đó tính ω."
       ],
       [
        "True or false? You have twenty seconds.",
        "Đúng hay sai? Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải ví dụ; nhóm thay t vào hai mô hình, so với số đo, đăng nhận xét lên Padlet (hoặc giấy). Các đội thảo luận nhanh, giơ thẻ Đ/S; chọn hộp, giải trên bảng con.",
      "en": "Ss solve the examples; groups substitute t into the two models, compare with the measurements and post a comment on Padlet (or on paper). Teams discuss quickly and hold up T/F cards; they choose boxes and solve on mini whiteboards.",
      "noi": [
       [
        "Which model agrees with the measurements?",
        "Mô hình nào khớp với số đo?"
       ],
       [
        "Show me your cards.",
        "Giơ thẻ lên."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh trình bày Ví dụ 1 bằng tiếng Anh; nhóm báo cáo mô hình đáng tin cậy và lí do. Đội trả lời, giải thích bằng tiếng Việt (+1) hoặc tiếng Anh (+2).",
      "en": "One student presents Example 1 in English; groups report which model is reliable and why. Teams answer and explain in Vietnamese (+1) or English (+2).",
      "noi": [
       [
        "Model A fits the data because its period is 0.4 seconds.",
        "Mô hình A khớp dữ liệu vì chu kì của nó là 0,4 giây."
       ],
       [
        "Can you explain in English for two points?",
        "Em giải thích bằng tiếng Anh để được hai điểm nhé?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách đọc đồ thị; nhắc: AI chỉ đáng tin khi kiểm chứng với số đo; ghi rõ khi dùng kết quả AI trong báo cáo (trung thực). GV chốt đáp án, sửa lỗi hay gặp (nhầm T với f, quên đổi sang rad, Δφ = 2π là cùng pha).",
      "en": "T sums up how to read graphs and reminds Ss: AI is reliable only when checked against measurements; say clearly when you use AI results in a report (honesty). T confirms the answers and corrects common mistakes (mixing up T and f, forgetting radians, Δφ = 2π means in phase).",
      "noi": [
       [
        "Always check an AI answer with real data.",
        "Luôn kiểm tra câu trả lời của AI bằng dữ liệu thật."
       ],
       [
        "A phase difference of two pi means the oscillations are in phase.",
        "Độ lệch pha 2π nghĩa là hai dao động cùng pha."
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
     24,
     29
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Trao đổi sản phẩm, nhận xét theo bảng kiểm",
     "en": "Exchanging products, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Vận dụng khái niệm chu kì vào nhịp tim; ôn từ vựng; tổng kết bài; giao nhiệm vụ về nhà.",
     "en": "Apply the period to the heartbeat; review the key words; sum up the lesson; set the homework."
    },
    "noiDung": {
     "vi": "Điện tâm đồ: hai đỉnh R cách 7 ô, mỗi ô 0,12 s → T = 0,84 s, ≈ 71 nhịp/phút; ô chữ PHASE (PPT có ô chữ tiếng Việt); ghép thẻ 10 cặp; Em đã học; về nhà.",
     "en": "The ECG: two R peaks 7 squares apart, 0.12 s per square → T = 0.84 s, about 71 beats per minute; the PHASE crossword; 10 matching pairs; summary; homework."
    },
    "sanPham": {
     "vi": "Chu kì, tần số nhịp tim; từ khoá PHASE; phiếu ra lớp.",
     "en": "The period and frequency of the heartbeat; the keyword PHASE; the exit ticket."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu điện tâm đồ (slide 24), tổ chức ô chữ (slide 25), ghép thẻ (slide 26), tổng kết (slide 27), giao về nhà (slide 28).",
      "en": "T shows the ECG (slide 24), runs the crossword (slide 25) and the matching cards (slide 26), sums up (slide 27) and sets the homework (slide 28).",
      "noi": [
       [
        "How long is one heartbeat?",
        "Một nhịp tim kéo dài bao lâu?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đếm ô, tính T, f, số nhịp/phút; các đội giải ô chữ; học sinh lên ghép thẻ; làm phiếu ra lớp.",
      "en": "Ss count the squares and work out T, f and beats per minute; teams solve the crossword; Ss come to the board to match cards; they answer the exit ticket.",
      "noi": [
       [
        "Count the squares between two peaks.",
        "Đếm số ô giữa hai đỉnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nêu kết quả nhịp tim; đọc phần Em đã học bằng tiếng Anh.",
      "en": "Ss give the heart-rate result and read the summary in English.",
      "noi": [
       [
        "The period of the heartbeat is 0.84 seconds.",
        "Chu kì nhịp tim là 0,84 giây."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết, giao bài về nhà, chuẩn bị Bài 3. Vận tốc, gia tốc trong dao động điều hoà; chào lớp (slide 29).",
      "en": "T sums up, sets the homework and asks Ss to prepare Lesson 3 (velocity and acceleration in SHM); T says goodbye (slide 29).",
      "noi": [
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây thôi. Hẹn gặp lại."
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
    "vi": "Chương I. Dao động",
    "en": "Chapter I. Oscillations"
   },
   "tieu": {
    "vi": "Bài 2. Mô tả dao động điều hoà",
    "en": "Lesson 2. Describing simple harmonic motion"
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
      "vi": "Thời lượng: 2 tiết · Tuần 2 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 2 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 2: Describing simple harmonic motion.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 2: Mô tả dao động điều hoà."
    ],
    [
     "We will learn the quantities that describe an oscillation: amplitude, period, frequency and phase.",
     "Ta sẽ học các đại lượng mô tả một dao động: biên độ, chu kì, tần số và pha."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 2, please.",
     "Các em mở sách Bài 2."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "simple harmonic motion",
     "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
     "dao động điều hoà"
    ],
    [
     "describe",
     "/dɪˈskraɪb/",
     "mô tả"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Quan sát, đặt vấn đề — Bài 2 tiết (Phụ lục III: tuần 2, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính). Tiết 1: slide 1–12 (từ vựng, Mảnh ghép, I. Các đại lượng đặc trưng, tần số góc, Phiếu học tập 1). Tiết 2: slide 13–29 (II. Pha ban đầu, độ lệch pha, thí nghiệm ảo – phần thêm, ví dụ, năng lực số/AI, luyện tập, vận dụng, củng cố). Bài soạn theo PowerPoint “VL11 Bài 2. Mô tả dao động điều hòa.pptx” của thầy, giữ trình tự: kiểm tra bài cũ Mảnh ghép → làm việc nhóm ghép bảng → Phiếu học tập 1–4 → ô chữ → điện tâm đồ."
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
       "vi": "**Kiến thức:** Dùng đồ thị li độ – thời gian có dạng hình sin (tạo ra bằng thí nghiệm hoặc hình vẽ cho trước), nêu được định nghĩa biên độ, chu kì, tần số, tần số góc, độ lệch pha.",
       "en": "**Knowledge:** Use a sinusoidal displacement–time graph (from an experiment or a given figure) to define amplitude, period, frequency, angular frequency and phase difference."
      },
      {
       "vi": "**Kiến thức:** Vận dụng được các khái niệm biên độ, chu kì, tần số, tần số góc, độ lệch pha để mô tả dao động điều hoà.",
       "en": "**Knowledge:** Use amplitude, period, frequency, angular frequency and phase difference to describe simple harmonic motion."
      },
      {
       "vi": "**Năng lực:** Đọc đồ thị, viết phương trình dao động; hợp tác nhóm; đánh giá dữ liệu số và kết quả của công cụ AI.",
       "en": "**Skills:** Read graphs and write equations of oscillations; work in groups; evaluate digital data and the output of AI tools."
      },
      {
       "vi": "**Phẩm chất:** Chăm chỉ, trung thực khi báo cáo kết quả; trách nhiệm trong làm việc nhóm.",
       "en": "**Attitudes:** Work hard and report results honestly; be responsible in group work."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Các đại lượng đặc trưng của dao động điều hoà · II. Pha ban đầu. Độ lệch pha · III. Bài tập ví dụ",
      "en": "Outline: I. Characteristic quantities of SHM · II. Initial phase. Phase difference · III. Worked examples"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can read a displacement–time graph and write the equation of the oscillation.",
     "Cuối bài, các em đọc được đồ thị li độ – thời gian và viết được phương trình dao động."
    ]
   ],
   "hoiGV": [
    [
     "What does a displacement–time graph show?",
     "Đồ thị li độ – thời gian cho biết gì?",
     "How the position of the object changes with time (li độ thay đổi theo thời gian thế nào)."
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
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "phase difference",
     "/feɪz ˈdɪfrəns/",
     "độ lệch pha"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của Chương trình GDPT 2018 môn Vật lí (phần Dao động) – Phụ lục I của tổ dùng cùng ý này; thầy đối chiếu lại câu chữ trong Phụ lục I. Ba mục lớn theo SGK và PowerPoint của thầy."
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu số từ đồ thị li độ – thời gian, kiểm tra trạng thái dao động tại các thời điểm khác nhau có đúng không.",
         "en": "Evaluate digital data from a displacement–time graph and check the state of the oscillation at different times."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ số (Google Docs, Padlet) để nhóm cùng thảo luận, viết báo cáo về độ lệch pha.",
         "en": "Suggest digital tools (Google Docs, Padlet) for the group to discuss and write a report on phase difference together."
        }
       ],
       [
        {
         "vi": "5.4.NC1a",
         "en": "5.4.NC1a"
        },
        {
         "vi": "Tự đánh giá năng lực số của mình cần cải thiện ở điểm nào (ví dụ: đọc đồ thị số hoá).",
         "en": "Decide which digital skill you need to improve (for example, reading digital graphs)."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu AI dùng dữ liệu để “huấn luyện” mô hình dự báo li độ; đánh giá độ tin cậy của mô hình so với số đo thật.",
         "en": "Understand that AI uses data to “train” a model that predicts displacement; judge how reliable the model is compared with real measurements."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Trung thực, liêm chính khi dùng kết quả phân tích độ lệch pha của AI trong báo cáo học tập.",
         "en": "Be honest when you use AI results about phase difference in your reports."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: đánh giá tính chính xác của các thuật toán xử lí đồ thị AI trong việc phân tích trạng thái dao động và độ lệch pha.",
      "en": "AI goal: judge how accurate AI graph-processing algorithms are when they analyse the state of an oscillation and phase difference."
     }
    }
   ],
   "giang": [
    [
     "Today a computer gives us two models of an oscillation. We will check which one is right.",
     "Hôm nay máy tính đưa ra hai mô hình của một dao động. Ta sẽ kiểm tra mô hình nào đúng."
    ],
    [
     "An AI answer is useful only when it agrees with real data.",
     "Câu trả lời của AI chỉ có ích khi khớp với dữ liệu thật."
    ]
   ],
   "hoiGV": [
    [
     "If you use an AI tool in your report, what should you write?",
     "Nếu dùng công cụ AI trong báo cáo, em cần ghi gì?",
     "Say which tool you used and check its results (ghi rõ công cụ đã dùng và đã kiểm tra kết quả)."
    ]
   ],
   "tu": [
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ]
   ],
   "meo": "Bảng ghi đúng mã năng lực số và khung 3439 của Phụ lục III (Bài 2: 1.2.NC1b, 2.4.NC1a, 5.4.NC1a; NLc, NLb). Hoạt động cụ thể ở slide 21 (làm được cả khi không có mạng); báo cáo nhóm trên Padlet/Google Docs giao ở slide 28."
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
        "period",
        "chu kì",
        "The pendulum has a period of 2.0 s, so it completes one oscillation every 2 seconds."
       ],
       [
        "frequency",
        "tần số",
        "A tuning fork with a frequency of 256 Hz produces 256 oscillations every second."
       ],
       [
        "angular frequency",
        "tần số góc",
        "The oscillator has an angular frequency of 4π rad/s."
       ],
       [
        "phase difference",
        "độ lệch pha",
        "Phase difference describes how far one oscillation is ahead of or behind another."
       ],
       [
        "in phase",
        "cùng pha",
        "Two objects oscillating in phase reach their maximum displacement at the same time."
       ],
       [
        "antiphase",
        "ngược pha",
        "Two objects oscillating in antiphase move in opposite directions and have a phase difference of π radians."
       ],
       [
        "amplitude *",
        "biên độ",
        "The amplitude is the maximum displacement of the object from the equilibrium position."
       ],
       [
        "initial phase *",
        "pha ban đầu",
        "The initial phase tells us where the object is and which way it moves at t = 0."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Chu kì là thời gian để vật thực hiện một dao động toàn phần.”",
       "en": "Useful language: “The period is the time taken for one complete oscillation.”"
      },
      {
       "vi": "Mẫu câu: “Dao động A sớm pha hơn dao động B một phần tư chu kì.”",
       "en": "Useful language: “Oscillation A leads oscillation B by a quarter of a period.”"
      },
      {
       "vi": "(*) Từ bổ sung theo SGK, không có trong bảng của tài liệu.",
       "en": "(*) Extra words from the textbook, not in the guide's list."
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
     "Listen and repeat: period, frequency, angular frequency, antiphase.",
     "Nghe và nhắc lại: period, frequency, angular frequency, antiphase."
    ],
    [
     "Keep the list on your desk for the whole lesson.",
     "Để bảng từ trên bàn suốt bài học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “độ lệch pha”?",
     "Từ nào có nghĩa là “độ lệch pha”?",
     "Phase difference."
    ],
    [
     "What is the opposite of “in phase”?",
     "Từ trái nghĩa với “in phase” là gì?",
     "Antiphase (ngược pha)."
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
     "angular",
     "/ˈæŋɡjələ(r)/",
     "(thuộc) góc"
    ],
    [
     "antiphase",
     "/ˈæntifeɪz/",
     "ngược pha"
    ],
    [
     "oscillation",
     "/ˌɒsɪˈleɪʃn/",
     "dao động"
    ]
   ],
   "meo": "Sáu dòng đầu lấy đúng bảng từ vựng Lesson 2 (Tập 2 – Lớp 11) của Bộ GD&ĐT để cả tổ dùng thống nhất; câu của angular frequency và antiphase trong bản chữ bị mất số, đã điền 4π rad/s và π radians. Hai dòng có dấu * (amplitude, initial phase) tổ bổ sung theo SGK. Học sinh đọc thầm 2 phút, GV đọc mẫu angular /ˈæŋɡjələ/, antiphase; không dịch cả bảng. Cuối bài kiểm tra từ bằng ghép thẻ (slide 26)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Hai dao động khác nhau ở điểm nào?",
    "en": "Period 1 · Activity 1. Warm-up: how are the two oscillations different?"
   },
   "tieu": {
    "vi": "Kiểm tra bài cũ – Trò chơi “Mảnh ghép”",
    "en": "Review – the “Puzzle” game"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Dao động nào là dao động tuần hoàn? A. Thuyền nhấp nhô trên biển. B. Con lắc đồng hồ. C. Cành cây khi gió thổi. D. Xích đu em bé đang chơi.",
         "en": "Which is a periodic oscillation? A. A boat bobbing on the sea. B. A clock pendulum. C. A branch in the wind. D. A swing a child is playing on."
        },
        "dap": {
         "vi": "B. Con lắc đồng hồ lặp lại như cũ sau những khoảng thời gian bằng nhau.",
         "en": "B. A clock pendulum repeats its motion after equal time intervals."
        }
       },
       {
        "cau": {
         "vi": "Dao động cơ là chuyển động của vật A. qua lại vị trí xa nhất; B. qua lại quanh vị trí cân bằng; C. qua lại vị trí gần nhất; D. tuần hoàn.",
         "en": "A mechanical oscillation is the motion of an object A. to and fro about its farthest point; B. to and fro about its equilibrium position; C. about its nearest point; D. that is periodic."
        },
        "dap": {
         "vi": "B. Qua lại quanh vị trí cân bằng.",
         "en": "B. To and fro about the equilibrium position."
        }
       },
       {
        "cau": {
         "vi": "Dao động điều hoà là dao động A. mô tả bằng định luật dạng sin (cosin) theo thời gian; B. lặp lại sau những khoảng thời gian bằng nhau; C. có biên độ phụ thuộc tần số riêng; D. giới hạn trong không gian.",
         "en": "Simple harmonic motion is an oscillation A. described by a sine (cosine) function of time; B. that repeats after equal time intervals; C. whose amplitude depends on the natural frequency; D. limited in space."
        },
        "dap": {
         "vi": "A. Li độ là hàm sin (cosin) của thời gian.",
         "en": "A. The displacement is a sine (cosine) function of time."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm và lật một mảnh ghép.",
         "en": "Lucky box! Your team gets two points and turns over a puzzle piece."
        }
       },
       {
        "cau": {
         "vi": "Chất điểm dao động x = 10cos(2πt) (cm). Pha tại thời điểm t là: A. 2π; B. 0; C. 2πt; D. π.",
         "en": "A particle oscillates as x = 10cos(2πt) (cm). Its phase at time t is: A. 2π; B. 0; C. 2πt; D. π."
        },
        "dap": {
         "vi": "C. 2πt (rad).",
         "en": "C. 2πt (rad)."
        }
       },
       {
        "cau": {
         "vi": "Vật dao động x = A cos(10t) (t tính bằng s). Pha dao động tại t = 2 s là: A. 40 rad; B. 20 rad; C. 5 rad; D. 10 rad.",
         "en": "An object oscillates as x = A cos(10t) (t in s). The phase at t = 2 s is: A. 40 rad; B. 20 rad; C. 5 rad; D. 10 rad."
        },
        "dap": {
         "vi": "B. 10 · 2 = 20 rad.",
         "en": "B. 10 × 2 = 20 rad."
        }
       },
       {
        "cau": {
         "vi": "Vật dao động x = 5cos(ωt + 0,5π) (cm). Pha ban đầu là: A. 0,5π; B. 0,25π; C. 1,5π; D. π.",
         "en": "An object oscillates as x = 5cos(ωt + 0.5π) (cm). The initial phase is: A. 0.5π; B. 0.25π; C. 1.5π; D. π."
        },
        "dap": {
         "vi": "A. 0,5π rad.",
         "en": "A. 0.5π rad."
        }
       },
       {
        "cau": {
         "vi": "x₁ = 10cos(100πt − 0,5π) (cm), x₂ = 10cos(100πt + 0,5π) (cm). Độ lệch pha có độ lớn: A. 2π; B. 0; C. 0,5π; D. π.",
         "en": "x₁ = 10cos(100πt − 0.5π) (cm), x₂ = 10cos(100πt + 0.5π) (cm). The size of the phase difference is: A. 2π; B. 0; C. 0.5π; D. π."
        },
        "dap": {
         "vi": "D. |0,5π − (−0,5π)| = π: hai dao động ngược pha.",
         "en": "D. |0.5π − (−0.5π)| = π: the oscillations are in antiphase."
        }
       },
       {
        "cau": {
         "vi": "Vật dao động điều hoà trên quỹ đạo dài 12 cm. Biên độ là: A. 3 cm; B. 24 cm; C. 12 cm; D. 6 cm.",
         "en": "An object in SHM moves along a path 12 cm long. Its amplitude is: A. 3 cm; B. 24 cm; C. 12 cm; D. 6 cm."
        },
        "dap": {
         "vi": "D. A = 12/2 = 6 cm.",
         "en": "D. A = 12/2 = 6 cm."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play “Puzzle”. Each team chooses a box and answers a question about Lesson 1.",
     "Chơi “Mảnh ghép” nhé. Mỗi đội chọn một ô và trả lời một câu hỏi về Bài 1."
    ],
    [
     "A correct answer turns over a piece of the secret picture.",
     "Trả lời đúng thì lật một mảnh của hình bí mật."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the secret picture?",
     "Hình bí mật là gì?",
     "An internal combustion engine – the piston oscillates (động cơ đốt trong – pit-tông dao động)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a box.",
     "Đội một chọn ô."
    ],
    [
     "Hands up before you answer.",
     "Giơ tay trước khi trả lời."
    ]
   ],
   "tu": [
    [
     "periodic",
     "/ˌpɪəriˈɒdɪk/",
     "tuần hoàn"
    ],
    [
     "equilibrium position",
     "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "vị trí cân bằng"
    ],
    [
     "engine",
     "/ˈendʒɪn/",
     "động cơ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Kiểm tra bài cũ – Trò chơi Mảnh ghép” (9 ô số, hình bí mật: động cơ đốt trong / động cơ điện). PPT không ghi đáp án nên đã tính lại: 1B, 2B, 3A, 5C, 6B, 7A, 8D, 9D. Câu 4 trong PPT mất đề (chỉ còn các phương án 10 cm; 6 m; 6 cm) nên thay bằng hộp may mắn. Nếu dùng hình bí mật của PPT gốc, mở song song tệp PowerPoint."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Hai dao động khác nhau ở điểm nào?",
    "en": "Period 1 · Activity 1. Warm-up: how are the two oscillations different?"
   },
   "tieu": {
    "vi": "Cần biết gì để mô tả một dao động điều hoà?",
    "en": "What do we need to describe simple harmonic motion?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi mở đầu (SGK):** Để vẽ đồ thị hoặc viết phương trình của một dao động điều hoà, cần biết những đại lượng vật lí nào?",
      "en": "**Opening question (textbook):** To draw the graph or write the equation of a simple harmonic motion, which physical quantities do we need to know?"
     }
    },
    {
     "p": {
      "vi": "Nhớ lại Bài 1: x = A cos(ωt + φ).",
      "en": "Remember Lesson 1: x = A cos(ωt + φ)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong phương trình x = A cos(ωt + φ), những đại lượng nào không đổi theo thời gian?",
       "en": "In x = A cos(ωt + φ), which quantities do not change with time?"
      },
      "chon": [
       {
        "vi": "x và t.",
        "en": "x and t."
       },
       {
        "vi": "A, ω và φ.",
        "en": "A, ω and φ."
       },
       {
        "vi": "Chỉ có x.",
        "en": "Only x."
       },
       {
        "vi": "ωt + φ.",
        "en": "ωt + φ."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "A, ω, φ là các hằng số; x và pha ωt + φ thay đổi theo t. Bài hôm nay tìm hiểu ý nghĩa của A, ω (cùng T, f) và φ.",
       "en": "A, ω and φ are constants; x and the phase ωt + φ change with t. Today we learn what A, ω (with T and f) and φ mean."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the equation from Lesson 1. Which letters are constants?",
     "Nhìn phương trình ở Bài 1. Những chữ nào là hằng số?"
    ],
    [
     "A, omega and phi describe the oscillation. Let's find out what they mean.",
     "A, ω và φ mô tả dao động. Cùng tìm hiểu ý nghĩa của chúng."
    ]
   ],
   "hoiGV": [
    [
     "What does x stand for?",
     "x là gì?",
     "The displacement (li độ)."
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
     "constant",
     "/ˈkɒnstənt/",
     "hằng số, không đổi"
    ],
    [
     "equation",
     "/ɪˈkweɪʒn/",
     "phương trình"
    ]
   ],
   "meo": "Câu hỏi mở đầu đúng chữ SGK Bài 2. Cho học sinh dự đoán, chưa cần trả lời đầy đủ; quay lại câu này ở slide Tổng kết."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biên độ, chu kì, tần số, tần số góc",
    "en": "Period 1 · Activity 2.1. Amplitude, period, frequency and angular frequency"
   },
   "tieu": {
    "vi": "1. Li độ và biên độ",
    "en": "1. Displacement and amplitude"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl11-b02-do-thi-li-do.svg",
        "w": 560,
        "h": 320,
        "alt": "Đồ thị li độ – thời gian dạng cos: đường cong dao động giữa A và −A, khoảng T giữa hai đỉnh liên tiếp, mũi tên chỉ biên độ A",
        "chu": {
         "vi": "Đồ thị li độ – thời gian: đọc biên độ A và chu kì T.",
         "en": "A displacement–time graph: read the amplitude A and the period T."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Li độ x** là độ dịch chuyển từ vị trí cân bằng đến vị trí của vật tại thời điểm t (m, cm). x có thể dương, âm hoặc bằng 0.",
          "en": "**Displacement x** is the distance and direction from the equilibrium position to the object at time t (m, cm). x can be positive, negative or zero."
         },
         {
          "vi": "**Biên độ A** là độ dịch chuyển cực đại của vật tính từ vị trí cân bằng: A = xmax (luôn dương).",
          "en": "**Amplitude A** is the maximum displacement of the object from the equilibrium position: A = xmax (always positive)."
         },
         {
          "vi": "Vật đi từ −A đến +A: **chiều dài quỹ đạo L = 2A**.",
          "en": "The object moves from −A to +A: **path length L = 2A**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một vật dao động điều hoà trên quỹ đạo dài 8 cm. Biên độ dao động là",
       "en": "An object in SHM moves along a path 8 cm long. Its amplitude is"
      },
      "chon": [
       {
        "vi": "2 cm.",
        "en": "2 cm."
       },
       {
        "vi": "4 cm.",
        "en": "4 cm."
       },
       {
        "vi": "8 cm.",
        "en": "8 cm."
       },
       {
        "vi": "16 cm.",
        "en": "16 cm."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "A = L/2 = 8/2 = 4 cm.",
       "en": "A = L/2 = 8/2 = 4 cm."
      }
     }
    }
   ],
   "giang": [
    [
     "The displacement tells us where the object is, measured from the equilibrium position.",
     "Li độ cho biết vật ở đâu, tính từ vị trí cân bằng."
    ],
    [
     "The amplitude is the largest displacement. On the graph, it is the height of a peak.",
     "Biên độ là li độ lớn nhất. Trên đồ thị, đó là độ cao của một đỉnh."
    ],
    [
     "The path length is two times the amplitude.",
     "Chiều dài quỹ đạo bằng hai lần biên độ."
    ]
   ],
   "hoiGV": [
    [
     "Can the amplitude be negative?",
     "Biên độ có âm được không?",
     "No, it is always positive; the displacement can be negative (không, biên độ luôn dương; li độ mới có thể âm)."
    ]
   ],
   "lenh": [
    [
     "Point to the amplitude on the graph.",
     "Chỉ vào biên độ trên đồ thị."
    ]
   ],
   "tu": [
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "li độ"
    ],
    [
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "path length",
     "/pɑːθ leŋθ/",
     "chiều dài quỹ đạo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đọc đồ thị; nghĩ cá nhân – trao đổi cặp – chia sẻ — Theo SGK mục I và PPT (mảnh ghép “Li độ – là toạ độ của vật mà gốc toạ độ được chọn trùng với vị trí cân bằng”, “Biên độ – độ lớn cực đại của li độ”). Hình dùng lại của trang tóm tắt (bai/hinh/vl11-b02-do-thi-li-do.svg). Câu hỏi nhanh theo câu 9 của trò chơi Mảnh ghép, đổi số."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biên độ, chu kì, tần số, tần số góc",
    "en": "Period 1 · Activity 2.1. Amplitude, period, frequency and angular frequency"
   },
   "tieu": {
    "vi": "2. Chu kì và tần số",
    "en": "2. Period and frequency"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Chu kì T** là khoảng thời gian để vật thực hiện được một dao động toàn phần. Đơn vị: giây (s).",
       "en": "**Period T** is the time taken for one complete oscillation. Unit: second (s)."
      },
      {
       "vi": "**Tần số f** là số dao động mà vật thực hiện được trong một giây. Đơn vị: 1/s, gọi là héc (Hz).",
       "en": "**Frequency f** is the number of complete oscillations per second. Unit: 1/s, called the hertz (Hz)."
      },
      {
       "vi": "Liên hệ: **f = 1/T = N/Δt** (N dao động toàn phần trong thời gian Δt).",
       "en": "Relation: **f = 1/T = N/Δt** (N complete oscillations in a time Δt)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ:** Vật thực hiện 20 dao động trong 10 s → f = 20/10 = 2 Hz; T = 1/f = 0,5 s.",
      "en": "**Example:** an object makes 20 oscillations in 10 s → f = 20/10 = 2 Hz; T = 1/f = 0.5 s."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một con lắc thực hiện 50 dao động toàn phần trong 25 s. Chu kì của con lắc là",
       "en": "A pendulum makes 50 complete oscillations in 25 s. Its period is"
      },
      "chon": [
       {
        "vi": "0,5 s.",
        "en": "0.5 s."
       },
       {
        "vi": "2 s.",
        "en": "2 s."
       },
       {
        "vi": "25 s.",
        "en": "25 s."
       },
       {
        "vi": "50 s.",
        "en": "50 s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = Δt/N = 25/50 = 0,5 s; f = 1/T = 2 Hz.",
       "en": "T = Δt/N = 25/50 = 0.5 s; f = 1/T = 2 Hz."
      }
     }
    }
   ],
   "giang": [
    [
     "The period is the time for one complete oscillation: there and back again.",
     "Chu kì là thời gian của một dao động toàn phần: đi rồi trở về như cũ."
    ],
    [
     "Frequency is the number of oscillations in one second. Its unit is the hertz.",
     "Tần số là số dao động trong một giây. Đơn vị là héc."
    ],
    [
     "Frequency equals one over the period.",
     "Tần số bằng một chia cho chu kì."
    ]
   ],
   "hoiGV": [
    [
     "A heart beats 72 times a minute. What is its frequency?",
     "Tim đập 72 lần một phút. Tần số là bao nhiêu?",
     "f = 72/60 = 1.2 Hz."
    ],
    [
     "If the period doubles, what happens to the frequency?",
     "Nếu chu kì tăng gấp đôi thì tần số thế nào?",
     "It is halved (giảm một nửa)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator, please.",
     "Các em dùng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "complete oscillation",
     "/kəmˈpliːt ˌɒsɪˈleɪʃn/",
     "dao động toàn phần"
    ],
    [
     "frequency",
     "/ˈfriːkwənsi/",
     "tần số"
    ],
    [
     "hertz",
     "/hɜːts/",
     "héc (Hz)"
    ]
   ],
   "meo": "Theo SGK mục I và PPT (mảnh ghép “Chu kì – khoảng thời gian để vật thực hiện được 1 dao động toàn phần”, “Tần số – số dao động vật thực hiện được trong 1 giây”). Ví dụ 20 dao động/10 s lấy từ trang tóm tắt. Nhấn mạnh “dao động toàn phần”: vật trở lại vị trí cũ VÀ đi theo chiều cũ."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biên độ, chu kì, tần số, tần số góc",
    "en": "Period 1 · Activity 2.1. Amplitude, period, frequency and angular frequency"
   },
   "tieu": {
    "vi": "Ghép mảnh: bảng các đại lượng đặc trưng (5 phút)",
    "en": "Puzzle pieces: the table of characteristic quantities (5 minutes)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Đại lượng",
        "en": "Quantity"
       },
       {
        "vi": "Kí hiệu",
        "en": "Symbol"
       },
       {
        "vi": "Định nghĩa / ý nghĩa",
        "en": "Definition / meaning"
       },
       {
        "vi": "Đơn vị",
        "en": "Unit"
       }
      ],
      "hang": [
       [
        {
         "vi": "Li độ",
         "en": "Displacement"
        },
        {
         "vi": "x",
         "en": "x"
        },
        {
         "vi": "Toạ độ của vật, gốc toạ độ ở vị trí cân bằng",
         "en": "Position of the object, origin at the equilibrium position"
        },
        {
         "vi": "m, cm",
         "en": "m, cm"
        }
       ],
       [
        {
         "vi": "Biên độ",
         "en": "Amplitude"
        },
        {
         "vi": "A = xmax",
         "en": "A = xmax"
        },
        {
         "vi": "Độ dịch chuyển cực đại tính từ vị trí cân bằng",
         "en": "Maximum displacement from the equilibrium position"
        },
        {
         "vi": "m, cm",
         "en": "m, cm"
        }
       ],
       [
        {
         "vi": "Chu kì",
         "en": "Period"
        },
        {
         "vi": "T",
         "en": "T"
        },
        {
         "vi": "Thời gian thực hiện một dao động toàn phần",
         "en": "Time for one complete oscillation"
        },
        {
         "vi": "s",
         "en": "s"
        }
       ],
       [
        {
         "vi": "Tần số",
         "en": "Frequency"
        },
        {
         "vi": "f = 1/T",
         "en": "f = 1/T"
        },
        {
         "vi": "Số dao động thực hiện trong một giây",
         "en": "Number of oscillations per second"
        },
        {
         "vi": "Hz",
         "en": "Hz"
        }
       ],
       [
        {
         "vi": "Tần số góc",
         "en": "Angular frequency"
        },
        {
         "vi": "ω = 2πf = 2π/T",
         "en": "ω = 2πf = 2π/T"
        },
        {
         "vi": "Tốc độ biến thiên của pha (góc quay trong 1 s)",
         "en": "How fast the phase changes (angle turned per second)"
        },
        {
         "vi": "rad/s",
         "en": "rad/s"
        }
       ],
       [
        {
         "vi": "Pha ban đầu",
         "en": "Initial phase"
        },
        {
         "vi": "φ",
         "en": "φ"
        },
        {
         "vi": "Cho biết trạng thái của vật tại t = 0",
         "en": "Gives the state of the object at t = 0"
        },
        {
         "vi": "rad",
         "en": "rad"
        }
       ],
       [
        {
         "vi": "Pha tại t",
         "en": "Phase at t"
        },
        {
         "vi": "ωt + φ",
         "en": "ωt + φ"
        },
        {
         "vi": "Cho biết trạng thái của vật tại thời điểm t",
         "en": "Gives the state of the object at time t"
        },
        {
         "vi": "rad",
         "en": "rad"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Work in groups. Put the pieces into the table: symbol, definition and unit.",
     "Làm nhóm. Đặt các mảnh vào bảng: kí hiệu, định nghĩa và đơn vị."
    ],
    [
     "You have five minutes. Then two groups will present.",
     "Các em có năm phút. Sau đó hai nhóm trình bày."
    ]
   ],
   "hoiGV": [
    [
     "Which quantities do not depend on the time of observation?",
     "Những đại lượng nào không phụ thuộc thời điểm quan sát?",
     "A, T, f and ω – the characteristic quantities (A, T, f, ω – các đại lượng đặc trưng)."
    ],
    [
     "Read the unit of angular frequency in English.",
     "Đọc đơn vị của tần số góc bằng tiếng Anh.",
     "Radians per second."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four.",
     "Làm việc nhóm bốn bạn."
    ],
    [
     "Time's up. Stop writing, please.",
     "Hết giờ. Dừng bút."
    ]
   ],
   "tu": [
    [
     "symbol",
     "/ˈsɪmbl/",
     "kí hiệu"
    ],
    [
     "unit",
     "/ˈjuːnɪt/",
     "đơn vị"
    ],
    [
     "radian",
     "/ˈreɪdiən/",
     "radian (rad)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “LÀM VIỆC NHÓM – hoàn thành bảng các đại lượng đặc trưng (ghép các mảnh ghép vào bảng cho trước), 5 phút”. In các ô của cột 2–4 thành mảnh rời cho mỗi nhóm; trên slide, GV chỉ chiếu bảng đáp án sau khi nhóm báo cáo. Hàng tần số góc và pha học kĩ ở slide 11, 13 – lúc này cho nhóm ghép theo gợi ý trong SGK."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biên độ, chu kì, tần số, tần số góc",
    "en": "Period 1 · Activity 2.1. Amplitude, period, frequency and angular frequency"
   },
   "tieu": {
    "vi": "Câu hỏi: đọc đồ thị Hình 2.1",
    "en": "Question: read Figure 2.1"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai02/hinh-2-1.svg",
        "w": 800,
        "h": 360,
        "alt": "Đồ thị li độ x (m) theo thời gian t (s): đường cos bắt đầu ở x = 0,2 m, đi qua 0 tại t = 0,1 s, xuống −0,2 m tại 0,2 s, lặp lại sau mỗi 0,4 s đến 0,8 s",
        "chu": {
         "vi": "Hình 2.1 (vẽ lại): đồ thị dao động điều hoà của một vật.",
         "en": "Figure 2.1 (redrawn): the graph of an object in SHM."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Hãy xác định:** biên độ, chu kì, tần số của dao động; các thời điểm vật có li độ x = 0 và x = 0,1 m.",
         "en": "**Find:** the amplitude, period and frequency; the times when the displacement is x = 0 and x = 0.1 m."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Chu kì dao động của vật trong Hình 2.1 là",
          "en": "The period of the object in Figure 2.1 is"
         },
         "chon": [
          {
           "vi": "0,2 s.",
           "en": "0.2 s."
          },
          {
           "vi": "0,4 s.",
           "en": "0.4 s."
          },
          {
           "vi": "0,8 s.",
           "en": "0.8 s."
          },
          {
           "vi": "2,5 s.",
           "en": "2.5 s."
          }
         ],
         "dung": 1,
         "giai": {
          "vi": "Hai đỉnh liên tiếp ở t = 0 và t = 0,4 s → T = 0,4 s; A = 0,2 m; f = 1/T = 2,5 Hz. x = 0 tại t = 0,1; 0,3; 0,5; 0,7 s. x = 0,1 m tại t ≈ 0,067; 0,333; 0,467; 0,733 s.",
          "en": "Two neighbouring peaks are at t = 0 and t = 0.4 s → T = 0.4 s; A = 0.2 m; f = 1/T = 2.5 Hz. x = 0 at t = 0.1, 0.3, 0.5, 0.7 s. x = 0.1 m at t ≈ 0.067, 0.333, 0.467, 0.733 s."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Find the highest point of the graph. That gives the amplitude.",
     "Tìm điểm cao nhất của đồ thị. Đó là biên độ."
    ],
    [
     "The time between two neighbouring peaks is the period.",
     "Khoảng thời gian giữa hai đỉnh liên tiếp là chu kì."
    ],
    [
     "Where does the graph cross the time axis?",
     "Đồ thị cắt trục thời gian ở đâu?"
    ]
   ],
   "hoiGV": [
    [
     "What is the amplitude?",
     "Biên độ là bao nhiêu?",
     "0.2 m."
    ],
    [
     "When is the displacement zero?",
     "Khi nào li độ bằng 0?",
     "At 0.1 s, 0.3 s, 0.5 s and 0.7 s."
    ],
    [
     "How do you find the times when x = 0.1 m?",
     "Làm sao tìm thời điểm x = 0,1 m?",
     "Solve 0.2cos(5πt) = 0.1: 5πt = π/3, 5π/3, 7π/3, 11π/3 → t = 1/15, 1/3, 7/15, 11/15 s."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Read the graph carefully.",
     "Làm theo cặp. Đọc đồ thị cẩn thận."
    ]
   ],
   "tu": [
    [
     "peak",
     "/piːk/",
     "đỉnh"
    ],
    [
     "time axis",
     "/taɪm ˈæksɪs/",
     "trục thời gian"
    ],
    [
     "neighbouring",
     "/ˈneɪbərɪŋ/",
     "liên tiếp, kề nhau"
    ]
   ],
   "meo": "Câu hỏi đúng chữ SGK (dưới Hình 2.1). Bản chữ SGK chỉ đọc được các vạch x = ±0,1; ±0,2 m và t đến khoảng 0,8 s, hình mất nét → vẽ lại theo x = 0,2cos(5πt) m (A = 0,2 m, T = 0,4 s, f = 2,5 Hz, ω = 5π rad/s). THẦY ĐỐI CHIẾU Hình 2.1 SGK in: nếu đồ thị SGK không bắt đầu ở biên dương thì các thời điểm x = 0; 0,1 m khác đi. Với x = 0,1 m: lớp khá giải phương trình lượng giác (1/15 s ≈ 0,067 s; 1/3 s; 7/15 s; 11/15 s); lớp trung bình chỉ cần đọc gần đúng trên đồ thị."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biên độ, chu kì, tần số, tần số góc",
    "en": "Period 1 · Activity 2.1. Amplitude, period, frequency and angular frequency"
   },
   "tieu": {
    "vi": "3. Tần số góc",
    "en": "3. Angular frequency"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Sau mỗi chu kì, dao động lặp lại như cũ: x = A cos[ω(t + T)] = A cos(ωt).",
       "en": "After each period the motion repeats: x = A cos[ω(t + T)] = A cos(ωt)."
      },
      {
       "vi": "Hàm cos lặp lại sau 2π nên **ωT = 2π**.",
       "en": "The cosine function repeats every 2π, so **ωT = 2π**."
      },
      {
       "vi": "**ω = 2π/T = 2πf** (2.2). Đại lượng ω gọi là **tần số góc**, đơn vị rad/s.",
       "en": "**ω = 2π/T = 2πf** (2.2). ω is called the **angular frequency**; its unit is rad/s."
      },
      {
       "vi": "A, T, f, ω không phụ thuộc thời điểm quan sát → là các **đại lượng đặc trưng** của dao động điều hoà.",
       "en": "A, T, f and ω do not depend on the moment of observation → they are the **characteristic quantities** of SHM."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Từ Hình 2.1 (T = 0,4 s), tần số góc của dao động là",
       "en": "From Figure 2.1 (T = 0.4 s), the angular frequency is"
      },
      "chon": [
       {
        "vi": "2,5π rad/s.",
        "en": "2.5π rad/s."
       },
       {
        "vi": "5π rad/s.",
        "en": "5π rad/s."
       },
       {
        "vi": "0,8π rad/s.",
        "en": "0.8π rad/s."
       },
       {
        "vi": "10π rad/s.",
        "en": "10π rad/s."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "ω = 2π/T = 2π/0,4 = 5π rad/s ≈ 15,7 rad/s.",
       "en": "ω = 2π/T = 2π/0.4 = 5π rad/s ≈ 15.7 rad/s."
      }
     }
    }
   ],
   "giang": [
    [
     "After one period, the motion repeats. The cosine repeats every two pi.",
     "Sau một chu kì, dao động lặp lại. Hàm cos lặp lại sau mỗi 2π."
    ],
    [
     "So omega times T equals two pi. Omega equals two pi over T, or two pi f.",
     "Vậy ω nhân T bằng 2π. ω bằng 2π chia T, hay 2πf."
    ],
    [
     "Read it with me: omega equals two pi f.",
     "Đọc cùng thầy/cô: omega equals two pi f."
    ]
   ],
   "hoiGV": [
    [
     "An object oscillates at 5 Hz. What is its angular frequency?",
     "Vật dao động với tần số 5 Hz. Tần số góc là bao nhiêu?",
     "ω = 2π × 5 = 10π rad/s."
    ],
    [
     "Given x = 6cos(10πt) cm, find T and f.",
     "Cho x = 6cos(10πt) cm, tìm T và f.",
     "T = 2π/10π = 0.2 s; f = 5 Hz."
    ]
   ],
   "lenh": [
    [
     "Set your calculator to radians.",
     "Để máy tính ở chế độ radian."
    ]
   ],
   "tu": [
    [
     "angular frequency",
     "/ˈæŋɡjələ ˈfriːkwənsi/",
     "tần số góc"
    ],
    [
     "radians per second",
     "/ˈreɪdiənz pə ˈsekənd/",
     "rad/s"
    ],
    [
     "repeat",
     "/rɪˈpiːt/",
     "lặp lại"
    ]
   ],
   "meo": "Theo SGK (công thức 2.2 và câu hỏi “Từ Hình 2.1, hãy xác định tần số góc”) và PPT (mảnh ghép “Tần số góc – góc quay mà bán kính quét được trong 1 đơn vị thời gian”: ý này liên hệ chuyển động tròn đều ở Bài 1, nói thêm nếu lớp đã học). Câu hỏi GV lấy từ phần tự kiểm tra của trang tóm tắt (10π rad/s; 0,2 s; 5 Hz)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Luyện tập về chu kì, tần số, tần số góc",
    "en": "Period 1 · Activity 3.1. Practice: period, frequency and angular frequency"
   },
   "tieu": {
    "vi": "Vật ở đâu, đi theo chiều nào? Đã thực hiện bao nhiêu phần chu kì?",
    "en": "Where is the object, which way is it moving, and what fraction of a period has passed?"
   },
   "khoi": [
    {
     "hinh": "vl11-bai02/vi-tri-1-5.svg",
     "w": 800,
     "h": 360,
     "alt": "Một chu kì của đồ thị x = A cos(ωt) với 5 điểm đánh số: 1 ở x = A (t = 0), 2 ở x = 0 (T/4), 3 ở x = −A (T/2), 4 ở x = 0 (3T/4), 5 ở x = A (T)",
     "chu": {
      "vi": "Phiếu học tập 1 – Câu 2: các vị trí 1 → 5 trong một chu kì.",
      "en": "Worksheet 1 – Question 2: positions 1 → 5 in one period."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Vị trí",
        "en": "Position"
       },
       {
        "vi": "Vật ở đâu",
        "en": "Where"
       },
       {
        "vi": "Chiều chuyển động",
        "en": "Direction"
       },
       {
        "vi": "Đã thực hiện",
        "en": "Done so far"
       }
      ],
      "hang": [
       [
        {
         "vi": "1 (x = A)",
         "en": "1 (x = A)"
        },
        {
         "vi": "Biên dương",
         "en": "Positive extreme"
        },
        {
         "vi": "v = 0, bắt đầu đi về VTCB",
         "en": "v = 0, starts back towards equilibrium"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "2 (x = 0)",
         "en": "2 (x = 0)"
        },
        {
         "vi": "Vị trí cân bằng",
         "en": "Equilibrium"
        },
        {
         "vi": "Chiều âm",
         "en": "Negative direction"
        },
        {
         "vi": "¼ dao động = T/4",
         "en": "¼ oscillation = T/4"
        }
       ],
       [
        {
         "vi": "3 (x = −A)",
         "en": "3 (x = −A)"
        },
        {
         "vi": "Biên âm",
         "en": "Negative extreme"
        },
        {
         "vi": "v = 0, đổi chiều",
         "en": "v = 0, turns back"
        },
        {
         "vi": "½ dao động = T/2",
         "en": "½ oscillation = T/2"
        }
       ],
       [
        {
         "vi": "4 (x = 0)",
         "en": "4 (x = 0)"
        },
        {
         "vi": "Vị trí cân bằng",
         "en": "Equilibrium"
        },
        {
         "vi": "Chiều dương",
         "en": "Positive direction"
        },
        {
         "vi": "¾ dao động = 3T/4",
         "en": "¾ oscillation = 3T/4"
        }
       ],
       [
        {
         "vi": "5 (x = A)",
         "en": "5 (x = A)"
        },
        {
         "vi": "Biên dương",
         "en": "Positive extreme"
        },
        {
         "vi": "v = 0",
         "en": "v = 0"
        },
        {
         "vi": "1 dao động = T",
         "en": "1 oscillation = T"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "At position one, the object is at the positive extreme and starts to move back.",
     "Ở vị trí 1, vật ở biên dương và bắt đầu đi về."
    ],
    [
     "From one to two, it completes a quarter of an oscillation: a quarter of a period.",
     "Từ 1 đến 2, vật thực hiện một phần tư dao động: một phần tư chu kì."
    ],
    [
     "From one to five, it completes one full oscillation.",
     "Từ 1 đến 5, vật thực hiện tròn một dao động."
    ]
   ],
   "hoiGV": [
    [
     "At position four, which way is the object moving?",
     "Ở vị trí 4, vật đi theo chiều nào?",
     "In the positive direction (chiều dương) – the graph is going up."
    ],
    [
     "How long does it take to go from the equilibrium position to an extreme position?",
     "Đi từ VTCB ra biên mất bao lâu?",
     "A quarter of a period, T/4 (một phần tư chu kì)."
    ]
   ],
   "lenh": [
    [
     "Fill in Worksheet 1 on your own. Two minutes.",
     "Tự làm Phiếu học tập 1. Hai phút."
    ]
   ],
   "tu": [
    [
     "extreme position",
     "/ɪkˈstriːm pəˈzɪʃn/",
     "vị trí biên"
    ],
    [
     "quarter",
     "/ˈkwɔːtə(r)/",
     "một phần tư"
    ],
    [
     "direction",
     "/dəˈrekʃn/",
     "chiều, hướng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân — Theo PowerPoint của thầy, Phiếu học tập 1 – Câu 2 và phần “Hướng dẫn giải” (vị trí 1–5; ¼, ½, ¾, 1 chu kì) – giữ nguyên nội dung, hình vẽ lại. Mẹo: đồ thị đi lên → vật đi theo chiều dương; đi xuống → chiều âm. Hết tiết 1: dặn đọc trước mục II (pha ban đầu, độ lệch pha)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Pha ban đầu. Độ lệch pha",
    "en": "Period 2 · Activity 2.2. Initial phase. Phase difference"
   },
   "tieu": {
    "vi": "1. Pha ban đầu",
    "en": "1. Initial phase"
   },
   "khoi": [
    {
     "hinh": "vl11-bai02/hai-dao-dong.svg",
     "w": 800,
     "h": 380,
     "alt": "Hai đồ thị cos cùng biên độ, cùng chu kì: đường (1) liền nét bắt đầu ở x = A, đường (2) nét đứt bắt đầu ở x = 0 đi lên; đỉnh của (1) sớm hơn đỉnh của (2) một khoảng Δt = T/4",
     "chu": {
      "vi": "Hình 2.2 (vẽ lại): dao động 1 luôn đạt cực đại sớm hơn dao động 2 một khoảng T/4.",
      "en": "Figure 2.2 (redrawn): oscillation 1 always reaches its maximum T/4 earlier than oscillation 2."
     }
    },
    {
     "ds": [
      {
       "vi": "Lúc t = 0: vật 1 ở biên x = A và sẽ đi về VTCB → x₁ = A cos(ωt), **φ₁ = 0**; vật 2 ở VTCB và sẽ đi về phía x = A → x₂ = A cos(ωt − π/2), **φ₂ = −π/2**.",
       "en": "At t = 0: object 1 is at x = A and will move towards equilibrium → x₁ = A cos(ωt), **φ₁ = 0**; object 2 is at equilibrium and will move towards x = A → x₂ = A cos(ωt − π/2), **φ₂ = −π/2**."
      },
      {
       "vi": "**Pha ban đầu φ** cho biết tại thời điểm bắt đầu quan sát vật ở đâu và sẽ đi về phía nào; φ có giá trị từ −π đến π (rad). **Pha (ωt + φ)** cho biết trạng thái của vật tại thời điểm t.",
       "en": "**The initial phase φ** tells us where the object is and which way it will move when we start observing; φ is between −π and π (rad). **The phase (ωt + φ)** gives the state of the object at time t."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the two graphs. They have the same amplitude and the same period.",
     "Nhìn hai đồ thị. Chúng có cùng biên độ và cùng chu kì."
    ],
    [
     "At t equals zero, object one is at the top, but object two is at the equilibrium position, moving up.",
     "Lúc t = 0, vật 1 ở đỉnh, còn vật 2 ở VTCB và đang đi lên."
    ],
    [
     "The initial phase tells us where the object starts and which way it goes.",
     "Pha ban đầu cho biết vật bắt đầu ở đâu và đi về phía nào."
    ]
   ],
   "hoiGV": [
    [
     "Which object reaches its maximum first?",
     "Vật nào đạt cực đại trước?",
     "Object 1, a quarter of a period earlier (vật 1, sớm hơn T/4)."
    ],
    [
     "Does the phase change with time? Does the initial phase?",
     "Pha có thay đổi theo thời gian không? Pha ban đầu thì sao?",
     "The phase ωt + φ changes; the initial phase φ is constant (pha thay đổi; pha ban đầu không đổi)."
    ]
   ],
   "lenh": [
    [
     "Look at the screen and compare the two graphs.",
     "Nhìn màn hình và so sánh hai đồ thị."
    ]
   ],
   "tu": [
    [
     "initial phase",
     "/ɪˈnɪʃl feɪz/",
     "pha ban đầu"
    ],
    [
     "phase",
     "/feɪz/",
     "pha"
    ],
    [
     "state",
     "/steɪt/",
     "trạng thái"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): So sánh hai đồ thị; trao đổi cặp — Theo SGK mục II.1 (Hình 2.2, x₁ = A cos ωt với φ₁ = 0; x₂ = A cos(ωt − π/2) với φ₂ = −π/2; φ từ −π đến π) và PPT (“Pha ban đầu cho biết trạng thái của vật tại thời điểm t = 0”). Hình vẽ lại. Nhắc học sinh: hai đại lượng không phụ thuộc thời điểm quan sát của mục này là pha ban đầu và độ lệch pha."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Pha ban đầu. Độ lệch pha",
    "en": "Period 2 · Activity 2.2. Initial phase. Phase difference"
   },
   "tieu": {
    "vi": "Cách xác định pha ban đầu",
    "en": "How to find the initial phase"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai02/xac-dinh-pha.svg",
        "w": 800,
        "h": 360,
        "alt": "Đồ thị li độ x (cm) theo t (s), biên độ 4 cm, chu kì 2 s; tại t = 0 vật ở x = 0 và đồ thị đi xuống (mũi tên đỏ)",
        "chu": {
         "vi": "Phiếu học tập 2: tại t = 0 vật ở đâu, đi theo chiều nào? Tìm φ.",
         "en": "Worksheet 2: at t = 0, where is the object and which way does it move? Find φ."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Bước 1.** Từ đề bài hoặc đồ thị: lúc t = 0, x = ? và v > 0 hay v < 0?",
          "en": "**Step 1.** From the problem or the graph: at t = 0, x = ? Is v > 0 or v < 0?"
         },
         {
          "vi": "**Bước 2.** Thay vào phương trình: x(0) = A cos φ → cos φ = x(0)/A.",
          "en": "**Step 2.** Substitute: x(0) = A cos φ → cos φ = x(0)/A."
         },
         {
          "vi": "**Bước 3.** Chọn dấu: v > 0 thì φ < 0; v < 0 thì φ > 0.",
          "en": "**Step 3.** Choose the sign: if v > 0 then φ < 0; if v < 0 then φ > 0."
         },
         {
          "vi": "**Bước 4.** Kết luận giá trị φ (từ −π đến π).",
          "en": "**Step 4.** State the value of φ (between −π and π)."
         }
        ],
        "so": false
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Pha ban đầu của dao động trong hình là",
       "en": "The initial phase of the oscillation in the figure is"
      },
      "chon": [
       {
        "vi": "π/2 rad.",
        "en": "π/2 rad."
       },
       {
        "vi": "−π/2 rad.",
        "en": "−π/2 rad."
       },
       {
        "vi": "0.",
        "en": "0."
       },
       {
        "vi": "π rad.",
        "en": "π rad."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "t = 0: x = 0 → cos φ = 0; đồ thị đi xuống nên v < 0 → φ > 0 → φ = π/2. Phương trình: x = 4cos(πt + π/2) (cm) (A = 4 cm, T = 2 s, ω = π rad/s).",
       "en": "t = 0: x = 0 → cos φ = 0; the graph goes down, so v < 0 → φ > 0 → φ = π/2. Equation: x = 4cos(πt + π/2) (cm) (A = 4 cm, T = 2 s, ω = π rad/s)."
      }
     }
    }
   ],
   "giang": [
    [
     "Four steps: find x at t equals zero, find the direction, use cos phi, then choose the sign.",
     "Bốn bước: tìm x lúc t = 0, tìm chiều chuyển động, dùng cos φ, rồi chọn dấu."
    ],
    [
     "If the object moves in the positive direction, phi is negative. If it moves in the negative direction, phi is positive.",
     "Nếu vật đi theo chiều dương thì φ âm. Nếu đi theo chiều âm thì φ dương."
    ]
   ],
   "hoiGV": [
    [
     "At t = 0 an object is at x = −A. What is φ?",
     "Lúc t = 0 vật ở x = −A. φ bằng bao nhiêu?",
     "cos φ = −1 → φ = π."
    ],
    [
     "At t = 0 an object is at x = 0, moving in the positive direction. What is φ?",
     "Lúc t = 0 vật ở x = 0, đi theo chiều dương. φ bằng bao nhiêu?",
     "φ = −π/2."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Use the four steps.",
     "Làm nhóm. Dùng bốn bước."
    ]
   ],
   "tu": [
    [
     "substitute",
     "/ˈsʌbstɪtjuːt/",
     "thay vào"
    ],
    [
     "sign",
     "/saɪn/",
     "dấu"
    ],
    [
     "positive direction",
     "/ˈpɒzətɪv dəˈrekʃn/",
     "chiều dương"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: sơ đồ 4 bước “Cách xác định pha ban đầu” (tìm li độ tại t = 0; v > 0 hay v < 0; x = A cos φ; dùng vòng tròn lượng giác: v > 0 thì φ < 0, v < 0 thì φ > 0) và Phiếu học tập 2 Câu 1. Đồ thị của Phiếu 2 và Hình 2.3 SGK không đọc được số → vẽ đồ thị riêng x = 4cos(πt + π/2) cm. Câu hỏi SGK dưới Hình 2.3 (vị trí, hướng dịch chuyển lúc t = 0, pha ban đầu) làm tương tự với hình SGK. Bốn trường hợp đặc biệt: x₀ = A → 0; x₀ = −A → π; x₀ = 0, v < 0 → π/2; x₀ = 0, v > 0 → −π/2."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Pha ban đầu. Độ lệch pha",
    "en": "Period 2 · Activity 2.2. Initial phase. Phase difference"
   },
   "tieu": {
    "vi": "2. Độ lệch pha giữa hai dao động cùng chu kì",
    "en": "2. Phase difference of two oscillations with the same period"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hai dao động cùng chu kì nên cùng ω: pha của chúng là ωt + φ₁ và ωt + φ₂.",
       "en": "Two oscillations with the same period have the same ω: their phases are ωt + φ₁ and ωt + φ₂."
      },
      {
       "vi": "Độ lệch pha tại thời điểm t: (ωt + φ₁) − (ωt + φ₂) = **φ₁ − φ₂ = Δφ** – không phụ thuộc t.",
       "en": "Phase difference at time t: (ωt + φ₁) − (ωt + φ₂) = **φ₁ − φ₂ = Δφ** – it does not depend on t."
      },
      {
       "vi": "Độ lệch pha ứng với độ lệch thời gian Δt: **Δφ = 2πΔt/T**. Hình 2.2: Δt = T/4 → Δφ = π/2.",
       "en": "The phase difference matches the time lag Δt: **Δφ = 2πΔt/T**. Figure 2.2: Δt = T/4 → Δφ = π/2."
      },
      {
       "vi": "Trong khoa học và kĩ thuật, **độ lệch pha quan trọng hơn pha** vì nó không đổi, không phụ thuộc thời điểm quan sát.",
       "en": "In science and engineering, **the phase difference matters more than the phase**, because it is constant and does not depend on the moment of observation."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "(Câu hỏi 1 SGK) Đại lượng nào đặc trưng cho độ lệch về thời gian giữa hai dao động điều hoà cùng chu kì?",
       "en": "(Textbook question 1) Which quantity describes the time lag between two simple harmonic motions with the same period?"
      },
      "chon": [
       {
        "vi": "Li độ.",
        "en": "Displacement."
       },
       {
        "vi": "Pha.",
        "en": "Phase."
       },
       {
        "vi": "Pha ban đầu.",
        "en": "Initial phase."
       },
       {
        "vi": "Độ lệch pha.",
        "en": "Phase difference."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "D. Độ lệch pha Δφ = 2πΔt/T.",
       "en": "D. The phase difference Δφ = 2πΔt/T."
      }
     }
    }
   ],
   "giang": [
    [
     "Subtract the two phases. Omega t cancels out.",
     "Trừ hai pha cho nhau. ωt triệt tiêu."
    ],
    [
     "So the phase difference is always phi one minus phi two. It never changes.",
     "Vậy độ lệch pha luôn bằng φ₁ − φ₂. Nó không bao giờ đổi."
    ],
    [
     "A time lag of a quarter of a period means a phase difference of pi over two.",
     "Lệch nhau một phần tư chu kì nghĩa là lệch pha π/2."
    ]
   ],
   "hoiGV": [
    [
     "Two oscillations with T = 0.8 s are 0.2 s apart. What is their phase difference?",
     "Hai dao động T = 0,8 s lệch nhau 0,2 s. Độ lệch pha bằng bao nhiêu?",
     "Δφ = 2π × 0.2/0.8 = π/2."
    ],
    [
     "Can we compare the phases of two oscillations with different periods in this way?",
     "Có so sánh pha của hai dao động khác chu kì như vậy được không?",
     "No – then ωt does not cancel and the difference changes with time (không, khi đó ωt không triệt tiêu, độ lệch pha thay đổi)."
    ]
   ],
   "lenh": [
    [
     "Prove it in your group, then one student writes it on the board.",
     "Chứng minh trong nhóm, rồi một bạn viết lên bảng."
    ]
   ],
   "tu": [
    [
     "phase difference",
     "/feɪz ˈdɪfrəns/",
     "độ lệch pha"
    ],
    [
     "cancel out",
     "/ˈkænsl aʊt/",
     "triệt tiêu"
    ],
    [
     "time lag",
     "/taɪm læɡ/",
     "độ lệch thời gian"
    ]
   ],
   "meo": "Theo SGK mục II.2 và PPT, Phiếu học tập 3 – Câu 1 (chứng minh độ lệch pha giữa hai dao động cùng chu kì bằng độ lệch pha ban đầu; PPT có lời giải Δφt = ωt + φ₁ − ωt − φ₂ = Δφ). Đây cũng là câu hỏi 2 cuối bài SGK. Câu hỏi nhanh là câu hỏi 1 cuối bài SGK. PPT ghi “Thời gian Δt” cạnh đồ thị – công thức Δφ = 2πΔt/T bổ sung để học sinh dùng khi đọc đồ thị."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Pha ban đầu. Độ lệch pha",
    "en": "Period 2 · Activity 2.2. Initial phase. Phase difference"
   },
   "tieu": {
    "vi": "Sớm pha, trễ pha, cùng pha, ngược pha",
    "en": "Leading, lagging, in phase, in antiphase"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai02/cung-nguoc-pha.svg",
        "w": 800,
        "h": 420,
        "alt": "Hai khung đồ thị: a) hai đường cos khác biên độ cùng lên cùng xuống (cùng pha); b) hai đường cos khác biên độ, đường này lên thì đường kia xuống (ngược pha)",
        "chu": {
         "vi": "Hình 2.4 (vẽ lại): a) hai dao động cùng pha; b) hai dao động ngược pha.",
         "en": "Figure 2.4 (redrawn): a) two oscillations in phase; b) two oscillations in antiphase."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "So sánh φ₁, φ₂",
           "en": "Compare φ₁, φ₂"
          },
          {
           "vi": "Kết luận",
           "en": "Conclusion"
          }
         ],
         "hang": [
          [
           {
            "vi": "φ₁ > φ₂",
            "en": "φ₁ > φ₂"
           },
           {
            "vi": "Dao động 1 **sớm pha** hơn dao động 2",
            "en": "Oscillation 1 **leads** oscillation 2"
           }
          ],
          [
           {
            "vi": "φ₁ < φ₂",
            "en": "φ₁ < φ₂"
           },
           {
            "vi": "Dao động 1 **trễ pha** hơn dao động 2",
            "en": "Oscillation 1 **lags behind** oscillation 2"
           }
          ],
          [
           {
            "vi": "φ₁ = φ₂ (Δφ = 2kπ)",
            "en": "φ₁ = φ₂ (Δφ = 2kπ)"
           },
           {
            "vi": "Hai dao động **cùng (đồng) pha**",
            "en": "The oscillations are **in phase**"
           }
          ],
          [
           {
            "vi": "φ₁ = φ₂ ± π (Δφ = (2k + 1)π)",
            "en": "φ₁ = φ₂ ± π (Δφ = (2k + 1)π)"
           },
           {
            "vi": "Hai dao động **ngược pha**",
            "en": "The oscillations are **in antiphase**"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Cùng pha: li độ luôn cùng dấu, cùng qua VTCB, cùng tới biên (dù biên độ khác nhau). Ngược pha: vật này ở +A thì vật kia ở −A.",
         "en": "In phase: the displacements always have the same sign; they pass equilibrium and reach the extremes together (even with different amplitudes). In antiphase: when one is at +A, the other is at −A."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "If phi one is bigger than phi two, oscillation one leads.",
     "Nếu φ₁ lớn hơn φ₂ thì dao động 1 sớm pha."
    ],
    [
     "In phase: they move together. In antiphase: they always move in opposite directions.",
     "Cùng pha: chúng chuyển động cùng nhau. Ngược pha: chúng luôn chuyển động ngược chiều nhau."
    ],
    [
     "The amplitudes can be different. Phase is about timing, not size.",
     "Biên độ có thể khác nhau. Pha nói về thời điểm, không phải độ lớn."
    ]
   ],
   "hoiGV": [
    [
     "x₁ = 4cos(2πt + π/6) cm and x₂ = 5cos(2πt + 2π/3) cm. Which leads, and by how much?",
     "x₁ = 4cos(2πt + π/6) cm, x₂ = 5cos(2πt + 2π/3) cm. Dao động nào sớm pha, sớm bao nhiêu?",
     "x₂ leads by 2π/3 − π/6 = π/2 (x₂ sớm pha π/2)."
    ],
    [
     "Two initial phases are π/4 and −3π/4. In phase or in antiphase?",
     "Hai pha ban đầu π/4 và −3π/4. Cùng pha hay ngược pha?",
     "Δφ = π → in antiphase (ngược pha)."
    ]
   ],
   "lenh": [
    [
     "Complete Worksheet 3, question 2.",
     "Hoàn thành Phiếu học tập 3, câu 2."
    ]
   ],
   "tu": [
    [
     "lead",
     "/liːd/",
     "sớm (pha)"
    ],
    [
     "lag behind",
     "/læɡ bɪˈhaɪnd/",
     "trễ (pha)"
    ],
    [
     "in antiphase",
     "/ɪn ˈæntifeɪz/",
     "ngược pha"
    ],
    [
     "in phase",
     "/ɪn feɪz/",
     "cùng pha"
    ]
   ],
   "meo": "Theo SGK (bốn trường hợp, Hình 2.4) và PPT Phiếu học tập 3 – Câu 2 (a–d có đáp án) và Câu 4 (hai dao động cùng chu kì khác biên độ vẫn cùng pha: tại t₁ cùng qua VTCB theo chiều dương, tại t₂ cùng ở x = +A). Câu hỏi GV lấy theo ví dụ của trang tóm tắt (π/2) và câu 4 tự kiểm tra (π/4 và −3π/4 → ngược pha). Trường hợp vuông pha (Δφ = π/2) chỉ nhắc thêm, SGK không nêu tên."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Pha ban đầu. Độ lệch pha",
    "en": "Period 2 · Activity 2.2. Initial phase. Phase difference"
   },
   "tieu": {
    "vi": "Con lắc nào sớm pha hơn?",
    "en": "Which pendulum leads?"
   },
   "khoi": [
    {
     "hinh": "vl11-bai02/hai-con-lac.svg",
     "w": 800,
     "h": 380,
     "alt": "Hai con lắc đơn cùng tần số: a) con lắc 1 ở vị trí biên bên phải; b) con lắc 2 ở vị trí cân bằng, mũi tên chỉ hướng chuyển động sang phải",
     "chu": {
      "vi": "Hình 2.5 (vẽ lại): vị trí của hai con lắc tại cùng một thời điểm.",
      "en": "Figure 2.5 (redrawn): the positions of two pendulums at the same moment."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai con lắc cùng tần số. Dao động của con lắc nào sớm pha hơn và sớm hơn bao nhiêu?",
       "en": "The two pendulums have the same frequency. Which one leads, and by how much?"
      },
      "chon": [
       {
        "vi": "Con lắc 1 sớm pha hơn π/2 (T/4).",
        "en": "Pendulum 1 leads by π/2 (T/4)."
       },
       {
        "vi": "Con lắc 2 sớm pha hơn π/2 (T/4).",
        "en": "Pendulum 2 leads by π/2 (T/4)."
       },
       {
        "vi": "Hai con lắc cùng pha.",
        "en": "They are in phase."
       },
       {
        "vi": "Hai con lắc ngược pha.",
        "en": "They are in antiphase."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Con lắc 2 đang ở VTCB đi về biên phải, sau T/4 mới tới biên – nơi con lắc 1 đang ở. Vậy con lắc 1 sớm hơn T/4, tức sớm pha Δφ = 2π · (T/4)/T = π/2.",
       "en": "Pendulum 2 is at equilibrium moving to the right extreme; it gets there after T/4, where pendulum 1 is now. So pendulum 1 is T/4 ahead: it leads by Δφ = 2π × (T/4)/T = π/2."
      }
     }
    }
   ],
   "giang": [
    [
     "Pendulum one is at the extreme position. Pendulum two is at the equilibrium position, moving towards that extreme.",
     "Con lắc 1 ở vị trí biên. Con lắc 2 ở VTCB, đang đi về phía biên đó."
    ],
    [
     "Pendulum two needs a quarter of a period to get there. So pendulum one leads by pi over two.",
     "Con lắc 2 cần một phần tư chu kì để tới đó. Vậy con lắc 1 sớm pha π/2."
    ]
   ],
   "hoiGV": [
    [
     "If pendulum two moved to the left instead, which one would lead?",
     "Nếu con lắc 2 đi sang trái thì con lắc nào sớm pha?",
     "Pendulum 2 would reach the left extreme after T/4 and the right one after 3T/4, so pendulum 1 would lag behind by π/2 (con lắc 1 trễ pha π/2)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner, then vote.",
     "Thảo luận với bạn rồi biểu quyết."
    ]
   ],
   "tu": [
    [
     "pendulum",
     "/ˈpendjələm/",
     "con lắc"
    ],
    [
     "ahead of",
     "/əˈhed əv/",
     "đi trước, sớm hơn"
    ]
   ],
   "meo": "Theo SGK (câu hỏi dưới Hình 2.5) và PPT Phiếu học tập 3 – Câu 5. Hình SGK không đọc được hướng mũi tên → bài giảng vẽ con lắc 2 đi về phía biên mà con lắc 1 đang ở, đáp án con lắc 1 sớm pha π/2. THẦY XEM LẠI hướng chuyển động trong Hình 2.5 SGK in; câu hỏi GV xét trường hợp ngược lại. Có thể minh hoạ bằng hai con lắc thật thả lệch nhau."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Pha ban đầu. Độ lệch pha",
    "en": "Period 2 · Activity 2.2. Initial phase. Phase difference"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: đọc A, T trên đồ thị và quan sát hai con lắc lệch pha",
    "en": "Virtual lab: read A and T from a graph and watch two pendulums out of phase"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Con lắc lò xo – đồ thị li độ theo thời gian (Walter Fendt)",
          "en": "Spring pendulum – displacement–time graph (Walter Fendt)"
         },
         "url": "https://www.walter-fendt.de/html5/phen/springpendulum_en.htm",
         "nguon": "Walter Fendt – Physics Apps (HTML5), miễn phí, giấy phép CC BY-NC-SA",
         "kiem": "14/12/2026: mở bằng trình duyệt, tiêu đề trang “Spring pendulum”, có nút Start, Slow motion, chọn Elongation",
         "ds": [
          {
           "vi": "Chọn Elongation (li độ), bấm Start; quan sát đồ thị dạng cos.",
           "en": "Choose Elongation and press Start; watch the cosine-shaped graph."
          },
          {
           "vi": "Đọc biên độ A và chu kì T trên đồ thị; tính f = 1/T và ω = 2π/T.",
           "en": "Read the amplitude A and the period T on the graph; work out f = 1/T and ω = 2π/T."
          },
          {
           "vi": "Đổi Amplitude: T có đổi không? Đổi khối lượng (Mass): T thay đổi thế nào?",
           "en": "Change the amplitude: does T change? Change the mass: how does T change?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Con lắc – hai con lắc dao động lệch pha (PhET, tiếng Việt)",
          "en": "Pendulum Lab – two pendulums out of phase (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab_all.html?locale=vi",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "14/12/2026: mở bằng trình duyệt, tiêu đề trang “Con lắc” (bản tiếng Việt)",
         "ds": [
          {
           "vi": "Màn hình Phòng thí nghiệm: bật 2 con lắc cùng chiều dài, cùng khối lượng.",
           "en": "Lab screen: show 2 pendulums with the same length and mass."
          },
          {
           "vi": "Kéo con lắc 1 ra biên, con lắc 2 để gần VTCB rồi thả cùng lúc: hai con lắc cùng chu kì nhưng lệch pha.",
           "en": "Pull pendulum 1 to an extreme and leave pendulum 2 near equilibrium, then release: same period, but out of phase."
          },
          {
           "vi": "Kéo hai con lắc ra hai bên đối xứng rồi thả: quan sát hai dao động ngược pha.",
           "en": "Pull them to opposite sides by the same angle and release: watch two oscillations in antiphase."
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
     "Let's use a simulation. Press Start and look at the graph.",
     "Cùng dùng mô phỏng. Bấm Start và nhìn đồ thị."
    ],
    [
     "Read the amplitude and the period. Does the period change when the amplitude changes?",
     "Đọc biên độ và chu kì. Chu kì có đổi khi biên độ đổi không?"
    ],
    [
     "Now look at two pendulums. Do they move together or one after the other?",
     "Giờ quan sát hai con lắc. Chúng chuyển động cùng nhau hay lần lượt?"
    ]
   ],
   "hoiGV": [
    [
     "Does the period depend on the amplitude?",
     "Chu kì có phụ thuộc biên độ không?",
     "No, the period stays the same (không, chu kì không đổi)."
    ],
    [
     "Two pendulums are released from opposite sides. What is their phase difference?",
     "Hai con lắc thả từ hai phía đối xứng. Độ lệch pha bằng bao nhiêu?",
     "π – they are in antiphase (π – ngược pha)."
    ]
   ],
   "lenh": [
    [
     "Pause the simulation and read the values.",
     "Tạm dừng mô phỏng và đọc giá trị."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả"
    ],
    [
     "slow motion",
     "/sləʊ ˈməʊʃn/",
     "chuyển động chậm"
    ]
   ],
   "meo": "Phần thêm (cần mạng), có thể bỏ khi thiếu giờ hoặc giao học sinh tự làm ở nhà. Cả hai liên kết đã mở thử 14/12/2026. Walter Fendt có đồ thị li độ – thời gian để đọc A, T (bổ sung cho “đồ thị tạo ra bằng thí nghiệm” của yêu cầu cần đạt). PhET Con lắc có bản tiếng Việt, hai con lắc thả lệch nhau cho thấy độ lệch pha; con lắc đơn biên độ nhỏ mới gần đúng dao động điều hoà – dặn kéo góc nhỏ (≤ 10°). Không dùng video bài giảng của người khác."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập đọc đồ thị, độ lệch pha",
    "en": "Period 2 · Activity 3.2. Practice: reading graphs and phase difference"
   },
   "tieu": {
    "vi": "Ví dụ 1: Từ đồ thị viết phương trình dao động",
    "en": "Example 1: From a graph to the equation"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai02/vi-du-1.svg",
        "w": 800,
        "h": 360,
        "alt": "Đồ thị li độ x (cm) theo t (s): đường cos bắt đầu ở x = 20 cm, xuống −20 cm tại t = 1 s, trở lại 20 cm tại t = 2 s, kéo dài đến 3,5 s",
        "chu": {
         "vi": "Hình 2.6 (vẽ lại): đồ thị li độ – thời gian của Ví dụ 1.",
         "en": "Figure 2.6 (redrawn): the displacement–time graph of Example 1."
        }
       },
       {
        "p": {
         "vi": "a) Xác định biên độ, chu kì, tần số, tần số góc, pha ban đầu và viết phương trình dao động. b) Xác định pha của dao động tại t = 2,5 s.",
         "en": "a) Find the amplitude, period, frequency, angular frequency and initial phase, and write the equation. b) Find the phase at t = 2.5 s."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Biên độ A = 20 cm; chu kì T = 2,0 s; tần số f = 1/T = 0,5 Hz.",
          "en": "Amplitude A = 20 cm; period T = 2.0 s; frequency f = 1/T = 0.5 Hz."
         },
         {
          "vi": "Tần số góc ω = 2π/T = 2πf = π rad/s.",
          "en": "Angular frequency ω = 2π/T = 2πf = π rad/s."
         },
         {
          "vi": "t = 0: x = A → cos φ = 1 → φ = 0. Phương trình: **x = 20cos(πt) (cm)**.",
          "en": "t = 0: x = A → cos φ = 1 → φ = 0. Equation: **x = 20cos(πt) (cm)**."
         },
         {
          "vi": "b) Pha dao động: πt; tại t = 2,5 s: **π · 2,5 = 2,5π rad**.",
          "en": "b) The phase is πt; at t = 2.5 s: **π × 2.5 = 2.5π rad**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Step one: read A and T from the graph.",
     "Bước một: đọc A và T trên đồ thị."
    ],
    [
     "Step two: work out f and omega.",
     "Bước hai: tính f và ω."
    ],
    [
     "Step three: at t equals zero the object is at the top, so phi equals zero.",
     "Bước ba: lúc t = 0 vật ở đỉnh, nên φ = 0."
    ]
   ],
   "hoiGV": [
    [
     "Where is the object at t = 2.5 s?",
     "Lúc t = 2,5 s vật ở đâu?",
     "Phase 2.5π ≡ π/2: x = 0, moving in the negative direction (ở VTCB, đi theo chiều âm)."
    ],
    [
     "Can you read the equation aloud?",
     "Em đọc phương trình được không?",
     "x equals twenty cos pi t centimetres."
    ]
   ],
   "lenh": [
    [
     "One student, come and solve it on the board.",
     "Một em lên bảng giải."
    ]
   ],
   "tu": [
    [
     "worked example",
     "/wɜːkt ɪɡˈzɑːmpl/",
     "bài tập ví dụ"
    ],
    [
     "read off",
     "/riːd ɒf/",
     "đọc (giá trị) từ đồ thị"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Cá nhân rồi trao đổi cặp — Đúng Ví dụ 1 SGK (Hình 2.6, đáp số SGK: A = 20 cm, T = 2,0 s, f = 0,5 Hz, ω = π rad/s, φ = 0, x = 20cos(πt) cm, pha tại 2,5 s là 2,5π rad) và PPT Phiếu học tập 4 – Câu 2. Hình vẽ lại theo đáp số. Đã tính lại: đúng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập đọc đồ thị, độ lệch pha",
    "en": "Period 2 · Activity 3.2. Practice: reading graphs and phase difference"
   },
   "tieu": {
    "vi": "Ví dụ 2: Hai vật dao động cùng tần số, lệch pha",
    "en": "Example 2: Two objects with the same frequency, out of phase"
   },
   "khoi": [
    {
     "hinh": "vl11-bai02/vi-du-2.svg",
     "w": 800,
     "h": 360,
     "alt": "Hai đồ thị cos cùng biên độ: vật A (liền) đạt cực đại tại điểm mà vật B (nét đứt) đang ở x = 0; một phần tư chu kì sau B mới đạt cực đại, lúc đó A ở x = 0",
     "chu": {
      "vi": "Hình 2.7 (vẽ lại): đồ thị li độ – thời gian của hai vật A và B.",
      "en": "Figure 2.7 (redrawn): displacement–time graphs of objects A and B."
     }
    },
    {
     "ds": [
      {
       "vi": "a) Li độ của B khi A cực đại? → x_B = 0.  b) Li độ của A khi B cực đại? → x_A = 0.",
       "en": "a) B's displacement when A is at maximum? → x_B = 0.  b) A's displacement when B is at maximum? → x_A = 0."
      },
      {
       "vi": "c) Vật nào đạt cực đại trước? → Vật A.",
       "en": "c) Which reaches maximum first? → Object A."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "d) Độ lệch pha giữa dao động của vật A so với vật B là",
       "en": "d) The phase difference of A relative to B is"
      },
      "chon": [
       {
        "vi": "A sớm pha π/2 so với B.",
        "en": "A leads B by π/2."
       },
       {
        "vi": "A trễ pha π/2 so với B.",
        "en": "A lags behind B by π/2."
       },
       {
        "vi": "A ngược pha với B.",
        "en": "A and B are in antiphase."
       },
       {
        "vi": "A cùng pha với B.",
        "en": "A and B are in phase."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A đạt cực đại sớm hơn B một khoảng T/4 → Δφ = 2π · (T/4)/T = π/2: dao động A sớm pha π/2 so với B.",
       "en": "A reaches its maximum T/4 before B → Δφ = 2π × (T/4)/T = π/2: A leads B by π/2."
      }
     }
    }
   ],
   "giang": [
    [
     "When A is at the top, where is B?",
     "Khi A ở đỉnh, B ở đâu?"
    ],
    [
     "A reaches its maximum a quarter of a period before B. So A leads B by pi over two.",
     "A đạt cực đại sớm hơn B một phần tư chu kì. Vậy A sớm pha π/2 so với B."
    ]
   ],
   "hoiGV": [
    [
     "How do we turn a time lag into a phase difference?",
     "Đổi độ lệch thời gian sang độ lệch pha thế nào?",
     "Δφ = 2πΔt/T."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Answer a, b, c and d.",
     "Làm theo cặp. Trả lời a, b, c, d."
    ]
   ],
   "tu": [
    [
     "relative to",
     "/ˈrelətɪv tə/",
     "so với"
    ],
    [
     "maximum",
     "/ˈmæksɪməm/",
     "cực đại"
    ]
   ],
   "meo": "Đúng Ví dụ 2 SGK (Hình 2.7, t tính bằng ms; đáp án SGK: a) x_B = 0, b) x_A = 0, c) A cực đại trước, d) A sớm pha π/2 so với B) và PPT Phiếu học tập 4 – Câu 3 (độ lệch thời gian Δt). Bản chữ không đọc được số trên trục t của Hình 2.7 → hình vẽ lại chỉ thể hiện quan hệ pha, không ghi số."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập đọc đồ thị, độ lệch pha",
    "en": "Period 2 · Activity 3.2. Practice: reading graphs and phase difference"
   },
   "tieu": {
    "vi": "Mô hình AI nào đáng tin? Kiểm tra bằng dữ liệu cảm biến",
    "en": "Which AI model can we trust? Check it with sensor data"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một cảm biến ghi li độ của quả nặng con lắc lò xo mỗi 0,1 s. Hai công cụ AI “khớp” dữ liệu và đưa ra hai mô hình: **A: x = 5cos(5πt)** (cm) và **B: x = 5cos(10πt)** (cm).",
      "en": "A sensor records the displacement of a mass on a spring every 0.1 s. Two AI tools “fit” the data and give two models: **A: x = 5cos(5πt)** (cm) and **B: x = 5cos(10πt)** (cm)."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "x đo (cm)",
        "en": "Measured x (cm)"
       },
       {
        "vi": "Mô hình A (cm)",
        "en": "Model A (cm)"
       },
       {
        "vi": "Mô hình B (cm)",
        "en": "Model B (cm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "5,0",
         "en": "5.0"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "5",
         "en": "5"
        }
       ],
       [
        {
         "vi": "0,1",
         "en": "0.1"
        },
        {
         "vi": "0,1",
         "en": "0.1"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "−5",
         "en": "−5"
        }
       ],
       [
        {
         "vi": "0,2",
         "en": "0.2"
        },
        {
         "vi": "−4,9",
         "en": "−4.9"
        },
        {
         "vi": "−5",
         "en": "−5"
        },
        {
         "vi": "5",
         "en": "5"
        }
       ],
       [
        {
         "vi": "0,3",
         "en": "0.3"
        },
        {
         "vi": "−0,2",
         "en": "−0.2"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "−5",
         "en": "−5"
        }
       ],
       [
        {
         "vi": "0,4",
         "en": "0.4"
        },
        {
         "vi": "5,0",
         "en": "5.0"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "5",
         "en": "5"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**1.2.NC1b – NLc:** Mô hình nào khớp dữ liệu? Vì sao chỉ kiểm tra tại t = 0 và t = 0,4 s thì dễ bị “lừa”?",
       "en": "**1.2.NC1b – NLc:** Which model fits the data? Why can checking only t = 0 and t = 0.4 s fool us?"
      },
      {
       "vi": "Từ mô hình đúng: tìm A, T, f, φ; dự báo li độ tại t = 0,65 s.",
       "en": "From the correct model: find A, T, f and φ; predict the displacement at t = 0.65 s."
      },
      {
       "vi": "**2.4.NC1a – NLb:** Đăng kết luận của nhóm lên Padlet/Google Docs (hoặc giấy), ghi rõ “có dùng mô hình AI, đã kiểm tra bằng số đo”. **5.4.NC1a:** Em còn yếu ở khâu nào: đọc đồ thị, đọc bảng số, hay kiểm tra kết quả AI?",
       "en": "**2.4.NC1a – NLb:** Post your group's conclusion on Padlet/Google Docs (or paper) and write “an AI model was used and checked against the measurements”. **5.4.NC1a:** Which step is still hard for you: reading graphs, reading data tables or checking AI results?"
      }
     ]
    }
   ],
   "giang": [
    [
     "Compare each model with the measured values, row by row.",
     "So sánh từng mô hình với giá trị đo, từng dòng một."
    ],
    [
     "Model B agrees at t equals zero and 0.4 seconds, but not at the other times.",
     "Mô hình B khớp ở t = 0 và 0,4 s, nhưng không khớp ở các thời điểm khác."
    ],
    [
     "An AI model is reliable only when it agrees with all the data.",
     "Mô hình AI chỉ đáng tin khi khớp với toàn bộ dữ liệu."
    ]
   ],
   "hoiGV": [
    [
     "Which model fits the data?",
     "Mô hình nào khớp dữ liệu?",
     "Model A: T = 0.4 s, f = 2.5 Hz, φ = 0. Model B has T = 0.2 s – wrong (mô hình B có chu kì 0,2 s – sai)."
    ],
    [
     "What is x at t = 0.65 s according to model A?",
     "Theo mô hình A, x tại t = 0,65 s bằng bao nhiêu?",
     "x = 5cos(3.25π) = 5cos(1.25π) ≈ −3.54 cm."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Post your answer on the class Padlet.",
     "Làm nhóm bốn. Đăng câu trả lời lên Padlet của lớp."
    ]
   ],
   "tu": [
    [
     "fit",
     "/fɪt/",
     "khớp (dữ liệu)"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự báo"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ]
   ],
   "meo": "Hoạt động năng lực số và AI theo Phụ lục III (1.2.NC1b, 2.4.NC1a, 5.4.NC1a; NLc, NLb), làm được khi không có mạng: in bảng số liệu, học sinh tính bằng máy tính cầm tay, viết kết luận trên giấy. Số liệu “đo” là số tự soạn (gần x = 5cos(5πt) cm, có sai lệch nhỏ như phép đo thật). Mô hình B chỉ trùng số đo ở t = 0 và 0,4 s (tại t = 0,2 s B cho +5 cm còn số đo −4,9 cm). Bài học: chỉ kiểm vài điểm (nhất là các điểm cách nhau đúng một chu kì của mô hình) có thể bị đánh lừa – cần kiểm toàn bộ dữ liệu. Đáp số: mô hình A, A = 5 cm, T = 0,4 s, f = 2,5 Hz, φ = 0; x(0,65 s) ≈ −3,54 cm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập đọc đồ thị, độ lệch pha",
    "en": "Period 2 · Activity 3.2. Practice: reading graphs and phase difference"
   },
   "tieu": {
    "vi": "Đúng hay sai?",
    "en": "True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 20,
      "cau": [
       {
        "vi": "Chu kì là số dao động vật thực hiện được trong một giây.",
        "en": "The period is the number of oscillations the object makes in one second.",
        "dung": false,
        "giai": {
         "vi": "Sai: đó là tần số. Chu kì là thời gian thực hiện một dao động toàn phần.",
         "en": "False: that is the frequency. The period is the time for one complete oscillation."
        }
       },
       {
        "vi": "Tần số góc ω = 2πf = 2π/T, đơn vị rad/s.",
        "en": "Angular frequency ω = 2πf = 2π/T, in rad/s.",
        "dung": true,
        "giai": {
         "vi": "Đúng: công thức (2.2) SGK.",
         "en": "True: formula (2.2) in the textbook."
        }
       },
       {
        "vi": "Biên độ của dao động điều hoà thay đổi theo thời điểm quan sát.",
        "en": "The amplitude of SHM depends on the moment of observation.",
        "dung": false,
        "giai": {
         "vi": "Sai: A, T, f, ω là đại lượng đặc trưng, không phụ thuộc thời điểm quan sát.",
         "en": "False: A, T, f and ω are characteristic quantities; they do not depend on the moment of observation."
        }
       },
       {
        "vi": "Pha ban đầu cho biết lúc t = 0 vật ở đâu và đi về phía nào.",
        "en": "The initial phase tells us where the object is and which way it moves at t = 0.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Độ lệch pha giữa hai dao động cùng chu kì thay đổi theo thời gian.",
        "en": "The phase difference between two oscillations with the same period changes with time.",
        "dung": false,
        "giai": {
         "vi": "Sai: Δφ = φ₁ − φ₂ không đổi.",
         "en": "False: Δφ = φ₁ − φ₂ is constant."
        }
       },
       {
        "vi": "Hai dao động có độ lệch pha π là hai dao động ngược pha.",
        "en": "Two oscillations with a phase difference of π are in antiphase.",
        "dung": true,
        "giai": {
         "vi": "Đúng: Δφ = (2k + 1)π → ngược pha.",
         "en": "True: Δφ = (2k + 1)π → antiphase."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "True or false? You have twenty seconds for each statement.",
     "Đúng hay sai? Mỗi câu các em có hai mươi giây."
    ],
    [
     "Explain in English to get two points.",
     "Giải thích bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Why is the first statement false?",
     "Vì sao câu đầu sai?",
     "It describes frequency, not period (đó là tần số, không phải chu kì)."
    ]
   ],
   "lenh": [
    [
     "Show me your True or False cards.",
     "Giơ thẻ Đúng hoặc Sai."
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
     "statement",
     "/ˈsteɪtmənt/",
     "phát biểu"
    ]
   ],
   "meo": "Trò chơi luyện tập theo kết cấu bài, ý lấy từ “Em đã học” SGK và PPT Phiếu học tập 3. Sai lầm hay gặp: nhầm chu kì với tần số; nghĩ độ lệch pha thay đổi theo thời gian."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập đọc đồ thị, độ lệch pha",
    "en": "Period 2 · Activity 3.2. Practice: reading graphs and phase difference"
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
         "vi": "Vật thực hiện 30 dao động toàn phần trong 15 s. Tính chu kì, tần số, tần số góc.",
         "en": "An object makes 30 complete oscillations in 15 s. Find the period, frequency and angular frequency."
        },
        "dap": {
         "vi": "T = 15/30 = 0,5 s; f = 2 Hz; ω = 2πf = 4π rad/s.",
         "en": "T = 15/30 = 0.5 s; f = 2 Hz; ω = 2πf = 4π rad/s."
        }
       },
       {
        "cau": {
         "vi": "(Luyện tập 1 SGK) A = 10 cm, f = 5 Hz, lúc t = 0 vật ở biên x = 10 cm. Tìm T, ω, φ và viết phương trình.",
         "en": "(Textbook practice 1) A = 10 cm, f = 5 Hz; at t = 0 the object is at x = 10 cm. Find T, ω and φ and write the equation."
        },
        "dap": {
         "vi": "T = 1/f = 0,2 s; ω = 2πf = 10π rad/s; cos φ = 1 → φ = 0; x = 10cos(10πt) (cm).",
         "en": "T = 1/f = 0.2 s; ω = 2πf = 10π rad/s; cos φ = 1 → φ = 0; x = 10cos(10πt) (cm)."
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
         "vi": "(Phiếu học tập 4) x₁ = 10cos(100πt − π) (cm), x₂ = 10cos(100πt + π) (cm). Độ lệch pha có độ lớn bao nhiêu? Hai dao động có quan hệ thế nào?",
         "en": "(Worksheet 4) x₁ = 10cos(100πt − π) (cm), x₂ = 10cos(100πt + π) (cm). What is the size of the phase difference? How are they related?"
        },
        "dap": {
         "vi": "Δφ = π − (−π) = 2π → hai dao động cùng pha (pha ban đầu −π và π cùng một trạng thái: x = −10 cm).",
         "en": "Δφ = π − (−π) = 2π → the oscillations are in phase (initial phases −π and π give the same state: x = −10 cm)."
        }
       },
       {
        "cau": {
         "vi": "(Luyện tập 2 SGK) Con lắc 1: x₁ = 20cos(20πt + φ₁) (cm). Con lắc 2 cùng biên độ, tần số nhưng lệch về thời gian một phần tư chu kì. Viết phương trình con lắc 2.",
         "en": "(Textbook practice 2) Pendulum 1: x₁ = 20cos(20πt + φ₁) (cm). Pendulum 2 has the same amplitude and frequency but is a quarter of a period apart in time. Write its equation."
        },
        "dap": {
         "vi": "Δφ = 2π · (T/4)/T = π/2 → x₂ = 20cos(20πt + φ₁ − π/2) (cm) nếu con lắc 2 trễ hơn, hoặc x₂ = 20cos(20πt + φ₁ + π/2) (cm) nếu sớm hơn.",
         "en": "Δφ = 2π × (T/4)/T = π/2 → x₂ = 20cos(20πt + φ₁ − π/2) (cm) if pendulum 2 lags, or x₂ = 20cos(20πt + φ₁ + π/2) (cm) if it leads."
        }
       },
       {
        "cau": {
         "vi": "x = 6cos(4πt − π/3) (cm). Tìm biên độ, chu kì và pha tại t = 0,5 s.",
         "en": "x = 6cos(4πt − π/3) (cm). Find the amplitude, the period and the phase at t = 0.5 s."
        },
        "dap": {
         "vi": "A = 6 cm; T = 2π/4π = 0,5 s; pha tại 0,5 s: 4π · 0,5 − π/3 = 2π − π/3 = 5π/3 rad.",
         "en": "A = 6 cm; T = 2π/4π = 0.5 s; phase at 0.5 s: 4π × 0.5 − π/3 = 2π − π/3 = 5π/3 rad."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Choose a box. Some boxes have a question, one box has a lucky prize.",
     "Chọn một hộp. Một số hộp có câu hỏi, một hộp có quà may mắn."
    ],
    [
     "Show your working on the mini whiteboard.",
     "Trình bày cách làm trên bảng con."
    ]
   ],
   "hoiGV": [
    [
     "Why is a phase difference of 2π the same as zero?",
     "Vì sao độ lệch pha 2π cũng như bằng 0?",
     "The cosine repeats every 2π, so the two objects are always in the same state (hàm cos lặp lại sau 2π nên hai vật luôn cùng trạng thái)."
    ]
   ],
   "lenh": [
    [
     "Team three, choose a box.",
     "Đội ba chọn hộp."
    ]
   ],
   "tu": [
    [
     "working",
     "/ˈwɜːkɪŋ/",
     "cách làm, lời giải"
    ],
    [
     "mini whiteboard",
     "/ˈmɪni ˈwaɪtbɔːd/",
     "bảng con"
    ]
   ],
   "meo": "Theo PPT Phiếu học tập 4 (Câu 1: PPT chọn D. 2π – đúng về số, bài giảng nói thêm “tức là cùng pha”, vì SGK quy ước φ trong khoảng −π đến π nên −π và π là cùng một trạng thái) và Luyện tập 1, 2 SGK. Luyện tập 2: bản chữ SGK mất pha ban đầu của con lắc thứ nhất nên đáp án viết tổng quát với φ₁ – thầy thay số theo SGK in. Câu 30 dao động/15 s lấy từ Ví dụ 1 trang tóm tắt; câu cuối tự soạn, đã tính lại."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Nhịp tim trên điện tâm đồ",
    "en": "The heartbeat on an electrocardiogram (ECG)"
   },
   "khoi": [
    {
     "hinh": "vl11-bai02/dien-tam-do.svg",
     "w": 800,
     "h": 340,
     "alt": "Dải điện tâm đồ trên giấy kẻ ô: các đỉnh nhọn (đỉnh R) lặp lại đều, hai đỉnh liên tiếp cách nhau 7 ô vuông; mỗi ô ngang ứng 0,12 s",
     "chu": {
      "vi": "Điện tâm đồ (vẽ minh hoạ): hai đỉnh liên tiếp cách nhau 7 ô.",
      "en": "An ECG (illustration): two neighbouring peaks are 7 squares apart."
     }
    },
    {
     "p": {
      "vi": "Tim co bóp theo nhịp do các xung điện điều khiển; máy điện tim ghi lại thành điện tâm đồ. Biết mỗi ô vuông theo chiều ngang ứng với 0,12 s, hãy xác định chu kì đập của tim.",
      "en": "The heart beats in rhythm, controlled by electrical pulses; an ECG machine records them. Each horizontal square is 0.12 s. Find the period of the heartbeat."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chu kì đập của tim là",
       "en": "The period of the heartbeat is"
      },
      "chon": [
       {
        "vi": "0,12 s.",
        "en": "0.12 s."
       },
       {
        "vi": "0,84 s.",
        "en": "0.84 s."
       },
       {
        "vi": "1,19 s.",
        "en": "1.19 s."
       },
       {
        "vi": "7 s.",
        "en": "7 s."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "T = 7 · 0,12 = 0,84 s; f = 1/T ≈ 1,19 Hz; số nhịp mỗi phút ≈ 60/0,84 ≈ 71 nhịp/phút (bình thường).",
       "en": "T = 7 × 0.12 = 0.84 s; f = 1/T ≈ 1.19 Hz; about 60/0.84 ≈ 71 beats per minute (normal)."
      }
     }
    }
   ],
   "giang": [
    [
     "Count the squares between two neighbouring peaks.",
     "Đếm số ô giữa hai đỉnh liên tiếp."
    ],
    [
     "Seven squares times 0.12 seconds gives 0.84 seconds. That is the period of the heartbeat.",
     "Bảy ô nhân 0,12 giây được 0,84 giây. Đó là chu kì nhịp tim."
    ]
   ],
   "hoiGV": [
    [
     "How many beats per minute is that?",
     "Vậy là bao nhiêu nhịp mỗi phút?",
     "About 71 beats per minute."
    ],
    [
     "Is the heartbeat simple harmonic motion?",
     "Nhịp tim có phải dao động điều hoà không?",
     "No – it is periodic, but the graph is not a cosine curve (không – nó tuần hoàn nhưng đồ thị không phải đường cos)."
    ]
   ],
   "lenh": [
    [
     "Measure your own pulse for 15 seconds.",
     "Tự bắt mạch của mình trong 15 giây."
    ]
   ],
   "tu": [
    [
     "electrocardiogram (ECG)",
     "/ɪˌlektrəʊˈkɑːdiəʊɡræm/",
     "điện tâm đồ"
    ],
    [
     "heartbeat",
     "/ˈhɑːtbiːt/",
     "nhịp tim"
    ],
    [
     "pulse",
     "/pʌls/",
     "mạch, xung"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trao đổi sản phẩm, nhận xét theo bảng kiểm — Theo PowerPoint của thầy, slide vận dụng điện tâm đồ (“mỗi khoảng vuông theo chiều ngang tương ứng 0,12 s”). Hình điện tâm đồ của PPT không đọc được → vẽ minh hoạ với 7 ô giữa hai đỉnh (số tự chọn; nếu dùng hình gốc thì đếm lại ô). Nhấn mạnh: nhịp tim là dao động tuần hoàn, chưa phải dao động điều hoà – chỉ dùng khái niệm chu kì, tần số. Hoạt động nhanh: học sinh tự bắt mạch 15 s, nhân 4 ra số nhịp/phút, tính T."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Bí ẩn ô chữ",
    "en": "Mystery crossword"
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
         "vi": "Khoảng thời gian để vật thực hiện được một dao động toàn phần (tiếng Anh).",
         "en": "The time taken for one complete oscillation."
        }
       },
       {
        "dap": "HERTZ",
        "vt": 0,
        "goiY": {
         "vi": "Đơn vị của tần số (tiếng Anh).",
         "en": "The unit of frequency."
        }
       },
       {
        "dap": "AMPLITUDE",
        "vt": 0,
        "goiY": {
         "vi": "Độ dịch chuyển cực đại của vật tính từ vị trí cân bằng (tiếng Anh).",
         "en": "The maximum displacement from the equilibrium position."
        }
       },
       {
        "dap": "DISPLACEMENT",
        "vt": 2,
        "goiY": {
         "vi": "Độ dịch chuyển từ vị trí cân bằng đến vị trí của vật tại thời điểm t – li độ (tiếng Anh).",
         "en": "How far and in which direction the object is from the equilibrium position at time t."
        }
       },
       {
        "dap": "FREQUENCY",
        "vt": 2,
        "goiY": {
         "vi": "Số dao động mà vật thực hiện được trong một giây (tiếng Anh).",
         "en": "The number of complete oscillations per second."
        }
       }
      ],
      "loiKet": {
       "vi": "PHASE – pha: đại lượng cho biết vật dao động đang ở đâu và chuyển động theo chiều nào.",
       "en": "PHASE – the quantity that tells us where the oscillating object is and which way it is moving."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's solve the crossword. All the answers are in English.",
     "Cùng giải ô chữ. Tất cả đáp án bằng tiếng Anh."
    ],
    [
     "The highlighted letters make the keyword.",
     "Các chữ được tô màu ghép thành từ khoá."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword, and what does it tell us?",
     "Từ khoá là gì và nó cho biết điều gì?",
     "PHASE – where the object is and which way it moves (vị trí và chiều chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Team four, choose a row.",
     "Đội bốn chọn hàng."
    ],
    [
     "Spell it, please.",
     "Đánh vần nhé."
    ]
   ],
   "tu": [
    [
     "crossword",
     "/ˈkrɒswɜːd/",
     "ô chữ"
    ],
    [
     "spell",
     "/spel/",
     "đánh vần"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “BÍ ẨN Ô CHỮ” (hàng dọc BIÊN ĐỘ, CHU KÌ; hàng ngang LI ĐỘ, TẦN SỐ, PHA; chủ đề “Các đại lượng cơ bản mô tả dao động điều hoà”). Chuyển sang ô chữ tiếng Anh cùng nội dung để ôn từ vựng, từ khoá PHASE (= hàng ngang 5 của PPT). Có thể chơi thêm ô chữ tiếng Việt gốc trong PPT."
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
        "displacement",
        "li độ"
       ],
       [
        "amplitude",
        "biên độ"
       ],
       [
        "period",
        "chu kì"
       ],
       [
        "frequency",
        "tần số"
       ],
       [
        "angular frequency",
        "tần số góc"
       ],
       [
        "phase",
        "pha"
       ],
       [
        "initial phase",
        "pha ban đầu"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ],
       [
        "in phase",
        "cùng pha"
       ],
       [
        "antiphase",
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
     "What is the unit of angular frequency?",
     "Đơn vị của tần số góc là gì?",
     "Radians per second (rad/s)."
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
   "meo": "Kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: các cặp period, frequency, angular frequency, phase difference, in phase, antiphase lấy đúng bảng từ vựng slide 4; thêm displacement, amplitude, phase, initial phase. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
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
       "vi": "Biên độ A: độ dịch chuyển cực đại tính từ VTCB. Chu kì T (s): thời gian một dao động toàn phần. Tần số f = 1/T (Hz).",
       "en": "Amplitude A: the maximum displacement from equilibrium. Period T (s): the time for one complete oscillation. Frequency f = 1/T (Hz)."
      },
      {
       "vi": "Tần số góc ω = 2π/T = 2πf (rad/s). A, T, f, ω là các đại lượng đặc trưng của dao động điều hoà.",
       "en": "Angular frequency ω = 2π/T = 2πf (rad/s). A, T, f and ω are the characteristic quantities of SHM."
      },
      {
       "vi": "Pha ωt + φ cho biết trạng thái tại thời điểm t; pha ban đầu φ (−π đến π) cho biết trạng thái lúc t = 0.",
       "en": "The phase ωt + φ gives the state at time t; the initial phase φ (from −π to π) gives the state at t = 0."
      },
      {
       "vi": "Độ lệch pha giữa hai dao động cùng chu kì luôn bằng độ lệch pha ban đầu: Δφ = φ₁ − φ₂ = 2πΔt/T. Cùng pha: Δφ = 2kπ; ngược pha: Δφ = (2k + 1)π.",
       "en": "The phase difference of two oscillations with the same period always equals the difference of their initial phases: Δφ = φ₁ − φ₂ = 2πΔt/T. In phase: Δφ = 2kπ; antiphase: Δφ = (2k + 1)π."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại câu hỏi mở đầu: để vẽ đồ thị hoặc viết phương trình cần biết **A, ω (hoặc T, f) và φ**.",
      "en": "Back to the opening question: to draw the graph or write the equation we need **A, ω (or T, f) and φ**."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. To describe an oscillation we need the amplitude, the angular frequency and the initial phase.",
     "Cùng tổng kết. Để mô tả một dao động ta cần biên độ, tần số góc và pha ban đầu."
    ]
   ],
   "hoiGV": [
    [
     "The period of an oscillation is 0.25 s. What are f and ω?",
     "Chu kì dao động là 0,25 s. f và ω bằng bao nhiêu?",
     "f = 4 Hz; ω = 8π rad/s."
    ]
   ],
   "lenh": [
    [
     "Read the summary together.",
     "Cả lớp cùng đọc phần tổng kết."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "characteristic",
     "/ˌkærəktəˈrɪstɪk/",
     "đặc trưng"
    ]
   ],
   "meo": "Theo mục “Em đã học” SGK Bài 2 và Summary của tài liệu tập huấn (Lesson 2). Trả lời câu hỏi mở đầu (slide 6). Phát phiếu ra lớp (exit ticket) trong khbd.clil.danhGia.exit."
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
       "vi": "Xem lại Bài 2; làm bài tập Sách bài tập Vật lí 11 và đề luyện tập Bài 2 trên trang.",
       "en": "Review Lesson 2; do the Physics 11 workbook exercises and the Lesson 2 practice test on the website."
      },
      {
       "vi": "Làm Worksheet 2 (phiếu tiếng Anh) – nút “Phiếu cho học sinh” ở trang kế hoạch bài dạy.",
       "en": "Do Worksheet 2 (the English worksheet) – the “Worksheet for students” button on the lesson plan page."
      },
      {
       "vi": "**Năng lực số (2.4.NC1a, NLb):** nhóm viết báo cáo ngắn trên Google Docs/Padlet: “So sánh pha của hai con lắc trong mô phỏng PhET”, ghi rõ công cụ đã dùng. **5.4.NC1a:** tự ghi một kĩ năng số em cần cải thiện.",
       "en": "**Digital skills (2.4.NC1a, NLb):** each group writes a short report on Google Docs/Padlet, “Comparing the phases of two pendulums in the PhET simulation”, naming the tools used. **5.4.NC1a:** write down one digital skill you need to improve."
      },
      {
       "vi": "Chuẩn bị Bài 3. Vận tốc, gia tốc trong dao động điều hoà.",
       "en": "Prepare Lesson 3. Velocity and acceleration in simple harmonic motion."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish Worksheet 2 and your group report.",
     "Bài về nhà: hoàn thành Worksheet 2 và báo cáo nhóm."
    ],
    [
     "Next time: velocity and acceleration in simple harmonic motion.",
     "Buổi sau: vận tốc, gia tốc trong dao động điều hoà."
    ]
   ],
   "hoiGV": [
    [
     "Which tools will your group use for the report?",
     "Nhóm em dùng công cụ nào để viết báo cáo?",
     "Google Docs or Padlet."
    ]
   ],
   "lenh": [
    [
     "Submit your report before the next lesson.",
     "Nộp báo cáo trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "submit",
     "/səbˈmɪt/",
     "nộp"
    ],
    [
     "velocity",
     "/vəˈlɒsəti/",
     "vận tốc"
    ],
    [
     "acceleration",
     "/əkˌseləˈreɪʃn/",
     "gia tốc"
    ]
   ],
   "meo": "Nhiệm vụ về nhà gắn với năng lực số theo Phụ lục III (2.4.NC1a – công cụ cộng tác; 5.4.NC1a – tự đánh giá; NLb – trung thực khi dùng AI). Lớp không có điều kiện: viết báo cáo trên giấy."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 3. Vận tốc, gia tốc trong dao động điều hoà.",
      "en": "See you in Lesson 3. Velocity and acceleration in simple harmonic motion."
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
