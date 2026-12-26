/* Bài giảng song ngữ – Vật lí 12 – Chương IV. Vật lí hạt nhân – Bài 24. Công nghiệp hạt nhân
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 32, 33; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 1.2.NC1b, 2.4.NC1a, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLa, NLc.
   - PowerPoint bộ KGV: "Bài 24 Công nghiệp hạt nhân - Vật lí 12 -.pptx" (fileId 1ZD00teINkgLiIoeWWcaG9X46nb6PTWj7): 6 câu khởi động,
     tình huống “nhiều nước định đóng cửa nhà máy điện hạt nhân”, “Trạm dừng thú vị” 3 trạm × 7 phút (Trạm 1: nhà máy điện hạt nhân;
     Trạm 2: y học hạt nhân; Trạm 3: công nghệ sinh học và bảo quản thực phẩm) kèm đáp án, sơ đồ tổng kết, trò chơi Domino, nhiệm vụ về nhà.
   - PowerPoint bộ PPTVL 12: "Bài 24 Công nghiệp hạt nhân - Vật lí 12 - (1).pptx" (fileId 11Aqbri9jQ5Zyy-w7iKkJpJriC3F0gAGf) – gần như
     TRÙNG bộ KGV (thêm “Tiết 64-65”, đánh số mục I, II). Tệp thứ hai trong thư mục PPTVL 12, "Bai 24 Cong nghiep hat nhan.pptx"
     (fileId 1Vfnnx8_9aNs3J35D8bxDKL8tIUvMygCK), chỉ đọc được các dòng quảng cáo tải tài liệu, không có nội dung bài → không dùng được.
   - Trang bài học bai/vl12-b24-cong-nghiep-hat-nhan.json (tên tiếng Anh, thuật ngữ). Bài này chưa có hình trên trang → vẽ mới sơ đồ nhà máy
     điện hạt nhân trong vl12-bai24/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - Trạm 3 (KGV) ghi “nếu chiếu xạ không kiểm soát chặt chẽ, thực phẩm có thể bị nhiễm phóng xạ”: chiếu xạ bằng tia γ (⁶⁰Co), chùm electron,
     tia X ở liều cho phép KHÔNG làm thực phẩm trở thành chất phóng xạ → đã viết lại; rủi ro thật là sai liều (giảm dinh dưỡng, đổi mùi vị).
   - Sơ đồ tổng kết KGV ghi “tiệt trùng, tạo thực phẩm đột biến gene” trong mục bảo quản thực phẩm và gộp “thực phẩm biến đổi gen” với chiếu xạ:
     tạo giống đột biến bằng chiếu xạ là công nghệ sinh học, khác với thực phẩm biến đổi gen (kĩ thuật di truyền) và khác với bảo quản → tách riêng.
   - Đáp án Trạm 2 câu 1 (“năng lượng truyền qua tế bào, xương tuỳ theo mật độ…”) mô tả chụp X-quang/CT hơn là y học hạt nhân → viết lại theo SGK:
     dược chất phóng xạ phát tia γ ra ngoài cơ thể, đầu dò + máy tính dựng ảnh. Câu “chụp X-quang” trong vai trò y học hạt nhân → bỏ (tia X không
     phải từ hạt nhân).
   - Luật chơi Domino ghi “kiến thức Hoá học” (lỗi) → chuyển nội dung 8 cặp Domino thành trò Hộp quà và câu đúng/sai.
   - Số liệu tự tính (ước tính, ghi rõ trên slide): 1 kg ²³⁵U phân hạch hết (200 MeV/phân hạch) toả ≈ 8,2·10¹³ J ≈ năng lượng đốt 2 800 tấn than
     (lấy 2,9·10⁷ J/kg). Nhà máy 1 000 MW điện, hiệu suất 33%: ≈ 3,2 kg ²³⁵U/ngày so với ≈ 9 000 tấn than/ngày. ¹³⁷Cs (T ≈ 30 năm) sau 300 năm còn 1/1024.
   - Sự cố Chernobyl (1986), Fukushima (2011) có trong trang bài học và là sự kiện chắc chắn; không đưa số liệu thương vong. Không đưa thông tin
     về kế hoạch điện hạt nhân của Việt Nam (thầy có thể cập nhật tin mới nếu muốn).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (8,2), tiếng Anh dùng dấu chấm (8.2).
   Rà soát 13/12/2026: đối chiếu SGK Bài 24 tr.114–118 (qua lời giải loigiaihay.com, vietjack.com): bộ KGV khớp SGK (3 trạm = mục I, II, III);
   ghi số trang/câu hỏi SGK vào meo; đổi tên mục III theo SGK (“Ứng dụng của phóng xạ hạt nhân trong công nghệ sinh học và trong bảo quản thực phẩm”),
   slide thách thức đổi tiêu đề thành “Thách thức” (SGK đặt ý chất thải ở mục I); thêm ví dụ thuốc ²²³Ra, ¹⁷⁷Lu (SGK), quả trái mùa/không hạt;
   sửa phương án nhiễu “chở nhiên liệu bằng tàu” (lời giải SGK coi vận chuyển là lí do phụ) → “dòng sông làm quay tua bin”; thêm đáp án hoiGV hộp quà,
   câu hỏi “mục đích hoà bình” (mục Em có thể tr.118), lenh cho 10 slide. Hình: vẽ lại nha-may.svg (đầu mũi tên quá to che chữ, thêm thanh nhiên liệu,
   nước làm chậm); thêm chup-anh-gamma.svg (slide 12), cs137-con-lai.svg (slide 15). Thêm slide 9 thí nghiệm (them): video Harvard “Mousetrap Fission”
   (vjqIJW_Qr3c) và lò TRIGA thật (hDN9n9S7_OU) – không có mô phỏng phân hạch HTML5 trên PhET/oPhysics/GeoGebra/Walter Fendt. Thêm khbd 8 hoạt động.
   Đã tính lại mọi phép tính (8,21·10¹³ J; ≈ 2 830 t than; 3,19 kg ²³⁵U/ngày; 9 000 t than/ngày; 2⁻¹⁰). Thầy xem lại: video TRIGA có chiếu được ở lớp;
   tiết 1 khá dày (trạm + thí nghiệm), slide 13 có thể sang đầu tiết 2.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (8'), HĐ2.1. (32'), HĐ2.2. (18'), HĐ2.3. (23'), HĐ3. (39'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai24",
 "tomTat": "../#/bai/bai-24-cong-nghiep-hat-nhan",
 "tieuDe": {
  "vi": "Bài 24. Công nghiệp hạt nhân",
  "en": "Lesson 24. The nuclear industry"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 32, 33 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet để chiếu 2 video ở slide 9.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the two videos on slide 9."
    },
    {
     "vi": "3 bộ phiếu học tập “Trạm dừng thú vị” (Trạm 1: nhà máy điện hạt nhân; Trạm 2: y học hạt nhân; Trạm 3: công nghệ sinh học và bảo quản thực phẩm) theo SGK tr.114–118.",
     "en": "Three “learning station” worksheets (Station 1: nuclear power plants; Station 2: nuclear medicine; Station 3: biotechnology and food preservation), textbook pp. 114–118."
    },
    {
     "vi": "Giấy nhớ, bảng phụ chia hai cột Ưu điểm/Nhược điểm; thẻ A, B, C, D; 2–3 đoạn trích in sẵn (bài báo, tài liệu khoa học, bài mạng xã hội) cho lớp không có mạng.",
     "en": "Sticky notes, a board with Advantages/Disadvantages columns; A–B–C–D cards; 2–3 printed extracts (news, science text, social media post) for classes without Internet."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay; ôn Bài 22 (phân hạch, phản ứng dây chuyền) và Bài 23 (phóng xạ, an toàn phóng xạ).",
     "en": "Physics 12 textbook, notebook, calculator; review Lesson 22 (fission, chain reactions) and Lesson 23 (radioactivity, radiation safety)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có Google Docs/Padlet (nếu nhà trường cho phép) để cùng viết báo cáo, làm infographic.",
     "en": "One phone or computer with Google Docs/Padlet per group (if the school allows) to write the report and make the infographic."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ, phiếu trạm và tranh biện có mẫu câu tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương Project 6 “Nuclear Power for Vietnam – A Structured Debate” (tranh biện nhanh ở slide 20 là bản rút gọn). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk and English sentence frames for the station worksheets and the debate. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter Project 6 “Nuclear Power for Vietnam – A Structured Debate” (the quick debate on slide 20 is a short version). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.24, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "nuclear power plant",
     "am": "/ˈnjuːkliə ˈpaʊə plɑːnt/",
     "nghia": "nhà máy điện hạt nhân",
     "cau": "A nuclear power plant generates electrical energy through controlled nuclear reactions."
    },
    {
     "tu": "nuclear reactor",
     "am": "/ˈnjuːkliə riˈæktə(r)/",
     "nghia": "lò phản ứng hạt nhân",
     "cau": "The main component of a nuclear power plant is the nuclear reactor."
    },
    {
     "tu": "chain reaction",
     "am": "/tʃeɪn riˈækʃn/",
     "nghia": "phản ứng dây chuyền",
     "cau": "Fermi and his colleagues achieved the first controlled nuclear chain reaction."
    },
    {
     "tu": "nuclear fission",
     "am": "/ˈnjuːkliə ˈfɪʃn/",
     "nghia": "phân hạch hạt nhân",
     "cau": "Most nuclear reactors use U-235 or Pu-239 as fuel for nuclear fission."
    },
    {
     "tu": "radioactive waste",
     "am": "/ˌreɪdiəʊˈæktɪv weɪst/",
     "nghia": "chất thải phóng xạ",
     "cau": "Processing radioactive waste requires complex technology and high costs due to its hazardous nature."
    },
    {
     "tu": "radioactive tracer",
     "am": "/ˌreɪdiəʊˈæktɪv ˈtreɪsə(r)/",
     "nghia": "chất đánh dấu phóng xạ",
     "cau": "A radioactive tracer is injected into a vein to monitor the function of internal organs."
    },
    {
     "tu": "Positron Emission Tomography (PET)",
     "am": "/ˈpɒzɪtrɒn iˈmɪʃn təˈmɒɡrəfi/",
     "nghia": "chụp cắt lớp phát xạ positron (PET)",
     "cau": "Positron Emission Tomography (PET scanning) uses tracers that decay by β⁺ emission to provide 3D images of metabolic activity in the body."
    },
    {
     "tu": "radiotherapy",
     "am": "/ˌreɪdiəʊˈθerəpi/",
     "nghia": "xạ trị",
     "cau": "Radiotherapy uses high-energy radiation to shrink tumours and kill cancer cells."
    },
    {
     "tu": "sterilization",
     "am": "/ˌsterəlaɪˈzeɪʃn/",
     "nghia": "sự tiệt trùng",
     "cau": "Radiation is widely used for the sterilization of medical equipment and in the food industry."
    },
    {
     "tu": "irradiation",
     "am": "/ɪˌreɪdiˈeɪʃn/",
     "nghia": "sự chiếu xạ",
     "cau": "Food irradiation can help extend the shelf life of agricultural products and prevent sprouting."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả một quá trình (chuyển hoá năng lượng)",
       "en": "Describing a process (energy transfers)"
      },
      "mau": [
       "In the reactor, nuclear energy is converted into heat.",
       "The steam turns the turbine, which drives the generator."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích công dụng, lí do lựa chọn",
       "en": "Explaining a use or a choice"
      },
      "mau": [
       "Radioactive tracers are used to … because …",
       "Gamma rays are chosen because they can pass through the body."
      ]
     },
     {
      "chucNang": {
       "vi": "Đánh giá ưu, nhược điểm",
       "en": "Evaluating advantages and disadvantages"
      },
      "mau": [
       "One advantage of nuclear power is that …; however, …",
       "On the one hand, …; on the other hand, …"
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán với chu kì bán rã, nêu kết quả có đơn vị",
       "en": "Calculating with half-life and giving a result with a unit"
      },
      "mau": [
       "The decay constant is … per second.",
       "The half-life of the tracer is about … minutes."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi trình bày phiếu trạm, giải thích vì sao dùng tia γ, viết hai câu đánh giá một ứng dụng AI, tranh biện nhanh và trả lời phiếu ra lớp.",
     "en": "Ss produce English when they present the station worksheets, explain why γ rays are used, write two sentences judging an AI use, take part in the quick debate and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Nhà máy điện hạt nhân (lò phản ứng, thanh điều khiển, chất làm chậm, phản ứng dây chuyền có điều khiển k = 1, chuyển hoá năng lượng); y học hạt nhân (chất đánh dấu, PET, xạ trị); chiếu xạ, tiệt trùng, tạo giống; chất thải phóng xạ và an toàn; λ = ln 2/T.",
     "en": "Nuclear power plants (reactor, control rods, moderator, controlled chain reaction with k = 1, energy transfers); nuclear medicine (tracers, PET, radiotherapy); irradiation, sterilization, crop breeding; radioactive waste and safety; λ = ln 2/T."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả quá trình, giải thích công dụng, nêu ưu – nhược điểm và tranh biện có dữ kiện.",
     "en": "Use the key words and the sentence frames in b) to describe a process, explain uses, give pros and cons and debate with facts."
    },
    "cognition": {
     "vi": "Phân tích sơ đồ nhà máy, so sánh khả năng đâm xuyên của α và γ, tính hằng số phóng xạ, đánh giá nguồn tin và lập luận khách quan về lợi ích – rủi ro.",
     "en": "Analyse the plant diagram, compare the penetrating power of α and γ, calculate the decay constant, judge sources and argue fairly about benefits and risks."
    },
    "culture": {
     "vi": "Trái cây Việt Nam (như vải, thanh long) được chiếu xạ trước khi xuất khẩu; bài học an toàn từ Chernobyl (1986), Fukushima (2011); trách nhiệm dùng năng lượng hạt nhân vào mục đích hoà bình.",
     "en": "Vietnamese fruit (such as lychees and dragon fruit) is irradiated before export; safety lessons from Chernobyl (1986) and Fukushima (2011); the duty to use nuclear energy only for peaceful purposes."
    }
   },
   "phieu": {
    "tomTat": [
     "Nuclear power: nuclear power plants convert energy from controlled nuclear fission into electrical energy. Inside the nuclear reactor, control rods (containing boron or cadmium) absorb thermal neutrons to keep the chain reaction at a steady rate (k = 1).",
     "Nuclear medicine: radioisotopes act as radioactive tracers for diagnosis (such as SPECT and PET scanning) and give out high-energy radiation for radiotherapy to destroy cancer cells.",
     "Agriculture and food: radiation is used in biotechnology to cause useful mutations in crops. Food irradiation kills harmful bacteria, prevents sprouting and extends the shelf life of food; irradiated food does not become radioactive."
    ],
    "viDu": {
     "de": "Radioactive waste from a nuclear reactor, such as strontium-90 (⁹⁰Sr), must be stored carefully because its half-life is about 30 years. Calculate the decay constant λ of strontium-90 in s⁻¹. (Take 1 year = 3.15 × 10⁷ s.)",
     "buoc": [
      "Step 1 – Identify the known values and the relationship: T = 30 years; λ = ln 2/T ≈ 0.693/T.",
      "Step 2 – Convert the half-life to seconds: T = 30 × 3.15 × 10⁷ s = 9.45 × 10⁸ s.",
      "Step 3 – Substitute and conclude: λ = 0.693/(9.45 × 10⁸ s) ≈ 7.33 × 10⁻¹⁰ s⁻¹. The decay constant of strontium-90 is about 7.33 × 10⁻¹⁰ per second."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Control rods in a nuclear reactor contain boron or cadmium. What is their job?",
      "chon": [
       "They slow down fast neutrons so that fission happens more easily.",
       "They absorb neutrons to keep the chain reaction at a steady rate.",
       "They carry heat from the reactor to the steam generator.",
       "They turn the turbine to drive the generator."
      ],
      "dung": 1,
      "dap": "B. Control rods absorb neutrons, so the number of neutrons causing new fissions stays constant (k = 1). Slowing neutrons down is the job of the moderator."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "During operation, the reactor of a nuclear power plant does not release CO₂.",
        "dung": true
       },
       {
        "en": "In a nuclear power plant, the chain reaction is kept at a steady rate (k = 1).",
        "dung": true
       },
       {
        "en": "PET scanning uses tracers that decay by β⁻ emission.",
        "dung": false
       },
       {
        "en": "Irradiated lychees become radioactive and must not be eaten.",
        "dung": false
       }
      ],
      "dap": "a True: the heat comes from fission, not from burning fuel. b True: control rods keep k = 1. c False: PET tracers decay by β⁺ (positron) emission. d False: irradiation at permitted doses kills bacteria but does not make food radioactive."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "chain reaction",
        "phản ứng dây chuyền"
       ],
       [
        "radioactive tracer",
        "chất đánh dấu phóng xạ"
       ],
       [
        "sterilization",
        "sự tiệt trùng"
       ],
       [
        "radioactive waste",
        "chất thải phóng xạ"
       ]
      ],
      "dap": "1 – phản ứng dây chuyền; 2 – chất đánh dấu phóng xạ; 3 – sự tiệt trùng; 4 – chất thải phóng xạ."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In a nuclear power plant, the energy released by nuclear ______ in the reactor is converted into heat. The steam turns the turbine, so heat becomes ______ energy, and the generator changes it into ______ energy.",
      "dap": "fission; mechanical (kinetic); electrical."
     },
     {
      "loai": "tinh",
      "de": "A radioactive tracer used in a hospital for PET scanning has a decay constant of 6.4 × 10⁻³ min⁻¹. Calculate the half-life of this tracer in minutes.",
      "dap": "T = ln 2/λ ≈ 0.693/(6.4 × 10⁻³ min⁻¹) ≈ 108 min (about 1.8 hours – close to fluorine-18, a common PET tracer)."
     },
     {
      "loai": "giaiThich",
      "de": "State two environmental advantages and two disadvantages of nuclear power plants compared with fossil fuel power plants.",
      "dap": "Advantages: no CO₂ or other greenhouse gases during operation (helps fight climate change); no smoke, SO₂ or dust; a very small mass of fuel (1 kg of ²³⁵U gives about as much energy as 2,800 tonnes of coal), so less mining and transport. Disadvantages: long-lived radioactive waste that must be stored safely for a very long time; the risk of accidents that release radioactive material (Chernobyl 1986, Fukushima 2011); warm cooling water can harm rivers and the sea."
     },
     {
      "loai": "giaiThich",
      "de": "In external-beam radiotherapy, a cobalt-60 source outside the body gives out gamma rays that are aimed at a tumour deep inside the body. Explain why gamma rays, not alpha particles, are used for this.",
      "dap": "Alpha particles are strongly ionising but have a very short range: they are stopped by a sheet of paper or the outer layer of skin, so they cannot reach a tumour deep inside the body from outside. Gamma rays are very penetrating, so they pass through tissue and reach the tumour; beams from several directions meet at the tumour, so it gets a high dose while healthy tissue gets less. (Alpha emitters such as ²²³Ra are used only when a drug carries them right to the cancer cells.)"
     },
     {
      "loai": "giaiThich",
      "de": "Food irradiation is used to preserve agricultural products such as lychees. Evaluate one major benefit and one possible drawback of irradiating food.",
      "dap": "Benefit: radiation kills bacteria, moulds and insects and slows sprouting and ripening, so the fruit stays fresh longer, less food is wasted and it can be exported. Drawback: if the dose is too high, some vitamins are lost and the taste or texture may change; irradiation centres are expensive and need strict control. The food does not become radioactive."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 24 (Lesson 12.24), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ ví dụ mẫu ⁹⁰Sr và 4 câu hỏi (đã kiểm tra: λ ≈ 7,33·10⁻¹⁰ s⁻¹; câu PET T ≈ 108 phút, sát ¹⁸F); dùng kí hiệu T cho chu kì bán rã như SGK; đã chỉnh câu xạ trị: đề gốc ghi “bệnh nhân được đưa vào cơ thể đồng vị phát tia gamma” rồi so sánh với alpha – nhưng khi đồng vị nằm ngay trong khối u thì chất phát α (²²³Ra, SGK) lại hiệu quả, nên đổi thành xạ trị chiếu ngoài bằng nguồn ⁶⁰Co; thêm câu chọn đáp án, đúng/sai, nối cột và điền khuyết."
   },
   "docCongThuc": [
    [
     "λ = ln 2/T ≈ 0.693/T",
     "lambda equals l n two over T, approximately nought point six nine three over T",
     "The decay constant equals the natural log of two divided by the half-life."
    ],
    [
     "s⁻¹",
     "per second / seconds to the minus one",
     "The unit of the decay constant when the half-life is in seconds."
    ],
    [
     "3.15 × 10⁷ s",
     "three point one five times ten to the seven seconds",
     "About one year expressed in seconds."
    ],
    [
     "k = 1",
     "k equals one",
     "Each fission causes exactly one new fission on average: the chain reaction is steady (controlled)."
    ],
    [
     "β⁺",
     "beta plus",
     "Positron emission, the decay used by PET tracers."
    ],
    [
     "²³⁵U",
     "uranium two three five / U two thirty-five",
     "The uranium isotope used as fuel in most nuclear reactors."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả đúng chuỗi chuyển hoá năng lượng và vai trò của thanh điều khiển, chất làm chậm.",
      "en": "Describes the chain of energy transfers and the roles of the control rods and the moderator correctly."
     },
     {
      "vi": "Giải thích được công dụng của chất đánh dấu, xạ trị, chiếu xạ và vì sao thực phẩm chiếu xạ không nhiễm phóng xạ.",
      "en": "Explains the uses of tracers, radiotherapy and irradiation, and why irradiated food is not radioactive."
     },
     {
      "vi": "Tính đúng hằng số phóng xạ hoặc chu kì bán rã, có đơn vị; nêu được lợi ích và thách thức dựa trên dữ kiện.",
      "en": "Calculates the decay constant or the half-life correctly with a unit; gives benefits and challenges based on facts."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: nuclear reactor, chain reaction, radioactive waste, radioactive tracer, irradiation.",
      "en": "Uses the key words correctly: nuclear reactor, chain reaction, radioactive waste, radioactive tracer, irradiation."
     },
     {
      "vi": "Nói được câu mô tả quá trình và câu đánh giá ưu – nhược điểm theo mẫu.",
      "en": "Describes a process and evaluates pros and cons using the sentence frames."
     },
     {
      "vi": "Mạnh dạn trình bày, tranh biện; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Presents and debates with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu nhiệm vụ của thanh điều khiển trong lò phản ứng hạt nhân (bằng một câu tiếng Anh).",
      "en": "State the job of the control rods in a nuclear reactor in one English sentence."
     },
     {
      "vi": "Nêu một lợi ích và một thách thức của nhà máy điện hạt nhân.",
      "en": "Give one benefit and one challenge of nuclear power plants."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: radioactive tracer, radiotherapy, irradiation.",
      "en": "Write the Vietnamese meaning of: radioactive tracer, radiotherapy, irradiation."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Công nghệ hạt nhân có ở đâu quanh ta? (8 phút)",
     "en": "Activity 1. Warm-up: where is nuclear technology around us? (8 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ, KWL.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share, KWL."
    },
    "mucTieu": {
     "vi": "Ôn kiến thức Bài 22, 23 (phóng xạ, phân hạch, che chắn); nêu được vấn đề “xây hay đóng cửa nhà máy điện hạt nhân?”; làm quen từ reactor, nuclear power plant.",
     "en": "Review Lessons 22–23; raise the question “build or close nuclear power plants?”; meet the words reactor and nuclear power plant."
    },
    "noiDung": {
     "vi": "Mục tiêu theo Phụ lục I; bảng năng lực số và AI; bảng từ vựng 10 từ khoá (slide 4); ô chữ 7 hàng, từ khoá REACTOR; tình huống Mở đầu SGK tr.114.",
     "en": "Objectives; digital skills and AI table; the 10-word vocabulary list (slide 4); a 7-row crossword with the keyword REACTOR; the opening question on textbook p. 114."
    },
    "sanPham": {
     "vi": "Từ khoá REACTOR; mỗi học sinh một giấy nhớ ghi 1 ưu điểm, 1 nhược điểm dán lên bảng phụ.",
     "en": "The keyword REACTOR; each student's sticky note with one advantage and one disadvantage."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số – AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chia lớp 4 đội chơi ô chữ (slide 5): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm. Chiếu tình huống (slide 6), yêu cầu: “Write one advantage and one disadvantage.”",
      "en": "T greets the class and introduces the lesson, the objectives and the digital skills and AI goals (slides 1–3, 4 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T divides the class into 4 teams for the crossword (slide 5): an answer in English scores 2 points, in Vietnamese 1 point. T shows the situation (slide 6) and asks: “Write one advantage and one disadvantage.”",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 24: the nuclear industry.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 24: Công nghiệp hạt nhân."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Now let's do a crossword. Four teams. Choose a row and listen to the clue.",
        "Bây giờ chơi ô chữ. Bốn đội. Chọn một hàng và nghe gợi ý."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hàng, nghe gợi ý tiếng Anh, thảo luận 15 giây rồi trả lời; sau đó mỗi học sinh viết giấy nhớ trong 1 phút.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a row, listen to the English clue, discuss for 15 seconds and answer; then each S writes a sticky note in 1 minute.",
      "noi": [
       [
        "Listen and repeat: radioactive, tomography, irradiation.",
        "Nghe và nhắc lại: radioactive, tomography, irradiation."
       ],
       [
        "You have fifteen seconds. Discuss with your team.",
        "Các em có mười lăm giây. Thảo luận với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội đúng đánh vần từ bằng tiếng Anh; học sinh dán giấy nhớ vào hai cột Ưu/Nhược trên bảng phụ.",
      "en": "The team with the right answer spells the word in English; Ss stick their notes in the Advantages/Disadvantages columns on the board.",
      "noi": [
       [
        "Can you spell it in English, please?",
        "Em đánh vần từ đó bằng tiếng Anh nhé."
       ],
       [
        "Stick your note in the right column.",
        "Dán giấy nhớ vào đúng cột."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt từ khoá REACTOR (lò phản ứng); giữ bảng giấy nhớ để dùng lại ở phần Vận dụng (slide 20); dẫn vào bài: “Công nghiệp hạt nhân có vai trò gì, thách thức gì?”.",
      "en": "T confirms the keyword REACTOR (the heart of the plant); keeps the sticky-note board for the Application part (slide 20); leads in: “What are the roles and the challenges of the nuclear industry?”.",
      "noi": [
       [
        "The keyword is REACTOR – the heart of a nuclear power plant.",
        "Từ khoá là REACTOR – trái tim của nhà máy điện hạt nhân."
       ],
       [
        "What are the roles and the challenges of the nuclear industry? Let's find out.",
        "Công nghiệp hạt nhân có vai trò gì, thách thức gì? Cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Mô tả hoạt động của nhà máy điện hạt nhân (32 phút)",
     "en": "Activity 2.1. How a nuclear power station works (32 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 32,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Mô tả được cấu tạo, nguyên tắc hoạt động của nhà máy điện hạt nhân (lò phản ứng, thanh điều khiển, chất làm chậm, chuyển hoá năng lượng); giải thích vì sao xây cạnh sông, biển; nêu nguy cơ khi có sự cố; đánh giá ưu, nhược điểm và vai trò với khí hậu.",
     "en": "Describe how a nuclear power plant works; explain why it is built near water; list accident risks; judge its pros and cons and its role for the climate."
    },
    "noiDung": {
     "vi": "Tổ chức 3 trạm (3 × 7 phút); sơ đồ lò nước áp lực; video mô hình bẫy chuột và lò TRIGA; Câu hỏi 1, 2 và Hoạt động SGK tr.116; ước tính 1 kg ²³⁵U ≈ 2 800 tấn than.",
     "en": "Three stations; the PWR diagram; the mousetrap and TRIGA videos; questions and activity on p. 116; 1 kg of ²³⁵U ≈ 2,800 t of coal."
    },
    "sanPham": {
     "vi": "Phiếu Trạm 1 hoàn chỉnh; dự đoán và kết luận về thanh điều khiển; câu trả lời trắc nghiệm “cần nước làm mát”; phép tính 2,56·10²⁴ hạt nhân.",
     "en": "The Station 1 worksheet; predictions and conclusions about control rods; the quiz answer “cooling water”; the 2.56 × 10²⁴ nuclei calculation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phổ biến luật “Trạm dừng thú vị” (slide 7): 3 nhóm luân phiên 3 trạm, mỗi trạm 7 phút, điền phiếu học tập; sau đó nhóm Trạm 1 trình bày. GV chiếu sơ đồ (slide 8) và yêu cầu “Follow the arrows”; slide 9: yêu cầu dự đoán trước khi xem video.",
      "en": "T explains the “learning stations” rules (slide 7): 3 groups rotate around 3 stations, 7 minutes at each, and fill in the worksheets; then the Station 1 group presents. T shows the diagram (slide 8) and says “Follow the arrows”; on slide 9, T asks Ss to predict before watching the videos.",
      "noi": [
       [
        "There are three stations. Spend seven minutes at each one, then move on.",
        "Có ba trạm. Mỗi trạm bảy phút, rồi chuyển trạm."
       ],
       [
        "Follow the arrows on the diagram. Where does the energy go?",
        "Theo các mũi tên trên sơ đồ. Năng lượng đi đâu?"
       ],
       [
        "Before the video, predict: what happens if we pull out the control rods?",
        "Trước khi xem video, hãy dự đoán: điều gì xảy ra nếu rút thanh điều khiển ra?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK tr.114–116, thảo luận, điền phiếu tại trạm; ghi dự đoán; xem video (chiếu video TRIGA 2 lần); làm trắc nghiệm slide 10 bằng thẻ A–D; tính số hạt nhân trong 1 kg ²³⁵U (slide 11).",
      "en": "Ss read textbook pp. 114–116, discuss and fill in the worksheet at each station; write their predictions; watch the videos (the TRIGA video is played twice); answer the quiz on slide 10 with A–D cards; calculate the number of nuclei in 1 kg of ²³⁵U (slide 11).",
      "noi": [
       [
        "Time's up! Move to the next station.",
        "Hết giờ! Chuyển sang trạm tiếp theo."
       ],
       [
        "Show me your card: A, B, C or D?",
        "Giơ thẻ: A, B, C hay D?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm Trạm 1 chỉ trên sơ đồ các bộ phận và chuỗi chuyển hoá năng lượng; lớp so sánh dự đoán với video; học sinh đọc kết quả phép tính.",
      "en": "A representative of the Station 1 group points to the parts and the chain of energy transfers on the diagram; the class compares their predictions with the videos; Ss read out the result of the calculation.",
      "noi": [
       [
        "Point to the reactor, the turbine and the generator, please.",
        "Em chỉ lò phản ứng, tua bin và máy phát điện."
       ],
       [
        "Was your prediction right?",
        "Dự đoán của em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: lò phản ứng là bộ phận chính, phân hạch dây chuyền có điều khiển; thanh điều khiển hấp thụ neutron, chất làm chậm làm chậm neutron; năng lượng hạt nhân → nhiệt → cơ → điện; cần nhiều nước làm mát; không thải CO₂ khi vận hành nhưng có rủi ro sự cố và chất thải.",
      "en": "T concludes: the reactor is the main component, where a controlled fission chain reaction takes place; control rods absorb neutrons and the moderator slows neutrons down; nuclear energy → heat → mechanical energy → electrical energy; a lot of cooling water is needed; no CO₂ is released during operation, but there are risks of accidents and radioactive waste.",
      "noi": [
       [
        "Control rods absorb neutrons. The moderator slows neutrons down.",
        "Thanh điều khiển hấp thụ neutron. Chất làm chậm làm chậm neutron."
       ],
       [
        "Nuclear energy becomes heat, then mechanical energy, then electrical energy.",
        "Năng lượng hạt nhân thành nhiệt, rồi cơ năng, rồi điện năng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Nêu ứng dụng của công nghệ hạt nhân trong y học và sản xuất (18 phút)",
     "en": "Activity 2.2. Nuclear technology in medicine and industry (18 min)"
    },
    "slide": [
     12,
     14
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được nguyên tắc chụp ảnh phóng xạ (dược chất phóng xạ phát γ, đầu dò, máy tính) và điều trị bằng dược chất phóng xạ, máy xạ trị, dao mổ gamma; nêu tác dụng phụ của xạ trị. Đánh giá ưu, nhược điểm của y học hạt nhân; nêu vai trò của phóng xạ trong tạo giống, đánh dấu đồng vị, bảo quản thực phẩm (và công nghiệp, nghiên cứu); phân tích thách thức về chất thải hạt nhân và an toàn vận hành.",
     "en": "Explain how radioactive drugs, detectors and computers make scans; describe treatment with radioactive drugs, radiotherapy and the gamma knife; list side effects. Judge nuclear medicine; explain uses of radiation in crop breeding, tracers and food preservation; analyse the challenges of waste and safe operation."
    },
    "noiDung": {
     "vi": "Sơ đồ chụp ảnh phóng xạ; ví dụ ⁹⁹ᵐTc, ¹³¹I, ²²³Ra, ¹⁷⁷Lu, ⁶⁰Co; Hoạt động và Câu hỏi SGK tr.117. Bảng ưu – nhược điểm; Hoạt động 1, 2 SGK tr.118 (Trạm 3); lưu ý thực phẩm chiếu xạ không trở thành chất phóng xạ; ¹³⁷Cs (T ≈ 30 năm) sau 300 năm còn ≈ 0,1%.",
     "en": "The scan diagram; examples ⁹⁹ᵐTc, ¹³¹I, ²²³Ra, ¹⁷⁷Lu, ⁶⁰Co; activity and question on p. 117. Pros and cons table; activities 1–2 on p. 118 (Station 3); irradiated food does not become radioactive; ¹³⁷Cs: about 0.1% left after 300 years."
    },
    "sanPham": {
     "vi": "Phiếu Trạm 2; câu trả lời “vì sao dùng tia γ” (ra được khỏi cơ thể) và “xạ trị có hại tế bào lành không” (có). Phiếu Trạm 3; đáp án 2 câu trắc nghiệm (T ngắn; chu kì bán rã lớn); đọc được biểu đồ ¹³⁷Cs (sau 60 năm còn 25%).",
     "en": "The Station 2 worksheet; answers to “why γ rays?” and “does radiotherapy harm healthy cells?”. The Station 3 worksheet; answers to two quiz questions; reading the ¹³⁷Cs chart (25% left after 60 years)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV mời nhóm Trạm 2 trình bày (slide 12), hỏi: “Why do doctors use γ emitters, not α emitters, for pictures?”. GV cho lớp chọn đáp án câu hỏi chu kì bán rã (slide 13); mời nhóm Trạm 3 trình bày (slide 14); chiếu biểu đồ và hỏi: “How much is left after 60 years?” (slide 15).",
      "en": "T invites the Station 2 group to present (slide 12) and asks: “Why do doctors use γ emitters, not α emitters, for pictures?”. T asks the class to choose the answer to the half-life question (slide 13); invites the Station 3 group to present (slide 14); shows the chart and asks: “How much is left after 60 years?” (slide 15).",
      "noi": [
       [
        "Station 2 group, please come to the front.",
        "Mời nhóm Trạm 2 lên trình bày."
       ],
       [
        "Why do doctors use gamma emitters, not alpha emitters, for pictures?",
        "Vì sao bác sĩ dùng chất phát tia gamma chứ không dùng chất phát alpha để chụp ảnh?"
       ],
       [
        "Which answer do you choose? Show me your card.",
        "Em chọn đáp án nào? Giơ thẻ lên."
       ],
       [
        "Look at the chart. How much caesium-137 is left after 60 years?",
        "Nhìn biểu đồ. Sau 60 năm còn lại bao nhiêu xesi-137?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm trình bày 3 phút theo sơ đồ; các nhóm khác bổ sung vào phiếu của mình. Học sinh giơ thẻ A–D; nhóm Trạm 3 trình bày 3 phút; học sinh đọc biểu đồ, tính 2⁻¹⁰.",
      "en": "The group presents for 3 minutes using the diagram; the other groups add to their own worksheets. Ss hold up A–D cards; the Station 3 group presents for 3 minutes; Ss read the chart and calculate 2⁻¹⁰.",
      "noi": [
       [
        "Listen and add new ideas to your worksheet.",
        "Lắng nghe và bổ sung ý mới vào phiếu của em."
       ],
       [
        "Sixty years is two half-lives. What fraction is left?",
        "Sáu mươi năm là hai chu kì bán rã. Còn lại bao nhiêu phần?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời câu hỏi bằng câu tiếng Anh ngắn; lớp nhận xét. Học sinh giải thích lựa chọn; nhóm khác đặt câu hỏi “Does irradiated food give out radiation?”.",
      "en": "Ss answer the question in short English sentences; the class gives feedback. Ss explain their choices; another group asks “Does irradiated food give out radiation?”.",
      "noi": [
       [
        "Use this sentence: “Gamma rays are used because …”.",
        "Dùng mẫu câu: “Tia gamma được dùng vì …”."
       ],
       [
        "Why did you choose that answer?",
        "Vì sao em chọn đáp án đó?"
       ],
       [
        "Does irradiated food give out radiation?",
        "Thực phẩm đã chiếu xạ có phát ra tia phóng xạ không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt hai vai trò chẩn đoán – điều trị; nhấn mạnh tia X (chụp X-quang) không phải tia phóng xạ từ hạt nhân. Hết tiết 1; giao đọc trước SGK tr.118. GV chốt: phóng xạ có nhiều ứng dụng trong y tế, công nghệ sinh học, thực phẩm, công nghiệp, nghiên cứu; thách thức lớn là chất thải sống lâu và an toàn vận hành → cần che chắn, quản lí chặt chẽ, nhiều lớp bảo vệ.",
      "en": "T sums up the two roles: diagnosis and treatment; T stresses that X-rays are not radiation from the nucleus. End of period 1; Ss read textbook p. 118 before the next period. T concludes: radiation has many uses in medicine, biotechnology, food, industry and research; the big challenges are long-lived radioactive waste and safe operation → shielding, strict management and several layers of protection are needed.",
      "noi": [
       [
        "Nuclear medicine has two roles: diagnosis and treatment.",
        "Y học hạt nhân có hai vai trò: chẩn đoán và điều trị."
       ],
       [
        "For next time, please read page 118.",
        "Buổi sau, các em đọc trước trang 118."
       ],
       [
        "Irradiated food does not become radioactive.",
        "Thực phẩm chiếu xạ không trở thành chất phóng xạ."
       ],
       [
        "Radioactive waste lasts a very long time, so it must be stored safely.",
        "Chất thải phóng xạ tồn tại rất lâu, nên phải được lưu giữ an toàn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Thảo luận, đánh giá vai trò của công nghiệp hạt nhân (23 phút)",
     "en": "Activity 2.3. Discussing the role of the nuclear industry (23 min)"
    },
    "slide": [
     15,
     17
    ],
    "tiet": 2,
    "phut": 23,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở. Kĩ thuật: giao nhiệm vụ bằng phiếu học tập, đặt câu hỏi.",
     "en": "Methods: guided questioning. Techniques: tasks on worksheets, questioning."
    },
    "mucTieu": {
     "vi": "Đánh giá ưu, nhược điểm của y học hạt nhân; nêu vai trò của phóng xạ trong tạo giống, đánh dấu đồng vị, bảo quản thực phẩm (và công nghiệp, nghiên cứu); phân tích thách thức về chất thải hạt nhân và an toàn vận hành. Áp dụng kĩ thuật tìm kiếm, đánh giá nguồn tin, đề xuất công cụ cộng tác trực tuyến, tạo infographic (1.1.NC1b, 1.2.NC1b, 2.4.NC1a, 3.1.NC1b); đánh giá ảnh hưởng của AI đối với vận hành an toàn và phát triển bền vững (NLa, NLc).",
     "en": "Judge nuclear medicine; explain uses of radiation in crop breeding, tracers and food preservation; analyse the challenges of waste and safe operation. Search, judge sources, suggest online collaboration tools and make an infographic; judge how AI affects safe operation and sustainable development."
    },
    "noiDung": {
     "vi": "Bảng ưu – nhược điểm; Hoạt động 1, 2 SGK tr.118 (Trạm 3); lưu ý thực phẩm chiếu xạ không trở thành chất phóng xạ; ¹³⁷Cs (T ≈ 30 năm) sau 300 năm còn ≈ 0,1%. Từ khoá, toán tử site:, filetype:; tiêu chí đánh giá nguồn; Google Docs/Padlet chung; bảng 3 ứng dụng AI (bảo trì dự đoán, rô-bốt, quản lí lưới điện) và câu hỏi “ai quyết định?”.",
     "en": "Pros and cons table; activities 1–2 on p. 118 (Station 3); irradiated food does not become radioactive; ¹³⁷Cs: about 0.1% left after 300 years. Keywords and operators; criteria for judging sources; a shared Google Doc/Padlet; three AI uses and the question “who decides?”."
    },
    "sanPham": {
     "vi": "Phiếu Trạm 3; đáp án 2 câu trắc nghiệm (T ngắn; chu kì bán rã lớn); đọc được biểu đồ ¹³⁷Cs (sau 60 năm còn 25%). Kết quả đánh giá 2–3 đoạn trích; tệp nhóm đã tạo (đường dẫn gửi GV); mỗi nhóm 2 câu đánh giá một ứng dụng AI.",
     "en": "The Station 3 worksheet; answers to two quiz questions; reading the ¹³⁷Cs chart (25% left after 60 years). Each group's judgement of 2–3 extracts; the shared document link; two sentences judging one AI use."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho lớp chọn đáp án câu hỏi chu kì bán rã (slide 13); mời nhóm Trạm 3 trình bày (slide 14); chiếu biểu đồ và hỏi: “How much is left after 60 years?” (slide 15). GV hướng dẫn quy trình 4 bước (slide 16) và giao: “Each group chooses one AI use and judges it in two sentences.” (slide 17). Lớp không có mạng: phát đoạn trích in sẵn.",
      "en": "T asks the class to choose the answer to the half-life question (slide 13); invites the Station 3 group to present (slide 14); shows the chart and asks: “How much is left after 60 years?” (slide 15). T explains the 4-step procedure (slide 16) and gives the task: “Each group chooses one AI use and judges it in two sentences.” (slide 17). Classes without Internet get printed extracts.",
      "noi": [
       [
        "Which answer do you choose? Show me your card.",
        "Em chọn đáp án nào? Giơ thẻ lên."
       ],
       [
        "Look at the chart. How much caesium-137 is left after 60 years?",
        "Nhìn biểu đồ. Sau 60 năm còn lại bao nhiêu xesi-137?"
       ],
       [
        "Follow the four steps: search, judge, collaborate and create.",
        "Làm theo bốn bước: tìm kiếm, đánh giá, cộng tác, tạo sản phẩm."
       ],
       [
        "Each group chooses one AI use and judges it in two sentences.",
        "Mỗi nhóm chọn một ứng dụng AI và đánh giá trong hai câu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giơ thẻ A–D; nhóm Trạm 3 trình bày 3 phút; học sinh đọc biểu đồ, tính 2⁻¹⁰. Nhóm đánh giá đoạn trích theo tiêu chí (ai viết, số liệu, nguồn, ngày, một chiều hay nhiều chiều); tạo tệp chung; thảo luận ứng dụng AI 3 phút.",
      "en": "Ss hold up A–D cards; the Station 3 group presents for 3 minutes; Ss read the chart and calculate 2⁻¹⁰. Groups judge the extracts by the criteria (who wrote it, data, sources, date, one-sided or balanced); create a shared file; discuss the AI use for 3 minutes.",
      "noi": [
       [
        "Sixty years is two half-lives. What fraction is left?",
        "Sáu mươi năm là hai chu kì bán rã. Còn lại bao nhiêu phần?"
       ],
       [
        "Who wrote this? Does it give sources and data?",
        "Ai viết đoạn này? Có nêu nguồn và số liệu không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích lựa chọn; nhóm khác đặt câu hỏi “Does irradiated food give out radiation?”. Đại diện nhóm đọc hai câu đánh giá; lớp trả lời câu hỏi “Should AI be allowed to restart a reactor by itself?”.",
      "en": "Ss explain their choices; another group asks “Does irradiated food give out radiation?”. A representative of each group reads out the two sentences; the class answers the question “Should AI be allowed to restart a reactor by itself?”.",
      "noi": [
       [
        "Why did you choose that answer?",
        "Vì sao em chọn đáp án đó?"
       ],
       [
        "Does irradiated food give out radiation?",
        "Thực phẩm đã chiếu xạ có phát ra tia phóng xạ không?"
       ],
       [
        "Should AI be allowed to restart a reactor by itself? Why or why not?",
        "Có nên để AI tự khởi động lại lò phản ứng không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phóng xạ có nhiều ứng dụng trong y tế, công nghệ sinh học, thực phẩm, công nghiệp, nghiên cứu; thách thức lớn là chất thải sống lâu và an toàn vận hành → cần che chắn, quản lí chặt chẽ, nhiều lớp bảo vệ. GV chốt: luôn so sánh ít nhất 2 nguồn đáng tin cậy; AI chỉ hỗ trợ, con người quyết định về an toàn và chiến lược khí hậu. Phần tìm kiếm và infographic hoàn thành ở nhà.",
      "en": "T concludes: radiation has many uses in medicine, biotechnology, food, industry and research; the big challenges are long-lived radioactive waste and safe operation → shielding, strict management and several layers of protection are needed. T concludes: always compare at least 2 reliable sources; AI only supports, people make the decisions on safety and climate strategy. The search and the infographic are finished at home.",
      "noi": [
       [
        "Irradiated food does not become radioactive.",
        "Thực phẩm chiếu xạ không trở thành chất phóng xạ."
       ],
       [
        "Radioactive waste lasts a very long time, so it must be stored safely.",
        "Chất thải phóng xạ tồn tại rất lâu, nên phải được lưu giữ an toàn."
       ],
       [
        "Always compare at least two reliable sources.",
        "Luôn so sánh ít nhất hai nguồn đáng tin cậy."
       ],
       [
        "AI can help, but people must make the final decision.",
        "AI có thể hỗ trợ, nhưng con người phải quyết định cuối cùng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (39 phút)",
     "en": "Activity 3. Practice (39 min)"
    },
    "slide": [
     18,
     19
    ],
    "tiet": 2,
    "phut": 39,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở. Kĩ thuật: giao nhiệm vụ bằng phiếu học tập, đặt câu hỏi.",
     "en": "Methods: guided questioning. Techniques: tasks on worksheets, questioning."
    },
    "mucTieu": {
     "vi": "Củng cố cấu tạo, hoạt động nhà máy điện hạt nhân và các ứng dụng; luyện từ vựng tiếng Anh.",
     "en": "Practise the structure of a nuclear plant and the uses of radiation; practise the English words."
    },
    "noiDung": {
     "vi": "3 câu trắc nghiệm; trò chơi Hộp quà Domino (7 hộp).",
     "en": "Three multiple-choice questions; the Domino mystery-box game."
    },
    "sanPham": {
     "vi": "Đáp án B – C – A; điểm của các đội.",
     "en": "Answers B – C – A; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu từng câu trắc nghiệm (slide 18), yêu cầu “Show your answer with your fingers.”; tổ chức trò chơi hộp quà (slide 19) theo 4 đội.",
      "en": "T shows the multiple-choice questions one by one (slide 18) and says “Show your answer with your fingers.”; T runs the mystery-box game (slide 19) with 4 teams.",
      "noi": [
       [
        "Show your answer with your fingers: one for A, two for B…",
        "Giơ ngón tay chọn đáp án: một ngón là A, hai ngón là B…"
       ],
       [
        "Choose a box and finish the sentence.",
        "Chọn một hộp và hoàn thành câu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chọn đáp án cá nhân; các đội chọn hộp, có 10 giây để thảo luận và nói vế còn lại.",
      "en": "Ss choose their answers individually; the teams choose a box and have 10 seconds to discuss and say the other half of the sentence.",
      "noi": [
       [
        "You have ten seconds to discuss with your team.",
        "Các em có mười giây để bàn với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích đáp án; đội trả lời tiếng Anh được 2 điểm.",
      "en": "Ss explain their answers; a team answering in English scores 2 points.",
      "noi": [
       [
        "Can you explain your answer?",
        "Em giải thích đáp án được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi hay gặp: nhầm thanh điều khiển (hấp thụ neutron) với chất làm chậm (làm chậm neutron); nhầm thứ tự chuyển hoá năng lượng.",
      "en": "T corrects common mistakes: confusing control rods (which absorb neutrons) with the moderator (which slows neutrons down); getting the order of energy transfers wrong.",
      "noi": [
       [
        "Be careful: control rods absorb neutrons, the moderator slows them down.",
        "Chú ý: thanh điều khiển hấp thụ neutron, chất làm chậm thì làm chậm neutron."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (6 phút)",
     "en": "Activity 4. Application (6 min)"
    },
    "slide": [
     20,
     24
    ],
    "tiet": 3,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Vận dụng kiến thức vật lí để đưa ra nhận định khách quan về vai trò của năng lượng hạt nhân trong phát triển bền vững và ứng phó biến đổi khí hậu. Hệ thống kiến thức, thuật ngữ; giải thích vì sao cần khai thác năng lượng hạt nhân vào mục đích hoà bình (mục “Em có thể” SGK tr.118); giao nhiệm vụ về nhà.",
     "en": "Use physics to give fair views on nuclear energy, sustainable development and climate change. Sum up knowledge and vocabulary; explain why nuclear energy must be used peacefully; give homework."
    },
    "noiDung": {
     "vi": "Chủ đề tranh biện; mỗi ý kèm một dữ kiện vật lí; quay lại bảng giấy nhớ ở slide 6. Trò chơi ghép thẻ 10 thuật ngữ; phần Ghi nhớ; nhiệm vụ về nhà (sự cố thực tế, báo cáo nhóm, infographic, ôn Bài 21–24).",
     "en": "The debate motion; one physics fact per point; back to the warm-up sticky notes. A 10-card matching game; the Remember box; homework."
    },
    "sanPham": {
     "vi": "Lập luận của hai đội; bảng ưu – nhược điểm đã được sửa, bổ sung. Kết quả ghép thẻ; phần tổng kết trong vở; học sinh ghi nhiệm vụ về nhà.",
     "en": "Both teams' arguments; the corrected pros and cons board. Matching results; the summary in notebooks; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu chủ đề, chia đội Ủng hộ – Phản biện; nhắc: “Give your opinion, but support it with a fact.” GV tổ chức ghép thẻ (slide 21) – có 5 từ khoá của bảng từ vựng slide 4; chiếu tổng kết (slide 22) và hỏi “Why must nuclear energy be used only for peaceful purposes?”; giao nhiệm vụ (slide 23).",
      "en": "T states the motion and divides the class into the For team and the Against team; T reminds Ss: “Give your opinion, but support it with a fact.” T runs the card-matching game (slide 21), which includes 5 key words from the vocabulary list on slide 4; shows the summary (slide 22) and asks “Why must nuclear energy be used only for peaceful purposes?”; gives the homework (slide 23).",
      "noi": [
       [
        "The motion is: nuclear energy should be part of the plan for fighting climate change.",
        "Chủ đề: năng lượng hạt nhân nên là một phần của kế hoạch ứng phó biến đổi khí hậu."
       ],
       [
        "Give your opinion, but support it with a fact.",
        "Nêu ý kiến, nhưng phải có dữ kiện chứng minh."
       ],
       [
        "Let's review the new words. Match the English and Vietnamese cards.",
        "Cùng ôn từ mới. Ghép thẻ tiếng Anh với tiếng Việt."
       ],
       [
        "Why must nuclear energy be used only for peaceful purposes?",
        "Vì sao năng lượng hạt nhân chỉ được dùng vào mục đích hoà bình?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Mỗi đội chuẩn bị 1 phút, nói 1 phút; lớp nghe và ghi dữ kiện. Học sinh lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh; chép tổng kết.",
      "en": "Each team prepares for 1 minute and speaks for 1 minute; the class listens and notes down the facts. Ss come to the board to match the cards and read the English terms aloud; they copy the summary.",
      "noi": [
       [
        "For team, you start. You have one minute.",
        "Đội ủng hộ bắt đầu. Các em có một phút."
       ],
       [
        "Who wants to come to the board?",
        "Em nào xung phong lên bảng?"
       ],
       [
        "Read the word aloud, please.",
        "Em đọc to từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai đội trình bày; cả lớp sửa, bổ sung giấy nhớ trên bảng phụ. Học sinh trả lời câu hỏi mục đích hoà bình bằng 1–2 câu.",
      "en": "The two teams present; the class corrects and adds to the sticky notes on the board. Ss answer the question about peaceful purposes in 1–2 sentences.",
      "noi": [
       [
        "Look at your sticky note from the warm-up. Do you want to change it?",
        "Nhìn lại giấy nhớ lúc khởi động. Em có muốn sửa không?"
       ],
       [
        "Answer in one or two sentences.",
        "Trả lời bằng một hoặc hai câu."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét tính khách quan của lập luận (dựa trên dữ kiện, nhìn cả lợi ích và thách thức), không kết luận thay học sinh. GV tổng kết bài, nhắc hạn nộp báo cáo nhóm và infographic, chuẩn bị Bài 25; chào lớp (slide 24).",
      "en": "T comments on how objective the arguments are (based on facts, looking at both benefits and challenges) without deciding for Ss. T sums up the lesson, reminds Ss of the deadline for the group report and the infographic, asks them to prepare Lesson 25 and says goodbye (slide 24).",
      "noi": [
       [
        "Good arguments use facts and look at both sides.",
        "Lập luận tốt dựa trên dữ kiện và nhìn cả hai mặt."
       ],
       [
        "Submit your report before the next lesson. Thank you and goodbye!",
        "Nộp báo cáo trước buổi học sau. Cảm ơn các em, chào cả lớp!"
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
    "vi": "Chương IV. Vật lí hạt nhân",
    "en": "Chapter IV. Nuclear physics"
   },
   "tieu": {
    "vi": "Bài 24. Công nghiệp hạt nhân",
    "en": "Lesson 24. The nuclear industry"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12",
      "en": "Physics 12"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết · Tuần 32, 33 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Weeks 32, 33 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 24: the nuclear industry.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 24: Công nghiệp hạt nhân."
    ],
    [
     "We will see how nuclear energy and radiation are used in power plants, hospitals, farms and factories.",
     "Ta sẽ tìm hiểu năng lượng hạt nhân và tia phóng xạ được dùng thế nào trong nhà máy điện, bệnh viện, nông nghiệp và nhà máy."
    ],
    [
     "We will also talk about the risks and how to judge them fairly.",
     "Ta cũng bàn về rủi ro và cách đánh giá chúng một cách khách quan."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 24, please.",
     "Các em mở sách đến Bài 24."
    ],
    [
     "Sit in your three station groups.",
     "Các em ngồi theo ba nhóm trạm."
    ]
   ],
   "tu": [
    [
     "nuclear industry",
     "/ˈnjuːkliə ˈɪndəstri/",
     "công nghiệp hạt nhân"
    ],
    [
     "nuclear power plant",
     "/ˈnjuːkliə ˈpaʊə plɑːnt/",
     "nhà máy điện hạt nhân"
    ],
    [
     "nuclear medicine",
     "/ˈnjuːkliə ˈmedsn/",
     "y học hạt nhân"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ, KWL. — Bài 2 tiết (Phụ lục III: tuần 32–33, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, tổ chức “Trạm dừng thú vị”, I. Nhà máy điện hạt nhân (có slide thí nghiệm 9), II. Y học hạt nhân (slide 1–12). Tiết 2: đánh giá y học hạt nhân, III. Ứng dụng phóng xạ trong công nghệ sinh học và bảo quản thực phẩm, thách thức, hoạt động năng lực số và AI, luyện tập, vận dụng, củng cố (slide 13–24). SGK Vật lí 12 Bài 24 tr.114–118. Hai bộ PowerPoint của thầy (KGV và PPTVL 12) là cùng một bản."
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
       "vi": "**Kiến thức:** thảo luận để đánh giá vai trò của một số ngành công nghiệp hạt nhân trong đời sống: sản xuất điện năng, y tế, công nghiệp, nông nghiệp, nghiên cứu khoa học.",
       "en": "**Knowledge:** discuss and judge the role of the nuclear industry in our lives: making electricity, medicine, industry, farming and scientific research."
      },
      {
       "vi": "Phân tích được lợi ích và thách thức (rác thải hạt nhân, an toàn vận hành) mà công nghiệp hạt nhân mang lại.",
       "en": "Analyse the benefits and the challenges (nuclear waste, safe operation) of the nuclear industry."
      },
      {
       "vi": "**Năng lực:** vận dụng kiến thức vật lí để đưa ra nhận định khách quan về vai trò của năng lượng hạt nhân trong phát triển bền vững và ứng phó biến đổi khí hậu.",
       "en": "**Skills:** use physics to give fair, evidence-based views on nuclear energy in sustainable development and climate change."
      },
      {
       "vi": "**Phẩm chất:** chăm học, chủ động tìm tài liệu; có trách nhiệm trong nhóm; trung thực khi báo cáo, thảo luận.",
       "en": "**Qualities:** work hard and look for information yourself; be responsible in your group; be honest when you report and discuss."
      }
     ]
    }
   ],
   "giang": [
    [
     "Here are our goals for two periods.",
     "Đây là mục tiêu của hai tiết học."
    ],
    [
     "We will look at both the benefits and the problems.",
     "Chúng ta sẽ xem xét cả lợi ích lẫn vấn đề."
    ],
    [
     "Your opinion must be based on physics and facts.",
     "Nhận định của các em phải dựa trên vật lí và dữ kiện."
    ]
   ],
   "hoiGV": [
    [
     "What does “objective” mean?",
     "“Khách quan” nghĩa là gì?",
     "Based on facts, not feelings (dựa trên dữ kiện, không theo cảm tính)."
    ]
   ],
   "lenh": [
    [
     "Read the objectives aloud, please.",
     "Các em đọc to mục tiêu."
    ]
   ],
   "tu": [
    [
     "benefit",
     "/ˈbenɪfɪt/",
     "lợi ích"
    ],
    [
     "challenge",
     "/ˈtʃælɪndʒ/",
     "thách thức"
    ],
    [
     "sustainable development",
     "/səˈsteɪnəbl dɪˈveləpmənt/",
     "phát triển bền vững"
    ],
    [
     "climate change",
     "/ˈklaɪmət tʃeɪndʒ/",
     "biến đổi khí hậu"
    ]
   ],
   "meo": "Mục tiêu rút gọn đúng ý từ “Yêu cầu cần đạt” của Phụ lục I. Lưu ý: SGK và trang bài học có thêm cấu tạo nhà máy điện hạt nhân và y học hạt nhân – đó là nội dung để đạt yêu cầu “đánh giá vai trò”."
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
         "vi": "Dùng kĩ thuật tìm kiếm để khai thác dữ liệu về ứng dụng năng lượng hạt nhân trong y tế, nông nghiệp, sản xuất điện.",
         "en": "Use search techniques to find data on nuclear uses in medicine, farming and power."
        }
       ],
       [
        {
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá nội dung số để phân tích khách quan lợi ích kinh tế so với thách thức về an toàn, rác thải.",
         "en": "Judge digital content to compare economic benefits fairly with safety and waste problems."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác trực tuyến (Google Docs, Padlet) để nhóm đồng sáng tạo báo cáo về năng lượng hạt nhân và biến đổi khí hậu.",
         "en": "Suggest online tools (Google Docs, Padlet) for your group to write a report together on nuclear energy and climate change."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo bài trình chiếu đa phương tiện hoặc infographic về quy trình vận hành an toàn của nhà máy điện hạt nhân.",
         "en": "Make multimedia slides or an infographic about how a nuclear power plant runs safely."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của AI quản lí năng lượng đến quyết định của con người khi ứng phó biến đổi khí hậu; giải pháp AI vì cộng đồng.",
         "en": "Analyse how AI energy-management systems affect people's decisions on climate change; AI solutions that help the whole community."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Đánh giá hiệu quả, tính bền vững của AI trong xử lí rác thải hạt nhân và tối ưu hoá bảo trì nhà máy.",
         "en": "Judge how well and how sustainably AI helps with nuclear waste and plant maintenance."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: đánh giá ảnh hưởng của AI đối với vận hành an toàn nhà máy điện hạt nhân và phát triển bền vững cho cộng đồng.",
      "en": "AI goal: judge how AI affects the safe running of nuclear power plants and sustainable development for the community."
     }
    }
   ],
   "giang": [
    [
     "Today you will search, check and share information online.",
     "Hôm nay các em sẽ tìm kiếm, kiểm chứng và chia sẻ thông tin trên mạng."
    ],
    [
     "You will also judge how AI can help a nuclear power plant, and where people must decide.",
     "Các em cũng đánh giá AI giúp nhà máy điện hạt nhân thế nào và chỗ nào con người phải quyết định."
    ]
   ],
   "hoiGV": [
    [
     "Which online tool can your group use to write one report together?",
     "Nhóm em có thể dùng công cụ trực tuyến nào để cùng viết một báo cáo?",
     "Google Docs or Padlet (Google Docs hoặc Padlet)."
    ]
   ],
   "lenh": [
    [
     "Look at the table. Which code is about working together?",
     "Nhìn bảng. Mã nào nói về hợp tác?"
    ]
   ],
   "tu": [
    [
     "collaborate",
     "/kəˈlæbəreɪt/",
     "cộng tác"
    ],
    [
     "maintenance",
     "/ˈmeɪntənəns/",
     "bảo trì"
    ],
    [
     "community",
     "/kəˈmjuːnəti/",
     "cộng đồng"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 16 (tìm kiếm – đánh giá – cộng tác), 16 (AI) và nhiệm vụ về nhà."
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
        "nuclear power plant",
        "nhà máy điện hạt nhân",
        "A nuclear power plant generates electrical energy through controlled nuclear reactions."
       ],
       [
        "nuclear reactor",
        "lò phản ứng hạt nhân",
        "The main component of a nuclear power plant is the nuclear reactor."
       ],
       [
        "chain reaction",
        "phản ứng dây chuyền",
        "Fermi and his colleagues achieved the first controlled nuclear chain reaction."
       ],
       [
        "nuclear fission",
        "phân hạch hạt nhân",
        "Most nuclear reactors use U-235 or Pu-239 as fuel for nuclear fission."
       ],
       [
        "radioactive waste",
        "chất thải phóng xạ",
        "Processing radioactive waste requires complex technology and high costs due to its hazardous nature."
       ],
       [
        "radioactive tracer",
        "chất đánh dấu phóng xạ",
        "A radioactive tracer is injected into a vein to monitor the function of internal organs."
       ],
       [
        "Positron Emission Tomography (PET)",
        "chụp cắt lớp phát xạ positron (PET)",
        "Positron Emission Tomography (PET scanning) uses tracers that decay by β⁺ emission to provide 3D images of metabolic activity in the body."
       ],
       [
        "radiotherapy",
        "xạ trị",
        "Radiotherapy uses high-energy radiation to shrink tumours and kill cancer cells."
       ],
       [
        "sterilization",
        "sự tiệt trùng",
        "Radiation is widely used for the sterilization of medical equipment and in the food industry."
       ],
       [
        "irradiation",
        "sự chiếu xạ",
        "Food irradiation can help extend the shelf life of agricultural products and prevent sprouting."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Nhà máy điện hạt nhân chuyển hoá năng lượng hạt nhân thành nhiệt rồi thành điện năng.”",
       "en": "Useful language: “A nuclear power plant converts nuclear energy into heat and then into electrical energy.”"
      },
      {
       "vi": "Mẫu câu: “Chất đánh dấu phóng xạ được dùng để … vì …”",
       "en": "Useful language: “Radioactive tracers are used to … because …”"
      },
      {
       "vi": "Mẫu câu: “Một ưu điểm của … là …; một nhược điểm là …”",
       "en": "Useful language: “One advantage of … is …; one disadvantage is …”"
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
     "Listen and repeat: radioactive, tomography, irradiation, sterilization.",
     "Nghe và nhắc lại: radioactive, tomography, irradiation, sterilization."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “xạ trị”?",
     "Từ nào có nghĩa là “xạ trị”?",
     "Radiotherapy."
    ],
    [
     "What is the main component of a nuclear power plant?",
     "Bộ phận chính của nhà máy điện hạt nhân là gì?",
     "The nuclear reactor (lò phản ứng hạt nhân)."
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
     "radioactive",
     "/ˌreɪdiəʊˈæktɪv/",
     "phóng xạ"
    ],
    [
     "tomography",
     "/təˈmɒɡrəfi/",
     "chụp cắt lớp"
    ],
    [
     "irradiation",
     "/ɪˌreɪdiˈeɪʃn/",
     "sự chiếu xạ"
    ],
    [
     "sterilization",
     "/ˌsterəlaɪˈzeɪʃn/",
     "sự tiệt trùng"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (radioactive, tomography, irradiation); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết (các nhóm dùng khi làm phiếu trạm); cuối bài kiểm tra nhanh 5 từ bằng trò chơi ghép thẻ (slide 21: nuclear reactor, radioactive waste, radioactive tracer, radiotherapy, irradiation). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.24 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý thuật ngữ: các slide sau còn dùng “nuclear waste”, “isotope tracer”, “food irradiation” – dùng song song với “radioactive waste”, “radioactive tracer”, “irradiation” của bảng từ, nghĩa như nhau."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Công nghệ hạt nhân có ở đâu quanh ta?",
    "en": "Period 1 · Activity 1. Warm-up: where is nuclear technology around us?"
   },
   "tieu": {
    "vi": "Ô chữ khởi động: ôn Bài 22, 23",
    "en": "Warm-up crossword: review Lessons 22 and 23"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "REACTOR",
      "hang": [
       {
        "dap": "RADIOACTIVITY",
        "vt": 0,
        "goiY": {
         "vi": "Hạt nhân không bền tự phát biến đổi thành hạt nhân khác và phát ra tia phóng xạ (13 chữ cái).",
         "en": "An unstable nucleus changes by itself into another nucleus and gives out rays (13 letters)."
        }
       },
       {
        "dap": "HEAT",
        "vt": 1,
        "goiY": {
         "vi": "Năng lượng từ phản ứng hạt nhân chủ yếu được chuyển thành dạng năng lượng này trước tiên (nhiệt).",
         "en": "The energy from nuclear reactions is mainly turned into this form first (4 letters)."
        }
       },
       {
        "dap": "LEAD",
        "vt": 2,
        "goiY": {
         "vi": "Kim loại thường dùng (cùng bê tông) để chặn tia phóng xạ.",
         "en": "The metal used (with concrete) to block radiation (4 letters)."
        }
       },
       {
        "dap": "REACTION",
        "vt": 3,
        "goiY": {
         "vi": "Quá trình biến đổi hạt nhân này thành hạt nhân khác: phản ứng hạt nhân – nuclear …",
         "en": "A process that changes one nucleus into another: a nuclear … (8 letters)."
        }
       },
       {
        "dap": "RADIATION",
        "vt": 5,
        "goiY": {
         "vi": "Trong y học, người ta khai thác tính chất của tia … (phóng xạ) để chẩn đoán và điều trị bệnh.",
         "en": "In medicine, doctors use the properties of nuclear … to find and treat diseases (9 letters)."
        }
       },
       {
        "dap": "FISSION",
        "vt": 5,
        "goiY": {
         "vi": "Phản ứng trong đó một hạt nhân nặng vỡ thành hai hạt nhân nhẹ hơn (phân hạch).",
         "en": "A reaction in which a heavy nucleus splits into two lighter nuclei (7 letters)."
        }
       },
       {
        "dap": "TURBINE",
        "vt": 2,
        "goiY": {
         "vi": "Hơi nước áp suất cao làm quay thiết bị này, nối với máy phát điện (tua bin).",
         "en": "High-pressure steam turns this machine, which drives the generator (7 letters)."
        }
       }
      ],
      "loiKet": {
       "vi": "REACTOR – lò phản ứng: “trái tim” của nhà máy điện hạt nhân!",
       "en": "REACTOR – the heart of a nuclear power plant!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's warm up with a crossword. There are seven rows.",
     "Khởi động bằng ô chữ nhé. Có bảy hàng ngang."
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
     "REACTOR (lò phản ứng)."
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
     "reactor",
     "/riˈæktə(r)/",
     "lò phản ứng"
    ],
    [
     "fission",
     "/ˈfɪʃn/",
     "phân hạch"
    ],
    [
     "turbine",
     "/ˈtɜːbaɪn/",
     "tua bin"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, 6 câu hỏi khởi động (năng lượng nhiệt, tia phóng xạ, chì – bê tông, phản ứng hạt nhân, phân hạch, phóng xạ) → chuyển thành ô chữ tiếng Anh, thêm hàng TURBINE để ra từ khoá REACTOR. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút) trong tiết 1 – tiết 1 từ 38 lên 42 phút nên không phải cắt; tiết 2 đang 46 phút → trò Hộp quà Domino (slide 19) giảm 5 → 4 phút, tiết 2 còn 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Công nghệ hạt nhân có ở đâu quanh ta?",
    "en": "Period 1 · Activity 1. Warm-up: where is nuclear technology around us?"
   },
   "tieu": {
    "vi": "Tình huống: xây hay đóng cửa nhà máy điện hạt nhân?",
    "en": "Should we build or close nuclear power plants?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nhà máy điện hạt nhân có thể giải quyết vấn đề thiếu hụt năng lượng. Tuy vậy, một số quốc gia phát triển lại dự định đóng cửa các nhà máy điện hạt nhân trong tương lai.",
      "en": "Nuclear power plants can help when there is not enough energy. However, some developed countries plan to close their nuclear power plants in the future."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Nhà máy điện hạt nhân có những ưu điểm và nhược điểm gì? Ghi nhanh 1 ưu điểm và 1 nhược điểm vào giấy nhớ.",
      "en": "**Question:** What are the advantages and disadvantages of nuclear power plants? Write one advantage and one disadvantage on a sticky note."
     }
    }
   ],
   "giang": [
    [
     "Some countries build new nuclear plants. Others close them. Why?",
     "Một số nước xây nhà máy hạt nhân mới. Nước khác lại đóng cửa. Vì sao?"
    ],
    [
     "Write one good point and one bad point. We will check them at the end.",
     "Viết một ưu điểm và một nhược điểm. Cuối bài ta sẽ kiểm tra lại."
    ]
   ],
   "hoiGV": [
    [
     "Give one reason to close a nuclear plant.",
     "Nêu một lí do để đóng cửa nhà máy hạt nhân.",
     "Fear of accidents, nuclear waste, high cost (sợ sự cố, chất thải, chi phí cao)."
    ]
   ],
   "lenh": [
    [
     "Stick your note on the board.",
     "Dán giấy nhớ lên bảng."
    ]
   ],
   "tu": [
    [
     "advantage",
     "/ədˈvɑːntɪdʒ/",
     "ưu điểm"
    ],
    [
     "disadvantage",
     "/ˌdɪsədˈvɑːntɪdʒ/",
     "nhược điểm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide tình huống mở đầu (trùng câu hỏi Mở đầu SGK tr.114: “Nhà máy điện hạt nhân có những ưu điểm và nhược điểm gì?”). Chia bảng hai cột Ưu/Nhược để dán giấy nhớ; dùng lại ở slide vận dụng (tranh biện)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả hoạt động của nhà máy điện hạt nhân",
    "en": "Period 1 · Activity 2.1. How a nuclear power station works"
   },
   "tieu": {
    "vi": "Trạm dừng thú vị: 3 trạm, mỗi trạm 7 phút",
    "en": "Learning stations: 3 stations, 7 minutes each"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Trạm",
        "en": "Station"
       },
       {
        "vi": "Nội dung",
        "en": "Topic"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "Nhà máy điện hạt nhân: cấu tạo, vị trí xây dựng, nguy cơ sự cố, ưu – nhược điểm.",
         "en": "Nuclear power plants: parts, location, accident risks, pros and cons."
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "Y học hạt nhân: chẩn đoán, điều trị, ưu – nhược điểm, tác dụng phụ của xạ trị.",
         "en": "Nuclear medicine: diagnosis, treatment, pros and cons, side effects of radiotherapy."
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "Ứng dụng phóng xạ trong công nghệ sinh học, nông nghiệp, bảo quản thực phẩm, công nghiệp.",
         "en": "Uses of radiation in biotechnology, farming, food preservation and industry."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Hết 7 phút, chuyển phiếu học tập sang trạm kế tiếp. Mỗi nhóm chọn một nội dung để trình bày trước lớp.",
      "en": "After 7 minutes, pass your worksheet to the next station. Each group chooses one topic to present to the class."
     }
    }
   ],
   "giang": [
    [
     "There are three stations. Spend seven minutes at each one.",
     "Có ba trạm. Mỗi trạm các em dừng bảy phút."
    ],
    [
     "When the time is up, move to the next station.",
     "Hết giờ thì chuyển sang trạm tiếp theo."
    ]
   ],
   "lenh": [
    [
     "Group one starts at station one, group two at station two…",
     "Nhóm một bắt đầu ở trạm một, nhóm hai ở trạm hai…"
    ],
    [
     "Time's up! Move to the next station.",
     "Hết giờ! Chuyển sang trạm tiếp theo."
    ]
   ],
   "tu": [
    [
     "station",
     "/ˈsteɪʃn/",
     "trạm"
    ],
    [
     "worksheet",
     "/ˈwɜːkʃiːt/",
     "phiếu học tập"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, “Trạm dừng thú vị” (3 trạm × 7 phút = 21 phút). Nếu lớp đông, mỗi trạm có 2 nhóm; nhóm trình bày xong, thầy chiếu các slide 8–15 để chốt kiến thức (slide 9 là thí nghiệm mô phỏng, có thể chiếu khi chốt Trạm 1). Phần III có thể chốt đầu tiết 2."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả hoạt động của nhà máy điện hạt nhân",
    "en": "Period 1 · Activity 2.1. How a nuclear power station works"
   },
   "tieu": {
    "vi": "Cấu tạo và hoạt động của nhà máy điện hạt nhân",
    "en": "How a nuclear power plant works"
   },
   "khoi": [
    {
     "hinh": "vl12-bai24/nha-may.svg",
     "alt": "Sơ đồ nhà máy điện hạt nhân: lò phản ứng, mạch sơ cấp, lò sinh hơi, tua bin, máy phát điện, bình ngưng, nước làm mát",
     "w": 960,
     "h": 460,
     "chu": {
      "vi": "Năng lượng hạt nhân → nhiệt → hơi nước → cơ năng của tua bin → điện năng.",
      "en": "Nuclear energy → heat → steam → turbine (mechanical energy) → electricity."
     }
    },
    {
     "ds": [
      {
       "vi": "**Lò phản ứng** (bộ phận chính): phản ứng phân hạch dây chuyền **có điều khiển** của ²³⁵U trong các thanh nhiên liệu.",
       "en": "**Reactor** (the main part): a **controlled** chain reaction of ²³⁵U fission in the fuel rods."
      },
      {
       "vi": "**Thanh điều khiển** chứa chất hấp thụ neutron (boron, cadmium) giữ phản ứng không vượt tầm kiểm soát; **chất làm chậm** (thường là nước) làm neutron chậm lại để dễ gây phân hạch.",
       "en": "**Control rods** contain neutron absorbers (boron, cadmium) to keep the reaction under control; a **moderator** (usually water) slows the neutrons so they cause fission more easily."
      },
      {
       "vi": "Chất tải nhiệt sơ cấp qua tâm lò → bộ trao đổi nhiệt (lò sinh hơi) → hơi nước làm quay tua bin và máy phát điện → hơi được làm lạnh ở bình ngưng nhờ nước sông, biển.",
       "en": "The primary coolant flows through the core → the heat exchanger (steam generator) → steam turns the turbine and generator → the steam is cooled in the condenser by river or sea water."
      }
     ]
    }
   ],
   "giang": [
    [
     "The reactor makes heat. The heat makes steam. The steam turns the turbine.",
     "Lò phản ứng tạo nhiệt. Nhiệt tạo hơi nước. Hơi nước làm quay tua bin."
    ],
    [
     "Control rods absorb neutrons, so the chain reaction does not run out of control.",
     "Thanh điều khiển hấp thụ neutron nên phản ứng dây chuyền không vượt tầm kiểm soát."
    ],
    [
     "After the reactor, it works like a normal thermal power plant.",
     "Sau lò phản ứng, nó hoạt động giống một nhà máy nhiệt điện thông thường."
    ]
   ],
   "hoiGV": [
    [
     "What happens if we push the control rods deeper into the core?",
     "Nếu đẩy thanh điều khiển sâu hơn vào tâm lò thì sao?",
     "More neutrons are absorbed, so the reaction slows down (hấp thụ nhiều neutron hơn, phản ứng chậm lại)."
    ],
    [
     "Name the energy changes in the plant.",
     "Kể các quá trình chuyển hoá năng lượng trong nhà máy.",
     "Nuclear → thermal → mechanical → electrical (hạt nhân → nhiệt → cơ → điện)."
    ]
   ],
   "lenh": [
    [
     "Look at the diagram and follow the arrows.",
     "Nhìn sơ đồ và đi theo các mũi tên."
    ],
    [
     "Point to the reactor, the turbine and the generator.",
     "Chỉ vào lò phản ứng, tua bin và máy phát điện."
    ]
   ],
   "tu": [
    [
     "control rod",
     "/kənˈtrəʊl rɒd/",
     "thanh điều khiển"
    ],
    [
     "moderator",
     "/ˈmɒdəreɪtə(r)/",
     "chất làm chậm"
    ],
    [
     "chain reaction",
     "/tʃeɪn riˈækʃn/",
     "phản ứng dây chuyền"
    ],
    [
     "coolant",
     "/ˈkuːlənt/",
     "chất tải nhiệt"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Trạm 1 câu 1 (lò phản ứng, chất tải nhiệt sơ cấp, bộ trao đổi nhiệt, lò sinh hơi, tua bin; tàu ngầm, tàu phá băng) và trang bài học (thanh điều khiển, chất làm chậm). SGK tr.114–115 (mục I). Hình SGK bị mất → vẽ lại sơ đồ lò nước áp lực (đã vẽ lại 13/12/2026: thêm thanh nhiên liệu, nước làm chậm, sửa đầu mũi tên quá to che chữ)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả hoạt động của nhà máy điện hạt nhân",
    "en": "Period 1 · Activity 2.1. How a nuclear power station works"
   },
   "tieu": {
    "vi": "Phản ứng dây chuyền và thanh điều khiển: mô hình và lò phản ứng thật",
    "en": "Chain reactions and control rods: a model and a real reactor"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Lò phản ứng hạt nhân – thanh điều khiển (3D) (Góc Lý Tin)",
       "en": "A nuclear reactor and its control rods (3D) (Góc Lý Tin)"
      },
      "url": "../mo-phong/vl12-lo-phan-ung.html",
      "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
      "kiem": "26/12/2026: tệp mo-phong/vl12-lo-phan-ung.html có trong kho, đã có trong mục Mô phỏng",
      "ds": [
       {
        "vi": "GV bấm ▶ Mở ngay trên slide, cho HS dự đoán trước khi thay đổi từng đại lượng.",
        "en": "T opens the simulation on the slide; Ss predict before each change."
       },
       {
        "vi": "HS nêu nhận xét và đối chiếu với kiến thức vừa học.",
        "en": "Ss describe what they see and compare it with what they have just learnt."
       }
      ]
     }
    },
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Lò phản ứng nghiên cứu TRIGA (Slovenia): rút nhanh thanh điều khiển",
          "en": "A research reactor (JSI TRIGA): a control rod pulled out quickly"
         },
         "yt": "hDN9n9S7_OU",
         "nguon": "YouTube – kênh JSI TRIGA Research Reactor (Viện Jožef Stefan), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “2.5 $ pulse at JSI TRIGA (HD)”, tác giả “JSI TRIGA Research Reactor”",
         "ds": [
          {
           "vi": "Lõi lò nằm sâu dưới bể nước (nước vừa làm mát vừa che chắn tia phóng xạ).",
           "en": "The core sits deep in a pool of water (the water cools it and shields the radiation)."
          },
          {
           "vi": "Dự đoán: rút rất nhanh một thanh điều khiển ra khỏi lõi thì số phân hạch và công suất thay đổi thế nào?",
           "en": "Predict: if one control rod is pulled out very quickly, what happens to the number of fissions and the power?"
          },
          {
           "vi": "Quan sát chớp sáng xanh (bức xạ Cherenkov) rất ngắn: công suất tăng vọt rồi tự giảm. Kết luận: thanh điều khiển hấp thụ neutron, giữ tốc độ phản ứng.",
           "en": "Watch the very short blue flash (Cherenkov light): the power jumps and then falls by itself. Conclusion: control rods absorb neutrons and keep the reaction rate under control."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Lò phản ứng nghiên cứu TRIGA (Slovenia): rút nhanh thanh điều khiển",
          "en": "Góc Lý Tin Real experiments: A research reactor (JSI TRIGA): a control rod pulled out quickly"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/hDN9n9S7_OU",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video hDN9n9S7_OU có trong thi-nghiem-thuc-te.js"
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mô hình phản ứng dây chuyền bằng bẫy chuột và bóng bàn (Harvard)",
          "en": "Mousetrap fission: a model of a chain reaction (Harvard)"
         },
         "yt": "vjqIJW_Qr3c",
         "nguon": "YouTube – kênh Harvard Natural Sciences Lecture Demonstrations, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Mousetrap Fission”, tác giả “Harvard Natural Sciences Lecture Demonstrations”",
         "ds": [
          {
           "vi": "Mỗi bẫy chuột mang bóng bàn là một “hạt nhân”; mỗi quả bóng bay ra là một “neutron”.",
           "en": "Each mousetrap with ping-pong balls is a “nucleus”; each flying ball is a “neutron”."
          },
          {
           "vi": "Hỏi trước khi xem: thả một quả bóng vào thì chuyện gì xảy ra? Vì sao số bẫy bật tăng rất nhanh?",
           "en": "Ask before watching: what happens when one ball is dropped in? Why does the number of traps going off grow so fast?"
          },
          {
           "vi": "Kết luận: mỗi phân hạch sinh ra 2–3 neutron → phản ứng dây chuyền; trong lò phải giữ trung bình đúng 1 neutron gây phân hạch tiếp.",
           "en": "Conclusion: each fission gives 2–3 neutrons → a chain reaction; in a reactor, on average exactly one neutron must cause the next fission."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Mô hình phản ứng dây chuyền bằng bẫy chuột và bóng bàn (Harvard)",
          "en": "Góc Lý Tin Real experiments: Mousetrap fission: a model of a chain reaction (Harvard)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/vjqIJW_Qr3c",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video vjqIJW_Qr3c có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's see how a chain reaction grows and how we control it.",
     "Cùng xem phản ứng dây chuyền phát triển thế nào và ta điều khiển nó ra sao."
    ],
    [
     "In the reactor video, a control rod is pulled out very quickly. Watch the blue flash.",
     "Trong video lò phản ứng, một thanh điều khiển bị rút ra rất nhanh. Quan sát chớp sáng xanh."
    ],
    [
     "In the video, one ball sets off one trap, and that trap throws out more balls.",
     "Trong video, một quả bóng làm bật một bẫy, và bẫy đó bắn ra thêm nhiều bóng."
    ],
    [
     "A reactor keeps the chain reaction steady. A bomb lets it run out of control.",
     "Lò phản ứng giữ phản ứng dây chuyền ổn định. Bom để nó vượt khỏi tầm kiểm soát."
    ]
   ],
   "hoiGV": [
    [
     "What happens when the control rod is pulled out?",
     "Khi rút thanh điều khiển ra thì sao?",
     "Fewer neutrons are absorbed, so there are more fissions and more power (ít neutron bị hấp thụ hơn, phân hạch và công suất tăng)."
    ],
    [
     "What does each flying ball stand for in the video?",
     "Mỗi quả bóng bay ra trong video tượng trưng cho gì?",
     "A neutron from a fission (một neutron sinh ra từ phân hạch)."
    ],
    [
     "What is the difference between a reactor and an atomic bomb?",
     "Lò phản ứng và bom nguyên tử khác nhau thế nào?",
     "A reactor keeps the chain reaction controlled (k = 1); a bomb does not (k > 1) (lò có điều khiển, bom thì không)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully. I will play it again in slow motion.",
     "Quan sát kĩ. Thầy sẽ chiếu lại chậm."
    ]
   ],
   "tu": [
    [
     "pulse",
     "/pʌls/",
     "xung (công suất tăng vọt rất ngắn)"
    ],
    [
     "neutron",
     "/ˈnjuːtrɒn/",
     "neutron"
    ],
    [
     "absorb",
     "/əbˈzɔːb/",
     "hấp thụ"
    ],
    [
     "out of control",
     "/aʊt əv kənˈtrəʊl/",
     "vượt tầm kiểm soát"
    ]
   ],
   "meo": "Slide thêm (13/12/2026) minh hoạ bộ phận chính của nhà máy điện hạt nhân (Phụ lục I: vai trò, an toàn vận hành; SGK tr.114–115). Không có mô phỏng phân hạch miễn phí trên các nền tảng được phép (PhET “Nuclear Fission” chỉ còn bản Java cũ) → dùng 2 video thật: mô hình bẫy chuột (Harvard) và lò nghiên cứu TRIGA thật. Bấm “▶ Mở ngay trên slide”. Video TRIGA chỉ vài giây chớp sáng: chiếu 2 lần. Ánh sáng xanh là bức xạ Cherenkov (electron rất nhanh trong nước) – chỉ giới thiệu, không phải nội dung SGK. Lò TRIGA là lò nghiên cứu, an toàn nhờ thiết kế tự giảm công suất khi nóng lên. Hệ số nhân neutron k chỉ nêu miệng (Bài 22). Không có mạng: dùng sơ đồ slide 8 và hỏi miệng. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả hoạt động của nhà máy điện hạt nhân",
    "en": "Period 1 · Activity 2.1. How a nuclear power station works"
   },
   "tieu": {
    "vi": "Vì sao xây cạnh sông, biển? Nguy cơ khi có sự cố",
    "en": "Why near rivers and seas? Risks of an accident"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Gần sông, hồ, biển vì:** cần rất nhiều nước để tạo hơi và nhất là để **làm mát** (năng lượng toả ra rất lớn); nước biển dồi dào, nhiệt độ thấp.",
         "en": "**Near rivers, lakes or the sea because:** the plant needs a lot of water to make steam and above all for **cooling** (huge amounts of heat); sea water is plentiful and cool."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Nếu có sự cố (rò rỉ phóng xạ):**",
         "en": "**If there is an accident (radiation leak):**"
        }
       },
       {
        "ds": [
         {
          "vi": "Chất phóng xạ lan trong không khí, nước, đất; ô nhiễm lâu dài.",
          "en": "Radioactive material spreads in the air, water and soil; long-lasting pollution."
         },
         {
          "vi": "Bỏng phóng xạ, ung thư (tuyến giáp, máu…), đột biến gen.",
          "en": "Radiation burns, cancers (thyroid, blood…), gene mutations."
         },
         {
          "vi": "Hệ sinh thái bị tổn hại hàng chục năm.",
          "en": "Ecosystems are damaged for decades."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "Hai sự cố nghiêm trọng: **Chernobyl (1986)** và **Fukushima (2011, sau động đất và sóng thần)**.",
      "en": "Two serious accidents: **Chernobyl (1986)** and **Fukushima (2011, after an earthquake and a tsunami)**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lí do chính khiến nhà máy điện hạt nhân thường được xây cạnh sông, biển là",
       "en": "The main reason nuclear power plants are built near rivers or the sea is"
      },
      "chon": [
       {
        "vi": "dòng nước sông làm quay tua bin.",
        "en": "the river current turns the turbine."
       },
       {
        "vi": "cần lượng nước rất lớn để làm mát.",
        "en": "they need a very large amount of cooling water."
       },
       {
        "vi": "để đổ chất thải phóng xạ ra biển.",
        "en": "to dump radioactive waste into the sea."
       },
       {
        "vi": "nước biển làm tăng tốc phản ứng.",
        "en": "sea water speeds up the reaction."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Cần rất nhiều nước làm mát (bình ngưng, làm mát khẩn cấp khi có sự cố). Tua bin quay nhờ hơi nước, không nhờ dòng sông; chất thải phóng xạ không được đổ ra môi trường.",
       "en": "They need a lot of cooling water (the condenser, emergency cooling). Steam, not the river, turns the turbine; radioactive waste must never be dumped into the environment."
      }
     }
    }
   ],
   "giang": [
    [
     "A nuclear plant needs huge amounts of cooling water.",
     "Nhà máy hạt nhân cần lượng nước làm mát rất lớn."
    ],
    [
     "An accident can spread radioactive material over a large area.",
     "Một sự cố có thể làm chất phóng xạ lan ra vùng rộng lớn."
    ],
    [
     "That is why safety is the first rule.",
     "Vì vậy an toàn là nguyên tắc số một."
    ]
   ],
   "hoiGV": [
    [
     "Why is iodine-131 from an accident dangerous for the thyroid?",
     "Vì sao iodine-131 thoát ra từ sự cố nguy hiểm cho tuyến giáp?",
     "The thyroid collects iodine (tuyến giáp hấp thụ iodine)."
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
     "cooling water",
     "/ˈkuːlɪŋ ˈwɔːtə(r)/",
     "nước làm mát"
    ],
    [
     "leak",
     "/liːk/",
     "rò rỉ"
    ],
    [
     "accident",
     "/ˈæksɪdənt/",
     "sự cố, tai nạn"
    ],
    [
     "ecosystem",
     "/ˈiːkəʊsɪstəm/",
     "hệ sinh thái"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Trạm 1 câu 2, 3 (4 nhóm nguy cơ: phóng xạ, ô nhiễm không khí, sức khoẻ, môi trường lâu dài) – rút gọn. Ứng với Câu hỏi 1, 2 SGK tr.116 (lời giải SGK còn nêu: nước để làm mát khẩn cấp, thuận tiện vận chuyển thiết bị – là lí do phụ). Hai sự cố lấy từ trang bài học. Không đưa số liệu thương vong."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả hoạt động của nhà máy điện hạt nhân",
    "en": "Period 1 · Activity 2.1. How a nuclear power station works"
   },
   "tieu": {
    "vi": "Ưu điểm, nhược điểm và vai trò với khí hậu",
    "en": "Pros, cons and the climate"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ưu điểm",
        "en": "Advantages"
       },
       {
        "vi": "Nhược điểm",
        "en": "Disadvantages"
       }
      ],
      "hang": [
       [
        {
         "vi": "Không thải CO₂, CO… khi vận hành → giảm phát thải khí nhà kính.",
         "en": "No CO₂ or CO while running → fewer greenhouse gases."
        },
        {
         "vi": "Xử lí, lưu giữ chất thải hạt nhân phức tạp, tốn kém, rất lâu dài.",
         "en": "Nuclear waste is hard and costly to treat and must be stored for a very long time."
        }
       ],
       [
        {
         "vi": "Lượng nhiên liệu nhỏ cho điện năng rất lớn; công suất lớn, ổn định.",
         "en": "A little fuel gives a lot of energy; large and steady power."
        },
        {
         "vi": "Sự cố, rò rỉ phóng xạ gây hậu quả nghiêm trọng.",
         "en": "Accidents and leaks have serious effects."
        }
       ],
       [
        {
         "vi": "Hoạt động lâu dài, không cần bổ sung nhiên liệu thường xuyên.",
         "en": "Runs for a long time without refuelling often."
        },
        {
         "vi": "Chi phí xây dựng cao; công chúng còn lo ngại.",
         "en": "High building cost; many people still worry about it."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Ước tính:** 1 kg ²³⁵U phân hạch hết (khoảng 200 MeV mỗi phân hạch) toả ≈ 8,2·10¹³ J – bằng năng lượng đốt khoảng **2 800 tấn than**. Nhà máy 1 000 MW điện (hiệu suất 33%) chỉ dùng ≈ 3,2 kg ²³⁵U mỗi ngày.",
      "en": "**Estimate:** 1 kg of ²³⁵U fully fissioned (about 200 MeV per fission) gives ≈ 8.2 × 10¹³ J – the same as burning about **2 800 tonnes of coal**. A 1 000 MW electric plant (33% efficient) uses only ≈ 3.2 kg of ²³⁵U per day."
     }
    }
   ],
   "giang": [
    [
     "Nuclear power does not give out carbon dioxide while it runs.",
     "Điện hạt nhân không thải khí carbon dioxide khi vận hành."
    ],
    [
     "So it can help us fight climate change.",
     "Vì vậy nó có thể giúp ứng phó biến đổi khí hậu."
    ],
    [
     "But nuclear waste and safety are big challenges.",
     "Nhưng chất thải hạt nhân và an toàn là thách thức lớn."
    ]
   ],
   "hoiGV": [
    [
     "How can nuclear power help fight climate change?",
     "Điện hạt nhân giúp ứng phó biến đổi khí hậu thế nào?",
     "It can replace coal power, so less CO₂ (thay điện than, giảm CO₂)."
    ],
    [
     "Check: 1 kg of ²³⁵U has how many nuclei?",
     "Kiểm tra: 1 kg ²³⁵U có bao nhiêu hạt nhân?",
     "1000/235 × 6.02 × 10²³ ≈ 2.56 × 10²⁴."
    ]
   ],
   "lenh": [
    [
     "Use your calculator and check the number of nuclei.",
     "Dùng máy tính cầm tay kiểm tra số hạt nhân."
    ]
   ],
   "tu": [
    [
     "greenhouse gas",
     "/ˈɡriːnhaʊs ɡæs/",
     "khí nhà kính"
    ],
    [
     "fuel",
     "/ˈfjuːəl/",
     "nhiên liệu"
    ],
    [
     "emission",
     "/iˈmɪʃn/",
     "sự phát thải"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Trạm 1 câu 4 và sơ đồ tổng kết. Phần ước tính do người soạn tính (N = 2,56·10²⁴; E = N · 200 MeV · 1,6·10⁻¹³ J/MeV ≈ 8,2·10¹³ J; than lấy 2,9·10⁷ J/kg) – liên hệ Bài 22. Ứng với Hoạt động SGK tr.116 (vai trò, ưu – nhược điểm, cơ hội phát triển). Đã kiểm tra lại 13/12/2026: 1000/235·6,022·10²³ = 2,563·10²⁴; ·200·1,602·10⁻¹³ = 8,21·10¹³ J; /2,9·10⁷ ≈ 2 830 t; 3 030 MW nhiệt·86 400 s = 2,62·10¹⁴ J/ngày → 3,19 kg ²³⁵U."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Nêu ứng dụng của công nghệ hạt nhân trong y học và sản xuất",
    "en": "Period 1 · Activity 2.2. Nuclear technology in medicine and industry"
   },
   "tieu": {
    "vi": "Chẩn đoán và điều trị bằng đồng vị phóng xạ",
    "en": "Diagnosis and treatment with radioactive isotopes"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**1. Chẩn đoán:** đưa đồng vị phóng xạ vào cơ thể qua **dược chất phóng xạ**; thiết bị ghi tia phóng xạ kết hợp máy vi tính theo dõi đường đi, nơi tập trung của dược chất → chụp ảnh cắt lớp cơ quan bên trong.",
         "en": "**1. Diagnosis:** radioactive isotopes enter the body in a **radioactive drug**; detectors and a computer follow where the drug goes and collects → cross-section pictures of organs."
        }
       },
       {
        "p": {
         "vi": "Dùng đồng vị phát tia γ (đâm xuyên mạnh, ra được ngoài cơ thể tới đầu dò), chu kì bán rã ngắn: ví dụ ⁹⁹ᵐTc (T ≈ 6 giờ).",
         "en": "Isotopes that give out γ rays (they get out of the body to the detector) and have a short half-life: e.g. ⁹⁹ᵐTc (T ≈ 6 h)."
        }
       },
       {
        "hinh": "vl12-bai24/chup-anh-gamma.svg",
        "alt": "Sơ đồ chụp ảnh phóng xạ: dược chất phóng xạ tập trung ở cơ quan, tia gamma ra khỏi cơ thể tới đầu dò, máy tính dựng ảnh",
        "w": 900,
        "h": 420,
        "chu": {
         "vi": "Dược chất phóng xạ → cơ quan → tia γ → đầu dò → máy tính dựng ảnh.",
         "en": "Radioactive drug → organ → γ rays → detector → computer image."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**2. Điều trị:** bệnh nhân uống hoặc tiêm dược chất phóng xạ (ví dụ ¹³¹I điều trị bệnh tuyến giáp; thuốc chứa ²²³Ra, ¹⁷⁷Lu điều trị ung thư); tế bào ung thư chết khi hấp thụ tia phóng xạ.",
         "en": "**2. Treatment:** patients swallow or are injected with a radioactive drug (e.g. ¹³¹I for thyroid disease; drugs with ²²³Ra or ¹⁷⁷Lu for cancer); cancer cells die when they absorb the radiation."
        }
       },
       {
        "p": {
         "vi": "**Máy xạ trị** chiếu chùm tia từ ngoài vào khối u; **dao mổ gamma** hội tụ nhiều chùm tia γ (nguồn ⁶⁰Co) vào khối u trong não.",
         "en": "**Radiotherapy machines** aim beams at a tumour from outside; the **gamma knife** focuses many γ beams (from ⁶⁰Co) on a brain tumour."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Tác dụng phụ của xạ trị:** tia cũng làm tổn thương tế bào lành quanh khối u → mệt mỏi, kích ứng da, buồn nôn, rụng tóc (nếu chiếu vùng đầu)… Bác sĩ tập trung chùm tia vào khối u để giảm tác hại.",
      "en": "**Side effects of radiotherapy:** the rays also harm healthy cells near the tumour → tiredness, sore skin, sickness, hair loss (if the head is treated)… Doctors focus the beams on the tumour to reduce harm."
     }
    }
   ],
   "giang": [
    [
     "Doctors put a small amount of a radioactive drug into the body.",
     "Bác sĩ đưa một lượng nhỏ dược chất phóng xạ vào cơ thể."
    ],
    [
     "Gamma rays come out of the body, and a camera with a computer makes a picture.",
     "Tia gamma đi ra khỏi cơ thể, máy ghi và máy tính dựng thành ảnh."
    ],
    [
     "Radiation can also kill cancer cells.",
     "Tia phóng xạ cũng có thể tiêu diệt tế bào ung thư."
    ]
   ],
   "hoiGV": [
    [
     "Why do doctors use γ emitters, not α emitters, for pictures?",
     "Vì sao chụp ảnh dùng chất phát γ mà không dùng chất phát α?",
     "α cannot get out of the body; γ can (α không ra khỏi cơ thể, γ thì ra được)."
    ],
    [
     "Does radiotherapy harm healthy cells?",
     "Xạ trị có làm hại tế bào lành không?",
     "Yes, a little; doctors focus the beam (có, nên phải tập trung chùm tia)."
    ]
   ],
   "lenh": [
    [
     "Group two, present your station, please.",
     "Mời nhóm hai trình bày trạm của mình."
    ]
   ],
   "tu": [
    [
     "diagnosis",
     "/ˌdaɪəɡˈnəʊsɪs/",
     "chẩn đoán"
    ],
    [
     "tumour",
     "/ˈtjuːmə(r)/",
     "khối u"
    ],
    [
     "gamma knife",
     "/ˈɡæmə naɪf/",
     "dao mổ gamma"
    ],
    [
     "side effect",
     "/ˈsaɪd ɪfekt/",
     "tác dụng phụ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, Trạm 2 (câu 1, 2, 4, 5) và slide tổng kết “Y học hạt nhân”. Đã sửa: đáp án gốc câu 1 mô tả tia đi xuyên qua xương theo mật độ (đó là chụp X-quang/CT) → viết lại đúng nguyên lí y học hạt nhân; bỏ “chụp X-quang” khỏi vai trò y học hạt nhân. Ứng với Hoạt động và Câu hỏi SGK tr.117 (“Tại sao dùng tia gamma trong chụp ảnh phóng xạ cắt lớp?”; “Tia phóng xạ có tác động lên tế bào khoẻ mạnh không?”). Ví dụ ²²³Ra, ¹⁷⁷Lu theo phần lí thuyết SGK (loigiaihay.com). Hình chup-anh-gamma.svg tự vẽ (sơ đồ nguyên lí, không phải hình SGK)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Nêu ứng dụng của công nghệ hạt nhân trong y học và sản xuất",
    "en": "Period 1 · Activity 2.2. Nuclear technology in medicine and industry"
   },
   "tieu": {
    "vi": "Đánh giá y học hạt nhân",
    "en": "Judging nuclear medicine"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ưu điểm",
        "en": "Advantages"
       },
       {
        "vi": "Nhược điểm",
        "en": "Disadvantages"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chẩn đoán nhanh, chính xác cao.",
         "en": "Fast and very accurate diagnosis."
        },
        {
         "vi": "Tia phóng xạ nguy hiểm: cần quy trình an toàn nghiêm ngặt.",
         "en": "Radiation is dangerous: strict safety procedures are needed."
        }
       ],
       [
        {
         "vi": "Chữa được một số bệnh nguy hiểm, kéo dài tuổi thọ bệnh nhân ung thư.",
         "en": "Treats some serious diseases and helps cancer patients live longer."
        },
        {
         "vi": "Máy móc đắt tiền.",
         "en": "Expensive machines."
        }
       ],
       [
        {
         "vi": "Phẫu thuật hiện đại không cần mở hộp sọ (dao mổ gamma).",
         "en": "Modern surgery without opening the skull (gamma knife)."
        },
        {
         "vi": "Đòi hỏi bác sĩ, kĩ thuật viên tay nghề cao.",
         "en": "Needs highly skilled doctors and technicians."
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đồng vị dùng để chụp ảnh trong cơ thể nên có chu kì bán rã",
       "en": "An isotope for body scans should have a half-life that is"
      },
      "chon": [
       {
        "vi": "rất dài (hàng nghìn năm).",
        "en": "very long (thousands of years)."
       },
       {
        "vi": "ngắn (vài giờ) – đủ để chụp, rồi nhanh chóng hết phóng xạ.",
        "en": "short (a few hours) – long enough to scan, then it quickly stops being radioactive."
       },
       {
        "vi": "bằng 0.",
        "en": "zero."
       },
       {
        "vi": "càng dài càng tốt để chụp nhiều lần.",
        "en": "as long as possible to scan many times."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "T ngắn: đủ thời gian chụp nhưng liều chiếu cho bệnh nhân nhỏ (liên hệ ¹⁸F, ⁹⁹ᵐTc ở Bài 23).",
       "en": "A short T gives enough time to scan but a small dose for the patient (see ¹⁸F, ⁹⁹ᵐTc in Lesson 23)."
      }
     }
    }
   ],
   "giang": [
    [
     "Nuclear medicine saves many lives, but it needs strict safety rules.",
     "Y học hạt nhân cứu sống nhiều người nhưng cần quy tắc an toàn nghiêm ngặt."
    ],
    [
     "A short half-life keeps the patient's dose small.",
     "Chu kì bán rã ngắn giúp liều chiếu cho bệnh nhân nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "Who should check the dose before treatment?",
     "Ai phải kiểm tra liều trước khi điều trị?",
     "Doctors and medical physicists (bác sĩ, kĩ sư vật lí y khoa)."
    ]
   ],
   "lenh": [
    [
     "Choose A, B, C or D. Hold up your card.",
     "Chọn A, B, C hoặc D. Giơ thẻ lên."
    ]
   ],
   "tu": [
    [
     "accurate",
     "/ˈækjərət/",
     "chính xác"
    ],
    [
     "technician",
     "/tekˈnɪʃn/",
     "kĩ thuật viên"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Trạm 2 câu 3 (ưu, nhược điểm và cơ hội phát triển) – Hoạt động SGK tr.117. Đầu tiết 2 (nếu tiết 1 còn giờ thì dạy luôn)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Nêu ứng dụng của công nghệ hạt nhân trong y học và sản xuất",
    "en": "Period 1 · Activity 2.2. Nuclear technology in medicine and industry"
   },
   "tieu": {
    "vi": "Công nghệ sinh học, nông nghiệp, bảo quản thực phẩm (và công nghiệp, nghiên cứu)",
    "en": "Biotechnology, farming, food preservation (and industry, research)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Lĩnh vực",
        "en": "Field"
       },
       {
        "vi": "Ứng dụng",
        "en": "Use"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nông nghiệp, công nghệ sinh học",
         "en": "Farming, biotechnology"
        },
        {
         "vi": "Chiếu xạ gây đột biến để chọn tạo giống cây trồng năng suất cao, kháng sâu bệnh, chịu hạn mặn, quả trái mùa, quả không hạt; đánh dấu đồng vị theo dõi sự hấp thụ phân bón, chất dinh dưỡng; nghiên cứu chu trình vật chất, ô nhiễm trong hệ sinh thái.",
         "en": "Radiation causes mutations to breed high-yield, pest-resistant, drought- and salt-tolerant crops, out-of-season or seedless fruit; isotope tracers follow how plants take in fertiliser and nutrients; studying cycles and pollution in ecosystems."
        }
       ],
       [
        {
         "vi": "Bảo quản thực phẩm",
         "en": "Food preservation"
        },
        {
         "vi": "Chiếu xạ (tia γ, chùm electron) diệt vi khuẩn, nấm mốc, côn trùng; chống nảy mầm (khoai tây, hành…); kéo dài thời hạn sử dụng.",
         "en": "Irradiation (γ rays, electron beams) kills bacteria, moulds and insects; stops sprouting (potatoes, onions…); food lasts longer."
        }
       ],
       [
        {
         "vi": "Công nghiệp",
         "en": "Industry"
        },
        {
         "vi": "Chụp ảnh bằng tia γ để kiểm tra khuyết tật kim loại, mối hàn, đường ống; tiệt trùng dụng cụ y tế.",
         "en": "γ-ray pictures to check metal, welds and pipes for faults; sterilising medical tools."
        }
       ],
       [
        {
         "vi": "Nghiên cứu khoa học",
         "en": "Scientific research"
        },
        {
         "vi": "Nghiên cứu cấu trúc hạt nhân; xác định tuổi cổ vật, đá bằng định luật phóng xạ.",
         "en": "Studying nuclei; dating old objects and rocks with the decay law."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Lưu ý:** thực phẩm chiếu xạ đúng liều cho phép **không trở thành chất phóng xạ**; nên chọn sản phẩm được cấp phép, có nhãn ghi rõ đã chiếu xạ. Giống đột biến do chiếu xạ khác với thực phẩm biến đổi gen (kĩ thuật di truyền).",
      "en": "**Note:** food irradiated at the allowed dose **does not become radioactive**; choose licensed products that are labelled as irradiated. Mutant crops from irradiation are different from genetically modified (GM) food."
     }
    }
   ],
   "giang": [
    [
     "Radiation helps farmers to breed better crops.",
     "Tia phóng xạ giúp nhà nông chọn tạo giống cây tốt hơn."
    ],
    [
     "Irradiation kills bacteria in food, but the food does not become radioactive.",
     "Chiếu xạ diệt vi khuẩn trong thực phẩm, nhưng thực phẩm không trở thành chất phóng xạ."
    ],
    [
     "Factories use gamma rays to find cracks inside metal.",
     "Nhà máy dùng tia gamma để tìm vết nứt bên trong kim loại."
    ]
   ],
   "hoiGV": [
    [
     "Does irradiated food give out radiation?",
     "Thực phẩm chiếu xạ có phát ra tia phóng xạ không?",
     "No, not at the allowed dose (không, nếu đúng liều cho phép)."
    ],
    [
     "What should you look for on the label?",
     "Em nên xem gì trên nhãn?",
     "The irradiation mark and the licence (dấu hiệu đã chiếu xạ, giấy phép)."
    ]
   ],
   "lenh": [
    [
     "Group three, tell us about your station.",
     "Mời nhóm ba trình bày trạm của mình."
    ]
   ],
   "tu": [
    [
     "irradiation",
     "/ɪˌreɪdiˈeɪʃn/",
     "sự chiếu xạ"
    ],
    [
     "tracer",
     "/ˈtreɪsə(r)/",
     "chất đánh dấu"
    ],
    [
     "sprout",
     "/spraʊt/",
     "nảy mầm"
    ],
    [
     "sterilise",
     "/ˈsterəlaɪz/",
     "tiệt trùng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Trạm 3 câu 1–3 và sơ đồ tổng kết; bổ sung công nghiệp, nghiên cứu theo Phụ lục I và trang bài học. Đã sửa ý gốc “thực phẩm có thể bị nhiễm phóng xạ” và “tạo thực phẩm đột biến gene” (xem chú thích đầu tệp). Tên mục III theo SGK tr.118 (“Ứng dụng của phóng xạ hạt nhân trong công nghệ sinh học và trong bảo quản thực phẩm”), Hoạt động 1, 2 tr.118; công nghiệp, nghiên cứu là phần mở rộng theo Phụ lục I."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Thảo luận, đánh giá vai trò của công nghiệp hạt nhân",
    "en": "Period 2 · Activity 2.3. Discussing the role of the nuclear industry"
   },
   "tieu": {
    "vi": "Thách thức: chất thải hạt nhân và an toàn vận hành",
    "en": "Challenges: nuclear waste and safe operation"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Nhiên liệu đã qua sử dụng có tính phóng xạ rất mạnh, chứa đồng vị có chu kì bán rã dài (⁹⁰Sr, ¹³⁷Cs khoảng 30 năm; một số đồng vị hàng nghìn năm trở lên).",
          "en": "Used fuel is very radioactive and contains isotopes with long half-lives (⁹⁰Sr and ¹³⁷Cs about 30 years; some isotopes thousands of years or more)."
         },
         {
          "vi": "Vì vậy vật liệu, kho chứa chất thải phải **rất bền**, che chắn tốt và cách li với nguồn nước trong thời gian rất dài.",
          "en": "So waste containers and stores must be **very durable**, well shielded and kept away from water for a very long time."
         },
         {
          "vi": "An toàn vận hành: nhiều lớp bảo vệ, hệ thống làm mát dự phòng, đào tạo người vận hành, giám sát phóng xạ liên tục.",
          "en": "Safe operation: many layers of protection, backup cooling, trained operators and constant radiation monitoring."
         }
        ]
       },
       {
        "p": {
         "vi": "**Tính nhanh:** ¹³⁷Cs có T ≈ 30 năm. Sau 300 năm (10T) còn 2⁻¹⁰ = 1/1024 ≈ 0,1% lượng ban đầu – vẫn phải quản lí cẩn thận.",
         "en": "**Quick check:** ¹³⁷Cs has T ≈ 30 years. After 300 years (10T), 2⁻¹⁰ = 1/1024 ≈ 0.1% is left – it still needs careful management."
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai24/cs137-con-lai.svg",
        "alt": "Biểu đồ cột lượng caesium-137 còn lại: 100%, 50%, 25%, 12,5%, 6,25%, 3,1% sau 0, 30, 60, 90, 120, 150 năm; còn 0,1% sau 300 năm",
        "w": 760,
        "h": 420,
        "chu": {
         "vi": "Sau mỗi chu kì bán rã (30 năm), lượng ¹³⁷Cs còn một nửa.",
         "en": "After each half-life (30 years), half of the ¹³⁷Cs is left."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật liệu chứa chất thải hạt nhân cần có độ bền rất cao vì",
       "en": "Containers for nuclear waste must be very durable because"
      },
      "chon": [
       {
        "vi": "chất thải rất nặng.",
        "en": "the waste is very heavy."
       },
       {
        "vi": "chu kì bán rã của một số đồng vị trong nhiên liệu đã sử dụng rất lớn.",
        "en": "some isotopes in used fuel have very long half-lives."
       },
       {
        "vi": "chất thải có thể phát nổ như bom.",
        "en": "the waste can explode like a bomb."
       },
       {
        "vi": "chất thải sẽ hết phóng xạ sau vài ngày.",
        "en": "the waste stops being radioactive after a few days."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Một số đồng vị có chu kì bán rã rất lớn nên chất thải phóng xạ trong thời gian rất dài.",
       "en": "Some isotopes have very long half-lives, so the waste stays radioactive for a very long time."
      }
     }
    }
   ],
   "giang": [
    [
     "Used fuel stays radioactive for a very long time.",
     "Nhiên liệu đã dùng giữ tính phóng xạ trong thời gian rất dài."
    ],
    [
     "After ten half-lives, about one thousandth is left.",
     "Sau mười chu kì bán rã, còn khoảng một phần nghìn."
    ],
    [
     "So we need strong containers and safe stores far from water.",
     "Vì vậy cần thùng chứa bền và kho an toàn, cách xa nguồn nước."
    ]
   ],
   "hoiGV": [
    [
     "Which safety rule from Lesson 23 do waste stores use?",
     "Kho chất thải áp dụng nguyên tắc an toàn nào của Bài 23?",
     "Shielding (che chắn)."
    ]
   ],
   "lenh": [
    [
     "Read the graph: how much is left after 60 years?",
     "Đọc đồ thị: sau 60 năm còn lại bao nhiêu?"
    ]
   ],
   "tu": [
    [
     "nuclear waste",
     "/ˈnjuːkliə weɪst/",
     "chất thải hạt nhân"
    ],
    [
     "used fuel",
     "/juːzd ˈfjuːəl/",
     "nhiên liệu đã qua sử dụng"
    ],
    [
     "durable",
     "/ˈdjʊərəbl/",
     "bền"
    ],
    [
     "monitoring",
     "/ˈmɒnɪtərɪŋ/",
     "giám sát"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở · Kĩ thuật: giao nhiệm vụ bằng phiếu học tập, đặt câu hỏi. — Theo PowerPoint của thầy, Trạm 1 câu 4 (nhược điểm), các cặp Domino “vật liệu chứa chất thải… độ bền rất cao vì chu kì bán rã… rất lớn” và trang bài học (⁹⁰Sr, ¹³⁷Cs khoảng 30 năm). Phép tính 2⁻¹⁰ do người soạn thêm để nối với Bài 23. SGK đặt ý chất thải trong mục I (tr.115–116); tách thành slide riêng theo yêu cầu “thách thức” của Phụ lục I. Hình cs137-con-lai.svg tự vẽ (100% → 3,1% sau 5T; 0,1% sau 10T)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Tìm kiếm, đánh giá và cùng viết báo cáo (1.1, 1.2.NC1b; 2.4.NC1a; 3.1.NC1b)",
    "en": "Search, judge and write a report together (1.1, 1.2.NC1b; 2.4.NC1a; 3.1.NC1b)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tìm kiếm (1.1.NC1b):** dùng từ khoá chính xác và toán tử: `\"y học hạt nhân\" ứng dụng`, `site:gov.vn điện hạt nhân`, `site:iaea.org food irradiation`, `filetype:pdf`. Lọc theo thời gian (tin mới).",
       "en": "**Search (1.1.NC1b):** use exact keywords and operators: `\"nuclear medicine\" uses`, `site:gov.vn`, `site:iaea.org food irradiation`, `filetype:pdf`. Filter by date (recent news)."
      },
      {
       "vi": "**Đánh giá (1.2.NC1b):** ai viết (cơ quan nhà nước, tổ chức khoa học, báo, mạng xã hội)? Có số liệu, nguồn, ngày? Bài chỉ nói lợi ích hay chỉ nói tác hại? So sánh ít nhất 2 nguồn.",
       "en": "**Judge (1.2.NC1b):** who wrote it (government, science body, newspaper, social media)? Are there data, sources, a date? Does it show only benefits or only harm? Compare at least 2 sources."
      },
      {
       "vi": "**Cộng tác (2.4.NC1a):** nhóm dùng một tệp Google Docs hoặc bảng Padlet chung: mỗi bạn một mục (điện năng, y tế, nông nghiệp, chất thải), ghi nguồn, góp ý bằng bình luận.",
       "en": "**Collaborate (2.4.NC1a):** the group shares one Google Doc or Padlet board: each person writes one part (power, medicine, farming, waste), adds sources and comments on others' work."
      },
      {
       "vi": "**Sản phẩm (3.1.NC1b):** infographic hoặc bài trình chiếu “Nhà máy điện hạt nhân vận hành an toàn như thế nào?” (theo sơ đồ slide 8 và các lớp bảo vệ).",
       "en": "**Product (3.1.NC1b):** an infographic or slides: “How does a nuclear power plant run safely?” (use the diagram on slide 8 and the layers of protection)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Không có mạng trong lớp: thầy phát sẵn 2–3 đoạn trích (một bài báo, một tài liệu khoa học, một bài mạng xã hội) để nhóm đánh giá; phần tìm kiếm làm ở nhà.",
      "en": "No internet in class: the teacher gives out 2–3 printed extracts (a news article, a science text, a social media post) for groups to judge; do the searching at home."
     }
    }
   ],
   "giang": [
    [
     "Use exact keywords and the site operator to find reliable pages.",
     "Dùng từ khoá chính xác và toán tử site để tìm trang đáng tin cậy."
    ],
    [
     "Always compare two or more sources.",
     "Luôn so sánh hai nguồn trở lên."
    ],
    [
     "Write your report together in one shared document.",
     "Cùng viết báo cáo trong một tài liệu chung."
    ]
   ],
   "hoiGV": [
    [
     "A post says “nuclear power is 100% safe”. Is it objective?",
     "Một bài đăng viết “điện hạt nhân an toàn 100%”. Có khách quan không?",
     "No, no technology is 100% safe; look for data (không, cần số liệu)."
    ]
   ],
   "lenh": [
    [
     "Share the link to your group document with me.",
     "Chia sẻ đường dẫn tài liệu nhóm cho thầy/cô."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ],
    [
     "shared document",
     "/ʃeəd ˈdɒkjumənt/",
     "tài liệu chung"
    ]
   ],
   "meo": "Hoạt động năng lực số 1.1.NC1b, 1.2.NC1b, 2.4.NC1a, 3.1.NC1b (Phụ lục I/III), không có trong PowerPoint. Toán tử site:, filetype: dùng được trên Google. Học sinh không cần mở liên kết trong lớp."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Thảo luận, đánh giá vai trò của công nghiệp hạt nhân",
    "en": "Period 2 · Activity 2.3. Discussing the role of the nuclear industry"
   },
   "tieu": {
    "vi": "AI trong nhà máy điện hạt nhân: giúp gì, ai quyết định?",
    "en": "AI in nuclear power plants: how it helps, who decides?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ứng dụng AI",
        "en": "AI use"
       },
       {
        "vi": "Lợi ích",
        "en": "Benefit"
       },
       {
        "vi": "Cần cân nhắc",
        "en": "Think about"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bảo trì dự đoán: cảm biến rung, nhiệt độ, áp suất → AI dự báo thiết bị sắp hỏng",
         "en": "Predictive maintenance: vibration, temperature and pressure sensors → AI predicts failures"
        },
        {
         "vi": "Sửa trước khi hỏng, ít dừng lò, an toàn hơn",
         "en": "Repair before failure, fewer shutdowns, safer"
        },
        {
         "vi": "Dữ liệu sai → cảnh báo sai; kĩ sư phải kiểm tra",
         "en": "Bad data → false alarms; engineers must check"
        }
       ],
       [
        {
         "vi": "Rô-bốt + AI ở vùng phóng xạ cao, phân loại chất thải",
         "en": "Robots with AI in high-radiation areas, sorting waste"
        },
        {
         "vi": "Giảm liều chiếu cho công nhân",
         "en": "Less radiation dose for workers"
        },
        {
         "vi": "Chi phí, điện năng của hệ thống AI; độ tin cậy lâu dài",
         "en": "Cost and energy use of the AI; long-term reliability"
        }
       ],
       [
        {
         "vi": "AI quản lí lưới điện: dự báo nhu cầu, phối hợp điện hạt nhân với điện mặt trời, gió",
         "en": "AI grid management: forecasting demand, mixing nuclear with solar and wind power"
        },
        {
         "vi": "Giảm điện than, giảm CO₂",
         "en": "Less coal power, less CO₂"
        },
        {
         "vi": "AI đề xuất, con người (nhà quản lí, cộng đồng) quyết định chiến lược",
         "en": "AI suggests; people (managers, the community) decide the strategy"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**NLa – lấy con người làm trung tâm:** AI chỉ hỗ trợ. Quyết định về an toàn và chiến lược khí hậu thuộc về con người; giải pháp phải giúp mọi người, kể cả vùng sâu, vùng xa, được dùng điện sạch, ổn định, giá hợp lí.",
      "en": "**NLa – human-centred:** AI only supports. Decisions on safety and climate strategy belong to people; solutions should help everyone, including remote areas, get clean, steady and affordable electricity."
     }
    },
    {
     "p": {
      "vi": "**NLc – đánh giá:** hiệu quả (giảm sự cố, giảm liều chiếu?) và bền vững (tiết kiệm năng lượng, chi phí, có kiểm chứng được không?).",
      "en": "**NLc – judge:** is it effective (fewer faults, lower doses?) and sustainable (saves energy and money, can it be checked?)."
     }
    }
   ],
   "giang": [
    [
     "Sensors and AI can find a problem before a machine breaks.",
     "Cảm biến và AI có thể phát hiện sự cố trước khi máy hỏng."
    ],
    [
     "Robots can work where the radiation is too strong for people.",
     "Rô-bốt có thể làm việc ở nơi phóng xạ quá mạnh với con người."
    ],
    [
     "But AI only gives advice. People make the final decision.",
     "Nhưng AI chỉ đưa lời khuyên. Con người quyết định cuối cùng."
    ]
   ],
   "hoiGV": [
    [
     "Should AI be allowed to restart a reactor by itself?",
     "Có nên để AI tự khởi động lại lò phản ứng không?",
     "No; it can shut down for safety, but people decide to restart (không; có thể tự dừng để an toàn, khởi động lại do con người quyết)."
    ],
    [
     "How can AI help fight climate change?",
     "AI giúp ứng phó biến đổi khí hậu thế nào?",
     "Better planning, less coal, less waste of energy (lập kế hoạch tốt, giảm than, giảm lãng phí)."
    ]
   ],
   "lenh": [
    [
     "Each group chooses one AI use and judges it in two sentences.",
     "Mỗi nhóm chọn một ứng dụng AI và đánh giá trong hai câu."
    ]
   ],
   "tu": [
    [
     "predictive maintenance",
     "/prɪˈdɪktɪv ˈmeɪntənəns/",
     "bảo trì dự đoán"
    ],
    [
     "power grid",
     "/ˈpaʊə ɡrɪd/",
     "lưới điện"
    ],
    [
     "human-centred",
     "/ˌhjuːmən ˈsentəd/",
     "lấy con người làm trung tâm"
    ]
   ],
   "meo": "Hoạt động AI theo Phụ lục I/III: mục tiêu (ảnh hưởng của AI đến vận hành an toàn và phát triển bền vững), khung 3439 NLa, NLc. Không có trong PowerPoint. Các ứng dụng nêu ở mức nguyên tắc, không gắn với nhà máy cụ thể."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Bộ phận chính của nhà máy điện hạt nhân là",
       "en": "1. The main part of a nuclear power plant is the"
      },
      "chon": [
       {
        "vi": "tua bin.",
        "en": "turbine."
       },
       {
        "vi": "lò phản ứng hạt nhân.",
        "en": "nuclear reactor."
       },
       {
        "vi": "bình ngưng.",
        "en": "condenser."
       },
       {
        "vi": "máy biến áp.",
        "en": "transformer."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Lò phản ứng – nơi xảy ra phân hạch dây chuyền có điều khiển.",
       "en": "The reactor – where the controlled chain reaction happens."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Trong lò phản ứng, thanh điều khiển có tác dụng",
       "en": "2. In a reactor, the control rods"
      },
      "chon": [
       {
        "vi": "làm chậm neutron.",
        "en": "slow down neutrons."
       },
       {
        "vi": "tạo thêm neutron.",
        "en": "make more neutrons."
       },
       {
        "vi": "hấp thụ bớt neutron để điều chỉnh tốc độ phản ứng.",
        "en": "absorb some neutrons to control the reaction rate."
       },
       {
        "vi": "làm mát tâm lò.",
        "en": "cool the core."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Thanh điều khiển (boron, cadmium) hấp thụ neutron; chất làm chậm (nước) mới làm chậm neutron.",
       "en": "Control rods (boron, cadmium) absorb neutrons; the moderator (water) slows them down."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Năng lượng toả ra trong phản ứng hạt nhân ở nhà máy điện hạt nhân được chuyển hoá lần lượt thành",
       "en": "3. In a nuclear power plant, the energy from nuclear reactions changes in turn into"
      },
      "chon": [
       {
        "vi": "nhiệt năng → cơ năng → điện năng.",
        "en": "thermal → mechanical → electrical energy."
       },
       {
        "vi": "điện năng → nhiệt năng → cơ năng.",
        "en": "electrical → thermal → mechanical energy."
       },
       {
        "vi": "quang năng → điện năng.",
        "en": "light → electrical energy."
       },
       {
        "vi": "hoá năng → điện năng.",
        "en": "chemical → electrical energy."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhiệt làm nước sôi → hơi nước quay tua bin (cơ năng) → máy phát tạo điện năng.",
       "en": "Heat boils water → steam turns the turbine (mechanical) → the generator makes electricity."
      }
     }
    }
   ],
   "giang": [
    [
     "Read each question and choose the best answer.",
     "Đọc từng câu và chọn đáp án đúng nhất."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between a control rod and a moderator?",
     "Thanh điều khiển và chất làm chậm khác nhau thế nào?",
     "Control rods absorb neutrons; the moderator slows them (hấp thụ – làm chậm)."
    ]
   ],
   "lenh": [
    [
     "Show your answer with your fingers.",
     "Giơ ngón tay chọn đáp án."
    ]
   ],
   "tu": [
    [
     "transformer",
     "/trænsˈfɔːmə(r)/",
     "máy biến áp"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở · Kĩ thuật: giao nhiệm vụ bằng phiếu học tập, đặt câu hỏi. — Câu 1, 3 dựa trên các cặp Domino trong PowerPoint của thầy (“bộ phận chính… lò phản ứng”, “năng lượng toả ra… chuyển hoá thành điện năng”); câu 2 theo trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà Domino",
    "en": "Game: Domino mystery boxes"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi hộp là một vế Domino – đội em nói vế còn lại.",
      "en": "Each box is half of a domino – your team says the other half."
     }
    },
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "“Hệ thống năng lượng hạt nhân có thể hoạt động trong thời gian dài mà…”",
         "en": "“A nuclear power system can run for a long time…”"
        },
        "dap": {
         "vi": "…không cần bổ sung nhiên liệu thường xuyên.",
         "en": "…without refuelling often."
        }
       },
       {
        "cau": {
         "vi": "“Nhà máy điện hạt nhân không trực tiếp…”",
         "en": "“A nuclear power plant does not directly…”"
        },
        "dap": {
         "vi": "…phát khí thải gây ô nhiễm môi trường (CO₂, CO).",
         "en": "…give out polluting gases (CO₂, CO)."
        }
       },
       {
        "cau": {
         "vi": "“Việc xử lí chất thải hạt nhân đòi hỏi…”",
         "en": "“Treating nuclear waste needs…”"
        },
        "dap": {
         "vi": "…công nghệ phức tạp và chi phí cao.",
         "en": "…complex technology and a high cost."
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
         "vi": "“Để đưa các đồng vị phóng xạ vào cơ thể, người ta dùng…”",
         "en": "“To put radioactive isotopes into the body, doctors use…”"
        },
        "dap": {
         "vi": "…dược chất phóng xạ (uống hoặc tiêm).",
         "en": "…a radioactive drug (swallowed or injected)."
        }
       },
       {
        "cau": {
         "vi": "“Các tế bào ung thư sẽ…”",
         "en": "“Cancer cells will…”"
        },
        "dap": {
         "vi": "…chết khi hấp thụ tia phóng xạ.",
         "en": "…die when they absorb radiation."
        }
       },
       {
        "cau": {
         "vi": "Chiếu xạ khoai tây có tác dụng gì?",
         "en": "What does irradiating potatoes do?"
        },
        "chon": [
         "Chống nảy mầm, bảo quản lâu hơn / stops sprouting, keeps them longer",
         "Làm khoai phát sáng / makes them glow",
         "Làm khoai thành chất phóng xạ / makes them radioactive",
         "Làm khoai to hơn / makes them bigger"
        ],
        "dung": 0,
        "dap": {
         "vi": "Chống nảy mầm, kéo dài thời gian bảo quản.",
         "en": "It stops sprouting and keeps them longer."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Thanh điều khiển hấp thụ neutron.”",
         "en": "Read aloud in English: “Control rods absorb neutrons.”"
        },
        "dap": {
         "vi": "“Control rods absorb neutrons.”",
         "en": "“Control rods absorb neutrons.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Choose a box and finish the sentence.",
     "Chọn một hộp và hoàn thành câu."
    ],
    [
     "English answers get two points.",
     "Trả lời tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Any box; the answers are behind each box (đáp án nằm sau mỗi hộp)."
    ],
    [
     "Why does a nuclear plant give out no CO₂ while it runs?",
     "Vì sao nhà máy hạt nhân không thải CO₂ khi vận hành?",
     "It burns no fuel: the heat comes from fission, not burning (không đốt cháy nhiên liệu, nhiệt đến từ phân hạch)."
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss with your team.",
     "Các em có mười giây để bàn với đội."
    ]
   ],
   "tu": [
    [
     "refuel",
     "/ˌriːˈfjuːəl/",
     "nạp thêm nhiên liệu"
    ],
    [
     "absorb",
     "/əbˈzɔːb/",
     "hấp thụ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò chơi Domino (8 cặp vế câu) → chuyển thành hộp quà vì bộ dựng slide không có trò Domino. Luật gốc ghi nhầm “kiến thức Hoá học”. Rà soát theo tài liệu tập huấn (13/12/2026): còn 4 phút – nếu thiếu giờ mở 5–6 hộp."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: tranh biện nhanh",
    "en": "Application: a quick debate"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Chủ đề:** “Năng lượng hạt nhân nên là một phần trong chiến lược phát triển bền vững và ứng phó biến đổi khí hậu.”",
      "en": "**Motion:** “Nuclear energy should be part of the plan for sustainable development and fighting climate change.”"
     }
    },
    {
     "ds": [
      {
       "vi": "Nhóm Ủng hộ và nhóm Phản biện, mỗi bên 1 phút; mỗi ý phải có **một dữ kiện vật lí** (CO₂, năng lượng/kg nhiên liệu, chu kì bán rã chất thải, nước làm mát…).",
       "en": "The For team and the Against team speak for 1 minute each; every point needs **one physics fact** (CO₂, energy per kg of fuel, half-life of waste, cooling water…)."
      },
      {
       "vi": "Cả lớp quay lại giấy nhớ ưu/nhược ở slide khởi động: bổ sung, sửa cho đúng.",
       "en": "The class goes back to the pros and cons notes from the warm-up: add to them and correct them."
      }
     ]
    }
   ],
   "giang": [
    [
     "Give your opinion, but support it with a fact.",
     "Nêu ý kiến, nhưng phải có dữ kiện chứng minh."
    ],
    [
     "Listen to the other team and answer politely.",
     "Lắng nghe đội bạn và phản hồi lịch sự."
    ]
   ],
   "hoiGV": [
    [
     "What is your strongest fact?",
     "Dữ kiện mạnh nhất của đội em là gì?",
     "e.g. no CO₂ when running; waste lasts a long time (không thải CO₂; chất thải tồn tại lâu)."
    ]
   ],
   "lenh": [
    [
     "For team, you start. You have one minute.",
     "Đội ủng hộ bắt đầu. Các em có một phút."
    ]
   ],
   "tu": [
    [
     "debate",
     "/dɪˈbeɪt/",
     "tranh biện"
    ],
    [
     "evidence",
     "/ˈevɪdəns/",
     "bằng chứng"
    ],
    [
     "in favour of",
     "/ɪn ˈfeɪvər əv/",
     "ủng hộ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Vận dụng theo yêu cầu năng lực của Phụ lục I (nhận định khách quan về vai trò của năng lượng hạt nhân trong phát triển bền vững và biến đổi khí hậu). Quay lại tình huống khởi động của PowerPoint."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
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
        "nuclear reactor",
        "lò phản ứng hạt nhân"
       ],
       [
        "control rod",
        "thanh điều khiển"
       ],
       [
        "moderator",
        "chất làm chậm"
       ],
       [
        "steam generator",
        "lò sinh hơi"
       ],
       [
        "turbine",
        "tua bin"
       ],
       [
        "radioactive waste",
        "chất thải phóng xạ"
       ],
       [
        "nuclear medicine",
        "y học hạt nhân"
       ],
       [
        "radiotherapy",
        "xạ trị"
       ],
       [
        "irradiation",
        "sự chiếu xạ"
       ],
       [
        "radioactive tracer",
        "chất đánh dấu phóng xạ"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Match the English and Vietnamese cards.",
     "Cùng ôn từ mới. Ghép thẻ tiếng Anh với tiếng Việt."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “xạ trị”?",
     "Từ nào nghĩa là “xạ trị”?",
     "Radiotherapy."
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
   "meo": "Củng cố thuật ngữ của cả bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): 5 cặp là từ khoá của bảng từ vựng slide 4 (nuclear reactor, radioactive waste, radioactive tracer, radiotherapy, irradiation – nghĩa đúng bảng từ Lesson 12.24) để kiểm tra nhanh từ vựng cuối bài."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nhà máy điện hạt nhân: lò phản ứng (phân hạch dây chuyền có điều khiển) → nhiệt → hơi nước → tua bin → máy phát điện. Công suất lớn, ổn định, không thải CO₂ khi vận hành.",
       "en": "Nuclear power plants: reactor (controlled chain reaction) → heat → steam → turbine → generator. Large, steady power and no CO₂ while running."
      },
      {
       "vi": "Y học hạt nhân: chẩn đoán (dược chất phóng xạ phát γ, chụp ảnh cắt lớp) và điều trị (dược chất phóng xạ, máy xạ trị, dao mổ gamma).",
       "en": "Nuclear medicine: diagnosis (γ-emitting drugs, cross-section pictures) and treatment (radioactive drugs, radiotherapy, the gamma knife)."
      },
      {
       "vi": "Ứng dụng khác: tạo giống, đánh dấu đồng vị, chiếu xạ bảo quản thực phẩm, kiểm tra khuyết tật, nghiên cứu khoa học.",
       "en": "Other uses: crop breeding, isotope tracers, food irradiation, finding faults in metal, research."
      },
      {
       "vi": "Thách thức: chất thải hạt nhân tồn tại rất lâu, nguy cơ sự cố, chi phí cao → cần an toàn và quản lí chặt chẽ.",
       "en": "Challenges: long-lived nuclear waste, the risk of accidents, high cost → strict safety and management."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up: power, medicine, other uses and challenges.",
     "Cùng tổng kết: điện năng, y học, ứng dụng khác và thách thức."
    ]
   ],
   "hoiGV": [
    [
     "Name one benefit and one challenge.",
     "Nêu một lợi ích và một thách thức.",
     "No CO₂ / long-lived waste (không CO₂ / chất thải lâu dài)."
    ],
    [
     "Why must nuclear energy be used only for peaceful purposes?",
     "Vì sao cần khai thác năng lượng hạt nhân vào mục đích hoà bình?",
     "It is huge: it can make clean power and save lives, but as weapons it destroys cities and pollutes for a long time (năng lượng rất lớn: dùng hoà bình thì có ích, dùng làm vũ khí thì huỷ diệt, ô nhiễm lâu dài)."
    ]
   ],
   "lenh": [
    [
     "Copy the summary into your notebook.",
     "Chép phần tổng kết vào vở."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, sơ đồ tổng kết “Công nghiệp hạt nhân” (đã tách đúng mục bảo quản thực phẩm và công nghệ sinh học). Câu hỏi 2 ứng với mục “Em có thể” SGK tr.118 (giải thích vì sao cần khai thác năng lượng hạt nhân vào mục đích hoà bình)."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Trả lời câu hỏi và bài tập trong SGK, sách bài tập; làm đề luyện tập Bài 24 trên trang.",
       "en": "Answer the textbook and workbook questions; do the Lesson 24 practice test on the website."
      },
      {
       "vi": "Tìm hiểu một sự cố rò rỉ hạt nhân trong thực tế: nguyên nhân, hậu quả, bài học an toàn (ghi rõ ít nhất 2 nguồn).",
       "en": "Research one real nuclear accident: cause, effects and safety lessons (give at least 2 sources)."
      },
      {
       "vi": "**Báo cáo nhóm (2.4.NC1a, 1.1, 1.2.NC1b):** hoàn thành tài liệu chung “Vai trò của năng lượng hạt nhân với biến đổi khí hậu”; **3.1.NC1b:** infographic vận hành an toàn.",
       "en": "**Group report (2.4.NC1a, 1.1, 1.2.NC1b):** finish the shared document “Nuclear energy and climate change”; **3.1.NC1b:** the safe-operation infographic."
      },
      {
       "vi": "Ôn tập Bài 21–24, chuẩn bị Bài 25. Bài tập về vật lí hạt nhân.",
       "en": "Review Lessons 21–24 and prepare Lesson 25. Problems on nuclear physics."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, research a real accident and finish your group report.",
     "Bài về nhà: tìm hiểu một sự cố thực tế và hoàn thành báo cáo nhóm."
    ],
    [
     "Next time we will solve problems on nuclear physics.",
     "Buổi sau chúng ta giải bài tập vật lí hạt nhân."
    ]
   ],
   "hoiGV": [
    [
     "Which lessons should you review?",
     "Các em cần ôn những bài nào?",
     "Lessons 21 to 24 (Bài 21 đến 24)."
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
     "research",
     "/rɪˈsɜːtʃ/",
     "tìm hiểu, nghiên cứu"
    ],
    [
     "problem",
     "/ˈprɒbləm/",
     "bài toán, bài tập"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Nhiệm vụ về nhà” (SGK, SBT; tìm hiểu các vụ rò rỉ hạt nhân; chuẩn bị bài sau); thêm sản phẩm năng lực số theo Phụ lục I/III."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 25. Bài tập về vật lí hạt nhân.",
      "en": "See you in Lesson 25. Problems on nuclear physics."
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
