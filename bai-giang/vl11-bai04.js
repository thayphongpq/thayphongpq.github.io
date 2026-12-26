/* Bài giảng song ngữ – Vật lí 11 – Chương I. Dao động – Bài 4. Bài tập về dao động điều hoà
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy (thư mục Drive VL11), bài có 2 tệp, gộp thành một bài giảng:
     + "VL11 Bài 4. Bài tập về dao động điều hòa. Phần 1.pptx" (2,6 MB): ôn tập lí thuyết dao động điều hoà – trò chơi
       “Những người nổi tiếng này sẽ đặt câu hỏi cho em”, 6 câu hỏi, trả lời đúng được bốc thăm quà. Đọc được chữ câu 1, 3, 4, 5;
       câu 2 và câu 6 nằm trong hình nên không đọc được → bài giảng tự soạn câu 2, 6 (xem slide 6).
     + "VL11 Bài 4. Bài tập về dao động điều hòa. Phần 2.pptx" (3,4 MB): nội dung bài (ôn tập lí thuyết – khăn trải bàn, vấn đáp –
       Blooket), Phiếu học tập 1 (x = 10cos(4πt − π/3) cm, câu a–d), Phiếu học tập 2 (đề nằm trong hình, không đọc được),
       Phiếu học tập 3 (đồ thị x, v, a), Blooket 10 câu, luyện tập bài trang 18, 19 SGK, thực hành nhóm với đồng hồ quả lắc, dặn dò.
   - Phụ lục III Vật lí 11: Bài 4 – 3 tiết, tuần 4–5, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính;
     năng lực số 1.1.NC1a (tìm, lọc bài tập vận dụng cao, học liệu số), 5.2.NC1b (máy tính cầm tay trực tuyến, phần mềm giải toán để tính
     nhanh các đại lượng từ phương trình dao động), 2.2.NC1a (chia sẻ lời giải, cách phân tích đồ thị qua nhóm lớp/mạng học tập);
     mục tiêu AI: đạo đức học tập, dùng AI như trợ lí thông minh để kiểm chứng kết quả, tối ưu cách giải; khung 3439: NLb (liêm chính
     học thuật khi dùng công cụ giải bài bằng AI, đề xuất quy tắc dùng AI có trách nhiệm), NLc (dùng chatbot phân tích bài toán phức hợp,
     cải tiến câu lệnh để nhận lời giải chính xác).
   - SGK Vật lí 11, Bài 4 tr.17–19 (đọc trang sách bằng Drive viewer, PDF trang 18–20): Ví dụ 1, 2, 3 (Hình 4.1), Bài tập luyện tập 1–4
     (Hình 4.2 bàn xoay – con lắc, Hình 4.3 đồ thị li độ – thời gian), “Em đã học”, “Em có thể”.
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh – Tập 2, Lớp 11 (Bộ GD&ĐT): KHÔNG có bảng từ vựng cho Lesson 4 (bài bài tập) →
     bảng từ slide 4 tự soạn theo mẫu; 6 từ lấy đúng câu của bảng Lesson 1, 2 (amplitude, displacement, period, frequency, phase difference,
     antiphase), 4 từ tự soạn câu (angular frequency, initial phase, initial conditions, maximum speed).
   - Trang tóm tắt bai/vl11-b04-bai-tap-dao-dong.json (tên tiếng Anh, thuật ngữ, ghi nhớ khi giải bài tập).
   - Hình: 4 hình SVG vẽ mới trong bai-giang/vl11-bai04/ (do-thi-x-v-a.svg = Hình 4.1, duong-tron-pha.svg, ban-xoay.svg = Hình 4.2 nhìn từ trên,
     do-thi-hinh-4-3.svg = Hình 4.3).
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - Phiếu học tập 3 trong PPT Phần 2 ghi đáp án “đường 2 là li độ, đường 3 là vận tốc, đường 1 là gia tốc”. Với Hình 4.1 của SGK (Ví dụ 3,
     tr.18) đáp án đúng là: đường 2 – li độ, đường 1 – vận tốc, đường 3 – gia tốc (SGK cũng giải như vậy). Bài giảng dùng hình SGK vẽ lại và
     đáp án SGK. Nếu hình trong PPT khác hình SGK thì thầy kiểm tra lại đáp án của PPT.
   - Phiếu học tập 2 (PPT) chỉ có ảnh, không đọc được đề → slide 14 dùng một bài tự soạn cùng dạng (viết phương trình từ điều kiện ban đầu):
     T = 0,5 s, A = 4 cm, t = 0: x = 2 cm, vật chuyển động ngược chiều dương → x = 4cos(4πt + π/3) cm. Thầy thay bằng đề của mình nếu muốn.
   - Câu hỏi 2 và 6 của trò ôn tập (PPT Phần 1) nằm trong hình → tự soạn: “Thế nào là dao động điều hoà?” và “Li độ, vận tốc, gia tốc lệch pha
     nhau thế nào?”.
   - Ví dụ 2 SGK: tan φ = 3/(2π) ≈ 0,477 → φ ≈ 0,446 rad (SGK ghi “≈ 0,44 rad” – làm tròn xuống; giữ 0,44 cũng chấp nhận được).
   - Bài 4 SGK (Hình 4.3): trục li độ chỉ ghi số 10, 5, 0, −5, −10 nhưng đỉnh đồ thị vượt vạch 10 đúng một ô (5 cm) → A = 15 cm; T = 120 ms.
     Hình vẽ lại ghi thêm vạch 15 và −15 cho rõ. Thầy xem lại trên sách in.
   - Trang tóm tắt bai/vl11-b04-bai-tap-dao-dong.json có Bài 3, 4 phần luyện tập KHÁC SGK (bài quỹ đạo 12 cm; bài ω = 10 rad/s) và mô tả Hình 4.1
     chưa khớp hình SGK; bài giảng theo đúng SGK, hai bài của trang tóm tắt được dùng ở trò chơi hộp quà (slide 23). Không sửa tệp tóm tắt
     (ngoài phạm vi phiên này) – thầy có thể giao sửa sau.
   - Blooket (PPT Phần 2, 10 câu, liên kết dashboard.blooket.com/set/64aac4b4acad8bc033c74231) cần tài khoản và mạng → slide 20 thay bằng
     trò đúng/sai chạy ngay trên bài giảng; vẫn ghi liên kết Blooket trong meo để thầy dùng khi lớp có mạng.
   - Hoạt động AI (slide 21) dùng một lời giải chatbot giả định (để máy tính ở chế độ độ – DEG) làm ví dụ cho học sinh tập phản biện; không phải
     kết quả của một công cụ cụ thể. Mô phỏng PhET và video cần mạng (slide 16 là phần thêm).
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dùng dấu phẩy thập phân (0,5),
   tiếng Anh dùng dấu chấm (0.5). Mọi đáp số đã tính lại.
   Soạn 14/12/2026 theo hướng dẫn chung bài giảng VL11 (cấu trúc như VL10/VL12): 27 slide, 3 tiết (tiết 1: slide 1–10, tiết 2: 11–17, tiết 3: 18–27). */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (5'), HĐ2.1. (14'), HĐ3.1. (26'), HĐ3.2. (18'), HĐ3.3. (14'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai04",
 "tomTat": "../#/bai/bai-4-bai-tap-ve-dao-dong-dieu-hoa",
 "tieuDe": {
  "vi": "Bài 4. Bài tập về dao động điều hoà",
  "en": "Lesson 4. Problems on simple harmonic motion"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 4–5 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng video, mô phỏng PhET hoặc Blooket.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the video, the PhET simulation or Blooket."
    },
    {
     "vi": "Phiếu học tập 1, 2, 3 (in cho 6 nhóm); 6 tờ giấy A0 “khăn trải bàn”, giấy note, bút dạ; hộp thăm và vài phần quà nhỏ cho trò ôn tập.",
     "en": "Worksheets 1, 2 and 3 (printed for 6 groups); 6 A0 “placemat” sheets, sticky notes, markers; a lucky-draw box and small prizes for the review game."
    },
    {
     "vi": "Bảng phấn để vẽ đường tròn lượng giác; lời giải mẫu của chatbot in sẵn cho lớp không có mạng (slide 21).",
     "en": "A board for drawing the phase circle; a printed sample chatbot solution for classes without Internet (slide 21)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay (biết chuyển chế độ rad).",
     "en": "Physics 11 textbook, notebook, a calculator (able to switch to radian mode)."
    },
    {
     "vi": "Ôn Bài 1–3: phương trình dao động, chu kì, tần số, tần số góc, pha, vận tốc, gia tốc.",
     "en": "Review Lessons 1–3: the equation of motion, period, frequency, angular frequency, phase, velocity and acceleration."
    },
    {
     "vi": "Mỗi nhóm một điện thoại có đồng hồ bấm giây (đo chu kì đồng hồ quả lắc hoặc con lắc tự làm).",
     "en": "One phone with a stopwatch per group (to time a pendulum clock or a home-made pendulum)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và phiếu bài tập tiếng Anh (Phụ lục 3) cho phần Phiếu học tập; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, đọc công thức bằng tiếng Anh và vài câu hỏi ngắn. Lớp khá: Mức 3 – nhóm trình bày lời giải khăn trải bàn bằng tiếng Anh theo mẫu câu. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and the English worksheet (Appendix 3) for the worksheet tasks, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, reading formulas in English and a few short questions. Stronger classes: Level 3 – groups present their placemat solutions in English using the sentence frames. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11) không có bảng từ vựng cho Bài 4 (bài bài tập). Tổ tự soạn theo mẫu: amplitude, displacement, period (câu của bảng Lesson 1), frequency, phase difference, antiphase (câu của bảng Lesson 2); angular frequency, initial phase, initial conditions, maximum speed tự soạn câu.",
   "tuVung": [
    {
     "tu": "amplitude",
     "am": "/ˈæmplɪtjuːd/",
     "nghia": "biên độ",
     "cau": "The amplitude is the maximum displacement of the oscillating object from its equilibrium position."
    },
    {
     "tu": "displacement",
     "am": "/dɪsˈpleɪsmənt/",
     "nghia": "li độ",
     "cau": "Displacement is measured from the equilibrium position and can be positive or negative."
    },
    {
     "tu": "period",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The period is the time taken for one complete oscillation."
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
     "cau": "An object with a period of 0.5 s has an angular frequency of 4π rad/s."
    },
    {
     "tu": "initial phase",
     "am": "/ɪˈnɪʃl feɪz/",
     "nghia": "pha ban đầu",
     "cau": "The initial phase tells us where the object is and which way it is moving at t = 0."
    },
    {
     "tu": "phase difference",
     "am": "/feɪz ˈdɪfrəns/",
     "nghia": "độ lệch pha",
     "cau": "Phase difference describes how far one oscillation is ahead of or behind another."
    },
    {
     "tu": "antiphase",
     "am": "/ˈæntifeɪz/",
     "nghia": "ngược pha",
     "cau": "Two objects oscillating in antiphase move in opposite directions and have a phase difference of π radians."
    },
    {
     "tu": "initial conditions",
     "am": "/ɪˈnɪʃl kənˈdɪʃnz/",
     "nghia": "điều kiện ban đầu",
     "cau": "The initial conditions, x₀ and v₀ at t = 0, let us find the amplitude and the initial phase."
    },
    {
     "tu": "maximum speed",
     "am": "/ˈmæksɪməm spiːd/",
     "nghia": "tốc độ cực đại",
     "cau": "The object reaches its maximum speed, v_max = ωA, as it passes the equilibrium position."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc các đại lượng từ phương trình",
       "en": "Reading quantities from an equation"
      },
      "mau": [
       "Comparing with x = A cos(ωt + φ), the amplitude is … and the angular frequency is ….",
       "The initial phase is … radians."
      ]
     },
     {
      "chucNang": {
       "vi": "Trình bày các bước tính",
       "en": "Describing the steps of a calculation"
      },
      "mau": [
       "First, we find … . Then we substitute … into … .",
       "So the displacement at t = … is … centimetres."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh pha, nhận dạng đồ thị",
       "en": "Comparing phases and identifying graphs"
      },
      "mau": [
       "Curve … leads curve … by a quarter of a period, so it is the velocity.",
       "Curves … and … are in antiphase."
      ]
     },
     {
      "chucNang": {
       "vi": "Kiểm tra, đánh giá lời giải",
       "en": "Checking and evaluating a solution"
      },
      "mau": [
       "This answer is wrong because the calculator was in degree mode.",
       "The result is reasonable because |x| is smaller than A."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi trả lời câu hỏi ôn tập (+2 điểm nếu trả lời bằng tiếng Anh), trình bày lời giải khăn trải bàn, giải thích cách nhận dạng đồ thị, nhận xét lời giải của chatbot và viết lại câu lệnh, trả lời phiếu ra lớp.",
     "en": "Ss produce English when they answer the review questions (two points for an English answer), present their placemat solutions, explain how they identify the graphs, judge the chatbot's solution and rewrite the prompt, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Phương trình x = A cos(ωt + φ); T = 2π/ω, f = 1/T; v = −ωA sin(ωt + φ), a = −ω²x; v_max = ωA, a_max = ω²A; A² = x² + v²/ω²; xác định φ từ điều kiện ban đầu, đồ thị x – t, v – t, a – t.",
     "en": "The equation x = A cos(ωt + φ); T = 2π/ω, f = 1/T; v = −ωA sin(ωt + φ), a = −ω²x; v_max = ωA, a_max = ω²A; A² = x² + v²/ω²; finding φ from the initial conditions; x–t, v–t and a–t graphs."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để đọc công thức, trình bày các bước giải, nhận dạng đồ thị và nhận xét lời giải trong trò chơi, khăn trải bàn và hoạt động AI.",
     "en": "Use the key words and the sentence frames in b) to read formulas, describe solution steps, identify graphs and comment on solutions in the games, the placemat activity and the AI activity."
    },
    "cognition": {
     "vi": "Từ nhớ lại (ôn lí thuyết) đến vận dụng (bài tập phương trình, điều kiện ban đầu, đồ thị) và đánh giá (chấm chéo bài của nhóm bạn, phát hiện lỗi của chatbot).",
     "en": "From remembering (theory review) to applying (equation, initial-condition and graph problems) and evaluating (peer-marking other groups and spotting a chatbot's mistake)."
    },
    "culture": {
     "vi": "Đồng hồ quả lắc treo tường trong nhiều gia đình Việt Nam; võng ru em đung đưa; trung thực, không chép lời giải AI khi làm bài.",
     "en": "Pendulum wall clocks in many Vietnamese homes; a swinging hammock; honesty – not copying AI solutions in tests."
    }
   },
   "phieu": {
    "tomTat": [
     "The displacement of an object in simple harmonic motion is x = A cos(ωt + φ), where A is the amplitude, ω is the angular frequency and φ is the initial phase. The period is T = 2π/ω and the frequency is f = 1/T = ω/(2π).",
     "The velocity is v = −ωA sin(ωt + φ); the maximum speed v_max = ωA is reached at the equilibrium position. The acceleration is a = −ω²x; its greatest magnitude a_max = ω²A is reached at the extreme positions.",
     "At any instant A² = x² + v²/ω². To find φ from the initial conditions, use cos φ = x₀/A and the sign of v₀: if v₀ > 0 then φ < 0; if v₀ < 0 then φ > 0.",
     "The velocity leads the displacement by π/2; the acceleration is in antiphase with the displacement and leads the velocity by π/2."
    ],
    "viDu": {
     "de": "An object oscillates according to x = 10 cos(4πt − π/3) (cm). Find the amplitude, the period, the initial phase and the displacement at t = 0.5 s.",
     "buoc": [
      "Step 1 – Compare with x = A cos(ωt + φ): A = 10 cm, ω = 4π rad/s, φ = −π/3 rad.",
      "Step 2 – Calculate the period: T = 2π/ω = 2π/(4π) = 0.5 s (so f = 2 Hz).",
      "Step 3 – Substitute t = 0.5 s (calculator in radian mode): x = 10 cos(2π − π/3) = 10 cos(π/3) = 5 cm."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "An object oscillates according to x = 6 cos(5πt + π/4) (cm). What is its frequency?",
      "chon": [
       "5 Hz",
       "2.5 Hz",
       "5π Hz",
       "0.4 Hz"
      ],
      "dung": 1,
      "dap": "B. ω = 5π rad/s, so f = ω/(2π) = 5π/(2π) = 2.5 Hz."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "amplitude",
        "biên độ"
       ],
       [
        "initial phase",
        "pha ban đầu"
       ],
       [
        "angular frequency",
        "tần số góc"
       ],
       [
        "antiphase",
        "ngược pha"
       ]
      ],
      "dap": "1 – biên độ; 2 – pha ban đầu; 3 – tần số góc; 4 – ngược pha."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The velocity leads the displacement by ______ radians. The acceleration and the displacement are in ______.",
      "dap": "π/2; antiphase."
     },
     {
      "loai": "dungSai",
      "de": "An object oscillates according to x = 4 cos(2πt) (cm).",
      "y": [
       {
        "en": "The period of the oscillation is 1 s.",
        "dung": true
       },
       {
        "en": "The maximum speed is 8 cm/s.",
        "dung": false
       },
       {
        "en": "At t = 0 the object is at an extreme position.",
        "dung": true
       },
       {
        "en": "The initial phase is π/2.",
        "dung": false
       }
      ],
      "dap": "a True: T = 2π/ω = 2π/(2π) = 1 s. b False: v_max = ωA = 2π × 4 = 8π ≈ 25.1 cm/s. c True: x(0) = 4 cm = A. d False: φ = 0."
     },
     {
      "loai": "tinh",
      "de": "An object oscillates with frequency 2 Hz. At t = 0 its displacement is 5 cm and its velocity is −30 cm/s. Find the amplitude and the maximum acceleration.",
      "dap": "ω = 4π rad/s. A = √(x₀² + v₀²/ω²) = √(25 + 900/(16π²)) ≈ 5.54 cm. a_max = ω²A = 16π² × 5.54 ≈ 875 cm/s² ≈ 8.75 m/s²."
     },
     {
      "loai": "tinh",
      "de": "An object oscillates along Ox with amplitude 10 cm and period 2 s. At t = 0 it is at x = A. Write the equation of motion and find the first time it passes x = 5 cm.",
      "dap": "ω = 2π/T = π rad/s, φ = 0: x = 10 cos(πt) (cm). cos(πt) = 0.5, so πt = π/3 and t = 1/3 s ≈ 0.33 s."
     },
     {
      "loai": "giaiThich",
      "de": "A student types the phase 2π − π/3 into a calculator in degree mode and gets x ≈ 9.96 cm for x = 10 cos(4πt − π/3) at t = 0.5 s. Is this right? Explain.",
      "dap": "No. The phase is in radians, so the calculator must be in radian mode: x = 10 cos(5π/3) = 5 cm. In degree mode the calculator treats 5.24 as degrees, which gives a wrong answer."
     }
    ],
    "nguon": "Tài liệu tập huấn (Tập 2 – Lớp 11) không có Worksheet cho Bài 4; phiếu do tổ soạn theo mẫu Worksheet của tài liệu: ví dụ mẫu lấy Phiếu học tập 1 của thầy, hai bài tính lấy Ví dụ 2 và Bài 2 SGK tr.17–18 (đã tính lại: 5,54 cm; 8,75 m/s²; t = 1/3 s), thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích."
   },
   "docCongThuc": [
    [
     "x = A cos(ωt + φ)",
     "x equals A cosine of omega t plus phi",
     "The displacement of an object in simple harmonic motion."
    ],
    [
     "T = 2π/ω",
     "T equals two pi over omega",
     "The period equals two pi divided by the angular frequency."
    ],
    [
     "f = 1/T",
     "f equals one over T",
     "The frequency is the number of oscillations per second."
    ],
    [
     "v_max = ωA",
     "v max equals omega A",
     "The maximum speed equals the angular frequency times the amplitude."
    ],
    [
     "a = −ω²x",
     "a equals minus omega squared x",
     "The acceleration is proportional to the displacement and opposite to it."
    ],
    [
     "A² = x² + v²/ω²",
     "A squared equals x squared plus v squared over omega squared",
     "The relation between displacement and velocity at the same instant."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Đọc đúng A, ω, φ từ phương trình; tính đúng T, f, li độ, vận tốc, gia tốc tại một thời điểm (máy tính ở chế độ rad).",
      "en": "Reads A, ω and φ correctly from an equation; calculates T, f, displacement, velocity and acceleration at a given time (calculator in radian mode)."
     },
     {
      "vi": "Viết được phương trình dao động từ điều kiện ban đầu hoặc từ đồ thị (chọn đúng dấu của φ).",
      "en": "Writes the equation of motion from the initial conditions or from a graph (with the right sign of φ)."
     },
     {
      "vi": "Nhận dạng đúng đồ thị x – t, v – t, a – t dựa vào độ lệch pha.",
      "en": "Identifies the x–t, v–t and a–t graphs correctly from their phase differences."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: amplitude, angular frequency, initial phase, phase difference, antiphase.",
      "en": "Uses the key words correctly: amplitude, angular frequency, initial phase, phase difference, antiphase."
     },
     {
      "vi": "Đọc đúng công thức (“x equals A cosine of omega t plus phi”, “v max equals omega A”) và trình bày các bước giải theo mẫu câu.",
      "en": "Reads formulas correctly (“x equals A cosine of omega t plus phi”, “v max equals omega A”) and describes solution steps using the sentence frames."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Đọc to bằng tiếng Anh: x = A cos(ωt + φ) và T = 2π/ω.",
      "en": "Say in English: x = A cos(ωt + φ) and T = 2π/ω."
     },
     {
      "vi": "x = 5cos(10πt + π/6) cm. Tìm A, f, φ. (Đáp số: 5 cm; 5 Hz; π/6 rad)",
      "en": "x = 5 cos(10πt + π/6) cm. Find A, f and φ. (Answer: 5 cm; 5 Hz; π/6 rad)"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: initial phase, antiphase, maximum speed.",
      "en": "Write the Vietnamese meaning of: initial phase, antiphase, maximum speed."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Kiểm tra nhanh kiến thức (5 phút)",
     "en": "Activity 1. Warm-up: a quick knowledge check (5 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Hỏi – đáp nhanh",
     "en": "Quick question and answer"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; nhớ lại kiến thức Bài 1–3 (phương trình, chu kì, tần số, pha, vận tốc, gia tốc); tạo hứng thú.",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; recall Lessons 1–3 (equation, period, frequency, phase, velocity, acceleration); get interested."
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.1.NC1a, 5.2.NC1b, 2.2.NC1a, khung AI NLb, NLc; bảng 10 từ khoá; ô chữ từ khoá PHASE; trò “Những người nổi tiếng đặt câu hỏi” – 6 câu hỏi ôn tập (PPT Phần 1).",
     "en": "Objectives; digital skills and AI goals; the 10 key words; a crossword with the keyword PHASE; the game “Famous scientists ask you” – 6 review questions (PowerPoint Part 1)."
    },
    "sanPham": {
     "vi": "Từ khoá PHASE; câu trả lời 6 câu hỏi ôn tập (phương trình và tên, đơn vị các đại lượng; T, f; cách tìm v, a; độ lệch pha).",
     "en": "The keyword PHASE; answers to the 6 review questions (the equation with names and units; T and f; how to find v and a; phase differences)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, chia 6 nhóm, giới thiệu mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4, 5 phút). Tổ chức ô chữ (slide 5) rồi trò ôn tập: mỗi học sinh bốc thăm một hộp câu hỏi, trả lời đúng được bốc quà (slide 6).",
      "en": "T greets the class, makes 6 groups and introduces the objectives, digital skills and AI goals (slides 1–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 5 minutes). T runs the crossword (slide 5), then the review game: each student picks a question box and a correct answer wins a lucky draw (slide 6).",
      "noi": [
       [
        "Good morning, class. Today is a problem-solving lesson on simple harmonic motion.",
        "Chào cả lớp. Hôm nay là tiết bài tập về dao động điều hoà."
       ],
       [
        "Take two minutes to read the third column of the vocabulary list silently.",
        "Các em đọc thầm cột thứ ba của bảng từ vựng trong hai phút."
       ],
       [
        "Pick a box. If your answer is correct, you can draw a prize.",
        "Chọn một hộp. Trả lời đúng thì em được bốc thăm quà."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại theo GV; các đội chọn hàng ô chữ, đánh vần đáp án bằng tiếng Anh; học sinh được gọi trả lời câu hỏi ôn tập, cả lớp lắng nghe để bổ sung.",
      "en": "Ss read the vocabulary list silently and repeat after T; teams choose crossword rows and spell the answers in English; called students answer the review questions while the class listens and adds ideas.",
      "noi": [
       [
        "Listen and repeat: amplitude, angular frequency, antiphase.",
        "Nghe và nhắc lại: amplitude, angular frequency, antiphase."
       ],
       [
        "Who can add something to your friend's answer?",
        "Em nào bổ sung cho câu trả lời của bạn?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội đoán được từ khoá PHASE được thưởng điểm; học sinh trả lời câu hỏi ôn tập (bằng tiếng Việt +1, tiếng Anh +2 điểm cho đội).",
      "en": "The team that guesses the keyword PHASE gets bonus points; Ss answer the review questions (one point in Vietnamese, two points in English for their team).",
      "noi": [
       [
        "Excellent! Two points for an answer in English.",
        "Rất tốt! Hai điểm cho câu trả lời bằng tiếng Anh."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mọi bài tập hôm nay bắt đầu từ phương trình x = A cos(ωt + φ) – đọc đúng A, ω, φ là bước đầu tiên; từ khoá PHASE nhắc ta chú ý pha.",
      "en": "T sums up: every problem today starts from x = A cos(ωt + φ) – reading A, ω and φ correctly is the first step; the keyword PHASE reminds us to watch the phase.",
      "noi": [
       [
        "Every problem today starts from the equation x equals A cosine of omega t plus phi.",
        "Mọi bài hôm nay đều bắt đầu từ phương trình x = A cos(ωt + φ)."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Hệ thống công thức và các bước giải (14 phút)",
     "en": "Activity 2.1. Key formulas and solving steps (14 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "HS điền bảng, đối chiếu theo cặp",
     "en": "Students fill in a table, checking in pairs"
    },
    "mucTieu": {
     "vi": "Hệ thống hoá công thức dao động điều hoà; biết đọc các đại lượng từ phương trình, xác định biên độ và pha ban đầu từ điều kiện ban đầu, dùng đường tròn để tìm φ; dùng máy tính cầm tay đúng chế độ rad (5.2.NC1b).",
     "en": "Organise the SHM formulas; read quantities from an equation, find the amplitude and initial phase from the initial conditions, use the circle to find φ; use a calculator in radian mode (5.2.NC1b)."
    },
    "noiDung": {
     "vi": "Bảng công thức; Ví dụ 1 (x = 5cos(10πt + π/6) cm), Ví dụ 2 (f = 2 Hz, x₀ = 5 cm, v₀ = −30 cm/s) SGK tr.17–18; câu hỏi SGK: đưa phương trình về dạng cơ bản, dùng mối liên hệ với chuyển động tròn đều để tìm φ.",
     "en": "The formula table; Example 1 (x = 5 cos(10πt + π/6) cm) and Example 2 (f = 2 Hz, x₀ = 5 cm, v₀ = −30 cm/s), textbook pages 17–18; the textbook questions: rewriting an equation in standard form and using circular motion to find φ."
    },
    "sanPham": {
     "vi": "Lời giải Ví dụ 1, 2 trong vở (A = 5 cm, f = 5 Hz, x = −2,5 cm; A ≈ 5,54 cm, φ ≈ 0,45 rad, v_max ≈ 70 cm/s, a_max ≈ 8,75 m/s²); quy tắc tìm dấu của φ.",
     "en": "Solutions to Examples 1 and 2 in notebooks (A = 5 cm, f = 5 Hz, x = −2.5 cm; A ≈ 5.54 cm, φ ≈ 0.45 rad, v_max ≈ 70 cm/s, a_max ≈ 8.75 m/s²); the rule for the sign of φ."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng công thức, yêu cầu học sinh đọc công thức bằng tiếng Anh; giao Ví dụ 1, 2: cá nhân giải 3 phút mỗi bài, chuyển máy tính sang chế độ rad.",
      "en": "T shows the formula table and asks Ss to read the formulas in English; T sets Examples 1 and 2: Ss work alone for 3 minutes on each and switch their calculators to radian mode.",
      "noi": [
       [
        "Read this formula aloud: T equals two pi over omega.",
        "Đọc to công thức: T = 2π/ω."
       ],
       [
        "Switch your calculator to radian mode, please.",
        "Các em chuyển máy tính sang chế độ rad."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải cá nhân, so kết quả với bạn cùng bàn; GV đi quanh lớp kiểm tra chế độ máy tính, hỗ trợ học sinh yếu.",
      "en": "Ss solve alone and compare results with a partner; T walks around, checks calculator modes and helps weaker Ss.",
      "noi": [
       [
        "Compare your answer with your partner.",
        "So đáp số với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh lên bảng trình bày Ví dụ 1, 2; một học sinh vẽ đường tròn và chỉ vị trí M₀ ứng với x₀ = A/2, v₀ > 0.",
      "en": "Two Ss present Examples 1 and 2 on the board; one student draws the circle and marks M₀ for x₀ = A/2, v₀ > 0.",
      "noi": [
       [
        "Show us where M₀ is on the circle.",
        "Em chỉ cho cả lớp vị trí M₀ trên đường tròn."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các bước: đưa về dạng cơ bản → đọc A, ω, φ → thay số (chế độ rad); tìm φ dùng cả cos φ = x₀/A và dấu của v₀.",
      "en": "T sums up the steps: rewrite in standard form → read A, ω, φ → substitute (radian mode); to find φ, use both cos φ = x₀/A and the sign of v₀.",
      "noi": [
       [
        "Use both x nought and the sign of v nought to find phi.",
        "Dùng cả x₀ và dấu của v₀ để tìm φ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Bài tập từ phương trình dao động (26 phút)",
     "en": "Activity 3.1. Problems from the equation of motion (26 min)"
    },
    "slide": [
     11,
     13
    ],
    "tiet": 1,
    "phut": 26,
    "phuongPhap": {
     "vi": "GV làm mẫu 1 câu – HS tự làm; bài tập phân mức",
     "en": "Teacher models one question – students work alone; tiered exercises"
    },
    "mucTieu": {
     "vi": "Vận dụng công thức để giải bài tập phương trình dao động và điều kiện ban đầu; hợp tác nhóm, tự đánh giá và đánh giá chéo trung thực.",
     "en": "Apply the formulas to equation and initial-condition problems; work in groups and assess yourselves and others honestly."
    },
    "noiDung": {
     "vi": "Kĩ thuật khăn trải bàn (cá nhân 2–3 phút trên giấy note → thống nhất kết quả nhóm), chấm chéo theo tiêu chí; Phiếu học tập 1 (x = 10cos(4πt − π/3) cm, câu a–d), Phiếu học tập 2 (viết phương trình từ điều kiện ban đầu).",
     "en": "The placemat technique (2–3 minutes alone on sticky notes → agree on a group answer), peer-marking with criteria; Worksheet 1 (x = 10 cos(4πt − π/3) cm, parts a–d) and Worksheet 2 (writing the equation from initial conditions)."
    },
    "sanPham": {
     "vi": "Khăn trải bàn của 6 nhóm; lời giải PHT 1 (A = 10 cm, T = 0,5 s, φ = −π/3, f = 2 Hz, x₁ = 5 cm, v₁ ≈ 108,8 cm/s) và PHT 2 (x = 4cos(4πt + π/3) cm); bảng xếp hạng nhóm.",
     "en": "Six groups' placemats; solutions to Worksheet 1 (A = 10 cm, T = 0.5 s, φ = −π/3, f = 2 Hz, x₁ = 5 cm, v₁ ≈ 108.8 cm/s) and Worksheet 2 (x = 4 cos(4πt + π/3) cm); a group ranking."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu luật khăn trải bàn và tiêu chí chấm (slide 11), phát PHT 1, 2 và giấy A0.",
      "en": "T explains the placemat rules and the marking criteria (slide 11) and hands out Worksheets 1 and 2 and the A0 sheets.",
      "noi": [
       [
        "Work alone for three minutes on your sticky note, then agree on one answer in the middle.",
        "Làm cá nhân ba phút trên giấy note, rồi thống nhất một đáp án ở ô giữa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Cá nhân giải trên giấy note ở góc khăn; nhóm thảo luận, ghi lời giải chung vào ô giữa; hết giờ chuyển khăn cho nhóm bên cạnh chấm chéo.",
      "en": "Each student solves on a sticky note in their corner; the group discusses and writes the agreed solution in the middle; when time is up, groups pass their placemat to the next group for peer-marking.",
      "noi": [
       [
        "Time is up. Pass your placemat to the next group.",
        "Hết giờ. Chuyển khăn trải bàn cho nhóm bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm chấm chéo theo lời giải trên slide 13, 14: số câu đúng của từng cá nhân, của cả nhóm; đại diện nhóm có nhiều câu đúng trình bày bằng tiếng Anh một câu.",
      "en": "Groups mark using the solutions on slides 13 and 14: the number of correct answers of each student and of the group; the best group presents one part in English.",
      "noi": [
       [
        "Count the correct answers of each student first.",
        "Đếm số câu đúng của từng bạn trước."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV xếp hạng theo số câu đúng của cá nhân trước rồi đến nhóm; nhắc lỗi thường gặp: quên chế độ rad, sai dấu φ, quên đổi đơn vị.",
      "en": "T ranks groups by individual correct answers first, then group answers; T points out common mistakes: degree mode, wrong sign of φ, forgetting to convert units.",
      "noi": [
       [
        "The most common mistake today is degree mode.",
        "Lỗi hay gặp nhất hôm nay là để máy tính ở chế độ độ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Bài tập từ đồ thị (18 phút)",
     "en": "Activity 3.2. Problems from graphs (18 min)"
    },
    "slide": [
     14,
     15
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Đọc đồ thị từng bước; trao đổi cặp",
     "en": "Reading graphs step by step; pair discussion"
    },
    "mucTieu": {
     "vi": "Vận dụng công thức để giải bài tập phương trình dao động và điều kiện ban đầu; hợp tác nhóm, tự đánh giá và đánh giá chéo trung thực. Nhận dạng đồ thị li độ, vận tốc, gia tốc dựa vào độ lệch pha; quan sát mối liên hệ chuyển động tròn đều – dao động điều hoà; giải Bài 1, 2 SGK.",
     "en": "Apply the formulas to equation and initial-condition problems; work in groups and assess yourselves and others honestly. Identify displacement, velocity and acceleration graphs from their phase differences; observe the link between circular motion and SHM; solve textbook problems 1 and 2."
    },
    "noiDung": {
     "vi": "Kĩ thuật khăn trải bàn (cá nhân 2–3 phút trên giấy note → thống nhất kết quả nhóm), chấm chéo theo tiêu chí; Phiếu học tập 1 (x = 10cos(4πt − π/3) cm, câu a–d), Phiếu học tập 2 (viết phương trình từ điều kiện ban đầu). PHT 3 = Ví dụ 3 SGK (Hình 4.1); video thí nghiệm Harvard “Circular Motion vs Mass on Spring”, mô phỏng PhET Con lắc lò xo; Bài 1, 2 SGK tr.18.",
     "en": "The placemat technique (2–3 minutes alone on sticky notes → agree on a group answer), peer-marking with criteria; Worksheet 1 (x = 10 cos(4πt − π/3) cm, parts a–d) and Worksheet 2 (writing the equation from initial conditions). Worksheet 3 = textbook Example 3 (Figure 4.1); the Harvard demo video “Circular Motion vs Mass on Spring” and the PhET simulation Masses and Springs; textbook problems 1 and 2 on page 18."
    },
    "sanPham": {
     "vi": "Khăn trải bàn của 6 nhóm; lời giải PHT 1 (A = 10 cm, T = 0,5 s, φ = −π/3, f = 2 Hz, x₁ = 5 cm, v₁ ≈ 108,8 cm/s) và PHT 2 (x = 4cos(4πt + π/3) cm); bảng xếp hạng nhóm. Đáp án PHT 3 (đường 2 – x, đường 1 – v, đường 3 – a); nhận xét từ thí nghiệm; lời giải Bài 1, 2 (pha tại t = 1 s là 23π/6 rad; x = 10cos(πt) cm, t = 1/3 s).",
     "en": "Six groups' placemats; solutions to Worksheet 1 (A = 10 cm, T = 0.5 s, φ = −π/3, f = 2 Hz, x₁ = 5 cm, v₁ ≈ 108.8 cm/s) and Worksheet 2 (x = 4 cos(4πt + π/3) cm); a group ranking. The answer to Worksheet 3 (curve 2 – x, curve 1 – v, curve 3 – a); notes from the experiment; solutions to problems 1 and 2 (phase at t = 1 s is 23π/6 rad; x = 10 cos(πt) cm, t = 1/3 s)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu luật khăn trải bàn và tiêu chí chấm (slide 11), phát PHT 1, 2 và giấy A0. GV chiếu Hình 4.1, giao PHT 3: cá nhân 5 phút; sau đó chiếu video/mô phỏng, giao Bài 1, 2 SGK.",
      "en": "T explains the placemat rules and the marking criteria (slide 11) and hands out Worksheets 1 and 2 and the A0 sheets. T shows Figure 4.1 and sets Worksheet 3: 5 minutes alone; then T plays the video or simulation and sets textbook problems 1 and 2.",
      "noi": [
       [
        "Work alone for three minutes on your sticky note, then agree on one answer in the middle.",
        "Làm cá nhân ba phút trên giấy note, rồi thống nhất một đáp án ở ô giữa."
       ],
       [
        "Which curve leads which? Look at the peaks.",
        "Đường nào sớm pha hơn đường nào? Hãy nhìn các đỉnh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Cá nhân giải trên giấy note ở góc khăn; nhóm thảo luận, ghi lời giải chung vào ô giữa; hết giờ chuyển khăn cho nhóm bên cạnh chấm chéo. Học sinh làm PHT 3, xem video, dự đoán rồi quan sát; giải Bài 1, 2 theo cặp.",
      "en": "Each student solves on a sticky note in their corner; the group discusses and writes the agreed solution in the middle; when time is up, groups pass their placemat to the next group for peer-marking. Ss do Worksheet 3, watch the video, predict and observe; they solve problems 1 and 2 in pairs.",
      "noi": [
       [
        "Time is up. Pass your placemat to the next group.",
        "Hết giờ. Chuyển khăn trải bàn cho nhóm bên cạnh."
       ],
       [
        "Predict first: will the shadow and the mass stay together?",
        "Dự đoán trước: bóng và vật nặng có luôn trùng nhau không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm chấm chéo theo lời giải trên slide 13, 14: số câu đúng của từng cá nhân, của cả nhóm; đại diện nhóm có nhiều câu đúng trình bày bằng tiếng Anh một câu. GV gọi ngẫu nhiên học sinh phân biệt ba đồ thị và giải thích bằng độ lệch pha; hai cặp trình bày Bài 1, 2.",
      "en": "Groups mark using the solutions on slides 13 and 14: the number of correct answers of each student and of the group; the best group presents one part in English. T calls random Ss to identify the three graphs and explain using phase differences; two pairs present problems 1 and 2.",
      "noi": [
       [
        "Count the correct answers of each student first.",
        "Đếm số câu đúng của từng bạn trước."
       ],
       [
        "Number fourteen, which curve is the velocity? Why?",
        "Bạn số mười bốn, đường nào là vận tốc? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV xếp hạng theo số câu đúng của cá nhân trước rồi đến nhóm; nhắc lỗi thường gặp: quên chế độ rad, sai dấu φ, quên đổi đơn vị. GV chốt: v sớm pha π/2 so với x, a ngược pha với x; hình chiếu của chuyển động tròn đều là dao động điều hoà – cơ sở của cách tìm φ bằng đường tròn.",
      "en": "T ranks groups by individual correct answers first, then group answers; T points out common mistakes: degree mode, wrong sign of φ, forgetting to convert units. T sums up: v leads x by π/2 and a is in antiphase with x; the projection of uniform circular motion is SHM – the basis of finding φ with the circle.",
      "noi": [
       [
        "The most common mistake today is degree mode.",
        "Lỗi hay gặp nhất hôm nay là để máy tính ở chế độ độ."
       ],
       [
        "The shadow of circular motion is simple harmonic motion.",
        "Bóng của chuyển động tròn đều là dao động điều hoà."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.3. Bài tập dùng chuyển động tròn đều (14 phút)",
     "en": "Activity 3.3. Problems using uniform circular motion (14 min)"
    },
    "slide": [
     16,
     21
    ],
    "tiet": 2,
    "phut": 14,
    "phuongPhap": {
     "vi": "GV làm mẫu, HS làm bài tương tự",
     "en": "Teacher modelling, Students do a similar problem"
    },
    "mucTieu": {
     "vi": "Nhận dạng đồ thị li độ, vận tốc, gia tốc dựa vào độ lệch pha; quan sát mối liên hệ chuyển động tròn đều – dao động điều hoà; giải Bài 1, 2 SGK. Viết phương trình dao động từ mô hình bàn xoay và từ đồ thị li độ – thời gian; củng cố lí thuyết bằng trò chơi đúng/sai. Kiểm chứng lời giải của chatbot, cải tiến câu lệnh (NLc), đề xuất quy tắc dùng AI trung thực (NLb); tìm bài tập từ nguồn tin cậy (1.1.NC1a), chia sẻ lời giải (2.2.NC1a); vận dụng vào đồng hồ quả lắc.",
     "en": "Identify displacement, velocity and acceleration graphs from their phase differences; observe the link between circular motion and SHM; solve textbook problems 1 and 2. Write the equation of motion from the turntable model and from a displacement–time graph; consolidate theory with a true/false game. Check a chatbot's solution and improve the prompt (NLc), suggest rules for honest AI use (NLb); find problems from reliable sources (1.1.NC1a) and share solutions (2.2.NC1a); apply SHM to a pendulum clock."
    },
    "noiDung": {
     "vi": "PHT 3 = Ví dụ 3 SGK (Hình 4.1); video thí nghiệm Harvard “Circular Motion vs Mass on Spring”, mô phỏng PhET Con lắc lò xo; Bài 1, 2 SGK tr.18. Bài 3 SGK (Hình 4.2: A = 15 cm, ω = 2π rad/s → x = 15cos(2πt) cm; quay 60°: x = 7,5 cm, v ≈ 81,6 cm/s); Bài 4 SGK (Hình 4.3: A = 15 cm, T = 0,12 s, φ = −π/2); 8 câu đúng/sai (thay Blooket). Lời giải chatbot sai do để máy tính chế độ độ; viết lại câu lệnh; 3 quy tắc dùng AI khi học; bài đồng hồ quả lắc (30 dao động trong 60 s, cung lắc 8 cm) và nhiệm vụ đo chu kì thật.",
     "en": "Worksheet 3 = textbook Example 3 (Figure 4.1); the Harvard demo video “Circular Motion vs Mass on Spring” and the PhET simulation Masses and Springs; textbook problems 1 and 2 on page 18. Textbook problem 3 (Figure 4.2: A = 15 cm, ω = 2π rad/s → x = 15 cos(2πt) cm; after 60°: x = 7.5 cm, speed ≈ 81.6 cm/s); problem 4 (Figure 4.3: A = 15 cm, T = 0.12 s, φ = −π/2); 8 true/false statements (instead of Blooket). A chatbot solution that is wrong because of degree mode; rewriting the prompt; 3 rules for using AI in study; the pendulum clock problem (30 oscillations in 60 s, an 8 cm swing) and a task to time a real pendulum."
    },
    "sanPham": {
     "vi": "Đáp án PHT 3 (đường 2 – x, đường 1 – v, đường 3 – a); nhận xét từ thí nghiệm; lời giải Bài 1, 2 (pha tại t = 1 s là 23π/6 rad; x = 10cos(πt) cm, t = 1/3 s). Lời giải Bài 3, 4; điểm trò chơi đúng/sai của các đội. Lỗi của chatbot và câu lệnh đã sửa; bộ quy tắc dùng AI của nhóm; lời giải bài đồng hồ (T = 2 s, f = 0,5 Hz, ω = π rad/s, x = 4cos(πt) cm).",
     "en": "The answer to Worksheet 3 (curve 2 – x, curve 1 – v, curve 3 – a); notes from the experiment; solutions to problems 1 and 2 (phase at t = 1 s is 23π/6 rad; x = 10 cos(πt) cm, t = 1/3 s). Solutions to problems 3 and 4; the teams' scores in the true/false game. The chatbot's mistake and the improved prompt; each group's AI rules; the clock solution (T = 2 s, f = 0.5 Hz, ω = π rad/s, x = 4 cos(πt) cm)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 4.1, giao PHT 3: cá nhân 5 phút; sau đó chiếu video/mô phỏng, giao Bài 1, 2 SGK. GV chiếu Hình 4.2, 4.3, giao mỗi nửa lớp một bài (4 phút), sau đó đổi; tổ chức trò đúng/sai 25 giây mỗi câu. GV chiếu (hoặc phát bản in) lời giải của chatbot, giao nhóm tìm lỗi, viết lại câu lệnh và 3 quy tắc dùng AI; giao bài đồng hồ quả lắc.",
      "en": "T shows Figure 4.1 and sets Worksheet 3: 5 minutes alone; then T plays the video or simulation and sets textbook problems 1 and 2. T shows Figures 4.2 and 4.3 and gives each half of the class one problem (4 minutes), then they swap; T runs the true/false game with 25 seconds per statement. T shows (or hands out) the chatbot's solution; groups find the mistake, rewrite the prompt and write 3 rules for using AI; T sets the pendulum clock problem.",
      "noi": [
       [
        "Which curve leads which? Look at the peaks.",
        "Đường nào sớm pha hơn đường nào? Hãy nhìn các đỉnh."
       ],
       [
        "This half of the class does problem three; that half does problem four.",
        "Nửa lớp này làm bài ba, nửa kia làm bài bốn."
       ],
       [
        "Find the mistake in the chatbot's answer.",
        "Tìm lỗi trong câu trả lời của chatbot."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm PHT 3, xem video, dự đoán rồi quan sát; giải Bài 1, 2 theo cặp. Học sinh đọc hình, giải; các đội giơ thẻ Đúng/Sai (True/False). Nhóm thảo luận 4 phút; tự giải lại; lớp có mạng thử câu lệnh mới với một chatbot và so sánh; giải bài đồng hồ.",
      "en": "Ss do Worksheet 3, watch the video, predict and observe; they solve problems 1 and 2 in pairs. Ss read the figures and solve; teams hold up True/False cards. Groups discuss for 4 minutes and solve the problem again; classes with Internet try the new prompt with a chatbot and compare; Ss solve the clock problem.",
      "noi": [
       [
        "Predict first: will the shadow and the mass stay together?",
        "Dự đoán trước: bóng và vật nặng có luôn trùng nhau không?"
       ],
       [
        "Hold up your card: true or false?",
        "Giơ thẻ lên: đúng hay sai?"
       ],
       [
        "Ask the chatbot to show every step and to use radians.",
        "Yêu cầu chatbot trình bày từng bước và dùng radian."
       ]
      ]
     },
     "baoCao": {
      "vi": "GV gọi ngẫu nhiên học sinh phân biệt ba đồ thị và giải thích bằng độ lệch pha; hai cặp trình bày Bài 1, 2. Đại diện mỗi nửa lớp trình bày lời giải; đội trả lời đúng được điểm, giải thích bằng tiếng Anh được thêm điểm. Hai nhóm đọc câu lệnh đã sửa và quy tắc dùng AI; một học sinh trình bày bài đồng hồ.",
      "en": "T calls random Ss to identify the three graphs and explain using phase differences; two pairs present problems 1 and 2. A student from each half presents the solution; teams score for correct answers and get extra points for explaining in English. Two groups read their improved prompts and AI rules; one student presents the clock problem.",
      "noi": [
       [
        "Number fourteen, which curve is the velocity? Why?",
        "Bạn số mười bốn, đường nào là vận tốc? Vì sao?"
       ],
       [
        "Explain why it is false, please.",
        "Em hãy giải thích vì sao sai."
       ],
       [
        "Read your best rule in English.",
        "Đọc quy tắc hay nhất của nhóm bằng tiếng Anh."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: v sớm pha π/2 so với x, a ngược pha với x; hình chiếu của chuyển động tròn đều là dao động điều hoà – cơ sở của cách tìm φ bằng đường tròn. GV chốt cách đọc đồ thị: A là giá trị cực đại, T là khoảng thời gian giữa hai đỉnh liên tiếp, φ từ x(0) và chiều chuyển động lúc t = 0. GV chốt: AI là trợ lí để kiểm chứng, không làm thay; luôn tự giải trước, ghi rõ khi có dùng AI.",
      "en": "T sums up: v leads x by π/2 and a is in antiphase with x; the projection of uniform circular motion is SHM – the basis of finding φ with the circle. T sums up how to read a graph: A is the peak value, T is the time between two neighbouring peaks, and φ comes from x(0) and the direction of motion at t = 0. T sums up: AI is an assistant for checking, not for doing your work; always solve it yourself first and say when you have used AI.",
      "noi": [
       [
        "The shadow of circular motion is simple harmonic motion.",
        "Bóng của chuyển động tròn đều là dao động điều hoà."
       ],
       [
        "The period is the time between two neighbouring peaks.",
        "Chu kì là thời gian giữa hai đỉnh liên tiếp."
       ],
       [
        "Solve it yourself first, then use AI to check.",
        "Tự giải trước, rồi dùng AI để kiểm tra."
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
     22,
     27
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Đổi câu tự luyện, nhận xét theo bảng kiểm",
     "en": "Swapping practice questions, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Kiểm chứng lời giải của chatbot, cải tiến câu lệnh (NLc), đề xuất quy tắc dùng AI trung thực (NLb); tìm bài tập từ nguồn tin cậy (1.1.NC1a), chia sẻ lời giải (2.2.NC1a); vận dụng vào đồng hồ quả lắc. Củng cố cách giải bài tập dao động điều hoà và từ vựng; tổng kết; nhận nhiệm vụ về nhà.",
     "en": "Check a chatbot's solution and improve the prompt (NLc), suggest rules for honest AI use (NLb); find problems from reliable sources (1.1.NC1a) and share solutions (2.2.NC1a); apply SHM to a pendulum clock. Consolidate the problem-solving steps and the key words; sum up; receive homework."
    },
    "noiDung": {
     "vi": "Lời giải chatbot sai do để máy tính chế độ độ; viết lại câu lệnh; 3 quy tắc dùng AI khi học; bài đồng hồ quả lắc (30 dao động trong 60 s, cung lắc 8 cm) và nhiệm vụ đo chu kì thật. Hộp quà 4 câu trắc nghiệm; ghép thẻ 8 cặp từ; ghi nhớ; nhiệm vụ về nhà; phiếu ra lớp.",
     "en": "A chatbot solution that is wrong because of degree mode; rewriting the prompt; 3 rules for using AI in study; the pendulum clock problem (30 oscillations in 60 s, an 8 cm swing) and a task to time a real pendulum. Mystery boxes with 4 multiple-choice questions; matching 8 word pairs; key points; homework; the exit ticket."
    },
    "sanPham": {
     "vi": "Lỗi của chatbot và câu lệnh đã sửa; bộ quy tắc dùng AI của nhóm; lời giải bài đồng hồ (T = 2 s, f = 0,5 Hz, ω = π rad/s, x = 4cos(πt) cm). Đáp án hộp quà; các cặp thẻ ghép đúng; phiếu ra lớp.",
     "en": "The chatbot's mistake and the improved prompt; each group's AI rules; the clock solution (T = 2 s, f = 0.5 Hz, ω = π rad/s, x = 4 cos(πt) cm). Answers to the mystery boxes; correctly matched cards; the exit ticket."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu (hoặc phát bản in) lời giải của chatbot, giao nhóm tìm lỗi, viết lại câu lệnh và 3 quy tắc dùng AI; giao bài đồng hồ quả lắc. GV tổ chức hộp quà (các đội chọn hộp), ghép thẻ, phát phiếu ra lớp.",
      "en": "T shows (or hands out) the chatbot's solution; groups find the mistake, rewrite the prompt and write 3 rules for using AI; T sets the pendulum clock problem. T runs the mystery boxes (teams choose boxes) and the card matching and hands out the exit ticket.",
      "noi": [
       [
        "Find the mistake in the chatbot's answer.",
        "Tìm lỗi trong câu trả lời của chatbot."
       ],
       [
        "Team three, choose a box.",
        "Đội ba chọn một hộp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận 4 phút; tự giải lại; lớp có mạng thử câu lệnh mới với một chatbot và so sánh; giải bài đồng hồ. Các đội trả lời, học sinh xung phong ghép thẻ, cá nhân làm phiếu ra lớp 2 phút.",
      "en": "Groups discuss for 4 minutes and solve the problem again; classes with Internet try the new prompt with a chatbot and compare; Ss solve the clock problem. Teams answer, volunteers match the cards, and Ss do the exit ticket alone in 2 minutes.",
      "noi": [
       [
        "Ask the chatbot to show every step and to use radians.",
        "Yêu cầu chatbot trình bày từng bước và dùng radian."
       ],
       [
        "Who wants to match the cards?",
        "Em nào xung phong ghép thẻ?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm đọc câu lệnh đã sửa và quy tắc dùng AI; một học sinh trình bày bài đồng hồ. Đội trả lời đúng được điểm; GV công bố đội thắng cả bài.",
      "en": "Two groups read their improved prompts and AI rules; one student presents the clock problem. Teams score for correct answers; T announces the winning team of the lesson.",
      "noi": [
       [
        "Read your best rule in English.",
        "Đọc quy tắc hay nhất của nhóm bằng tiếng Anh."
       ],
       [
        "And the winning team is …",
        "Và đội thắng là …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI là trợ lí để kiểm chứng, không làm thay; luôn tự giải trước, ghi rõ khi có dùng AI. GV tổng kết các bước giải, giao bài về nhà (bài tập SBT, đề luyện tập Bài 4 trên trang, đo chu kì một con lắc), chuẩn bị Bài 5.",
      "en": "T sums up: AI is an assistant for checking, not for doing your work; always solve it yourself first and say when you have used AI. T sums up the steps, sets homework (workbook exercises, the Lesson 4 practice test on the website, timing a pendulum) and asks Ss to prepare Lesson 5.",
      "noi": [
       [
        "Solve it yourself first, then use AI to check.",
        "Tự giải trước, rồi dùng AI để kiểm tra."
       ],
       [
        "Next time: kinetic energy and potential energy in simple harmonic motion.",
        "Buổi sau: động năng và thế năng trong dao động điều hoà."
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
    "vi": "Chương I. Dao động",
    "en": "Chapter I. Oscillations"
   },
   "tieu": {
    "vi": "Bài 4. Bài tập về dao động điều hoà",
    "en": "Lesson 4. Problems on simple harmonic motion"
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
      "vi": "Thời lượng: 2 tiết · Tuần 4–5 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 4–5 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today is a problem-solving lesson on simple harmonic motion.",
     "Chào cả lớp. Hôm nay là tiết bài tập về dao động điều hoà."
    ],
    [
     "We will read equations and graphs, and find the amplitude, the period and the phase.",
     "Ta sẽ đọc phương trình, đồ thị và tìm biên độ, chu kì, pha."
    ],
    [
     "We will also use AI as a smart assistant, and check its answers honestly.",
     "Ta cũng dùng AI như một trợ lí thông minh và kiểm tra câu trả lời của nó một cách trung thực."
    ]
   ],
   "lenh": [
    [
     "Sit in six groups, please.",
     "Các em ngồi thành sáu nhóm."
    ],
    [
     "Take out your calculators and switch them to radian mode.",
     "Lấy máy tính cầm tay ra và chuyển sang chế độ rad."
    ]
   ],
   "tu": [
    [
     "problem",
     "/ˈprɒbləm/",
     "bài tập, bài toán"
    ],
    [
     "simple harmonic motion",
     "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
     "dao động điều hoà"
    ],
    [
     "radian mode",
     "/ˈreɪdiən məʊd/",
     "chế độ rad (máy tính)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Hỏi – đáp nhanh — Bài 3 tiết (Phụ lục III: tuần 4, 5, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính). Gộp 2 tệp PowerPoint của thầy: Phần 1 (ôn tập lí thuyết bằng trò chơi 6 câu hỏi) và Phần 2 (khăn trải bàn PHT 1, 2; PHT 3 đồ thị; Blooket; luyện tập SGK; đồng hồ quả lắc). Tiết 1: slide 1–10 (mở đầu, ôn tập, công thức, Ví dụ 1, 2 SGK, đường tròn tìm φ). Tiết 2: slide 11–17 (khăn trải bàn PHT 1, 2; PHT 3; thí nghiệm; Bài 1, 2 SGK). Tiết 3: slide 18–27 (Bài 3, 4 SGK; đúng/sai; AI; đồng hồ quả lắc; củng cố). Chuẩn bị 6 tờ A0, giấy note, hộp thăm và quà nhỏ."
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
       "vi": "**Kiến thức:** Xác định được biên độ, chu kì, tần số, tần số góc, pha ban đầu, li độ, vận tốc, gia tốc khi biết phương trình hoặc đồ thị của vật dao động điều hoà và ngược lại.",
       "en": "**Knowledge:** Find the amplitude, period, frequency, angular frequency, initial phase, displacement, velocity and acceleration from the equation or the graph of SHM, and the other way round."
      },
      {
       "vi": "**Kiến thức:** Viết được phương trình dao động từ điều kiện ban đầu hoặc từ đồ thị; nhận ra đồ thị li độ, vận tốc, gia tốc dựa vào độ lệch pha.",
       "en": "**Knowledge:** Write the equation of motion from the initial conditions or from a graph; identify the displacement, velocity and acceleration graphs from their phase differences."
      },
      {
       "vi": "**Năng lực:** Vận dụng vào thực tế: xác định chu kì, tần số, tần số góc và viết phương trình dao động của đồng hồ quả lắc.",
       "en": "**Skills:** Apply it to real life: find the period, frequency and angular frequency of a pendulum clock and write its equation of motion."
      },
      {
       "vi": "**Phẩm chất:** Chăm chỉ, hợp tác khi làm việc nhóm; trung thực khi chấm chéo và khi dùng AI hỗ trợ giải bài.",
       "en": "**Attitudes:** Work hard and cooperate in groups; be honest when peer-marking and when using AI to help with problems."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Ôn tập lí thuyết · II. Bài tập ví dụ · III. Luyện tập (khăn trải bàn, đồ thị, bài tập SGK) · IV. Vận dụng",
      "en": "Outline: I. Theory review · II. Worked examples · III. Practice (placemat, graphs, textbook problems) · IV. Application"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "This is a problem lesson. You will work a lot in groups and use your calculators.",
     "Đây là tiết bài tập. Các em sẽ làm việc nhóm nhiều và dùng máy tính cầm tay."
    ]
   ],
   "hoiGV": [
    [
     "Which lessons do we need for today?",
     "Hôm nay ta cần kiến thức của những bài nào?",
     "Lessons 1, 2 and 3: SHM, describing SHM, velocity and acceleration (Bài 1, 2, 3)."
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
     "identify",
     "/aɪˈdentɪfaɪ/",
     "nhận ra, nhận dạng"
    ],
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ]
   ],
   "meo": "Mục tiêu theo “Em đã học”, “Em có thể” của SGK tr.19 (xác định các đại lượng khi biết phương trình hoặc đồ thị và ngược lại; ví dụ đồng hồ quả lắc) và yêu cầu cần đạt của Phụ lục I; PPT Phần 2 slide “Nội dung bài học” (ôn tập lí thuyết – giải bài tập khăn trải bàn, vấn đáp – Blooket)."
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
         "vi": "1.1.NC1a",
         "en": "1.1.NC1a"
        },
        {
         "vi": "Tìm kiếm, chọn lọc bài tập vận dụng cao và học liệu số tin cậy để giải các bài toán dao động phức tạp.",
         "en": "Search for and choose challenging problems and reliable digital materials for complex oscillation problems."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng máy tính cầm tay (trực tuyến), phần mềm giải toán để tính nhanh các đại lượng từ phương trình dao động.",
         "en": "Use an (online) calculator or maths software to calculate the quantities from an equation of motion quickly."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ lời giải và cách phân tích đồ thị với bạn qua nhóm lớp, mạng học tập.",
         "en": "Share solutions and graph-reading methods with classmates through the class group or a learning network."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá đạo đức khi dùng AI giải bài tập (liêm chính học thuật); đề xuất quy tắc dùng AI có trách nhiệm.",
         "en": "Judge the ethics of using AI to solve problems (academic honesty); suggest rules for using AI responsibly."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng chatbot phân tích bài toán phức hợp; cải tiến câu lệnh (prompt) để nhận lời giải chính xác.",
         "en": "Use a chatbot to analyse complex problems; improve your prompt to get an accurate solution."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: dùng AI như một trợ lí thông minh để kiểm chứng kết quả, tối ưu cách giải – nhưng luôn tự giải trước và trung thực.",
      "en": "AI goal: use AI as a smart assistant to check results and improve methods – but always solve it yourself first and be honest."
     }
    }
   ],
   "giang": [
    [
     "Today we use calculators to compute and a chatbot to check.",
     "Hôm nay ta dùng máy tính để tính và chatbot để kiểm tra."
    ],
    [
     "AI can make mistakes. You are still the judge.",
     "AI có thể sai. Em vẫn là người đánh giá."
    ]
   ],
   "hoiGV": [
    [
     "Is it honest to copy a chatbot's solution into your test?",
     "Chép lời giải của chatbot vào bài kiểm tra có trung thực không?",
     "No, it is cheating; use AI only to check or to learn (không, đó là gian lận; chỉ dùng AI để kiểm tra hoặc để học)."
    ]
   ],
   "tu": [
    [
     "prompt",
     "/prɒmpt/",
     "câu lệnh cho AI"
    ],
    [
     "academic honesty",
     "/ˌækəˈdemɪk ˈɒnəsti/",
     "liêm chính học thuật"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 của Phụ lục III (Bài 4: 1.1.NC1a, 5.2.NC1b, 2.2.NC1a; NLb, NLc). Hoạt động cụ thể: slide 7–9 (5.2.NC1b – máy tính chế độ rad), slide 21 (NLb, NLc, 1.1.NC1a), slide 26 (2.2.NC1a – chia sẻ lời giải). Lớp không có mạng vẫn làm được slide 21 với bản in."
  },
  {
   "phut": 5,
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
        "amplitude",
        "biên độ",
        "The amplitude is the maximum displacement of the oscillating object from its equilibrium position."
       ],
       [
        "displacement",
        "li độ",
        "Displacement is measured from the equilibrium position and can be positive or negative."
       ],
       [
        "period",
        "chu kì",
        "The period is the time taken for one complete oscillation."
       ],
       [
        "frequency",
        "tần số",
        "A tuning fork with a frequency of 256 Hz produces 256 oscillations every second."
       ],
       [
        "angular frequency",
        "tần số góc",
        "An object with a period of 0.5 s has an angular frequency of 4π rad/s."
       ],
       [
        "initial phase",
        "pha ban đầu",
        "The initial phase tells us where the object is and which way it is moving at t = 0."
       ],
       [
        "phase difference",
        "độ lệch pha",
        "Phase difference describes how far one oscillation is ahead of or behind another."
       ],
       [
        "antiphase",
        "ngược pha",
        "Two objects oscillating in antiphase move in opposite directions and have a phase difference of π radians."
       ],
       [
        "initial conditions",
        "điều kiện ban đầu",
        "The initial conditions, x₀ and v₀ at t = 0, let us find the amplitude and the initial phase."
       ],
       [
        "maximum speed",
        "tốc độ cực đại",
        "The object reaches its maximum speed, v_max = ωA, as it passes the equilibrium position."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “So sánh với x = A cos(ωt + φ), biên độ là … và tần số góc là …”",
       "en": "Useful language: “Comparing with x = A cos(ωt + φ), the amplitude is … and the angular frequency is ….”"
      },
      {
       "vi": "Mẫu câu: “Đầu tiên ta tìm … . Sau đó thay … vào … .”",
       "en": "Useful language: “First, we find … . Then we substitute … into … .”"
      },
      {
       "vi": "Mẫu câu: “Đường … sớm pha hơn đường … một phần tư chu kì, nên nó là vận tốc.”",
       "en": "Useful language: “Curve … leads curve … by a quarter of a period, so it is the velocity.”"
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
     "Listen and repeat: amplitude, angular frequency, antiphase.",
     "Nghe và nhắc lại: amplitude, angular frequency, antiphase."
    ],
    [
     "You don't have to learn them by heart now. The list stays on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ để trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “pha ban đầu”?",
     "Từ nào có nghĩa là “pha ban đầu”?",
     "Initial phase."
    ],
    [
     "Where does an object reach its maximum speed?",
     "Vật đạt tốc độ cực đại ở đâu?",
     "At the equilibrium position (ở vị trí cân bằng)."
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
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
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
     "initial",
     "/ɪˈnɪʃl/",
     "ban đầu"
    ]
   ],
   "meo": "Tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11) KHÔNG có bảng từ vựng cho Bài 4 (bài bài tập) → tổ tự soạn theo mẫu: 6 từ dùng đúng câu của bảng Lesson 1, 2 (amplitude, displacement, period, frequency, phase difference, antiphase – câu antiphase của tài liệu bị mất chữ π, đã điền lại), 4 từ tự soạn câu. Cách dùng theo tài liệu: phát phiếu từ vựng đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó (amplitude, angular, antiphase); không dịch cả bảng, không bắt học thuộc; cuối bài kiểm tra bằng ghép thẻ (slide 24)."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Kiểm tra nhanh kiến thức",
    "en": "Period 1 · Activity 1. Warm-up: a quick knowledge check"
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
         "vi": "Chu kì – thời gian vật thực hiện một dao động toàn phần.",
         "en": "The time taken for one complete oscillation."
        }
       },
       {
        "dap": "HARMONIC",
        "vt": 0,
        "goiY": {
         "vi": "“Simple … motion” – dao động điều hoà.",
         "en": "“Simple … motion”."
        }
       },
       {
        "dap": "AMPLITUDE",
        "vt": 0,
        "goiY": {
         "vi": "Biên độ – độ lớn cực đại của li độ, kí hiệu A.",
         "en": "The maximum displacement, symbol A."
        }
       },
       {
        "dap": "DISPLACEMENT",
        "vt": 2,
        "goiY": {
         "vi": "Li độ – toạ độ của vật tính từ vị trí cân bằng, kí hiệu x.",
         "en": "The position of the object measured from equilibrium, symbol x."
        }
       },
       {
        "dap": "EQUILIBRIUM",
        "vt": 0,
        "goiY": {
         "vi": "“… position” – vị trí cân bằng, nơi tốc độ lớn nhất.",
         "en": "“… position”, where the speed is greatest."
        }
       }
      ],
      "loiKet": {
       "vi": "PHASE – pha: hôm nay ta luôn chú ý pha ban đầu φ và độ lệch pha!",
       "en": "PHASE – today we always watch the initial phase φ and the phase difference!"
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
     "What is the symbol of the initial phase?",
     "Kí hiệu của pha ban đầu là gì?",
     "φ (phi)."
    ]
   ],
   "lenh": [
    [
     "Team two, choose a row.",
     "Đội hai chọn hàng."
    ],
    [
     "Spell the word, please.",
     "Đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "phase",
     "/feɪz/",
     "pha"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "(sự) cân bằng"
    ]
   ],
   "meo": "Phần thêm (không có trong PPT): ô chữ ôn từ vựng Bài 1–3, dẫn vào trò ôn tập lí thuyết của PPT Phần 1. Thiếu giờ thì mở 2–3 hàng rồi cho đoán từ khoá."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Kiểm tra nhanh kiến thức",
    "en": "Period 1 · Activity 1. Warm-up: a quick knowledge check"
   },
   "tieu": {
    "vi": "Những người nổi tiếng đặt câu hỏi cho em – Hộp câu hỏi may mắn",
    "en": "Famous scientists ask you – Lucky question boxes"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Luật chơi:** có 6 câu hỏi về dao động điều hoà. Mỗi bạn chọn một hộp và trả lời; trả lời đúng được bốc thăm phần quà may mắn. Trả lời bằng tiếng Anh: +2 điểm cho đội.",
      "en": "**Rules:** there are 6 questions about simple harmonic motion. Each student picks a box and answers; a correct answer wins a lucky draw. An answer in English scores two points for the team."
     }
    },
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Câu 1. Viết phương trình của vật dao động điều hoà, nói rõ tên gọi, đơn vị các đại lượng trong phương trình.",
         "en": "Question 1. Write the equation of an object in SHM and give the name and unit of each quantity."
        },
        "dap": {
         "vi": "x = A cos(ωt + φ): x – li độ (m, cm); A – biên độ (m, cm); ω – tần số góc (rad/s); φ – pha ban đầu (rad); (ωt + φ) – pha của dao động ở thời điểm t (rad).",
         "en": "x = A cos(ωt + φ): x – displacement (m, cm); A – amplitude (m, cm); ω – angular frequency (rad/s); φ – initial phase (rad); (ωt + φ) – phase at time t (rad)."
        }
       },
       {
        "cau": {
         "vi": "Câu 2. Thế nào là dao động điều hoà?",
         "en": "Question 2. What is simple harmonic motion?"
        },
        "dap": {
         "vi": "Dao động điều hoà là dao động trong đó li độ của vật là một hàm côsin (hay sin) của thời gian.",
         "en": "SHM is an oscillation in which the displacement of the object is a cosine (or sine) function of time."
        }
       },
       {
        "cau": {
         "vi": "Câu 3. Có thể dùng mối liên hệ giữa dao động điều hoà và chuyển động tròn đều để xác định pha ban đầu, thời gian vật đi từ điểm này đến điểm khác được không?",
         "en": "Question 3. Can we use the link between SHM and uniform circular motion to find the initial phase, or the time to go from one point to another?"
        },
        "dap": {
         "vi": "Được. Hình chiếu của chất điểm chuyển động tròn đều lên một đường kính dao động điều hoà; góc quét Δα = ωΔt nên Δt = Δα/ω; vị trí ban đầu trên đường tròn cho pha ban đầu φ.",
         "en": "Yes. The projection of a point in uniform circular motion onto a diameter moves in SHM; the angle swept is Δα = ωΔt, so Δt = Δα/ω; the starting point on the circle gives the initial phase φ."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm, không cần trả lời.",
         "en": "Lucky box! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Câu 4. Định nghĩa và nêu đơn vị chu kì, tần số của dao động điều hoà.",
         "en": "Question 4. Define the period and the frequency of SHM and give their units."
        },
        "dap": {
         "vi": "Chu kì T là thời gian vật thực hiện một dao động toàn phần (s). Tần số f là số dao động toàn phần thực hiện trong 1 giây (Hz); f = 1/T.",
         "en": "The period T is the time for one complete oscillation (s). The frequency f is the number of complete oscillations per second (Hz); f = 1/T."
        }
       },
       {
        "cau": {
         "vi": "Câu 5. Khi biết phương trình hoặc đồ thị của vật dao động điều hoà, làm thế nào để xác định vận tốc và gia tốc của vật?",
         "en": "Question 5. If we know the equation or the graph of an object in SHM, how can we find its velocity and acceleration?"
        },
        "dap": {
         "vi": "Từ phương trình: v = −ωA sin(ωt + φ), a = −ω²A cos(ωt + φ) = −ω²x. Từ đồ thị: đọc A, T → ω = 2π/T, φ; vận tốc là độ dốc của đồ thị x – t.",
         "en": "From the equation: v = −ωA sin(ωt + φ), a = −ω²A cos(ωt + φ) = −ω²x. From the graph: read A and T, so ω = 2π/T, and φ; the velocity is the gradient of the x–t graph."
        }
       },
       {
        "cau": {
         "vi": "Câu 6. Li độ, vận tốc và gia tốc của vật dao động điều hoà lệch pha nhau thế nào?",
         "en": "Question 6. What are the phase differences between the displacement, velocity and acceleration in SHM?"
        },
        "dap": {
         "vi": "Vận tốc sớm pha π/2 so với li độ; gia tốc ngược pha với li độ và sớm pha π/2 so với vận tốc.",
         "en": "The velocity leads the displacement by π/2; the acceleration is in antiphase with the displacement and leads the velocity by π/2."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "These famous scientists will ask you six questions about simple harmonic motion.",
     "Những nhà khoa học nổi tiếng này sẽ hỏi các em sáu câu về dao động điều hoà."
    ],
    [
     "Pick a box. If your answer is correct, you can draw a lucky prize.",
     "Chọn một hộp. Trả lời đúng thì được bốc thăm phần quà may mắn."
    ],
    [
     "Good luck to you!",
     "Chúc các em may mắn!"
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of angular frequency?",
     "Đơn vị của tần số góc là gì?",
     "Radians per second, rad/s (radian trên giây)."
    ],
    [
     "Where is the speed greatest? Where is the acceleration greatest?",
     "Tốc độ lớn nhất ở đâu? Gia tốc lớn nhất ở đâu?",
     "Speed: at the equilibrium position; acceleration: at the extreme positions (tốc độ: ở VTCB; gia tốc: ở biên)."
    ]
   ],
   "lenh": [
    [
     "Number twenty-one, pick a box, please.",
     "Bạn số hai mươi mốt chọn một hộp."
    ],
    [
     "Who can add something?",
     "Em nào bổ sung?"
    ]
   ],
   "tu": [
    [
     "lucky draw",
     "/ˈlʌki drɔː/",
     "bốc thăm may mắn"
    ],
    [
     "projection",
     "/prəˈdʒekʃn/",
     "hình chiếu"
    ],
    [
     "gradient",
     "/ˈɡreɪdiənt/",
     "độ dốc"
    ]
   ],
   "meo": "Theo PPT Phần 1 (“ÔN TẬP LÝ THUYẾT DAO ĐỘNG ĐIỀU HÒA – LUẬT CHƠI: 6 câu hỏi, trả lời đúng được bốc thăm phần quà may mắn – NHỮNG NGƯỜI NỔI TIẾNG NÀY SẼ ĐẶT CÂU HỎI CHO EM”). Câu 1, 3, 4, 5 lấy đúng chữ PPT; câu 2 và câu 6 trong PPT là hình, không đọc được → tự soạn (thầy thay nếu khác). Dùng nút Gọi số ngẫu nhiên (🎲) để chọn học sinh; hộp quà thứ 4 là hộp may mắn. Có thể giữ hình các nhà khoa học trong PPT gốc của thầy nếu chiếu song song."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ thống công thức và các bước giải",
    "en": "Period 1 · Activity 2.1. Key formulas and solving steps"
   },
   "tieu": {
    "vi": "Kiến thức cần nhớ khi giải bài tập",
    "en": "Key ideas for solving problems"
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
        "vi": "Công thức",
        "en": "Formula"
       },
       {
        "vi": "Ghi chú",
        "en": "Note"
       }
      ],
      "hang": [
       [
        {
         "vi": "Li độ",
         "en": "Displacement"
        },
        {
         "vi": "x = A cos(ωt + φ)",
         "en": "x = A cos(ωt + φ)"
        },
        {
         "vi": "A > 0, ω > 0; φ, (ωt + φ) tính bằng rad",
         "en": "A > 0, ω > 0; φ and (ωt + φ) in rad"
        }
       ],
       [
        {
         "vi": "Chu kì, tần số",
         "en": "Period, frequency"
        },
        {
         "vi": "T = 2π/ω; f = 1/T = ω/(2π)",
         "en": "T = 2π/ω; f = 1/T = ω/(2π)"
        },
        {
         "vi": "N dao động trong thời gian t: T = t/N",
         "en": "N oscillations in time t: T = t/N"
        }
       ],
       [
        {
         "vi": "Vận tốc",
         "en": "Velocity"
        },
        {
         "vi": "v = −ωA sin(ωt + φ); v_max = ωA",
         "en": "v = −ωA sin(ωt + φ); v_max = ωA"
        },
        {
         "vi": "Tốc độ lớn nhất ở vị trí cân bằng",
         "en": "Greatest speed at equilibrium"
        }
       ],
       [
        {
         "vi": "Gia tốc",
         "en": "Acceleration"
        },
        {
         "vi": "a = −ω²x; a_max = ω²A",
         "en": "a = −ω²x; a_max = ω²A"
        },
        {
         "vi": "Luôn hướng về vị trí cân bằng; lớn nhất ở biên",
         "en": "Always towards equilibrium; greatest at the extremes"
        }
       ],
       [
        {
         "vi": "Liên hệ x, v",
         "en": "Link between x and v"
        },
        {
         "vi": "A² = x² + v²/ω²",
         "en": "A² = x² + v²/ω²"
        },
        {
         "vi": "Cùng một thời điểm",
         "en": "At the same instant"
        }
       ],
       [
        {
         "vi": "Độ lệch pha",
         "en": "Phase difference"
        },
        {
         "vi": "v sớm pha π/2 so với x; a ngược pha với x",
         "en": "v leads x by π/2; a is in antiphase with x"
        },
        {
         "vi": "a sớm pha π/2 so với v",
         "en": "a leads v by π/2"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**Chưa đúng dạng cơ bản?** −cos α = cos(α + π); sin α = cos(α − π/2). Ví dụ: x = −3cos(πt) cm = 3cos(πt + π) cm → φ = π.",
       "en": "**Not in standard form?** −cos α = cos(α + π); sin α = cos(α − π/2). Example: x = −3 cos(πt) cm = 3 cos(πt + π) cm → φ = π."
      },
      {
       "vi": "**5.2.NC1b:** chuyển máy tính cầm tay (hoặc máy tính trực tuyến) sang chế độ **rad** trước khi tính cos, sin của pha.",
       "en": "**5.2.NC1b:** switch your calculator (or online calculator) to **radian** mode before working out the cos or sin of a phase."
      }
     ]
    }
   ],
   "giang": [
    [
     "Here are the formulas we need today. Let's read them in English.",
     "Đây là các công thức cần dùng hôm nay. Cùng đọc bằng tiếng Anh."
    ],
    [
     "T equals two pi over omega. v max equals omega A. a equals minus omega squared x.",
     "T bằng hai pi chia omega. v max bằng omega nhân A. a bằng trừ omega bình phương nhân x."
    ],
    [
     "Before you read A, omega and phi, make sure the equation is in standard form.",
     "Trước khi đọc A, ω, φ, hãy chắc chắn phương trình đúng dạng cơ bản."
    ]
   ],
   "hoiGV": [
    [
     "x = −3 cos(πt) cm. What is the initial phase?",
     "x = −3cos(πt) cm. Pha ban đầu bằng bao nhiêu?",
     "φ = π rad, because −cos α = cos(α + π) (vì −cos α = cos(α + π))."
    ],
    [
     "x = 4 sin(2πt) cm. Rewrite it with cosine.",
     "x = 4sin(2πt) cm. Viết lại dưới dạng côsin.",
     "x = 4 cos(2πt − π/2) cm, so φ = −π/2."
    ]
   ],
   "lenh": [
    [
     "Copy the table into your notebook.",
     "Chép bảng vào vở."
    ],
    [
     "Read the formulas aloud with me.",
     "Đọc to các công thức cùng thầy/cô."
    ]
   ],
   "tu": [
    [
     "standard form",
     "/ˈstændəd fɔːm/",
     "dạng cơ bản"
    ],
    [
     "cosine",
     "/ˈkəʊsaɪn/",
     "côsin"
    ],
    [
     "squared",
     "/skweəd/",
     "bình phương"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): HS điền bảng, đối chiếu theo cặp — Tổng hợp từ trang tóm tắt (I. Kiến thức cần nhớ, Ghi nhớ khi giải bài tập) và câu hỏi 1 của SGK tr.17 (“Nếu đề bài cho phương trình không đúng dạng cơ bản thì xác định pha ban đầu thế nào?”). Gắn năng lực số 5.2.NC1b: kiểm tra chế độ rad của máy tính cầm tay – lỗi hay gặp nhất của học sinh."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ thống công thức và các bước giải",
    "en": "Period 1 · Activity 2.1. Key formulas and solving steps"
   },
   "tieu": {
    "vi": "Ví dụ 1: đọc các đại lượng từ phương trình",
    "en": "Example 1: reading quantities from an equation"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Đề (SGK tr.17).** Cho phương trình của một vật dao động điều hoà: x = 5cos(10πt + π/6) (cm). Xác định biên độ A, tần số f, pha ban đầu φ và li độ x của vật tại thời điểm t = 0,05 s.",
      "en": "**Problem (textbook page 17).** An object oscillates according to x = 5 cos(10πt + π/6) (cm). Find the amplitude A, the frequency f, the initial phase φ and the displacement x at t = 0.05 s."
     }
    },
    {
     "ds": [
      {
       "vi": "So sánh với x = A cos(ωt + φ): **A = 5 cm**; ω = 10π rad/s → **f = ω/(2π) = 5 Hz** (T = 0,2 s); **φ = π/6 rad**.",
       "en": "Compare with x = A cos(ωt + φ): **A = 5 cm**; ω = 10π rad/s → **f = ω/(2π) = 5 Hz** (T = 0.2 s); **φ = π/6 rad**."
      },
      {
       "vi": "Tại t = 0,05 s: pha = 10π · 0,05 + π/6 = π/2 + π/6 = 2π/3 → x = 5cos(2π/3) = **−2,5 cm**.",
       "en": "At t = 0.05 s: phase = 10π × 0.05 + π/6 = π/2 + π/6 = 2π/3 → x = 5 cos(2π/3) = **−2.5 cm**."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cũng với vật trên, vận tốc của vật tại t = 0,05 s là",
       "en": "For the same object, its velocity at t = 0.05 s is"
      },
      "chon": [
       {
        "vi": "v ≈ −136 cm/s",
        "en": "v ≈ −136 cm/s"
       },
       {
        "vi": "v ≈ +136 cm/s",
        "en": "v ≈ +136 cm/s"
       },
       {
        "vi": "v ≈ −78,5 cm/s",
        "en": "v ≈ −78.5 cm/s"
       },
       {
        "vi": "v = 0",
        "en": "v = 0"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = −ωA sin(2π/3) = −10π · 5 · (√3/2) = −25√3π ≈ −136 cm/s (vật đang chuyển động theo chiều âm).",
       "en": "v = −ωA sin(2π/3) = −10π × 5 × (√3/2) = −25√3π ≈ −136 cm/s (the object is moving in the negative direction)."
      }
     }
    }
   ],
   "giang": [
    [
     "First, compare the equation with the standard form.",
     "Trước hết, so sánh phương trình với dạng cơ bản."
    ],
    [
     "The amplitude is five centimetres and the angular frequency is ten pi radians per second.",
     "Biên độ là năm xentimét và tần số góc là mười pi radian trên giây."
    ],
    [
     "Then substitute t equals zero point zero five seconds. The displacement is minus two point five centimetres.",
     "Sau đó thay t = 0,05 s. Li độ là −2,5 cm."
    ]
   ],
   "hoiGV": [
    [
     "What does the minus sign of x tell us?",
     "Dấu trừ của x cho biết điều gì?",
     "The object is on the negative side of the equilibrium position (vật ở phía âm so với VTCB)."
    ]
   ],
   "lenh": [
    [
     "Work alone for three minutes.",
     "Làm cá nhân trong ba phút."
    ],
    [
     "Check your calculator mode.",
     "Kiểm tra chế độ máy tính."
    ]
   ],
   "tu": [
    [
     "substitute",
     "/ˈsʌbstɪtjuːt/",
     "thay (số) vào"
    ],
    [
     "compare",
     "/kəmˈpeə(r)/",
     "so sánh"
    ]
   ],
   "meo": "Theo SGK Ví dụ 1 tr.17 (đáp số SGK: A = 5 cm, f = 5 Hz, φ = π/6, x = −2,5 cm – đã tính lại, khớp). Câu hỏi nhanh về vận tốc là phần mở rộng tự soạn: −25√3π = −136,0 cm/s. Phương án −78,5 cm/s là lỗi lấy sin(2π/3) = 1/2 (−25π ≈ −78,5), phương án +136 là lỗi quên dấu trừ, phương án 0 là lỗi nhầm vật đang ở biên."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ thống công thức và các bước giải",
    "en": "Period 1 · Activity 2.1. Key formulas and solving steps"
   },
   "tieu": {
    "vi": "Ví dụ 2: biên độ và pha ban đầu từ điều kiện ban đầu",
    "en": "Example 2: amplitude and initial phase from the initial conditions"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Đề (SGK tr.17–18).** Một vật dao động điều hoà với tần số 2 Hz. Tại thời điểm ban đầu, vật có li độ x₀ = 5 cm và vận tốc v₀ = −30 cm/s. Xác định: a) biên độ và pha ban đầu; b) giá trị cực đại của vận tốc và gia tốc.",
      "en": "**Problem (textbook pages 17–18).** An object oscillates in SHM with frequency 2 Hz. At the initial instant its displacement is x₀ = 5 cm and its velocity is v₀ = −30 cm/s. Find: a) the amplitude and the initial phase; b) the maximum velocity and acceleration."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**a)** ω = 2πf = 4π rad/s. Khi t = 0: x₀ = A cos φ = 5 cm; v₀ = −ωA sin φ = −30 cm/s.",
         "en": "**a)** ω = 2πf = 4π rad/s. At t = 0: x₀ = A cos φ = 5 cm; v₀ = −ωA sin φ = −30 cm/s."
        }
       },
       {
        "p": {
         "vi": "A = √(x₀² + v₀²/ω²) = √(5² + 30²/(4π)²) ≈ **5,54 cm**.",
         "en": "A = √(x₀² + v₀²/ω²) = √(5² + 30²/(4π)²) ≈ **5.54 cm**."
        }
       },
       {
        "p": {
         "vi": "tan φ = −v₀/(ωx₀) = 30/(4π · 5) = 3/(2π); cos φ > 0, sin φ > 0 → **φ ≈ 0,45 rad**.",
         "en": "tan φ = −v₀/(ωx₀) = 30/(4π × 5) = 3/(2π); cos φ > 0 and sin φ > 0 → **φ ≈ 0.45 rad**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**b)** v_max = ωA = 4π · 5,54 ≈ **70 cm/s**.",
         "en": "**b)** v_max = ωA = 4π × 5.54 ≈ **70 cm/s**."
        }
       },
       {
        "p": {
         "vi": "a_max = ω²A = (4π)² · 5,54 ≈ 875 cm/s² = **8,75 m/s²**.",
         "en": "a_max = ω²A = (4π)² × 5.54 ≈ 875 cm/s² = **8.75 m/s²**."
        }
       },
       {
        "p": {
         "vi": "**Kiểm tra:** v₀ < 0 (vật đi về phía âm) → điểm M₀ ở nửa trên đường tròn → φ > 0 ✔.",
         "en": "**Check:** v₀ < 0 (moving in the negative direction) → M₀ is on the upper half of the circle → φ > 0 ✔."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "At t equals zero we know two things: x nought and v nought. These are the initial conditions.",
     "Tại t = 0 ta biết hai điều: x₀ và v₀. Đó là điều kiện ban đầu."
    ],
    [
     "Use A squared equals x squared plus v squared over omega squared to find the amplitude.",
     "Dùng A² = x² + v²/ω² để tìm biên độ."
    ],
    [
     "The velocity is negative, so the initial phase is positive.",
     "Vận tốc âm nên pha ban đầu dương."
    ]
   ],
   "hoiGV": [
    [
     "Why do we need the sign of v nought?",
     "Vì sao cần dấu của v₀?",
     "cos φ alone gives two angles, ±φ; the sign of v₀ chooses one (chỉ cos φ cho hai góc ±φ; dấu của v₀ chọn một)."
    ],
    [
     "Is a max in this problem bigger than g?",
     "a_max trong bài này có lớn hơn g không?",
     "No, 8.75 m/s² is a little less than 9.8 m/s² (không, 8,75 m/s² nhỏ hơn 9,8 m/s² một chút)."
    ]
   ],
   "lenh": [
    [
     "Show your working, step by step.",
     "Trình bày từng bước."
    ]
   ],
   "tu": [
    [
     "initial conditions",
     "/ɪˈnɪʃl kənˈdɪʃnz/",
     "điều kiện ban đầu"
    ],
    [
     "square root",
     "/skweə ruːt/",
     "căn bậc hai"
    ]
   ],
   "meo": "Theo SGK Ví dụ 2 tr.17–18. Tính lại: A = √(25 + 900/157,91) = √30,70 ≈ 5,54 cm; tan φ = 0,4775 → φ = 0,4455 rad ≈ 0,45 rad (SGK ghi 0,44 rad – làm tròn xuống, không ảnh hưởng ý chính); v_max ≈ 69,6 ≈ 70 cm/s; a_max ≈ 874,8 cm/s² ≈ 8,75 m/s². Lưu ý học sinh: đổi a_max sang m/s² (nhân 10⁻²)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ thống công thức và các bước giải",
    "en": "Period 1 · Activity 2.1. Key formulas and solving steps"
   },
   "tieu": {
    "vi": "Dùng chuyển động tròn đều để tìm pha ban đầu và thời gian",
    "en": "Using circular motion to find the initial phase and the time"
   },
   "khoi": [
    {
     "hinh": "vl11-bai04/duong-tron-pha.svg",
     "w": 800,
     "h": 420,
     "alt": "Đường tròn bán kính A, tâm O trên trục Ox. Điểm M₀ ở nửa dưới đường tròn, bán kính OM₀ hợp với Ox góc φ = −π/3; hình chiếu của M₀ lên Ox là x₀ = A/2. Mũi tên chỉ chiều quay ngược chiều kim đồng hồ với tốc độ góc ω. Bên phải: cos φ = x₀/A; M₀ ở nửa dưới thì v₀ > 0, φ < 0; ở nửa trên thì v₀ < 0, φ > 0.",
     "chu": {
      "vi": "Điểm M quay đều ngược chiều kim đồng hồ với tốc độ góc ω; hình chiếu của M lên Ox dao động điều hoà.",
      "en": "Point M turns anticlockwise at angular speed ω; its projection on Ox moves in SHM."
     }
    },
    {
     "ds": [
      {
       "vi": "**Pha ban đầu:** góc giữa OM₀ và trục Ox lúc t = 0 (nửa dưới: φ < 0, nửa trên: φ > 0).",
       "en": "**Initial phase:** the angle between OM₀ and Ox at t = 0 (lower half: φ < 0, upper half: φ > 0)."
      },
      {
       "vi": "**Thời gian:** khi M quét góc Δα thì Δt = Δα/ω. Ví dụ: đi từ x = A đến x = A/2 → Δα = π/3 → Δt = T/6.",
       "en": "**Time:** when M sweeps an angle Δα, Δt = Δα/ω. Example: from x = A to x = A/2, Δα = π/3, so Δt = T/6."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tại t = 0, vật đi qua vị trí cân bằng theo chiều dương. Pha ban đầu là",
       "en": "At t = 0 the object passes the equilibrium position in the positive direction. The initial phase is"
      },
      "chon": [
       {
        "vi": "φ = 0",
        "en": "φ = 0"
       },
       {
        "vi": "φ = π/2",
        "en": "φ = π/2"
       },
       {
        "vi": "φ = −π/2",
        "en": "φ = −π/2"
       },
       {
        "vi": "φ = π",
        "en": "φ = π"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "x₀ = 0 → cos φ = 0; v₀ > 0 → M₀ ở nửa dưới → φ = −π/2.",
       "en": "x₀ = 0 → cos φ = 0; v₀ > 0 → M₀ is on the lower half → φ = −π/2."
      }
     }
    }
   ],
   "giang": [
    [
     "Imagine a point moving around a circle at constant speed. Its shadow on the diameter moves in simple harmonic motion.",
     "Hãy tưởng tượng một điểm chuyển động tròn đều. Bóng của nó trên đường kính dao động điều hoà."
    ],
    [
     "The point turns anticlockwise. On the lower half, its shadow moves in the positive direction.",
     "Điểm quay ngược chiều kim đồng hồ. Ở nửa dưới, bóng của nó đi theo chiều dương."
    ],
    [
     "So if v nought is positive, phi is negative.",
     "Vậy nếu v₀ dương thì φ âm."
    ]
   ],
   "hoiGV": [
    [
     "How long does it take to go from x = A to x = 0?",
     "Đi từ x = A đến x = 0 mất bao lâu?",
     "A quarter of a period, T/4 (Δα = π/2) (một phần tư chu kì)."
    ]
   ],
   "lenh": [
    [
     "Draw the circle in your notebook and mark M nought.",
     "Vẽ đường tròn vào vở và đánh dấu M₀."
    ]
   ],
   "tu": [
    [
     "anticlockwise",
     "/ˌæntiˈklɒkwaɪz/",
     "ngược chiều kim đồng hồ"
    ],
    [
     "sweep an angle",
     "/swiːp ən ˈæŋɡl/",
     "quét một góc"
    ],
    [
     "diameter",
     "/daɪˈæmɪtə(r)/",
     "đường kính"
    ]
   ],
   "meo": "Trả lời câu hỏi 2 của SGK tr.17 (“Có thể sử dụng mối liên hệ giữa dao động điều hoà và chuyển động tròn đều để xác định pha ban đầu, thời gian … được không?”) và câu 3 của trò ôn tập PPT. Hình vẽ mới (vl11-bai04/duong-tron-pha.svg), ví dụ M₀ ứng với x₀ = A/2, v₀ > 0 → φ = −π/3 (khớp PHT 1). Câu hỏi nhanh lấy câu tự kiểm tra 5 của trang tóm tắt. Thiếu giờ thì chuyển phần “thời gian” sang slide 17 (Bài 2b SGK)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Bài tập từ phương trình dao động",
    "en": "Period 1 · Activity 3.1. Problems from the equation of motion"
   },
   "tieu": {
    "vi": "Giải bài tập bằng kĩ thuật khăn trải bàn",
    "en": "Solving problems with the placemat technique"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Có 2 bài tập về dao động điều hoà: **Phiếu học tập 1** (4 câu a → d) và **Phiếu học tập 2**.",
       "en": "There are 2 problems on SHM: **Worksheet 1** (4 parts, a → d) and **Worksheet 2**."
      },
      {
       "vi": "**Bước 1 – Cá nhân (2–3 phút):** mỗi bạn làm độc lập trên giấy note ở góc khăn của mình.",
       "en": "**Step 1 – Alone (2–3 minutes):** each student works on a sticky note in their own corner of the placemat."
      },
      {
       "vi": "**Bước 2 – Nhóm:** thảo luận, thống nhất kết quả chung, ghi vào ô giữa.",
       "en": "**Step 2 – Group:** discuss, agree on one answer and write it in the middle."
      },
      {
       "vi": "**Bước 3 – Chấm chéo:** chuyển “khăn” cho nhóm bên cạnh chấm theo lời giải của GV.",
       "en": "**Step 3 – Peer-marking:** pass the “placemat” to the next group, who mark it with the teacher's solutions."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiêu chí chấm",
        "en": "Marking criteria"
       },
       {
        "vi": "Cách tính",
        "en": "How to count"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cá nhân",
         "en": "Individual"
        },
        {
         "vi": "Số câu đúng / sai của mỗi bạn (giấy note)",
         "en": "Number of right / wrong answers of each student (sticky notes)"
        }
       ],
       [
        {
         "vi": "Nhóm",
         "en": "Group"
        },
        {
         "vi": "Số câu đúng ở ô giữa",
         "en": "Number of right answers in the middle"
        }
       ],
       [
        {
         "vi": "Xếp hạng",
         "en": "Ranking"
        },
        {
         "vi": "Theo số câu đúng của cá nhân trước, sau đó mới tính số câu đúng của nhóm",
         "en": "By individual right answers first, then by group right answers"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today we use the placemat technique. Each of you has a corner of the paper.",
     "Hôm nay ta dùng kĩ thuật khăn trải bàn. Mỗi em có một góc của tờ giấy."
    ],
    [
     "Work alone first, then agree on one answer in the middle.",
     "Làm cá nhân trước, rồi thống nhất một đáp án ở ô giữa."
    ],
    [
     "Be honest when you mark another group's work.",
     "Hãy trung thực khi chấm bài của nhóm bạn."
    ]
   ],
   "hoiGV": [
    [
     "Why do we count individual answers first?",
     "Vì sao đếm câu đúng của cá nhân trước?",
     "So that every member must try, not only the best student (để bạn nào cũng phải làm, không chỉ bạn giỏi nhất)."
    ]
   ],
   "lenh": [
    [
     "Write your name on your sticky note.",
     "Ghi tên lên giấy note của mình."
    ],
    [
     "Pass your placemat clockwise.",
     "Chuyển khăn trải bàn theo chiều kim đồng hồ."
    ]
   ],
   "tu": [
    [
     "placemat",
     "/ˈpleɪsmæt/",
     "khăn trải bàn (kĩ thuật dạy học)"
    ],
    [
     "sticky note",
     "/ˈstɪki nəʊt/",
     "giấy note"
    ],
    [
     "peer-marking",
     "/ˈpɪə ˌmɑːkɪŋ/",
     "chấm chéo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV làm mẫu 1 câu – HS tự làm; bài tập phân mức — Theo PPT Phần 2: “CÓ 2 BÀI TẬP VỀ DAO ĐỘNG ĐIỀU HÒA – PHT 1 được chia thành 4 câu từ a đến d và PHT 2 – SỬ DỤNG KĨ THUẬT KHĂN TRẢI BÀN (LẦN 1) (cá nhân HS làm bài tập độc lập trên giấy note trong 2–3 phút; sau đó thảo luận đưa ra KQ chung)” và “GIẢI BÀI TẬP – CHẤM CHÉO VÀ LẤY KẾT QUẢ” với các tiêu chí chấm. Giữ nguyên quy trình và tiêu chí của thầy."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Bài tập từ phương trình dao động",
    "en": "Period 1 · Activity 3.1. Problems from the equation of motion"
   },
   "tieu": {
    "vi": "Phiếu học tập 1",
    "en": "Worksheet 1"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cho phương trình của một vật dao động điều hoà: **x = 10cos(4πt − π/3) (cm)**.",
      "en": "An object oscillates according to **x = 10 cos(4πt − π/3) (cm)**."
     }
    },
    {
     "ds": [
      {
       "vi": "a. Xác định biên độ A, chu kì T.",
       "en": "a. Find the amplitude A and the period T."
      },
      {
       "vi": "b. Xác định pha ban đầu φ và tần số f.",
       "en": "b. Find the initial phase φ and the frequency f."
      },
      {
       "vi": "c. Xác định li độ x₁ tại thời điểm t₁ = 0,5 s.",
       "en": "c. Find the displacement x₁ at t₁ = 0.5 s."
      },
      {
       "vi": "d. Xác định vận tốc v₁ của vật tại thời điểm t₁ = 0,5 s.",
       "en": "d. Find the velocity v₁ of the object at t₁ = 0.5 s."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kiểm tra nhanh trước khi làm: chu kì của vật là",
       "en": "Quick check before you start: the period of the object is"
      },
      "chon": [
       {
        "vi": "T = 2 s",
        "en": "T = 2 s"
       },
       {
        "vi": "T = 4π s",
        "en": "T = 4π s"
       },
       {
        "vi": "T = 0,25 s",
        "en": "T = 0.25 s"
       },
       {
        "vi": "T = 0,5 s",
        "en": "T = 0.5 s"
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "T = 2π/ω = 2π/(4π) = 0,5 s. (2 s là nhầm với tần số f = 2 Hz.)",
       "en": "T = 2π/ω = 2π/(4π) = 0.5 s. (2 s comes from mixing it up with f = 2 Hz.)"
      }
     }
    }
   ],
   "giang": [
    [
     "Here is Worksheet 1. Read the four parts carefully.",
     "Đây là Phiếu học tập 1. Đọc kĩ bốn câu."
    ],
    [
     "You have three minutes on your own. Remember: radian mode.",
     "Các em có ba phút làm cá nhân. Nhớ: chế độ rad."
    ]
   ],
   "hoiGV": [
    [
     "Is phi positive or negative here?",
     "Ở đây φ dương hay âm?",
     "Negative: φ = −π/3 rad (âm)."
    ]
   ],
   "lenh": [
    [
     "Start now. Three minutes on your own.",
     "Bắt đầu. Ba phút làm cá nhân."
    ],
    [
     "Now discuss and write your group answer in the middle.",
     "Bây giờ thảo luận và ghi đáp án nhóm vào ô giữa."
    ]
   ],
   "tu": [
    [
     "worksheet",
     "/ˈwɜːkʃiːt/",
     "phiếu học tập"
    ],
    [
     "minus pi over three",
     "/ˈmaɪnəs paɪ ˈəʊvə θriː/",
     "trừ pi phần ba"
    ]
   ],
   "meo": "Đề lấy đúng chữ PPT Phần 2 (“PHIẾU HỌC TẬP 1: Cho phương trình của một vật dao động điều hòa: x = 10cos(4πt − π/3) (cm); a. Xác định biên độ A, chu kì T? b. pha ban đầu ϕ và tần số f? c. li độ x1 tại t1 = 0,5s? d. vận tốc v1 tại t1 = 0,5s?”). Câu hỏi nhanh chu kì là phần thêm, giúp học sinh yếu bắt đầu đúng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Bài tập từ phương trình dao động",
    "en": "Period 1 · Activity 3.1. Problems from the equation of motion"
   },
   "tieu": {
    "vi": "Phiếu học tập 1 – Lời giải để chấm chéo",
    "en": "Worksheet 1 – Solutions for peer-marking"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu",
        "en": "Part"
       },
       {
        "vi": "Lời giải",
        "en": "Solution"
       },
       {
        "vi": "Đáp số",
        "en": "Answer"
       }
      ],
      "hang": [
       [
        {
         "vi": "a",
         "en": "a"
        },
        {
         "vi": "So sánh với x = A cos(ωt + φ): A = 10 cm; ω = 4π rad/s → T = 2π/ω",
         "en": "Compare with x = A cos(ωt + φ): A = 10 cm; ω = 4π rad/s → T = 2π/ω"
        },
        {
         "vi": "A = 10 cm; T = 0,5 s",
         "en": "A = 10 cm; T = 0.5 s"
        }
       ],
       [
        {
         "vi": "b",
         "en": "b"
        },
        {
         "vi": "φ = −π/3 rad; f = 1/T = ω/(2π)",
         "en": "φ = −π/3 rad; f = 1/T = ω/(2π)"
        },
        {
         "vi": "φ = −π/3 rad; f = 2 Hz",
         "en": "φ = −π/3 rad; f = 2 Hz"
        }
       ],
       [
        {
         "vi": "c",
         "en": "c"
        },
        {
         "vi": "x₁ = 10cos(4π · 0,5 − π/3) = 10cos(2π − π/3) = 10cos(π/3)",
         "en": "x₁ = 10 cos(4π × 0.5 − π/3) = 10 cos(2π − π/3) = 10 cos(π/3)"
        },
        {
         "vi": "x₁ = 5 cm",
         "en": "x₁ = 5 cm"
        }
       ],
       [
        {
         "vi": "d",
         "en": "d"
        },
        {
         "vi": "v₁ = −ωA sin(2π − π/3) = −40π · (−√3/2) = 20√3π",
         "en": "v₁ = −ωA sin(2π − π/3) = −40π × (−√3/2) = 20√3π"
        },
        {
         "vi": "v₁ ≈ 108,8 cm/s",
         "en": "v₁ ≈ 108.8 cm/s"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Sau 0,5 s = 1 chu kì, vật trở lại đúng trạng thái ban đầu: x₁ = x₀ = 5 cm, v₁ = v₀ > 0 (vật đi theo chiều dương).",
       "en": "After 0.5 s = 1 period, the object is back in its initial state: x₁ = x₀ = 5 cm and v₁ = v₀ > 0 (moving in the positive direction)."
      },
      {
       "vi": "**Kiểm tra bằng công thức:** A² = x² + v²/ω² → 5² + (20√3π)²/(4π)² = 25 + 75 = 100 = 10² ✔.",
       "en": "**Check with the formula:** A² = x² + v²/ω² → 5² + (20√3π)²/(4π)² = 25 + 75 = 100 = 10² ✔."
      }
     ]
    }
   ],
   "giang": [
    [
     "Time is up. Pass your placemat to the next group.",
     "Hết giờ. Chuyển khăn trải bàn cho nhóm bên cạnh."
    ],
    [
     "Mark each part with these solutions. Count the right answers of each student.",
     "Chấm từng câu theo lời giải này. Đếm số câu đúng của từng bạn."
    ],
    [
     "Notice: half a second is exactly one period, so the object is back where it started.",
     "Chú ý: nửa giây đúng bằng một chu kì, nên vật trở về chỗ ban đầu."
    ]
   ],
   "hoiGV": [
    [
     "Why are x₁ and x₀ the same?",
     "Vì sao x₁ bằng x₀?",
     "Because t₁ = 0.5 s is exactly one period (vì t₁ = 0,5 s đúng bằng một chu kì)."
    ]
   ],
   "lenh": [
    [
     "Mark in red pen, please.",
     "Chấm bằng bút đỏ."
    ],
    [
     "Write the score on the top of the placemat.",
     "Ghi điểm ở đầu khăn trải bàn."
    ]
   ],
   "tu": [
    [
     "solution",
     "/səˈluːʃn/",
     "lời giải"
    ],
    [
     "mark",
     "/mɑːk/",
     "chấm điểm"
    ]
   ],
   "meo": "Lời giải tự viết lại vì phần lời giải PHT 1 trong PPT nằm ở hình. Đã tính lại: v₁ = 20√3π = 108,83 cm/s ≈ 1,09 m/s (dương). Lỗi thường gặp: để máy tính chế độ độ (cos(5,236°) ≈ 0,996 → x ≈ 9,96 cm) – dùng lại ở hoạt động AI slide 21."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Bài tập từ đồ thị",
    "en": "Period 2 · Activity 3.2. Problems from graphs"
   },
   "tieu": {
    "vi": "Phiếu học tập 2 – Viết phương trình từ điều kiện ban đầu",
    "en": "Worksheet 2 – Writing the equation from initial conditions"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Đề.** Một vật dao động điều hoà với chu kì 0,5 s và biên độ 4 cm. Tại thời điểm ban đầu, vật có li độ 2 cm và đang chuyển động ngược chiều dương. a) Viết phương trình dao động. b) Tính tốc độ cực đại và gia tốc cực đại của vật.",
      "en": "**Problem.** An object oscillates in SHM with period 0.5 s and amplitude 4 cm. At the initial instant its displacement is 2 cm and it is moving in the negative direction. a) Write the equation of motion. b) Find its maximum speed and maximum acceleration."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**a)** ω = 2π/T = 4π rad/s.",
         "en": "**a)** ω = 2π/T = 4π rad/s."
        }
       },
       {
        "p": {
         "vi": "t = 0: cos φ = x₀/A = 2/4 = 1/2 → φ = ±π/3.",
         "en": "t = 0: cos φ = x₀/A = 2/4 = 1/2 → φ = ±π/3."
        }
       },
       {
        "p": {
         "vi": "v₀ < 0 → M₀ ở nửa trên → φ = +π/3.",
         "en": "v₀ < 0 → M₀ is on the upper half → φ = +π/3."
        }
       },
       {
        "p": {
         "vi": "→ **x = 4cos(4πt + π/3) (cm)**.",
         "en": "→ **x = 4 cos(4πt + π/3) (cm)**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**b)** v_max = ωA = 4π · 4 = 16π ≈ **50,3 cm/s**.",
         "en": "**b)** v_max = ωA = 4π × 4 = 16π ≈ **50.3 cm/s**."
        }
       },
       {
        "p": {
         "vi": "a_max = ω²A = (4π)² · 4 = 64π² ≈ 632 cm/s² ≈ **6,32 m/s²**.",
         "en": "a_max = ω²A = (4π)² × 4 = 64π² ≈ 632 cm/s² ≈ **6.32 m/s²**."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Worksheet 2 asks you to write the equation of motion.",
     "Phiếu học tập 2 yêu cầu viết phương trình dao động."
    ],
    [
     "Find omega from the period, then use cos phi equals x nought over A.",
     "Tìm ω từ chu kì, rồi dùng cos φ = x₀/A."
    ],
    [
     "The object moves in the negative direction, so phi is positive: plus pi over three.",
     "Vật chuyển động theo chiều âm nên φ dương: +π/3."
    ]
   ],
   "hoiGV": [
    [
     "If the object were moving in the positive direction, what would phi be?",
     "Nếu vật đang chuyển động theo chiều dương thì φ bằng bao nhiêu?",
     "φ = −π/3, so x = 4 cos(4πt − π/3) cm."
    ]
   ],
   "lenh": [
    [
     "Same steps: alone first, then the group answer.",
     "Các bước như cũ: cá nhân trước, rồi đáp án nhóm."
    ]
   ],
   "tu": [
    [
     "negative direction",
     "/ˈneɡətɪv dəˈrekʃn/",
     "chiều âm"
    ],
    [
     "write the equation of motion",
     "/raɪt ði ɪˈkweɪʒn əv ˈməʊʃn/",
     "viết phương trình dao động"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đọc đồ thị từng bước; trao đổi cặp — PPT Phần 2 có Phiếu học tập 2 nhưng đề nằm trong hình, không đọc được → bài giảng dùng bài TỰ SOẠN cùng dạng (viết phương trình từ điều kiện ban đầu, như Bài 2 SGK). Thầy thay bằng đề của mình nếu cần (sửa chữ trong khối này). Đã tính: 16π = 50,27 cm/s; 64π² = 631,7 cm/s²."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Bài tập từ đồ thị",
    "en": "Period 2 · Activity 3.2. Problems from graphs"
   },
   "tieu": {
    "vi": "Phiếu học tập 3 – Nhận dạng đồ thị x, v, a",
    "en": "Worksheet 3 – Identifying the x, v and a graphs"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một vật dao động điều hoà với tần số góc ω = 1 rad/s, có đồ thị li độ x, vận tốc v, gia tốc a theo thời gian như hình. Hãy chỉ rõ đồ thị x – t, v – t, a – t (SGK tr.18, Ví dụ 3).",
      "en": "An object oscillates with angular frequency ω = 1 rad/s. Its displacement x, velocity v and acceleration a are plotted against time below. Which graph is x–t, v–t and a–t? (Textbook page 18, Example 3)"
     }
    },
    {
     "hinh": "vl11-bai04/do-thi-x-v-a.svg",
     "w": 800,
     "h": 380,
     "alt": "Ba đường hình sin cùng chu kì T và cùng biên độ trên một hệ trục. Đường 1 (xanh) cực đại tại t = 0, bằng 0 tại T/4, cực tiểu tại T/2. Đường 2 (cam) bằng 0 tại t = 0 rồi tăng, cực đại tại T/4. Đường 3 (đen) bằng 0 tại t = 0 rồi giảm, cực tiểu tại T/4.",
     "chu": {
      "vi": "Hình 4.1 SGK vẽ lại.",
      "en": "Textbook Figure 4.1, redrawn."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đường nào là đồ thị vận tốc v – t?",
       "en": "Which curve is the velocity–time graph?"
      },
      "chon": [
       {
        "vi": "Đường 1",
        "en": "Curve 1"
       },
       {
        "vi": "Đường 2",
        "en": "Curve 2"
       },
       {
        "vi": "Đường 3",
        "en": "Curve 3"
       },
       {
        "vi": "Không xác định được",
        "en": "We cannot tell"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đường 2 và 3 luôn trái dấu (ngược pha) → một là x, một là a; đường 1 là v. Đường 1 đạt cực đại trước đường 2 một phần tư chu kì (sớm pha π/2) → đường 2 là x, đường 1 là v, đường 3 là a.",
       "en": "Curves 2 and 3 always have opposite signs (antiphase), so one is x and the other is a; curve 1 is v. Curve 1 peaks a quarter of a period before curve 2 (leads by π/2), so curve 2 is x, curve 1 is v and curve 3 is a."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the three curves. Two of them are always opposite in sign. Which two?",
     "Nhìn ba đường. Hai đường luôn trái dấu nhau. Đó là hai đường nào?"
    ],
    [
     "Displacement and acceleration are in antiphase. So the other curve is the velocity.",
     "Li độ và gia tốc ngược pha. Vậy đường còn lại là vận tốc."
    ],
    [
     "The velocity leads the displacement by a quarter of a period.",
     "Vận tốc sớm pha hơn li độ một phần tư chu kì."
    ]
   ],
   "hoiGV": [
    [
     "Which two curves are in antiphase?",
     "Hai đường nào ngược pha?",
     "Curves 2 and 3 (đường 2 và 3)."
    ],
    [
     "Why do the three curves have the same height here?",
     "Vì sao ở đây ba đường cao bằng nhau?",
     "Because ω = 1 rad/s, so A, ωA and ω²A have the same number value (vì ω = 1 rad/s nên A, ωA, ω²A có cùng giá trị số)."
    ]
   ],
   "lenh": [
    [
     "Work alone for five minutes.",
     "Làm cá nhân năm phút."
    ],
    [
     "Explain your answer using phase difference.",
     "Giải thích bằng độ lệch pha."
    ]
   ],
   "tu": [
    [
     "curve",
     "/kɜːv/",
     "đường cong, đồ thị"
    ],
    [
     "lead",
     "/liːd/",
     "sớm pha (hơn)"
    ],
    [
     "in antiphase",
     "/ɪn ˈæntifeɪz/",
     "ngược pha"
    ]
   ],
   "meo": "PPT Phần 2: “CÓ 1 BÀI TẬP VỀ ĐỒ THỊ DAO ĐỘNG ĐIỀU HÒA – cá nhân HS làm PHT 3 độc lập trong 5 phút – GV gọi ngẫu nhiên HS để phân biệt ba loại đồ thị”. Hình PHT 3 trong PPT không đọc được; bài giảng dùng Hình 4.1 SGK (Ví dụ 3) vẽ lại. LƯU Ý: lời giải trong PPT ghi “đường 2 là li độ, đường 3 là vận tốc, đường 1 là gia tốc” – KHÁC SGK. Với Hình 4.1 SGK: đường 1 cực đại tại t = 0 (dạng cos), đường 2 dạng sin, đường 3 dạng −sin → x = đường 2, v = đường 1 (sớm pha π/2), a = đường 3 (ngược pha với x) – đúng như SGK. Thầy kiểm tra lại hình trong PPT."
  },
  {
   "them": true,
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3.3. Bài tập dùng chuyển động tròn đều",
    "en": "Period 2 · Activity 3.3. Problems using uniform circular motion"
   },
   "tieu": {
    "vi": "Kiểm chứng: bóng của chuyển động tròn đều và vật nặng gắn lò xo",
    "en": "Check it: the shadow of circular motion and a mass on a spring"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Chuyển động tròn đều và vật nặng gắn lò xo (video thí nghiệm thật)",
          "en": "Circular Motion vs Mass on Spring (real demonstration)"
         },
         "yt": "ZlleypTKfGY",
         "nguon": "YouTube – kênh Harvard Natural Sciences Lecture Demonstrations, miễn phí",
         "kiem": "14/12/2026: YouTube oEmbed trả về tiêu đề “Circular Motion vs Mass on Spring”, kênh Harvard Natural Sciences Lecture Demonstrations (video khoảng 1 phút 18 giây)",
         "ds": [
          {
           "vi": "Trước khi xem: dự đoán – bóng của quả cầu quay tròn và vật nặng dao động có luôn ngang nhau không?",
           "en": "Before watching: predict – will the shadow of the turning ball and the oscillating mass always stay level?"
          },
          {
           "vi": "Quan sát: bóng và vật nặng chuyển động cùng nhau, cùng chu kì, cùng biên độ, cùng pha.",
           "en": "Observe: the shadow and the mass move together, with the same period, the same amplitude and the same phase."
          },
          {
           "vi": "Kết luận: hình chiếu của chuyển động tròn đều là dao động điều hoà (giống Bài 3 SGK – bàn xoay và con lắc).",
           "en": "Conclude: the projection of uniform circular motion is SHM (like textbook problem 3 – the turntable and the pendulum)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Chuyển động tròn đều và vật nặng gắn lò xo (video thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: Circular Motion vs Mass on Spring (real demonstration)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/ZlleypTKfGY",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video ZlleypTKfGY có trong thi-nghiem-thuc-te.js"
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Con lắc lò xo (PhET, tiếng Việt)",
          "en": "Masses and Springs (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_all.html?locale=vi",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "14/12/2026: mở trong trình duyệt, trang tải được, tiêu đề tiếng Việt “Con lắc lò xo”",
         "ds": [
          {
           "vi": "Chọn màn hình đầu, treo một vật vào lò xo, kéo xuống rồi thả; đặt ma sát (damping) bằng 0.",
           "en": "Choose the first screen, hang a mass on a spring, pull it down and let go; set damping to zero."
          },
          {
           "vi": "Dùng thước và đồng hồ bấm giây trong mô phỏng: đo biên độ A và thời gian 10 dao động → T, f, ω.",
           "en": "Use the ruler and the stopwatch in the simulation: measure the amplitude A and the time for 10 oscillations → T, f, ω."
          },
          {
           "vi": "Viết phương trình dao động nếu chọn t = 0 lúc thả vật ở biên dưới (chiều dương hướng xuống): x = A cos(ωt).",
           "en": "Write the equation of motion if t = 0 is when you release the mass at the lowest point (positive direction downwards): x = A cos(ωt)."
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
     "Let's watch a real demonstration. A ball turns in a circle and a mass bounces on a spring.",
     "Cùng xem một thí nghiệm thật. Một quả cầu quay tròn và một vật nặng dao động trên lò xo."
    ],
    [
     "Look at the shadow of the ball and the mass. Do they stay together?",
     "Quan sát bóng của quả cầu và vật nặng. Chúng có luôn ngang nhau không?"
    ],
    [
     "Now measure the period yourself in the simulation and write the equation.",
     "Giờ tự đo chu kì trong mô phỏng và viết phương trình."
    ]
   ],
   "hoiGV": [
    [
     "Why do the shadow and the mass stay level all the time?",
     "Vì sao bóng và vật nặng luôn ngang nhau?",
     "They have the same amplitude, the same period and the same phase (cùng biên độ, cùng chu kì, cùng pha)."
    ],
    [
     "If 10 oscillations take 8 seconds, what is the period?",
     "Nếu 10 dao động mất 8 giây thì chu kì bằng bao nhiêu?",
     "T = 8/10 = 0.8 s."
    ]
   ],
   "lenh": [
    [
     "Predict first, then watch.",
     "Dự đoán trước, rồi xem."
    ],
    [
     "Time ten oscillations, not one.",
     "Bấm giờ mười dao động, không phải một."
    ]
   ],
   "tu": [
    [
     "demonstration",
     "/ˌdemənˈstreɪʃn/",
     "thí nghiệm biểu diễn"
    ],
    [
     "shadow",
     "/ˈʃædəʊ/",
     "bóng"
    ],
    [
     "stopwatch",
     "/ˈstɒpwɒtʃ/",
     "đồng hồ bấm giây"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV làm mẫu, HS làm bài tương tự — Phần thêm (cần mạng): video thí nghiệm thật của Harvard (không phải bài giảng của người khác) – minh hoạ trực tiếp ý “bóng thanh nhỏ và quả nặng đồng pha” của Bài 3 SGK; mô phỏng PhET Con lắc lò xo bản tiếng Việt để học sinh tự đo T, viết phương trình (5.2.NC1b). Nên xem trước video (khoảng 1 phút 18 giây). Không có mạng: bỏ slide này, làm thí nghiệm nhanh bằng con lắc dây treo và đèn pin chiếu bóng lên tường."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3.3. Bài tập dùng chuyển động tròn đều",
    "en": "Period 2 · Activity 3.3. Problems using uniform circular motion"
   },
   "tieu": {
    "vi": "Bài tập luyện tập 1, 2 (SGK tr.18)",
    "en": "Practice problems 1 and 2 (textbook page 18)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bài 1.** Một vật dao động điều hoà có phương trình x = 2cos(4πt − π/6) (cm). Hãy cho biết biên độ, tần số góc, chu kì, tần số, pha ban đầu và pha của dao động ở thời điểm t = 1 s.",
         "en": "**Problem 1.** An object oscillates according to x = 2 cos(4πt − π/6) (cm). Give the amplitude, angular frequency, period, frequency, initial phase and the phase at t = 1 s."
        }
       },
       {
        "p": {
         "vi": "A = 2 cm; ω = 4π rad/s; T = 0,5 s; f = 2 Hz; φ = −π/6 rad; pha tại t = 1 s: 4π − π/6 = **23π/6 rad**.",
         "en": "A = 2 cm; ω = 4π rad/s; T = 0.5 s; f = 2 Hz; φ = −π/6 rad; phase at t = 1 s: 4π − π/6 = **23π/6 rad**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài 2.** Vật dao động điều hoà dọc theo trục Ox, quanh gốc O, biên độ A = 10 cm, chu kì T = 2 s. Tại t = 0, vật có li độ x = A. a) Viết phương trình dao động. b) Xác định thời điểm đầu tiên vật qua vị trí x = 5 cm.",
         "en": "**Problem 2.** An object oscillates along Ox about O with A = 10 cm and T = 2 s. At t = 0, x = A. a) Write the equation of motion. b) Find the first time it passes x = 5 cm."
        }
       },
       {
        "p": {
         "vi": "a) ω = 2π/T = π rad/s; x(0) = A → φ = 0: **x = 10cos(πt) (cm)**. b) cos(πt) = 0,5 → πt = π/3 → **t = 1/3 s ≈ 0,33 s** (= T/6, khớp cách dùng đường tròn).",
         "en": "a) ω = 2π/T = π rad/s; x(0) = A → φ = 0: **x = 10 cos(πt) (cm)**. b) cos(πt) = 0.5 → πt = π/3 → **t = 1/3 s ≈ 0.33 s** (= T/6, as with the circle)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Problem one is about reading the equation. Problem two asks you to write one.",
     "Bài một là đọc phương trình. Bài hai yêu cầu viết phương trình."
    ],
    [
     "For part b, use the circle: from A to A over two, the point sweeps pi over three.",
     "Câu b dùng đường tròn: từ A đến A/2, điểm quét góc π/3."
    ]
   ],
   "hoiGV": [
    [
     "Is the phase at t = 1 s the same state as the phase −π/6?",
     "Pha tại t = 1 s có ứng với cùng trạng thái như pha −π/6 không?",
     "Yes, 23π/6 = 4π − π/6; after 2 full periods the state is the same (có, sau 2 chu kì trạng thái lặp lại)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs.",
     "Làm theo cặp."
    ],
    [
     "Check your answers with the slide.",
     "Đối chiếu đáp án với slide."
    ]
   ],
   "tu": [
    [
     "phase",
     "/feɪz/",
     "pha"
    ],
    [
     "first time",
     "/fɜːst taɪm/",
     "lần đầu tiên"
    ]
   ],
   "meo": "Đề đúng SGK tr.18 (Bài tập luyện tập 1, 2), đáp số tự giải và khớp trang tóm tắt. Thiếu giờ: giao Bài 1 về nhà, chỉ làm Bài 2 trên lớp."
  },
  {
   "phut": 9,
   "hd": {
    "vi": "Tiết 2 · HĐ3.3. Bài tập dùng chuyển động tròn đều",
    "en": "Period 2 · Activity 3.3. Problems using uniform circular motion"
   },
   "tieu": {
    "vi": "Bài 3 (SGK tr.19): bàn xoay và con lắc đơn",
    "en": "Problem 3 (textbook page 19): the turntable and the pendulum"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bàn xoay hình tròn có thanh nhỏ cách tâm 15 cm, được chiếu bằng chùm sáng song song từ phía trước để bóng đổ lên màn. Con lắc đơn dao động điều hoà phía sau với biên độ bằng 15 cm. Bàn quay với tốc độ 2π rad/s; bóng của thanh nhỏ và quả nặng luôn trùng nhau. a) Vì sao hai dao động đồng pha? b) Viết phương trình dao động của con lắc (gốc thời gian ở vị trí như hình). c) Bàn quay thêm 60°: tính li độ và tốc độ của con lắc.",
      "en": "A turntable has a small rod 15 cm from its centre. Parallel light from the front casts its shadow on a screen. A pendulum behind it oscillates with amplitude 15 cm. The table turns at 2π rad/s, and the shadows of the rod and the bob always coincide. a) Why are the two motions in phase? b) Write the pendulum's equation (t = 0 at the position in the figure). c) After the table turns 60°, find the pendulum's displacement and speed."
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai04/ban-xoay.svg",
        "w": 800,
        "h": 430,
        "alt": "Nhìn từ trên xuống: bàn xoay tròn bán kính 15 cm, thanh nhỏ ở mép bàn bên phải ngang tâm (lúc t = 0) và vị trí sau khi quay 60°. Ánh sáng song song chiếu từ phía trước lên màn; bóng thanh nhỏ trùng với quả nặng con lắc. Sau khi quay 60°, bóng ở x = 7,5 cm.",
        "chu": {
         "vi": "Hình 4.2 vẽ lại dạng nhìn từ trên xuống.",
         "en": "Figure 4.2 redrawn as a top view."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**a)** Bóng thanh nhỏ là hình chiếu của chuyển động tròn đều → dao động điều hoà; bóng và quả nặng luôn trùng nhau nên cùng li độ ở mọi thời điểm → **cùng A, ω, φ (đồng pha)**.",
         "en": "**a)** The rod's shadow is the projection of uniform circular motion, so it moves in SHM; it always coincides with the bob, so they have the same displacement at every instant → **same A, ω and φ (in phase)**."
        }
       },
       {
        "p": {
         "vi": "**b)** A = 15 cm; ω = 2π rad/s; t = 0 vật ở biên dương (x = A) → φ = 0: **x = 15cos(2πt) (cm)**.",
         "en": "**b)** A = 15 cm; ω = 2π rad/s; at t = 0 the bob is at the positive extreme (x = A) → φ = 0: **x = 15 cos(2πt) (cm)**."
        }
       },
       {
        "p": {
         "vi": "**c)** Pha = 60° = π/3: x = 15cos(π/3) = **7,5 cm**; tốc độ |v| = ωA sin(π/3) = 2π · 15 · (√3/2) = 15√3π ≈ **81,6 cm/s**.",
         "en": "**c)** Phase = 60° = π/3: x = 15 cos(π/3) = **7.5 cm**; speed |v| = ωA sin(π/3) = 2π × 15 × (√3/2) = 15√3π ≈ **81.6 cm/s**."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The shadow of the rod and the bob are always together. What does that tell us?",
     "Bóng thanh nhỏ và quả nặng luôn trùng nhau. Điều đó cho ta biết gì?"
    ],
    [
     "They have the same amplitude, the same angular frequency and the same phase.",
     "Chúng có cùng biên độ, cùng tần số góc và cùng pha."
    ],
    [
     "When the table turns sixty degrees, the phase of the pendulum is pi over three.",
     "Khi bàn quay sáu mươi độ, pha của con lắc là π/3."
    ]
   ],
   "hoiGV": [
    [
     "How long does the table take to turn 60°?",
     "Bàn quay 60° mất bao lâu?",
     "Δt = (π/3)/(2π) = 1/6 s ≈ 0.17 s."
    ],
    [
     "Is the pendulum moving towards or away from the equilibrium position at that moment?",
     "Lúc đó con lắc đang đi về phía VTCB hay ra xa?",
     "Towards the equilibrium position (đi về phía VTCB, v < 0)."
    ]
   ],
   "lenh": [
    [
     "This half of the class: problem three. That half: problem four.",
     "Nửa lớp này làm bài ba, nửa kia làm bài bốn."
    ]
   ],
   "tu": [
    [
     "turntable",
     "/ˈtɜːnteɪbl/",
     "bàn xoay"
    ],
    [
     "coincide",
     "/ˌkəʊɪnˈsaɪd/",
     "trùng nhau"
    ],
    [
     "in phase",
     "/ɪn feɪz/",
     "cùng pha, đồng pha"
    ]
   ],
   "meo": "Đề theo SGK Bài 3 tr.19 (Hình 4.2: thanh nhỏ cách tâm 15 cm, tốc độ quay 2π rad/s; trong hình thanh nhỏ và quả nặng ở vị trí biên). Đã tính: x = 7,5 cm; |v| = 15√3π = 81,62 cm/s ≈ 0,82 m/s (vận tốc mang dấu âm nếu chiều dương hướng ra biên ban đầu). Hình vẽ lại nhìn từ trên xuống cho dễ thấy hình chiếu; thầy có thể chiếu Hình 4.2 trong SGK song song. Liên hệ video slide 16."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3.3. Bài tập dùng chuyển động tròn đều",
    "en": "Period 2 · Activity 3.3. Problems using uniform circular motion"
   },
   "tieu": {
    "vi": "Bài 4 (SGK tr.19): viết phương trình từ đồ thị",
    "en": "Problem 4 (textbook page 19): the equation from a graph"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hình 4.3 là đồ thị li độ – thời gian của một vật dao động điều hoà. a) Xác định biên độ, chu kì, tần số, tần số góc và pha ban đầu. b) Viết phương trình dao động của vật.",
      "en": "Figure 4.3 is the displacement–time graph of an object in SHM. a) Find the amplitude, period, frequency, angular frequency and initial phase. b) Write the equation of motion."
     }
    },
    {
     "hinh": "vl11-bai04/do-thi-hinh-4-3.svg",
     "w": 800,
     "h": 400,
     "alt": "Đồ thị li độ x (cm) theo thời gian t (ms), mỗi ô 20 ms × 5 cm. Đường hình sin bắt đầu từ x = 0 tại t = 0 rồi tăng, đạt cực đại 15 cm tại 30 ms, về 0 tại 60 ms, cực tiểu −15 cm tại 90 ms, về 0 tại 120 ms, cực đại lại tại 150 ms.",
     "chu": {
      "vi": "Hình 4.3 SGK vẽ lại (thêm nhãn 15 và −15).",
      "en": "Textbook Figure 4.3, redrawn (with the labels 15 and −15 added)."
     }
    },
    {
     "ds": [
      {
       "vi": "**a)** A = 15 cm; T = 120 ms = 0,12 s; f = 1/T ≈ 8,33 Hz; ω = 2π/T = 50π/3 ≈ 52,4 rad/s.",
       "en": "**a)** A = 15 cm; T = 120 ms = 0.12 s; f = 1/T ≈ 8.33 Hz; ω = 2π/T = 50π/3 ≈ 52.4 rad/s."
      },
      {
       "vi": "t = 0: x₀ = 0 và li độ đang tăng (v₀ > 0) → **φ = −π/2**.",
       "en": "At t = 0: x₀ = 0 and the displacement is increasing (v₀ > 0) → **φ = −π/2**."
      },
      {
       "vi": "**b)** **x = 15cos(50πt/3 − π/2) (cm)**, t tính bằng giây.",
       "en": "**b)** **x = 15 cos(50πt/3 − π/2) (cm)**, with t in seconds."
      }
     ]
    }
   ],
   "giang": [
    [
     "Read the amplitude from the highest point of the graph: fifteen centimetres.",
     "Đọc biên độ ở điểm cao nhất của đồ thị: mười lăm xentimét."
    ],
    [
     "The period is the time between two neighbouring peaks: one hundred and twenty milliseconds.",
     "Chu kì là thời gian giữa hai đỉnh liên tiếp: một trăm hai mươi mili giây."
    ],
    [
     "At t equals zero the object is at equilibrium and moving up, so phi is minus pi over two.",
     "Tại t = 0 vật ở VTCB và đang đi lên, nên φ = −π/2."
    ]
   ],
   "hoiGV": [
    [
     "Why must we change milliseconds to seconds?",
     "Vì sao phải đổi mili giây sang giây?",
     "ω must be in rad/s, so T must be in seconds (ω phải tính bằng rad/s nên T phải tính bằng giây)."
    ],
    [
     "At which times is the speed greatest?",
     "Tốc độ lớn nhất vào những thời điểm nào?",
     "When x = 0: t = 0, 60 ms, 120 ms (khi vật qua VTCB)."
    ]
   ],
   "lenh": [
    [
     "Read the graph carefully: each square is twenty milliseconds.",
     "Đọc đồ thị cẩn thận: mỗi ô là hai mươi mili giây."
    ]
   ],
   "tu": [
    [
     "peak",
     "/piːk/",
     "đỉnh"
    ],
    [
     "millisecond",
     "/ˈmɪlisekənd/",
     "mili giây"
    ],
    [
     "neighbouring",
     "/ˈneɪbərɪŋ/",
     "liên tiếp, kề nhau"
    ]
   ],
   "meo": "Đề theo SGK Bài 4 tr.19. Hình 4.3 SGK chỉ ghi số 10, 5, 0, −5, −10 trên trục x nhưng đỉnh đồ thị cao hơn vạch 10 đúng một ô → A = 15 cm (đã đọc trên trang sách; thầy xem lại sách in). Chu kì 120 ms (đỉnh tại 30 ms và 150 ms). ω = 2π/0,12 = 52,36 rad/s; f = 8,33 Hz. Có thể viết tương đương x = 15sin(50πt/3) cm."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3.3. Bài tập dùng chuyển động tròn đều",
    "en": "Period 2 · Activity 3.3. Problems using uniform circular motion"
   },
   "tieu": {
    "vi": "Trò chơi: Đúng hay sai? (thay cho Blooket)",
    "en": "Game: True or false? (instead of Blooket)"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 25,
      "cau": [
       {
        "vi": "Vật dao động theo phương trình x = 4cos(2πt) cm có chu kì 1 s.",
        "en": "An object with x = 4 cos(2πt) cm has a period of 1 s.",
        "dung": true,
        "giai": {
         "vi": "Đúng: T = 2π/ω = 2π/(2π) = 1 s.",
         "en": "True: T = 2π/ω = 2π/(2π) = 1 s."
        }
       },
       {
        "vi": "Tốc độ cực đại của vật đó là 8 cm/s.",
        "en": "The maximum speed of that object is 8 cm/s.",
        "dung": false,
        "giai": {
         "vi": "Sai: v_max = ωA = 2π · 4 = 8π ≈ 25,1 cm/s.",
         "en": "False: v_max = ωA = 2π × 4 = 8π ≈ 25.1 cm/s."
        }
       },
       {
        "vi": "Gia tốc của vật dao động điều hoà luôn hướng về vị trí cân bằng.",
        "en": "The acceleration of an object in SHM always points towards the equilibrium position.",
        "dung": true,
        "giai": {
         "vi": "Đúng: a = −ω²x luôn ngược dấu với li độ.",
         "en": "True: a = −ω²x always has the opposite sign to x."
        }
       },
       {
        "vi": "Ở vị trí biên, tốc độ của vật lớn nhất.",
        "en": "At an extreme position, the speed is greatest.",
        "dung": false,
        "giai": {
         "vi": "Sai: ở biên v = 0; tốc độ lớn nhất ở vị trí cân bằng.",
         "en": "False: at an extreme v = 0; the speed is greatest at equilibrium."
        }
       },
       {
        "vi": "Vận tốc sớm pha π/2 so với li độ.",
        "en": "The velocity leads the displacement by π/2.",
        "dung": true,
        "giai": {
         "vi": "Đúng: v = −ωA sin(ωt + φ) = ωA cos(ωt + φ + π/2).",
         "en": "True: v = −ωA sin(ωt + φ) = ωA cos(ωt + φ + π/2)."
        }
       },
       {
        "vi": "Vật có ω = 5 rad/s; khi li độ 4 cm thì tốc độ 15 cm/s. Biên độ là 5 cm.",
        "en": "An object has ω = 5 rad/s; when x = 4 cm its speed is 15 cm/s. Its amplitude is 5 cm.",
        "dung": true,
        "giai": {
         "vi": "Đúng: A = √(4² + 15²/5²) = √(16 + 9) = 5 cm.",
         "en": "True: A = √(4² + 15²/5²) = √(16 + 9) = 5 cm."
        }
       },
       {
        "vi": "Phương trình x = −3cos(πt) cm có pha ban đầu φ = 0.",
        "en": "The equation x = −3 cos(πt) cm has initial phase φ = 0.",
        "dung": false,
        "giai": {
         "vi": "Sai: x = 3cos(πt + π) cm → φ = π.",
         "en": "False: x = 3 cos(πt + π) cm → φ = π."
        }
       },
       {
        "vi": "Tại t = 0 vật qua vị trí cân bằng theo chiều dương thì φ = π/2.",
        "en": "If the object passes equilibrium in the positive direction at t = 0, then φ = π/2.",
        "dung": false,
        "giai": {
         "vi": "Sai: v₀ > 0 → φ = −π/2.",
         "en": "False: v₀ > 0 → φ = −π/2."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Think fast! You have twenty-five seconds for each statement.",
     "Nghĩ nhanh nhé! Mỗi câu có hai mươi lăm giây."
    ],
    [
     "If it is false, tell us why in English.",
     "Nếu sai, hãy nói vì sao bằng tiếng Anh."
    ]
   ],
   "hoiGV": [
    [
     "Statement seven is false. How do we fix it?",
     "Câu bảy sai. Sửa thế nào cho đúng?",
     "Write it as 3 cos(πt + π), so φ = π (viết thành 3cos(πt + π) nên φ = π)."
    ]
   ],
   "lenh": [
    [
     "Hold up your True or False card.",
     "Giơ thẻ Đúng hoặc Sai lên."
    ],
    [
     "Explain why it is false.",
     "Giải thích vì sao sai."
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "phát biểu, mệnh đề"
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
   "meo": "PPT Phần 2 dùng Blooket (10 câu trắc nghiệm lí thuyết, học sinh trả lời bằng điện thoại, lấy TOP 5; liên kết của thầy: https://dashboard.blooket.com/set/64aac4b4acad8bc033c74231 – cần tài khoản và mạng). Bài giảng thay bằng trò đúng/sai chạy ngay trên slide (không cần mạng, không cần điện thoại); lớp có mạng thầy vẫn dùng Blooket như cũ. Câu 6 lấy câu tự kiểm tra 3 của trang tóm tắt."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3.3. Bài tập dùng chuyển động tròn đều",
    "en": "Period 2 · Activity 3.3. Problems using uniform circular motion"
   },
   "tieu": {
    "vi": "AI là trợ lí, không làm thay: kiểm chứng lời giải của chatbot",
    "en": "AI is an assistant, not a substitute: checking a chatbot's solution"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu lệnh của một bạn:** “Giải: x = 10cos(4πt − π/3) cm, tìm li độ tại t = 0,5 s.”",
      "en": "**A student's prompt:** “Solve: x = 10 cos(4πt − π/3) cm, find the displacement at t = 0.5 s.”"
     }
    },
    {
     "p": {
      "vi": "**Chatbot trả lời (giả định):** “Pha = 4π · 0,5 − π/3 ≈ 5,236. cos(5,236°) ≈ 0,996 → x ≈ 9,96 cm.”",
      "en": "**Chatbot's answer (sample):** “Phase = 4π × 0.5 − π/3 ≈ 5.236. cos(5.236°) ≈ 0.996 → x ≈ 9.96 cm.”"
     }
    },
    {
     "ds": [
      {
       "vi": "**NLc – Tìm lỗi và sửa câu lệnh:** chatbot coi 5,236 là **độ** thay vì **rad** → đúng là x = 10cos(5π/3) = 5 cm. Câu lệnh tốt hơn: “Giải từng bước, pha tính bằng radian, kiểm tra lại bằng A² = x² + v²/ω².”",
       "en": "**NLc – Find the mistake and improve the prompt:** the chatbot treated 5.236 as **degrees**, not **radians** → the right answer is x = 10 cos(5π/3) = 5 cm. A better prompt: “Solve step by step, use radians for the phase, and check with A² = x² + v²/ω².”"
      },
      {
       "vi": "**NLb – Quy tắc dùng AI trung thực:** (1) tự giải trước, AI chỉ để kiểm tra; (2) không dùng AI trong giờ kiểm tra; (3) ghi rõ “có dùng AI” khi nộp bài.",
       "en": "**NLb – Rules for honest AI use:** (1) solve it yourself first and use AI only to check; (2) no AI during tests; (3) say “AI was used” when you hand in your work."
      },
      {
       "vi": "**1.1.NC1a:** tìm thêm 2 bài tập vận dụng ở nguồn tin cậy (SGK, sách bài tập, đề luyện tập Bài 4 trên trang Góc Lý – Tin) – không lấy lời giải trôi nổi chưa kiểm chứng.",
       "en": "**1.1.NC1a:** find 2 more problems from reliable sources (the textbook, the workbook, the Lesson 4 practice test on the class website) – not unchecked solutions from random websites."
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is a chatbot's answer. Is it correct? Check it with your calculator.",
     "Đây là câu trả lời của một chatbot. Có đúng không? Kiểm tra bằng máy tính của em."
    ],
    [
     "The chatbot used degrees, but the phase is in radians.",
     "Chatbot dùng độ, nhưng pha tính bằng radian."
    ],
    [
     "AI can help us check, but we must solve it ourselves first and be honest.",
     "AI có thể giúp ta kiểm tra, nhưng ta phải tự giải trước và trung thực."
    ]
   ],
   "hoiGV": [
    [
     "What is wrong with the chatbot's answer?",
     "Câu trả lời của chatbot sai ở đâu?",
     "It used degree mode; in radians cos(5π/3) = 0.5, so x = 5 cm (dùng chế độ độ; tính theo rad thì x = 5 cm)."
    ],
    [
     "How can you make your prompt better?",
     "Làm sao để câu lệnh tốt hơn?",
     "Ask for steps, say “use radians”, ask it to check the answer (yêu cầu từng bước, ghi rõ dùng radian, yêu cầu tự kiểm tra)."
    ],
    [
     "Is it fair to use AI during a test?",
     "Dùng AI trong giờ kiểm tra có công bằng không?",
     "No, it is cheating (không, đó là gian lận)."
    ]
   ],
   "lenh": [
    [
     "Work in your groups for four minutes.",
     "Làm việc nhóm bốn phút."
    ],
    [
     "Write one improved prompt and three rules.",
     "Viết một câu lệnh đã cải tiến và ba quy tắc."
    ]
   ],
   "tu": [
    [
     "degree mode",
     "/dɪˈɡriː məʊd/",
     "chế độ độ (máy tính)"
    ],
    [
     "substitute",
     "/ˈsʌbstɪtjuːt/",
     "(người, vật) thay thế"
    ],
    [
     "cheating",
     "/ˈtʃiːtɪŋ/",
     "gian lận"
    ]
   ],
   "meo": "Hoạt động năng lực số/AI theo Phụ lục III: NLc (cải tiến câu lệnh để nhận lời giải chính xác), NLb (liêm chính học thuật, đề xuất quy tắc dùng AI có trách nhiệm), 1.1.NC1a (tìm bài tập từ nguồn tin cậy). Lời giải chatbot là VÍ DỤ GIẢ ĐỊNH (lỗi để máy tính ở chế độ độ – lỗi học sinh hay gặp nhất của PHT 1), không phải kết quả của một công cụ cụ thể. Lớp không có mạng: in câu trả lời này ra giấy; lớp có mạng: cho một nhóm thử câu lệnh cũ và câu lệnh mới với chatbot rồi so sánh. 2.2.NC1a thực hiện ở nhiệm vụ về nhà (slide 26)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: dao động của quả lắc đồng hồ",
    "en": "Application: the swing of a pendulum clock"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Bài toán.** Quả lắc của một đồng hồ treo tường thực hiện 30 dao động toàn phần trong 60 s. Khoảng cách giữa hai vị trí biên là 8 cm (coi quỹ đạo gần đúng là đoạn thẳng). Chọn t = 0 khi quả lắc ở biên dương. a) Tính chu kì, tần số, tần số góc. b) Viết phương trình dao động và tính tốc độ cực đại.",
      "en": "**Problem.** The pendulum of a wall clock makes 30 complete oscillations in 60 s. The distance between its two extreme positions is 8 cm (treat the path as a straight line). Take t = 0 when it is at the positive extreme. a) Find the period, frequency and angular frequency. b) Write the equation of motion and find the maximum speed."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**a)** T = 60/30 = **2 s**; f = 1/T = **0,5 Hz**; ω = 2π/T = **π rad/s**.",
         "en": "**a)** T = 60/30 = **2 s**; f = 1/T = **0.5 Hz**; ω = 2π/T = **π rad/s**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**b)** A = 8/2 = 4 cm; φ = 0: **x = 4cos(πt) (cm)**; v_max = ωA = 4π ≈ **12,6 cm/s**.",
         "en": "**b)** A = 8/2 = 4 cm; φ = 0: **x = 4 cos(πt) (cm)**; v_max = ωA = 4π ≈ **12.6 cm/s**."
        }
       }
      ]
     ]
    },
    {
     "ds": [
      {
       "vi": "**Nhiệm vụ nhóm (5.2.NC1b):** dùng đồng hồ bấm giây của điện thoại đo thời gian 10 dao động của một đồng hồ quả lắc (hoặc con lắc tự làm bằng dây và vật nặng) → tính T, f, ω và viết phương trình.",
       "en": "**Group task (5.2.NC1b):** use a phone stopwatch to time 10 oscillations of a pendulum clock (or a home-made pendulum of string and a small mass) → calculate T, f, ω and write the equation."
      }
     ]
    }
   ],
   "giang": [
    [
     "Many Vietnamese homes have a pendulum clock. Let's describe its motion with an equation.",
     "Nhiều nhà ở Việt Nam có đồng hồ quả lắc. Cùng mô tả dao động của nó bằng phương trình."
    ],
    [
     "Thirty oscillations in sixty seconds, so the period is two seconds.",
     "Ba mươi dao động trong sáu mươi giây, nên chu kì là hai giây."
    ],
    [
     "The distance between the two extremes is twice the amplitude.",
     "Khoảng cách giữa hai biên bằng hai lần biên độ."
    ]
   ],
   "hoiGV": [
    [
     "Why do we time ten oscillations instead of one?",
     "Vì sao đo thời gian mười dao động thay vì một?",
     "To reduce the error of starting and stopping the stopwatch (để giảm sai số khi bấm đồng hồ)."
    ],
    [
     "Why is the amplitude 4 cm, not 8 cm?",
     "Vì sao biên độ là 4 cm, không phải 8 cm?",
     "8 cm is the path length between the two extremes, which is 2A (8 cm là chiều dài quỹ đạo = 2A)."
    ]
   ],
   "lenh": [
    [
     "Time ten swings with your phone.",
     "Dùng điện thoại bấm giờ mười dao động."
    ]
   ],
   "tu": [
    [
     "pendulum clock",
     "/ˈpendjələm klɒk/",
     "đồng hồ quả lắc"
    ],
    [
     "path length",
     "/pɑːθ leŋθ/",
     "chiều dài quỹ đạo"
    ],
    [
     "swing",
     "/swɪŋ/",
     "(sự) đung đưa, lần lắc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đổi câu tự luyện, nhận xét theo bảng kiểm — Theo PPT Phần 2 (“Thực hành nhóm – Xác định chu kì, tần số, tần số góc của đồng hồ quả lắc bất kì”) và “Em có thể” của SGK tr.19 (ví dụ đồng hồ quả lắc). Số liệu bài toán tự đặt cho dễ tính. Phần đo thật có thể giao về nhà nếu thiếu giờ (xem slide 26)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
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
         "vi": "Vật dao động theo phương trình x = 6cos(5πt + π/4) cm. Tần số dao động là",
         "en": "An object oscillates according to x = 6 cos(5πt + π/4) cm. Its frequency is"
        },
        "chon": [
         "5 Hz",
         "2,5 Hz / 2.5 Hz",
         "5π Hz",
         "0,4 Hz / 0.4 Hz"
        ],
        "dung": 1,
        "dap": {
         "vi": "f = ω/(2π) = 5π/(2π) = 2,5 Hz.",
         "en": "f = ω/(2π) = 5π/(2π) = 2.5 Hz."
        }
       },
       {
        "cau": {
         "vi": "Vật dao động điều hoà trên quỹ đạo dài 12 cm, thực hiện 20 dao động trong 10 s. Tốc độ cực đại là",
         "en": "An object in SHM moves along a path 12 cm long and makes 20 oscillations in 10 s. Its maximum speed is"
        },
        "chon": [
         "37,7 cm/s / 37.7 cm/s",
         "150,8 cm/s / 150.8 cm/s",
         "75,4 cm/s / 75.4 cm/s",
         "24 cm/s"
        ],
        "dung": 2,
        "dap": {
         "vi": "A = 6 cm; T = 0,5 s → ω = 4π rad/s; v_max = ωA = 24π ≈ 75,4 cm/s.",
         "en": "A = 6 cm; T = 0.5 s → ω = 4π rad/s; v_max = ωA = 24π ≈ 75.4 cm/s."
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
         "vi": "Vật dao động với tần số góc 10 rad/s, biên độ 5 cm. Khi li độ là 3 cm thì tốc độ của vật là",
         "en": "An object oscillates with ω = 10 rad/s and A = 5 cm. When x = 3 cm its speed is"
        },
        "chon": [
         "30 cm/s",
         "50 cm/s",
         "20 cm/s",
         "40 cm/s"
        ],
        "dung": 3,
        "dap": {
         "vi": "v = ω√(A² − x²) = 10 · √(25 − 9) = 40 cm/s (gia tốc khi đó a = −ω²x = −300 cm/s² = −3 m/s²).",
         "en": "v = ω√(A² − x²) = 10 × √(25 − 9) = 40 cm/s (the acceleration is then a = −ω²x = −300 cm/s² = −3 m/s²)."
        }
       },
       {
        "cau": {
         "vi": "Li độ và gia tốc của vật dao động điều hoà lệch pha nhau",
         "en": "The phase difference between the displacement and the acceleration in SHM is"
        },
        "chon": [
         "0",
         "π",
         "π/2",
         "π/4"
        ],
        "dung": 1,
        "dap": {
         "vi": "a = −ω²x → gia tốc ngược pha với li độ (lệch pha π).",
         "en": "a = −ω²x → the acceleration is in antiphase with the displacement (phase difference π)."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Choose a box and answer the question inside.",
     "Chọn một hộp và trả lời câu hỏi bên trong."
    ],
    [
     "One box is a lucky box!",
     "Có một hộp may mắn!"
    ]
   ],
   "hoiGV": [
    [
     "In box two, what is the amplitude?",
     "Ở hộp hai, biên độ bằng bao nhiêu?",
     "A = 12/2 = 6 cm (half the path length)."
    ]
   ],
   "lenh": [
    [
     "Team five, choose a box.",
     "Đội năm chọn một hộp."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ]
   ],
   "meo": "Trò chơi củng cố theo kết cấu bài. Hộp 2 và hộp 4 lấy Bài 3, 4 phần luyện tập của trang tóm tắt bai/vl11-b04-bai-tap-dao-dong.json (đã tính lại: 75,4 cm/s; 40 cm/s). Các phương án nhiễu hộp 2: 37,7 = 12π (nhầm T = 1 s, ω = 2π rad/s); 150,8 = 48π (lấy A = 12 cm); 24 cm/s (quên π)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ Anh – Việt",
    "en": "Review: Match the English and Vietnamese terms"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "amplitude",
        "biên độ"
       ],
       [
        "displacement",
        "li độ"
       ],
       [
        "period",
        "chu kì"
       ],
       [
        "angular frequency",
        "tần số góc"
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
        "antiphase",
        "ngược pha"
       ],
       [
        "initial conditions",
        "điều kiện ban đầu"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's check the key words of today. Match the cards.",
     "Cùng kiểm tra từ khoá hôm nay. Ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “điều kiện ban đầu”?",
     "Từ nào có nghĩa là “điều kiện ban đầu”?",
     "Initial conditions."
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
   "meo": "Kiểm tra nhanh từ vựng cuối bài theo cách dùng của tài liệu tập huấn: 8 cặp lấy từ bảng từ vựng slide 4. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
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
       "vi": "Đưa phương trình về dạng x = A cos(ωt + φ) (A > 0, ω > 0) rồi đọc A, ω, φ; T = 2π/ω, f = 1/T.",
       "en": "Rewrite the equation as x = A cos(ωt + φ) (A > 0, ω > 0), then read A, ω, φ; T = 2π/ω, f = 1/T."
      },
      {
       "vi": "v = −ωA sin(ωt + φ), a = −ω²x; v_max = ωA, a_max = ω²A; A² = x² + v²/ω². Tính pha bằng **rad**.",
       "en": "v = −ωA sin(ωt + φ), a = −ω²x; v_max = ωA, a_max = ω²A; A² = x² + v²/ω². Work out the phase in **radians**."
      },
      {
       "vi": "Tìm φ: cos φ = x₀/A và dấu của v₀ (v₀ > 0 → φ < 0; v₀ < 0 → φ > 0); có thể dùng đường tròn.",
       "en": "Finding φ: cos φ = x₀/A and the sign of v₀ (v₀ > 0 → φ < 0; v₀ < 0 → φ > 0); the circle helps."
      },
      {
       "vi": "Đồ thị: A là giá trị cực đại, T là khoảng thời gian giữa hai đỉnh liên tiếp; v sớm pha π/2 so với x, a ngược pha với x.",
       "en": "Graphs: A is the peak value, T is the time between two neighbouring peaks; v leads x by π/2 and a is in antiphase with x."
      },
      {
       "vi": "AI là trợ lí để kiểm chứng – luôn tự giải trước và trung thực.",
       "en": "AI is an assistant for checking – always solve it yourself first and be honest."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up the steps for solving SHM problems.",
     "Cùng tổng kết các bước giải bài tập dao động điều hoà."
    ]
   ],
   "hoiGV": [
    [
     "What is the first step in every problem today?",
     "Bước đầu tiên của mọi bài hôm nay là gì?",
     "Rewrite the equation in standard form and read A, ω, φ (đưa về dạng cơ bản, đọc A, ω, φ)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Tóm tắt theo “Em đã học” SGK tr.19 và trang tóm tắt (Ghi nhớ khi giải bài tập). Phát phiếu ra lớp (khbd.clil.danhGia.exit) trong 2 phút nếu còn giờ."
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
       "vi": "Hoàn thành các bài tập trang 18, 19 SGK (nếu chưa xong) và bài tập Bài 4 trong sách bài tập; làm đề luyện tập Bài 4 trên trang Góc Lý – Tin.",
       "en": "Finish the problems on pages 18 and 19 of the textbook and the Lesson 4 workbook exercises; do the Lesson 4 practice test on the class website."
      },
      {
       "vi": "**Thực hành nhóm:** đo thời gian 10 dao động của một đồng hồ quả lắc hoặc con lắc tự làm → T, f, ω, viết phương trình.",
       "en": "**Group practical:** time 10 oscillations of a pendulum clock or a home-made pendulum → T, f, ω, and write the equation."
      },
      {
       "vi": "**2.2.NC1a:** chụp lời giải Bài 4 SGK (đồ thị) kèm cách đọc đồ thị, chia sẻ lên nhóm lớp; nhận xét lời giải của một bạn khác.",
       "en": "**2.2.NC1a:** share a photo of your solution to textbook problem 4 (the graph), with how you read the graph, in the class group; comment on one classmate's solution."
      },
      {
       "vi": "**NLc:** viết một câu lệnh nhờ chatbot kiểm tra lời giải Bài 3 SGK; ghi lại một chỗ chatbot làm đúng và một chỗ em phải sửa.",
       "en": "**NLc:** write a prompt asking a chatbot to check your solution to textbook problem 3; note one thing it did well and one thing you had to correct."
      },
      {
       "vi": "Xem lại sự chuyển hoá động năng – thế năng ở Vật lí 10; chuẩn bị Bài 5. Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà.",
       "en": "Review kinetic and potential energy from Physics 10; prepare Lesson 5. Kinetic energy, potential energy and energy transfer in SHM."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish the textbook problems and time a real pendulum.",
     "Bài về nhà: hoàn thành bài tập SGK và đo chu kì một con lắc thật."
    ],
    [
     "Next time we study energy in simple harmonic motion.",
     "Buổi sau ta học năng lượng trong dao động điều hoà."
    ]
   ],
   "hoiGV": [
    [
     "What will you share in the class group?",
     "Em sẽ chia sẻ gì lên nhóm lớp?",
     "My solution to problem 4 and how I read the graph (lời giải Bài 4 và cách đọc đồ thị)."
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
     "share",
     "/ʃeə(r)/",
     "chia sẻ"
    ],
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ],
    [
     "potential energy",
     "/pəˈtenʃl ˈenədʒi/",
     "thế năng"
    ]
   ],
   "meo": "Theo PPT Phần 2 (“Hoàn thành các bài tập trang 18, 19 SGK – Thực hành nhóm: xác định chu kì, tần số, tần số góc của đồng hồ quả lắc bất kì – Xem lại sự chuyển hóa năng lượng của vật ở Vật lí 10 – CHUẨN BỊ CHO TIẾT HỌC SAU”), thêm nhiệm vụ năng lực số 2.2.NC1a và NLc theo Phụ lục III."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 5. Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà.",
      "en": "See you in Lesson 5. Kinetic energy, potential energy and energy transfer in simple harmonic motion."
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
     "Please tidy up your desks and return the placemats.",
     "Các em sắp xếp bàn ghế gọn gàng và nộp lại khăn trải bàn."
    ]
   ]
  }
 ]
};
