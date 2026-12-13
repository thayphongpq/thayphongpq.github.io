/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương IV. Vật lí hạt nhân – Bài 25. Bài tập về vật lí hạt nhân
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 33, 34; yêu cầu cần đạt,
     năng lực số 1.3.NC1a, 5.2.NC1b, 3.1.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "Bài 25 Bài tập Vật lý hạt nhân.pptx" (fileId 1kn7kTCiS6Tm2iUPvZMqZ9ahLgPl7-edH): trò chơi lật thẻ
     “nhanh tay tinh mắt” (khái niệm – định nghĩa), 3 loại bài tập, 3 ví dụ, Phiếu học tập 1–3 (6 bài vận dụng SGK) có lời giải,
     7 câu trắc nghiệm, nhiệm vụ về nhà.
   - PowerPoint bộ PPTVL 12: "KNTT  Bai 25 Bai tap ve vat li hat nhan.pptx" (fileId 1umxNM4LHVWUgBAFW-rh8s1mMfiRmz5k4) – bản KHÁC:
     khởi động bằng sơ đồ tư duy nộp Padlet, thảo luận nhóm 3 ví dụ, 15 câu trắc nghiệm + 1 câu đúng/sai (chiếu xạ trái cây bằng ⁶⁰Co),
     Bảng 25.1 đầy đủ số liệu, lời giải 6 bài vận dụng.
   - Trang bài học bai/vl12-b25-bai-tap-hat-nhan.json (tên tiếng Anh, đề và gợi ý đáp án).
   ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - Bảng 25.1: lấy số liệu của bộ PPTVL 12 (t = 0; 30; 60; 120; 180; 240; 300; 360 s – H = 151; 85; 55; 31; 22; 15; 11; 9 Bq), đáp án
     PowerPoint T ≈ 35 s. Trang bài học (json) lại ghi bảng khác (160; 113; 80; 57; 40 Bq → T = 60 s) → thầy đối chiếu SGK. Số liệu
     không giảm theo đúng một hàm mũ (các lần giảm một nửa về sau chậm dần) → slide ghi T ≈ 35–40 s (từ nửa chu kì đầu).
   - Bài 5 (chiếu xạ thuốc đông y): tháng 1/2022 → tháng 6/2024 là 29 tháng ≈ 2,42 năm → t' = 150 · 2^(2,42/5,3) ≈ 206 phút.
     KGV lấy 30 tháng (≈ 208 phút); PPTVL 12 ghi nhầm “tháng 1/2021”, “42 tháng”.
   - Bài 6b (FDG): đáp án đúng ≈ 46% (2^(60/110) ≈ 1,46), người tiêm SAU phải tiêm nhiều hơn. PPTVL 12 ghi 68,5% (sai).
   - Bài 3 (C-14): N ≈ 1,04·10¹² nguyên tử; N₀ ≈ 1,25·10¹²; t ≈ 1,52·10³ năm (PPTVL 12 ghi 1 547 năm, json ≈ 1 500 năm – chênh do làm tròn).
   - Câu trắc nghiệm PPTVL 12 “năng lượng toàn phần toả ra trong phân rã α của ²²⁶Ra, Kα = 4,8 MeV” chọn 0,0865 MeV: đó là động năng hạt
     nhân con; năng lượng toàn phần = 4,8 + 0,0865 ≈ 4,89 MeV → đã sửa. Câu “α + ²⁷Al → ³⁰P + n” bị mất khối lượng ³⁰P → dùng
     m(³⁰P) = 29,97005 amu (giá trị khớp đáp án “thu 2,67 MeV”). Câu đúng/sai ⁶⁰Co: bỏ ý c (đồ thị bị mất); ý d dùng T = 5,3 năm
     (PowerPoint ghi 5,72 năm ở câu này, 5,3 năm ở bài 5 – giá trị thực ≈ 5,27 năm); 12,5% → 3T ≈ 16 năm ≠ 30 năm → Sai.
   - Câu KGV “bộ phận nào không có trong nhà máy điện hạt nhân: máy biến áp” → bỏ (nhà máy thực tế có trạm biến áp).
   - Khối lượng hạt nhân ở bảng 1.3.NC1a (²⁴He 4,0015; ¹²C 11,99671; ⁵⁶Fe 55,92066; ²³⁵U 234,99342 amu) do người soạn tính từ khối lượng
     nguyên tử trừ khối lượng electron; m_p = 1,00728 amu, m_n = 1,00866 amu, 1 amu = 931,5 MeV/c².
   - Bài 25 là bài cuối của SGK → slide cuối hẹn gặp ở tiết ôn tập cuối năm (thầy sửa nếu lịch khác).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (1,52), tiếng Anh dùng dấu chấm (1.52).
   Rà soát 13/12/2026: đối chiếu SGK KNTT Bài 25 tr.119–122 (lời giải loigiaihay.com, vietjack.com): Bảng 25.1 xác nhận H₀ = 151 Bq,
   H(30 s) = 85 Bq → T ≈ 36,2 s (vietjack) – khớp số liệu đang dùng; bỏ ghi chú “trang bài học ghi bảng khác”. Bài 5: lời giải loigiaihay
   (108 phút) sai chiều tỉ lệ, giữ 206 phút; Bài 6: loigiaihay ghi 31,5%, giữ 46% (so với người tiêm trước) – thầy xem SGV. Bài 3: tính đủ
   ra 1 523 năm (các trang lời giải 1 507 năm do làm tròn 1,2). Kí hiệu W_lk, E_b → E_lk, E_lkr (thống nhất Bài 22). Thay câu hộp quà động
   năng tương đối tính (ngoài chương trình 2018) bằng câu đếm neutron; sửa đáp án câu “tính chất không có”; thêm đáp án hoiGV hộp quà; thêm
   lenh cho 10 slide. Hình: vẽ lại đường cong trơn trong do-thi-do-phong-xa.svg (trước là đường gấp khúc trong khi lời giảng nói “đường cong
   trơn”), cắt H₀/2 tại ≈ 37 s; thêm nang-luong-lien-ket-rieng.svg (slide 10), phan-hach-nhiet-hach.svg (slide 12). Thêm slide 14 thí nghiệm
   (them): mô phỏng Walter Fendt “Law of radioactive decay” và video A Level Physics HQ đo T của ²³⁴ᵐPa (AulNVCMwLsk). Thêm khbd 9 hoạt động;
   chỉnh thời lượng còn 90 phút (tiết 1: 43, tiết 2: 47). Đã tính lại mọi phép tính (bảng E_lkr, 2,67 MeV, 17,6 MeV, 6,66 tháng, 1,5 tấn,
   4,1·10⁹ kg, 206 phút, 1,46 lần, 4,886 MeV). */
