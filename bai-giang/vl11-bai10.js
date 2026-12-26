/* Bài giảng song ngữ – Vật lí 11 – Bài 10. Thực hành: Đo tần số của sóng âm
   NGUỒN ĐÃ ĐỐI CHIẾU:
   - PowerPoint của thầy Lâm Thế Phong: "VL11 Bài 10. Thực hành Đo tần số của sóng âm.pptx" (Drive, 6,6 MB) – đã đọc phần chữ:
     I. Giới thiệu về dao động kí điện tử (công dụng, các chức năng cơ bản, cách sử dụng: que đo, AC/DC, TRIGGER Auto,
     VOLTS/DIV, SEC/DIV, nút lên xuống); II. Thực hành: 1. Dụng cụ (5 dụng cụ, đánh số (1)–(4)), 2. Thiết kế phương án
     (4 câu hỏi thảo luận nhóm), 3. Tiến hành, 4. Kết quả (bảng chu kì T – tần số, 3 lần đo, giá trị trung bình);
     III. Vận dụng (ứng dụng điện thoại chỉnh dây đàn ghita, đo tần số sóng âm). Hình trong PowerPoint bị mất khi đọc → vẽ lại SVG.
     PowerPoint không có phần khởi động trò chơi, xử lí sai số chi tiết, luyện tập → soạn thêm theo SGK, Phụ lục I, III.
   - SGK Vật lí 11 trang 41–43 (chữ OCR): câu mở bài (chỉnh dây đàn bằng âm thoa), mục I (dao động kí, lưu ý an toàn về
     hiệu điện thế giới hạn, câu hỏi Hình 10.2), mục II (Hình 10.3, 10.4, 4 câu hỏi thiết kế, 6 bước, Bảng 10.1),
     Em đã học, Em có thể, Em có biết (Bảng 10.2 tần số các nốt nhạc).
   - Phụ lục III Vật lí 11: Bài 10 – 2 tiết, tuần 11, phòng thực hành; thiết bị: KHBD, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ;
     năng lực số 1.3.NC1a (tổ chức, lưu trữ số liệu chu kì đọc trên dao động kí), 5.1.NC1a (vấn đề kĩ thuật khi vận hành
     dao động kí/cảm biến âm: nhiễu, lỗi kết nối), 5.2.NC1b (thiết bị thực hành chuyên dụng thay phương pháp đo thủ công);
     mục tiêu AI: quy trình xử lí tín hiệu tự động (lọc nhiễu, phân tích phổ) tương đương quy trình xử lí dữ liệu của AI;
     khung 3439: NLc (thu thập dữ liệu âm thanh từ cảm biến → thuật toán FFT → hiển thị tần số; đánh giá ứng dụng đo tần số
     trên điện thoại), NLd (đề xuất hệ thống AI nhận diện âm có tần số xác định, ví dụ cảnh báo tiếng còi xe).
   - Phụ lục I Vật lí 11 (yêu cầu cần đạt Bài 10): công dụng, tính năng, cách vận hành dao động kí; liệt kê dụng cụ; thiết kế
     hoặc lựa chọn và thực hiện phương án đo tần số sóng âm bằng dao động kí hoặc dụng cụ thực hành chuyên dụng; năng lực
     thực nghiệm, xử lí sai số; phẩm chất chăm học, trách nhiệm (bảo quản thiết bị), trung thực (ghi chép khách quan).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh – Tập 2, Lớp 11 (Bộ GD&ĐT), "Lesson 10 – Measuring the frequency of a
     sound wave": có bản tiếng Anh của bài (Introduction, Apparatus, Designing the Experiment, Procedure, Table 10.1) nhưng
     KHÔNG có bảng từ vựng cho Lesson 10 → bảng từ (slide 4, khbd.clil.tuVung) do tổ tự soạn theo mẫu bảng của Bộ;
     các câu lệnh tiếng Anh của các bước tiến hành lấy theo bản tiếng Anh của Bộ.
   - Trang tóm tắt bai/vl11-b10-thuc-hanh-tan-so-am.json (tên tiếng Anh, thuật ngữ, số liệu mẫu 440 Hz, câu hỏi tự kiểm tra).
   Hình (thư mục vl11-bai10/, tự vẽ): bo-thi-nghiem.svg (bộ thí nghiệm, số (1)–(5) khớp danh sách dụng cụ), man-hinh-dao-dong-ki.svg
   (màn hình 10 × 8 ô, SEC/DIV 0,5 ms, chu kì 5 ô), so-do-khoi.svg (âm thoa → sóng âm → micro → khuếch đại → dao động kí).
   ĐÃ BỎ / ĐÃ SỬA:
   - PowerPoint ghi "Nhấn nút VONTS/DIV để điều chỉnh biên độ dao động", "Chọn dạng tín hiệu đô AC hoặc DC", "tín hiêụ" →
     sửa chính tả theo SGK: VOLTS/DIV (điều chỉnh độ cao của tín hiệu), "đo", "tín hiệu".
   - Câu hỏi SGK về Hình 10.2 (xác định tần số tín hiệu trên màn hình): không đọc được số ô/SEC/DIV trong hình SGK →
     thay bằng hình tự vẽ (SEC/DIV = 0,5 ms, chu kì 5 ô → T = 2,5 ms, f = 400 Hz).
   THẦY CẦN XEM LẠI:
   - Số liệu ở slide 17 là SỐ LIỆU MINH HOẠ (khớp trang tóm tắt: âm thoa 440 Hz, SEC/DIV = 0,5 ms, 4,52/4,54/4,54 ô), không phải số
     liệu SGK. Sai số chỉ tính phần ngẫu nhiên (bỏ qua sai số dụng cụ) như trang tóm tắt; nếu tổ quy ước sai số dụng cụ bằng
     nửa vạch chia nhỏ nhất (vd. 0,1 ô × 0,5 ms / 2 = 0,025 ms) thì Δf lớn hơn (khoảng 6 Hz) – xem meo slide 16–17.
   - Mẫu dao động kí và bộ khuếch đại của trường có thể khác (tên nút, có/không có con trỏ đo Cursor/Measure): chỉnh slide 7, 13.
   - Video slide 14 (UW-Madison Physics Lecture Demonstrations) chỉ kiểm tra được tiêu đề và kênh qua oEmbed – thầy xem trước.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến (mỗi tiết các slide chính ≈ 45 phút).
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Soạn 14/12/2026 theo hướng dẫn bài giảng song ngữ VL11 (cùng cấu trúc với VL10, VL12): 26 slide, 2 tiết, khbd + clil đầy đủ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (20'), HĐ2.2. (19'), HĐ2.3. (22'), HĐ3.1. (10'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai10",
 "tomTat": "../#/bai/bai-10-thuc-hanh-do-tan-so-cua-song-am",
 "tieuDe": {
  "vi": "Bài 10. Thực hành: Đo tần số của sóng âm",
  "en": "Lesson 10. Practical: measuring the frequency of a sound wave"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 11 theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu chiếu video, mô phỏng (slide 14).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the video and simulation (slide 14)."
    },
    {
     "vi": "Mỗi nhóm một bộ thí nghiệm đo tần số sóng âm: dao động kí điện tử và dây đo, micro, bộ khuếch đại tín hiệu, âm thoa (ghi rõ tần số, vd. 440 Hz) và búa cao su, giá đỡ và kẹp giữ âm thoa; thước đo 20 cm.",
     "en": "One set per group: an oscilloscope with probes, a microphone, a signal amplifier, a tuning fork (frequency marked, e.g. 440 Hz) with a rubber mallet, a stand and clamp; a ruler to set 20 cm."
    },
    {
     "vi": "Mẫu báo cáo thực hành, Bảng 10.1 in sẵn; tệp bảng tính mẫu; phiếu từ vựng, phiếu bài tập (nút “Phiếu cho học sinh”).",
     "en": "Lab report forms, printed Table 10.1; a sample spreadsheet file; vocabulary list and worksheet (the “Student worksheets” button)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, máy tính cầm tay, vở ghi, giấy nháp.",
     "en": "Physics 11 textbook, calculator, notebook, scrap paper."
    },
    {
     "vi": "Ôn Bài 8 (chu kì, tần số, f = 1/T), Bài 9 (sóng âm là sóng dọc), Bài 6 (dao động cưỡng bức) và cách tính sai số (Vật lí 10, Bài 3); đọc trước Bài 10; mỗi nhóm một điện thoại có ứng dụng đo tần số/chỉnh dây đàn nếu được phép.",
     "en": "Review Lesson 8 (period, frequency, f = 1/T), Lesson 9 (sound is a longitudinal wave), Lesson 6 (forced oscillations) and measurement errors (Physics 10, Lesson 3); read Lesson 10; one phone with a frequency or tuner app per group, if allowed."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2), câu lệnh thí nghiệm bằng tiếng Anh (theo bản tiếng Anh Lesson 10 của Bộ) và một phần phiếu bài tập tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài lệnh thí nghiệm tiếng Anh. Lớp khá: Mức 3 – nhóm đọc các bước bằng tiếng Anh, viết phần nhận xét của báo cáo bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2), lab instructions in English (from the English version of Lesson 10) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English lab instructions. Stronger classes: Level 3 – groups read the steps in English and write the evaluation of the lab report in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT, Tập 2 – Lớp 11); Lesson 10 trong tài liệu không có bảng từ, các từ lấy từ bản tiếng Anh của bài (oscilloscope, probe, tuning fork, rubber mallet, signal amplifier, background noise…).",
   "tuVung": [
    {
     "tu": "oscilloscope",
     "am": "/əˈsɪləskəʊp/",
     "nghia": "dao động kí (điện tử)",
     "cau": "A digital oscilloscope displays the waveform of an input signal on its screen."
    },
    {
     "tu": "waveform",
     "am": "/ˈweɪvfɔːm/",
     "nghia": "dạng sóng, dạng tín hiệu",
     "cau": "The waveform from the microphone looks like a sine curve."
    },
    {
     "tu": "tuning fork",
     "am": "/ˈtjuːnɪŋ fɔːk/",
     "nghia": "âm thoa",
     "cau": "A tuning fork marked 440 Hz produces the note A."
    },
    {
     "tu": "rubber mallet",
     "am": "/ˈrʌbə ˈmælɪt/",
     "nghia": "búa cao su",
     "cau": "Strike the tuning fork gently with the rubber mallet."
    },
    {
     "tu": "microphone",
     "am": "/ˈmaɪkrəfəʊn/",
     "nghia": "micro",
     "cau": "The microphone changes the sound wave into an electrical signal."
    },
    {
     "tu": "signal amplifier",
     "am": "/ˈsɪɡnəl ˈæmplɪfaɪə(r)/",
     "nghia": "bộ khuếch đại tín hiệu",
     "cau": "The signal from the microphone is very weak, so we use a signal amplifier."
    },
    {
     "tu": "probe",
     "am": "/prəʊb/",
     "nghia": "que đo, dây đo",
     "cau": "Connect the probe to the input signal socket of the oscilloscope."
    },
    {
     "tu": "division",
     "am": "/dɪˈvɪʒn/",
     "nghia": "ô chia (trên màn hình)",
     "cau": "One cycle of the wave covers five divisions on the screen."
    },
    {
     "tu": "frequency",
     "am": "/ˈfriːkwənsi/",
     "nghia": "tần số",
     "cau": "The frequency of the sound is the number of oscillations per second, measured in hertz."
    },
    {
     "tu": "background noise",
     "am": "/ˈbækɡraʊnd nɔɪz/",
     "nghia": "tiếng ồn xung quanh",
     "cau": "Work in a quiet room to reduce the effect of background noise."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đưa và làm theo lệnh thí nghiệm (trình tự các bước)",
       "en": "Giving and following lab instructions (sequencing)"
      },
      "mau": [
       "First, set up the apparatus. Next, place the microphone 20 cm from the tuning fork. Then strike the fork gently.",
       "Set the TRIGGER mode to AUTO and adjust VOLTS/DIV until the wave is clear."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc số liệu trên màn hình dao động kí",
       "en": "Reading data from the oscilloscope screen"
      },
      "mau": [
       "One cycle covers … divisions. SEC/DIV is … milliseconds.",
       "So the period is … times … , which is … milliseconds."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả đo có đơn vị và sai số",
       "en": "Reporting a measurement with its unit and uncertainty"
      },
      "mau": [
       "The mean period is … milliseconds.",
       "The frequency is … plus or minus … hertz."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, đánh giá kết quả và giải thích sai số",
       "en": "Comparing, evaluating and explaining errors"
      },
      "mau": [
       "Our result agrees with the value marked on the tuning fork because 440 Hz is inside our range.",
       "The waveform was not clear because of background noise."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gọi tên dụng cụ, đọc các bước cho nhóm, đọc số ô và SEC/DIV, đọc kết quả f ± Δf, nêu nguồn sai số và cách khắc phục sự cố, trả lời phiếu ra lớp.",
     "en": "Ss use English when they name the apparatus, read the steps to their group, read the number of divisions and the SEC/DIV setting, read out f ± Δf, give sources of error and ways to fix problems, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Dao động kí: công dụng, cách dùng; T = (số ô của một chu kì) × SEC/DIV, f = 1/T; micro biến sóng âm thành tín hiệu điện cùng tần số; đo 3 lần, tính giá trị trung bình, sai số; δf = δT.",
     "en": "The oscilloscope: uses and operation; T = (divisions in one cycle) × SEC/DIV, f = 1/T; the microphone turns sound into an electrical signal of the same frequency; three readings, mean and uncertainty; δf = δT."
    },
    "communication": {
     "vi": "Dùng từ khoá và lệnh thí nghiệm tiếng Anh khi làm việc nhóm; đọc kết quả có đơn vị và sai số; trình bày phương án thí nghiệm theo mẫu câu.",
     "en": "Use the key words and English lab instructions in group work; read results with units and uncertainties; present the experimental design with the sentence frames."
    },
    "cognition": {
     "vi": "Thiết kế phương án từ dụng cụ cho sẵn, giải thích vì sao tần số tín hiệu bằng tần số âm thoa, vận hành thiết bị, xử lí số liệu, đánh giá độ tin cậy, khắc phục sự cố kĩ thuật.",
     "en": "Design a method from the given apparatus, explain why the signal has the same frequency as the fork, operate the equipment, process data, judge reliability and fix technical problems."
    },
    "culture": {
     "vi": "Trung thực với số liệu, bảo quản thiết bị dùng chung; âm nhạc và tần số các nốt nhạc, ứng dụng chỉnh dây đàn trên điện thoại.",
     "en": "Honesty with data and care of shared equipment; music and the frequencies of notes, tuner apps on smartphones."
    }
   },
   "phieu": {
    "tomTat": [
     "An oscilloscope displays the waveform of an electrical signal. The time scale is set by SEC/DIV (the time for one horizontal division).",
     "A microphone turns the sound wave from a tuning fork into an electrical signal with the same frequency. The amplifier makes the signal large enough to see.",
     "Read the period from the screen: T = (number of divisions in one cycle) × SEC/DIV. Then f = 1/T.",
     "Take three readings, find the mean period, the uncertainty ΔT and δT = ΔT/T̄. Since f = 1/T, δf = δT and Δf = δf·f̄. Write f = f̄ ± Δf and compare with the value on the fork."
    ],
    "viDu": {
     "de": "A tuning fork marked 262 Hz is tested. SEC/DIV is set to 1 ms. In three readings, one cycle covers 3.82, 3.80 and 3.84 divisions. Find the mean period, the frequency and its uncertainty (ignore the instrument error).",
     "buoc": [
      "Step 1 – Find each period: T₁ = 3.82 × 1 ms = 3.82 ms, T₂ = 3.80 ms, T₃ = 3.84 ms.",
      "Step 2 – Mean and error of T: T̄ = (3.82 + 3.80 + 3.84)/3 = 3.82 ms; ΔT₁ = 0, ΔT₂ = ΔT₃ = 0.02 ms, so ΔT̄ = 0.04/3 ≈ 0.013 ms; δT = 0.013/3.82 ≈ 0.35%.",
      "Step 3 – Frequency: f̄ = 1/T̄ = 1/(3.82 × 10⁻³ s) ≈ 262 Hz; δf = δT ≈ 0.35%, Δf ≈ 0.0035 × 262 ≈ 1 Hz. So f = 262 ± 1 Hz, which agrees with the value marked on the fork."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which control changes the time represented by one horizontal division on the oscilloscope screen?",
      "chon": [
       "VOLTS/DIV",
       "SEC/DIV",
       "TRIGGER",
       "Vertical Position"
      ],
      "dung": 1,
      "dap": "B. SEC/DIV sets the time scale; VOLTS/DIV changes the height of the signal."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "tuning fork",
        "âm thoa"
       ],
       [
        "probe",
        "que đo, dây đo"
       ],
       [
        "signal amplifier",
        "bộ khuếch đại tín hiệu"
       ],
       [
        "background noise",
        "tiếng ồn xung quanh"
       ]
      ],
      "dap": "1 – âm thoa; 2 – que đo, dây đo; 3 – bộ khuếch đại tín hiệu; 4 – tiếng ồn xung quanh."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with strike, record or place: First, ______ the microphone 20 cm from the tuning fork. Then ______ the fork gently with the rubber mallet. Finally, ______ the period in Table 10.1.",
      "dap": "place; strike; record."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The microphone produces an electrical signal with the same frequency as the sound wave.",
        "dung": true
       },
       {
        "en": "Striking the tuning fork harder makes its frequency higher.",
        "dung": false
       },
       {
        "en": "To make the wave taller on the screen, we adjust SEC/DIV.",
        "dung": false
       },
       {
        "en": "Because f = 1/T, the relative error of f equals the relative error of T.",
        "dung": true
       }
      ],
      "dap": "a True. b False: a harder strike gives a larger amplitude (louder sound), but the frequency stays the same. c False: we adjust VOLTS/DIV. d True: δf = δT."
     },
     {
      "loai": "tinh",
      "de": "SEC/DIV is set to 0.2 ms and three complete cycles cover 6.0 divisions. Find the period and the frequency of the signal.",
      "dap": "Three cycles take 6.0 × 0.2 = 1.2 ms, so T = 1.2/3 = 0.40 ms; f = 1/(0.40 × 10⁻³ s) = 2 500 Hz."
     },
     {
      "loai": "tinh",
      "de": "A group reads the periods 2.54 ms, 2.56 ms and 2.55 ms. Find T̄, f̄ and Δf (ignore the instrument error). Which note in Table 10.2 is it?",
      "dap": "T̄ = 7.65/3 = 2.55 ms; f̄ = 1/(2.55 × 10⁻³ s) ≈ 392 Hz; ΔT̄ = (0.01 + 0.01 + 0)/3 ≈ 0.007 ms; δT ≈ 0.007/2.55 ≈ 0.27%; Δf ≈ 0.0027 × 392 ≈ 1 Hz. f = 392 ± 1 Hz: the note G (Sol)."
     },
     {
      "loai": "giaiThich",
      "de": "A group places the microphone 2 m from the tuning fork in a noisy classroom. The waveform on the screen is small, jagged and keeps moving. (a) Explain why. (b) Suggest two improvements.",
      "dap": "(a) Far from the fork the sound reaching the microphone is weak, so the background noise is relatively large and the signal is distorted and unstable. (b) Place the microphone about 20 cm from the fork and point it at the fork; work in a quiet room and keep silent while measuring; set TRIGGER to AUTO and adjust VOLTS/DIV so the wave is clear."
     }
    ],
    "nguon": "Phiếu do tổ soạn theo mẫu Worksheet trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Summary – Worked example – Questions); Lesson 10 của tài liệu không có phiếu riêng; mọi đáp số đã tính lại."
   },
   "docCongThuc": [
    [
     "T = N × SEC/DIV",
     "T equals N times the SEC per DIV setting",
     "The period equals the number of divisions in one cycle times the time for one division."
    ],
    [
     "f = 1/T",
     "f equals one over T",
     "The frequency is the reciprocal of the period."
    ],
    [
     "T̄ = (T₁ + T₂ + T₃)/3",
     "T bar equals T one plus T two plus T three, all over three",
     "The mean period is the sum of the three readings divided by three."
    ],
    [
     "δf = δT",
     "delta f equals delta T",
     "The relative error of the frequency equals the relative error of the period."
    ],
    [
     "f = f̄ ± Δf",
     "f equals f bar plus or minus delta f",
     "Write the result as the mean value plus or minus the absolute error."
    ],
    [
     "441 ± 1 Hz",
     "four hundred and forty-one plus or minus one hertz",
     "How to read a measured frequency with its uncertainty."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được công dụng, cách vận hành cơ bản của dao động kí (TRIGGER AUTO, VOLTS/DIV, SEC/DIV).",
      "en": "States the uses of the oscilloscope and operates it at a basic level (TRIGGER AUTO, VOLTS/DIV, SEC/DIV)."
     },
     {
      "vi": "Lắp đúng bộ thí nghiệm, đọc đúng chu kì trên màn hình; tính đúng T̄, f̄, Δf và ghi f = f̄ ± Δf; so sánh với tần số ghi trên âm thoa.",
      "en": "Sets up the apparatus correctly, reads the period correctly; calculates T̄, f̄ and Δf and writes f = f̄ ± Δf; compares it with the value on the fork."
     },
     {
      "vi": "Giải thích được vì sao tần số tín hiệu bằng tần số âm thoa; nêu được cách giảm tiếng ồn và xử lí sự cố.",
      "en": "Explains why the signal has the same frequency as the fork; suggests ways to reduce noise and fix problems."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Gọi đúng tên dụng cụ: oscilloscope, probe, microphone, signal amplifier, tuning fork, rubber mallet.",
      "en": "Names the apparatus correctly: oscilloscope, probe, microphone, signal amplifier, tuning fork, rubber mallet."
     },
     {
      "vi": "Đọc đúng “One cycle covers … divisions”, “f equals … plus or minus … hertz”.",
      "en": "Reads “One cycle covers … divisions” and “f equals … plus or minus … hertz” correctly."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "SEC/DIV = 0,5 ms, một chu kì dài 4 ô. Tính T và f.",
      "en": "SEC/DIV = 0.5 ms and one cycle covers 4 divisions. Find T and f."
     },
     {
      "vi": "Nêu một cách giảm ảnh hưởng của tiếng ồn đến phép đo.",
      "en": "Give one way to reduce the effect of background noise."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: oscilloscope, tuning fork, probe.",
      "en": "Write the Vietnamese meaning of three words: oscilloscope, tuning fork, probe."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Làm sao biết đàn đúng nốt? (6 phút)",
     "en": "Activity 1. Warm-up: how do we know a guitar string plays the right note? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Đặt vấn đề từ thực tế",
     "en": "Posing a problem from real life"
    },
    "mucTieu": {
     "vi": "Ổn định nhóm thực hành; làm quen từ vựng; nêu vấn đề “kiểm tra tần số ghi trên âm thoa bằng cách nào?”.",
     "en": "Organise lab groups; meet the key words; raise the question “how can we check the frequency marked on a tuning fork?”."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; bảng từ vựng; câu hỏi mở bài SGK (chỉnh dây đàn bằng âm thoa); ô chữ 5 hàng, từ khoá SOUND.",
     "en": "Objectives, digital skills and AI; vocabulary list; the textbook opening question (tuning an instrument with a tuning fork); a 5-row crossword, keyword SOUND."
    },
    "sanPham": {
     "vi": "Dự đoán của học sinh về cách đo tần số âm; từ khoá SOUND; công thức f = 1/T được nhắc lại.",
     "en": "Students' predictions of how to measure the frequency of a sound; the keyword SOUND; the formula f = 1/T recalled."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4–5 học sinh, mỗi nhóm một bộ dụng cụ, nhắc chưa bật thiết bị (slide 1); giới thiệu mục tiêu và năng lực số (slide 2–3); phát phiếu từ vựng, học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4); gõ âm thoa cho cả lớp nghe, nêu câu hỏi mở bài (slide 5); tổ chức ô chữ (slide 6).",
      "en": "T divides the class into groups of 4–5, one set per group, and reminds Ss not to switch on the equipment yet (slide 1); T introduces the objectives and digital skills (slides 2–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T strikes a tuning fork for the class and asks the opening question (slide 5); T runs the crossword (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we are in the lab. We will measure the frequency of a sound wave.",
        "Chào cả lớp. Hôm nay chúng ta ở phòng thực hành. Chúng ta sẽ đo tần số của sóng âm."
       ],
       [
        "Please do not switch on the oscilloscope until I tell you.",
        "Các em chưa bật dao động kí cho đến khi thầy/cô hướng dẫn."
       ],
       [
        "Listen to this tuning fork. How can we check the number written on it?",
        "Nghe âm thoa này. Làm sao kiểm tra con số ghi trên nó?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; thảo luận cặp đôi câu hỏi mở bài; các nhóm chọn hàng ô chữ, trả lời bằng tiếng Anh.",
      "en": "Ss read the vocabulary list and repeat after T; they discuss the opening question in pairs; groups choose rows of the crossword and answer in English.",
      "noi": [
       [
        "Listen and repeat: oscilloscope, tuning fork, amplifier.",
        "Nghe và nhắc lại: oscilloscope, tuning fork, amplifier."
       ],
       [
        "Each group chooses a row. Spell the word, please.",
        "Mỗi nhóm chọn một hàng. Em đánh vần từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài học sinh nêu dự đoán (dùng micro, máy đo, ứng dụng điện thoại…); nhóm trả lời đúng ô chữ đọc to từ khoá.",
      "en": "Some Ss give their predictions (a microphone, a meter, a phone app…); the group with the right answer reads the keyword aloud.",
      "noi": [
       [
        "What is your idea? How can we see a sound?",
        "Ý tưởng của em là gì? Làm sao để “nhìn thấy” âm thanh?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: muốn đo tần số âm, ta biến âm thành tín hiệu điện rồi quan sát trên dao động kí; f = 1/T.",
      "en": "T concludes: to measure the frequency of a sound, we change the sound into an electrical signal and look at it on an oscilloscope; f = 1/T.",
      "noi": [
       [
        "We can see a sound on an oscilloscope. Today you will learn how.",
        "Ta có thể “nhìn thấy” âm trên dao động kí. Hôm nay các em sẽ học cách làm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Đọc hình trên dao động kí. Thiết kế phương án (20 phút)",
     "en": "Activity 2.1. Reading the oscilloscope. Planning the experiment (20 min)"
    },
    "slide": [
     7,
     12
    ],
    "tiet": 1,
    "phut": 20,
    "phuongPhap": {
     "vi": "Thảo luận nhóm, giải quyết vấn đề",
     "en": "Group discussion, problem solving"
    },
    "mucTieu": {
     "vi": "Nêu được công dụng, tính năng cơ bản và cách vận hành dao động kí; đọc được chu kì trên màn hình, tính tần số (5.2.NC1b). Liệt kê được dụng cụ; thiết kế được phương án đo tần số âm; giải thích vì sao tần số tín hiệu bằng tần số âm thoa; nêu cách giảm tiếng ồn.",
     "en": "State the uses and basic functions of the oscilloscope and how to operate it; read the period on the screen and calculate the frequency. List the apparatus; design a method to measure the frequency of a sound; explain why the signal has the same frequency as the fork; suggest ways to reduce noise."
    },
    "noiDung": {
     "vi": "Công dụng, các nút TRIGGER, VOLTS/DIV, SEC/DIV, Vertical Position; lưu ý an toàn; T = (số ô) × SEC/DIV; luyện đọc 3 màn hình. 5 dụng cụ (Hình 10.3); 4 câu hỏi thiết kế (Hình 10.4); sơ đồ khối âm thoa → sóng âm → micro → khuếch đại → dao động kí.",
     "en": "Uses; the TRIGGER, VOLTS/DIV, SEC/DIV and Vertical Position controls; safety; T = (divisions) × SEC/DIV; practice with three screens. The 5 items of apparatus (Figure 10.3); the 4 design questions (Figure 10.4); the block diagram tuning fork → sound wave → microphone → amplifier → oscilloscope."
    },
    "sanPham": {
     "vi": "Học sinh chỉ đúng các nút trên dao động kí thật; đáp án slide 8 (T = 2,5 ms, f = 400 Hz) và bảng slide 9. Phương án của mỗi nhóm (sơ đồ khối trên giấy A4); câu trả lời 4 câu hỏi SGK.",
     "en": "Ss point to the right controls on a real oscilloscope; answers on slide 8 (T = 2.5 ms, f = 400 Hz) and the table on slide 9. Each group's design (a block diagram on A4 paper); answers to the 4 textbook questions."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu dao động kí thật, yêu cầu nhóm tìm các nút theo slide 7; chiếu màn hình mẫu, hỏi “How many divisions in one cycle?” (slide 8); giao nhóm hoàn thành bảng 3 trường hợp trong 3 phút (slide 9). GV yêu cầu nhóm đối chiếu dụng cụ thật với danh sách (slide 10); giao 4 câu hỏi thiết kế, thảo luận 4 phút, vẽ sơ đồ khối (slide 11).",
      "en": "T shows a real oscilloscope and asks groups to find the controls on slide 7; T shows the sample screen and asks “How many divisions in one cycle?” (slide 8); groups complete the three-case table in 3 minutes (slide 9). T asks groups to check their apparatus against the list (slide 10); T gives the 4 design questions, 4 minutes of discussion, and asks for a block diagram (slide 11).",
      "noi": [
       [
        "Find the SEC/DIV knob on your oscilloscope and point to it.",
        "Tìm núm SEC/DIV trên dao động kí của nhóm và chỉ vào nó."
       ],
       [
        "Count the divisions in one cycle, from one peak to the next peak.",
        "Đếm số ô của một chu kì, từ đỉnh này đến đỉnh kế tiếp."
       ],
       [
        "Check your apparatus. Is anything missing?",
        "Kiểm tra dụng cụ. Có thiếu gì không?"
       ],
       [
        "Discuss the four questions and draw a block diagram.",
        "Thảo luận bốn câu hỏi và vẽ sơ đồ khối."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm quan sát thiết bị, đọc tên nút bằng tiếng Anh; cá nhân đếm ô, tính T, f; nhóm thống nhất bảng. Nhóm thảo luận, vẽ sơ đồ; GV đi các nhóm gợi ý “What does the microphone do?”.",
      "en": "Groups look at the equipment and read the names of the controls in English; each S counts divisions and calculates T and f; groups agree on the table. Groups discuss and draw; T visits the groups and prompts “What does the microphone do?”.",
      "noi": [
       [
        "Work alone first, then check with your group.",
        "Làm cá nhân trước, rồi kiểm tra với nhóm."
       ],
       [
        "What does the microphone do? What does the amplifier do?",
        "Micro làm gì? Bộ khuếch đại làm gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc kết quả bằng câu mẫu “One cycle covers five divisions, so the period is…”. Hai nhóm trình bày sơ đồ khối và câu trả lời; nhóm khác nhận xét, bổ sung.",
      "en": "Group representatives read their answers with the frame “One cycle covers five divisions, so the period is…”. Two groups present their block diagrams and answers; other groups comment and add ideas.",
      "noi": [
       [
        "Read your answer with the sentence frame, please.",
        "Em đọc đáp án theo mẫu câu nhé."
       ],
       [
        "Group three, please present your design.",
        "Nhóm ba trình bày phương án của nhóm."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt T = (số ô của một chu kì) × SEC/DIV, f = 1/T; đo nhiều chu kì rồi chia sẽ chính xác hơn; không đưa điện áp quá giới hạn vào dao động kí. GV chốt (slide 12): màng micro dao động cưỡng bức theo sóng âm nên tín hiệu điện cùng tần số với âm thoa; đo T trên dao động kí → f = 1/T; giảm tiếng ồn: phòng yên tĩnh, micro gần và hướng về âm thoa.",
      "en": "T concludes: T = (divisions in one cycle) × SEC/DIV and f = 1/T; measuring several cycles and dividing is more accurate; never connect a voltage above the limit. T concludes (slide 12): the microphone diaphragm is forced to vibrate by the sound wave, so the signal has the same frequency as the fork; measure T on the oscilloscope, then f = 1/T; to reduce noise: a quiet room, the microphone close to and facing the fork.",
      "noi": [
       [
        "Period equals divisions times SEC per DIV. Frequency is one over the period.",
        "Chu kì bằng số ô nhân SEC/DIV. Tần số bằng một chia chu kì."
       ],
       [
        "The diaphragm vibrates with the same frequency as the fork.",
        "Màng micro dao động cùng tần số với âm thoa."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tiến hành đo (19 phút)",
     "en": "Activity 2.2. Taking measurements (19 min)"
    },
    "slide": [
     13,
     15
    ],
    "tiet": 1,
    "phut": 19,
    "phuongPhap": {
     "vi": "Thực hành theo nhóm hoặc luân phiên theo trạm",
     "en": "Group practical or station rotation"
    },
    "mucTieu": {
     "vi": "Nắm được 6 bước tiến hành, cách hiển thị tín hiệu micro và quy tắc an toàn, bảo quản thiết bị. Lắp ráp, vận hành bộ thí nghiệm, đo chu kì 3 lần, ghi số liệu trung thực (1.3.NC1a, 5.1.NC1a).",
     "en": "Know the 6 steps, how to display the microphone signal, and the safety and care rules. Set up and run the apparatus, measure the period three times, record data honestly."
    },
    "noiDung": {
     "vi": "6 bước (SGK); cách hiển thị tín hiệu: que đo – khuếch đại – TRIGGER AUTO – VOLTS/DIV; an toàn điện, gõ nhẹ âm thoa. Video thí nghiệm thật, mô phỏng PhET Sóng âm (slide 14, phần thêm); Bảng 10.1.",
     "en": "The 6 steps (textbook); displaying the signal: probe – amplifier – TRIGGER AUTO – VOLTS/DIV; electrical safety, strike the fork gently. A real-experiment video and the PhET Sound Waves simulation (slide 14, optional); Table 10.1."
    },
    "sanPham": {
     "vi": "Nhóm trưởng đọc lại đúng các bước; nhóm phân công nhiệm vụ cho tiết 2. Bảng 10.1 có 3 giá trị T của mỗi nhóm; ghi chú sự cố và cách xử lí.",
     "en": "Group leaders read the steps correctly; groups share out jobs for period 2. Table 10.1 with three readings of T per group; notes on problems and how they were fixed."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu nhóm trưởng đọc 6 bước bằng tiếng Anh/tiếng Việt cho nhóm, phân công: 1 bạn gõ âm thoa, 1 bạn chỉnh dao động kí, 1 bạn đọc số ô, 1 bạn ghi số liệu. Nếu có mạng, GV chiếu 2 phút video (slide 14); giao nhiệm vụ đo trong 14 phút, mỗi nhóm đo 3 lần, ghi Bảng 10.1, nhập bảng tính nếu có máy (slide 15).",
      "en": "T asks group leaders to read the 6 steps to their groups in English or Vietnamese and to share the jobs: one strikes the fork, one adjusts the oscilloscope, one reads the divisions, one records. With Internet, T plays the video for 2 minutes (slide 14); groups have 14 minutes to take three readings, fill in Table 10.1 and type the data into a spreadsheet if possible (slide 15).",
      "noi": [
       [
        "Group leaders, read the steps to your group.",
        "Nhóm trưởng đọc các bước cho nhóm."
       ],
       [
        "You have fourteen minutes. Take three readings.",
        "Các em có mười bốn phút. Đo ba lần."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc, hỏi lại chỗ chưa rõ, ghi phân công vào báo cáo. Nhóm lắp thiết bị, đặt micro cách âm thoa 20 cm, gõ âm thoa, đọc số ô của một (hoặc nhiều) chu kì, ghi số liệu; GV hỗ trợ xử lí sự cố.",
      "en": "Groups read, ask about unclear points and write the jobs in the report. Groups set up, place the microphone 20 cm from the fork, strike the fork, read the divisions of one (or several) cycles and record the data; T helps with problems.",
      "noi": [
       [
        "Who will strike the tuning fork?",
        "Bạn nào sẽ gõ âm thoa?"
       ],
       [
        "Raise your hand if you cannot see the wave.",
        "Giơ tay nếu không thấy sóng trên màn hình."
       ],
       [
        "Keep quiet while another group is measuring.",
        "Giữ trật tự khi nhóm khác đang đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "GV gọi ngẫu nhiên học sinh nêu thứ tự bước và một quy tắc an toàn. Nhóm báo số liệu thô trên bảng chung của lớp.",
      "en": "T calls random Ss to say the order of the steps and one safety rule. Groups write their raw data on the class board.",
      "noi": [
       [
        "What do we do after we strike the fork?",
        "Sau khi gõ âm thoa ta làm gì?"
       ],
       [
        "Write your three readings on the board.",
        "Ghi ba số đo của nhóm lên bảng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các bước, nhắc chưa bật thiết bị khi chưa kiểm tra dây nối; tiết 2 các nhóm đo. GV nhận xét thao tác, nêu sự cố hay gặp; chuyển sang xử lí số liệu.",
      "en": "T sums up the steps and reminds Ss not to switch on before checking the connections; in period 2 the groups measure. T comments on the work, mentions common problems and moves on to data processing.",
      "noi": [
       [
        "Next period, you will do the experiment.",
        "Tiết sau các em sẽ làm thí nghiệm."
       ],
       [
        "Good work. Now let's process the data.",
        "Làm tốt lắm. Giờ ta xử lí số liệu."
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
     16,
     20
    ],
    "tiet": 2,
    "phut": 22,
    "phuongPhap": {
     "vi": "Tính toán theo nhóm, so sánh kết quả",
     "en": "Calculating in groups, comparing results"
    },
    "mucTieu": {
     "vi": "Tính được T̄, f̄, sai số; ghi f = f̄ ± Δf; so sánh với tần số ghi trên âm thoa; hoàn thành báo cáo. Tổ chức số liệu trên bảng tính (1.3.NC1a); xử lí sự cố kĩ thuật (5.1.NC1a); trình bày quy trình cảm biến → FFT → tần số, đề xuất hệ thống nhận diện âm (NLc, NLd).",
     "en": "Calculate T̄, f̄ and the uncertainty; write f = f̄ ± Δf; compare with the value on the fork; complete the lab report. Organise data in a spreadsheet; fix technical problems; describe the process sensor → FFT → frequency and suggest a sound-recognition system (NLc, NLd)."
    },
    "noiDung": {
     "vi": "Công thức trung bình, sai số tuyệt đối, tỉ đối; δf = δT; ví dụ số liệu minh hoạ 440 Hz; mẫu báo cáo. Bảng tính 5 cột; bảng sự cố – cách khắc phục; sơ đồ đầu vào – xử lí – đầu ra của ứng dụng đo tần số; thiết kế hệ thống cảnh báo tiếng còi xe (làm trên giấy, không cần mạng).",
     "en": "Mean, absolute and relative errors; δf = δT; a worked example with a 440 Hz fork; the report template. A 5-column spreadsheet; a problem–solution table; the input–processing–output of a frequency app; designing a car-horn alert system (on paper, no Internet needed)."
    },
    "sanPham": {
     "vi": "Kết quả f = f̄ ± Δf của mỗi nhóm; phần nhận xét trong báo cáo. Bảng tính (hoặc bảng giấy) có công thức; sơ đồ khối hệ thống AI của nhóm.",
     "en": "Each group's result f = f̄ ± Δf; the evaluation part of the report. A spreadsheet (or a paper table) with formulas; each group's block diagram of the AI system."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn công thức (slide 16), làm mẫu với số liệu minh hoạ (slide 17), giao nhóm xử lí số liệu của mình, viết nhận xét (slide 18). GV chiếu bảng tính mẫu và bảng sự cố (slide 19); giao nhóm vẽ sơ đồ hệ thống nhận diện tiếng còi xe trong 2 phút (slide 20).",
      "en": "T explains the formulas (slide 16), works through the sample data (slide 17) and asks groups to process their own data and write an evaluation (slide 18). T shows the sample spreadsheet and the problem table (slide 19); groups draw a car-horn alert system in 2 minutes (slide 20).",
      "noi": [
       [
        "Use your own data. Find the mean period first.",
        "Dùng số liệu của nhóm. Tìm chu kì trung bình trước."
       ],
       [
        "Draw the input, the processing and the output.",
        "Vẽ đầu vào, khối xử lí và đầu ra."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính bằng máy tính cầm tay hoặc bảng tính; so sánh với tần số ghi trên âm thoa. Nhóm nhập công thức (hoặc kẻ bảng giấy), vẽ sơ đồ khối.",
      "en": "Groups calculate with calculators or a spreadsheet and compare with the value on the fork. Groups type the formulas (or draw a paper table) and draw the block diagram.",
      "noi": [
       [
        "Is the value on the fork inside your range?",
        "Giá trị ghi trên âm thoa có nằm trong khoảng của nhóm không?"
       ],
       [
        "Type equals one divided by D two.",
        "Gõ bằng một chia D2."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2–3 nhóm đọc kết quả “f equals … plus or minus … hertz” và nhận xét. Một nhóm trình bày sơ đồ; lớp nhận xét về dữ liệu đầu vào, ngưỡng tần số.",
      "en": "Two or three groups read “f equals … plus or minus … hertz” and give their evaluation. One group presents its diagram; the class comments on the input data and the frequency range.",
      "noi": [
       [
        "Read your result in English, please.",
        "Đọc kết quả bằng tiếng Anh nhé."
       ],
       [
        "What is the input of your system?",
        "Đầu vào của hệ thống nhóm em là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách ghi kết quả, nguyên nhân sai số; giao hoàn thiện báo cáo. GV chốt: ứng dụng đo tần số dùng cảm biến (micro) → lọc nhiễu, FFT → hiển thị; AI học từ nhiều mẫu âm để nhận diện; luôn kiểm tra kết quả bằng thiết bị đo chuẩn.",
      "en": "T sums up how to write the result and the sources of error, and asks Ss to finish the report. T concludes: frequency apps use a sensor (the microphone), then noise filtering and FFT, then a display; AI learns from many sound samples; always check the results with a standard instrument.",
      "noi": [
       [
        "Remember: be honest with your data.",
        "Nhớ: trung thực với số liệu."
       ],
       [
        "An app can be wrong. We check it with the oscilloscope.",
        "Ứng dụng có thể sai. Ta kiểm tra bằng dao động kí."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập (10 phút)",
     "en": "Activity 3.1. Practice (10 min)"
    },
    "slide": [
     21,
     21
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân",
     "en": "A–B–C–D answer cards; individual"
    },
    "mucTieu": {
     "vi": "Củng cố cách đọc chu kì, tính tần số, sai số; dùng ứng dụng điện thoại đo tần số, chỉnh dây đàn.",
     "en": "Practise reading periods and calculating frequencies and errors; use phone apps to measure frequency and tune a guitar."
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà 6 ô; bảng tần số các nốt nhạc (Bảng 10.2); câu hỏi nhận biết nốt nhạc từ chu kì.",
     "en": "A 6-box gift game; the table of note frequencies (Table 10.2); identifying a note from its period."
    },
    "sanPham": {
     "vi": "Đáp án trò chơi; kết quả đo bằng ứng dụng so với dao động kí.",
     "en": "Game answers; app readings compared with the oscilloscope."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức hộp quà theo đội (slide 21); giao nhóm dùng điện thoại đo tần số âm thoa (nếu được phép) và trả lời câu hỏi nốt nhạc (slide 22).",
      "en": "T runs the gift-box game in teams (slide 21); groups measure the fork with a phone app (if allowed) and answer the note question (slide 22).",
      "noi": [
       [
        "Team one, choose a box.",
        "Đội một chọn hộp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội trả lời; nhóm đo bằng ứng dụng.",
      "en": "Teams answer; groups measure with the app.",
      "noi": [
       [
        "Hold the phone 20 centimetres from the fork.",
        "Cầm điện thoại cách âm thoa 20 cm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm đọc kết quả ứng dụng, so với kết quả dao động kí.",
      "en": "Groups read the app result and compare it with the oscilloscope result.",
      "noi": [
       [
        "Does the app agree with the oscilloscope?",
        "Ứng dụng có khớp với dao động kí không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mỗi nốt nhạc có tần số xác định; chỉnh dây đàn là làm cho tần số dây bằng tần số chuẩn.",
      "en": "T concludes: each note has a definite frequency; tuning a string means making its frequency equal to the standard one.",
      "noi": [
       [
        "Tuning means matching the frequency.",
        "Lên dây là làm khớp tần số."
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
     26
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Trao đổi sản phẩm, nhận xét theo bảng kiểm",
     "en": "Exchanging products, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Củng cố cách đọc chu kì, tính tần số, sai số; dùng ứng dụng điện thoại đo tần số, chỉnh dây đàn. Kiểm tra nhanh kiến thức và từ vựng; tổng kết bài; giao báo cáo thực hành.",
     "en": "Practise reading periods and calculating frequencies and errors; use phone apps to measure frequency and tune a guitar. Quick check of knowledge and vocabulary; summary; lab report homework."
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà 6 ô; bảng tần số các nốt nhạc (Bảng 10.2); câu hỏi nhận biết nốt nhạc từ chu kì. Đúng/sai (phần thêm); ghép thẻ từ vựng; ghi nhớ; mẫu báo cáo; phiếu ra lớp.",
     "en": "A 6-box gift game; the table of note frequencies (Table 10.2); identifying a note from its period. True/false (optional); vocabulary card matching; key points; report template; exit ticket."
    },
    "sanPham": {
     "vi": "Đáp án trò chơi; kết quả đo bằng ứng dụng so với dao động kí. Kết quả ghép thẻ, phiếu ra lớp; báo cáo nộp sau.",
     "en": "Game answers; app readings compared with the oscilloscope. Matching results and exit tickets; the report handed in later."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức hộp quà theo đội (slide 21); giao nhóm dùng điện thoại đo tần số âm thoa (nếu được phép) và trả lời câu hỏi nốt nhạc (slide 22). GV tổ chức đúng/sai nếu còn giờ (slide 23), ghép thẻ (slide 24), tổng kết và giao về nhà (slide 25).",
      "en": "T runs the gift-box game in teams (slide 21); groups measure the fork with a phone app (if allowed) and answer the note question (slide 22). T runs the true/false game if there is time (slide 23), the card matching (slide 24), then the summary and homework (slide 25).",
      "noi": [
       [
        "Team one, choose a box.",
        "Đội một chọn hộp."
       ],
       [
        "Who wants to come to the board and match the cards?",
        "Em nào lên bảng ghép thẻ?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội trả lời; nhóm đo bằng ứng dụng. Học sinh chơi, làm phiếu ra lớp; nhóm tắt thiết bị, cất dụng cụ.",
      "en": "Teams answer; groups measure with the app. Ss play and do the exit ticket; groups switch off and put the equipment away.",
      "noi": [
       [
        "Hold the phone 20 centimetres from the fork.",
        "Cầm điện thoại cách âm thoa 20 cm."
       ],
       [
        "Switch off the oscilloscope and put the tuning fork back.",
        "Tắt dao động kí và cất âm thoa."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm đọc kết quả ứng dụng, so với kết quả dao động kí. Học sinh nộp phiếu ra lớp và bảng số liệu gốc.",
      "en": "Groups read the app result and compare it with the oscilloscope result. Ss hand in the exit ticket and the raw data table.",
      "noi": [
       [
        "Does the app agree with the oscilloscope?",
        "Ứng dụng có khớp với dao động kí không?"
       ],
       [
        "Hand in your exit ticket, please.",
        "Các em nộp phiếu ra lớp."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mỗi nốt nhạc có tần số xác định; chỉnh dây đàn là làm cho tần số dây bằng tần số chuẩn. GV nhận xét tiết học, giao báo cáo, đọc trước Bài 11. Sóng điện từ.",
      "en": "T concludes: each note has a definite frequency; tuning a string means making its frequency equal to the standard one. T comments on the lesson, sets the report and asks Ss to read Lesson 11. Electromagnetic waves.",
      "noi": [
       [
        "Tuning means matching the frequency.",
        "Lên dây là làm khớp tần số."
       ],
       [
        "Thank you, class. See you next lesson.",
        "Cảm ơn cả lớp. Hẹn gặp ở bài sau."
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
    "vi": "Bài 10. Thực hành: Đo tần số của sóng âm",
    "en": "Lesson 10. Practical: measuring the frequency of a sound wave"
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
      "vi": "Thời lượng: 2 tiết · Tuần 11 (theo kế hoạch giáo dục) · Phòng thực hành",
      "en": "Time: 2 periods · Week 11 (school teaching plan) · Physics lab"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we are in the physics lab.",
     "Chào cả lớp. Hôm nay chúng ta ở phòng thực hành Vật lí."
    ],
    [
     "We will measure the frequency of a sound wave with an oscilloscope.",
     "Chúng ta sẽ đo tần số của sóng âm bằng dao động kí."
    ],
    [
     "Please sit in your groups and do not switch on the equipment yet.",
     "Các em ngồi theo nhóm và chưa bật thiết bị."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 41, please.",
     "Các em mở sách trang 41."
    ],
    [
     "Sit in your practical groups.",
     "Các em ngồi theo nhóm thực hành."
    ]
   ],
   "tu": [
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí"
    ],
    [
     "sound wave",
     "/saʊnd weɪv/",
     "sóng âm"
    ],
    [
     "frequency",
     "/ˈfriːkwənsi/",
     "tần số"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đặt vấn đề từ thực tế — Bài 2 tiết (Phụ lục III: tuần 11, phòng thực hành; thiết bị: KHBD, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ). Tiết 1 (slide 1–13): từ vựng, khởi động, I. Dao động kí điện tử (công dụng, cách dùng, đọc chu kì), II.1 Dụng cụ, II.2 Thiết kế phương án, II.3 các bước tiến hành. Tiết 2 (slide 14–26): các nhóm đo (Bảng 10.1), xử lí số liệu, báo cáo, năng lực số/AI, luyện tập, vận dụng, củng cố. Trước giờ học: kiểm tra từng bộ dao động kí – micro – khuếch đại hoạt động, pin của bộ khuếch đại; ghi tần số của từng âm thoa."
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
       "vi": "**Kiến thức:** Nêu được công dụng của dao động kí điện tử, các tính năng cơ bản và cách vận hành thiết bị này.",
       "en": "**Knowledge:** State what an oscilloscope is used for, its basic functions and how to operate it."
      },
      {
       "vi": "**Kiến thức:** Liệt kê được các dụng cụ cần thiết; thiết kế (hoặc lựa chọn) và thực hiện được phương án đo tần số của sóng âm bằng dao động kí.",
       "en": "**Knowledge:** List the apparatus needed; design (or choose) and carry out a method to measure the frequency of a sound wave with an oscilloscope."
      },
      {
       "vi": "**Năng lực:** Lắp ráp dụng cụ, thu thập dữ liệu, xử lí sai số phép đo; giải thích kết quả bằng kiến thức về sóng âm.",
       "en": "**Skills:** Set up the apparatus, collect data and work out the uncertainty; explain the results using what you know about sound waves."
      },
      {
       "vi": "**Phẩm chất:** Chăm học; có trách nhiệm phối hợp trong nhóm, bảo quản thiết bị dùng chung; trung thực khi ghi chép kết quả đo.",
       "en": "**Attitudes:** Study hard; work responsibly in your group and take care of shared equipment; record your results honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Giới thiệu dao động kí điện tử · II. Thực hành đo tần số sóng âm (dụng cụ, thiết kế phương án, tiến hành, kết quả) · Vận dụng",
      "en": "Outline: I. Introducing the oscilloscope · II. Measuring the frequency of a sound wave (apparatus, design, procedure, results) · Application"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "First, we learn how to use an oscilloscope. Then we use it to measure the frequency of a tuning fork.",
     "Trước hết, ta học cách dùng dao động kí. Sau đó dùng nó để đo tần số của âm thoa."
    ],
    [
     "Please take care of the equipment and record your data honestly.",
     "Các em giữ gìn thiết bị và ghi số liệu trung thực."
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of frequency?",
     "Đơn vị của tần số là gì?",
     "The hertz, Hz (héc)."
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
     "operate",
     "/ˈɒpəreɪt/",
     "vận hành"
    ],
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "bộ dụng cụ thí nghiệm"
    ],
    [
     "uncertainty",
     "/ʌnˈsɜːtnti/",
     "sai số (độ bất định)"
    ]
   ],
   "meo": "Mục tiêu lấy theo yêu cầu cần đạt Bài 10 trong Phụ lục I (kiến thức – năng lực – phẩm chất), rút gọn câu chữ. Nội dung các mục theo PowerPoint của thầy (I. Giới thiệu dao động kí; II. Thực hành; III. Vận dụng) và SGK."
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
         "vi": "Tổ chức, lưu trữ số liệu chu kì đọc trên màn hình dao động kí (bảng tính hoặc bảng giấy) để tính tần số một cách hệ thống.",
         "en": "Organise and save the periods read on the oscilloscope screen (in a spreadsheet or a paper table) to calculate the frequency step by step."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Nhận ra vấn đề kĩ thuật khi vận hành dao động kí, micro (nhiễu tín hiệu, lỗi kết nối) và tìm cách khắc phục để phép đo chính xác.",
         "en": "Spot technical problems with the oscilloscope and microphone (noisy signal, bad connection) and fix them to get accurate data."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng thiết bị thực hành chuyên dụng (dao động kí, micro, khuếch đại) thay cho cách đo thủ công kém chính xác.",
         "en": "Use specialised lab equipment (oscilloscope, microphone, amplifier) instead of less accurate manual methods."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày quy trình: thu thập dữ liệu âm thanh từ cảm biến → xử lí bằng thuật toán FFT → hiển thị tần số; đánh giá ứng dụng đo tần số trên điện thoại.",
         "en": "Explain the process: collect sound data from a sensor → process it with the FFT algorithm → display the frequency; evaluate frequency apps on phones."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Đề xuất sơ đồ đơn giản cho hệ thống AI nhận diện âm có tần số xác định (vd. cảnh báo tiếng còi xe).",
         "en": "Suggest a simple design for an AI system that recognises sounds of certain frequencies (e.g. a car-horn alert)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: thấy được quy trình xử lí tín hiệu tự động (lọc nhiễu, phân tích phổ) trong thiết bị đo hiện đại giống quy trình xử lí dữ liệu của AI.",
      "en": "AI goal: see that automatic signal processing (noise filtering, spectrum analysis) in modern instruments is like the way AI processes data."
     }
    }
   ],
   "giang": [
    [
     "Today we use a special instrument instead of our ears and a stopwatch.",
     "Hôm nay ta dùng thiết bị chuyên dụng thay cho tai và đồng hồ bấm giây."
    ],
    [
     "We will also see how a phone app finds the frequency of a sound automatically.",
     "Ta cũng xem ứng dụng điện thoại tự tìm tần số của âm như thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Can we measure the period of a 440 Hz sound with a stopwatch?",
     "Có đo được chu kì của âm 440 Hz bằng đồng hồ bấm giây không?",
     "No – one period is only about 2.3 ms, far too short (không, một chu kì chỉ khoảng 2,3 ms, quá ngắn)."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 của Bài 10 trong Phụ lục III. Hoạt động cụ thể: slide 9, 15 (5.2.NC1b, 1.3.NC1a), slide 19 (1.3.NC1a, 5.1.NC1a), slide 20 (NLc, NLd – làm được trên giấy khi không có mạng). 1/440 s ≈ 2,27 ms."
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
        "oscilloscope",
        "dao động kí (điện tử)",
        "A digital oscilloscope displays the waveform of an input signal on its screen."
       ],
       [
        "waveform",
        "dạng sóng, dạng tín hiệu",
        "The waveform from the microphone looks like a sine curve."
       ],
       [
        "tuning fork",
        "âm thoa",
        "A tuning fork marked 440 Hz produces the note A."
       ],
       [
        "rubber mallet",
        "búa cao su",
        "Strike the tuning fork gently with the rubber mallet."
       ],
       [
        "microphone",
        "micro",
        "The microphone changes the sound wave into an electrical signal."
       ],
       [
        "signal amplifier",
        "bộ khuếch đại tín hiệu",
        "The signal from the microphone is very weak, so we use a signal amplifier."
       ],
       [
        "probe",
        "que đo, dây đo",
        "Connect the probe to the input signal socket of the oscilloscope."
       ],
       [
        "division",
        "ô chia (trên màn hình)",
        "One cycle of the wave covers five divisions on the screen."
       ],
       [
        "frequency",
        "tần số",
        "The frequency of the sound is the number of oscillations per second, measured in hertz."
       ],
       [
        "background noise",
        "tiếng ồn xung quanh",
        "Work in a quiet room to reduce the effect of background noise."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Một chu kì chiếm … ô; SEC/DIV là … mili giây, nên chu kì là … mili giây.”",
       "en": "Useful language: “One cycle covers … divisions; SEC/DIV is … milliseconds, so the period is … milliseconds.”"
      },
      {
       "vi": "Mẫu câu: “Tần số đo được là … cộng trừ … héc.”",
       "en": "Useful language: “The measured frequency is … plus or minus … hertz.”"
      },
      {
       "vi": "Mẫu câu: “Kết quả phù hợp với tần số ghi trên âm thoa.”",
       "en": "Useful language: “Our result agrees with the frequency marked on the tuning fork.”"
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
     "Listen and repeat: oscilloscope, tuning fork, amplifier, division.",
     "Nghe và nhắc lại: oscilloscope, tuning fork, amplifier, division."
    ],
    [
     "Keep the list on your desk. You will use these words in your group work.",
     "Để bảng từ trên bàn. Các em sẽ dùng các từ này khi làm việc nhóm."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “âm thoa”?",
     "Từ nào có nghĩa là “âm thoa”?",
     "Tuning fork."
    ],
    [
     "What is the stress in “oscilloscope”?",
     "Trọng âm của “oscilloscope” ở đâu?",
     "On the second syllable: o-SCIL-lo-scope (âm tiết thứ hai)."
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
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí"
    ],
    [
     "amplifier",
     "/ˈæmplɪfaɪə(r)/",
     "bộ khuếch đại"
    ],
    [
     "mallet",
     "/ˈmælɪt/",
     "búa (gỗ, cao su)"
    ],
    [
     "division",
     "/dɪˈvɪʒn/",
     "ô chia"
    ]
   ],
   "meo": "Tài liệu tập huấn Tập 2 – Lớp 11 có bản tiếng Anh của Lesson 10 nhưng KHÔNG có bảng từ vựng cho bài này → bảng 10 từ do tổ soạn theo mẫu (Key word(s) – Meaning – Word in context), từ lấy trong bản tiếng Anh của Bộ (oscilloscope, probe, tuning fork, rubber mallet, signal amplifier, background noise). Theo tài liệu tập huấn: phát phiếu từ vựng đầu bài, học sinh đọc thầm, GV đọc mẫu 2–3 từ khó (oscilloscope /əˈsɪləskəʊp/, amplifier, mallet); không bắt học thuộc; cuối bài kiểm tra bằng ghép thẻ (slide 24)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Làm sao biết đàn đúng nốt?",
    "en": "Period 1 · Activity 1. Warm-up: how do we know a guitar string plays the right note?"
   },
   "tieu": {
    "vi": "Làm thế nào kiểm tra tần số ghi trên âm thoa?",
    "en": "How can we check the frequency marked on a tuning fork?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Mở bài (SGK tr.41):** Để chỉnh các dây đàn, có thể so sánh âm do đàn phát ra với âm phát ra từ các âm thoa có tần số xác định. Làm thế nào kiểm tra tần số âm được ghi trên âm thoa bằng dụng cụ thí nghiệm?",
      "en": "**Opening question (p.41):** To tune a string instrument, we can compare its sound with the sound of a tuning fork of known frequency. How can we check the frequency marked on a tuning fork with lab equipment?"
     }
    },
    {
     "p": {
      "vi": "**Nghe thử:** GV gõ nhẹ âm thoa 440 Hz. Một giây âm thoa dao động 440 lần – mắt và tai ta không đếm được!",
      "en": "**Listen:** the teacher gently strikes a 440 Hz tuning fork. It vibrates 440 times every second – our eyes and ears cannot count that!"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Âm thoa 440 Hz có chu kì dao động khoảng",
       "en": "The period of a 440 Hz tuning fork is about"
      },
      "chon": [
       {
        "vi": "2,3 ms",
        "en": "2.3 ms"
       },
       {
        "vi": "0,44 s",
        "en": "0.44 s"
       },
       {
        "vi": "440 s",
        "en": "440 s"
       },
       {
        "vi": "23 ms",
        "en": "23 ms"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = 1/f = 1/440 ≈ 0,00227 s ≈ 2,3 ms – quá ngắn để đo bằng đồng hồ bấm giây, cần thiết bị điện tử.",
       "en": "T = 1/f = 1/440 ≈ 0.00227 s ≈ 2.3 ms – far too short for a stopwatch, so we need an electronic instrument."
      }
     }
    }
   ],
   "giang": [
    [
     "Listen to this tuning fork. It is marked 440 hertz.",
     "Nghe âm thoa này. Trên nó ghi 440 héc."
    ],
    [
     "It vibrates four hundred and forty times every second. We cannot count that.",
     "Nó dao động bốn trăm bốn mươi lần mỗi giây. Ta không đếm được."
    ],
    [
     "So how can we check this number in the lab?",
     "Vậy làm sao kiểm tra con số này trong phòng thí nghiệm?"
    ]
   ],
   "hoiGV": [
    [
     "What does 440 hertz mean?",
     "440 héc nghĩa là gì?",
     "The fork makes 440 oscillations per second (440 dao động trong một giây)."
    ],
    [
     "What could we use to “see” the sound?",
     "Có thể dùng gì để “nhìn thấy” âm thanh?",
     "A microphone and an oscilloscope, or a phone app (micro và dao động kí, hoặc ứng dụng điện thoại)."
    ]
   ],
   "lenh": [
    [
     "Listen carefully.",
     "Lắng nghe kĩ."
    ],
    [
     "Discuss with your partner for thirty seconds.",
     "Thảo luận với bạn bên cạnh trong ba mươi giây."
    ]
   ],
   "tu": [
    [
     "tune",
     "/tjuːn/",
     "lên dây, chỉnh âm"
    ],
    [
     "vibrate",
     "/vaɪˈbreɪt/",
     "dao động, rung"
    ],
    [
     "hertz",
     "/hɜːts/",
     "héc (Hz)"
    ]
   ],
   "meo": "Câu mở bài theo SGK trang 41. PowerPoint của thầy không có phần khởi động. Nếu có âm thoa có hộp cộng hưởng, gõ cho cả lớp nghe; có thể cho học sinh chạm nhẹ vào nhánh âm thoa để cảm nhận rung. Chưa cần trả lời đầy đủ – dẫn sang dao động kí."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Làm sao biết đàn đúng nốt?",
    "en": "Period 1 · Activity 1. Warm-up: how do we know a guitar string plays the right note?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "SOUND",
      "hang": [
       {
        "dap": "SPEED",
        "vt": 0,
        "goiY": {
         "vi": "Tốc độ truyền sóng: v = λf (Bài 8).",
         "en": "The wave … v = λf tells how fast the wave travels (Lesson 8)."
        }
       },
       {
        "dap": "OSCILLATION",
        "vt": 0,
        "goiY": {
         "vi": "Dao động – chuyển động qua lại quanh vị trí cân bằng.",
         "en": "A repeated to-and-fro motion about an equilibrium position."
        }
       },
       {
        "dap": "AMPLITUDE",
        "vt": 6,
        "goiY": {
         "vi": "Biên độ – độ lệch lớn nhất khỏi vị trí cân bằng.",
         "en": "The largest displacement from the equilibrium position."
        }
       },
       {
        "dap": "LONGITUDINAL",
        "vt": 2,
        "goiY": {
         "vi": "Sóng âm trong không khí là sóng … (sóng dọc, Bài 9).",
         "en": "Sound in air is a … wave (Lesson 9)."
        }
       },
       {
        "dap": "PERIOD",
        "vt": 5,
        "goiY": {
         "vi": "Chu kì – thời gian thực hiện một dao động toàn phần, T = 1/f.",
         "en": "The time for one complete oscillation, T = 1/f."
        }
       }
      ],
      "loiKet": {
       "vi": "SOUND – sóng âm: hôm nay ta đo tần số của sóng âm do âm thoa phát ra.",
       "en": "SOUND – today we measure the frequency of the sound wave from a tuning fork."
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
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "SOUND (âm thanh, sóng âm)."
    ],
    [
     "Write the formula that links period and frequency.",
     "Viết công thức liên hệ chu kì và tần số.",
     "f = 1/T."
    ]
   ],
   "lenh": [
    [
     "Each group chooses a row.",
     "Mỗi nhóm chọn một hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "longitudinal wave",
     "/ˌlɒŋɡɪˈtjuːdɪnl weɪv/",
     "sóng dọc"
    ],
    [
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ]
   ],
   "meo": "Trò chơi soạn thêm (PowerPoint không có) để ôn Bài 8, 9 – kiến thức nền của bài thực hành. Làm nhanh 2–3 hàng rồi mở từ khoá. Chốt f = 1/T và sóng âm là sóng dọc."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đọc hình trên dao động kí. Thiết kế phương án",
    "en": "Period 1 · Activity 2.1. Reading the oscilloscope. Planning the experiment"
   },
   "tieu": {
    "vi": "Dao động kí điện tử dùng để làm gì? Dùng thế nào?",
    "en": "What is an oscilloscope for? How do we use it?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dao động kí điện tử** là thiết bị hiển thị trên màn hình dạng của tín hiệu điện đưa vào cần quan sát. Khoảng tần số đo được phụ thuộc vào từng loại dao động kí.",
         "en": "An **oscilloscope** is an instrument that displays the waveform of an input electrical signal on its screen. The range of frequencies it can measure depends on the model."
        }
       },
       {
        "ds": [
         {
          "vi": "Đo cường độ (độ lớn điện áp) của tín hiệu dao động điện.",
          "en": "Measures the size (voltage) of an oscillating electrical signal."
         },
         {
          "vi": "Đo tần số, chu kì, khoảng thời gian của tín hiệu dao động điện.",
          "en": "Measures the frequency, period and time intervals of the signal."
         }
        ]
       },
       {
        "p": {
         "vi": "⚠ **An toàn:** mỗi dao động kí chỉ đo được tín hiệu có hiệu điện thế trong giới hạn nhất định; vượt quá có thể làm hỏng thiết bị.",
         "en": "⚠ **Safety:** each oscilloscope can only measure signals up to a certain voltage; a larger voltage may damage it."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Nối dao động kí với nguồn điện và bật công tắc.",
          "en": "Connect the oscilloscope to the power supply and switch it on."
         },
         {
          "vi": "Nối que đo vào chân cắm tín hiệu vào; dùng dây đo nối với đầu tín hiệu cần đo.",
          "en": "Connect the probe to the input socket, then to the signal you want to measure."
         },
         {
          "vi": "Chọn dạng tín hiệu đo AC hoặc DC.",
          "en": "Select AC or DC input coupling."
         },
         {
          "vi": "Nhấn nút **TRIGGER** để chọn chế độ **Auto**.",
          "en": "Press **TRIGGER** and choose **Auto** mode."
         },
         {
          "vi": "Chỉnh **VOLTS/DIV**: thay đổi độ cao của tín hiệu (thang điện áp theo phương dọc).",
          "en": "Adjust **VOLTS/DIV**: changes the height of the signal (vertical voltage scale)."
         },
         {
          "vi": "Chỉnh **SEC/DIV**: chọn khoảng thời gian ứng với một ô theo phương ngang.",
          "en": "Adjust **SEC/DIV**: sets the time for one horizontal division."
         },
         {
          "vi": "Dùng nút **Vertical Position** để dịch đồ thị tín hiệu lên, xuống.",
          "en": "Use **Vertical Position** to move the trace up or down."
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
     "This is a digital oscilloscope. It shows an electrical signal as a picture on the screen.",
     "Đây là dao động kí điện tử. Nó cho thấy tín hiệu điện dưới dạng hình trên màn hình."
    ],
    [
     "VOLTS per DIV controls the height. SEC per DIV controls the time for one division.",
     "VOLTS/DIV điều chỉnh độ cao. SEC/DIV điều chỉnh thời gian của một ô."
    ],
    [
     "Set the trigger to Auto so that the wave stays still on the screen.",
     "Đặt trigger ở Auto để sóng đứng yên trên màn hình."
    ]
   ],
   "hoiGV": [
    [
     "Which knob do we turn to make the wave taller?",
     "Muốn sóng cao hơn ta vặn núm nào?",
     "VOLTS/DIV (giảm giá trị VOLTS/DIV)."
    ],
    [
     "Which knob do we turn to see fewer cycles on the screen?",
     "Muốn thấy ít chu kì hơn trên màn hình ta vặn núm nào?",
     "SEC/DIV – choose a smaller time per division (chọn SEC/DIV nhỏ hơn)."
    ],
    [
     "Why must we not connect the mains voltage to the oscilloscope?",
     "Vì sao không được nối điện lưới vào dao động kí?",
     "It is above the voltage limit and can damage it (vượt giới hạn, làm hỏng máy)."
    ]
   ],
   "lenh": [
    [
     "Find the SEC/DIV knob on your oscilloscope and point to it.",
     "Tìm núm SEC/DIV trên dao động kí của nhóm và chỉ vào nó."
    ],
    [
     "Do not switch it on yet.",
     "Chưa bật máy."
    ]
   ],
   "tu": [
    [
     "probe",
     "/prəʊb/",
     "que đo"
    ],
    [
     "trigger",
     "/ˈtrɪɡə(r)/",
     "chế độ đồng bộ (kích khởi)"
    ],
    [
     "input coupling",
     "/ˈɪnpʊt ˈkʌplɪŋ/",
     "chế độ ghép tín hiệu vào (AC/DC)"
    ],
    [
     "trace",
     "/treɪs/",
     "đường tín hiệu trên màn hình"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thảo luận nhóm, giải quyết vấn đề — Theo PowerPoint của thầy, mục “I. Giới thiệu về dao động kí điện tử” và SGK trang 41 (thứ tự các bước theo SGK). PowerPoint ghi “VONTS/DIV … điều chỉnh biên độ dao động”, “dạng tín hiệu đô AC hoặc DC” → đã sửa thành VOLTS/DIV (độ cao của tín hiệu), “đo”. Cho các nhóm xem dao động kí thật, đọc tên nút bằng tiếng Anh; nếu máy của trường có nút Cursor/Measure đọc trực tiếp chu kì, tần số thì giới thiệu thêm nhưng vẫn yêu cầu học sinh đếm ô để hiểu nguyên tắc."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đọc hình trên dao động kí. Thiết kế phương án",
    "en": "Period 1 · Activity 2.1. Reading the oscilloscope. Planning the experiment"
   },
   "tieu": {
    "vi": "Đọc chu kì và tính tần số trên màn hình dao động kí",
    "en": "Reading the period and finding the frequency on the screen"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai10/man-hinh-dao-dong-ki.svg",
        "w": 800,
        "h": 440,
        "alt": "Màn hình dao động kí 10 × 8 ô, SEC/DIV = 0,5 ms, tín hiệu hình sin có một chu kì dài 5 ô",
        "chu": {
         "vi": "Màn hình mẫu: SEC/DIV = 0,5 ms (mỗi ô ngang ứng với 0,5 ms).",
         "en": "Sample screen: SEC/DIV = 0.5 ms (each horizontal division is 0.5 ms)."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**T = N × SEC/DIV** (N: số ô theo phương ngang của **một** chu kì)",
          "en": "**T = N × SEC/DIV** (N: number of horizontal divisions in **one** cycle)"
         },
         {
          "vi": "**f = 1/T**",
          "en": "**f = 1/T**"
         },
         {
          "vi": "Chính xác hơn: đo n chu kì chiếm L ô ⇒ T = L × SEC/DIV / n",
          "en": "More accurate: if n cycles cover L divisions, T = L × SEC/DIV / n"
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Theo màn hình mẫu, tần số của tín hiệu là",
          "en": "From the sample screen, the frequency of the signal is"
         },
         "chon": [
          {
           "vi": "400 Hz",
           "en": "400 Hz"
          },
          {
           "vi": "200 Hz",
           "en": "200 Hz"
          },
          {
           "vi": "2,5 Hz",
           "en": "2.5 Hz"
          },
          {
           "vi": "800 Hz",
           "en": "800 Hz"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Một chu kì (đỉnh → đỉnh) dài 5 ô: T = 5 × 0,5 ms = 2,5 ms; f = 1/(2,5·10⁻³ s) = 400 Hz.",
          "en": "One cycle (peak to peak) covers 5 divisions: T = 5 × 0.5 ms = 2.5 ms; f = 1/(2.5 × 10⁻³ s) = 400 Hz."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Count the divisions in one cycle, from one peak to the next peak.",
     "Đếm số ô của một chu kì, từ đỉnh này đến đỉnh kế tiếp."
    ],
    [
     "Multiply by the SEC per DIV setting. That gives the period.",
     "Nhân với giá trị SEC/DIV. Ta được chu kì."
    ],
    [
     "Then the frequency is one over the period. Remember to change milliseconds into seconds.",
     "Rồi tần số bằng một chia chu kì. Nhớ đổi mili giây ra giây."
    ]
   ],
   "hoiGV": [
    [
     "How many divisions are there in one cycle?",
     "Một chu kì có bao nhiêu ô?",
     "Five divisions (5 ô)."
    ],
    [
     "How many complete cycles can you see on the whole screen?",
     "Cả màn hình có bao nhiêu chu kì trọn vẹn?",
     "Two cycles in 10 divisions, so T = 10 × 0.5 / 2 = 2.5 ms (2 chu kì trong 10 ô)."
    ]
   ],
   "lenh": [
    [
     "Work alone first, then check with your partner.",
     "Làm cá nhân trước, rồi kiểm tra với bạn."
    ]
   ],
   "tu": [
    [
     "peak",
     "/piːk/",
     "đỉnh (sóng)"
    ],
    [
     "cycle",
     "/ˈsaɪkl/",
     "chu kì, một dao động toàn phần"
    ],
    [
     "millisecond",
     "/ˈmɪlisekənd/",
     "mili giây"
    ]
   ],
   "meo": "Ứng với câu hỏi SGK trang 41 (“Quan sát màn hình … Hình 10.2, hãy xác định tần số dao động của tín hiệu”). Không đọc được số ô và SEC/DIV trong Hình 10.2 của SGK nên dùng màn hình tự vẽ (SEC/DIV = 0,5 ms, chu kì 5 ô → 400 Hz); thầy có thể cho học sinh làm thêm câu SGK với hình trong sách. Nhấn mạnh cách đo nhiều chu kì để giảm sai số đọc (5.2.NC1b)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đọc hình trên dao động kí. Thiết kế phương án",
    "en": "Period 1 · Activity 2.1. Reading the oscilloscope. Planning the experiment"
   },
   "tieu": {
    "vi": "Luyện tập: đọc màn hình dao động kí",
    "en": "Practice: reading the oscilloscope screen"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Trường hợp",
        "en": "Case"
       },
       {
        "vi": "SEC/DIV",
        "en": "SEC/DIV"
       },
       {
        "vi": "Số liệu trên màn hình",
        "en": "On the screen"
       },
       {
        "vi": "Chu kì T",
        "en": "Period T"
       },
       {
        "vi": "Tần số f",
        "en": "Frequency f"
       }
      ],
      "hang": [
       [
        {
         "vi": "a",
         "en": "a"
        },
        {
         "vi": "1 ms",
         "en": "1 ms"
        },
        {
         "vi": "1 chu kì dài 5 ô",
         "en": "1 cycle covers 5 divisions"
        },
        {
         "vi": "5 ms",
         "en": "5 ms"
        },
        {
         "vi": "200 Hz",
         "en": "200 Hz"
        }
       ],
       [
        {
         "vi": "b",
         "en": "b"
        },
        {
         "vi": "0,5 ms",
         "en": "0.5 ms"
        },
        {
         "vi": "4 chu kì chiếm 5,0 ô",
         "en": "4 cycles cover 5.0 divisions"
        },
        {
         "vi": "0,625 ms",
         "en": "0.625 ms"
        },
        {
         "vi": "1 600 Hz",
         "en": "1 600 Hz"
        }
       ],
       [
        {
         "vi": "c",
         "en": "c"
        },
        {
         "vi": "2 ms",
         "en": "2 ms"
        },
        {
         "vi": "1 chu kì dài 2 ô",
         "en": "1 cycle covers 2 divisions"
        },
        {
         "vi": "4 ms",
         "en": "4 ms"
        },
        {
         "vi": "250 Hz",
         "en": "250 Hz"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Che hai cột cuối, cho học sinh tự tính rồi mở đáp án. Câu b: 4 chu kì kéo dài 5,0 × 0,5 = 2,5 ms ⇒ T = 2,5/4 = 0,625 ms.",
      "en": "Cover the last two columns, let students work them out, then show the answers. Case b: 4 cycles take 5.0 × 0.5 = 2.5 ms, so T = 2.5/4 = 0.625 ms."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Âm thoa 440 Hz, SEC/DIV = 0,5 ms. Một chu kì trên màn hình dài khoảng",
       "en": "A 440 Hz tuning fork, SEC/DIV = 0.5 ms. One cycle on the screen covers about"
      },
      "chon": [
       {
        "vi": "4,5 ô",
        "en": "4.5 divisions"
       },
       {
        "vi": "2,3 ô",
        "en": "2.3 divisions"
       },
       {
        "vi": "9 ô",
        "en": "9 divisions"
       },
       {
        "vi": "0,45 ô",
        "en": "0.45 divisions"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = 1/440 ≈ 2,27 ms; N = 2,27/0,5 ≈ 4,5 ô.",
       "en": "T = 1/440 ≈ 2.27 ms; N = 2.27/0.5 ≈ 4.5 divisions."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's practise. Find the period and the frequency in each case.",
     "Cùng luyện tập. Tìm chu kì và tần số trong từng trường hợp."
    ],
    [
     "In case b, four cycles cover five divisions. Divide by four to get one period.",
     "Ở trường hợp b, bốn chu kì chiếm năm ô. Chia cho bốn để được một chu kì."
    ]
   ],
   "hoiGV": [
    [
     "Read your answer with the sentence frame.",
     "Đọc đáp án theo mẫu câu.",
     "One cycle covers five divisions; SEC/DIV is one millisecond, so the period is five milliseconds and the frequency is two hundred hertz."
    ]
   ],
   "lenh": [
    [
     "You have three minutes.",
     "Các em có ba phút."
    ],
    [
     "Compare your answers in your group.",
     "So sánh đáp án trong nhóm."
    ]
   ],
   "tu": [
    [
     "setting",
     "/ˈsetɪŋ/",
     "giá trị đặt (trên máy)"
    ],
    [
     "reciprocal",
     "/rɪˈsɪprəkl/",
     "nghịch đảo"
    ]
   ],
   "meo": "Soạn thêm theo tóm tắt (câu 5 ô – 1 ms) và bài tập E4 của tài liệu tập huấn (0,5 ms/ô, 4 chu kì trong 5,0 ô → 0,625 ms, 1 600 Hz). Đáp số đã tính lại: a) 5 ms, 200 Hz; b) 0,625 ms, 1 600 Hz; c) 4 ms, 250 Hz; câu hỏi nhanh 2,27/0,5 = 4,54 ô. Đây là phần chuẩn bị trực tiếp cho tiết 2 (4,5 ô ứng với số liệu mẫu slide 17)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đọc hình trên dao động kí. Thiết kế phương án",
    "en": "Period 1 · Activity 2.1. Reading the oscilloscope. Planning the experiment"
   },
   "tieu": {
    "vi": "1. Dụng cụ thí nghiệm",
    "en": "1. Apparatus"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai10/bo-thi-nghiem.svg",
        "w": 800,
        "h": 420,
        "alt": "Bộ thí nghiệm đo tần số sóng âm: dao động kí (1), micro (2), bộ khuếch đại (3), âm thoa và búa cao su (4), giá đỡ (5)",
        "chu": {
         "vi": "Bộ thí nghiệm (minh hoạ, như Hình 10.3–10.4 SGK); số (1)–(5) như danh sách.",
         "en": "The apparatus (diagram, like Figures 10.3–10.4); numbers (1)–(5) as in the list."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "(1) Dao động kí điện tử và dây đo",
          "en": "(1) An oscilloscope and probe"
         },
         {
          "vi": "(2) Micro",
          "en": "(2) A microphone"
         },
         {
          "vi": "(3) Bộ khuếch đại tín hiệu",
          "en": "(3) A signal amplifier"
         },
         {
          "vi": "(4) Âm thoa và búa cao su",
          "en": "(4) A tuning fork and a rubber mallet"
         },
         {
          "vi": "(5) Giá đỡ và kẹp giữ âm thoa",
          "en": "(5) A retort stand and clamp to hold the tuning fork"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at your apparatus. There are five items.",
     "Quan sát bộ dụng cụ. Có năm thứ."
    ],
    [
     "The microphone listens to the tuning fork. The amplifier makes the signal bigger.",
     "Micro “nghe” âm thoa. Bộ khuếch đại làm tín hiệu lớn hơn."
    ],
    [
     "Check your set. Tell me if anything is missing.",
     "Kiểm tra bộ dụng cụ. Báo thầy/cô nếu thiếu gì."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use a rubber mallet, not a metal hammer?",
     "Vì sao dùng búa cao su chứ không dùng búa kim loại?",
     "It does not damage the fork and gives a clean sound (không làm hỏng âm thoa, âm phát ra “sạch”)."
    ],
    [
     "What is written on the tuning fork?",
     "Trên âm thoa ghi gì?",
     "Its frequency, for example 440 Hz (tần số của nó)."
    ]
   ],
   "lenh": [
    [
     "Check your apparatus against the list.",
     "Đối chiếu dụng cụ với danh sách."
    ],
    [
     "Point to the amplifier.",
     "Chỉ vào bộ khuếch đại."
    ]
   ],
   "tu": [
    [
     "tuning fork",
     "/ˈtjuːnɪŋ fɔːk/",
     "âm thoa"
    ],
    [
     "rubber mallet",
     "/ˈrʌbə ˈmælɪt/",
     "búa cao su"
    ],
    [
     "retort stand",
     "/rɪˈtɔːt stænd/",
     "giá đỡ thí nghiệm"
    ],
    [
     "clamp",
     "/klæmp/",
     "kẹp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy và SGK trang 42, mục “1. Dụng cụ thí nghiệm” (số (1)–(4) như SGK, thêm (5) cho giá đỡ để khớp hình). Hình tự vẽ thay Hình 10.3–10.4 (ảnh trong PowerPoint không đọc được). Cho các nhóm đối chiếu dụng cụ thật, kiểm tra pin/nguồn của bộ khuếch đại."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đọc hình trên dao động kí. Thiết kế phương án",
    "en": "Period 1 · Activity 2.1. Reading the oscilloscope. Planning the experiment"
   },
   "tieu": {
    "vi": "2. Thiết kế phương án thí nghiệm – thảo luận nhóm",
    "en": "2. Designing the experiment – group discussion"
   },
   "khoi": [
    {
     "p": {
      "vi": "Quan sát bố trí thí nghiệm (Hình 10.4) và thảo luận:",
      "en": "Look at the set-up (Figure 10.4) and discuss:"
     }
    },
    {
     "ds": [
      {
       "vi": "Sóng âm truyền tới dao động kí như thế nào?",
       "en": "How does the sound wave reach the oscilloscope?"
      },
      {
       "vi": "Tại sao tần số dao động của tín hiệu đưa vào dao động kí lại bằng tần số dao động của âm thoa?",
       "en": "Why is the frequency of the signal input to the oscilloscope equal to the frequency of the tuning fork?"
      },
      {
       "vi": "Thiết kế phương án thí nghiệm để đo tần số sóng âm với các dụng cụ trên.",
       "en": "Design an experimental procedure to measure the frequency of the sound wave with this apparatus."
      },
      {
       "vi": "Làm thế nào để giảm ảnh hưởng của tiếng ồn bên ngoài đến phép đo?",
       "en": "How can the effect of background noise on the measurement be reduced?"
      }
     ],
     "so": true
    },
    {
     "hinh": "vl11-bai10/so-do-khoi.svg",
     "w": 800,
     "h": 220,
     "alt": "Sơ đồ khối: âm thoa, sóng âm, micro, bộ khuếch đại, dao động kí",
     "chu": {
      "vi": "Gợi ý: vẽ sơ đồ khối đường đi của tín hiệu.",
      "en": "Hint: draw a block diagram of the signal path."
     }
    }
   ],
   "giang": [
    [
     "Discuss these four questions in your group. You have four minutes.",
     "Thảo luận bốn câu hỏi trong nhóm. Các em có bốn phút."
    ],
    [
     "Draw a block diagram: from the tuning fork to the oscilloscope.",
     "Vẽ sơ đồ khối: từ âm thoa đến dao động kí."
    ],
    [
     "Think about what the microphone and the amplifier do.",
     "Suy nghĩ xem micro và bộ khuếch đại làm gì."
    ]
   ],
   "hoiGV": [
    [
     "What does the microphone change the sound into?",
     "Micro biến âm thành gì?",
     "An electrical signal (tín hiệu điện)."
    ],
    [
     "Why do we need an amplifier?",
     "Vì sao cần bộ khuếch đại?",
     "The microphone signal is very small (tín hiệu micro rất nhỏ)."
    ]
   ],
   "lenh": [
    [
     "Work in groups for four minutes.",
     "Làm việc nhóm trong bốn phút."
    ],
    [
     "Group three, please present your design.",
     "Nhóm ba trình bày phương án."
    ]
   ],
   "tu": [
    [
     "block diagram",
     "/blɒk ˈdaɪəɡræm/",
     "sơ đồ khối"
    ],
    [
     "signal",
     "/ˈsɪɡnəl/",
     "tín hiệu"
    ],
    [
     "design",
     "/dɪˈzaɪn/",
     "thiết kế"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (“Yêu cầu các nhóm quan sát hình thảo luận nhóm và trả lời các câu hỏi”) và SGK trang 42, 4 câu hỏi giữ nguyên thứ tự; bản tiếng Anh theo tài liệu tập huấn Lesson 10 (Designing the Experiment). Nhóm vẽ sơ đồ khối trên giấy A4; sơ đồ trên slide là gợi ý – có thể che đi lúc đầu. Đáp án ở slide 12."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đọc hình trên dao động kí. Thiết kế phương án",
    "en": "Period 1 · Activity 2.1. Reading the oscilloscope. Planning the experiment"
   },
   "tieu": {
    "vi": "Phương án đo tần số sóng âm",
    "en": "Our method for measuring the frequency of a sound"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Câu 1:** Âm thoa dao động → sóng âm (sóng dọc) truyền trong không khí tới micro → micro biến thành tín hiệu điện → bộ khuếch đại → dao động kí.",
       "en": "**Q1:** The fork vibrates → a sound wave (longitudinal) travels through the air to the microphone → the microphone turns it into an electrical signal → amplifier → oscilloscope."
      },
      {
       "vi": "**Câu 2:** Màng micro dao động **cưỡng bức** theo sóng âm nên dao động cùng tần số với âm thoa; tín hiệu điện do micro tạo ra vì thế có **cùng tần số** với âm thoa.",
       "en": "**Q2:** The microphone diaphragm undergoes **forced oscillation** driven by the sound wave, so it vibrates at the fork's frequency; the electrical signal therefore has the **same frequency** as the fork."
      },
      {
       "vi": "**Câu 3:** Đọc chu kì T của tín hiệu trên màn hình (T = N × SEC/DIV), tính f = 1/T; đo 3 lần, lấy trung bình, so sánh với tần số ghi trên âm thoa.",
       "en": "**Q3:** Read the period T of the signal on the screen (T = N × SEC/DIV) and calculate f = 1/T; take three readings, find the mean and compare with the value on the fork."
      },
      {
       "vi": "**Câu 4:** Làm thí nghiệm trong phòng yên tĩnh, đóng cửa; đặt micro gần (khoảng 20 cm) và hướng về âm thoa; giữ trật tự khi đo; gõ âm thoa đủ mạnh để tín hiệu lớn hơn hẳn tiếng ồn.",
       "en": "**Q4:** Work in a quiet room with the doors closed; place the microphone close (about 20 cm) and pointing at the fork; keep silent while measuring; strike the fork firmly enough for the signal to be much larger than the noise."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Gõ âm thoa mạnh hơn thì trên màn hình",
       "en": "If the fork is struck harder, on the screen"
      },
      "chon": [
       {
        "vi": "sóng cao hơn, chu kì không đổi",
        "en": "the wave is taller and the period stays the same"
       },
       {
        "vi": "chu kì ngắn hơn",
        "en": "the period is shorter"
       },
       {
        "vi": "chu kì dài hơn",
        "en": "the period is longer"
       },
       {
        "vi": "sóng thấp hơn",
        "en": "the wave is lower"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Biên độ (độ to) tăng nhưng tần số âm thoa không đổi nên chu kì không đổi.",
       "en": "The amplitude (loudness) increases, but the fork's frequency does not change, so the period stays the same."
      }
     }
    }
   ],
   "giang": [
    [
     "The sound wave makes the diaphragm of the microphone vibrate.",
     "Sóng âm làm màng micro dao động."
    ],
    [
     "This is a forced oscillation, so the diaphragm vibrates at the frequency of the fork.",
     "Đây là dao động cưỡng bức nên màng micro dao động với tần số của âm thoa."
    ],
    [
     "So the frequency on the screen is the frequency of the sound.",
     "Vậy tần số trên màn hình chính là tần số của âm."
    ]
   ],
   "hoiGV": [
    [
     "In forced oscillation, which frequency does the system follow?",
     "Trong dao động cưỡng bức, hệ dao động theo tần số nào?",
     "The frequency of the driving force (tần số của ngoại lực cưỡng bức – Bài 6)."
    ],
    [
     "Why should the microphone not be too far from the fork?",
     "Vì sao không nên đặt micro quá xa âm thoa?",
     "The sound is weaker, so noise has a bigger effect (âm yếu, tiếng ồn ảnh hưởng nhiều)."
    ]
   ],
   "lenh": [
    [
     "Compare your answers with the slide.",
     "So sánh câu trả lời của nhóm với slide."
    ]
   ],
   "tu": [
    [
     "diaphragm",
     "/ˈdaɪəfræm/",
     "màng (micro)"
    ],
    [
     "forced oscillation",
     "/fɔːst ˌɒsɪˈleɪʃn/",
     "dao động cưỡng bức"
    ],
    [
     "background noise",
     "/ˈbækɡraʊnd nɔɪz/",
     "tiếng ồn xung quanh"
    ]
   ],
   "meo": "Đáp án 4 câu hỏi SGK trang 42 (đối chiếu trang tóm tắt và kiến thức Bài 6 – dao động cưỡng bức, Bài 9 – sóng âm là sóng dọc). PowerPoint của thầy chỉ có câu hỏi, không có đáp án. Câu 4: khoảng 20 cm theo bước 2 của SGK."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "3. Tiến hành thí nghiệm",
    "en": "3. Procedure"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Bố trí thí nghiệm như Hình 10.4.",
          "en": "Set up the apparatus as shown in Figure 10.4."
         },
         {
          "vi": "Đặt micro cách âm thoa một khoảng 20 cm.",
          "en": "Place the microphone about 20 cm from the tuning fork."
         },
         {
          "vi": "Nối micro và bộ khuếch đại vào dao động kí, bật dao động kí.",
          "en": "Connect the microphone and the amplifier to the oscilloscope, then switch it on."
         },
         {
          "vi": "Dùng búa cao su gõ âm thoa.",
          "en": "Strike the tuning fork gently with the rubber mallet."
         },
         {
          "vi": "Xác định chu kì của sóng trên màn hình. Đọc giá trị T, ghi vào Bảng 10.1.",
          "en": "Find the period of the waveform on the screen. Record T in Table 10.1."
         },
         {
          "vi": "Lặp lại các bước 4, 5 hai lần.",
          "en": "Repeat steps 4 and 5 two more times."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Hiển thị tín hiệu micro:** nối dây đo với cổng tín hiệu vào → nối bộ khuếch đại tín hiệu micro vào dây đo → đặt TRIGGER MODE ở AUTO → chỉnh VOLTS/DIV tới khi thấy rõ sóng.",
         "en": "**To display the microphone signal:** connect the probe to the input → connect the microphone amplifier to the probe → set TRIGGER MODE to AUTO → adjust VOLTS/DIV until the wave is clear."
        }
       },
       {
        "p": {
         "vi": "**An toàn – bảo quản:** kiểm tra dây nối trước khi bật máy; không nối dao động kí với điện lưới; gõ nhẹ, không gõ âm thoa vào vật cứng; giữ trật tự khi nhóm khác đo; tắt máy, cất dụng cụ khi xong.",
         "en": "**Safety and care:** check the connections before switching on; never connect the oscilloscope to the mains; strike gently and never hit the fork on hard objects; keep quiet while other groups measure; switch off and put everything away at the end."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Follow these six steps in order.",
     "Làm theo sáu bước này đúng thứ tự."
    ],
    [
     "Strike the fork gently, then read the period quickly while the sound is loud.",
     "Gõ nhẹ âm thoa, rồi đọc chu kì nhanh khi âm còn to."
    ],
    [
     "Next period, each group will take three readings.",
     "Tiết sau, mỗi nhóm sẽ đo ba lần."
    ]
   ],
   "hoiGV": [
    [
     "What do we do after we strike the fork?",
     "Sau khi gõ âm thoa ta làm gì?",
     "Read the period on the screen and record it (đọc chu kì và ghi lại)."
    ],
    [
     "How many readings do we take?",
     "Ta đo mấy lần?",
     "Three readings (ba lần)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, read the steps to your group.",
     "Nhóm trưởng đọc các bước cho nhóm."
    ],
    [
     "Share the jobs in your group.",
     "Phân công công việc trong nhóm."
    ]
   ],
   "tu": [
    [
     "procedure",
     "/prəˈsiːdʒə(r)/",
     "các bước tiến hành"
    ],
    [
     "strike",
     "/straɪk/",
     "gõ"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thực hành theo nhóm hoặc luân phiên theo trạm — Theo SGK trang 42–43 (6 bước, cách hiển thị tín hiệu micro) và PowerPoint của thầy, mục “3. Tiến hành thí nghiệm”; bản tiếng Anh theo tài liệu tập huấn Lesson 10 (Procedure). Phân công: 1 bạn gõ âm thoa, 1 bạn chỉnh dao động kí, 1 bạn đọc số ô, 1 bạn ghi số liệu. Kết thúc tiết 1 tại đây; nếu còn thời gian cho các nhóm lắp thử và bật máy."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "Xem âm thoa trên dao động kí trước khi đo",
    "en": "See a tuning fork on an oscilloscope before you measure"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Âm thoa trên dao động kí (thí nghiệm biểu diễn, ĐH Wisconsin–Madison)",
          "en": "Tuning forks on an oscilloscope (UW-Madison lecture demonstration)"
         },
         "yt": "rJBMtUGxqDg",
         "nguon": "YouTube – kênh UW-Madison Physics Lecture Demonstrations, miễn phí",
         "ghi": {
          "vi": "Thí nghiệm thật, không lời giảng bài; thiết bị có thể khác bộ của trường. Chiếu 1–2 phút.",
          "en": "A real demonstration, not a lecture; the equipment may differ from ours. Show 1–2 minutes."
         },
         "kiem": "14/12/2026: YouTube oEmbed (https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=rJBMtUGxqDg&format=json) trả 200, tiêu đề “29 Sound waves/ Tuning forks on oscilloscope”, kênh UW-Madison Physics Lecture Demonstrations",
         "ds": [
          {
           "vi": "Quan sát: dạng sóng của âm thoa trên màn hình giống đồ thị hàm nào?",
           "en": "Observe: what kind of graph does the waveform of the fork look like?"
          },
          {
           "vi": "So sánh âm thoa tần số cao và thấp: số chu kì trên màn hình thay đổi thế nào?",
           "en": "Compare a high and a low fork: how does the number of cycles on the screen change?"
          },
          {
           "vi": "Khi âm nhỏ dần, biên độ hay chu kì thay đổi?",
           "en": "As the sound dies away, does the amplitude or the period change?"
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Âm thoa trên dao động kí (thí nghiệm biểu diễn, ĐH Wisconsin–Madison)",
          "en": "Góc Lý Tin Real experiments: Tuning forks on an oscilloscope (UW-Madison lecture demonstration)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/rJBMtUGxqDg",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video rJBMtUGxqDg có trong thi-nghiem-thuc-te.js"
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Dao động kí – đo tần số sóng âm (mô phỏng của Góc Lý Tin)",
          "en": "Oscilloscope – measuring sound frequency (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl11-dao-dong-ki.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; âm thoa A cho T ≈ 3,9 ô ở núm 1 ms/ô",
         "ds": [
          {
           "vi": "Chọn âm thoa A, đặt núm thời gian 1 ms/ô. Đếm số ô của 1 chu kì (hoặc của 4 chu kì rồi chia 4).",
           "en": "Choose fork A and set the time base to 1 ms/div. Count the divisions for 1 period (or for 4 periods, then divide by 4)."
          },
          {
           "vi": "Làm tương tự với âm thoa B và C, chọn núm 0,5 ms/ô.",
           "en": "Do the same for forks B and C at 0.5 ms/div."
          },
          {
           "vi": "Đổi biên độ tín hiệu: số ô của chu kì có đổi không?",
           "en": "Change the signal amplitude: does the number of divisions per period change?"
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
     "Before we measure, let's watch a real tuning fork on an oscilloscope.",
     "Trước khi đo, cùng xem một âm thoa thật trên dao động kí."
    ],
    [
     "Look at the shape of the wave. It is a sine curve.",
     "Quan sát dạng sóng. Đó là đường hình sin."
    ],
    [
     "When the sound gets quieter, the wave gets smaller, but the period stays the same.",
     "Khi âm nhỏ dần, sóng thấp dần nhưng chu kì không đổi."
    ]
   ],
   "hoiGV": [
    [
     "Which fork has more cycles on the screen, the high one or the low one?",
     "Âm thoa nào có nhiều chu kì hơn trên màn hình, âm cao hay âm thấp?",
     "The high one – higher frequency, shorter period (âm cao: tần số lớn, chu kì ngắn)."
    ],
    [
     "Why should we read the period soon after striking the fork?",
     "Vì sao nên đọc chu kì ngay sau khi gõ?",
     "The signal is large and clear, before it dies away (tín hiệu còn lớn, rõ, chưa tắt dần)."
    ]
   ],
   "lenh": [
    [
     "Watch carefully and take notes.",
     "Quan sát kĩ và ghi chép."
    ],
    [
     "Tell your group one thing you noticed.",
     "Kể cho nhóm một điều em nhận thấy."
    ]
   ],
   "tu": [
    [
     "sine curve",
     "/saɪn kɜːv/",
     "đường hình sin"
    ],
    [
     "die away",
     "/daɪ əˈweɪ/",
     "tắt dần"
    ],
    [
     "compression",
     "/kəmˈpreʃn/",
     "vùng nén"
    ]
   ],
   "meo": "Slide thêm đầu tiết 2, trước khi các nhóm đo. Video là thí nghiệm biểu diễn thật (không phải bài giảng của người khác) – chỉ kiểm tra được tiêu đề, kênh qua oEmbed, thầy xem trước để chọn đoạn. Mô phỏng PhET “Sóng âm” bản tiếng Việt dùng thay khi thiếu thiết bị. Không có mạng hoặc thiếu giờ: bỏ qua, GV làm mẫu một lần đo trên bộ dụng cụ thật. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 14,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "Các nhóm đo và ghi Bảng 10.1",
    "en": "Groups measure and fill in Table 10.1"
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
        "vi": "Lần 1",
        "en": "Reading 1"
       },
       {
        "vi": "Lần 2",
        "en": "Reading 2"
       },
       {
        "vi": "Lần 3",
        "en": "Reading 3"
       },
       {
        "vi": "Giá trị trung bình",
        "en": "Mean"
       }
      ],
      "hang": [
       [
        {
         "vi": "Số ô của một chu kì N",
         "en": "Divisions in one cycle N"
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
        },
        {
         "vi": "—",
         "en": "—"
        }
       ],
       [
        {
         "vi": "Chu kì T (s)",
         "en": "Period T (s)"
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
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "Tần số f (Hz)",
         "en": "Frequency f (Hz)"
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
        },
        {
         "vi": "…",
         "en": "…"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Ghi SEC/DIV đã chọn và tần số ghi trên âm thoa của nhóm: SEC/DIV = …; f(âm thoa) = … Hz.",
       "en": "Write the SEC/DIV setting and the frequency marked on your fork: SEC/DIV = …; f(fork) = … Hz."
      },
      {
       "vi": "Mẹo đọc chính xác: đếm số ô của nhiều chu kì (vd. 2 chu kì) rồi chia; nếu máy có con trỏ (Cursor/Measure) thì đọc thêm để so sánh.",
       "en": "Tip: count the divisions for several cycles (e.g. 2 cycles) and divide; if the oscilloscope has cursors (Cursor/Measure), read them too and compare."
      },
      {
       "vi": "Sự cố nào gặp phải và đã khắc phục thế nào? Ghi vào báo cáo (xem slide 19).",
       "en": "Which problems did you meet and how did you fix them? Write them in your report (see slide 19)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Now it's your turn. You have fourteen minutes.",
     "Đến lượt các em. Các em có mười bốn phút."
    ],
    [
     "Strike the fork, read the number of divisions in one cycle, and record it. Do it three times.",
     "Gõ âm thoa, đọc số ô của một chu kì và ghi lại. Làm ba lần."
    ],
    [
     "Write every reading honestly, even a strange one.",
     "Ghi mọi số đo trung thực, kể cả số lạ."
    ]
   ],
   "hoiGV": [
    [
     "Are your three readings exactly the same? Why not?",
     "Ba lần đo của nhóm có giống hệt nhau không? Vì sao?",
     "Slightly different because of reading errors and noise (hơi khác do sai số đọc và tiếng ồn)."
    ],
    [
     "Which SEC/DIV setting did you choose? Why?",
     "Nhóm chọn SEC/DIV bao nhiêu? Vì sao?",
     "About 0.5 ms, so that 2–3 cycles fill the screen (khoảng 0,5 ms để màn hình có 2–3 chu kì)."
    ]
   ],
   "lenh": [
    [
     "Start measuring now. Fourteen minutes!",
     "Bắt đầu đo. Mười bốn phút!"
    ],
    [
     "Raise your hand if you cannot see the wave.",
     "Giơ tay nếu không thấy sóng."
    ],
    [
     "Keep quiet while other groups are measuring.",
     "Giữ trật tự khi nhóm khác đang đo."
    ]
   ],
   "tu": [
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số đo, lần đọc"
    ],
    [
     "data table",
     "/ˈdeɪtə ˈteɪbl/",
     "bảng số liệu"
    ],
    [
     "cursor",
     "/ˈkɜːsə(r)/",
     "con trỏ đo"
    ]
   ],
   "meo": "Theo Bảng 10.1 SGK và bảng trong PowerPoint của thầy (Chu kì T – Tần số; Lần 1, 2, 3; Giá trị trung bình); thêm hàng “Số ô của một chu kì” để học sinh ghi số đọc gốc rồi mới tính T (trung thực số liệu). Năng lực số 1.3.NC1a: khuyến khích nhóm nhập số liệu vào bảng tính ngay (slide 19); 5.1.NC1a: ghi sự cố. Các nhóm dùng âm thoa khác tần số thì kết quả khác nhau – so sánh với số ghi trên âm thoa của chính nhóm."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Tính giá trị trung bình và sai số của chu kì, tần số",
    "en": "Mean values and uncertainties of the period and frequency"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**T̄ = (T₁ + T₂ + T₃)/3**",
          "en": "**T̄ = (T₁ + T₂ + T₃)/3**"
         },
         {
          "vi": "ΔTᵢ = |T̄ − Tᵢ|; **ΔT̄ = (ΔT₁ + ΔT₂ + ΔT₃)/3**; ΔT = ΔT̄ + ΔT_dc",
          "en": "ΔTᵢ = |T̄ − Tᵢ|; **ΔT̄ = (ΔT₁ + ΔT₂ + ΔT₃)/3**; ΔT = ΔT̄ + ΔT_inst"
         },
         {
          "vi": "**δT = ΔT/T̄**",
          "en": "**δT = ΔT/T̄**"
         }
        ]
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**f̄ = 1/T̄**",
          "en": "**f̄ = 1/T̄**"
         },
         {
          "vi": "f = 1/T ⇒ **δf = δT**; **Δf = δf · f̄**",
          "en": "f = 1/T ⇒ **δf = δT**; **Δf = δf · f̄**"
         },
         {
          "vi": "Ghi kết quả: **f = f̄ ± Δf**; so sánh với tần số ghi trên âm thoa.",
          "en": "Write the result: **f = f̄ ± Δf**; compare it with the value on the fork."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "Δf viết 1 chữ số có nghĩa; f̄ làm tròn đến cùng hàng với Δf. ΔT_dc (sai số dụng cụ) theo quy ước của tổ, vd. bằng nửa độ chia nhỏ nhất đọc được trên màn hình.",
      "en": "Write Δf with 1 significant figure; round f̄ to the same place as Δf. ΔT_inst (instrument error) follows the department's rule, e.g. half of the smallest reading interval on the screen."
     }
    }
   ],
   "giang": [
    [
     "First find the mean period. Then find the average error.",
     "Trước hết tìm chu kì trung bình. Sau đó tìm sai số trung bình."
    ],
    [
     "Frequency is one over the period, so the relative error of f is the same as the relative error of T.",
     "Tần số bằng một chia chu kì nên sai số tỉ đối của f bằng sai số tỉ đối của T."
    ]
   ],
   "hoiGV": [
    [
     "Why is δf equal to δT?",
     "Vì sao δf = δT?",
     "f = 1/T is a quotient; the relative error of 1 is zero, so δf = δT (f là thương 1/T, sai số tỉ đối của số 1 bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Copy the formulas into your report.",
     "Chép các công thức vào báo cáo."
    ]
   ],
   "tu": [
    [
     "mean value",
     "/miːn ˈvæljuː/",
     "giá trị trung bình"
    ],
    [
     "relative error",
     "/ˈrelətɪv ˈerə(r)/",
     "sai số tỉ đối"
    ],
    [
     "absolute error",
     "/ˈæbsəluːt ˈerə(r)/",
     "sai số tuyệt đối"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Tính toán theo nhóm, so sánh kết quả — SGK chỉ yêu cầu “Tính giá trị trung bình, sai số của phép đo chu kì và tần số” – công thức lấy theo Vật lí 10 Bài 3 (sai số phép đo trực tiếp, gián tiếp). Có thể tính f̄ = 1/T̄ hoặc trung bình của f₁, f₂, f₃ (hai cách cho kết quả gần như nhau). Sai số dụng cụ: nếu đọc đến 0,1 ô với SEC/DIV = 0,5 ms thì ΔT_dc ≈ 0,025 ms (nửa của 0,05 ms) → với T̄ ≈ 2,27 ms, δT ≈ 1,3% và Δf ≈ 6 Hz; thầy chọn quy ước phù hợp với máy của trường."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Ví dụ: âm thoa ghi 440 Hz, SEC/DIV = 0,5 ms (số liệu minh hoạ)",
    "en": "Example: a fork marked 440 Hz, SEC/DIV = 0.5 ms (sample data)"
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
        "vi": "Lần 1",
        "en": "Reading 1"
       },
       {
        "vi": "Lần 2",
        "en": "Reading 2"
       },
       {
        "vi": "Lần 3",
        "en": "Reading 3"
       },
       {
        "vi": "Giá trị trung bình",
        "en": "Mean"
       }
      ],
      "hang": [
       [
        {
         "vi": "Số ô N",
         "en": "Divisions N"
        },
        {
         "vi": "4,52",
         "en": "4.52"
        },
        {
         "vi": "4,54",
         "en": "4.54"
        },
        {
         "vi": "4,54",
         "en": "4.54"
        },
        {
         "vi": "—",
         "en": "—"
        }
       ],
       [
        {
         "vi": "Chu kì T (ms)",
         "en": "Period T (ms)"
        },
        {
         "vi": "2,26",
         "en": "2.26"
        },
        {
         "vi": "2,27",
         "en": "2.27"
        },
        {
         "vi": "2,27",
         "en": "2.27"
        },
        {
         "vi": "2,267",
         "en": "2.267"
        }
       ],
       [
        {
         "vi": "Tần số f (Hz)",
         "en": "Frequency f (Hz)"
        },
        {
         "vi": "442",
         "en": "442"
        },
        {
         "vi": "441",
         "en": "441"
        },
        {
         "vi": "441",
         "en": "441"
        },
        {
         "vi": "441",
         "en": "441"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "T̄ = (2,26 + 2,27 + 2,27)/3 ≈ 2,267 ms; f̄ = 1/(2,267·10⁻³ s) ≈ 441 Hz.",
       "en": "T̄ = (2.26 + 2.27 + 2.27)/3 ≈ 2.267 ms; f̄ = 1/(2.267 × 10⁻³ s) ≈ 441 Hz."
      },
      {
       "vi": "ΔT̄ = (0,007 + 0,003 + 0,003)/3 ≈ 0,004 ms; δT = 0,004/2,267 ≈ 0,2%.",
       "en": "ΔT̄ = (0.007 + 0.003 + 0.003)/3 ≈ 0.004 ms; δT = 0.004/2.267 ≈ 0.2%."
      },
      {
       "vi": "δf = δT ≈ 0,2% ⇒ Δf ≈ 0,002 · 441 ≈ 1 Hz (bỏ qua sai số dụng cụ). **Kết quả: f = 441 ± 1 Hz.**",
       "en": "δf = δT ≈ 0.2%, so Δf ≈ 0.002 × 441 ≈ 1 Hz (ignoring the instrument error). **Result: f = 441 ± 1 Hz.**"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "So với tần số 440 Hz ghi trên âm thoa, kết quả f = 441 ± 1 Hz",
       "en": "Compared with the 440 Hz marked on the fork, the result f = 441 ± 1 Hz"
      },
      "chon": [
       {
        "vi": "phù hợp, vì 440 Hz nằm trong khoảng 440 – 442 Hz",
        "en": "agrees, because 440 Hz is inside the range 440 – 442 Hz"
       },
       {
        "vi": "sai, vì 441 khác 440",
        "en": "is wrong, because 441 is not 440"
       },
       {
        "vi": "phù hợp, vì sai số bằng 0",
        "en": "agrees, because the error is zero"
       },
       {
        "vi": "không so sánh được",
        "en": "cannot be compared"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Khoảng giá trị đo được là 440 Hz đến 442 Hz, chứa 440 Hz ⇒ kết quả phù hợp.",
       "en": "The measured range is 440 Hz to 442 Hz, which contains 440 Hz, so the result agrees."
      }
     }
    }
   ],
   "giang": [
    [
     "Here is an example with sample data. One cycle covers about four and a half divisions.",
     "Đây là ví dụ với số liệu minh hoạ. Một chu kì dài khoảng bốn ô rưỡi."
    ],
    [
     "The mean period is two point two six seven milliseconds, so the frequency is about four hundred and forty-one hertz.",
     "Chu kì trung bình là 2,267 mili giây, nên tần số khoảng 441 héc."
    ],
    [
     "We write: f equals four hundred and forty-one plus or minus one hertz.",
     "Ta ghi: f bằng 441 cộng trừ 1 héc."
    ]
   ],
   "hoiGV": [
    [
     "Check: four point five two divisions times zero point five milliseconds is…?",
     "Kiểm tra: 4,52 ô nhân 0,5 ms bằng…?",
     "2.26 ms."
    ],
    [
     "Read the result aloud in English.",
     "Đọc to kết quả bằng tiếng Anh.",
     "f equals four hundred and forty-one plus or minus one hertz."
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
     "agree with",
     "/əˈɡriː wɪð/",
     "phù hợp với"
    ],
    [
     "range",
     "/reɪndʒ/",
     "khoảng (giá trị)"
    ]
   ],
   "meo": "SỐ LIỆU MINH HOẠ, lấy đúng như trang tóm tắt (bai/vl11-b10-thuc-hanh-tan-so-am.json), không phải số liệu SGK. Đã tính lại: 4,52 × 0,5 = 2,26 ms; 4,54 × 0,5 = 2,27 ms; 1/2,26 ms = 442,5 Hz → 442; 1/2,27 ms = 440,5 Hz → 441 (làm tròn); T̄ = 6,80/3 = 2,2667 ms; f̄ = 441,2 Hz; ΔT̄ = (0,0067 + 0,0033 + 0,0033)/3 = 0,0044 ≈ 0,004 ms; δT ≈ 0,18–0,2%; Δf ≈ 0,8–0,9 → 1 Hz. Nếu tính cả sai số dụng cụ (xem meo slide 16) thì Δf khoảng 6 Hz, kết quả vẫn phù hợp."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Báo cáo thực hành và nhận xét kết quả",
    "en": "Lab report and evaluation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mục đích; cơ sở lí thuyết (T = N × SEC/DIV, f = 1/T; vì sao tần số tín hiệu bằng tần số âm thoa).",
       "en": "Aim; theory (T = N × SEC/DIV, f = 1/T; why the signal has the same frequency as the fork)."
      },
      {
       "vi": "Dụng cụ; sơ đồ bố trí; các bước tiến hành.",
       "en": "Apparatus; set-up diagram; procedure."
      },
      {
       "vi": "Bảng 10.1 (số ô, T, f của 3 lần đo); tính T̄, f̄, Δf; ghi f = f̄ ± Δf.",
       "en": "Table 10.1 (divisions, T and f for three readings); calculate T̄, f̄ and Δf; write f = f̄ ± Δf."
      },
      {
       "vi": "Nhận xét: so sánh với tần số ghi trên âm thoa; nguyên nhân sai số (đọc số ô, tiếng ồn, tín hiệu tắt dần, sai số dụng cụ); sự cố kĩ thuật và cách khắc phục.",
       "en": "Evaluation: compare with the value on the fork; sources of error (reading the divisions, noise, the signal dying away, instrument error); technical problems and how you fixed them."
      },
      {
       "vi": "Đề xuất cải tiến: đo nhiều chu kì, dùng con trỏ đo, phòng yên tĩnh hơn…",
       "en": "Improvements: measure several cycles, use the cursors, a quieter room…"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Mẫu câu nhận xét: “Our result agrees with the value marked on the tuning fork because … is inside our range.” · “The main source of error was …”",
      "en": "Sentence frames: “Our result agrees with the value marked on the tuning fork because … is inside our range.” · “The main source of error was …”"
     }
    }
   ],
   "giang": [
    [
     "Each group writes one lab report.",
     "Mỗi nhóm viết một báo cáo thực hành."
    ],
    [
     "In the evaluation, compare your result with the number on the fork and give the main source of error.",
     "Trong phần nhận xét, so sánh kết quả với số ghi trên âm thoa và nêu nguồn sai số chính."
    ]
   ],
   "hoiGV": [
    [
     "What was the main source of error in your group?",
     "Nguồn sai số chính của nhóm em là gì?",
     "Reading the number of divisions; background noise (đọc số ô; tiếng ồn)."
    ],
    [
     "How could you make your result more accurate?",
     "Làm thế nào để kết quả chính xác hơn?",
     "Measure several cycles and divide; use the cursors; work in a quiet room (đo nhiều chu kì; dùng con trỏ; phòng yên tĩnh)."
    ]
   ],
   "lenh": [
    [
     "Write the evaluation in English if you can.",
     "Viết phần nhận xét bằng tiếng Anh nếu có thể."
    ]
   ],
   "tu": [
    [
     "lab report",
     "/læb rɪˈpɔːt/",
     "báo cáo thực hành"
    ],
    [
     "evaluation",
     "/ɪˌvæljuˈeɪʃn/",
     "nhận xét, đánh giá"
    ],
    [
     "source of error",
     "/sɔːs əv ˈerə(r)/",
     "nguồn sai số"
    ]
   ],
   "meo": "PowerPoint của thầy: “HS thảo luận và tính giá trị trung bình, sai số của phép đo chu kì và tần số của sóng âm, hoàn thành báo cáo thực hành”; SGK: “So sánh tần số sóng âm vừa đo được với tần số ghi trên âm thoa”. Mẫu báo cáo theo cấu trúc chung các bài thực hành. Lớp khá (Mức 3 CLIL): viết phần nhận xét bằng tiếng Anh theo mẫu câu. Phẩm chất trung thực: nộp bảng số liệu gốc cuối tiết."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Bảng tính số liệu và xử lí sự cố kĩ thuật",
    "en": "A data spreadsheet and fixing technical problems"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**1.3.NC1a – Bảng tính** (hoặc kẻ trên giấy nếu không có máy); hàng 2–4: lần 1–3, hàng 5: trung bình:",
         "en": "**1.3.NC1a – Spreadsheet** (or a paper table if there is no computer); rows 2–4: readings 1–3, row 5: mean:"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "A: Lần",
           "en": "A: Reading"
          },
          {
           "vi": "B: N (ô)",
           "en": "B: N (div)"
          },
          {
           "vi": "C: SEC/DIV (s)",
           "en": "C: SEC/DIV (s)"
          },
          {
           "vi": "D: T (s)",
           "en": "D: T (s)"
          },
          {
           "vi": "E: f (Hz)",
           "en": "E: f (Hz)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "4,52",
            "en": "4.52"
           },
           {
            "vi": "0,0005",
            "en": "0.0005"
           },
           {
            "vi": "=B2*C2",
            "en": "=B2*C2"
           },
           {
            "vi": "=1/D2",
            "en": "=1/D2"
           }
          ],
          [
           {
            "vi": "TB",
            "en": "Mean"
           },
           {
            "vi": "—",
            "en": "—"
           },
           {
            "vi": "—",
            "en": "—"
           },
           {
            "vi": "=AVERAGE(D2:D4)",
            "en": "=AVERAGE(D2:D4)"
           },
           {
            "vi": "=1/D5",
            "en": "=1/D5"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**5.1.NC1a – Sự cố thường gặp:**",
         "en": "**5.1.NC1a – Common problems:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Không thấy sóng → kiểm tra dây nối, nguồn/pin bộ khuếch đại; giảm VOLTS/DIV.",
          "en": "No wave → check the leads and the amplifier's power or battery; reduce VOLTS/DIV."
         },
         {
          "vi": "Sóng chạy, không đứng yên → đặt TRIGGER ở AUTO.",
          "en": "The wave keeps moving → set TRIGGER to AUTO."
         },
         {
          "vi": "Sóng méo, răng cưa → tiếng ồn: đặt micro gần, hướng về âm thoa, giữ trật tự.",
          "en": "Jagged, distorted wave → noise: move the microphone closer, point it at the fork, keep quiet."
         },
         {
          "vi": "Sóng quá cao, bị cắt đỉnh → tăng VOLTS/DIV.",
          "en": "The wave is too tall and clipped → increase VOLTS/DIV."
         },
         {
          "vi": "Quá nhiều chu kì sít nhau → giảm SEC/DIV.",
          "en": "Too many cycles squeezed together → reduce SEC/DIV."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Type your data into a spreadsheet. The computer calculates T and f for you.",
     "Nhập số liệu vào bảng tính. Máy tính sẽ tính T và f giúp các em."
    ],
    [
     "If the wave does not look right, use this table to find the problem.",
     "Nếu sóng không đúng, dùng bảng này để tìm lỗi."
    ]
   ],
   "hoiGV": [
    [
     "The wave is moving across the screen. What should you do?",
     "Sóng chạy ngang màn hình. Em nên làm gì?",
     "Set TRIGGER to AUTO (đặt TRIGGER ở AUTO)."
    ],
    [
     "What formula do you type in cell E2?",
     "Ô E2 gõ công thức gì?",
     "=1/D2."
    ]
   ],
   "lenh": [
    [
     "Type the formulas and check the results with your calculator.",
     "Gõ công thức và kiểm tra kết quả bằng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "cell",
     "/sel/",
     "ô (bảng tính)"
    ],
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "troubleshoot",
     "/ˈtrʌblʃuːt/",
     "xử lí sự cố"
    ]
   ],
   "meo": "Hoạt động năng lực số theo Phụ lục III: 1.3.NC1a (tổ chức, lưu trữ số liệu chu kì đọc trên dao động kí), 5.1.NC1a (nhiễu tín hiệu, lỗi kết nối). Làm được khi không có mạng: bảng tính offline (Excel, LibreOffice, Google Sheets ngoại tuyến) hoặc kẻ bảng trên giấy với cùng cột. Chú ý: SEC/DIV nhập bằng giây (0,5 ms = 0,0005 s). Tệp bảng tính nộp kèm báo cáo, chia sẻ vào thư mục lớp."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Ứng dụng đo tần số tìm f như thế nào? Thiết kế hệ thống nhận diện âm",
    "en": "How does a frequency app find f? Designing a sound-recognition system"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**NLc – Quy trình xử lí tự động trong ứng dụng đo tần số:**",
         "en": "**NLc – Automatic processing in a frequency app:**"
        }
       },
       {
        "ds": [
         {
          "vi": "**Thu thập dữ liệu:** micro (cảm biến) ghi âm hàng nghìn mẫu mỗi giây.",
          "en": "**Collect data:** the microphone (a sensor) records thousands of samples every second."
         },
         {
          "vi": "**Lọc nhiễu:** bỏ bớt tiếng ồn nền.",
          "en": "**Filter noise:** remove background noise."
         },
         {
          "vi": "**Phân tích phổ (FFT):** thuật toán tìm các tần số có trong âm, chọn tần số mạnh nhất.",
          "en": "**Spectrum analysis (FFT):** an algorithm finds the frequencies in the sound and picks the strongest one."
         },
         {
          "vi": "**Hiển thị:** tần số (Hz), tên nốt nhạc.",
          "en": "**Display:** the frequency (Hz) and the name of the note."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**NLd – Nhóm thiết kế (trên giấy, 2 phút):** hệ thống AI cảnh báo tiếng còi xe cho người đeo tai nghe.",
         "en": "**NLd – Group design (on paper, 2 minutes):** an AI system that warns people wearing headphones when a car horn sounds."
        }
       },
       {
        "ds": [
         {
          "vi": "Đầu vào: micro điện thoại thu âm xung quanh.",
          "en": "Input: the phone microphone records the sounds around."
         },
         {
          "vi": "Xử lí: FFT tìm tần số; mô hình AI đã học từ nhiều mẫu tiếng còi (khoảng vài trăm Hz) để nhận diện.",
          "en": "Processing: FFT finds the frequencies; an AI model trained on many horn samples (a few hundred Hz) recognises the sound."
         },
         {
          "vi": "Đầu ra: rung, giảm âm lượng nhạc, hiện cảnh báo.",
          "en": "Output: vibrate, lower the music volume, show a warning."
         },
         {
          "vi": "Đánh giá: báo nhầm khi nào? Cần thêm dữ liệu gì?",
          "en": "Evaluate: when might it give a false alarm? What extra data is needed?"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A phone app does the same job as our oscilloscope, but automatically.",
     "Ứng dụng điện thoại làm cùng việc với dao động kí, nhưng tự động."
    ],
    [
     "It collects data, filters the noise, finds the frequencies and shows the result.",
     "Nó thu dữ liệu, lọc nhiễu, tìm các tần số và hiển thị kết quả."
    ],
    [
     "These are the same steps as in many AI systems: data in, processing, result out.",
     "Đây cũng là các bước của nhiều hệ thống AI: dữ liệu vào, xử lí, kết quả ra."
    ]
   ],
   "hoiGV": [
    [
     "What is the input of a frequency app?",
     "Đầu vào của ứng dụng đo tần số là gì?",
     "Sound recorded by the microphone (âm thanh do micro thu)."
    ],
    [
     "Can we always trust the app? How can we check it?",
     "Có luôn tin được ứng dụng không? Kiểm tra bằng cách nào?",
     "No; compare it with a tuning fork of known frequency or the oscilloscope (không; so với âm thoa đã biết tần số hoặc dao động kí)."
    ]
   ],
   "lenh": [
    [
     "Draw your system: input, processing, output.",
     "Vẽ hệ thống: đầu vào, xử lí, đầu ra."
    ],
    [
     "Present your design in one minute.",
     "Trình bày thiết kế trong một phút."
    ]
   ],
   "tu": [
    [
     "sample",
     "/ˈsɑːmpl/",
     "mẫu (dữ liệu)"
    ],
    [
     "spectrum",
     "/ˈspektrəm/",
     "phổ"
    ],
    [
     "false alarm",
     "/fɔːls əˈlɑːm/",
     "báo động nhầm"
    ]
   ],
   "meo": "Theo Phụ lục III Bài 10: mục tiêu AI (quy trình xử lí tín hiệu tự động: lọc nhiễu, phân tích phổ ~ quy trình xử lí dữ liệu của AI), NLc (cảm biến → FFT → hiển thị tần số; đánh giá ứng dụng đo tần số trên điện thoại), NLd (hệ thống AI nhận diện âm có tần số xác định, ví dụ tiếng còi xe). Hoạt động làm trên giấy, không cần mạng. FFT (Fast Fourier Transform – biến đổi Fourier nhanh) chỉ giới thiệu ý tưởng “tách âm thành các tần số”, không đi vào toán. Tần số còi xe “vài trăm Hz” là ước lượng định tính."
  },
  {
   "phut": 4,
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
         "vi": "SEC/DIV = 0,2 ms, một chu kì dài 5 ô. Tần số của tín hiệu là bao nhiêu?",
         "en": "SEC/DIV = 0.2 ms and one cycle covers 5 divisions. What is the frequency?"
        },
        "chon": [
         "1 000 Hz",
         "500 Hz",
         "200 Hz",
         "5 000 Hz"
        ],
        "dung": 0,
        "dap": {
         "vi": "T = 5 × 0,2 = 1 ms; f = 1/(10⁻³ s) = 1 000 Hz.",
         "en": "T = 5 × 0.2 = 1 ms; f = 1/(10⁻³ s) = 1 000 Hz."
        }
       },
       {
        "cau": {
         "vi": "Trong thí nghiệm, bộ khuếch đại tín hiệu có vai trò gì?",
         "en": "What does the signal amplifier do in this experiment?"
        },
        "dap": {
         "vi": "Làm tín hiệu điện rất nhỏ từ micro lớn lên để quan sát rõ trên dao động kí (không làm thay đổi tần số).",
         "en": "It makes the very small signal from the microphone larger so that we can see it clearly (it does not change the frequency)."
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
         "vi": "Âm thoa ghi 512 Hz. Chu kì dao động của nó là bao nhiêu?",
         "en": "A tuning fork is marked 512 Hz. What is its period?"
        },
        "dap": {
         "vi": "T = 1/512 ≈ 0,00195 s ≈ 1,95 ms.",
         "en": "T = 1/512 ≈ 0.00195 s ≈ 1.95 ms."
        }
       },
       {
        "cau": {
         "vi": "Muốn mỗi chu kì trên màn hình chiếm nhiều ô hơn (dễ đọc hơn), ta chỉnh nút nào?",
         "en": "To make each cycle cover more divisions (easier to read), which control do we adjust?"
        },
        "chon": [
         "VOLTS/DIV",
         "SEC/DIV",
         "TRIGGER",
         "Vertical Position"
        ],
        "dung": 1,
        "dap": {
         "vi": "Giảm SEC/DIV: mỗi ô ứng với thời gian ngắn hơn nên một chu kì chiếm nhiều ô hơn.",
         "en": "Reduce SEC/DIV: each division is a shorter time, so one cycle covers more divisions."
        }
       },
       {
        "cau": {
         "vi": "Ba lần đo chu kì: 2,54 ms; 2,56 ms; 2,55 ms. Tần số trung bình bằng bao nhiêu? Ứng với nốt nhạc nào?",
         "en": "Three readings of the period: 2.54 ms, 2.56 ms, 2.55 ms. What is the mean frequency? Which note is it?"
        },
        "dap": {
         "vi": "T̄ = 2,55 ms; f̄ = 1/(2,55·10⁻³ s) ≈ 392 Hz – nốt Son (G).",
         "en": "T̄ = 2.55 ms; f̄ = 1/(2.55 × 10⁻³ s) ≈ 392 Hz – the note G (Sol)."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play a game. Each team chooses a box.",
     "Cùng chơi trò chơi. Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Explain your answer in one sentence.",
     "Giải thích đáp án trong một câu.",
     "For example: one cycle is one millisecond, so the frequency is one thousand hertz."
    ]
   ],
   "lenh": [
    [
     "Team two, choose a box.",
     "Đội hai chọn hộp."
    ],
    [
     "You have thirty seconds.",
     "Các em có ba mươi giây."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp bí mật"
    ],
    [
     "team",
     "/tiːm/",
     "đội"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân — Soạn thêm (PowerPoint không có phần luyện tập). Đáp số đã tính lại: 5 × 0,2 ms = 1 ms → 1 000 Hz; 1/512 = 1,953 ms; 7,65/3 = 2,55 ms → 392,2 Hz (nốt Son theo Bảng 10.2). Ô 2 ôn câu hỏi thiết kế; ô 5 ôn cách dùng SEC/DIV."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Đo tần số âm và chỉnh dây đàn bằng điện thoại",
    "en": "Measuring frequency and tuning a guitar with a phone"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Dùng ứng dụng đo tần số (máy đo âm, chỉnh dây đàn) trên điện thoại: đặt điện thoại cách âm thoa khoảng 20 cm, gõ âm thoa, đọc tần số; so sánh với kết quả của dao động kí.",
       "en": "Use a frequency or tuner app on a phone: hold the phone about 20 cm from the fork, strike the fork, read the frequency; compare it with the oscilloscope result."
      },
      {
       "vi": "Chỉnh dây đàn ghita: gảy một dây, ứng dụng hiện tần số/nốt; vặn khoá đàn tới khi đúng nốt chuẩn.",
       "en": "Tuning a guitar: pluck a string, the app shows the frequency or note; turn the tuning peg until the note is right."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nốt nhạc",
        "en": "Note"
       },
       {
        "vi": "Đô (C)",
        "en": "C (Do)"
       },
       {
        "vi": "Rê (D)",
        "en": "D (Re)"
       },
       {
        "vi": "Mi (E)",
        "en": "E (Mi)"
       },
       {
        "vi": "Pha (F)",
        "en": "F (Fa)"
       },
       {
        "vi": "Son (G)",
        "en": "G (Sol)"
       },
       {
        "vi": "La (A)",
        "en": "A (La)"
       },
       {
        "vi": "Si (B)",
        "en": "B (Ti)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tần số (Hz)",
         "en": "Frequency (Hz)"
        },
        {
         "vi": "262",
         "en": "262"
        },
        {
         "vi": "294",
         "en": "294"
        },
        {
         "vi": "330",
         "en": "330"
        },
        {
         "vi": "349",
         "en": "349"
        },
        {
         "vi": "392",
         "en": "392"
        },
        {
         "vi": "440",
         "en": "440"
        },
        {
         "vi": "494",
         "en": "494"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo được chu kì của một âm là 3,03 ms. Âm này ứng với nốt nào trong Bảng 10.2?",
       "en": "The period of a sound is measured as 3.03 ms. Which note in Table 10.2 is it?"
      },
      "chon": [
       {
        "vi": "Mi (E)",
        "en": "E (Mi)"
       },
       {
        "vi": "La (A)",
        "en": "A (La)"
       },
       {
        "vi": "Đô (C)",
        "en": "C (Do)"
       },
       {
        "vi": "Si (B)",
        "en": "B (Ti)"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "f = 1/(3,03·10⁻³ s) ≈ 330 Hz – nốt Mi (E).",
       "en": "f = 1/(3.03 × 10⁻³ s) ≈ 330 Hz – the note E (Mi)."
      }
     }
    }
   ],
   "giang": [
    [
     "Many phone apps can measure the frequency of a sound.",
     "Nhiều ứng dụng điện thoại đo được tần số của âm."
    ],
    [
     "Musicians use them to tune their instruments.",
     "Người chơi nhạc dùng chúng để lên dây đàn."
    ],
    [
     "Each note has its own frequency. The note A is four hundred and forty hertz.",
     "Mỗi nốt nhạc có tần số riêng. Nốt La là 440 héc."
    ]
   ],
   "hoiGV": [
    [
     "Does the app agree with your oscilloscope result?",
     "Ứng dụng có khớp với kết quả dao động kí không?",
     "Usually within a few hertz (thường lệch vài héc)."
    ],
    [
     "When you tighten a guitar string, does its frequency go up or down?",
     "Khi lên căng dây đàn, tần số tăng hay giảm?",
     "It goes up – the note gets higher (tăng – âm cao hơn)."
    ]
   ],
   "lenh": [
    [
     "Use your phone only for the experiment, please.",
     "Các em chỉ dùng điện thoại cho thí nghiệm."
    ]
   ],
   "tu": [
    [
     "tuner app",
     "/ˈtjuːnə(r) æp/",
     "ứng dụng chỉnh dây đàn"
    ],
    [
     "note",
     "/nəʊt/",
     "nốt nhạc"
    ],
    [
     "pitch",
     "/pɪtʃ/",
     "độ cao của âm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trao đổi sản phẩm, nhận xét theo bảng kiểm — Theo PowerPoint của thầy, mục “III. Vận dụng” (dùng ứng dụng điện thoại chỉnh dây đàn ghita, đo tần số sóng âm), SGK mục “Em có thể” và “Em có biết” (Bảng 10.2 tần số các nốt nhạc: 262, 294, 330, 349, 392, 440, 494 Hz). Câu 3,03 ms theo câu hỏi tự kiểm tra của trang tóm tắt (1/3,03 ms = 330,0 Hz). Không ghi tên ứng dụng cụ thể – học sinh tự tìm ứng dụng miễn phí; chỉ dùng điện thoại khi GV cho phép."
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
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Micro biến sóng âm thành tín hiệu điện có cùng tần số với sóng âm.",
        "en": "The microphone turns the sound wave into an electrical signal with the same frequency.",
        "dung": true,
        "giai": {
         "vi": "Đúng: màng micro dao động cưỡng bức theo sóng âm.",
         "en": "True: the diaphragm is forced to vibrate by the sound wave."
        }
       },
       {
        "vi": "Muốn sóng trên màn hình cao hơn, ta chỉnh nút SEC/DIV.",
        "en": "To make the wave taller on the screen, we adjust SEC/DIV.",
        "dung": false,
        "giai": {
         "vi": "Sai: chỉnh VOLTS/DIV; SEC/DIV chỉnh thang thời gian.",
         "en": "False: adjust VOLTS/DIV; SEC/DIV sets the time scale."
        }
       },
       {
        "vi": "Gõ âm thoa mạnh hơn thì tần số âm thoa tăng.",
        "en": "Striking the fork harder increases its frequency.",
        "dung": false,
        "giai": {
         "vi": "Sai: biên độ (độ to) tăng, tần số không đổi.",
         "en": "False: the amplitude (loudness) increases; the frequency stays the same."
        }
       },
       {
        "vi": "Vì f = 1/T nên sai số tỉ đối của f bằng sai số tỉ đối của T.",
        "en": "Since f = 1/T, the relative error of f equals the relative error of T.",
        "dung": true,
        "giai": {
         "vi": "Đúng: δf = δT.",
         "en": "True: δf = δT."
        }
       },
       {
        "vi": "Đặt micro càng xa âm thoa thì kết quả càng chính xác.",
        "en": "The farther the microphone is from the fork, the more accurate the result.",
        "dung": false,
        "giai": {
         "vi": "Sai: âm tới micro yếu, tiếng ồn ảnh hưởng nhiều hơn; nên đặt khoảng 20 cm.",
         "en": "False: the sound is weaker and noise matters more; place it about 20 cm away."
        }
       },
       {
        "vi": "Có thể nối trực tiếp điện lưới 220 V vào dao động kí để quan sát.",
        "en": "We can connect the 220 V mains directly to the oscilloscope to look at it.",
        "dung": false,
        "giai": {
         "vi": "Sai: vượt giới hạn hiệu điện thế, nguy hiểm và làm hỏng máy.",
         "en": "False: it is above the voltage limit, dangerous and damages the instrument."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "True or false? You have fifteen seconds for each statement.",
     "Đúng hay sai? Mỗi câu các em có mười lăm giây."
    ],
    [
     "Say “true” or “false” and give a reason.",
     "Nói “true” hoặc “false” và nêu lí do."
    ]
   ],
   "hoiGV": [
    [
     "Why is the fourth statement true?",
     "Vì sao câu thứ tư đúng?",
     "f = 1/T, so δf = δT (f là nghịch đảo của T)."
    ]
   ],
   "lenh": [
    [
     "Hands up for true!",
     "Giơ tay nếu đúng!"
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "phát biểu"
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
   "meo": "Phần thêm – bỏ qua nếu thiếu giờ. Các câu ôn: vai trò micro (câu hỏi thiết kế 2), các nút dao động kí, biên độ – tần số, sai số, vị trí micro, an toàn điện (lưu ý của SGK trang 41)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Ghép thẻ Anh – Việt",
    "en": "Match the English and Vietnamese cards"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "oscilloscope",
        "dao động kí"
       ],
       [
        "tuning fork",
        "âm thoa"
       ],
       [
        "rubber mallet",
        "búa cao su"
       ],
       [
        "signal amplifier",
        "bộ khuếch đại tín hiệu"
       ],
       [
        "probe",
        "que đo, dây đo"
       ],
       [
        "division",
        "ô chia trên màn hình"
       ],
       [
        "background noise",
        "tiếng ồn xung quanh"
       ],
       [
        "waveform",
        "dạng sóng"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Come to the board and match the cards.",
     "Lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What does a signal amplifier do?",
     "Bộ khuếch đại tín hiệu làm gì?",
     "It makes a small signal larger (làm tín hiệu nhỏ lớn lên)."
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
     "ghép"
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: 8 cặp lấy từ bảng từ vựng (slide 4). Mỗi đội cử 1 bạn lên ghép; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Hết giờ thì dùng câu từ vựng của phiếu ra lớp."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Dao động kí hiển thị dạng tín hiệu điện; **T = N × SEC/DIV**, **f = 1/T**.",
       "en": "An oscilloscope displays the waveform of a signal; **T = N × SEC/DIV**, **f = 1/T**."
      },
      {
       "vi": "Micro biến sóng âm thành tín hiệu điện **cùng tần số** (dao động cưỡng bức); bộ khuếch đại làm tín hiệu đủ lớn.",
       "en": "The microphone turns sound into an electrical signal of the **same frequency** (forced oscillation); the amplifier makes it large enough."
      },
      {
       "vi": "Đo 3 lần, tính T̄, f̄; **δf = δT**; ghi **f = f̄ ± Δf**, so sánh với tần số ghi trên âm thoa.",
       "en": "Take three readings, find T̄ and f̄; **δf = δT**; write **f = f̄ ± Δf** and compare with the value on the fork."
      },
      {
       "vi": "Giảm tiếng ồn: phòng yên tĩnh, micro gần (khoảng 20 cm) và hướng về âm thoa.",
       "en": "Reduce noise: a quiet room, the microphone close (about 20 cm) and facing the fork."
      }
     ]
    },
    {
     "p": {
      "vi": "**Phiếu ra lớp:** (1) SEC/DIV = 0,5 ms, một chu kì dài 4 ô: tính T, f. (2) Nêu một cách giảm tiếng ồn. (3) Nghĩa của oscilloscope, tuning fork, probe.",
      "en": "**Exit ticket:** (1) SEC/DIV = 0.5 ms and one cycle covers 4 divisions: find T and f. (2) Give one way to reduce noise. (3) The meanings of oscilloscope, tuning fork, probe."
     }
    },
    {
     "p": {
      "vi": "**Về nhà:** hoàn thành báo cáo thực hành và tệp bảng tính, chia sẻ vào thư mục lớp; thử đo tần số một nốt nhạc bằng ứng dụng điện thoại; đọc trước Bài 11. Sóng điện từ.",
      "en": "**Homework:** finish the lab report and the spreadsheet and share them in the class folder; try measuring the frequency of a musical note with a phone app; read Lesson 11. Electromagnetic waves."
     }
    }
   ],
   "giang": [
    [
     "Today you measured the frequency of a sound by yourselves. Well done!",
     "Hôm nay các em đã tự đo được tần số của âm. Rất tốt!"
    ],
    [
     "Please do the exit ticket now. Then switch off the oscilloscopes and put the equipment back.",
     "Các em làm phiếu ra lớp. Sau đó tắt dao động kí và cất dụng cụ."
    ]
   ],
   "hoiGV": [
    [
     "What did your group get for the frequency?",
     "Nhóm em đo được tần số bao nhiêu?",
     "Close to the value on the fork, e.g. 441 ± 1 Hz (gần giá trị ghi trên âm thoa)."
    ],
    [
     "Exit ticket question 1: what are T and f?",
     "Câu 1 phiếu ra lớp: T và f bằng bao nhiêu?",
     "T = 4 × 0.5 = 2 ms; f = 500 Hz."
    ]
   ],
   "lenh": [
    [
     "Tidy up your table, please.",
     "Các em dọn dẹp bàn."
    ],
    [
     "Hand in your raw data table and exit ticket before you leave.",
     "Nộp bảng số liệu gốc và phiếu ra lớp trước khi về."
    ]
   ],
   "tu": [
    [
     "exit ticket",
     "/ˈeksɪt ˈtɪkɪt/",
     "phiếu ra lớp"
    ],
    [
     "tidy up",
     "/ˈtaɪdi ʌp/",
     "dọn dẹp"
    ]
   ],
   "meo": "Ghi nhớ theo mục “Em đã học” của SGK và tóm tắt bài. Phiếu ra lớp theo khbd.clil.danhGia.exit (đáp án câu 1: T = 2 ms, f = 500 Hz). Kiểm tra lại dụng cụ (âm thoa, búa, dây đo, micro) trước khi học sinh rời phòng – phẩm chất trách nhiệm bảo quản thiết bị."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 11. Sóng điện từ.",
      "en": "See you in Lesson 11. Electromagnetic waves."
     }
    }
   ],
   "giang": [
    [
     "Thank you for your hard work today. Goodbye, class!",
     "Cảm ơn các em đã làm việc chăm chỉ hôm nay. Chào cả lớp!"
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
