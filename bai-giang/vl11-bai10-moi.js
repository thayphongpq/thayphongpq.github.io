/* Bài giảng song ngữ – Bài 10. Thực hành: Đo tần số của sóng âm – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai10.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: f = 1/T, T = số ô × thời gian/ô. Âm thoa A 256 Hz: T ≈ 3,91 ms, núm 1 ms/ô → ≈ 3,9 ô. Âm thoa B 440 Hz: T ≈ 2,27 ms, núm 0,5 ms/ô → ≈ 4,5 ô. Âm thoa C 512 Hz: T ≈ 1,95 ms, núm 0,5 ms/ô → ≈ 3,9 ô. Máy phát 500 Hz: T = 2 ms, 0,5 ms/ô → 4 ô. Đo nhiều chu kì (ví dụ 4 chu kì) rồi chia để giảm sai số. AI sai: f = số ô × thời gian/ô.
   Bài cũ vl11-bai10 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai10-moi",
 "tomTat": "../#/bai/bai-10-thuc-hanh-do-tan-so-cua-song-am",
 "tieuDe": {
  "vi": "Bài 10. Thực hành: Đo tần số của sóng âm (khung Góc Lý Tin)",
  "en": "Lesson 10. Practical: measuring the frequency of a sound wave (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 11 theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Âm thoa, búa cao su, micro, dao động kí (nếu trường có); điện thoại cài ứng dụng đo tần số âm.",
     "en": "Tuning forks, a rubber mallet, a microphone, an oscilloscope (if the school has one); a phone with a frequency app."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; mạng Internet để mở video và mô phỏng của trang (có nút Xem 2D cho máy yếu).",
     "en": "Computer, TV or projector, speakers; Internet for the videos and the site's simulation (with a 2D view button for slow machines)."
    }
   ],
   "hs": [
    {
     "vi": "SGK, vở, máy tính cầm tay; mỗi nhóm một điện thoại hoặc máy tính có bảng tính nếu có thể.",
     "en": "Textbook, notebook, calculator; one phone or computer with a spreadsheet per group if possible."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Giới thiệu dao động kí qua video; dự đoán.",
     "en": "Introduce the oscilloscope through a video; predict."
    },
    "noiDung": {
     "vi": "Video âm thoa trên dao động kí; câu dự đoán.",
     "en": "Tuning forks on an oscilloscope video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video (hoặc làm thí nghiệm), nêu câu hỏi, yêu cầu nhóm dự đoán.",
      "en": "T sets the task (slides 1–6): show the video (or do the demo), ask the question and ask groups to predict.",
      "noi": [
       [
        "Watch carefully. What do you notice?",
        "Quan sát kĩ. Các em thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS quan sát, thảo luận nhóm 1 phút, ghi dự đoán vào phiếu.",
      "en": "Ss observe, discuss in groups for 1 minute and write a prediction.",
      "noi": [
       [
        "Discuss in your group for one minute.",
        "Thảo luận nhóm một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán và lí do.",
      "en": "2–3 groups give their prediction and reason.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên bảng, chưa kết luận đúng sai.",
      "en": "T writes the predictions on the board without judging.",
      "noi": [
       [
        "We will check your predictions with data.",
        "Ta sẽ kiểm tra dự đoán bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Khám phá: thí nghiệm thật và đo trên mô phỏng của trang",
     "en": "Explore: a real experiment and measuring on the site's simulation"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Chọn núm thời gian phù hợp, đếm số ô của một hoặc vài chu kì.",
     "en": "Choose a suitable time base and count the divisions for one or several periods."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-dao-dong-ki; bảng số liệu.",
     "en": "Simulation vl11-dao-dong-ki; data table."
    },
    "sanPham": {
     "vi": "Bảng nguồn, thời gian/ô, số ô, T, f.",
     "en": "A table of source, time/div, divisions, T, f."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn cách đặt thông số trên mô phỏng, đọc dụng cụ, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to set the simulation, read the instruments and record.",
      "noi": [
       [
        "Change one quantity at a time.",
        "Mỗi lần chỉ đổi một đại lượng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo trên máy hoặc theo màn chiếu, ghi bảng số liệu.",
      "en": "Groups measure on a device or from the screen and fill in the table.",
      "noi": [
       [
        "Record your readings, please.",
        "Các em ghi số đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm khác so sánh.",
      "en": "One group reads its table; the others compare.",
      "noi": [
       [
        "Our reading is…",
        "Số đo của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy luật thấy được từ bảng số liệu.",
      "en": "T points out the pattern in the data.",
      "noi": [
       [
        "What pattern do you see?",
        "Các em thấy quy luật gì?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Xử lí số liệu bằng công cụ số",
     "en": "Analyse the data with digital tools"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Tính T, f, so sánh ba âm thoa; tính sai số.",
     "en": "Work out T and f, compare the three forks; find the error."
    },
    "noiDung": {
     "vi": "Bảng tính.",
     "en": "Spreadsheet."
    },
    "sanPham": {
     "vi": "Kết quả f ± Δf.",
     "en": "Result f ± Δf."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu nhập số liệu vào bảng tính, tính đại lượng dẫn xuất, vẽ đồ thị; nêu câu hỏi sai số.",
      "en": "T sets the task (slides 9–9): ask Ss to enter data in a spreadsheet, calculate, plot and answer the uncertainty question.",
      "noi": [
       [
        "Enter your data in the spreadsheet.",
        "Nhập số liệu vào bảng tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy (hoặc giấy kẻ ô, máy tính cầm tay).",
      "en": "Groups work on a device (or graph paper and a calculator).",
      "noi": [
       [
        "Add a trendline.",
        "Thêm đường xu hướng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày đồ thị, kết quả và đánh giá sai số.",
      "en": "Groups present the graph, the result and the uncertainty.",
      "noi": [
       [
        "Within the uncertainty, the result is the same.",
        "Trong phạm vi sai số, kết quả như nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kết luận đúng trong phạm vi sai số.",
      "en": "T concludes: the result holds within the uncertainty.",
      "noi": [
       [
        "Real data always scatter a little.",
        "Số liệu thật luôn dao động một chút."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: đo tần số của sóng âm",
     "en": "Explain: measuring the frequency of a sound wave"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cách đo tần số bằng dao động kí song ngữ.",
     "en": "Explain how to measure frequency with an oscilloscope in both languages."
    },
    "noiDung": {
     "vi": "T = số ô × thời gian/ô; f = 1/T; biên độ liên quan độ to.",
     "en": "T = divisions × time/div; f = 1/T; amplitude relates to loudness."
    },
    "sanPham": {
     "vi": "Vở ghi, báo cáo thực hành.",
     "en": "Notes and practical report."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–11): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói lại bằng tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say it in English with your partner.",
        "Nói bằng tiếng Anh với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu bằng tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Who can solve this on the board?",
        "Ai lên bảng giải bài này?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức, nhắc lại dự đoán ở bước 1.",
      "en": "T sums up and returns to the step 1 predictions.",
      "noi": [
       [
        "Always check the units.",
        "Luôn kiểm tra đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "AI và phản biện",
     "en": "Evaluate with AI"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời giải AI nhầm T với f.",
     "en": "Question an AI solution that confuses T with f."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI answer and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Câu trả lời này đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, kiểm chứng bằng mô phỏng hoặc thí nghiệm, viết câu lệnh mới.",
      "en": "Groups find the mistake, check it on the simulation or by experiment and write a new prompt.",
      "noi": [
       [
        "How can we check it?",
        "Ta kiểm chứng bằng cách nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và đọc câu lệnh của mình.",
      "en": "Groups name the mistake and read their prompt.",
      "noi": [
       [
        "The AI made a mistake here.",
        "AI sai ở chỗ này."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI có thể sai, luôn kiểm chứng bằng kiến thức và số liệu.",
      "en": "T concludes: AI can be wrong, so always check it with physics and data.",
      "noi": [
       [
        "We check AI with data.",
        "Ta kiểm tra AI bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Vận dụng, luyện tập, củng cố",
     "en": "Apply, practise and review"
    },
    "slide": [
     13,
     17
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào lên dây đàn; củng cố từ vựng.",
     "en": "Practise and apply to tuning instruments; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ âm nhạc, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, music example, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice questions, the application, the card game and the exit ticket.",
      "noi": [
       [
        "Try these questions on your own first.",
        "Tự làm các câu này trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân rồi thảo luận cặp; chơi ghép thẻ theo đội.",
      "en": "Ss work alone, then discuss in pairs; play the matching game in teams.",
      "noi": [
       [
        "Discuss your answer with your partner.",
        "Trao đổi đáp án với bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, đội báo điểm, nộp phiếu ra lớp.",
      "en": "Ss answer, teams report scores and hand in exit tickets.",
      "noi": [
       [
        "Which team has the most points?",
        "Đội nào nhiều điểm nhất?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, giao đề tự luyện trên Góc Lý Tin.",
      "en": "T gives feedback and sets the practice test on Góc Lý Tin.",
      "noi": [
       [
        "Hand in your exit ticket, please.",
        "Nộp phiếu ra lớp nhé."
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
      "vi": "Vật lí 11 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 11 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Âm thoa hiện lên dao động kí → đếm số ô của một chu kì trên màn hình mô phỏng → tự tính T và f = 1/T → kiểm chứng, phản biện cùng AI",
      "en": "Tuning forks on an oscilloscope → count the divisions of one period on the simulated screen → work out T and f = 1/T yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết (90 phút)",
      "en": "Time: 2 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. A guitar tuner app shows 440 hertz. How does it know?",
     "Chào cả lớp. Ứng dụng lên dây đàn hiện 440 Hz. Làm sao nó biết?"
    ]
   ],
   "lenh": [
    [
     "Sit in your groups of four, please.",
     "Các em ngồi theo nhóm bốn người."
    ]
   ],
   "tu": [
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí (điện tử)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-dao-dong-ki (âm thoa A, B, C có tần số 256, 440, 512 Hz, chưa ghi trên âm thoa; hoặc loa + máy phát 100–2000 Hz; núm thời gian/ô 0,1–5 ms, núm điện áp/ô 0,05–1 V). Bài cũ (vl11-bai10) vẫn giữ để so sánh."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Hôm nay em sẽ…",
    "en": "Today you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Nhận biết** dao động kí, các núm điều chỉnh và cách hiển thị dạng sóng âm.",
       "en": "**Recognise** the oscilloscope, its controls and how it shows a sound waveform."
      },
      {
       "vi": "**Đọc chu kì trên màn hình dao động kí mô phỏng**, tính tần số và sai số bằng bảng tính.",
       "en": "**Read the period on the simulated oscilloscope screen** and work out frequency and error in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** cách đo tần số f = 1/T bằng dao động kí.",
       "en": "**Explain how to measure frequency f = 1/T with an oscilloscope in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, kiểm chứng trên mô phỏng.",
       "en": "**Judge an AI solution**: find the mistake and check it on the simulation."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "Em làm gì",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Khởi động",
         "en": "1. Engage"
        },
        {
         "vi": "Xem âm thoa trên dao động kí; dự đoán",
         "en": "Watch tuning forks on an oscilloscope; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc số ô trên mô phỏng",
         "en": "Read divisions on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: T, f, sai số",
         "en": "Spreadsheet: T, f and error"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Đo tần số âm song ngữ",
         "en": "Measuring sound frequency in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời giải sai của AI",
         "en": "Correct an AI solution"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, lên dây đàn",
         "en": "Practice test with solutions on the site, tuning instruments"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "There are six steps today. Look at the table.",
     "Hôm nay có sáu bước. Các em xem bảng."
    ]
   ],
   "meo": "Cho học sinh chụp bảng 6 bước để tự theo dõi tiến độ nhóm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số · AI · Song ngữ",
    "en": "Digital skills · AI · Bilingual"
   },
   "tieu": {
    "vi": "Năng lực em rèn trong bài",
    "en": "Skills you practise today"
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
      "vi": "Song ngữ: đọc từ khoá, nói mẫu câu, viết kết luận bằng tiếng Anh.",
      "en": "Bilingual: read the key words, say the model sentences, write the conclusion in English."
     }
    }
   ],
   "giang": [
    [
     "You will use digital tools and check AI, not just copy it.",
     "Các em sẽ dùng công cụ số và kiểm tra AI, không chép lại AI."
    ]
   ],
   "meo": "Mã năng lực số, AI giữ theo Phụ lục III của tổ, như bài cũ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ khoá của bài",
    "en": "Key words"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word"
       },
       {
        "vi": "Phiên âm",
        "en": "Pronunciation"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "oscilloscope",
         "en": "oscilloscope"
        },
        {
         "vi": "/əˈsɪləskəʊp/",
         "en": "/əˈsɪləskəʊp/"
        },
        {
         "vi": "dao động kí (điện tử)",
         "en": "dao động kí (điện tử)"
        }
       ],
       [
        {
         "vi": "waveform",
         "en": "waveform"
        },
        {
         "vi": "/ˈweɪvfɔːm/",
         "en": "/ˈweɪvfɔːm/"
        },
        {
         "vi": "dạng sóng, dạng tín hiệu",
         "en": "dạng sóng, dạng tín hiệu"
        }
       ],
       [
        {
         "vi": "tuning fork",
         "en": "tuning fork"
        },
        {
         "vi": "/ˈtjuːnɪŋ fɔːk/",
         "en": "/ˈtjuːnɪŋ fɔːk/"
        },
        {
         "vi": "âm thoa",
         "en": "âm thoa"
        }
       ],
       [
        {
         "vi": "rubber mallet",
         "en": "rubber mallet"
        },
        {
         "vi": "/ˈrʌbə ˈmælɪt/",
         "en": "/ˈrʌbə ˈmælɪt/"
        },
        {
         "vi": "búa cao su",
         "en": "búa cao su"
        }
       ],
       [
        {
         "vi": "microphone",
         "en": "microphone"
        },
        {
         "vi": "/ˈmaɪkrəfəʊn/",
         "en": "/ˈmaɪkrəfəʊn/"
        },
        {
         "vi": "micro",
         "en": "micro"
        }
       ],
       [
        {
         "vi": "signal amplifier",
         "en": "signal amplifier"
        },
        {
         "vi": "/ˈsɪɡnəl ˈæmplɪfaɪə(r)/",
         "en": "/ˈsɪɡnəl ˈæmplɪfaɪə(r)/"
        },
        {
         "vi": "bộ khuếch đại tín hiệu",
         "en": "bộ khuếch đại tín hiệu"
        }
       ],
       [
        {
         "vi": "probe",
         "en": "probe"
        },
        {
         "vi": "/prəʊb/",
         "en": "/prəʊb/"
        },
        {
         "vi": "que đo, dây đo",
         "en": "que đo, dây đo"
        }
       ],
       [
        {
         "vi": "division",
         "en": "division"
        },
        {
         "vi": "/dɪˈvɪʒn/",
         "en": "/dɪˈvɪʒn/"
        },
        {
         "vi": "ô chia (trên màn hình)",
         "en": "ô chia (trên màn hình)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and repeat the key words.",
     "Nghe và nhắc lại các từ khoá."
    ]
   ],
   "tu": [
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí (điện tử)"
    ],
    [
     "waveform",
     "/ˈweɪvfɔːm/",
     "dạng sóng, dạng tín hiệu"
    ],
    [
     "tuning fork",
     "/ˈtjuːnɪŋ fɔːk/",
     "âm thoa"
    ],
    [
     "rubber mallet",
     "/ˈrʌbə ˈmælɪt/",
     "búa cao su"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: âm thoa trên dao động kí",
    "en": "Real experiment: tuning forks on an oscilloscope"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Âm thoa trên dao động kí (ĐH Wisconsin–Madison)",
       "en": "Tuning forks on an oscilloscope (UW-Madison)"
      },
      "yt": "rJBMtUGxqDg",
      "nguon": "YouTube – kênh UW-Madison Physics Lecture Demonstrations, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Gõ âm thoa trước micro nối với dao động kí; màn hình hiện một đường hình sin.",
        "en": "A tuning fork is struck in front of a microphone connected to an oscilloscope; a sine wave appears."
       },
       {
        "vi": "So đường của âm thoa trầm và âm thoa cao.",
        "en": "Compare the traces of a low and a high fork."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Âm thoa phát âm cao hơn có đường trên màn hình",
       "en": "A higher-pitched fork gives a trace"
      },
      "chon": [
       {
        "vi": "với các đỉnh sát nhau hơn (chu kì ngắn hơn).",
        "en": "with peaks closer together (a shorter period)."
       },
       {
        "vi": "cao hơn.",
        "en": "that is taller."
       },
       {
        "vi": "phẳng hơn.",
        "en": "that is flatter."
       },
       {
        "vi": "giống hệt.",
        "en": "that is identical."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Độ cao của âm do tần số quyết định; độ to liên quan biên độ.",
       "en": "Pitch depends on frequency; loudness on amplitude."
      }
     }
    }
   ],
   "giang": [
    [
     "Higher pitch means higher frequency.",
     "Âm cao hơn nghĩa là tần số lớn hơn."
    ]
   ],
   "meo": "Nếu trường không có dao động kí, dùng ứng dụng đo tần số trên điện thoại để đối chiếu."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Dự đoán của nhóm em",
    "en": "Your group's prediction"
   },
   "khoi": [
    {
     "p": {
      "vi": "Gõ âm thoa mạnh hơn thì trên màn hình",
      "en": "Striking a fork harder, the screen shows"
     }
    },
    {
     "ds": [
      {
       "vi": "A. đường cao hơn, chu kì không đổi.",
       "en": "A. a taller wave with the same period."
      },
      {
       "vi": "B. chu kì ngắn hơn.",
       "en": "B. a shorter period."
      },
      {
       "vi": "C. chu kì dài hơn.",
       "en": "C. a longer period."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "meo": "Đáp án A."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đọc dao động kí trên mô phỏng",
    "en": "Read the oscilloscope on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Dao động kí – đo tần số sóng âm (mô phỏng của Góc Lý Tin)",
       "en": "Oscilloscope – measuring sound frequency (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-dao-dong-ki.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
   ],
   "giang": [
    [
     "Count the divisions for one full wave.",
     "Đếm số ô của một sóng trọn vẹn."
    ]
   ],
   "lenh": [
    [
     "Choose a time base that shows two to four waves.",
     "Chọn núm thời gian để thấy từ hai đến bốn sóng."
    ]
   ]
  },
  {
   "phut": 5,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Bảng số liệu của nhóm",
    "en": "Your group's data table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nguồn",
        "en": "Source"
       },
       {
        "vi": "Thời gian/ô (ms)",
        "en": "Time/div (ms)"
       },
       {
        "vi": "Số ô / chu kì",
        "en": "Divisions per period"
       },
       {
        "vi": "T (ms)",
        "en": "T (ms)"
       },
       {
        "vi": "f (Hz)",
        "en": "f (Hz)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Âm thoa A",
         "en": "Fork A"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "3,9",
         "en": "3.9"
        },
        {
         "vi": "3,9",
         "en": "3.9"
        },
        {
         "vi": "256",
         "en": "256"
        }
       ],
       [
        {
         "vi": "Âm thoa B",
         "en": "Fork B"
        },
        {
         "vi": "0,5",
         "en": "0.5"
        },
        {
         "vi": "4,5",
         "en": "4.5"
        },
        {
         "vi": "2,27",
         "en": "2.27"
        },
        {
         "vi": "440",
         "en": "440"
        }
       ],
       [
        {
         "vi": "Âm thoa C",
         "en": "Fork C"
        },
        {
         "vi": "0,5",
         "en": "0.5"
        },
        {
         "vi": "3,9",
         "en": "3.9"
        },
        {
         "vi": "1,95",
         "en": "1.95"
        },
        {
         "vi": "512",
         "en": "512"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Fork C has the highest frequency.",
     "Âm thoa C có tần số cao nhất."
    ]
   ],
   "meo": "Tần số tính từ số ô đọc được sẽ lệch vài hertz do đọc ô. Kiểm tra dự đoán: A đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính tần số và sai số bằng bảng tính",
    "en": "Work out frequency and error in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột T = số ô × thời gian/ô (đổi ra giây); cột f = 1/T.",
       "en": "Column T = divisions × time/div (in seconds); column f = 1/T."
      },
      {
       "vi": "Mỗi âm thoa đo 3 lần, tính f̄ và Δf.",
       "en": "Measure each fork 3 times; find the mean and Δf."
      },
      {
       "vi": "Đo 4 chu kì thay vì 1 chu kì: sai số thay đổi thế nào?",
       "en": "Measure 4 periods instead of 1: how does the error change?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: f_A ≈ 256 Hz, f_B ≈ 440 Hz, f_C ≈ 512 Hz; đo nhiều chu kì giảm sai số đọc ô.",
      "en": "Sample result: f_A ≈ 256 Hz, f_B ≈ 440 Hz, f_C ≈ 512 Hz; measuring several periods reduces the reading error."
     }
    }
   ],
   "giang": [
    [
     "Measuring several periods reduces the error.",
     "Đo nhiều chu kì làm giảm sai số."
    ]
   ],
   "meo": "Năng lực số: đổi đơn vị ms sang s trong công thức."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Đo tần số bằng dao động kí",
    "en": "Measuring frequency with an oscilloscope"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Micro biến dao động âm thành tín hiệu điện; dao động kí vẽ tín hiệu theo thời gian trên màn hình chia ô.",
       "en": "The microphone turns sound into an electrical signal; the oscilloscope draws it against time on a grid."
      },
      {
       "vi": "Chu kì T = (số ô của một chu kì) × (thời gian/ô). Tần số f = 1/T.",
       "en": "Period T = (divisions for one period) × (time per division). Frequency f = 1/T."
      },
      {
       "vi": "Biên độ trên màn hình liên quan độ to của âm; tần số quyết định độ cao của âm.",
       "en": "The amplitude on screen relates to loudness; the frequency sets the pitch."
      }
     ]
    }
   ],
   "giang": [
    [
     "The time base sets how many milliseconds each square is.",
     "Núm thời gian cho biết mỗi ô bao nhiêu mili giây."
    ]
   ],
   "lenh": [
    [
     "Explain how to read the period.",
     "Giải thích cách đọc chu kì."
    ]
   ],
   "tu": [
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ví dụ mẫu",
    "en": "Worked example"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trên dao động kí, 3 chu kì chiếm 6 ô, núm thời gian 2 ms/ô. Tính tần số.",
      "en": "On an oscilloscope, 3 periods take 6 divisions at 2 ms/div. Find the frequency."
     }
    },
    {
     "ds": [
      {
       "vi": "3T = 6·2 = 12 ms → T = 4 ms = 0,004 s.",
       "en": "3T = 6 × 2 = 12 ms → T = 4 ms = 0.004 s."
      },
      {
       "vi": "f = 1/T = 250 Hz.",
       "en": "f = 1/T = 250 Hz."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Divide by the number of periods.",
     "Chia cho số chu kì."
    ]
   ]
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Lời giải này của AI đúng hay sai?",
    "en": "Is this AI solution right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đề: một chu kì chiếm 4 ô, núm 0,5 ms/ô. Tìm tần số. Chatbot: “f = 4·0,5 = 2 ms, tức tần số 2 Hz.”",
      "en": "Problem: one period takes 4 divisions at 0.5 ms/div. Find the frequency. A chatbot: “f = 4 × 0.5 = 2 ms, so the frequency is 2 Hz.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi của AI là gì?",
       "en": "What is the AI's mistake?"
      },
      "chon": [
       {
        "vi": "4 × 0,5 ms là chu kì T = 2 ms; tần số f = 1/T = 500 Hz.",
        "en": "4 × 0.5 ms is the period T = 2 ms; the frequency is f = 1/T = 500 Hz."
       },
       {
        "vi": "Sai số ô.",
        "en": "Wrong number of divisions."
       },
       {
        "vi": "Phải cộng 4 và 0,5.",
        "en": "It should add 4 and 0.5."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: máy phát 500 Hz, núm 0,5 ms/ô cho đúng 4 ô một chu kì.",
       "en": "Simulation: the generator at 500 Hz and 0.5 ms/div gives exactly 4 divisions per period."
      }
     }
    }
   ],
   "giang": [
    [
     "Milliseconds are a time, not a frequency.",
     "Mili giây là thời gian, không phải tần số."
    ]
   ]
  },
  {
   "phut": 6,
   "hd": {
    "vi": "6. Luyện tập · Practise",
    "en": "6. Practise"
   },
   "tieu": {
    "vi": "Luyện tập nhanh",
    "en": "Quick practice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Âm có tần số 1000 Hz, núm thời gian 0,2 ms/ô. Một chu kì chiếm",
       "en": "A 1000 Hz sound at 0.2 ms/div. One period takes"
      },
      "chon": [
       {
        "vi": "5 ô.",
        "en": "5 divisions."
       },
       {
        "vi": "2 ô.",
        "en": "2 divisions."
       },
       {
        "vi": "10 ô.",
        "en": "10 divisions."
       },
       {
        "vi": "0,5 ô.",
        "en": "0.5 divisions."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = 1 ms; 1/0,2 = 5 ô.",
       "en": "T = 1 ms; 1/0.2 = 5 divisions."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 10 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 10 practice test with solutions on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try this on your own first.",
     "Tự làm câu này trước."
    ]
   ]
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Tần số âm quanh ta",
    "en": "Sound frequency around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nốt La chuẩn của nhạc cụ có tần số 440 Hz; ứng dụng lên dây đàn đo tần số rồi so với nốt chuẩn.",
       "en": "The standard note A is 440 Hz; tuner apps measure frequency and compare it with the standard."
      },
      {
       "vi": "Tai người nghe được khoảng 20 Hz đến 20 000 Hz; tần số cao hơn là siêu âm.",
       "en": "Human hearing is roughly 20 Hz to 20,000 Hz; higher frequencies are ultrasound."
      },
      {
       "vi": "Bác sĩ dùng thiết bị tương tự dao động kí để xem điện tâm đồ.",
       "en": "Doctors use oscilloscope-like screens to read heart traces (ECGs)."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: thử dùng ứng dụng đo tần số trên điện thoại đo giọng hát của em.",
      "en": "Discuss: try a phone frequency app on your own singing voice."
     }
    }
   ],
   "giang": [
    [
     "A tuner app is a pocket oscilloscope.",
     "Ứng dụng lên dây là dao động kí bỏ túi."
    ]
   ]
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Trò chơi · Game",
    "en": "Game"
   },
   "tieu": {
    "vi": "Ghép thẻ Anh – Việt",
    "en": "Match the cards"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "oscilloscope",
        "dao động kí (điện tử)"
       ],
       [
        "waveform",
        "dạng sóng, dạng tín hiệu"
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
        "microphone",
        "micro"
       ],
       [
        "signal amplifier",
        "bộ khuếch đại tín hiệu"
       ],
       [
        "probe",
        "que đo, dây đo"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match each English word with its Vietnamese meaning.",
     "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."
    ]
   ],
   "meo": "Đội trả lời bằng tiếng Anh được 2 điểm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Phiếu ra lớp · Exit ticket",
    "en": "Exit ticket"
   },
   "tieu": {
    "vi": "Trước khi ra về",
    "en": "Before you leave"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết công thức tính chu kì từ màn hình dao động kí, đọc bằng tiếng Anh.",
       "en": "Write how to find the period from an oscilloscope screen and read it in English."
      },
      {
       "vi": "Độ cao của âm phụ thuộc đại lượng nào?",
       "en": "What does pitch depend on?"
      },
      {
       "vi": "2 chu kì chiếm 8 ô, núm 0,25 ms/ô. Tính f.",
       "en": "2 periods take 8 divisions at 0.25 ms/div. Find f."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: T = 1 ms, f = 1000 Hz.",
      "en": "Answer to question 3: T = 1 ms, f = 1000 Hz."
     }
    }
   ],
   "giang": [
    [
     "Answer the questions on your exit ticket.",
     "Trả lời các câu trên phiếu ra lớp."
    ]
   ],
   "meo": "Thu phiếu, đọc nhanh để biết lớp còn vướng chỗ nào."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bài sau: sóng điện từ. Về nhà hoàn thành báo cáo thực hành và đề tự luyện Bài 10 trên Góc Lý Tin.",
      "en": "Next lesson: electromagnetic waves. At home, finish the practical report and the Lesson 10 practice test on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Thank you, class. See you next time.",
     "Cảm ơn cả lớp. Hẹn gặp lại."
    ]
   ]
  }
 ]
};