window.BAI_GIANG = {
  ma: "vl12-bai25",
  tomTat: "../#/bai/bai-25-bai-tap-ve-vat-li-hat-nhan",
  tieuDe: { vi: "Bài 25. Bài tập về vật lí hạt nhân", en: "Lesson 25. Problems on nuclear physics" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl12-bai25.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 33, 34 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng Walter Fendt và video ở slide 14.", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the Walter Fendt simulation and the video on slide 14." },
        { vi: "Phiếu học tập 1–3 (6 bài tập SGK tr.121–122); bộ 16 thẻ khái niệm – định nghĩa cho trò chơi khởi động; thẻ A–D, thẻ xanh/đỏ (đúng/sai).", en: "Worksheets 1–3 (six textbook problems, pp. 121–122); 16 term/definition cards for the warm-up; A–D cards, green/red cards (true/false)." },
        { vi: "Tệp bảng tính mẫu (khối lượng hạt nhân – độ hụt khối; mô phỏng phân rã N, H theo t) để chiếu khi lớp không có máy.", en: "A sample spreadsheet (nuclear masses and mass defects; a decay simulation of N and H against t) to show if students have no devices." }
      ],
      hs: [
        { vi: "SGK Vật lí 12 (Kết nối tri thức), vở ghi, máy tính cầm tay, giấy kẻ ô li để vẽ đồ thị; ôn Bài 21–24.", en: "Physics 12 textbook, notebook, calculator, graph paper; review Lessons 21–24." },
        { vi: "Mỗi cặp một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính) nếu nhà trường cho phép; tài khoản Padlet của lớp cho sơ đồ tư duy.", en: "One phone or computer with a spreadsheet per pair (if the school allows); the class Padlet for the mind map." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu, năng lực số – AI và khởi động “Nhanh tay tinh mắt”", en: "Warm-up" }, slide: [1, 4], tiet: 1,
        mucTieu: { vi: "Gợi lại các khái niệm của chương (phản ứng hạt nhân, lực hạt nhân, độ hụt khối, năng lượng liên kết, phân hạch, nhiệt hạch, phóng xạ, chu kì bán rã); trả lời câu hỏi mở đầu SGK tr.119.", en: "Recall the key terms of the chapter; answer the opening question on p. 119." },
        noiDung: { vi: "Mục tiêu theo Phụ lục I; bảng năng lực số và AI; trò chơi ghép 8 cặp thẻ Anh – Việt.", en: "Objectives; digital skills and AI table; an 8-pair English–Vietnamese matching game." },
        sanPham: { vi: "8 cặp thẻ ghép đúng; câu trả lời “cần những kiến thức nào để giải bài tập hạt nhân”.", en: "Eight correct pairs; answers to “what do we need to solve nuclear physics problems?”." },
        toChuc: {
          chuyenGiao: "GV chào lớp, giới thiệu mục tiêu, năng lực số – AI (slide 1–3, 4 phút); chia 4 đội chơi ghép thẻ (slide 4): mỗi bạn lên một lần, lật hai thẻ.",
          thucHien: "Học sinh lần lượt lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh.",
          baoCao: "Đội ghép nhanh và đúng nhất được khen; học sinh trả lời câu hỏi “What is the difference between fission and fusion?”.",
          ketLuan: "GV chốt 4 mảng kiến thức của chương (cấu trúc hạt nhân, phản ứng hạt nhân, năng lượng liên kết, phóng xạ) – đúng câu hỏi Mở đầu SGK."
        } },
      { ten: { vi: "Hình thành kiến thức: hệ thống hoá công thức và một số lưu ý khi giải bài tập", en: "Key formulas and problem-solving tips" }, slide: [5, 6], tiet: 1,
        mucTieu: { vi: "Hệ thống hoá công thức về cấu trúc hạt nhân, năng lượng liên kết, phản ứng hạt nhân, phóng xạ; phân biệt bài tập định tính, định lượng, thực tiễn và các bước giải.", en: "Organise the formulas of the chapter; tell qualitative, quantitative and real-life problems apart; learn the solving steps." },
        noiDung: { vi: "Bảng công thức (Δm, E_lk, E_lkr, E phản ứng, N = N₀·2^(−t/T), H = λN); đổi đơn vị MeV – J, Ci – Bq, năm – giây; mục I SGK tr.119.", en: "The formula table; unit conversions; section I on p. 119." },
        sanPham: { vi: "Bảng công thức trong vở (khung sơ đồ tư duy); câu trả lời “sau 3T còn 12,5%”.", en: "The formula table in notebooks; the answer “12.5% after 3T”." },
        toChuc: {
          chuyenGiao: "GV chiếu bảng công thức (slide 5), yêu cầu “Copy this table into your notebook.”; giao học sinh tự đọc mục I SGK tr.119 rồi nêu ba loại bài tập (slide 6).",
          thucHien: "Học sinh chép bảng, trả lời câu hỏi nhanh; đọc SGK 2 phút, thảo luận cặp.",
          baoCao: "Học sinh nêu ba loại bài tập và các bước giải; lớp bổ sung.",
          ketLuan: "GV chốt các bước: đọc kĩ – tóm tắt, đổi đơn vị – chọn công thức – tính – kiểm tra đơn vị và độ hợp lí."
        } },
      { ten: { vi: "Luyện tập 1: ba bài tập ví dụ (định tính, phương trình phân hạch, thực tiễn ⁶⁰Co)", en: "Worked examples" }, slide: [7, 9], tiet: 1,
        mucTieu: { vi: "Giải thích hiện tượng tĩnh điện kế mất điện tích; viết phương trình phân hạch bằng định luật bảo toàn số khối, điện tích; lập lịch bảo dưỡng máy xạ trị bằng định luật phóng xạ.", en: "Explain the electroscope; write a fission equation; make a service schedule with the decay law." },
        noiDung: { vi: "Ví dụ 1, 2, 3 SGK (tr.119–120): ion hoá không khí; x = 2, y = 6; t_bd ≈ 6,7 tháng, thay nguồn sau 5,3 năm.", en: "Examples 1–3: ionised air; x = 2, y = 6; service ≈ 6.7 months, replace after 5.3 years." },
        sanPham: { vi: "Lời giải 3 ví dụ của các nhóm; đáp án câu hỏi nhanh 25%.", en: "Group solutions to the three examples; the quick answer 25%." },
        toChuc: {
          chuyenGiao: "GV chia 6 nhóm: nhóm 1, 2 – Ví dụ 1; nhóm 3, 4 – Ví dụ 2; nhóm 5, 6 – Ví dụ 3; giải 4 phút, không xem lời giải SGK.",
          thucHien: "Nhóm thảo luận, viết lời giải lên bảng con; GV hỗ trợ bằng câu hỏi gợi mở tiếng Anh ngắn.",
          baoCao: "Mỗi ví dụ một nhóm trình bày (slide 7–9), nhóm cùng ví dụ nhận xét; lớp giơ thẻ chọn đáp án câu hỏi nhanh.",
          ketLuan: "GV chốt phương pháp: loại trừ giả thuyết (Ví dụ 1); hai ẩn – hai định luật bảo toàn (Ví dụ 2); làm tròn xuống để an toàn (Ví dụ 3)."
        } },
      { ten: { vi: "Luyện tập 2: năng lượng liên kết, năng lượng phản ứng; bảng phân hạch – nhiệt hạch dạng số (1.3.NC1a, 3.1.NC1a)", en: "Binding energy, reaction energy, fission and fusion" }, slide: [10, 12], tiet: 1,
        mucTieu: { vi: "Tính độ hụt khối, năng lượng liên kết riêng và so sánh độ bền bằng bảng tính (1.3.NC1a, NLc); xác định phản ứng toả hay thu năng lượng; xây dựng bảng so sánh phân hạch – nhiệt hạch dạng số (3.1.NC1a).", en: "Calculate mass defects and binding energy per nucleon in a spreadsheet; decide whether energy is released or absorbed; build a digital fission–fusion table." },
        noiDung: { vi: "Bảng ⁴He, ¹²C, ⁵⁶Fe, ²³⁵U; đồ thị E_lkr theo A; phản ứng α + ²⁷Al (thu 2,67 MeV), ²H + ³H (toả 17,6 MeV); sơ đồ và bảng phân hạch – nhiệt hạch.", en: "The table for ⁴He, ¹²C, ⁵⁶Fe, ²³⁵U; the E_lkr–A graph; α + ²⁷Al (absorbs 2.67 MeV), ²H + ³H (releases 17.6 MeV); the fission–fusion diagram and table." },
        sanPham: { vi: "Bảng tính của nhóm (Δm, E_lk, E_lkr); kết luận ⁵⁶Fe bền nhất; đáp án 17,6 MeV; tệp bảng so sánh dùng chung.", en: "Each group's spreadsheet; the conclusion that ⁵⁶Fe is the most stable; the answer 17.6 MeV; the shared comparison table." },
        toChuc: {
          chuyenGiao: "GV giao: “Each group types the table into a spreadsheet and checks one row by hand.” (slide 10); giao 2 bài năng lượng phản ứng theo cặp (slide 11); chiếu sơ đồ, bảng phân hạch – nhiệt hạch và giao nhiệm vụ số (slide 12).",
          thucHien: "Nhóm nhập công thức, kéo xuống, tự tính tay một dòng; cặp tính m_trước − m_sau; nhóm tạo bảng trong Google Docs/Sheets.",
          baoCao: "Nhóm đọc E_lkr và chỉ hạt nhân bền nhất trên đồ thị; lớp chọn đáp án câu 17,6 MeV.",
          ketLuan: "GV chốt: E_lkr càng lớn càng bền; m_trước > m_sau thì toả năng lượng; nhiệt hạch toả nhiều năng lượng trên mỗi nucleon hơn phân hạch. Hết tiết 1; phần dòng thêm của bảng làm ở nhà."
        } },
      { ten: { vi: "Luyện tập 3: Phiếu học tập 1 (Bài 1, 2) và thí nghiệm định luật phóng xạ", en: "Worksheet 1 and the decay-law experiment" }, slide: [13, 14], tiet: 2,
        mucTieu: { vi: "Giải thích sự lệch hướng hạt α bằng lực đẩy tĩnh điện; vẽ đồ thị H theo t và ước lượng chu kì bán rã từ Bảng 25.1; thấy tính ngẫu nhiên của phân rã qua mô phỏng và thí nghiệm thật (5.2.NC1b, NLd).", en: "Explain alpha scattering; plot H against t and estimate the half-life; see the randomness of decay in a simulation and a real experiment." },
        noiDung: { vi: "Bài 1, 2 SGK tr.121; đồ thị Bảng 25.1 (T ≈ 35–40 s); mô phỏng 1 000 hạt nhân (T = 20 s); video đo chu kì bán rã ²³⁴ᵐPa.", en: "Problems 1–2 on p. 121; the Table 25.1 graph (T ≈ 35–40 s); the 1,000-nucleus simulation; the ²³⁴ᵐPa video." },
        sanPham: { vi: "Đáp án C (Bài 1); đồ thị trên giấy kẻ ô và T ước lượng; số hạt còn lại ở 20 s, 40 s, 60 s so với dự đoán 500, 250, 125.", en: "Answer C; the graph and the estimated T; the numbers left at 20, 40, 60 s compared with 500, 250, 125." },
        toChuc: {
          chuyenGiao: "GV phát Phiếu học tập 1, yêu cầu “Draw the graph on graph paper in two minutes.” (slide 13); slide 14: yêu cầu dự đoán số hạt còn lại trước khi chạy mô phỏng.",
          thucHien: "Học sinh làm cá nhân Bài 1, vẽ đồ thị Bài 2; một học sinh lên máy bấm Pause ở 20 s, 40 s, 60 s; cả lớp ghi số liệu; xem video.",
          baoCao: "Học sinh đọc T ước lượng từ đồ thị; so sánh số liệu mô phỏng với dự đoán.",
          ketLuan: "GV chốt: phân rã có tính ngẫu nhiên nên số liệu đo lệch khỏi đường lí thuyết → chỉ ước lượng được T; khi đo thật phải trừ phông nền."
        } },
      { ten: { vi: "Luyện tập 4: Phiếu học tập 2, 3 (Bài 3–6: tuổi gỗ cổ, nhiên liệu nhà máy, chiếu xạ, FDG)", en: "Worksheets 2 and 3" }, slide: [15, 18], tiet: 2,
        mucTieu: { vi: "Vận dụng định luật phóng xạ xác định tuổi cổ vật; tính khối lượng nhiên liệu, lượng than tương đương; giải bài toán thực tiễn chiếu xạ và dược chất phóng xạ.", en: "Use the decay law to date old wood; calculate fuel and coal masses; solve real-life irradiation and radioactive drug problems." },
        noiDung: { vi: "Bài 3–6 SGK tr.121–122: t ≈ 1,52·10³ năm; 1,5 tấn ²³⁵U, 4,1·10⁹ kg than; 206 phút; proton, nhiều hơn 46%.", en: "Problems 3–6: about 1,520 years; 1.5 t of ²³⁵U, 4.1 × 10⁹ kg of coal; 206 minutes; a proton, 46% more." },
        sanPham: { vi: "Lời giải Phiếu học tập 2, 3 của các nhóm; đáp án câu trắc nghiệm FDG.", en: "Group solutions to Worksheets 2 and 3; the FDG quiz answer." },
        toChuc: {
          chuyenGiao: "GV chia lớp: nửa lớp Phiếu 2 (Bài 3, 4), nửa lớp Phiếu 3 (Bài 5, 6); thời gian 10 phút; nhắc đổi đơn vị (phút → giây, năm → giây) và chia cho hiệu suất.",
          thucHien: "Nhóm giải vào phiếu, dùng máy tính cầm tay; GV đi quanh lớp, nhắc lỗi đếm tháng (29 tháng) và chiều tỉ lệ (nguồn yếu → chiếu lâu hơn).",
          baoCao: "Mỗi bài một nhóm trình bày (slide 15–18); nhóm khác đối chiếu kết quả.",
          ketLuan: "GV chốt đáp số, nhấn mạnh kiểm tra độ hợp lí (tuổi gỗ ≈ 1 500 năm; 1,5 tấn urani thay 4 triệu tấn than; người tiêm sau cần nhiều thuốc hơn)."
        } },
      { ten: { vi: "Luyện tập 5: trắc nghiệm “Hộp quà hạt nhân” và bài nâng cao", en: "Mystery boxes and an extra challenge" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả chương ở mức nhận biết, thông hiểu; vận dụng bảo toàn động lượng trong phân rã α (nâng cao).", en: "Practise the whole chapter; use momentum conservation in alpha decay (extra)." },
        noiDung: { vi: "7 câu trắc nghiệm trong hộp quà; bài phân rã α của ²²⁶Ra (4,89 MeV).", en: "Seven quiz questions; the alpha decay of ²²⁶Ra (4.89 MeV)." },
        sanPham: { vi: "Điểm các đội; lời giải bài nâng cao.", en: "Team scores; the solution of the extra problem." },
        toChuc: {
          chuyenGiao: "GV tổ chức trò chơi 4 đội (slide 19), mỗi câu 15 giây; slide 20 dành cho học sinh khá giỏi hoặc giao về nhà.",
          thucHien: "Đội chọn hộp, thảo luận, trả lời; học sinh khá giỏi làm bài nâng cao.",
          baoCao: "Đội trả lời tiếng Anh được 2 điểm; một học sinh trình bày bài nâng cao.",
          ketLuan: "GV sửa lỗi hay gặp: nhầm đồng vị (cùng Z, khác số neutron); chọn 0,0865 MeV (chỉ là động năng hạt nhân con)."
        } },
      { ten: { vi: "Vận dụng: mô phỏng phân rã bằng bảng tính và kiểm chứng tuổi cổ vật bằng chatbot (5.2.NC1b, AI – NLc, NLd)", en: "Application: decay simulation and checking an age with a chatbot" }, slide: [21, 21], tiet: 2,
        mucTieu: { vi: "Dùng bảng tính mô phỏng N, H theo t và kiểm thử tham số N₀, λ (NLd); dùng công cụ tính số để xác định tuổi (5.2.NC1b); trình bày quy trình dữ liệu của AI và kiểm chứng kết quả của chatbot (NLc).", en: "Simulate N and H against t in a spreadsheet and test N₀ and λ; find an age with a digital tool; describe how AI handles data and check a chatbot's answer." },
        noiDung: { vi: "Công thức `=$F$1*EXP(-$F$2*A2)`, đồ thị H theo t; tăng gấp đôi N₀, λ; `=5730*LOG(N0/N,2)`; so sánh lời giải chatbot với Bài 3.", en: "The EXP formula and graph; doubling N₀ and λ; the LOG formula; comparing a chatbot's answer with Problem 3." },
        sanPham: { vi: "Bảng tính và nhận xét khi đổi tham số; kết quả kiểm chứng (đúng/sai, nguyên nhân).", en: "The spreadsheet and notes on changing parameters; the checking result (right or wrong, and why)." },
        toChuc: {
          chuyenGiao: "GV hướng dẫn 4 bước (slide 21), yêu cầu “Work in pairs on one computer or phone.”; lớp không có máy thì GV chiếu bảng tính mẫu.",
          thucHien: "Cặp nhập công thức, đổi N₀ rồi λ, ghi nhận xét; nếu có điều kiện, hỏi chatbot Bài 3 và đối chiếu.",
          baoCao: "Cặp đọc nhận xét: “λ gấp đôi thì T giảm một nửa”; chỉ ra chỗ chatbot làm tròn khác.",
          ketLuan: "GV chốt: AI và bảng tính hỗ trợ tính toán, nhưng dữ liệu vào sai thì kết quả sai – luôn kiểm chứng bằng kiến thức vật lí. Phần chatbot có thể làm ở nhà."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review and homework" }, slide: [22, 25], tiet: 2,
        mucTieu: { vi: "Kiểm tra nhanh mức độ hiểu bài; hệ thống công thức; giao nhiệm vụ ôn tập cuối năm.", en: "Quick check; sum up the formulas; give end-of-year review tasks." },
        noiDung: { vi: "6 câu đúng/sai (chiếu xạ trái cây bằng ⁶⁰Co và kiến thức chương); phần Ghi nhớ; nhiệm vụ về nhà (sơ đồ tư duy Chương IV nộp Padlet, bảng số, tìm hiểu ảnh hưởng của bom nguyên tử).", en: "Six true/false statements; the Remember box; homework." },
        sanPham: { vi: "Kết quả giơ thẻ đúng/sai; phần tổng kết trong vở; học sinh ghi nhiệm vụ về nhà.", en: "True/false results; the summary in notebooks; homework written down." },
        toChuc: {
          chuyenGiao: "GV đọc từng câu đúng/sai (slide 22): “Hold up green for true, red for false.”; chiếu tổng kết (slide 23) và nhiệm vụ về nhà (slide 24).",
          thucHien: "Học sinh giơ thẻ, giải thích câu sai; chép tổng kết.",
          baoCao: "Học sinh giải thích vì sao 12,5% ứng với 3T ≈ 16 năm, vì sao trái cây chiếu xạ không trở thành chất phóng xạ.",
          ketLuan: "GV tổng kết chương, nhắc ôn tập cuối năm; chào lớp (slide 25)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương IV. Vật lí hạt nhân", en: "Chapter IV. Nuclear physics" },
      tieu: { vi: "Bài 25. Bài tập về vật lí hạt nhân", en: "Lesson 25. Problems on nuclear physics" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 33, 34 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 33, 34 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we solve problems on nuclear physics.", "Chào cả lớp. Hôm nay chúng ta giải bài tập về vật lí hạt nhân."],
        ["We will review the whole chapter and practise the main types of problems.", "Ta sẽ ôn lại cả chương và luyện các dạng bài tập chính."]
      ],
      lenh: [["Take out your calculators and your notebooks.", "Các em lấy máy tính cầm tay và vở ra."], ["Sit in your groups, please.", "Các em ngồi theo nhóm."]],
      tu: [["problem", "/ˈprɒbləm/", "bài toán, bài tập"], ["nuclear physics", "/ˈnjuːkliə ˈfɪzɪks/", "vật lí hạt nhân"], ["review", "/rɪˈvjuː/", "ôn tập"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 33–34, tại lớp học; ti vi, máy tính, bảng phấn). Tiết 1 (slide 1–12): khởi động, hệ thống hoá, lưu ý, 3 bài tập ví dụ, dạng độ hụt khối – năng lượng liên kết – năng lượng phản ứng, bảng phân hạch/nhiệt hạch. Tiết 2 (slide 13–25): Phiếu học tập 1–3 (6 bài vận dụng SGK tr.121–122), thí nghiệm mô phỏng/video (slide 14), trắc nghiệm, vận dụng số và AI, củng cố, tổng kết. Slide 14 và 20 là phần thêm. SGK Vật lí 12 KNTT Bài 25 tr.119–122."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** hệ thống hoá kiến thức trọng tâm của chương: cấu trúc hạt nhân, phản ứng hạt nhân, năng lượng liên kết, hiện tượng phóng xạ.", en: "**Knowledge:** organise the key ideas of the chapter: nuclear structure, nuclear reactions, binding energy, radioactivity." },
          { vi: "Vận dụng kiến thức ở các mức nhận biết, thông hiểu, vận dụng để giải bài tập cơ bản và nâng cao; giải thích một số ứng dụng thực tiễn của vật lí hạt nhân.", en: "Use this knowledge to solve basic and harder problems; explain some real uses of nuclear physics." },
          { vi: "**Năng lực:** giải quyết vấn đề qua tính độ hụt khối, năng lượng toả ra/thu vào, xác định tuổi cổ vật, thạch học bằng định luật phóng xạ.", en: "**Skills:** solve problems on mass defect, energy released or absorbed, and the age of old objects and rocks with the decay law." },
          { vi: "**Phẩm chất:** chăm học; có trách nhiệm khi thảo luận nhóm; trung thực, cẩn thận khi ghi kết quả.", en: "**Qualities:** work hard; be responsible in group work; be honest and careful when you write down results." }
        ] }
      ],
      giang: [
        ["This is a problem-solving lesson. You will work in groups.", "Đây là tiết giải bài tập. Các em làm việc theo nhóm."],
        ["Be careful with units and powers of ten.", "Cẩn thận với đơn vị và luỹ thừa của mười."]
      ],
      hoiGV: [["What are the four main topics of this chapter?", "Bốn nội dung chính của chương là gì?", "Nuclear structure, reactions, binding energy, radioactivity (cấu trúc, phản ứng, năng lượng liên kết, phóng xạ)."]],
      lenh: [["Read the objectives aloud, please.", "Các em đọc to mục tiêu."]],
      tu: [["mass defect", "/mæs ˈdiːfekt/", "độ hụt khối"], ["binding energy", "/ˈbaɪndɪŋ ˈenədʒi/", "năng lượng liên kết"], ["age", "/eɪdʒ/", "tuổi"]],
      meo: "Mục tiêu rút gọn đúng ý từ “Yêu cầu cần đạt” của Phụ lục I."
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
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Tổ chức bảng dữ liệu số về khối lượng hạt nhân, độ hụt khối để tính năng lượng một cách hệ thống (slide 10).", en: "Organise a digital data table of nuclear masses and mass defects to calculate energies step by step (slide 10)." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Tạo, chỉnh sửa bảng hệ thống hoá phân hạch – nhiệt hạch dạng số (slide 12).", en: "Create and edit a digital summary table of fission and fusion (slide 12)." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng công cụ tính số hoặc mô phỏng để xác định tuổi cổ vật, thạch học (slide 14, 21).", en: "Use a digital calculator or a simulation to find the age of old objects and rocks (slides 14, 21)." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Trình bày quy trình xử lí dữ liệu của AI: dữ liệu khối lượng hạt → thuật toán tính năng lượng liên kết → đánh giá độ bền vững; dùng chatbot để kiểm chứng kết quả tính tuổi.", en: "Explain how AI handles data: particle masses → an algorithm for binding energy → judging stability; use a chatbot to check an age result." }],
            [{ vi: "AI – NLd", en: "AI – NLd" }, { vi: "Thay đổi tham số N₀, λ trong mô phỏng để quan sát độ phóng xạ thay đổi theo thời gian.", en: "Change N₀ and λ in a simulation to see how the activity changes with time." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: dùng AI như công cụ hỗ trợ tính toán phức hợp và mô phỏng quy luật phân rã – em vẫn phải tự kiểm tra kết quả.", en: "AI goal: use AI to help with complex calculations and decay simulations – you must still check the results yourself." } }
      ],
      giang: [
        ["Spreadsheets and AI can do long calculations for us.", "Bảng tính và AI có thể làm các phép tính dài thay ta."],
        ["But you must understand the physics and check the answer.", "Nhưng các em phải hiểu vật lí và kiểm tra đáp án."]
      ],
      hoiGV: [["Why should we check an answer from a chatbot?", "Vì sao phải kiểm tra đáp án do chatbot đưa ra?", "It can make mistakes with numbers and units (có thể sai số liệu, đơn vị)."]],
      lenh: [["Look at the table. Which slide uses a spreadsheet?", "Nhìn bảng. Slide nào dùng bảng tính?"]],
      tu: [["spreadsheet", "/ˈspredʃiːt/", "bảng tính"], ["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["parameter", "/pəˈræmɪtə(r)/", "tham số"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III."
    },

    /* ===== 4. Khởi động: ghép thẻ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Nhanh tay tinh mắt: ghép khái niệm với định nghĩa", en: "Quick eyes, quick hands: match each term with its meaning" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["nuclear reaction", "quá trình biến đổi hạt nhân này thành hạt nhân khác"],
            ["nuclear force", "lực tương tác giữa các nucleon trong hạt nhân"],
            ["mass defect", "tổng khối lượng các nucleon trừ khối lượng hạt nhân"],
            ["binding energy", "năng lượng tối thiểu để tách hạt nhân thành các nucleon riêng lẻ"],
            ["fission", "hạt nhân nặng vỡ thành hai hạt nhân nhẹ hơn"],
            ["fusion", "các hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn"],
            ["radioactive decay", "quá trình tự phát và ngẫu nhiên"],
            ["half-life", "thời gian để một nửa số hạt nhân hiện có bị phân rã"]
          ]
        } }
      ],
      giang: [
        ["Let's warm up. Match each English term with its Vietnamese meaning.", "Khởi động nhé. Ghép mỗi thuật ngữ tiếng Anh với nghĩa tiếng Việt."],
        ["Each student comes up once and turns over two cards.", "Mỗi bạn lên một lần và lật hai thẻ."]
      ],
      hoiGV: [["What is the difference between fission and fusion?", "Phân hạch và nhiệt hạch khác nhau thế nào?", "Fission splits a heavy nucleus; fusion joins light nuclei (phân hạch tách hạt nặng; nhiệt hạch kết hợp hạt nhẹ)."]],
      lenh: [["Team one, come to the board.", "Đội một lên bảng."]],
      tu: [["fusion", "/ˈfjuːʒn/", "nhiệt hạch (tổng hợp hạt nhân)"], ["half-life", "/ˈhɑːf laɪf/", "chu kì bán rã"], ["nuclear force", "/ˈnjuːkliə fɔːs/", "lực hạt nhân"]],
      meo: "Theo PowerPoint bộ KGV, trò chơi lật thẻ “nhanh tay tinh mắt” (8 cặp khái niệm – định nghĩa) → chuyển thành ghép thẻ Anh – Việt. Bộ PPTVL 12 khởi động bằng sơ đồ tư duy nộp Padlet → chuyển thành nhiệm vụ về nhà."
    },

    /* ===== 5. Hệ thống hoá ===== */
    {
      phut: 5,
      hd: { vi: "Hệ thống hoá kiến thức", en: "Key ideas of the chapter" },
      tieu: { vi: "Hệ thống công thức cần nhớ", en: "Formulas to remember" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nội dung", en: "Topic" }, { vi: "Hệ thức", en: "Formulas" }],
          hang: [
            [{ vi: "Cấu trúc hạt nhân", en: "Nuclear structure" }, { vi: "Hạt nhân X (Z, A): Z proton, A − Z neutron; R ≈ 1,2·10⁻¹⁵ · A^(1/3) m; N = (m/M) · N_A, N_A ≈ 6,02·10²³ mol⁻¹", en: "Nucleus X (Z, A): Z protons, A − Z neutrons; R ≈ 1.2 × 10⁻¹⁵ · A^(1/3) m; N = (m/M) · N_A, N_A ≈ 6.02 × 10²³ mol⁻¹" }],
            [{ vi: "Năng lượng liên kết", en: "Binding energy" }, { vi: "Δm = Z·m_p + (A − Z)·m_n − m_X; E_lk = Δm·c²; E_lkr càng lớn, hạt nhân càng bền; 1 amu = 931,5 MeV/c²", en: "Δm = Z·m_p + (A − Z)·m_n − m_X; E_lk = Δm·c²; the larger E_lkr, the more stable; 1 amu = 931.5 MeV/c²" }],
            [{ vi: "Phản ứng hạt nhân", en: "Nuclear reactions" }, { vi: "Bảo toàn số khối A và điện tích Z; E = (m_trước − m_sau)·c²: E > 0 toả, E < 0 thu năng lượng", en: "A and Z are conserved; E = (m_before − m_after)·c²: E > 0 released, E < 0 absorbed" }],
            [{ vi: "Phóng xạ", en: "Radioactivity" }, { vi: "N = N₀·2^(−t/T) = N₀·e^(−λt); H = λN = H₀·2^(−t/T); λ = ln2/T; t = T·log₂(N₀/N)", en: "N = N₀·2^(−t/T) = N₀·e^(−λt); H = λN = H₀·2^(−t/T); λ = ln2/T; t = T·log₂(N₀/N)" }]
          ]
        } },
        { p: { vi: "Đổi đơn vị: 1 MeV = 1,6·10⁻¹³ J; 1 Ci = 3,7·10¹⁰ Bq; 1 năm ≈ 3,156·10⁷ s.", en: "Units: 1 MeV = 1.6 × 10⁻¹³ J; 1 Ci = 3.7 × 10¹⁰ Bq; 1 year ≈ 3.156 × 10⁷ s." } }
      ],
      giang: [
        ["Here are all the formulas of the chapter in one table.", "Đây là tất cả công thức của chương trong một bảng."],
        ["Remember: in a nuclear reaction, mass number and charge are conserved.", "Nhớ: trong phản ứng hạt nhân, số khối và điện tích được bảo toàn."],
        ["Always change the time into seconds before you calculate the activity in becquerels.", "Luôn đổi thời gian ra giây trước khi tính độ phóng xạ theo becquerel."]
      ],
      hoiGV: [
        ["Is mass conserved in a nuclear reaction?", "Khối lượng có bảo toàn trong phản ứng hạt nhân không?", "No; the mass difference becomes energy (không; độ chênh khối lượng chuyển thành năng lượng)."],
        ["After 3 half-lives, what fraction is left?", "Sau 3 chu kì bán rã còn lại bao nhiêu phần?", "1/8 = 12.5%."]
      ],
      lenh: [["Copy this table into your notebook.", "Chép bảng này vào vở."]],
      tu: [["conserve", "/kənˈsɜːv/", "bảo toàn"], ["activity", "/ækˈtɪvəti/", "độ phóng xạ"], ["decay constant", "/dɪˈkeɪ ˈkɒnstənt/", "hằng số phóng xạ"]],
      meo: "Theo PowerPoint của thầy (đáp án trò chơi: các định nghĩa và công thức Δm, H) và mục I SGK, trang bài học. Có thể cho HS chép bảng này làm khung sơ đồ tư duy."
    },

    /* ===== 6. I. Lưu ý ===== */
    {
      phut: 3,
      hd: { vi: "I. Một số lưu ý khi giải bài tập", en: "I. Tips for solving problems" },
      tieu: { vi: "Ba loại bài tập về vật lí hạt nhân", en: "Three types of problems on nuclear physics" },
      khoi: [
        { ds: [
          { vi: "**Bài tập định tính:** mô tả cấu tạo hạt nhân, đặc điểm của hạt nhân tham gia phản ứng, tính chất của các tia phóng xạ, giải thích ứng dụng trong đời sống và kĩ thuật.", en: "**Qualitative problems:** describe nuclei, the nuclei in a reaction, the properties of radiation, and explain uses in life and technology." },
          { vi: "**Bài tập định lượng:** vận dụng công thức để xác định số lượng, loại nucleon; khối lượng, số hạt nhân hoặc thời gian phóng xạ của mẫu.", en: "**Quantitative problems:** use formulas to find the number and type of nucleons; the mass, the number of nuclei or the decay time of a sample." },
          { vi: "**Bài tập thực tiễn:** liên hệ kiến thức với thực tế; trừu tượng hoá, khái quát hoá tình huống thành mô hình vật lí rồi giải.", en: "**Real-life problems:** link physics to real situations; turn the situation into a physics model, then solve it." }
        ], so: true },
        { ghiNho: [{ vi: "Các bước: đọc kĩ – tóm tắt, đổi đơn vị – chọn định luật, công thức – tính – kiểm tra đơn vị và độ hợp lí của kết quả.", en: "Steps: read carefully – list the data and change units – choose the law or formula – calculate – check the units and whether the answer is sensible." }] }
      ],
      giang: [
        ["There are three types of problems: qualitative, quantitative and real-life.", "Có ba loại bài tập: định tính, định lượng và thực tiễn."],
        ["For real-life problems, first build a simple physics model.", "Với bài tập thực tiễn, trước hết hãy xây dựng một mô hình vật lí đơn giản."]
      ],
      hoiGV: [["Which type needs no calculation?", "Loại nào không cần tính toán?", "Qualitative problems (bài tập định tính)."]],
      lenh: [["Read the steps aloud together.", "Cả lớp cùng đọc to các bước."]],
      tu: [["qualitative", "/ˈkwɒlɪtətɪv/", "định tính"], ["quantitative", "/ˈkwɒntɪtətɪv/", "định lượng"], ["model", "/ˈmɒdl/", "mô hình"]],
      meo: "Theo cả hai bộ PowerPoint (mục I, SGK tr.119). Bộ PPTVL 12 cho HS tự đọc SGK rồi nêu lưu ý."
    },

    /* ===== 7. Ví dụ 1 ===== */
    {
      phut: 4,
      hd: { vi: "II. Bài tập ví dụ", en: "II. Worked examples" },
      tieu: { vi: "Ví dụ 1 (định tính): mẫu phóng xạ và tĩnh điện kế", en: "Example 1 (qualitative): a radioactive sample and an electroscope" },
      khoi: [
        { p: { vi: "Giải thích tại sao khi đưa mẫu phóng xạ vào gần đầu thu điện của một tĩnh điện kế đã tích điện thì độ lệch của kim điện kế giảm rất nhanh.", en: "Explain why the needle of a charged electroscope falls very quickly when a radioactive sample is brought near its top." } },
        { ds: [
          { vi: "Kim giảm độ lệch ⇒ tĩnh điện kế mất bớt điện tích hoặc nhận điện tích trái dấu.", en: "The needle falls ⇒ the electroscope loses charge or gains opposite charge." },
          { vi: "Nếu do hạt mang điện trái dấu bắn vào: tĩnh điện kế trung hoà rồi tích điện trái dấu ⇒ kim giảm rồi lại tăng – **không** giống hiện tượng.", en: "If opposite charges hit it: it would become neutral, then charged the other way ⇒ the needle falls then rises again – **not** what we see." },
          { vi: "Vậy nguyên nhân là tia phóng xạ **ion hoá không khí** ⇒ không khí dẫn điện tốt hơn ⇒ điện tích thoát ra môi trường, kim nhanh chóng về 0.", en: "So the rays **ionise the air** ⇒ the air conducts better ⇒ the charge leaks away and the needle quickly drops to zero." }
        ], so: true }
      ],
      giang: [
        ["Radiation ionises the air, so the air conducts electricity.", "Tia phóng xạ ion hoá không khí nên không khí dẫn điện."],
        ["We test two possible reasons and keep the one that matches what we see.", "Ta xét hai khả năng và giữ lại khả năng khớp với hiện tượng."]
      ],
      hoiGV: [["Which ray ionises the air most strongly?", "Tia nào ion hoá không khí mạnh nhất?", "Alpha rays (tia α)."]],
      lenh: [["Groups one and two, present Example 1.", "Nhóm một và hai trình bày Ví dụ 1."]],
      tu: [["electroscope", "/ɪˈlektrəskəʊp/", "tĩnh điện kế"], ["ionise", "/ˈaɪənaɪz/", "ion hoá"], ["needle", "/ˈniːdl/", "kim (đồng hồ)"]],
      meo: "Theo cả hai bộ PowerPoint (Ví dụ 1). Bộ PPTVL 12 chia: nhóm 1, 2 – ví dụ 1; nhóm 3, 4 – ví dụ 2; nhóm 5, 6 – ví dụ 3, giải không xem lời giải SGK."
    },

    /* ===== 8. Ví dụ 2 ===== */
    {
      phut: 4,
      hd: { vi: "II. Bài tập ví dụ", en: "II. Worked examples" },
      tieu: { vi: "Ví dụ 2: viết phương trình phân hạch", en: "Example 2: write a fission equation" },
      khoi: [
        { p: { vi: "Viết phương trình phân hạch của ²³⁵₉₂U khi hấp thụ 1 neutron, biết sản phẩm gồm ¹⁴⁰₅₈Ce, ⁹⁴₄₀Zr, các neutron và các tia β⁻.", en: "Write the fission equation of ²³⁵₉₂U when it absorbs one neutron. The products are ¹⁴⁰₅₈Ce, ⁹⁴₄₀Zr, some neutrons and some β⁻ particles." } },
        { p: { vi: "²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₈Ce + ⁹⁴₄₀Zr + x ¹₀n + y ⁰₋₁e", en: "²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₈Ce + ⁹⁴₄₀Zr + x ¹₀n + y ⁰₋₁e" } },
        { ds: [
          { vi: "Bảo toàn số khối: 235 + 1 = 140 + 94 + x ⇒ **x = 2**.", en: "Mass number: 235 + 1 = 140 + 94 + x ⇒ **x = 2**." },
          { vi: "Bảo toàn điện tích: 92 + 0 = 58 + 40 − y ⇒ **y = 6**.", en: "Charge: 92 + 0 = 58 + 40 − y ⇒ **y = 6**." }
        ] },
        { ghiNho: [{ vi: "²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₈Ce + ⁹⁴₄₀Zr + 2 ¹₀n + 6 ⁰₋₁e", en: "²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₈Ce + ⁹⁴₄₀Zr + 2 ¹₀n + 6 ⁰₋₁e" }] }
      ],
      giang: [
        ["Two unknowns, two conservation laws, so we can find both.", "Hai ẩn, hai định luật bảo toàn nên tìm được cả hai."],
        ["An electron has mass number zero and charge minus one.", "Electron có số khối 0 và điện tích −1."]
      ],
      hoiGV: [["Why are there two neutrons, not one?", "Vì sao có hai neutron chứ không phải một?", "Mass number must balance: 236 = 234 + 2 (số khối phải cân bằng)."]],
      lenh: [["Groups three and four, write the equation on the board.", "Nhóm ba và bốn viết phương trình lên bảng."]],
      tu: [["equation", "/ɪˈkweɪʒn/", "phương trình"], ["unknown", "/ˌʌnˈnəʊn/", "ẩn số"]],
      meo: "Theo cả hai bộ PowerPoint (Ví dụ 2); kí hiệu hạt nhân bị mất khi đọc tệp → viết lại theo SGK."
    },

    /* ===== 9. Ví dụ 3 ===== */
    {
      phut: 5,
      hd: { vi: "II. Bài tập ví dụ", en: "II. Worked examples" },
      tieu: { vi: "Ví dụ 3 (thực tiễn): lịch bảo dưỡng máy xạ trị ⁶⁰Co", en: "Example 3 (real life): servicing a ⁶⁰Co radiotherapy machine" },
      khoi: [
        { p: { vi: "Nguồn ⁶⁰₂₇Co có T = 5,3 năm. Máy phải bảo dưỡng (hiệu chỉnh chùm tia) trước khi độ phóng xạ giảm 7% và phải thay nguồn khi độ phóng xạ giảm 50%. Lập lịch bảo dưỡng và thay nguồn.", en: "A ⁶⁰₂₇Co source has T = 5.3 years. The machine must be serviced (beam re-adjusted) before the activity falls by 7%, and the source replaced when the activity falls by 50%. Make the schedule." } },
        { ds: [
          { vi: "H = H₀·2^(−t/T). Bảo dưỡng: H/H₀ = 0,93 ⇒ t_bd = T·log₂(1/0,93) ≈ 0,105 · 5,3 năm ≈ 0,555 năm ≈ **6,7 tháng**.", en: "H = H₀·2^(−t/T). Service: H/H₀ = 0.93 ⇒ t_s = T·log₂(1/0.93) ≈ 0.105 × 5.3 years ≈ 0.555 years ≈ **6.7 months**." },
          { vi: "Thay nguồn: H/H₀ = 0,5 ⇒ t_tm = T = **5,3 năm**.", en: "Replace: H/H₀ = 0.5 ⇒ t_r = T = **5.3 years**." },
          { vi: "Lịch: bảo dưỡng **6 tháng một lần** (trước mốc 6,7 tháng), thay nguồn sau mỗi **5,3 năm**.", en: "Schedule: service **every 6 months** (before 6.7 months), replace the source **every 5.3 years**." }
        ], so: true },
        { hoi: {
          cau: { vi: "Sau 10,6 năm sử dụng (nếu không thay), độ phóng xạ của nguồn ⁶⁰Co còn bao nhiêu phần trăm?", en: "After 10.6 years (with no replacement), what percentage of the ⁶⁰Co activity is left?" },
          chon: [{ vi: "50%", en: "50%" }, { vi: "25%", en: "25%" }, { vi: "12,5%", en: "12.5%" }, { vi: "7%", en: "7%" }],
          dung: 1,
          giai: { vi: "10,6 năm = 2T ⇒ H/H₀ = 2⁻² = 25%.", en: "10.6 years = 2T ⇒ H/H₀ = 2⁻² = 25%." }
        } }
      ],
      giang: [
        ["The activity must not fall by more than seven percent before each service.", "Độ phóng xạ không được giảm quá bảy phần trăm trước mỗi lần bảo dưỡng."],
        ["We round down to six months to be safe.", "Ta làm tròn xuống sáu tháng để đảm bảo an toàn."]
      ],
      hoiGV: [["Why do we round 6.7 months down, not up?", "Vì sao làm tròn 6,7 tháng xuống chứ không lên?", "Service must happen before the 7% drop (phải bảo dưỡng trước khi giảm 7%)."]],
      lenh: [["Groups five and six, show your schedule.", "Nhóm năm và sáu trình bày lịch của nhóm."]],
      tu: [["schedule", "/ˈʃedjuːl/", "lịch trình"], ["service", "/ˈsɜːvɪs/", "bảo dưỡng"], ["replace", "/rɪˈpleɪs/", "thay thế"]],
      meo: "Theo cả hai bộ PowerPoint (Ví dụ 3): t_bd ≈ 6,65 tháng, lịch 6 tháng/lần, thay nguồn sau 5,3 năm. Câu hỏi nhanh 2T do người soạn thêm."
    },

    /* ===== 10. Dạng: độ hụt khối – năng lượng liên kết (NLS 1.3) ===== */
    {
      phut: 6,
      hd: { vi: "Dạng bài: năng lượng liên kết", en: "Problem type: binding energy" },
      tieu: { vi: "Bảng dữ liệu số: độ hụt khối và năng lượng liên kết riêng (1.3.NC1a)", en: "Digital data table: mass defect and binding energy per nucleon (1.3.NC1a)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Hạt nhân", en: "Nucleus" }, { vi: "m (amu)", en: "m (amu)" }, { vi: "Δm (amu)", en: "Δm (amu)" }, { vi: "E_lk (MeV)", en: "E_lk (MeV)" }, { vi: "E_lkr (MeV/nucleon)", en: "E_lkr (MeV/nucleon)" }],
          hang: [
            [{ vi: "⁴₂He", en: "⁴₂He" }, { vi: "4,0015", en: "4.0015" }, { vi: "0,03038", en: "0.03038" }, { vi: "28,3", en: "28.3" }, { vi: "7,07", en: "7.07" }],
            [{ vi: "¹²₆C", en: "¹²₆C" }, { vi: "11,99671", en: "11.99671" }, { vi: "0,09893", en: "0.09893" }, { vi: "92,2", en: "92.2" }, { vi: "7,68", en: "7.68" }],
            [{ vi: "⁵⁶₂₆Fe", en: "⁵⁶₂₆Fe" }, { vi: "55,92066", en: "55.92066" }, { vi: "0,52842", en: "0.52842" }, { vi: "492", en: "492" }, { vi: "**8,79**", en: "**8.79**" }],
            [{ vi: "²³⁵₉₂U", en: "²³⁵₉₂U" }, { vi: "234,99342", en: "234.99342" }, { vi: "1,91472", en: "1.91472" }, { vi: "1 784", en: "1 784" }, { vi: "7,59", en: "7.59" }]
          ]
        } },
        { cot: [
          [
            { p: { vi: "Bảng tính (Excel, Google Sheets): cột B = Z, C = A, D = m. Ô E2: `=B2*1.00728+(C2-B2)*1.00866-D2` (Δm); F2: `=E2*931.5` (E_lk); G2: `=F2/C2`; kéo công thức xuống các dòng.", en: "Spreadsheet: column B = Z, C = A, D = m. Cell E2: `=B2*1.00728+(C2-B2)*1.00866-D2` (Δm); F2: `=E2*931.5` (E_lk); G2: `=F2/C2`; fill the formulas down." } },
            { p: { vi: "**Kết luận:** ⁵⁶Fe có năng lượng liên kết riêng lớn nhất ⇒ bền nhất; hạt nhân rất nhẹ và rất nặng kém bền hơn – vì vậy nhiệt hạch và phân hạch đều toả năng lượng.", en: "**Conclusion:** ⁵⁶Fe has the largest binding energy per nucleon ⇒ the most stable; very light and very heavy nuclei are less stable – so both fusion and fission release energy." } }
          ],
          [
            { hinh: "vl12-bai25/nang-luong-lien-ket-rieng.svg", alt: "Đồ thị năng lượng liên kết riêng theo số khối: tăng nhanh ở hạt nhân nhẹ, lớn nhất ở sắt 56 (8,79 MeV/nucleon), giảm dần đến urani 235 (7,59 MeV/nucleon)", w: 780, h: 450, chu: { vi: "E_lkr lớn nhất ở vùng ⁵⁶Fe; nhiệt hạch và phân hạch đều tiến về phía E_lkr lớn hơn.", en: "E_lkr is largest near ⁵⁶Fe; fusion and fission both move towards larger E_lkr." } }
          ]
        ] }
      ],
      giang: [
        ["First find the mass defect, then multiply by 931.5 to get mega-electronvolts.", "Trước hết tìm độ hụt khối, rồi nhân với 931,5 để ra MeV."],
        ["Divide by the mass number to compare stability.", "Chia cho số khối để so sánh độ bền."],
        ["A spreadsheet repeats the same steps for many nuclei without mistakes.", "Bảng tính lặp lại các bước cho nhiều hạt nhân mà không nhầm."]
      ],
      hoiGV: [
        ["Check the helium row: what is Δm?", "Kiểm tra dòng helium: Δm bằng bao nhiêu?", "2 × 1.00728 + 2 × 1.00866 − 4.0015 = 0.03038 amu."],
        ["Which nucleus is the most stable?", "Hạt nhân nào bền nhất?", "Iron-56 (sắt 56)."]
      ],
      lenh: [["Each group types the table into a spreadsheet and checks one row by hand.", "Mỗi nhóm nhập bảng vào bảng tính và tự tính tay kiểm tra một dòng."]],
      tu: [["stable", "/ˈsteɪbl/", "bền vững"], ["per nucleon", "/pə ˈnjuːkliɒn/", "trên mỗi nucleon"], ["fill down", "/fɪl daʊn/", "kéo (sao chép) công thức xuống"]],
      meo: "Năng lực số 1.3.NC1a và AI – NLc (quy trình dữ liệu khối lượng → thuật toán tính năng lượng liên kết → đánh giá độ bền) theo Phụ lục I/III; không có trong PowerPoint. Khối lượng hạt nhân do người soạn tính (xem chú thích đầu tệp); m_p = 1,00728 amu, m_n = 1,00866 amu. Máy tính dùng dấu phẩy thập phân thì gõ 1,00728 và dấu ; trong công thức. Kí hiệu E_lk, E_lkr thống nhất với Bài 22. Hình nang-luong-lien-ket-rieng.svg tự vẽ: 4 điểm của bảng (xanh) và ²H, ¹²⁰Sn, ²⁰⁸Pb (giá trị tra cứu: 1,11; 8,51; 7,87 MeV/nucleon), đường xám chỉ là xu hướng."
    },

    /* ===== 11. Dạng: năng lượng phản ứng ===== */
    {
      phut: 5,
      hd: { vi: "Dạng bài: năng lượng phản ứng", en: "Problem type: reaction energy" },
      tieu: { vi: "Phản ứng toả hay thu năng lượng?", en: "Is energy released or absorbed?" },
      khoi: [
        { p: { vi: "**Bài 1.** ⁴₂He + ²⁷₁₃Al → ³⁰₁₅P + ¹₀n. Cho m_α = 4,0015 amu; m_Al = 26,97435 amu; m_P = 29,97005 amu; m_n = 1,00867 amu.", en: "**Problem 1.** ⁴₂He + ²⁷₁₃Al → ³⁰₁₅P + ¹₀n. Given m_α = 4.0015 amu; m_Al = 26.97435 amu; m_P = 29.97005 amu; m_n = 1.00867 amu." } },
        { p: { vi: "m_trước − m_sau = 30,97585 − 30,97872 = −0,00287 amu ⇒ E = −0,00287 · 931,5 ≈ **−2,67 MeV**: phản ứng **thu** 2,67 MeV.", en: "m_before − m_after = 30.97585 − 30.97872 = −0.00287 amu ⇒ E = −0.00287 × 931.5 ≈ **−2.67 MeV**: the reaction **absorbs** 2.67 MeV." } },
        { p: { vi: "**Bài 2.** Nhiệt hạch ²₁H + ³₁H → ⁴₂He + ¹₀n. Cho m_D = 2,01355 amu; m_T = 3,01550 amu; m_He = 4,0015 amu; m_n = 1,00866 amu.", en: "**Problem 2.** Fusion ²₁H + ³₁H → ⁴₂He + ¹₀n. Given m_D = 2.01355 amu; m_T = 3.01550 amu; m_He = 4.0015 amu; m_n = 1.00866 amu." } },
        { hoi: {
          cau: { vi: "Năng lượng phản ứng ở Bài 2 là", en: "The reaction energy in Problem 2 is" },
          chon: [{ vi: "toả 17,6 MeV.", en: "17.6 MeV released." }, { vi: "thu 17,6 MeV.", en: "17.6 MeV absorbed." }, { vi: "toả 2,67 MeV.", en: "2.67 MeV released." }, { vi: "toả 200 MeV.", en: "200 MeV released." }],
          dung: 0,
          giai: { vi: "Δm = 5,02905 − 5,01016 = 0,01889 amu ⇒ E ≈ 0,01889 · 931,5 ≈ 17,6 MeV > 0: toả năng lượng.", en: "Δm = 5.02905 − 5.01016 = 0.01889 amu ⇒ E ≈ 0.01889 × 931.5 ≈ 17.6 MeV > 0: energy is released." }
        } }
      ],
      giang: [
        ["If the products are lighter, energy is released.", "Nếu sản phẩm nhẹ hơn thì phản ứng toả năng lượng."],
        ["If the products are heavier, energy must be supplied.", "Nếu sản phẩm nặng hơn thì phải cung cấp năng lượng."]
      ],
      hoiGV: [["Where does the energy for Problem 1 come from?", "Năng lượng cho phản ứng Bài 1 lấy từ đâu?", "From the kinetic energy of the alpha particle (từ động năng của hạt α)."]],
      lenh: [["Work in pairs. Calculate the mass before and after.", "Làm theo cặp. Tính khối lượng trước và sau phản ứng."]],
      tu: [["release", "/rɪˈliːs/", "toả ra"], ["absorb", "/əbˈzɔːb/", "thu vào"], ["product", "/ˈprɒdʌkt/", "sản phẩm"]],
      meo: "Bài 1 lấy từ câu 13 trắc nghiệm bộ PPTVL 12 (đáp án “thu vào 2,673405 MeV”); khối lượng ³⁰P bị mất khi đọc tệp → dùng 29,97005 amu khớp đáp án. Bài 2 do người soạn thêm theo yêu cầu tính năng lượng toả ra của Phụ lục I. Hết khoảng 40 phút tiết 1."
    },

    /* ===== 12. Bảng phân hạch – nhiệt hạch (NLS 3.1) ===== */
    {
      phut: 3,
      hd: { vi: "Hệ thống hoá dạng số", en: "Digital summary" },
      tieu: { vi: "Bảng so sánh phân hạch và nhiệt hạch (3.1.NC1a)", en: "Comparing fission and fusion (3.1.NC1a)" },
      khoi: [
        { hinh: "vl12-bai25/phan-hach-nhiet-hach.svg", alt: "Sơ đồ phân hạch: neutron bắn vào urani 235 tạo hai hạt nhân nhẹ hơn và 2–3 neutron; sơ đồ nhiệt hạch: deuterium và tritium kết hợp thành heli 4 và một neutron", w: 900, h: 360, chu: { vi: "Phân hạch: hạt nặng vỡ ra; nhiệt hạch: hạt nhẹ kết hợp lại.", en: "Fission: a heavy nucleus splits; fusion: light nuclei join." } },
        { bang: {
          dau: [{ vi: "Tiêu chí", en: "Feature" }, { vi: "Phân hạch", en: "Fission" }, { vi: "Nhiệt hạch", en: "Fusion" }],
          hang: [
            [{ vi: "Bản chất", en: "What happens" }, { vi: "Hạt nhân nặng (²³⁵U, ²³⁹Pu) hấp thụ neutron chậm, vỡ thành 2 hạt nhân nhẹ hơn + 2–3 neutron", en: "A heavy nucleus (²³⁵U, ²³⁹Pu) absorbs a slow neutron and splits into 2 lighter nuclei + 2–3 neutrons" }, { vi: "Hai hạt nhân nhẹ (²H, ³H) kết hợp thành hạt nhân nặng hơn", en: "Two light nuclei (²H, ³H) join into a heavier nucleus" }],
            [{ vi: "Điều kiện", en: "Condition" }, { vi: "Có neutron kích thích; khối lượng đủ lớn để phản ứng dây chuyền", en: "Neutrons to start it; enough mass for a chain reaction" }, { vi: "Nhiệt độ rất cao, cỡ 10⁷–10⁸ K", en: "Very high temperature, about 10⁷–10⁸ K" }],
            [{ vi: "Năng lượng", en: "Energy" }, { vi: "≈ 200 MeV/phản ứng ≈ 0,85 MeV/nucleon", en: "≈ 200 MeV per reaction ≈ 0.85 MeV per nucleon" }, { vi: "17,6 MeV/phản ứng ≈ 3,5 MeV/nucleon", en: "17.6 MeV per reaction ≈ 3.5 MeV per nucleon" }],
            [{ vi: "Ứng dụng, nơi xảy ra", en: "Uses, where" }, { vi: "Nhà máy điện hạt nhân; bom nguyên tử", en: "Nuclear power plants; atomic bombs" }, { vi: "Mặt Trời, các sao; bom nhiệt hạch; lò nhiệt hạch đang nghiên cứu", en: "The Sun and stars; hydrogen bombs; fusion reactors (still in research)" }]
          ]
        } },
        { p: { vi: "Nhiệm vụ số: mỗi nhóm tạo bảng này trong Google Docs/Sheets dùng chung, thêm 1 dòng “Chất thải” và 1 dòng “Ví dụ phương trình”, định dạng màu cho từng cột.", en: "Digital task: each group makes this table in a shared Google Doc or Sheet, adds a “Waste” row and an “Example equation” row, and colours each column." } }
      ],
      giang: [
        ["Fusion gives more energy per nucleon than fission.", "Nhiệt hạch toả năng lượng trên mỗi nucleon lớn hơn phân hạch."],
        ["But fusion needs a temperature of tens of millions of kelvins.", "Nhưng nhiệt hạch cần nhiệt độ hàng chục triệu kelvin."]
      ],
      hoiGV: [["Check: 17.6 MeV shared by 5 nucleons is how much per nucleon?", "Kiểm tra: 17,6 MeV chia cho 5 nucleon được bao nhiêu mỗi nucleon?", "About 3.5 MeV (khoảng 3,5 MeV)."]],
      lenh: [["Finish the extra rows at home and share the link with the class.", "Hoàn thành các dòng thêm ở nhà và chia sẻ đường dẫn cho lớp."]],
      tu: [["chain reaction", "/tʃeɪn riˈækʃn/", "phản ứng dây chuyền"], ["star", "/stɑː(r)/", "ngôi sao"], ["temperature", "/ˈtemprətʃə(r)/", "nhiệt độ"]],
      meo: "Năng lực số 3.1.NC1a (Phụ lục I/III). Số liệu 0,85 và 3,5 MeV/nucleon do người soạn tính (200/236; 17,6/5). Hình phan-hach-nhiet-hach.svg tự vẽ (sản phẩm phân hạch lấy theo Ví dụ 2). Hết tiết 1."
    },

    /* ===== 13. PHT 1 ===== */
    {
      phut: 6,
      hd: { vi: "Luyện tập · Phiếu học tập 1", en: "Exercises · Worksheet 1" },
      tieu: { vi: "Bài 1, 2: hạt α và lá vàng; ước lượng chu kì bán rã", en: "Problems 1, 2: alpha particles and gold foil; estimating a half-life" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Lực nào đã làm thay đổi phương chuyển động của hạt α (⁴₂He) khi bắn vào lá vàng mỏng?", en: "1. Which force changes the direction of an alpha particle (⁴₂He) fired at a thin gold foil?" },
          chon: [{ vi: "Lực hạt nhân giúp hạt nhân ¹⁹⁷₇₉Au đẩy ⁴₂He.", en: "The nuclear force lets ¹⁹⁷₇₉Au push ⁴₂He away." }, { vi: "Lực hạt nhân giúp hạt nhân ¹⁹⁷₇₉Au hút ⁴₂He.", en: "The nuclear force lets ¹⁹⁷₇₉Au pull ⁴₂He." }, { vi: "Lực đẩy tĩnh điện giữa hạt nhân ¹⁹⁷₇₉Au và ⁴₂He.", en: "Electrostatic repulsion between the ¹⁹⁷₇₉Au nucleus and ⁴₂He." }, { vi: "Lực hút tĩnh điện giữa các electron của nguyên tử vàng và ⁴₂He.", en: "Electrostatic attraction between the gold electrons and ⁴₂He." }],
          dung: 2,
          giai: { vi: "Hạt nhân vàng và hạt α đều mang điện dương nên đẩy nhau. Lực hạt nhân chỉ tác dụng ở khoảng cách cỡ kích thước hạt nhân.", en: "The gold nucleus and the alpha particle are both positive, so they repel. The nuclear force only acts at distances about the size of a nucleus." }
        } },
        { hinh: "vl12-bai25/do-thi-do-phong-xa.svg", alt: "Đồ thị độ phóng xạ H theo thời gian t từ Bảng 25.1, đường đứt nét chỉ H bằng một nửa giá trị ban đầu tại khoảng 35–40 s", w: 820, h: 370, chu: { vi: "2. Bảng 25.1: t = 0; 30; 60; 120; 180; 240; 300; 360 s – H = 151; 85; 55; 31; 22; 15; 11; 9 Bq. H giảm còn ≈ 75 Bq sau ≈ 37 s ⇒ T ≈ 35–40 s (tính từ 2 điểm đầu: T = 30·ln2/ln(151/85) ≈ 36 s).", en: "2. Table 25.1: t = 0; 30; 60; 120; 180; 240; 300; 360 s – H = 151; 85; 55; 31; 22; 15; 11; 9 Bq. H falls to ≈ 75 Bq after ≈ 37 s ⇒ T ≈ 35–40 s (from the first two points: T = 30·ln2/ln(151/85) ≈ 36 s)." } }
      ],
      giang: [
        ["Plot the points, draw a smooth curve, then find when H is half of its first value.", "Chấm các điểm, vẽ đường cong trơn, rồi tìm lúc H bằng một nửa giá trị ban đầu."],
        ["Real measurements have errors, so we only estimate the half-life.", "Số liệu đo thực tế có sai số nên ta chỉ ước lượng chu kì bán rã."]
      ],
      hoiGV: [
        ["Why is the nuclear force not the answer?", "Vì sao không phải lực hạt nhân?", "Its range is very short, about 10⁻¹⁵ m (tầm tác dụng rất ngắn)."],
        ["From 151 Bq, after one half-life H should be about…?", "Từ 151 Bq, sau một chu kì bán rã H khoảng…?", "75 Bq."]
      ],
      lenh: [["Draw the graph on graph paper in two minutes.", "Vẽ đồ thị trên giấy kẻ ô trong hai phút."]],
      tu: [["gold foil", "/ɡəʊld fɔɪl/", "lá vàng mỏng"], ["repel", "/rɪˈpel/", "đẩy nhau"], ["estimate", "/ˈestɪmeɪt/", "ước lượng"], ["graph", "/ɡrɑːf/", "đồ thị"]],
      meo: "Theo Phiếu học tập 1 bộ KGV (câu 1, 2) và lời giải bộ PPTVL 12 (Bảng 25.1, T = 35 s). SGK Bài 1, 2 tr.121. Bảng 25.1: lời giải vietjack.com dùng H₀ = 151 Bq, H = 85 Bq ở t = 30 s → T ≈ 36,2 s (khớp số liệu ở đây); loigiaihay.com ghi T = 30 s (đọc thô từ đồ thị); trang bài học (json) ghi bảng khác (T = 60 s) – không dùng. Số liệu không theo đúng một hàm mũ (các lần giảm một nửa về sau dài hơn) → chỉ ước lượng từ nửa chu kì đầu; đường cong trong hình được vẽ trơn qua các điểm đo (13/12/2026), cắt H₀/2 tại ≈ 37 s."
    },

    /* ===== 14. Thí nghiệm: định luật phóng xạ – mô phỏng và đo thật ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment corner" },
      tieu: { vi: "Định luật phóng xạ: mô phỏng 1 000 hạt nhân và thí nghiệm đo chu kì bán rã thật", en: "The decay law: 1,000 nuclei in a simulation and a real half-life experiment" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Định luật phóng xạ (Walter Fendt)", en: "Law of radioactive decay (Walter Fendt)" },
              url: "https://www.walter-fendt.de/html5/phen/lawdecay_en.htm",
              nguon: "walter-fendt.de – Walter Fendt, miễn phí", kiem: "13/12/2026: WebFetch mở được, tiêu đề “Law of radioactive decay”; 1 000 hạt nhân, T = 20 s, đồ thị N/N₀ theo t, nút Pause/Resume, Reset",
              ds: [
                { vi: "Dự đoán: T = 20 s; sau 20 s, 40 s, 60 s còn khoảng bao nhiêu hạt nhân trong 1 000? (500; 250; 125).", en: "Predict: T = 20 s; how many of the 1,000 nuclei are left after 20 s, 40 s and 60 s? (500; 250; 125)." },
                { vi: "Bấm nút vàng để chạy; bấm Pause ở khoảng 20 s, 40 s, 60 s và đọc số hạt còn lại (mỗi lần dừng thêm 1 điểm xanh trên đồ thị).", en: "Press the yellow button to start; press Pause at about 20 s, 40 s and 60 s and read the number left (each pause adds a blue point to the graph)." },
                { vi: "Quan sát: các điểm nằm gần nhưng không đúng trên đường N = N₀·2^(−t/T) vì phân rã là ngẫu nhiên → giải thích vì sao Bảng 25.1 chỉ ước lượng được T.", en: "Observe: the points are close to, but not exactly on, the curve N = N₀·2^(−t/T) because decay is random → this is why we can only estimate T from Table 25.1." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Đo chu kì bán rã của protactinium-234m bằng ống đếm Geiger", en: "Measuring the half-life of protactinium-234m with a Geiger counter" },
              yt: "AulNVCMwLsk",
              nguon: "YouTube – kênh A Level Physics HQ, miễn phí", kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Experiment to determine the half life of protactinium-234m”, tác giả “A Level Physics HQ”",
              ds: [
                { vi: "Ống đếm Geiger đặt sát bình chứa; đếm số xung trong mỗi 10 s, lặp lại nhiều lần; trừ số đếm phông nền.", en: "A Geiger counter is put next to the bottle; count the pulses in each 10 s, many times; subtract the background count." },
                { vi: "Vẽ đồ thị số đếm theo thời gian, tìm thời gian để số đếm còn một nửa → T ≈ 70 s (khoảng 1,2 phút).", en: "Plot the count rate against time and find when it falls to half → T ≈ 70 s (about 1.2 minutes)." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's see the decay law in a simulation and in a real experiment.", "Cùng quan sát định luật phóng xạ trong mô phỏng và trong thí nghiệm thật."],
        ["Each red dot is a nucleus. It turns black when it decays.", "Mỗi chấm đỏ là một hạt nhân. Nó chuyển sang màu đen khi phân rã."],
        ["We cannot say when one nucleus will decay, but half of a large number decays in one half-life.", "Ta không biết khi nào một hạt nhân phân rã, nhưng một nửa của số rất lớn hạt nhân sẽ phân rã sau một chu kì bán rã."],
        ["In the real experiment, we must subtract the background count.", "Trong thí nghiệm thật, ta phải trừ số đếm phông nền."]
      ],
      hoiGV: [
        ["How many nuclei are left after 60 seconds?", "Sau 60 giây còn bao nhiêu hạt nhân?", "About 125, because 60 s = 3T and 1 000/8 = 125 (khoảng 125)."],
        ["Why are the points not exactly on the curve?", "Vì sao các điểm không nằm đúng trên đường cong?", "Radioactive decay is random (phân rã phóng xạ có tính ngẫu nhiên)."],
        ["What is the background count?", "Số đếm phông nền là gì?", "Counts from natural radiation around us, with no sample (số đếm do phóng xạ tự nhiên khi không có mẫu)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Press Pause when the timer shows twenty seconds.", "Bấm Pause khi đồng hồ chỉ hai mươi giây."]
      ],
      tu: [["random", "/ˈrændəm/", "ngẫu nhiên"], ["Geiger counter", "/ˈɡaɪɡə ˈkaʊntə(r)/", "ống đếm Geiger"], ["background count", "/ˈbækɡraʊnd kaʊnt/", "số đếm phông nền"], ["count rate", "/kaʊnt reɪt/", "tốc độ đếm"]],
      meo: "Slide thêm (13/12/2026) cho năng lực số 5.2.NC1b và khung 3439 NLd (Phụ lục I/III: dùng phần mềm mô phỏng để quan sát quy luật phân rã), nối với Bài 2 (Bảng 25.1). Mô phỏng Walter Fendt: “↗ Mở tab mới”; T cố định 20 s, không đổi được N₀, λ → phần thay đổi tham số làm bằng bảng tính ở slide 21. Video: “▶ Mở ngay trên slide”; chỉ chiếu đoạn đếm và vẽ đồ thị nếu thiếu giờ. Giá trị T(²³⁴ᵐPa) ≈ 1,17 phút là số liệu tra cứu (không có trong SGK).",
      them: true
    },

    /* ===== 15. PHT 2: C-14 ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Phiếu học tập 2", en: "Exercises · Worksheet 2" },
      tieu: { vi: "Bài 3: xác định tuổi mẫu gỗ cổ bằng ¹⁴C", en: "Problem 3: dating old wood with ¹⁴C" },
      khoi: [
        { p: { vi: "Mẫu gỗ cổ có 240 phân rã/phút, chứa 25 g carbon (¹²C và ¹⁴C); T(¹⁴C) = 5 730 năm; khi sinh vật còn sống, tỉ lệ ¹²C : ¹⁴C = 10¹² : 1. a) Tìm số nguyên tử ¹⁴C trong mẫu. b) Tìm tuổi mẫu gỗ.", en: "An old wood sample gives 240 decays per minute and contains 25 g of carbon (¹²C and ¹⁴C); T(¹⁴C) = 5 730 years; in living things ¹²C : ¹⁴C = 10¹² : 1. a) Find the number of ¹⁴C atoms. b) Find the age of the wood." } },
        { ds: [
          { vi: "a) H = 240/60 = 4 Bq; λ = ln2/T = 0,693/(5 730 · 3,156·10⁷ s) ≈ 3,83·10⁻¹² s⁻¹ ⇒ N = H/λ ≈ **1,04·10¹² nguyên tử**.", en: "a) H = 240/60 = 4 Bq; λ = ln2/T = 0.693/(5 730 × 3.156 × 10⁷ s) ≈ 3.83 × 10⁻¹² s⁻¹ ⇒ N = H/λ ≈ **1.04 × 10¹² atoms**." },
          { vi: "b) Số nguyên tử carbon: (25/12) · 6,02·10²³ ≈ 1,25·10²⁴ ⇒ lúc còn sống N₀ ≈ 1,25·10²⁴/10¹² = 1,25·10¹² nguyên tử ¹⁴C.", en: "b) Carbon atoms: (25/12) × 6.02 × 10²³ ≈ 1.25 × 10²⁴ ⇒ when alive N₀ ≈ 1.25 × 10²⁴/10¹² = 1.25 × 10¹² atoms of ¹⁴C." },
          { vi: "t = T·log₂(N₀/N) = 5 730 · log₂(1,25/1,04) ≈ 5 730 · 0,266 ≈ **1,52·10³ năm** (khoảng 1 500 năm).", en: "t = T·log₂(N₀/N) = 5 730 × log₂(1.25/1.04) ≈ 5 730 × 0.266 ≈ **1.52 × 10³ years** (about 1 500 years)." }
        ] }
      ],
      giang: [
        ["Change decays per minute into becquerels first.", "Đổi số phân rã mỗi phút ra becquerel trước."],
        ["Compare the carbon-14 now with the carbon-14 when the tree was alive.", "So sánh lượng carbon-14 bây giờ với lúc cây còn sống."]
      ],
      hoiGV: [
        ["Why can we ignore the ¹⁴C mass when we count carbon atoms?", "Vì sao có thể bỏ qua khối lượng ¹⁴C khi đếm số nguyên tử carbon?", "There is only one ¹⁴C atom per 10¹² atoms (cứ 10¹² nguyên tử mới có 1 nguyên tử ¹⁴C)."],
        ["Is 1 500 years a sensible age for an old object?", "1 500 năm có hợp lí với một cổ vật không?", "Yes; carbon dating works up to about 50 000 years (có; định tuổi carbon dùng được đến khoảng 50 000 năm)."]
      ],
      lenh: [["Change 240 decays per minute into becquerels first.", "Trước hết đổi 240 phân rã/phút ra becquerel."]],
      tu: [["carbon dating", "/ˈkɑːbən ˈdeɪtɪŋ/", "định tuổi bằng carbon"], ["sample", "/ˈsɑːmpl/", "mẫu"], ["ratio", "/ˈreɪʃiəʊ/", "tỉ lệ"]],
      meo: "Theo Phiếu học tập 2 bộ KGV (câu 3) và lời giải hai bộ PowerPoint; kết quả do người soạn tính lại: N ≈ 1,04·10¹², N₀ ≈ 1,25·10¹², t ≈ 1 520 năm (PPTVL 12 ghi 1 547 năm; loigiaihay.com, vietjack.com ghi 1 507 năm vì làm tròn N₀/N = 1,2; tính đủ 1,2546/1,0436 = 1,202 → 1 523 năm). SGK Bài 3 tr.121."
    },

    /* ===== 16. PHT 2: nhà máy ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Phiếu học tập 2", en: "Exercises · Worksheet 2" },
      tieu: { vi: "Bài 4: nhiên liệu của nhà máy điện hạt nhân", en: "Problem 4: fuel for a nuclear power plant" },
      khoi: [
        { p: { vi: "Nhà máy dùng ²³⁵U, mỗi phân hạch toả 200 MeV, hiệu suất 36%, công suất điện 1 400 MW. a) Tính khối lượng ²³⁵U tiêu thụ trong 1 năm. b) Tính lượng than đá cho cùng điện năng (năng suất toả nhiệt 30 MJ/kg).", en: "A plant uses ²³⁵U; each fission releases 200 MeV; efficiency 36%; electric power 1 400 MW. a) Find the mass of ²³⁵U used in 1 year. b) Find the mass of coal for the same electrical energy (30 MJ/kg)." } },
        { ds: [
          { vi: "Điện năng 1 năm: A = P·t = 1,4·10⁹ · 3,154·10⁷ ≈ 4,42·10¹⁶ J ⇒ năng lượng phân hạch A' = A/0,36 ≈ 1,23·10¹⁷ J.", en: "Electrical energy in 1 year: A = P·t = 1.4 × 10⁹ × 3.154 × 10⁷ ≈ 4.42 × 10¹⁶ J ⇒ fission energy A' = A/0.36 ≈ 1.23 × 10¹⁷ J." },
          { vi: "Số phân hạch: n = A'/(200 · 1,6·10⁻¹³) ≈ 3,83·10²⁷ ⇒ m = (n/N_A) · 235 g ≈ 1,5·10⁶ g = **1,5 tấn ²³⁵U**.", en: "Fissions: n = A'/(200 × 1.6 × 10⁻¹³) ≈ 3.83 × 10²⁷ ⇒ m = (n/N_A) × 235 g ≈ 1.5 × 10⁶ g = **1.5 tonnes of ²³⁵U**." },
          { vi: "b) Coi hiệu suất như nhau: m_than = A'/(30·10⁶) ≈ 4,1·10⁹ kg ≈ **4,1 triệu tấn than**.", en: "b) Same efficiency: m_coal = A'/(30 × 10⁶) ≈ 4.1 × 10⁹ kg ≈ **4.1 million tonnes of coal**." }
        ] }
      ],
      giang: [
        ["One and a half tonnes of uranium-235 replace about four million tonnes of coal.", "Một tấn rưỡi uranium-235 thay cho khoảng bốn triệu tấn than."],
        ["Remember to divide by the efficiency.", "Nhớ chia cho hiệu suất."]
      ],
      hoiGV: [["Why do we divide by 0.36, not multiply?", "Vì sao chia cho 0,36 mà không nhân?", "The reactor must make more heat than the electricity we get (nhiệt toả ra phải lớn hơn điện năng thu được)."]],
      lenh: [["Use your calculator. Write the answer in tonnes.", "Dùng máy tính cầm tay. Ghi đáp số theo tấn."]],
      tu: [["efficiency", "/ɪˈfɪʃnsi/", "hiệu suất"], ["coal", "/kəʊl/", "than đá"], ["consume", "/kənˈsjuːm/", "tiêu thụ"]],
      meo: "Theo Phiếu học tập 2 bộ KGV (câu 4) và lời giải PowerPoint (A = 4,42·10¹⁶ J; A' = 1,23·10¹⁷ J; n = 3,84·10²⁷; m = 1,5 tấn; than 4,1·10⁹ kg) – người soạn tính lại khớp (n ≈ 3,83·10²⁷); khớp lời giải vietjack.com (1,5 tấn; 4,1·10⁹ kg). Một năm lấy 365 ngày (3,154·10⁷ s). SGK Bài 4 tr.121. Liên hệ Bài 24."
    },

    /* ===== 17. PHT 3: chiếu xạ ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Phiếu học tập 3", en: "Exercises · Worksheet 3" },
      tieu: { vi: "Bài 5: thời gian chiếu xạ thuốc đông y", en: "Problem 5: irradiation time for herbal medicine" },
      khoi: [
        { p: { vi: "Tháng 1/2022, một xe tải thuốc đông y phải chiếu xạ 150 phút tại trung tâm chiếu xạ dùng nguồn ⁶⁰Co (T = 5,3 năm). Tháng 6/2024, cùng lượng thuốc, cùng nguồn, phải chờ bao lâu?", en: "In January 2022, a truck of herbal medicine needed 150 minutes of irradiation from a ⁶⁰Co source (T = 5.3 years). In June 2024, with the same load and source, how long is the wait?" } },
        { ds: [
          { vi: "Thời gian chiếu (rất nhỏ so với T) tỉ lệ nghịch với độ phóng xạ của nguồn: liều nhận được ≈ H·t = hằng số.", en: "The irradiation time (much shorter than T) is inversely proportional to the activity: the dose ≈ H·t = constant." },
          { vi: "Từ 1/2022 đến 6/2024: 29 tháng ≈ 2,42 năm ⇒ H'/H = 2^(−2,42/5,3) ≈ 0,73.", en: "From January 2022 to June 2024: 29 months ≈ 2.42 years ⇒ H'/H = 2^(−2.42/5.3) ≈ 0.73." },
          { vi: "t' = 150 · 2^(2,42/5,3) ≈ 150 · 1,37 ≈ **206 phút** (≈ 3 giờ 26 phút).", en: "t' = 150 × 2^(2.42/5.3) ≈ 150 × 1.37 ≈ **206 minutes** (≈ 3 h 26 min)." }
        ] }
      ],
      giang: [
        ["The source gets weaker, so the truck must wait longer.", "Nguồn yếu dần nên xe phải chờ lâu hơn."],
        ["The same dose needs a longer time when the activity is smaller.", "Cùng một liều chiếu thì độ phóng xạ nhỏ hơn cần thời gian dài hơn."]
      ],
      hoiGV: [["Count the months from January 2022 to June 2024.", "Đếm số tháng từ tháng 1/2022 đến tháng 6/2024.", "29 months (29 tháng)."]],
      lenh: [["Count the months first, then calculate.", "Đếm số tháng trước, rồi tính."]],
      tu: [["dose", "/dəʊs/", "liều (chiếu xạ)"], ["inversely proportional", "/ˌɪnˈvɜːsli prəˈpɔːʃənl/", "tỉ lệ nghịch"], ["herbal medicine", "/ˈhɜːbl ˈmedsn/", "thuốc đông y"]],
      meo: "Theo Phiếu học tập 3 bộ KGV (câu 5). Lời giải KGV lấy 30 tháng (≈ 208 phút); bộ PPTVL 12 ghi nhầm “tháng 1/2021”, “42 tháng”. Tính đúng 29 tháng ≈ 206 phút (đáp án trang bài học cũng 206 phút). SGK Bài 5 tr.122. Lưu ý: lời giải loigiaihay.com ra 108 phút là SAI (nhân 150 với 0,721 thay vì chia: nguồn yếu đi thì phải chiếu lâu hơn)."
    },

    /* ===== 18. PHT 3: FDG ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Phiếu học tập 3", en: "Exercises · Worksheet 3" },
      tieu: { vi: "Bài 6: dược chất phóng xạ FDG trong chụp PET", en: "Problem 6: the radioactive drug FDG for PET scans" },
      khoi: [
        { p: { vi: "FDG chứa ¹⁸₉F (T = 110 phút), được sản xuất bằng cách bắn phá ¹⁸₈O bằng hạt được tăng tốc. a) Biết sản phẩm còn có neutron và tia γ, xác định hạt bắn phá. b) Hai bệnh nhân cùng cân nặng phải được tiêm cùng độ phóng xạ (0,1 mCi/kg), dùng FDG cùng một đợt, tiêm cách nhau 60 phút. Ai phải tiêm lượng FDG nhiều hơn, nhiều hơn bao nhiêu phần trăm?", en: "FDG contains ¹⁸₉F (T = 110 min). It is made by firing accelerated particles at ¹⁸₈O. a) The products also include a neutron and γ rays. Find the particle. b) Two patients of the same weight need the same activity (0.1 mCi/kg) from the same batch, injected 60 minutes apart. Who needs more FDG, and how many percent more?" } },
        { ds: [
          { vi: "a) ¹⁸₈O + ᴬ_ZX → ¹⁸₉F + ¹₀n + γ: 18 + A = 18 + 1 ⇒ A = 1; 8 + Z = 9 ⇒ Z = 1 ⇒ X là **proton ¹₁p**.", en: "a) ¹⁸₈O + ᴬ_ZX → ¹⁸₉F + ¹₀n + γ: 18 + A = 18 + 1 ⇒ A = 1; 8 + Z = 9 ⇒ Z = 1 ⇒ X is a **proton ¹₁p**." },
          { vi: "b) Sau 60 phút, mỗi đơn vị FDG chỉ còn độ phóng xạ 2^(−60/110) ≈ 0,685 lần ⇒ người tiêm **sau** cần lượng FDG gấp 2^(60/110) ≈ 1,46 lần, tức nhiều hơn khoảng **46%**.", en: "b) After 60 minutes, each unit of FDG has only 2^(−60/110) ≈ 0.685 of its activity ⇒ the patient injected **later** needs 2^(60/110) ≈ 1.46 times as much FDG, about **46%** more." }
        ] },
        { hoi: {
          cau: { vi: "Vì sao FDG phải được sản xuất gần bệnh viện và dùng nhanh?", en: "Why must FDG be made near the hospital and used quickly?" },
          chon: [{ vi: "Vì FDG rất nặng.", en: "Because FDG is very heavy." }, { vi: "Vì chu kì bán rã của ¹⁸F ngắn (110 phút).", en: "Because ¹⁸F has a short half-life (110 min)." }, { vi: "Vì FDG dễ cháy.", en: "Because FDG burns easily." }, { vi: "Vì FDG phát tia α.", en: "Because FDG gives out α rays." }],
          dung: 1,
          giai: { vi: "T ngắn: sau vài giờ độ phóng xạ giảm nhiều; lợi ích là liều chiếu cho bệnh nhân nhỏ.", en: "A short T: after a few hours the activity is much lower; the benefit is a small dose for the patient." }
        } }
      ],
      giang: [
        ["The later patient needs more of the drug, because it has decayed.", "Bệnh nhân tiêm sau cần nhiều thuốc hơn vì thuốc đã phân rã bớt."],
        ["Forty-six percent more, not sixty-eight.", "Nhiều hơn bốn mươi sáu phần trăm, không phải sáu mươi tám."]
      ],
      hoiGV: [["Compute 2^(60/110) on your calculator.", "Bấm máy tính 2^(60/110).", "≈ 1.46."]],
      lenh: [["Balance the equation on your mini-board.", "Cân bằng phương trình trên bảng con."]],
      tu: [["accelerator", "/əkˈseləreɪtə(r)/", "máy gia tốc"], ["batch", "/bætʃ/", "đợt (sản xuất)"], ["inject", "/ɪnˈdʒekt/", "tiêm"]],
      meo: "Theo Phiếu học tập 3 bộ KGV (câu 6). Đáp án đúng 46% (KGV, trang bài học); bộ PPTVL 12 ghi 68,5% là sai. KGV kết luận “bệnh nhân 1 nhiều hơn” theo mốc thời gian riêng của lời giải → slide ghi rõ “người tiêm sau” để tránh nhầm. SGK Bài 6 tr.122. loigiaihay.com ghi 31,5% (= 1 − 0,685, tức so với lượng của người tiêm sau); so với người tiêm trước thì nhiều hơn 46% – thầy chọn cách diễn đạt theo SGV."
    },

    /* ===== 19. Trắc nghiệm: hộp quà ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà hạt nhân", en: "Game: Nuclear mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Trong phản ứng hạt nhân, đại lượng nào **không** được bảo toàn?", en: "In a nuclear reaction, which quantity is **not** conserved?" },
              chon: ["Động lượng / momentum", "Điện tích / charge", "Số nucleon / nucleon number", "Số proton / proton number"], dung: 3,
              dap: { vi: "Số proton (proton có thể biến thành neutron và ngược lại).", en: "The proton number (protons can change into neutrons and back)." } },
            { cau: { vi: "Vật liệu nào che chắn tia γ hiệu quả nhất?", en: "Which material blocks γ rays best?" },
              chon: ["Giấy / paper", "Nhôm / aluminium", "Gỗ / wood", "Chì / lead"], dung: 3,
              dap: { vi: "Chì.", en: "Lead." } },
            { cau: { vi: "Tia phóng xạ **không** có tính chất nào?", en: "Which property do nuclear rays **not** have?" },
              chon: ["Ion hoá / ionising", "Làm đen kính ảnh / blackening photographic film", "Nhìn thấy được / visible", "Phá huỷ tế bào / destroying cells"], dung: 2,
              dap: { vi: "“Nhìn thấy được” – tia phóng xạ không nhìn thấy được bằng mắt, phải dùng thiết bị đo.", en: "“Visible” – we cannot see nuclear rays; we need detectors." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Hệ thức đúng của định luật phóng xạ là", en: "The correct decay law is" },
              chon: ["N = N₀·e^(−λt)", "N = N₀·2^(−λt)", "N = N₀·e^(−λ/t)", "N = N₀·e^(−2λt)"], dung: 0,
              dap: { vi: "N = N₀·e^(−λt) = N₀·2^(−t/T).", en: "N = N₀·e^(−λt) = N₀·2^(−t/T)." } },
            { cau: { vi: "Phát biểu nào **sai** về cấu trúc hạt nhân?", en: "Which statement about nuclei is **false**?" },
              chon: ["Hạt nhân tạo bởi các nucleon / nuclei are made of nucleons", "Khối lượng nguyên tử tập trung gần hết ở hạt nhân / almost all the atom's mass is in the nucleus", "Đồng vị là hạt nhân cùng số khối, khác số proton / isotopes have the same A but different Z", "Đơn vị khối lượng nguyên tử kí hiệu là amu / the atomic mass unit is amu"], dung: 2,
              dap: { vi: "Đồng vị cùng số proton Z, khác số neutron (khác A).", en: "Isotopes have the same Z but different numbers of neutrons (different A)." } },
            { cau: { vi: "Hạt nhân ²³⁵₉₂U có bao nhiêu neutron?", en: "How many neutrons are there in a ²³⁵₉₂U nucleus?" },
              chon: ["92", "143", "235", "327"], dung: 1,
              dap: { vi: "A − Z = 235 − 92 = 143 neutron.", en: "A − Z = 235 − 92 = 143 neutrons." } },
            { cau: { vi: "Theo R ≈ 1,2·10⁻¹⁵·A^(1/3) m, bán kính hạt nhân ²¹⁶₈₄Po gấp bao nhiêu lần bán kính hạt nhân ²⁷₁₃Al?", en: "Using R ≈ 1.2 × 10⁻¹⁵ · A^(1/3) m, how many times larger is the radius of ²¹⁶₈₄Po than that of ²⁷₁₃Al?" },
              chon: ["8 lần / 8 times", "2 lần / 2 times", "3 lần / 3 times", "4 lần / 4 times"], dung: 1,
              dap: { vi: "(216/27)^(1/3) = 8^(1/3) = 2.", en: "(216/27)^(1/3) = 8^(1/3) = 2." } }
          ]
        } }
      ],
      giang: [["Choose a box and answer the question.", "Chọn một hộp và trả lời câu hỏi."], ["English answers get two points.", "Trả lời tiếng Anh được hai điểm."]],
      hoiGV: [
        ["Which box do you choose?", "Đội em chọn hộp số mấy?", "Any box; the answers are behind each box (đáp án nằm sau mỗi hộp)."],
        ["Why is the proton number not always conserved?", "Vì sao số proton không luôn được bảo toàn?", "In β decay a neutron changes into a proton (or back); A and Z are conserved (trong phân rã β, neutron biến thành proton hoặc ngược lại)."]
      ],
      lenh: [["You have fifteen seconds for each question.", "Mỗi câu các em có mười lăm giây."]],
      tu: [["isotope", "/ˈaɪsətəʊp/", "đồng vị"], ["neutron number", "/ˈnjuːtrɒn ˈnʌmbə(r)/", "số neutron"], ["radius", "/ˈreɪdiəs/", "bán kính"]],
      meo: "Câu hỏi lấy từ phần trắc nghiệm của hai bộ PowerPoint (KGV câu 1, 2, 4; PPTVL 12 câu 2, 10, 12). Câu bán kính do người soạn thay (nuclide của câu 11 PPTVL 12 bị mất khi đọc tệp). Bỏ câu “bộ phận không có trong nhà máy: máy biến áp” (nhà máy thực tế có trạm biến áp). Rà soát 13/12/2026: thay câu động năng tương đối tính (γ = 1,25; K = 0,25m₀c²) bằng câu đếm neutron, vì thuyết tương đối hẹp không có trong chương trình Vật lí 12 (2018)."
    },

    /* ===== 20. Nâng cao (thêm) ===== */
    {
      them: true,
      phut: 3,
      hd: { vi: "Luyện tập nâng cao (thêm)", en: "Extra challenge" },
      tieu: { vi: "Năng lượng toả ra trong phân rã α", en: "Energy released in alpha decay" },
      khoi: [
        { hoi: {
          cau: { vi: "Hạt nhân ²²⁶₈₈Ra đứng yên phân rã α thành hạt nhân X. Động năng hạt α là 4,8 MeV. Coi khối lượng hạt nhân (theo amu) xấp xỉ số khối. Năng lượng toàn phần toả ra trong một phân rã là", en: "A ²²⁶₈₈Ra nucleus at rest decays by alpha emission into X. The alpha particle has 4.8 MeV of kinetic energy. Take each nuclear mass (in amu) ≈ its mass number. The total energy released per decay is" },
          chon: [{ vi: "4,89 MeV", en: "4.89 MeV" }, { vi: "4,80 MeV", en: "4.80 MeV" }, { vi: "0,0865 MeV", en: "0.0865 MeV" }, { vi: "4,71 MeV", en: "4.71 MeV" }],
          dung: 0,
          giai: { vi: "X là ²²²₈₆Rn. Bảo toàn động lượng: m_α·v_α = m_X·v_X ⇒ K_X = K_α·m_α/m_X = 4,8 · 4/222 ≈ 0,0865 MeV. Năng lượng toàn phần E = K_α + K_X ≈ 4,89 MeV.", en: "X is ²²²₈₆Rn. Momentum: m_α·v_α = m_X·v_X ⇒ K_X = K_α·m_α/m_X = 4.8 × 4/222 ≈ 0.0865 MeV. Total energy E = K_α + K_X ≈ 4.89 MeV." }
        } }
      ],
      giang: [["The daughter nucleus recoils, so it also gets a little kinetic energy.", "Hạt nhân con giật lùi nên cũng nhận một ít động năng."]],
      hoiGV: [["Why does the alpha particle get most of the energy?", "Vì sao hạt α nhận gần hết năng lượng?", "It is much lighter, so it moves much faster (nhẹ hơn nhiều nên chuyển động nhanh hơn nhiều)."]],
      tu: [["recoil", "/rɪˈkɔɪl/", "giật lùi"], ["momentum", "/məˈmentəm/", "động lượng"]],
      meo: "Câu 15 trắc nghiệm bộ PPTVL 12 – PowerPoint chọn 0,0865 MeV (đó là động năng hạt nhân con) → đã sửa đáp án thành 4,89 MeV (≈ 4,8865 MeV)."
    },

    /* ===== 21. Vận dụng: NLS 5.2 + AI ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Mô phỏng phân rã và kiểm chứng tuổi cổ vật (5.2.NC1b, AI – NLc, NLd)", en: "Simulating decay and checking an age (5.2.NC1b, AI – NLc, NLd)" },
      khoi: [
        { ds: [
          { vi: "**Mô phỏng bằng bảng tính:** ô F1 = N₀, F2 = λ (min⁻¹). Cột A: t = 0, 10, 20… phút. B2: `=$F$1*EXP(-$F$2*A2)` (N); C2: `=$F$2*B2` (H). Vẽ đồ thị H theo t.", en: "**Spreadsheet simulation:** cell F1 = N₀, F2 = λ (min⁻¹). Column A: t = 0, 10, 20… min. B2: `=$F$1*EXP(-$F$2*A2)` (N); C2: `=$F$2*B2` (H). Plot H against t." },
          { vi: "**Kiểm thử tham số (NLd):** tăng gấp đôi N₀ → H tăng gấp đôi ở mọi thời điểm; tăng gấp đôi λ → H₀ gấp đôi nhưng giảm nhanh gấp đôi (T giảm một nửa). Ghi nhận xét.", en: "**Test the parameters (NLd):** double N₀ → H doubles at every time; double λ → H₀ doubles but falls twice as fast (T halves). Write down what you see." },
          { vi: "**Tính tuổi (5.2):** `=5730*LOG(N0/N;2)` hoặc máy tính cầm tay: 5 730 × log₂(1,25 ÷ 1,04).", en: "**Age (5.2):** `=5730*LOG(N0/N,2)` or a calculator: 5 730 × log₂(1.25 ÷ 1.04)." },
          { vi: "**Kiểm chứng bằng chatbot (NLc):** nhập đề Bài 3, yêu cầu trình bày từng bước; so sánh với kết quả của em; kiểm tra đơn vị (số giây trong 1 năm), làm tròn. Nếu khác, tìm xem ai sai và vì sao.", en: "**Check with a chatbot (NLc):** enter Problem 3 and ask for every step; compare with your result; check units (seconds in a year) and rounding. If the answers differ, find who is wrong and why." }
        ], so: true },
        { p: { vi: "Quy trình dữ liệu của AI trong tính toán hạt nhân: thu thập dữ liệu (khối lượng hạt, số đếm phóng xạ) → thuật toán (công thức Δm, E_lk, định luật phóng xạ) → kết quả, đánh giá (độ bền vững, tuổi). Sai ở dữ liệu vào thì kết quả sai.", en: "How AI handles nuclear data: collect data (particle masses, decay counts) → algorithm (formulas for Δm, E_lk, the decay law) → results and judgement (stability, age). Wrong input data give wrong results." } }
      ],
      giang: [
        ["Change one parameter at a time and watch the graph.", "Thay đổi từng tham số một và quan sát đồ thị."],
        ["A chatbot can explain the steps, but you must check every number.", "Chatbot có thể giải thích các bước, nhưng các em phải kiểm tra từng con số."]
      ],
      hoiGV: [
        ["If λ doubles, what happens to the half-life?", "Nếu λ tăng gấp đôi thì chu kì bán rã thế nào?", "It halves, because T = ln2/λ (giảm một nửa)."],
        ["The chatbot used 365 days per year and you used 365.25. Does it matter much?", "Chatbot lấy 365 ngày/năm, em lấy 365,25. Có ảnh hưởng nhiều không?", "Very little, less than 0.1% (rất ít, dưới 0,1%)."]
      ],
      lenh: [["Work in pairs on one computer or phone.", "Làm theo cặp trên một máy tính hoặc điện thoại."]],
      tu: [["test", "/test/", "kiểm thử"], ["input data", "/ˈɪnpʊt ˈdeɪtə/", "dữ liệu đầu vào"], ["verify", "/ˈverɪfaɪ/", "kiểm chứng"]],
      meo: "Năng lực số 5.2.NC1b và khung 3439 NLc, NLd theo Phụ lục I/III; không có trong PowerPoint. Không có máy tính trong lớp: chiếu bảng tính mẫu, HS dùng máy tính cầm tay; phần chatbot làm ở nhà (không bắt buộc tài khoản; có thể dùng chung máy của thầy). Bảng tính dùng dấu phẩy thập phân thì thay dấu , trong LOG bằng ;. Mô phỏng Walter Fendt ở slide 14 có T cố định nên phần đổi N₀, λ (NLd) làm bằng bảng tính ở slide này."
    },

    /* ===== 22. Củng cố: đúng/sai ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Đúng hay sai? Chiếu xạ trái cây và kiến thức của chương", en: "True or false? Irradiating fruit and the chapter" },
      khoi: [
        { p: { vi: "Hộp trái cây đi trên băng chuyền qua máy chiếu xạ dùng nguồn ⁶⁰₂₇Co (phát tia β⁻ và γ, T ≈ 5,3 năm). Chiếu xạ có thể kéo dài thời hạn dùng của dâu tây từ 4 ngày lên khoảng 20 ngày.", en: "Boxes of fruit pass on a belt through an irradiator with a ⁶⁰₂₇Co source (it gives out β⁻ and γ rays, T ≈ 5.3 years). Irradiation can make strawberries last about 20 days instead of 4." } },
        { troChoi: {
          loai: "dungSai",
          giay: 20,
          cau: [
            { vi: "Phương trình phân rã: ⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e (kèm phản neutrino).", en: "The decay: ⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e (with an antineutrino).", dung: true, giai: { vi: "Bảo toàn A: 60 = 60 + 0; bảo toàn Z: 27 = 28 − 1.", en: "A: 60 = 60 + 0; Z: 27 = 28 − 1." } },
            { vi: "Tia β⁻ của nguồn hầu như không góp phần diệt vi khuẩn bên trong trái cây.", en: "The β⁻ rays hardly help to kill bacteria inside the fruit.", dung: true, giai: { vi: "Tia β⁻ bị vỏ máy, vỏ hộp và lớp ngoài chặn lại; tia γ đâm xuyên mạnh mới vào sâu bên trong.", en: "β⁻ rays are stopped by the casing, the boxes and the outer layer; only the penetrating γ rays go deep inside." } },
            { vi: "Trái cây sau khi chiếu xạ trở thành chất phóng xạ.", en: "Irradiated fruit becomes radioactive.", dung: false, giai: { vi: "Tia γ ở liều cho phép không làm hạt nhân trong trái cây biến đổi; trái cây không phát xạ.", en: "γ rays at the allowed dose do not change the nuclei in the fruit; the fruit does not give out radiation." } },
            { vi: "Nếu nguồn dùng được đến khi độ phóng xạ còn 12,5% thì sau 30 năm mới phải thay nguồn.", en: "If the source can be used until its activity falls to 12.5%, it must be replaced after 30 years.", dung: false, giai: { vi: "12,5% = 1/8 = 2⁻³ ⇒ t = 3T ≈ 16 năm.", en: "12.5% = 1/8 = 2⁻³ ⇒ t = 3T ≈ 16 years." } },
            { vi: "Hạt nhân có năng lượng liên kết riêng càng lớn thì càng bền vững.", en: "The larger the binding energy per nucleon, the more stable the nucleus.", dung: true, giai: { vi: "Đúng; ⁵⁶Fe có E_lkr lớn nhất (≈ 8,8 MeV/nucleon).", en: "True; ⁵⁶Fe has the largest E_lkr (≈ 8.8 MeV/nucleon)." } },
            { vi: "Tính trên mỗi nucleon, phản ứng nhiệt hạch toả năng lượng ít hơn phản ứng phân hạch.", en: "Per nucleon, fusion releases less energy than fission.", dung: false, giai: { vi: "Nhiệt hạch ≈ 3,5 MeV/nucleon, phân hạch ≈ 0,85 MeV/nucleon.", en: "Fusion ≈ 3.5 MeV per nucleon, fission ≈ 0.85 MeV per nucleon." } }
          ]
        } }
      ],
      giang: [["Decide quickly: true or false?", "Quyết định nhanh: đúng hay sai?"], ["Explain why each false statement is false.", "Giải thích vì sao mỗi câu sai là sai."]],
      hoiGV: [["How many half-lives make 12.5%?", "Bao nhiêu chu kì bán rã thì còn 12,5%?", "Three (ba)."]],
      lenh: [["Hold up green for true, red for false.", "Giơ thẻ xanh nếu đúng, thẻ đỏ nếu sai."]],
      tu: [["antineutrino", "/ˌæntinjuːˈtriːnəʊ/", "phản neutrino"], ["irradiator", "/ɪˈreɪdieɪtə(r)/", "máy chiếu xạ"], ["shelf life", "/ʃelf laɪf/", "thời hạn sử dụng"]],
      meo: "Ý 1, 2, 4 từ câu đúng/sai của bộ PPTVL 12 (bỏ ý c vì đồ thị bị mất; ý d dùng T = 5,3 năm thay cho 5,72 năm ghi trong PowerPoint – kết luận Sai không đổi). Ý 3, 5, 6 do người soạn thêm để củng cố cả chương."
    },

    /* ===== 23. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Phương trình phản ứng hạt nhân: bảo toàn số khối A và điện tích Z.", en: "Nuclear equations: conserve the mass number A and the charge Z." },
          { vi: "Năng lượng liên kết: Δm = Z·m_p + (A − Z)·m_n − m; E_lk = Δm·c²; năng lượng phản ứng E = (m_trước − m_sau)·c².", en: "Binding energy: Δm = Z·m_p + (A − Z)·m_n − m; E_lk = Δm·c²; reaction energy E = (m_before − m_after)·c²." },
          { vi: "Phóng xạ: N = N₀·2^(−t/T); H = λN; λ = ln2/T; tuổi t = T·log₂(N₀/N) = T·log₂(H₀/H).", en: "Radioactivity: N = N₀·2^(−t/T); H = λN; λ = ln2/T; age t = T·log₂(N₀/N) = T·log₂(H₀/H)." },
          { vi: "Bài tập thực tiễn: đổi đơn vị cẩn thận, xây dựng mô hình, kiểm tra độ hợp lí; bảng tính và AI hỗ trợ tính toán nhưng em phải kiểm chứng.", en: "Real-life problems: change units carefully, build a model, check if the answer is sensible; spreadsheets and AI help, but you must check." }
        ] }
      ],
      giang: [["Let's sum up the four types of problems.", "Cùng tổng kết bốn dạng bài tập."]],
      hoiGV: [["Which formula gives the age of a sample?", "Công thức nào cho tuổi của mẫu?", "t = T·log₂(N₀/N)."]],
      lenh: [["Copy the summary into your notebook.", "Chép phần tổng kết vào vở."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Tổng kết theo mục tóm tắt của trang bài học và Phụ lục I."
    },

    /* ===== 24. Về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Hoàn thành bài tập vận dụng trong SGK, sách bài tập; làm đề luyện tập Bài 25 trên trang.", en: "Finish the textbook and workbook problems; do the Lesson 25 practice test on the website." },
          { vi: "Vẽ sơ đồ tư duy tổng hợp kiến thức Chương IV (giấy hoặc phần mềm) và nộp lên Padlet của lớp.", en: "Draw a mind map of Chapter IV (on paper or with an app) and post it on the class Padlet." },
          { vi: "Hoàn thiện bảng phân hạch – nhiệt hạch dạng số (3.1.NC1a) và bảng tính mô phỏng phân rã (5.2.NC1b); ghi nhận xét khi đổi N₀, λ.", en: "Finish the digital fission–fusion table (3.1.NC1a) and the decay simulation spreadsheet (5.2.NC1b); write notes on changing N₀ and λ." },
          { vi: "Tìm hiểu một số ảnh hưởng của bom nguyên tử, chiến tranh hạt nhân đến con người (ghi ít nhất 2 nguồn); báo cáo ở tiết sau.", en: "Find out how atomic bombs and nuclear war affect people (give at least 2 sources); report next time." },
          { vi: "Ôn tập toàn bộ chương trình Vật lí 12 để chuẩn bị ôn tập cuối năm.", en: "Review the whole Physics 12 course for the end-of-year review." }
        ], so: true }
      ],
      giang: [["For homework, draw a mind map of the whole chapter.", "Bài về nhà: vẽ sơ đồ tư duy cả chương."], ["Check your answers carefully.", "Kiểm tra đáp án thật cẩn thận."]],
      hoiGV: [["Where will you post your mind map?", "Em sẽ nộp sơ đồ tư duy ở đâu?", "On the class Padlet (lên Padlet của lớp)."]],
      lenh: [["Post your work before the next lesson.", "Nộp bài trước buổi học sau."]],
      tu: [["mind map", "/ˈmaɪnd mæp/", "sơ đồ tư duy"], ["source", "/sɔːs/", "nguồn"]],
      meo: "Theo nhiệm vụ về nhà của hai bộ PowerPoint (SGK, SBT; sơ đồ tư duy nộp Padlet; tìm hiểu ảnh hưởng của bom nguyên tử; ôn chương IV) và sản phẩm năng lực số của Phụ lục I/III. Bộ KGV có dòng “chuẩn bị báo cáo thực hành cho bài sau” → bỏ vì đây là bài cuối SGK."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở tiết ôn tập cuối năm.", en: "See you in the end-of-year review." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
