/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương I. Vật lí nhiệt – Bài 5. Nhiệt nóng chảy riêng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 5–6; yêu cầu cần đạt,
     năng lực số 1.3.NC1a, 2.4.NC1a, 3.1.NC1a; mục tiêu tích hợp AI (mô hình dự báo AI về tan băng); khung 3439 NLa, NLb.
   - PowerPoint bộ KGV: "kenhgiaovien_b5_nhiet_nong_chay_rieng.pptx" (khởi động: vì sao đúc chì, đồng; phiếu học tập 4 câu; Q = λm,
     định nghĩa; Câu hỏi 1, 2 SGK tr.24; thực hành đo nhiệt nóng chảy riêng của nước đá – mục đích, dụng cụ, Hoạt động tr.25, 5 bước,
     Hoạt động tr.26, gợi ý τM = 610 s, m = 0,025 kg, sai khác khoảng 4%; 7 câu luyện tập; đúng/sai về ứng dụng; vận dụng; em đã học).
   - PowerPoint bộ PPTVL 12 (thư mục "PPTVL 12"): tên tệp lệch số bài – "BÀI 6 NHIỆT NÓNG CHẢY RIÊNG.pptx" (fileId 1KM--euz8cbp8ZDgPxQ3s3Cx5DYOLPguT):
     Q = λm tỉ lệ thuận với m; đồ thị chuyển thể của nước (AB, BC, CD, DE); danh mục dụng cụ (1)–(7); BẢNG SỐ LIỆU (τ = 0…960 s, t, P ≈ 14,2 W);
     10 câu trắc nghiệm; 3 câu trả lời ngắn.
   - Trang bài học bai/vl12-b05-nhiet-nong-chay-rieng.json (tên tiếng Anh, thuật ngữ, giá trị Bảng 5.1). Chưa có hình SVG → vẽ mới trong vl12-bai05/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - PPTVL 12: bảng nhiệt nóng chảy riêng ghi sai (nước đá 3,24·10⁵; sắt 2,27·10⁵; chì 337 °C) → dùng giá trị SGK: 3,34·10⁵; 2,77·10⁵; chì 327 °C.
     Bảng nhận xét đồ thị AB/BC/CD/DE trong PPTVL ghi lệch đoạn → sửa: AB nước đá nóng lên, BC nóng chảy, CD nước nóng lên, DE sôi.
     Các slide lạc (công cơ học, “nhiệt dung riêng của nước”, “phản xạ toàn phần”) là lỗi trong tệp gốc → bỏ. Câu 9 ghi “283 K” → sửa thành 273 K.
     Câu 1, 4, 10 và trả lời ngắn 1, 2 mất công thức/số liệu/hình khi đọc → bỏ.
   - Bảng số liệu PPTVL 12 trùng với ví dụ Bảng 5.2 (m = 0,025 kg của KGV). Tính lại: P trung bình = 14,24 W; λ = 14,24 · 610 / 0,025 ≈ 3,48·10⁵ J/kg,
     lệch ≈ 4% so với 3,34·10⁵ (khớp “khoảng 4%” của KGV). Lưu ý: nhiệt độ còn 0 °C ở 600 s, đã 0,3 °C ở 720 s; nếu kẻ đường thẳng qua 3 điểm cuối
     thì cắt trục ở khoảng 667 s (λ ≈ 3,8·10⁵) → đồ thị vẽ đường cong qua các điểm và lấy τM ≈ 610 s theo SGK; thầy xem lại cách đọc τM.
   - KGV có video thí nghiệm → bỏ (không dùng video), thay bằng sơ đồ bố trí và đồ thị.
   - Hoạt động AI (NLa, NLb) không nêu số liệu dự báo cụ thể nào (tránh số liệu không kiểm chứng); chỉ dùng phép tính Q = λm và thảo luận.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (3,34), tiếng Anh dùng dấu chấm (3.34).
   Rà soát 13/12/2026: tính lại mọi phép tính (Câu hỏi 2: 801 040 + 360 000 = 1 161 040 J, τ ≈ 116 s; Bảng 5.2: 3,475·10⁵ J/kg, 4,0%;
   355 kJ; 7,02 °C; 125 kJ; 4,95·10⁵ J; 6,68·10⁵ J) – không có sai số học. Sửa hình do-thi-chuyen-the.svg (dùng chung với Bài 6): độ dài các
   đoạn AB, BC, CD vẽ đúng tỉ lệ nhiệt lượng khi công suất không đổi (AB dốc gấp đôi CD vì c nước đá = c nước/2; BC ≈ 0,8 CD; DE ghi rõ bị cắt
   ngắn, thực tế ≈ 5 lần CD). Thêm slide 14 “Góc thí nghiệm” (them: true): mô phỏng PhET States of Matter và video YouTube yuIIiLO3G-Q
   (mrstewartphysics, “N5 Physics. Specific Latent Heat of Fusion of ice”) → các slide sau lùi 1 số, đã sửa tham chiếu; thêm khbd (8 hoạt động).
   Thầy cần xem lại: cách đọc τM (KGV 610 s; lời giải vietjack 600 s → 3,42·10⁵ J/kg); video theo chương trình Scotland có thể đo khối lượng
   đá tan thay cho đồ thị t – τ (xem trước, chọn đoạn); Bảng 5.1 lấy theo trang bài học, chưa đối chiếu SGK in. */
window.BAI_GIANG = {
  ma: "vl12-bai05",
  tomTat: "../#/bai/bai-5-nhiet-nong-chay-rieng",
  tieuDe: { vi: "Bài 5. Nhiệt nóng chảy riêng", en: "Lesson 5. Specific latent heat of fusion" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl12-bai05.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 5, 6 theo kế hoạch giáo dục (Phụ lục III)",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video thí nghiệm.", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video." },
        { vi: "Bộ thí nghiệm đo nhiệt nóng chảy riêng của nước đá (SGK tr.25–26): biến thế nguồn, oát kế có đo thời gian, nhiệt kế điện tử (hoặc cảm biến nhiệt độ), nhiệt lượng kế vỏ xốp có dây điện trở và que khuấy, cân điện tử, dây nối; nước đá viên nhỏ, nước lạnh, khăn lau.", en: "The practical set for measuring λ of ice: power supply, wattmeter with timer, electronic thermometer (or sensor), foam calorimeter with a heating wire and stirrer, electronic balance, leads; small ice cubes, cold water, a cloth." },
        { vi: "Phiếu học tập (3 câu); mẫu bảng số liệu τ – t – P; bảng số liệu mẫu (Bảng 5.2, m = 0,025 kg) cho nhóm không làm được thí nghiệm; giấy nhớ cho hoạt động AI.", en: "The worksheet (3 questions); a τ – t – P data table; the sample data (Table 5.2, m = 0.025 kg) for groups without apparatus; sticky notes for the AI task." }
      ],
      hs: [
        { vi: "SGK Vật lí 12 (Kết nối tri thức), vở ghi, máy tính cầm tay, bảng con và thẻ đáp án A–D.", en: "Physics 12 textbook, notebook, calculator, a mini whiteboard and A–D answer cards." },
        { vi: "Ôn Bài 1 (sự chuyển thể) và Bài 4 (Q = mcΔT); mỗi nhóm một điện thoại hoặc máy tính có bảng tính trực tuyến, nhóm trò chuyện hoặc Padlet.", en: "Review Lesson 1 (changes of state) and Lesson 4 (Q = mcΔT); one phone or computer per group with an online spreadsheet, a group chat or Padlet." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu và khởi động", en: "Warm-up" }, slide: [1, 5], tiet: 1,
        mucTieu: { vi: "Tạo tình huống có vấn đề (vì sao đúc chì, đồng); làm quen từ vựng của bài.", en: "Raise a puzzle (why lead and copper are cast); meet the new words." },
        noiDung: { vi: "Mục tiêu, năng lực số và AI (slide 2–3); câu hỏi phương pháp đúc; ô chữ 6 hàng, từ khoá FUSION.", en: "Objectives, digital skills and AI; the casting question; a 6-row crossword with the keyword FUSION." },
        sanPham: { vi: "Dự đoán của học sinh; các từ FURNACE, MOULD, SOLID, ICE, COPPER, TIN và từ khoá FUSION.", en: "Students' predictions; the words FURNACE, MOULD, SOLID, ICE, COPPER, TIN and the keyword FUSION." },
        toChuc: {
          chuyenGiao: "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số – AI (slide 1–3, 4 phút); nêu câu hỏi “Vì sao các vật bằng chì, đồng thường được đúc?” (slide 4, 3 phút); chia 4 đội chơi ô chữ (slide 5, 4 phút).",
          thucHien: "Học sinh thảo luận cặp 1 phút, chọn đáp án; liên hệ chì lưới đánh cá, chuông chùa; các đội chọn hàng ô chữ, trả lời tiếng Anh được 2 điểm.",
          baoCao: "Một vài cặp nêu dự đoán; đội trả lời đúng đánh vần từ bằng tiếng Anh; đội đoán được FUSION được thưởng điểm.",
          ketLuan: "GV ghi nhận dự đoán; lưu ý “fusion” ở đây là sự nóng chảy (khác “nuclear fusion”); dẫn vào bài: “Cần bao nhiêu nhiệt để làm tan 1 kg nước đá?”"
        } },
      { ten: { vi: "Hình thành kiến thức I: Nhiệt nóng chảy riêng (Q = λm, định nghĩa, Bảng 5.1, Câu hỏi 1–2 SGK)", en: "I. Specific latent heat of fusion: Q = λm, definition, Table 5.1, textbook questions" }, slide: [6, 9], tiet: 1,
        mucTieu: { vi: "Nêu được định nghĩa nhiệt nóng chảy riêng, hệ thức Q = λm, đơn vị J/kg; đọc đồ thị chuyển thể; vận dụng tính nhiệt lượng và thời gian nung (kết hợp Q = mcΔT).", en: "State the definition of specific latent heat of fusion, Q = λm and the unit J/kg; read a heating curve; calculate heat and heating time (with Q = mcΔT)." },
        noiDung: { vi: "Đồ thị chuyển thể của nước (AB, BC, CD, DE); Q = λm; định nghĩa, Bảng 5.1; phiếu học tập 3 câu; Câu hỏi 1 (đúc kim loại), Câu hỏi 2 (2 kg đồng trong lò 20 000 W, hiệu suất 50%).", en: "The heating curve of water; Q = λm; definition, Table 5.1; a 3-question worksheet; Question 1 (casting), Question 2 (2 kg of copper in a 20 000 W furnace, 50% efficiency)." },
        sanPham: { vi: "Công thức, định nghĩa trong vở; đáp án phiếu học tập (A; B; D – 3,34·10⁴ J); lời giải Câu hỏi 2: Q₁ = 801 040 J, Q₂ = 360 000 J, τ ≈ 116 s.", en: "Formula and definition in notebooks; worksheet answers (A; B; D – 3.34×10⁴ J); Question 2: Q₁ = 801 040 J, Q₂ = 360 000 J, τ ≈ 116 s." },
        toChuc: {
          chuyenGiao: "GV chiếu đồ thị chuyển thể, hỏi “Trên đoạn nào nhiệt độ không đổi?” (slide 6, 6 phút); giới thiệu định nghĩa và Bảng 5.1 (slide 7, 6 phút); chia nhóm 4–6 làm phiếu học tập (slide 8, 7 phút); giao Câu hỏi 1, 2 SGK (slide 9, 7 phút). Câu lệnh: “Read section I on page 24 and answer the worksheet in your group.”",
          thucHien: "Học sinh đọc SGK tr.24, thảo luận nhóm, giải Câu hỏi 2 trên bảng con; GV gợi ý chia hai giai đoạn (nóng lên – nóng chảy) và dùng công suất có ích 10 000 W.",
          baoCao: "Một nhóm trình bày phiếu học tập; một học sinh giải Câu hỏi 2 trên bảng; lớp giơ bảng con so kết quả.",
          ketLuan: "GV chốt định nghĩa λ, Q = λm, đơn vị J/kg (không có K vì nhiệt độ không đổi khi nóng chảy); phân biệt với c (J/kg.K) của Bài 4; quay lại câu hỏi khởi động."
        } },
      { ten: { vi: "Tích hợp AI: dự báo băng tan – tin thế nào, chia sẻ ra sao?", en: "AI: forecasts of melting ice – trust and sharing" }, slide: [10, 10], tiet: 1,
        mucTieu: { vi: "Phân tích ảnh hưởng của hệ thống AI dự báo mực nước dâng đến quyết định của con người (NLa); đề xuất quy tắc chia sẻ dữ liệu môi trường do AI tạo ra, phân biệt dữ liệu khoa học với thông tin sai lệch (NLb).", en: "Analyse how AI sea-level forecasts affect people's decisions; suggest rules for sharing AI-made environmental data and tell evidence from misinformation." },
        noiDung: { vi: "Phép tính 1 tấn băng cần 3,34·10⁸ J để tan; mô hình học máy dự báo có khoảng sai số; thảo luận NLa (đê, di dời, sinh kế ngư dân Phú Quốc), NLb (3 quy tắc chia sẻ); câu hỏi chọn nguồn đáng tin cậy.", en: "1 tonne of ice needs 3.34×10⁸ J to melt; machine-learning forecasts have an uncertainty range; discuss NLa (sea walls, moving homes, fishermen's jobs), NLb (3 sharing rules); choose the most reliable source." },
        sanPham: { vi: "Giấy nhớ ghi 3 quy tắc chia sẻ dữ liệu của mỗi nhóm; câu trả lời đúng: báo cáo của cơ quan khoa học có số liệu đo, phương pháp và khoảng sai số.", en: "Each group's 3 sharing rules on sticky notes; the right answer: a scientific report with measured data, methods and an uncertainty range." },
        toChuc: {
          chuyenGiao: "GV nêu phép tính Q = λm cho 1 tấn băng và vai trò của mô hình AI dự báo; giao nhóm thảo luận câu hỏi NLa và viết 3 quy tắc NLb (slide 10, 8 phút). Câu lệnh: “Write your three rules on a sticky note and put it on the board.”",
          thucHien: "Nhóm thảo luận 4 phút, viết quy tắc lên giấy nhớ hoặc Padlet; trả lời câu hỏi chọn nguồn tin.",
          baoCao: "Các nhóm dán giấy nhớ lên bảng; 2 nhóm đọc quy tắc (3 phút); lớp chọn đáp án câu hỏi nhanh.",
          ketLuan: "GV chốt: dự báo AI hữu ích nhưng luôn có sai số; trước khi tin hay chia sẻ phải kiểm tra nguồn, số liệu đo, phương pháp; không cắt ghép số liệu gây hoang mang."
        } },
      { ten: { vi: "Hình thành kiến thức II: Thực hành đo nhiệt nóng chảy riêng của nước đá (và góc thí nghiệm)", en: "II. Practical: measuring the specific latent heat of fusion of ice (and experiment corner)" }, slide: [11, 14], tiet: 2,
        mucTieu: { vi: "Thảo luận, lựa chọn phương án và thực hiện đo được nhiệt nóng chảy riêng của nước đá; xử lí số liệu bằng đồ thị t – τ, xác định τM; nêu nguyên nhân sai số; trung thực khi ghi số liệu.", en: "Choose a plan and measure λ of ice; use a t – τ graph to find τM; explain the errors; record data honestly." },
        noiDung: { vi: "Mục đích, dụng cụ, phương án λ = Q/m, Q = P·τ; 5 bước, an toàn điện khi có nước; Bảng 5.2 (m = 0,025 kg, P ≈ 14,24 W), τM ≈ 610 s, λ ≈ 3,48·10⁵ J/kg, lệch ≈ 4%; mô phỏng PhET States of Matter và video thí nghiệm thật.", en: "Aim, apparatus, plan λ = Q/m, Q = P·τ; 5 steps, electrical safety near water; Table 5.2 (m = 0.025 kg, P ≈ 14.24 W), τM ≈ 610 s, λ ≈ 3.48×10⁵ J/kg, about 4% high; the PhET States of Matter simulation and a real practical video." },
        sanPham: { vi: "Bảng số liệu τ – t – P của nhóm; đồ thị t – τ có điểm M; giá trị λ của nhóm, sai số tỉ đối và nguyên nhân.", en: "Each group's τ – t – P table; the t – τ graph with point M; their value of λ, percentage error and reasons." },
        toChuc: {
          chuyenGiao: "GV chia nhóm, giao kiểm tra dụng cụ và trả lời “Cần đo những đại lượng nào?” (slide 11, 5 phút); hướng dẫn 5 bước và an toàn (slide 12, 6 phút); hướng dẫn vẽ đồ thị, tìm τM, tính λ (slide 13, 7 phút). Nếu có mạng: slide 14 cho học sinh dự đoán rồi chạy mô phỏng và xem video (6 phút, phần thêm).",
          thucHien: "Nhóm phân vai đọc – ghi – khuấy, đọc số mỗi 2 phút; nhóm thiếu dụng cụ xử lí Bảng 5.2; GV nhắc lau khô tay, giữ nước xa ổ điện.",
          baoCao: "Đại diện nhóm đọc τM, λ và sai số; các nhóm so sánh; học sinh trả lời câu hỏi của mô phỏng và video.",
          ketLuan: "GV chốt λ = P·τM/m; nguyên nhân sai số (khó đọc τM, hao phí làm nóng bình – dây – que khuấy, trao đổi nhiệt với không khí, đá lạnh dưới 0 °C hoặc ướt); cách khắc phục (đọc nhiệt độ dày hơn quanh lúc đá tan hết)."
        } },
      { ten: { vi: "Năng lực số: quản lí số liệu và cùng làm báo cáo thực hành", en: "Digital skills: manage the data and make the report together" }, slide: [15, 15], tiet: 2,
        mucTieu: { vi: "Tổ chức, lưu trữ, truy xuất số liệu trên bảng tính (1.3.NC1a); đề xuất công cụ hợp tác (2.4.NC1a); tạo slide báo cáo số (3.1.NC1a).", en: "Organise, save and find data in a spreadsheet; suggest a tool to work together; make a digital slide report." },
        noiDung: { vi: "Nhập bảng τ – t – P, đặt tên tệp rõ ràng, lưu thư mục chung; =AVERAGE để tính P trung bình, tính λ và sai số; chọn công cụ hợp tác; khung báo cáo 4 slide.", en: "Enter the τ – t – P table, name the file clearly, save it in the class folder; =AVERAGE for the mean power, then λ and the error; choose a tool; a 4-slide report outline." },
        sanPham: { vi: "Tệp bảng tính đặt tên đúng quy ước, có P trung bình, λ, sai số; tệp báo cáo chung đã phân việc.", en: "A correctly named spreadsheet with the mean power, λ and the error; a shared report file with roles." },
        toChuc: {
          chuyenGiao: "GV giao nhập số liệu, đặt tên tệp (ví dụ Nhom2_Bai5_ThucHanh), chọn công cụ hợp tác và phân việc làm báo cáo (slide 15, 4 phút).",
          thucHien: "Nhóm nhập số liệu trên điện thoại/máy tính; nhóm không có thiết bị làm trên giấy A3.",
          baoCao: "Một nhóm chiếu bảng tính, nêu lí do chọn công cụ hợp tác.",
          ketLuan: "GV nhận xét cách đặt tên, lưu tệp; giao hoàn thiện báo cáo 4 slide ở nhà."
        } },
      { ten: { vi: "Luyện tập", en: "Practice" }, slide: [16, 18], tiet: 2,
        mucTieu: { vi: "Vận dụng Q = λm, Q = mcΔT và cân bằng nhiệt vào bài tập; củng cố từ vựng.", en: "Use Q = λm, Q = mcΔT and heat balance in problems; practise vocabulary." },
        noiDung: { vi: "4 câu trắc nghiệm; 2 câu trả lời ngắn (1 kg đá −10 °C; cục đá 30 g thả vào 200 g nước); trò chơi hộp quà 8 hộp.", en: "4 multiple-choice questions; 2 short-answer questions (1 kg of ice at −10 °C; a 30 g ice cube in 200 g of water); an 8-box mystery game." },
        sanPham: { vi: "Đáp án trắc nghiệm C, C, A, D; trả lời ngắn 355 kJ và ≈ 7,0 °C; điểm các đội.", en: "Answers C, C, A, D; 355 kJ and about 7.0 °C; team scores." },
        toChuc: {
          chuyenGiao: "GV giao trắc nghiệm, học sinh giơ thẻ đáp án (slide 16, 5 phút); giao 2 câu trả lời ngắn theo cặp (slide 17, 5 phút); tổ chức hộp quà theo 4 đội (slide 18, 5 phút).",
          thucHien: "Học sinh làm cá nhân/cặp; câu 2 phải kiểm tra trước đá có tan hết không (10 020 J < 16 800 J).",
          baoCao: "Học sinh nêu đáp án, một em giải câu 2 trên bảng; đội trả lời bằng tiếng Anh được thưởng điểm.",
          ketLuan: "GV sửa lỗi thường gặp: quên đổi g → kg; quên giai đoạn nóng lên; lập phương trình cân bằng nhiệt khi đá không tan hết."
        } },
      { ten: { vi: "Vận dụng", en: "Real life" }, slide: [19, 19], tiet: 2,
        mucTieu: { vi: "Giải thích một số vấn đề thực tế liên quan đến quá trình chuyển thể từ rắn sang lỏng.", en: "Explain real situations about changing from solid to liquid." },
        noiDung: { vi: "Bảng ví dụ: đúc kim loại, hàn thiếc, tách kim loại – hợp kim, thùng đá ướp cá; tìm thêm một ví dụ.", en: "Examples: casting, soldering, separating metals and alloys, ice boxes for fish; find one more example." },
        sanPham: { vi: "Ví dụ và lời giải thích 1 phút của học sinh.", en: "Each student's example and 1-minute explanation." },
        toChuc: {
          chuyenGiao: "GV chiếu bảng ví dụ, hỏi “Why is ice better than cold water for keeping fish cold?”; giao tìm thêm một ví dụ (3 phút).",
          thucHien: "Học sinh thảo luận cặp, liên hệ nghề cá ở Phú Quốc.",
          baoCao: "Hai, ba học sinh trình bày 1 phút, ưu tiên bằng tiếng Anh.",
          ketLuan: "GV chốt: nước đá thu nhiều nhiệt khi tan mà vẫn giữ 0 °C; biết t_nc và λ để tính năng lượng và thời gian nung trong công nghiệp."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review and homework" }, slide: [20, 24], tiet: 2,
        mucTieu: { vi: "Hệ thống kiến thức, thuật ngữ; giao báo cáo thực hành số và nhiệm vụ AI về nhà.", en: "Sum up knowledge and vocabulary; give the digital report and AI task as homework." },
        noiDung: { vi: "Ghép thẻ 10 cặp; đúng/sai 6 câu; phần Ghi nhớ; nhiệm vụ về nhà, chuẩn bị Bài 6.", en: "A 10-pair matching game; 6 true/false statements; the Remember box; homework, prepare Lesson 6." },
        sanPham: { vi: "Kết quả trò chơi (Đ/S: Đ – S – S – Đ – Đ – S); học sinh ghi nhiệm vụ về nhà.", en: "Game results (T – F – F – T – T – F); homework written down." },
        toChuc: {
          chuyenGiao: "GV tổ chức ghép thẻ (slide 20, 2 phút) và đúng/sai (slide 21, 2 phút); chiếu tổng kết (slide 22, 1 phút); giao nhiệm vụ về nhà (slide 23, 1 phút).",
          thucHien: "Học sinh chơi theo đội, sửa lại các câu sai, đọc to thuật ngữ tiếng Anh.",
          baoCao: "Học sinh nêu sự khác nhau giữa c và λ; trả lời lại câu hỏi khởi động.",
          ketLuan: "GV tổng kết, nhắc nộp báo cáo 4 slide và bộ quy tắc AI; chào lớp (slide 24)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương I. Vật lí nhiệt", en: "Chapter I. Thermal physics" },
      tieu: { vi: "Bài 5. Nhiệt nóng chảy riêng", en: "Lesson 5. Specific latent heat of fusion" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 5–6 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 5–6 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we study Lesson 5: specific latent heat of fusion.", "Chào cả lớp. Hôm nay chúng ta học Bài 5: Nhiệt nóng chảy riêng."],
        ["How much heat does it take to melt one kilogram of ice?", "Cần bao nhiêu nhiệt lượng để làm tan 1 kg nước đá?"],
        ["We will learn one formula and then measure it for ice.", "Chúng ta học một công thức rồi đo đại lượng này cho nước đá."]
      ],
      lenh: [["Open your textbooks to page 24, please.", "Các em mở sách trang 24."], ["Sit in your groups of four to six.", "Ngồi theo nhóm 4 – 6 bạn."]],
      tu: [["specific latent heat of fusion", "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˈfjuːʒn/", "nhiệt nóng chảy riêng"], ["melt", "/melt/", "nóng chảy, tan"], ["ice", "/aɪs/", "nước đá"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 5, 6, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Khái niệm nhiệt nóng chảy riêng (Q = λm, Bảng 5.1, phiếu học tập, Câu hỏi 1–2 SGK), hoạt động AI về tan băng (slide 2–10). Tiết 2: II. Thực hành đo nhiệt nóng chảy riêng của nước đá, hoạt động năng lực số, luyện tập, vận dụng, củng cố, tổng kết (slide 11–24; slide 14 “Góc thí nghiệm” là phần thêm, cần mạng). Nếu không đủ bộ thí nghiệm: giáo viên làm biểu diễn, các nhóm xử lí bảng số liệu mẫu. Bài soạn gộp hai bộ PowerPoint: KGV (tiến trình SGK, phiếu học tập, luyện tập) và PPTVL 12 (đồ thị chuyển thể, dụng cụ, bảng số liệu, câu trả lời ngắn)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Nêu được định nghĩa nhiệt nóng chảy riêng.", en: "**Knowledge:** State the definition of specific latent heat of fusion." },
          { vi: "**Kiến thức:** Thảo luận để thiết kế hoặc lựa chọn phương án, thực hiện phương án, đo được nhiệt nóng chảy riêng bằng dụng cụ thực hành.", en: "**Knowledge:** Discuss, design or choose a plan, carry it out and measure the specific latent heat of fusion with practical apparatus." },
          { vi: "**Năng lực:** Vận dụng kiến thức để làm bài tập và giải thích một số vấn đề thực tế liên quan đến quá trình chuyển thể từ rắn sang lỏng.", en: "**Skills:** Use this knowledge to solve problems and explain everyday situations about changing from solid to liquid." },
          { vi: "**Phẩm chất:** Chăm học, chịu khó tìm tòi tài liệu; có trách nhiệm trong hoạt động nhóm và trung thực khi ghi chép số liệu thực hành.", en: "**Attitudes:** Study hard and look for information; be responsible in group work and honest when you record practical data." }
        ], so: true },
        { p: { vi: "Nội dung: I. Khái niệm nhiệt nóng chảy riêng · II. Thực hành đo nhiệt nóng chảy riêng của nước đá", en: "Outline: I. Specific latent heat of fusion · II. Practical: measuring the specific latent heat of fusion of ice" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["First, we define specific latent heat of fusion. Then we measure it for ice.", "Trước hết, ta định nghĩa nhiệt nóng chảy riêng. Sau đó đo nó cho nước đá."]
      ],
      hoiGV: [["What does “fusion” mean in this lesson?", "Trong bài này “fusion” nghĩa là gì?", "Melting, changing from solid to liquid (sự nóng chảy)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["fusion", "/ˈfjuːʒn/", "sự nóng chảy"], ["definition", "/ˌdefɪˈnɪʃn/", "định nghĩa"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ. Lưu ý học sinh: “fusion” ở đây là sự nóng chảy, khác “nuclear fusion” (phản ứng nhiệt hạch) ở Chương IV."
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
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Tổ chức, lưu trữ và truy xuất số liệu thí nghiệm đo nhiệt nóng chảy riêng trên bảng tính để tính kết quả.", en: "Organise, save and find the data from the ice practical in a spreadsheet to calculate the result." }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Đề xuất công cụ số (nhóm trò chuyện, bảng tính trực tuyến…) để cùng góp ý và đồng sáng tạo báo cáo thực hành.", en: "Suggest digital tools (group chat, online spreadsheet…) to share ideas and create the practical report together." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Tạo và chỉnh sửa slide hoặc báo cáo số mô tả phương án thí nghiệm và kết quả đo.", en: "Create and edit slides or a digital report that describes the plan and the results." }],
            [{ vi: "AI – NLa", en: "AI – NLa" }, { vi: "Phân tích ảnh hưởng của hệ thống AI dự báo mực nước dâng do băng tan đến quyết định di cư, an sinh của con người.", en: "Analyse how AI systems that forecast sea-level rise from melting ice affect people's decisions to move and their welfare." }],
            [{ vi: "AI – NLb", en: "AI – NLb" }, { vi: "Đề xuất quy tắc ứng xử khi chia sẻ dữ liệu môi trường do AI tạo ra; phân biệt dữ liệu khoa học với thông tin sai lệch về sự nóng lên toàn cầu.", en: "Suggest rules for sharing AI-made environmental data; tell scientific evidence from false information about global warming." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: đánh giá vai trò của các mô hình dự báo AI trong nghiên cứu hiện tượng tan băng do biến đổi khí hậu và trách nhiệm của công dân trong kỉ nguyên số.", en: "AI goal: judge the role of AI forecasting models in studying ice melting caused by climate change, and our duty as citizens in the digital age." } }
      ],
      giang: [
        ["Today we use a spreadsheet to manage our data and make a digital report.", "Hôm nay ta dùng bảng tính để quản lí số liệu và làm báo cáo số."],
        ["We also talk about AI forecasts of melting ice. Can we trust them?", "Ta cũng bàn về các dự báo AI về băng tan. Có tin được không?"]
      ],
      hoiGV: [["Why is melting ice important for people on islands?", "Vì sao băng tan quan trọng với người dân trên đảo?", "Sea level may rise and flood the coast (mực nước biển có thể dâng, ngập bờ biển)."]],
      tu: [["forecast", "/ˈfɔːkɑːst/", "dự báo"], ["sea-level rise", "/ˈsiː levl raɪz/", "mực nước biển dâng"], ["misinformation", "/ˌmɪsɪnfəˈmeɪʃn/", "thông tin sai lệch"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 10 (NLa, NLb) và slide 15 (1.3, 2.4, 3.1.NC1a)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Vì sao người ta đúc các vật bằng chì, đồng?", en: "Why are lead and copper objects made by casting?" },
      khoi: [
        { p: { vi: "Khi chế tạo các vật phẩm bằng chì, đồng (tượng, chuông, chì lưới đánh cá…), người ta thường dùng **phương pháp đúc**: nấu chảy kim loại rồi đổ vào khuôn.", en: "To make objects of lead and copper (statues, bells, fishing-net weights…), people often use **casting**: they melt the metal and pour it into a mould." } },
        { hoi: {
          cau: { vi: "Lí do chính khiến chì, đồng thích hợp với phương pháp đúc là", en: "The main reason lead and copper suit casting is that" },
          chon: [
            { vi: "chúng rất cứng ở thể rắn.", en: "they are very hard as solids." },
            { vi: "chúng dễ nóng chảy: cần cung cấp không quá nhiều năng lượng nhiệt để làm chúng nóng chảy.", en: "they melt easily: they do not need too much heat to melt." },
            { vi: "chúng không dẫn nhiệt.", en: "they do not conduct heat." },
            { vi: "chúng có khối lượng riêng nhỏ.", en: "they have a low density." }
          ],
          dung: 1,
          giai: { vi: "Đồng và chì dễ bị làm nóng chảy; cần cung cấp ít năng lượng nhiệt để làm chúng nóng chảy khi đúc.", en: "Copper and lead melt quite easily; only a fairly small amount of heat is needed to melt them for casting." }
        } }
      ],
      giang: [
        ["Look at a bronze bell or a lead weight. How was it made?", "Nhìn chiếc chuông đồng hay quả chì. Nó được làm thế nào?"],
        ["People melt the metal and pour it into a mould. This is casting.", "Người ta nấu chảy kim loại rồi đổ vào khuôn. Đó là phương pháp đúc."],
        ["Why is this easy for lead and copper?", "Vì sao việc này dễ với chì và đồng?"]
      ],
      hoiGV: [["Where can you see cast metal objects in Phú Quốc?", "Ở Phú Quốc em thấy vật đúc bằng kim loại ở đâu?", "Lead weights on fishing nets, bells in pagodas (chì lưới đánh cá, chuông chùa)."]],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh trong một phút."]],
      tu: [["casting", "/ˈkɑːstɪŋ/", "phương pháp đúc"], ["mould", "/məʊld/", "khuôn đúc"], ["lead", "/led/", "chì"], ["copper", "/ˈkɒpə(r)/", "đồng"]],
      meo: "Theo PowerPoint KGV, slide “Khởi động” (Tại sao khi chế tạo các vật phẩm bằng chì, đồng người ta dùng phương pháp đúc?) và phần “Giải thích”. Ví dụ chì lưới đánh cá gần gũi với học sinh Phú Quốc. Câu này trở lại ở Câu hỏi 1 SGK (slide 9)."
    },

    /* ===== 5. Khởi động: ô chữ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "FUSION",
          hang: [
            { dap: "FURNACE", vt: 0, goiY: { vi: "Lò nung – nơi nấu chảy kim loại.", en: "A very hot oven where metals are melted." } },
            { dap: "MOULD", vt: 2, goiY: { vi: "Khuôn – kim loại lỏng được đổ vào đây khi đúc.", en: "Liquid metal is poured into it in casting." } },
            { dap: "SOLID", vt: 0, goiY: { vi: "Thể rắn – nước đá ở thể này.", en: "The state of ice." } },
            { dap: "ICE", vt: 0, goiY: { vi: "Nước đá – nóng chảy ở 0 °C.", en: "It melts at 0 °C." } },
            { dap: "COPPER", vt: 1, goiY: { vi: "Đồng – kim loại kí hiệu Cu, nóng chảy ở 1 084 °C.", en: "The metal Cu; it melts at 1 084 °C." } },
            { dap: "TIN", vt: 2, goiY: { vi: "Thiếc – kim loại dùng để hàn mạch điện.", en: "A metal used for soldering circuits." } }
          ],
          loiKet: { vi: "FUSION – sự nóng chảy: hôm nay ta học nhiệt nóng chảy riêng (specific latent heat of fusion)!", en: "FUSION – melting. Today we learn the specific latent heat of fusion!" }
        } }
      ],
      giang: [["Let's play a crossword with six rows.", "Chơi ô chữ sáu hàng nhé."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "FUSION (sự nóng chảy)."]],
      lenh: [["Team two, choose a row.", "Đội hai chọn hàng."]],
      tu: [["furnace", "/ˈfɜːnɪs/", "lò nung"], ["solid", "/ˈsɒlɪd/", "thể rắn, chất rắn"], ["tin", "/tɪn/", "thiếc"]],
      meo: "Trò chơi khởi động theo kết cấu bài. Các hàng là từ vựng của bài (lò nung, khuôn đúc, thể rắn, nước đá, đồng, thiếc)."
    },

    /* ===== 6. I.1 Q = λm ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Nhiệt nóng chảy riêng", en: "Period 1 · I. Specific latent heat of fusion" },
      tieu: { vi: "1. Hệ thức tính nhiệt lượng làm vật nóng chảy hoàn toàn", en: "1. The heat needed to melt an object completely" },
      khoi: [
        { hinh: "vl12-bai05/do-thi-chuyen-the.svg", w: 800, h: 400,
          alt: "Đồ thị nhiệt độ của nước theo thời gian nhận nhiệt: AB nước đá nóng lên từ âm 20 độ C đến 0 độ C; BC nằm ngang ở 0 độ C khi nước đá nóng chảy; CD nước nóng lên đến 100 độ C; DE nằm ngang ở 100 độ C khi nước sôi",
          chu: { vi: "Đồ thị minh hoạ nhiệt độ của 1 kg nước theo thời gian khi đun với công suất không đổi: trên đoạn BC nước đá nóng chảy, nhiệt độ không đổi dù vẫn nhận nhiệt (độ dài các đoạn theo đúng tỉ lệ nhiệt lượng, riêng DE bị cắt ngắn).", en: "The temperature of 1 kg of water heated at constant power: on BC the ice melts and the temperature stays the same, although heat is still supplied (lengths in proportion to the heat; DE is cut short)." } },
        { p: { vi: "Nhiệt lượng cần truyền cho vật từ khi bắt đầu nóng chảy đến khi nóng chảy hoàn toàn phụ thuộc **khối lượng** của vật và **chất làm vật**, và tỉ lệ thuận với khối lượng: **Q = λm**", en: "The heat needed from the start of melting until the object is completely melted depends on its **mass** and its **substance**, and is directly proportional to the mass: **Q = λm**" } },
        { ds: [
          { vi: "Q (J): nhiệt lượng cần truyền cho vật; m (kg): khối lượng của vật; λ (J/kg): nhiệt nóng chảy riêng của chất làm vật.", en: "Q (J): the heat supplied; m (kg): the mass of the object; λ (J/kg): the specific latent heat of fusion of the substance." }
        ] }
      ],
      giang: [
        ["Look at section BC. The ice is melting. The temperature does not change.", "Nhìn đoạn BC. Nước đá đang tan. Nhiệt độ không đổi."],
        ["But the ice still takes in heat. This heat breaks the bonds between the particles.", "Nhưng nước đá vẫn nhận nhiệt. Nhiệt này phá vỡ liên kết giữa các phân tử."],
        ["Heat equals lambda times mass. Lambda is the specific latent heat of fusion.", "Nhiệt lượng bằng lamđa nhân khối lượng. Lamđa là nhiệt nóng chảy riêng."]
      ],
      hoiGV: [
        ["On which sections does the temperature stay constant?", "Trên những đoạn nào nhiệt độ không đổi?", "BC (melting) and DE (boiling) (BC – nóng chảy, DE – sôi)."],
        ["If we double the mass of ice, what happens to Q?", "Nếu gấp đôi khối lượng nước đá thì Q thế nào?", "Q doubles (Q tăng gấp đôi)."]
      ],
      lenh: [["Copy the formula Q = λm into your notebook.", "Chép công thức Q = λm vào vở."]],
      tu: [["melting point", "/ˈmeltɪŋ pɔɪnt/", "nhiệt độ nóng chảy"], ["constant", "/ˈkɒnstənt/", "không đổi"], ["lambda (λ)", "/ˈlæmdə/", "lamđa"]],
      meo: "Theo PowerPoint KGV, “Ghi nhớ: 1. Hệ thức Q = λm” và PPTVL 12 (nhiệt lượng tỉ lệ thuận với khối lượng; đồ thị chuyển thể của nước). Bảng nhận xét đồ thị trong PPTVL ghi lệch đoạn (AB “đá bắt đầu tan”…) → đã sửa: AB nước đá nóng lên, BC nóng chảy, CD nước nóng lên, DE sôi. Nối với Bài 1: khi nóng chảy, năng lượng nhận vào làm phá vỡ liên kết, không làm tăng nhiệt độ của chất rắn kết tinh."
    },

    /* ===== 7. I.2 Định nghĩa, Bảng 5.1 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Nhiệt nóng chảy riêng", en: "Period 1 · I. Specific latent heat of fusion" },
      tieu: { vi: "2. Định nghĩa nhiệt nóng chảy riêng", en: "2. Definition of specific latent heat of fusion" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Định nghĩa:** Nhiệt nóng chảy riêng của một chất là nhiệt lượng cần để làm cho **1 kg** chất đó **nóng chảy hoàn toàn ở nhiệt độ nóng chảy** mà không làm thay đổi nhiệt độ.", en: "**Definition:** The specific latent heat of fusion of a substance is the heat needed to melt **1 kg** of it **completely at its melting point**, without changing its temperature." } },
            { p: { vi: "Kí hiệu: **λ** · Đơn vị: **J/kg** · λ = Q/m", en: "Symbol: **λ** · Unit: **J/kg** · λ = Q/m" } },
            { p: { vi: "Ví dụ: λ của nước đá là 3,34·10⁵ J/kg → muốn làm 1 kg nước đá ở 0 °C tan hết cần 3,34·10⁵ J.", en: "Example: λ of ice is 3.34×10⁵ J/kg → to melt 1 kg of ice at 0 °C completely we need 3.34×10⁵ J." } }
          ],
          [
            { bang: {
              dau: [{ vi: "Chất (Bảng 5.1)", en: "Substance (Table 5.1)" }, { vi: "Nhiệt độ nóng chảy (°C)", en: "Melting point (°C)" }, { vi: "λ (J/kg)", en: "λ (J/kg)" }],
              hang: [
                [{ vi: "Nước đá", en: "Ice" }, { vi: "0", en: "0" }, { vi: "3,34·10⁵", en: "3.34×10⁵" }],
                [{ vi: "Sắt", en: "Iron" }, { vi: "1 535", en: "1 535" }, { vi: "2,77·10⁵", en: "2.77×10⁵" }],
                [{ vi: "Đồng", en: "Copper" }, { vi: "1 084", en: "1 084" }, { vi: "1,80·10⁵", en: "1.80×10⁵" }],
                [{ vi: "Chì", en: "Lead" }, { vi: "327", en: "327" }, { vi: "0,25·10⁵", en: "0.25×10⁵" }]
              ]
            } },
            { p: { vi: "Giá trị gần đúng ở nhiệt độ nóng chảy, dưới áp suất tiêu chuẩn.", en: "Approximate values at the melting point, at standard pressure." } }
          ]
        ] }
      ],
      giang: [
        ["Specific latent heat of fusion is the heat needed to melt one kilogram at its melting point.", "Nhiệt nóng chảy riêng là nhiệt lượng cần để làm nóng chảy 1 kg chất ở nhiệt độ nóng chảy."],
        ["The unit is joules per kilogram. There is no kelvin in the unit.", "Đơn vị là jun trên kilôgam. Trong đơn vị không có kelvin."],
        ["Ice has a large value: three point three four times ten to the five joules per kilogram.", "Nước đá có giá trị lớn: 3,34 nhân 10 mũ 5 J/kg."]
      ],
      hoiGV: [
        ["Why is there no “K” in the unit of λ?", "Vì sao đơn vị của λ không có “K”?", "The temperature does not change during melting (khi nóng chảy nhiệt độ không đổi)."],
        ["Which substance in the table needs the least heat per kilogram to melt?", "Chất nào trong bảng cần ít nhiệt nhất cho mỗi kilôgam để nóng chảy?", "Lead (chì): 0.25×10⁵ J/kg."]
      ],
      lenh: [["Copy the definition and the table.", "Chép định nghĩa và bảng."]],
      tu: [["per kilogram", "/pə ˈkɪləɡræm/", "trên kilôgam"], ["completely", "/kəmˈpliːtli/", "hoàn toàn"], ["iron", "/ˈaɪən/", "sắt"]],
      meo: "Theo PowerPoint KGV, “2. Định nghĩa nhiệt nóng chảy riêng” và bảng của PPTVL 12 (đã sửa theo SGK: nước đá 3,34·10⁵; sắt 2,77·10⁵; chì nóng chảy ở 327 °C). So sánh với nhiệt dung riêng (Bài 4): c có đơn vị J/kg.K, λ có đơn vị J/kg."
    },

    /* ===== 8. Phiếu học tập ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Nhiệt nóng chảy riêng", en: "Period 1 · I. Specific latent heat of fusion" },
      tieu: { vi: "Phiếu học tập (thảo luận nhóm, SGK tr.24)", en: "Worksheet (group work, textbook page 24)" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Nhiệt lượng cần cung cấp cho vật từ khi bắt đầu nóng chảy tới khi nóng chảy hoàn toàn phụ thuộc vào", en: "1. The heat needed from the start of melting until an object is completely melted depends on" },
          chon: [
            { vi: "khối lượng của vật và tính chất của chất làm vật.", en: "its mass and the substance it is made of." },
            { vi: "tính chất của chất làm vật và nhiệt độ nóng chảy.", en: "the substance and the melting point." },
            { vi: "khối lượng của vật và nhiệt độ nóng chảy.", en: "its mass and the melting point." },
            { vi: "nhiệt độ nóng chảy và thời gian cung cấp nhiệt.", en: "the melting point and the heating time." }
          ],
          dung: 0,
          giai: { vi: "Q = λm: phụ thuộc m và λ (chất làm vật).", en: "Q = λm: it depends on m and λ (the substance)." }
        } },
        { hoi: {
          cau: { vi: "2. Nhiệt nóng chảy riêng của một chất là nhiệt lượng cần để", en: "2. The specific latent heat of fusion of a substance is the heat needed to" },
          chon: [
            { vi: "làm một đơn vị khối lượng chất đó tăng nhiệt độ đến nhiệt độ nóng chảy.", en: "warm a unit mass of it up to its melting point." },
            { vi: "làm một đơn vị khối lượng chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy mà không làm thay đổi nhiệt độ.", en: "melt a unit mass of it completely at its melting point without changing its temperature." },
            { vi: "làm một vật bằng chất đó tăng nhiệt độ đến nhiệt độ nóng chảy.", en: "warm an object of that substance up to its melting point." },
            { vi: "làm một vật bằng chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy.", en: "melt an object of that substance completely at its melting point." }
          ],
          dung: 1,
          giai: { vi: "Định nghĩa tính cho một đơn vị khối lượng (1 kg), ở nhiệt độ nóng chảy.", en: "The definition is for a unit mass (1 kg), at the melting point." }
        } },
        { hoi: {
          cau: { vi: "3. Cho λ của nước đá là 3,34·10⁵ J/kg. Nhiệt lượng cần cung cấp cho 100 g nước đá (ở 0 °C) nóng chảy hoàn toàn là", en: "3. λ of ice is 3.34×10⁵ J/kg. The heat needed to melt 100 g of ice (at 0 °C) completely is" },
          chon: [
            { vi: "3,34·10⁷ J.", en: "3.34×10⁷ J." },
            { vi: "3,34·10² J.", en: "3.34×10² J." },
            { vi: "3,34·10³ J.", en: "3.34×10³ J." },
            { vi: "3,34·10⁴ J.", en: "3.34×10⁴ J." }
          ],
          dung: 3,
          giai: { vi: "Q = λm = 3,34·10⁵ · 0,1 = 3,34·10⁴ J (đổi 100 g = 0,1 kg).", en: "Q = λm = 3.34×10⁵ × 0.1 = 3.34×10⁴ J (100 g = 0.1 kg)." }
        } }
      ],
      giang: [
        ["Read section I on page 24 and answer the worksheet in your group.", "Đọc mục I trang 24 và trả lời phiếu học tập theo nhóm."],
        ["Remember to change grams into kilograms.", "Nhớ đổi gam ra kilôgam."]
      ],
      hoiGV: [["Why do we write “unit mass” in the definition?", "Vì sao định nghĩa ghi “một đơn vị khối lượng”?", "So λ does not depend on the size of the object (để λ không phụ thuộc kích thước vật)."]],
      lenh: [["You have four minutes. Then one group presents.", "Các em có bốn phút. Sau đó một nhóm trình bày."]],
      tu: [["worksheet", "/ˈwɜːkʃiːt/", "phiếu học tập"], ["unit mass", "/ˈjuːnɪt mæs/", "một đơn vị khối lượng"]],
      meo: "Theo PowerPoint KGV, “Phiếu học tập” Câu 1–3 (chia lớp nhóm 4–6 học sinh). Câu 4 của phiếu (lò nung 20 kW, 2 kg đồng) chính là Câu hỏi 2 SGK → giải ở slide 9. Đã tính lại Câu 3: 3,34·10⁴ J."
    },

    /* ===== 9. Câu hỏi SGK tr.24 ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Nhiệt nóng chảy riêng", en: "Period 1 · I. Specific latent heat of fusion" },
      tieu: { vi: "Câu hỏi 1, 2 (SGK tr.24)", en: "Questions 1 and 2 (textbook page 24)" },
      khoi: [
        { p: { vi: "**Câu 1.** Tại sao khi chế tạo các vật bằng chì, đồng thường hay dùng phương pháp đúc? → Chì, đồng có nhiệt độ nóng chảy và nhiệt nóng chảy riêng không quá lớn nên dễ nấu chảy; ở thể lỏng chúng dễ đổ vào khuôn để có hình dạng mong muốn, nguội đi thì đông cứng lại.", en: "**Question 1.** Why are lead and copper objects often made by casting? → Their melting points and specific latent heats of fusion are not too high, so they are easy to melt; as liquids they are easy to pour into a mould to get the shape we want, and they become solid again when they cool." } },
        { p: { vi: "**Câu 2.** Tính thời gian cần thiết để làm nóng chảy hoàn toàn 2 kg đồng có nhiệt độ ban đầu 30 °C trong lò nung điện công suất 20 000 W. Biết chỉ 50% năng lượng tiêu thụ của lò dùng để làm đồng nóng lên và nóng chảy (c = 380 J/kg.K; λ = 1,80·10⁵ J/kg; t_nc = 1 084 °C).", en: "**Question 2.** Find the time needed to melt 2 kg of copper, starting at 30 °C, in a 20 000 W electric furnace. Only 50% of the energy is used to warm and melt the copper (c = 380 J/kg·K; λ = 1.80×10⁵ J/kg; melting point 1 084 °C)." } },
        { ds: [
          { vi: "Làm nóng đến 1 084 °C: Q₁ = mcΔT = 2 · 380 · (1 084 − 30) = 801 040 J.", en: "Warm it to 1 084 °C: Q₁ = mcΔT = 2 × 380 × (1 084 − 30) = 801 040 J." },
          { vi: "Nóng chảy hoàn toàn: Q₂ = λm = 1,80·10⁵ · 2 = 360 000 J.", en: "Melt it completely: Q₂ = λm = 1.80×10⁵ × 2 = 360 000 J." },
          { vi: "Tổng: Q = Q₁ + Q₂ = 1 161 040 J ≈ 1,16·10⁶ J.", en: "Total: Q = Q₁ + Q₂ = 1 161 040 J ≈ 1.16×10⁶ J." },
          { vi: "Công suất có ích: 50% · 20 000 = 10 000 W → τ = Q / P_ci = 1 161 040 / 10 000 ≈ **116 s** (khoảng 2 phút).", en: "Useful power: 50% × 20 000 = 10 000 W → τ = Q / P_useful = 1 161 040 / 10 000 ≈ **116 s** (about 2 minutes)." }
        ], so: true }
      ],
      giang: [
        ["There are two steps. First the copper warms up. Then it melts.", "Có hai giai đoạn. Đầu tiên đồng nóng lên. Sau đó nó nóng chảy."],
        ["Add the two amounts of heat. Then divide by the useful power.", "Cộng hai nhiệt lượng. Rồi chia cho công suất có ích."],
        ["Only half of the furnace power is useful.", "Chỉ một nửa công suất của lò là có ích."]
      ],
      hoiGV: [
        ["Which step needs more heat: warming or melting?", "Giai đoạn nào cần nhiều nhiệt hơn: nóng lên hay nóng chảy?", "Warming: 801 040 J > 360 000 J (nóng lên)."],
        ["Where does the other 50% of the energy go?", "50% năng lượng còn lại đi đâu?", "It heats the furnace and the air (làm nóng lò và không khí)."]
      ],
      lenh: [["Solve question 2 on your mini whiteboard.", "Giải câu 2 trên bảng con."]],
      tu: [["useful power", "/ˈjuːsfl ˈpaʊə(r)/", "công suất có ích"], ["electric furnace", "/ɪˈlektrɪk ˈfɜːnɪs/", "lò nung điện"], ["step", "/step/", "giai đoạn, bước"]],
      meo: "Theo PowerPoint KGV, “Câu hỏi 1, 2 (SGK tr.24)” và phiếu học tập Câu 4 (đáp án B. 2 phút). KGV ghi kết quả 116,104 s nhưng mất phần công thức → đã viết lại đủ hai giai đoạn; c của đồng lấy từ Bảng 4.1 (380 J/kg.K). Đã tính lại: 2 · 380 · 1 054 = 801 040 J; tổng 1 161 040 J; 116,1 s."
    },

    /* ===== 10. AI: dự báo băng tan (NLa, NLb) ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · AI – NLa, NLb", en: "Period 1 · AI – NLa, NLb" },
      tieu: { vi: "Hoạt động AI: Dự báo băng tan – tin thế nào, chia sẻ ra sao?", en: "AI task: Forecasts of melting ice – how far to trust them, how to share them?" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Vật lí:** băng ở hai cực và sông băng chỉ tan khi nhận đủ nhiệt lượng Q = λm. 1 tấn băng (ở 0 °C) cần 3,34·10⁵ · 1 000 = **3,34·10⁸ J** để tan hết.", en: "**Physics:** polar ice and glaciers melt only when they take in enough heat, Q = λm. One tonne of ice (at 0 °C) needs 3.34×10⁵ × 1 000 = **3.34×10⁸ J** to melt completely." } },
            { p: { vi: "**AI:** các mô hình học máy được huấn luyện bằng dữ liệu vệ tinh, nhiệt độ, mực nước đo nhiều năm để dự báo tốc độ băng tan và mực nước biển dâng. Dự báo luôn có **khoảng sai số**.", en: "**AI:** machine-learning models are trained on many years of satellite, temperature and sea-level data to forecast how fast ice melts and how much the sea rises. A forecast always has an **uncertainty range**." } }
          ],
          [
            { ds: [
              { vi: "**NLa – con người là trung tâm:** Nếu AI dự báo một vùng ven biển có nguy cơ ngập, những quyết định nào bị ảnh hưởng? (xây đê, di dời nhà, trường học, sinh kế ngư dân, bảo hiểm…). Ai có thể chịu thiệt nếu dự báo sai?", en: "**NLa – people first:** If AI forecasts that a coast may flood, which decisions change? (sea walls, moving homes and schools, fishermen's jobs, insurance…). Who could lose out if the forecast is wrong?" },
              { vi: "**NLb – đạo đức AI:** Nhóm đề xuất 3 quy tắc khi chia sẻ dữ liệu môi trường do AI tạo ra, ví dụ: ghi rõ nguồn và ngày; nói rõ đây là dự báo có sai số; không cắt ghép hình, số liệu để gây hoang mang.", en: "**NLb – AI ethics:** Each group suggests 3 rules for sharing AI-made environmental data, e.g. give the source and date; say it is a forecast with uncertainty; never edit pictures or numbers to scare people." }
            ], so: true }
          ]
        ] },
        { hoi: {
          cau: { vi: "Thông tin nào đáng tin cậy nhất về băng tan?", en: "Which information about melting ice is the most reliable?" },
          chon: [
            { vi: "Một video lan truyền “băng tan hết trong 5 năm”, không ghi nguồn.", en: "A viral video saying “all ice will melt in 5 years”, with no source." },
            { vi: "Câu trả lời của chatbot, không dẫn số liệu đo.", en: "A chatbot answer with no measured data." },
            { vi: "Báo cáo của cơ quan khoa học, có số liệu đo, phương pháp và khoảng sai số.", en: "A report from a scientific organisation, with measured data, methods and an uncertainty range." },
            { vi: "Bài đăng có nhiều lượt thích nhất.", en: "The post with the most likes." }
          ],
          dung: 2,
          giai: { vi: "Dữ liệu khoa học thực chứng có nguồn, phương pháp đo và sai số; số lượt thích không chứng minh điều gì.", en: "Scientific evidence has a source, a method and an uncertainty; likes prove nothing." }
        } }
      ],
      giang: [
        ["Melting ice needs a lot of heat. Q equals lambda m.", "Làm tan băng cần rất nhiều nhiệt. Q bằng lamđa m."],
        ["AI models learn from data and forecast the future. But every forecast has some uncertainty.", "Mô hình AI học từ dữ liệu và dự báo tương lai. Nhưng mọi dự báo đều có sai số."],
        ["Before you share a forecast, check the source.", "Trước khi chia sẻ một dự báo, hãy kiểm tra nguồn."]
      ],
      hoiGV: [
        ["Phú Quốc is an island. Why should we care about these forecasts?", "Phú Quốc là đảo. Vì sao ta cần quan tâm đến các dự báo này?", "Coastal homes, beaches and fishing may be affected (nhà ven biển, bãi biển, nghề cá có thể bị ảnh hưởng)."],
        ["Should a government move people only because one AI model says so?", "Chính quyền có nên di dời dân chỉ vì một mô hình AI dự báo?", "No; compare several models, measured data and ask experts and people (không; so sánh nhiều mô hình, số liệu đo, hỏi chuyên gia và người dân)."]
      ],
      lenh: [["Write your three rules on a sticky note and put it on the board.", "Viết ba quy tắc lên giấy nhớ và dán lên bảng."]],
      tu: [["glacier", "/ˈɡlæsiə(r)/", "sông băng"], ["uncertainty", "/ʌnˈsɜːtnti/", "độ bất định, sai số"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"], ["evidence", "/ˈevɪdəns/", "bằng chứng"]],
      meo: "Hoạt động cho mục tiêu AI và khung 3439 NLa, NLb (Phụ lục I/III). Chỉ dùng phép tính Q = λm (đã tính: 3,34·10⁸ J/tấn); không đưa số liệu dự báo cụ thể để tránh thông tin chưa kiểm chứng. Thảo luận nhóm 4 phút, chia sẻ 3 phút; phiếu quy tắc dán lên bảng hoặc nộp trên Padlet. Không có mạng vẫn dạy được."
    },

    /* ===== 11. II. Thực hành – chuẩn bị ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "II. Thực hành đo nhiệt nóng chảy riêng của nước đá – chuẩn bị", en: "II. Practical: measuring the specific latent heat of fusion of ice – preparation" },
      khoi: [
        { hinh: "vl12-bai05/bo-tri-thi-nghiem.svg", w: 800, h: 380,
          alt: "Sơ đồ: biến thế nguồn nối oát kế có đo thời gian, nối dây điện trở trong nhiệt lượng kế chứa nước đá và nước lạnh; nhiệt kế điện tử chỉ 0 độ C; que khuấy; cân điện tử chỉ 0,025 kg",
          chu: { vi: "Dụng cụ: (1) biến thế nguồn, (2) oát kế có đo thời gian, (3) nhiệt kế điện tử/cảm biến, (4) nhiệt lượng kế vỏ xốp có dây điện trở, (5) cân điện tử, dây nối, nước đá viên nhỏ, nước lạnh.", en: "Apparatus: (1) power supply, (2) wattmeter with timer, (3) electronic thermometer or sensor, (4) foam calorimeter with a heating wire, (5) electronic balance, leads, small ice cubes, cold water." } },
        { ds: [
          { vi: "**Mục đích:** xác định nhiệt nóng chảy riêng của nước đá.", en: "**Aim:** find the specific latent heat of fusion of ice." },
          { vi: "**Phương án (Hoạt động SGK tr.25):** từ Q = λm → cần đo khối lượng nước đá m và nhiệt lượng Q làm nó tan hết. Q lấy từ **dây điện trở** có dòng điện chạy qua: Q = P·τ (P đọc trên oát kế, τ là thời gian nước đá tan hết).", en: "**Plan (textbook page 25):** from Q = λm → measure the mass of ice m and the heat Q that melts it all. Q comes from the **heating wire** carrying a current: Q = P·τ (P from the wattmeter, τ is the time for all the ice to melt)." }
        ] }
      ],
      giang: [
        ["Our aim is to measure lambda for ice.", "Mục đích là đo lamđa của nước đá."],
        ["We need the mass of the ice and the heat that melts it.", "Ta cần khối lượng nước đá và nhiệt lượng làm nó tan."],
        ["The heating wire gives the heat. Heat equals power times time.", "Dây điện trở cung cấp nhiệt. Nhiệt lượng bằng công suất nhân thời gian."]
      ],
      hoiGV: [
        ["Which quantities must we measure?", "Cần đo những đại lượng nào?", "The mass of ice, the power and the melting time (khối lượng nước đá, công suất, thời gian tan)."],
        ["How do we know when all the ice has melted?", "Làm sao biết nước đá đã tan hết?", "The temperature starts to rise above 0 °C (nhiệt độ bắt đầu tăng quá 0 °C)."]
      ],
      lenh: [["Each group checks its apparatus against the list.", "Mỗi nhóm kiểm tra dụng cụ theo danh sách."]],
      tu: [["calorimeter", "/ˌkæləˈrɪmɪtə(r)/", "nhiệt lượng kế"], ["wattmeter", "/ˈwɒtmiːtə(r)/", "oát kế"], ["heating wire", "/ˈhiːtɪŋ waɪə(r)/", "dây điện trở (đốt nóng)"], ["ice cube", "/aɪs kjuːb/", "viên nước đá"]],
      meo: "Theo PowerPoint KGV, mục II “1. Mục đích – 2. Dụng cụ – 3. Thiết kế phương án (Hoạt động SGK tr.25, 4 câu hỏi)” và danh mục dụng cụ (1)–(7) của PPTVL 12. Sơ đồ vẽ lại, số trên màn hình chỉ minh hoạ."
    },

    /* ===== 12. Tiến hành ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "Tiến hành thí nghiệm", en: "Method" },
      khoi: [
        { ds: [
          { vi: "Cho các viên nước đá (khối lượng m) và một ít nước lạnh vào bình nhiệt lượng kế sao cho toàn bộ dây điện trở chìm trong hỗn hợp nước đá.", en: "Put the ice cubes (mass m) and a little cold water into the calorimeter so the whole heating wire is under the ice–water mixture." },
          { vi: "Cắm đầu đo của nhiệt kế vào bình nhiệt lượng kế.", en: "Put the thermometer probe into the calorimeter." },
          { vi: "Nối oát kế với nhiệt lượng kế và nguồn điện.", en: "Connect the wattmeter to the calorimeter and the power supply." },
          { vi: "Bật nguồn điện.", en: "Switch on the power." },
          { vi: "Khuấy liên tục. Cứ sau 2 phút, đọc thời gian và công suất trên oát kế, nhiệt độ trên nhiệt kế, ghi vào bảng.", en: "Stir all the time. Every 2 minutes, read the time and the power on the wattmeter and the temperature on the thermometer, and record them." }
        ], so: true },
        { bang: {
          dau: [{ vi: "τ (s)", en: "τ (s)" }, { vi: "0", en: "0" }, { vi: "120", en: "120" }, { vi: "240", en: "240" }, { vi: "…", en: "…" }],
          hang: [
            [{ vi: "t (°C)", en: "t (°C)" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }],
            [{ vi: "P (W)", en: "P (W)" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }, { vi: "…", en: "…" }]
          ]
        } },
        { p: { vi: "**An toàn:** dùng nguồn điện áp thấp theo hướng dẫn; chỉ bật nguồn khi dây điện trở đã ngập; lau khô tay và mặt bàn khi đá tan, không để nước dính vào ổ điện.", en: "**Safety:** use a low-voltage supply as instructed; switch on only when the wire is covered; keep your hands and the bench dry, and keep water away from sockets." } }
      ],
      giang: [
        ["Follow the five steps. Stir all the time.", "Làm theo năm bước. Khuấy liên tục."],
        ["Every two minutes, read the time, the power and the temperature.", "Cứ hai phút, đọc thời gian, công suất và nhiệt độ."],
        ["Keep water away from the sockets.", "Để nước tránh xa ổ điện."]
      ],
      hoiGV: [["Why do we add a little cold water?", "Vì sao cho thêm một ít nước lạnh?", "So the ice touches the wire and the thermometer well and the heat spreads evenly (để đá tiếp xúc tốt, nhiệt truyền đều)."]],
      lenh: [["One student reads, one student writes, one student stirs.", "Một bạn đọc số, một bạn ghi, một bạn khuấy."], ["Switch off the power when you finish.", "Tắt nguồn khi làm xong."]],
      tu: [["stir", "/stɜː(r)/", "khuấy"], ["mixture", "/ˈmɪkstʃə(r)/", "hỗn hợp"], ["probe", "/prəʊb/", "đầu đo"], ["record", "/rɪˈkɔːd/", "ghi lại"]],
      meo: "Theo PowerPoint KGV, “4. Tiến hành thí nghiệm” (bước 1–5) và PPTVL 12 (mẫu bảng τ – t – P, đọc số sau mỗi 2 phút). KGV có “Video thí nghiệm tham khảo” → bỏ. Phân vai trong nhóm để rèn trách nhiệm và trung thực khi ghi số liệu."
    },

    /* ===== 13. Kết quả ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · II. Thực hành", en: "Period 2 · II. Practical" },
      tieu: { vi: "Xử lí kết quả (Hoạt động SGK tr.26)", en: "Results (textbook page 26)" },
      khoi: [
        { hinh: "vl12-bai05/do-thi-nuoc-da.svg", w: 800, h: 400,
          alt: "Đồ thị nhiệt độ t theo thời gian τ: từ 0 đến 600 s nhiệt độ bằng 0 độ C; sau đó tăng lên 0,3 độ C ở 720 s, 0,8 độ C ở 840 s, 1,5 độ C ở 960 s; điểm M ở khoảng 610 s",
          chu: { vi: "Bảng 5.2 (ví dụ, m = 0,025 kg): τ = 0; 120; …; 600 s → t = 0 °C; 720 s → 0,3 °C; 840 s → 0,8 °C; 960 s → 1,5 °C; P ≈ 14,19 – 14,32 W.", en: "Table 5.2 (example, m = 0.025 kg): τ = 0; 120; …; 600 s → t = 0 °C; 720 s → 0.3 °C; 840 s → 0.8 °C; 960 s → 1.5 °C; P ≈ 14.19 – 14.32 W." } },
        { ds: [
          { vi: "Vẽ đồ thị t – τ; điểm M là lúc nhiệt độ bắt đầu tăng (nước đá vừa tan hết): **τM ≈ 610 s**.", en: "Plot t against τ; point M is when the temperature starts to rise (all the ice has just melted): **τM ≈ 610 s**." },
          { vi: "Công suất trung bình: P ≈ 14,24 W → Q = P·τM ≈ 14,24 · 610 ≈ 8 686 J.", en: "Mean power: P ≈ 14.24 W → Q = P·τM ≈ 14.24 × 610 ≈ 8 686 J." },
          { vi: "**λ = P·τM / m** ≈ 8 686 / 0,025 ≈ **3,48·10⁵ J/kg**; so với 3,34·10⁵ J/kg lệch khoảng **4%**.", en: "**λ = P·τM / m** ≈ 8 686 / 0.025 ≈ **3.48×10⁵ J/kg**; about **4%** above 3.34×10⁵ J/kg." },
          { vi: "Nguyên nhân sai khác: khó xác định chính xác τM; một phần điện năng làm nóng bình, dây, que khuấy; trao đổi nhiệt với không khí; nước đá lúc đầu có thể lạnh dưới 0 °C hoặc đã có nước bám.", en: "Reasons: τM is hard to read exactly; some energy heats the container, the wire and the stirrer; heat is exchanged with the air; the ice may start below 0 °C or be wet." }
        ] }
      ],
      giang: [
        ["While the ice melts, the temperature stays at zero.", "Trong khi đá tan, nhiệt độ giữ ở 0 °C."],
        ["When the temperature starts to rise, all the ice has melted. That is point M.", "Khi nhiệt độ bắt đầu tăng, đá đã tan hết. Đó là điểm M."],
        ["Lambda equals power times time divided by mass.", "Lamđa bằng công suất nhân thời gian chia khối lượng."]
      ],
      hoiGV: [
        ["Our result is 4% too big. Name one reason.", "Kết quả lớn hơn khoảng 4%. Nêu một nguyên nhân.", "Some heat warms the container and the wire (một phần nhiệt làm nóng bình và dây)."],
        ["How can we make τM more accurate?", "Làm sao xác định τM chính xác hơn?", "Read the temperature more often, e.g. every 30 s (đọc nhiệt độ dày hơn, ví dụ 30 s một lần)."]
      ],
      lenh: [["Calculate lambda with your group's data.", "Tính lamđa với số liệu của nhóm em."]],
      tu: [["mean power", "/miːn ˈpaʊə(r)/", "công suất trung bình"], ["percentage error", "/pəˈsentɪdʒ ˈerə(r)/", "sai số tỉ đối (%)"], ["heat loss", "/hiːt lɒs/", "hao phí nhiệt"]],
      meo: "Theo PowerPoint KGV, “5. Kết quả thí nghiệm – Hoạt động (SGK tr.26)”, gợi ý τM = 610 s, Bảng 5.2 (m = 0,025 kg), sai khác khoảng 4%; số liệu bảng lấy từ PPTVL 12 (9 lần đọc). Đã tính lại: P trung bình 14,243 W; λ ≈ 347 500 J/kg; (3,475 − 3,34)/3,34 ≈ 4,0%. Lời giải SGK trên vietjack.com (trang 26) cũng lấy P trung bình 14,24 W từ 9 số đo nhưng dùng τM = 600 s (lần đọc cuối còn 0 °C) → λ = 14,24 · 600/0,025 ≈ 3,42·10⁵ J/kg (lệch ≈ 2,3%); trang đó ghi m = 0,25 và kết quả 34 176 là nhầm số. Có thể cho học sinh so sánh hai cách đọc τM. SGK hướng dẫn vẽ hai đường thẳng; với bảng này, đoạn sau M hơi cong (nếu kẻ thẳng qua 3 điểm cuối thì cắt trục ở khoảng 667 s) → giáo viên có thể cho học sinh thảo luận vì sao nên đọc nhiệt độ dày hơn quanh lúc đá tan hết."
    },

    /* ===== 14. Góc thí nghiệm: mô phỏng và video thật ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment corner" },
      tieu: { vi: "Nóng chảy nhìn từ phân tử (mô phỏng) và thí nghiệm thật đo λ của nước đá", en: "Melting at the particle level (simulation) and a real practical to measure λ of ice" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Các thể của chất (PhET) – rắn ⇄ lỏng", en: "States of Matter (PhET) – solid ⇄ liquid" },
              url: "https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí", kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “States of Matter”",
              ds: [
                { vi: "Chọn màn hình States, chất Water, bấm Solid: các phân tử dao động quanh vị trí cố định.", en: "Choose the States screen, the substance Water, and press Solid: the molecules vibrate about fixed positions." },
                { vi: "Dự đoán: khi đun nóng, phân tử chuyển động thế nào lúc chất rắn chuyển sang lỏng?", en: "Predict: when we heat it, how do the molecules move as the solid becomes a liquid?" },
                { vi: "Kéo cần Heat, quan sát: cấu trúc bị phá vỡ, các phân tử trượt qua nhau.", en: "Push the Heat slider and watch: the structure breaks up and the molecules slide past each other." },
                { vi: "Kết luận: nhiệt lượng nhận vào khi nóng chảy dùng để phá vỡ liên kết của mạng tinh thể (Q = λm).", en: "Conclude: the heat taken in during melting breaks the bonds of the crystal structure (Q = λm)." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Thí nghiệm thật: đo nhiệt nóng chảy riêng của nước đá bằng dây đun", en: "A real practical: measuring the specific latent heat of fusion of ice with a heater" },
              yt: "yuIIiLO3G-Q",
              nguon: "YouTube – kênh mrstewartphysics, miễn phí", kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “N5 Physics. Specific Latent Heat of Fusion of ice”, tác giả mrstewartphysics",
              ds: [
                { vi: "Trước khi xem: để tính λ = Q/m cần đo những đại lượng nào?", en: "Before watching: which quantities do we need to find λ = Q/m?" },
                { vi: "Khi xem: ghi lại năng lượng điện cung cấp và khối lượng nước đá đã tan.", en: "While watching: write down the electrical energy supplied and the mass of ice that melted." },
                { vi: "Sau khi xem: tính λ, so sánh với 3,34·10⁵ J/kg; so sánh cách làm trong video với cách làm của SGK (slide 12–13).", en: "After watching: find λ and compare it with 3.34×10⁵ J/kg; compare the method with the textbook method (slides 12–13)." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's look at melting through the eyes of the molecules.", "Hãy nhìn sự nóng chảy qua chuyển động của các phân tử."],
        ["In a solid, the molecules only vibrate. When we heat it, they break free and slide past each other.", "Trong chất rắn, phân tử chỉ dao động. Khi đun nóng, chúng thoát khỏi liên kết và trượt qua nhau."],
        ["Now watch a real experiment. Note the energy supplied and the mass of ice that melts.", "Bây giờ xem một thí nghiệm thật. Ghi năng lượng cung cấp và khối lượng nước đá tan."],
        ["Lambda equals the energy divided by the mass of melted ice.", "Lamđa bằng năng lượng chia cho khối lượng nước đá đã tan."]
      ],
      hoiGV: [
        ["Where does the heat go while the solid is melting?", "Khi chất rắn đang nóng chảy, nhiệt lượng đi đâu?", "It breaks the bonds between the molecules; the temperature does not rise (phá vỡ liên kết, nhiệt độ không tăng)."],
        ["Why do we need to measure the mass of the melted ice, not the whole ice block?", "Vì sao cần đo khối lượng nước đá đã tan chứ không phải cả khối đá?", "Q = λm: only the melted mass took in the heat from the heater (chỉ phần đá tan mới nhận nhiệt lượng đó)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Copy the readings from the video into your table.", "Chép số liệu đọc được trong video vào bảng."]
      ],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["molecule", "/ˈmɒlɪkjuːl/", "phân tử"], ["vibrate", "/vaɪˈbreɪt/", "dao động"], ["bond", "/bɒnd/", "liên kết"]],
      meo: "Slide thêm (rà soát 13/12/2026), phục vụ Phụ lục I (đo được nhiệt nóng chảy riêng bằng dụng cụ thực hành) và nối với Bài 1 (cấu trúc của chất). Cần mạng: mô phỏng PhET nhúng trên slide hoặc mở tab mới; video mở trên slide. Không có mạng: bỏ qua, dùng sơ đồ slide 11 và đồ thị slide 13. Video (chương trình National 5, Scotland) có thể dùng phễu đựng đá, đo khối lượng nước đá tan chảy xuống cốc thay cho đồ thị t – τ của SGK – cùng nguyên tắc Q = λm; thầy nên xem trước để chọn đoạn (bd/kt) và nói rõ điểm khác với SGK.",
      them: true
    },

    /* ===== 15. Năng lực số ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Năng lực số", en: "Period 2 · Digital skills" },
      tieu: { vi: "Hoạt động số: quản lí số liệu và cùng làm báo cáo thực hành", en: "Digital task: manage the data and make the practical report together" },
      khoi: [
        { ds: [
          { vi: "**1.3.NC1a – Quản lí dữ liệu:** nhập bảng τ – t – P vào bảng tính, đặt tên tệp rõ ràng (ví dụ Nhom2_Bai5_ThucHanh), lưu vào thư mục chung của lớp; tính P trung bình bằng `=AVERAGE(C2:C10)`, rồi tính λ = P·τM/m và sai số tỉ đối.", en: "**1.3.NC1a – Manage data:** type the τ – t – P table into a spreadsheet, give the file a clear name (e.g. Group2_Lesson5_Practical) and save it in the class folder; find the mean power with `=AVERAGE(C2:C10)`, then λ = P·τM/m and the percentage error." },
          { vi: "**2.4.NC1a – Hợp tác:** mỗi nhóm đề xuất và chọn một công cụ (nhóm trò chuyện, bảng tính trực tuyến, Padlet…) để cùng sửa số liệu và góp ý; nêu lí do chọn.", en: "**2.4.NC1a – Collaborate:** each group suggests and chooses a tool (group chat, online spreadsheet, Padlet…) to edit the data and comment together; explain why you chose it." },
          { vi: "**3.1.NC1a – Nội dung số:** làm 4 slide báo cáo: phương án – bảng số liệu – đồ thị (có điểm M) – kết quả λ, sai số và nguyên nhân.", en: "**3.1.NC1a – Digital content:** make a 4-slide report: plan – data table – graph (with point M) – λ, the error and its reasons." }
        ], so: true },
        { p: { vi: "Không có mạng: làm báo cáo trên giấy A3 với đúng 4 phần; chụp ảnh nộp sau.", en: "No internet? Make the report on A3 paper with the same 4 parts, and send a photo later." } }
      ],
      giang: [
        ["Put your data in a spreadsheet and give the file a clear name.", "Nhập số liệu vào bảng tính và đặt tên tệp rõ ràng."],
        ["Choose one tool to work together. Everyone has a job.", "Chọn một công cụ để làm chung. Mỗi người một việc."]
      ],
      hoiGV: [["Why should a file name have the group, the lesson and the task?", "Vì sao tên tệp nên có tên nhóm, bài và nhiệm vụ?", "So we can find it again quickly (để tìm lại nhanh)."]],
      lenh: [["Share the file with your teacher.", "Chia sẻ tệp cho thầy/cô."]],
      tu: [["spreadsheet", "/ˈspredʃiːt/", "bảng tính"], ["file name", "/faɪl neɪm/", "tên tệp"], ["collaborate", "/kəˈlæbəreɪt/", "hợp tác"]],
      meo: "Hoạt động cho năng lực số 1.3.NC1a, 2.4.NC1a, 3.1.NC1a (Phụ lục I/III). Trên lớp chỉ nhập số liệu, giao việc; phần hoàn thiện báo cáo làm ở nhà (slide 23). Trong bảng tính tiếng Việt, dấu phân cách có thể là “;”."
    },

    /* ===== 16. Luyện tập: trắc nghiệm ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Nhiệt nóng chảy riêng của sắt là 2,77·10⁵ J/kg. Phát biểu nào đúng?", en: "1. λ of iron is 2.77×10⁵ J/kg. Which statement is correct?" },
          chon: [
            { vi: "Khối sắt toả ra 2,77·10⁵ J khi nóng chảy hoàn toàn.", en: "A block of iron gives out 2.77×10⁵ J when it melts completely." },
            { vi: "Khối sắt cần thu 2,77·10⁵ J để hoá lỏng.", en: "A block of iron needs 2.77×10⁵ J to become liquid." },
            { vi: "1 kg sắt cần thu 2,77·10⁵ J để hoá lỏng hoàn toàn ở nhiệt độ nóng chảy.", en: "1 kg of iron needs 2.77×10⁵ J to melt completely at its melting point." },
            { vi: "1 kg sắt toả ra 2,77·10⁵ J khi hoá lỏng hoàn toàn.", en: "1 kg of iron gives out 2.77×10⁵ J when it melts completely." }
          ],
          dung: 2,
          giai: { vi: "λ tính cho 1 kg, là nhiệt lượng THU vào ở nhiệt độ nóng chảy.", en: "λ is for 1 kg, and it is heat TAKEN IN at the melting point." }
        } },
        { hoi: {
          cau: { vi: "2. Vật rắn kết tinh đang nóng chảy, nếu vẫn cung cấp nhiệt lượng thì nhiệt độ của vật", en: "2. A crystalline solid is melting. If we keep supplying heat, its temperature" },
          chon: [
            { vi: "vẫn tăng đều.", en: "keeps rising steadily." },
            { vi: "giảm đều.", en: "falls steadily." },
            { vi: "không thay đổi.", en: "does not change." },
            { vi: "lúc đầu tăng sau giảm.", en: "rises and then falls." }
          ],
          dung: 2,
          giai: { vi: "Trong khi nóng chảy, nhiệt độ của chất rắn kết tinh không đổi (đoạn BC).", en: "While it melts, the temperature of a crystalline solid stays the same (section BC)." }
        } },
        { hoi: {
          cau: { vi: "3. Phát biểu nào **không** đúng về nhiệt nóng chảy riêng?", en: "3. Which statement about specific latent heat of fusion is **not** correct?" },
          chon: [
            { vi: "Các chất có khối lượng bằng nhau thì có nhiệt nóng chảy như nhau.", en: "Substances with equal masses need the same heat to melt." },
            { vi: "Là nhiệt lượng cần để 1 kg chất nóng chảy hoàn toàn ở nhiệt độ nóng chảy.", en: "It is the heat needed to melt 1 kg completely at the melting point." },
            { vi: "Nhiệt lượng làm vật nóng chảy hoàn toàn ở nhiệt độ nóng chảy là Q = λm.", en: "The heat to melt an object completely at its melting point is Q = λm." },
            { vi: "Đo bằng đơn vị J/kg.", en: "It is measured in J/kg." }
          ],
          dung: 0,
          giai: { vi: "Sai vì λ phụ thuộc chất làm vật: cùng 1 kg, nước đá cần 3,34·10⁵ J, chì chỉ cần 0,25·10⁵ J.", en: "Wrong because λ depends on the substance: for 1 kg, ice needs 3.34×10⁵ J but lead needs only 0.25×10⁵ J." }
        } },
        { hoi: {
          cau: { vi: "4. Để đo nhiệt nóng chảy riêng bằng thực nghiệm như trên, ta **không cần** dụng cụ nào?", en: "4. In the practical above, which instrument do we **not** need?" },
          chon: [
            { vi: "Cân điện tử.", en: "Electronic balance." },
            { vi: "Oát kế.", en: "Wattmeter." },
            { vi: "Nhiệt kế.", en: "Thermometer." },
            { vi: "Vôn kế.", en: "Voltmeter." }
          ],
          dung: 3,
          giai: { vi: "Oát kế đã cho công suất, không cần đo riêng hiệu điện thế.", en: "The wattmeter already gives the power, so we do not need the voltage." }
        } }
      ],
      giang: [["Read each question carefully and choose one answer.", "Đọc kĩ từng câu và chọn một đáp án."]],
      hoiGV: [["In question 1, why are answers A and D wrong?", "Ở câu 1, vì sao A và D sai?", "Melting takes in heat, it does not give out heat (nóng chảy thu nhiệt, không toả nhiệt)."]],
      lenh: [["Show your answer cards on three: one, two, three!", "Giơ thẻ đáp án khi thầy/cô đếm đến ba: một, hai, ba!"]],
      tu: [["crystalline solid", "/ˈkrɪstəlaɪn ˈsɒlɪd/", "chất rắn kết tinh"], ["voltmeter", "/ˈvəʊltmiːtə(r)/", "vôn kế"]],
      meo: "Theo PowerPoint KGV, luyện tập Câu 3, 4, 7 và PPTVL 12, trắc nghiệm Câu 2 (vôn kế). Câu 2, 7 của KGV (định nghĩa) đã dùng trong phiếu học tập."
    },

    /* ===== 17. Luyện tập: trả lời ngắn ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: câu hỏi trả lời ngắn", en: "Exercises: short-answer questions" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Câu 1.** Cần cung cấp bao nhiêu nhiệt lượng (kJ) để biến 1 kg nước đá ở −10 °C thành nước ở 0 °C? (c_nước đá = 2 100 J/kg.K; λ = 3,34·10⁵ J/kg)", en: "**Question 1.** How much heat (kJ) turns 1 kg of ice at −10 °C into water at 0 °C? (c of ice = 2 100 J/kg·K; λ = 3.34×10⁵ J/kg)" } },
            { ds: [
              { vi: "Nước đá nóng lên đến 0 °C: Q₁ = 1 · 2 100 · 10 = 21 000 J.", en: "Ice warms to 0 °C: Q₁ = 1 × 2 100 × 10 = 21 000 J." },
              { vi: "Nóng chảy: Q₂ = 3,34·10⁵ · 1 = 334 000 J.", en: "Melting: Q₂ = 3.34×10⁵ × 1 = 334 000 J." },
              { vi: "Q = 355 000 J = **355 kJ**.", en: "Q = 355 000 J = **355 kJ**." }
            ] }
          ],
          [
            { p: { vi: "**Câu 2.** Thả cục nước đá 30 g ở 0 °C vào cốc chứa 200 g nước ở 20 °C. Bỏ qua nhiệt dung của cốc. c_nước = 4,2 J/g.K; λ = 334 J/g. Nhiệt độ cuối của nước trong cốc là bao nhiêu °C?", en: "**Question 2.** A 30 g ice cube at 0 °C is put into a cup with 200 g of water at 20 °C. Ignore the cup. c of water = 4.2 J/g·K; λ = 334 J/g. What is the final temperature (°C)?" } },
            { ds: [
              { vi: "Nước đá tan hết cần 30 · 334 = 10 020 J; nước nguội về 0 °C toả tối đa 200 · 4,2 · 20 = 16 800 J > 10 020 J → đá tan hết, t > 0 °C.", en: "Melting all the ice needs 30 × 334 = 10 020 J; the water cooling to 0 °C can give 200 × 4.2 × 20 = 16 800 J > 10 020 J → all the ice melts, t > 0 °C." },
              { vi: "Cân bằng nhiệt: 200 · 4,2 · (20 − t) = 10 020 + 30 · 4,2 · t → 16 800 − 840t = 10 020 + 126t → t = 6 780/966 ≈ **7,0 °C**.", en: "Heat balance: 200 × 4.2 × (20 − t) = 10 020 + 30 × 4.2 × t → 16 800 − 840t = 10 020 + 126t → t = 6 780/966 ≈ **7.0 °C**." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["In question 1, the ice first warms up, then it melts.", "Ở câu 1, nước đá nóng lên trước rồi mới nóng chảy."],
        ["In question 2, heat given out equals heat taken in.", "Ở câu 2, nhiệt toả ra bằng nhiệt thu vào."],
        ["First check: is there enough heat to melt all the ice?", "Trước hết kiểm tra: có đủ nhiệt để đá tan hết không?"]
      ],
      hoiGV: [["In question 2, what would happen with 100 g of ice?", "Ở câu 2, nếu có 100 g nước đá thì sao?", "Melting needs 33 400 J > 16 800 J, so not all the ice melts; t = 0 °C (đá không tan hết, t = 0 °C)."]],
      lenh: [["Work in pairs. Write the final answer with its unit.", "Làm theo cặp. Ghi đáp số có đơn vị."]],
      tu: [["heat balance", "/hiːt ˈbæləns/", "cân bằng nhiệt"], ["final temperature", "/ˈfaɪnl ˈtemprətʃə(r)/", "nhiệt độ cuối"]],
      meo: "Câu 1 theo câu hỏi tự kiểm tra của trang bài học (dạng bài SGK); Câu 2 theo PowerPoint PPTVL 12, trả lời ngắn Câu 3. Đã tính lại: 355 kJ; 6 780/966 = 7,02 °C. Câu hỏi thêm (100 g đá) giúp học sinh khá giỏi thấy phải kiểm tra trước khi lập phương trình. Câu trả lời ngắn 1, 2 của PPTVL mất số liệu khi đọc → không dùng."
    },

    /* ===== 18. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Công thức tính nhiệt lượng làm vật nóng chảy hoàn toàn ở nhiệt độ nóng chảy là", en: "The formula for the heat that melts an object completely at its melting point is" },
              chon: ["Q = UIt", "Q = λm", "Q = mcΔt", "Q = Lm"], dung: 1,
              dap: { vi: "Q = λm.", en: "Q = λm." } },
            { cau: { vi: "Đơn vị của nhiệt nóng chảy riêng là", en: "The unit of specific latent heat of fusion is" },
              chon: ["J/kg.K", "J", "J/kg", "J/K"], dung: 2,
              dap: { vi: "J/kg (jun trên kilôgam).", en: "J/kg (joules per kilogram)." } },
            { cau: { vi: "λ của chì là 0,25·10⁵ J/kg. Nhiệt lượng làm nóng chảy hoàn toàn 5 kg chì (ở nhiệt độ nóng chảy) là", en: "λ of lead is 0.25×10⁵ J/kg. The heat to melt 5 kg of lead completely (at its melting point) is" },
              chon: ["1,25·10⁶ J / 1.25×10⁶ J", "125 000 kJ", "12 500 J", "125 kJ"], dung: 3,
              dap: { vi: "Q = 0,25·10⁵ · 5 = 125 000 J = 125 kJ.", en: "Q = 0.25×10⁵ × 5 = 125 000 J = 125 kJ." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Cho λ của nước đá là 3,3·10⁵ J/kg. Nhiệt lượng làm nóng chảy hoàn toàn 1,5 kg nước đá ở 0 °C là", en: "λ of ice is 3.3×10⁵ J/kg. The heat to melt 1.5 kg of ice at 0 °C is" },
              chon: ["3,3·10⁵ J / 3.3×10⁵ J", "4,95·10⁵ J / 4.95×10⁵ J", "1,65·10⁵ J / 1.65×10⁵ J", "9,9·10⁵ J / 9.9×10⁵ J"], dung: 1,
              dap: { vi: "Q = 3,3·10⁵ · 1,5 = 4,95·10⁵ J.", en: "Q = 3.3×10⁵ × 1.5 = 4.95×10⁵ J." } },
            { cau: { vi: "Ở áp suất tiêu chuẩn, chất rắn kết tinh nào có nhiệt độ nóng chảy 273 K?", en: "At standard pressure, which crystalline solid melts at 273 K?" },
              chon: ["Thiếc / tin", "Chì / lead", "Nước đá / ice", "Nhôm / aluminium"], dung: 2,
              dap: { vi: "Nước đá: 273 K = 0 °C.", en: "Ice: 273 K = 0 °C." } },
            { cau: { vi: "Nhiệt độ nóng chảy của chất rắn kết tinh phụ thuộc vào", en: "The melting point of a crystalline solid depends on" },
              chon: ["bản chất chất rắn và áp suất ngoài / the substance and the outside pressure", "chỉ khối lượng / only the mass", "chỉ thể tích / only the volume", "thời gian đun / the heating time"], dung: 0,
              dap: { vi: "Bản chất của chất rắn và áp suất bên ngoài.", en: "The substance and the outside pressure." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Nhiệt nóng chảy riêng của nước đá là 3,34 nhân 10 mũ 5 jun trên kilôgam.”", en: "Read aloud in English: the specific latent heat of fusion of ice." },
              dap: { vi: "“The specific latent heat of fusion of ice is three point three four times ten to the five joules per kilogram.”", en: "“The specific latent heat of fusion of ice is three point three four times ten to the five joules per kilogram.”" } }
          ]
        } }
      ],
      giang: [["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", "We choose box number three, please (đội em chọn hộp số 3 – trả lời cả câu bằng tiếng Anh)."]],
      lenh: [["You have ten seconds to discuss.", "Các em có mười giây để bàn."]],
      tu: [["aluminium", "/ˌæljəˈmɪniəm/", "nhôm"], ["pressure", "/ˈpreʃə(r)/", "áp suất"]],
      meo: "Theo PowerPoint KGV (luyện tập Câu 1, 5, 6) và PPTVL 12 (Câu 3, 6, 9). PPTVL Câu 9 ghi “283 K” là sai → sửa thành 273 K. Đã tính lại: 125 kJ; 4,95·10⁵ J."
    },

    /* ===== 19. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: nhiệt nóng chảy riêng quanh em", en: "Application: specific latent heat of fusion around you" },
      khoi: [
        { bang: {
          dau: [{ vi: "Ví dụ", en: "Example" }, { vi: "Giải thích", en: "Explanation" }],
          hang: [
            [{ vi: "Đúc kim loại, đúc chì lưới", en: "Casting metals, making lead net weights" }, { vi: "Biết t_nc và λ để tính năng lượng, thời gian nung, lúc đổ vào khuôn và lúc lấy sản phẩm ra.", en: "Knowing the melting point and λ tells us the energy, the heating time, when to pour and when to take the product out." }],
            [{ vi: "Hàn mạch điện bằng thiếc", en: "Soldering circuits with tin" }, { vi: "Thiếc hàn nóng chảy ở nhiệt độ thấp, cần ít nhiệt; nguội đi thì đông đặc, nối chắc các chân linh kiện.", en: "Solder melts at a low temperature and needs little heat; when it cools it becomes solid and joins the parts firmly." }],
            [{ vi: "Tách kim loại khỏi quặng, chế tạo hợp kim", en: "Separating metals from ore, making alloys" }, { vi: "Các kim loại có nhiệt độ nóng chảy khác nhau; chọn nhiệt độ và năng lượng phù hợp.", en: "Metals have different melting points; we choose the right temperature and energy." }],
            [{ vi: "Thùng đá giữ lạnh cá, nước uống", en: "Ice boxes keep fish and drinks cold" }, { vi: "Nước đá thu rất nhiều nhiệt khi tan (λ lớn) mà nhiệt độ vẫn 0 °C.", en: "Ice takes in a lot of heat as it melts (large λ) while staying at 0 °C." }]
          ]
        } },
        { p: { vi: "**Nhiệm vụ:** Tìm thêm một ví dụ trong thực tế liên quan đến nhiệt nóng chảy riêng và giải thích (trình bày 1 phút).", en: "**Task:** Find one more real example about specific latent heat of fusion and explain it (1-minute talk)." } }
      ],
      giang: [
        ["Fishermen keep their fish in ice. Melting ice takes in a lot of heat.", "Ngư dân ướp cá bằng đá. Đá tan thu rất nhiều nhiệt."],
        ["Solder melts easily, so we use it to join electronic parts.", "Thiếc hàn dễ nóng chảy nên dùng để nối linh kiện điện tử."]
      ],
      hoiGV: [["Why is ice better than cold water for keeping fish cold?", "Vì sao ướp cá bằng đá tốt hơn bằng nước lạnh?", "Ice also takes in latent heat when it melts and stays at 0 °C (đá còn thu nhiệt nóng chảy và giữ ở 0 °C)."]],
      lenh: [["Present your example in one minute.", "Trình bày ví dụ trong một phút."]],
      tu: [["solder", "/ˈsəʊldə(r)/", "thiếc hàn; hàn"], ["ore", "/ɔː(r)/", "quặng"], ["alloy", "/ˈælɔɪ/", "hợp kim"]],
      meo: "Theo PowerPoint KGV, “Vận dụng” (gợi ý: công nghệ tách kim loại bằng nóng chảy, dùng thiếc để hàn) và “Trắc nghiệm đúng/sai” về ứng dụng (lò nung, đúc, hợp kim, tách kim loại). Ví dụ ướp cá bằng đá gần gũi với học sinh Phú Quốc."
    },

    /* ===== 20. Củng cố: ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["specific latent heat of fusion", "nhiệt nóng chảy riêng"],
            ["melting point", "nhiệt độ nóng chảy"],
            ["crystalline solid", "chất rắn kết tinh"],
            ["casting", "phương pháp đúc"],
            ["mould", "khuôn đúc"],
            ["furnace", "lò nung"],
            ["alloy", "hợp kim"],
            ["solder", "thiếc hàn"],
            ["calorimeter", "nhiệt lượng kế"],
            ["glacier", "sông băng"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the cards.", "Cùng ôn từ mới. Ghép các thẻ."]],
      hoiGV: [["What is the melting point of ice in kelvin?", "Nhiệt độ nóng chảy của nước đá tính theo kelvin là bao nhiêu?", "273 K."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 21. Củng cố: đúng/sai ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Nhiệt nóng chảy riêng giúp xác định năng lượng cần cung cấp cho lò nung và thời gian nung.", en: "Specific latent heat of fusion helps us find the energy for a furnace and the heating time.", dung: true,
              giai: { vi: "Đúng: Q = λm (cộng thêm phần làm nóng mcΔT).", en: "True: Q = λm (plus mcΔT for warming)." } },
            { vi: "Trong khi nước đá tan, nhiệt độ của hỗn hợp nước – đá tăng dần.", en: "While ice melts, the temperature of the ice–water mixture rises.", dung: false,
              giai: { vi: "Sai: nhiệt độ giữ ở 0 °C đến khi đá tan hết.", en: "False: it stays at 0 °C until all the ice has melted." } },
            { vi: "Đơn vị của nhiệt nóng chảy riêng là J/kg.K.", en: "The unit of specific latent heat of fusion is J/kg·K.", dung: false,
              giai: { vi: "Sai: đơn vị là J/kg (J/kg.K là của nhiệt dung riêng).", en: "False: it is J/kg (J/kg·K is for specific heat capacity)." } },
            { vi: "Để làm tan 2 kg nước đá ở 0 °C cần 6,68·10⁵ J.", en: "To melt 2 kg of ice at 0 °C we need 6.68×10⁵ J.", dung: true,
              giai: { vi: "Đúng: 3,34·10⁵ · 2 = 6,68·10⁵ J.", en: "True: 3.34×10⁵ × 2 = 6.68×10⁵ J." } },
            { vi: "Trong thí nghiệm, λ = P·τM/m, với τM là thời điểm nước đá vừa tan hết.", en: "In the practical, λ = P·τM/m, where τM is when all the ice has just melted.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Chỉ cần tin một dự báo AI về băng tan, không cần xem nguồn và sai số.", en: "We can trust one AI forecast of melting ice without checking its source and uncertainty.", dung: false,
              giai: { vi: "Sai: luôn kiểm tra nguồn, số liệu đo và khoảng sai số.", en: "False: always check the source, the measured data and the uncertainty." } }
          ]
        } }
      ],
      giang: [["Listen and decide: true or false?", "Nghe và quyết định: đúng hay sai?"]],
      hoiGV: [["Correct the false statements.", "Sửa lại các câu sai.", "See the explanations (xem phần giải thích)."]],
      lenh: [["You have fifteen seconds for each statement.", "Mỗi câu có mười lăm giây."]],
      tu: [["statement", "/ˈsteɪtmənt/", "phát biểu"]],
      meo: "Trò chơi củng cố; câu 1 theo “Trắc nghiệm đúng/sai” của PowerPoint KGV (ứng dụng), các câu còn lại tổng hợp từ bài và hoạt động AI. Đã tính: 3,34·10⁵ · 2 = 6,68·10⁵ J."
    },

    /* ===== 22. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Nhiệt nóng chảy riêng λ của một chất là nhiệt lượng cần để làm 1 kg chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy mà không làm thay đổi nhiệt độ. Đơn vị J/kg.", en: "The specific latent heat of fusion λ of a substance is the heat needed to melt 1 kg of it completely at its melting point without changing its temperature. Unit J/kg." },
          { vi: "Nhiệt lượng làm vật nóng chảy hoàn toàn ở nhiệt độ nóng chảy: Q = λm.", en: "The heat to melt an object completely at its melting point: Q = λm." },
          { vi: "Đo λ của nước đá: đun bằng dây điện trở, vẽ đồ thị t – τ, tìm τM lúc đá vừa tan hết: λ = P·τM/m.", en: "Measuring λ of ice: heat it with a wire, plot t – τ, find τM when all the ice has just melted: λ = P·τM/m." },
          { vi: "Kiểm tra nguồn và sai số trước khi tin, chia sẻ dữ liệu môi trường do AI tạo ra.", en: "Check the source and the uncertainty before you trust or share AI-made environmental data." }
        ] },
        { p: { vi: "Quay lại khởi động: chì, đồng hay được đúc vì chúng dễ nóng chảy, cần không quá nhiều nhiệt.", en: "Back to the warm-up: lead and copper are often cast because they melt easily and need not too much heat." } }
      ],
      giang: [["Let's sum up. Remember: Q equals lambda m.", "Cùng tổng kết. Nhớ: Q bằng lamđa m."]],
      hoiGV: [["What is the difference between c and λ?", "c và λ khác nhau thế nào?", "c: heat to warm 1 kg by 1 K (J/kg·K); λ: heat to melt 1 kg (J/kg)."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Theo PowerPoint KGV, slide “Em đã học”. Gọi lại câu hỏi khởi động."
    },

    /* ===== 23. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Ôn tập kiến thức; hoàn thành bài tập phần Vận dụng, sách bài tập và đề luyện tập Bài 5 trên trang.", en: "Review the lesson; finish the Application task, the workbook and the Lesson 5 practice test on the website." },
          { vi: "**Báo cáo thực hành số (1.3, 2.4, 3.1.NC1a):** hoàn thiện 4 slide báo cáo nhóm trên tệp chung: phương án, bảng số liệu, đồ thị có điểm M, λ, sai số tỉ đối và nguyên nhân.", en: "**Digital practical report (1.3, 2.4, 3.1.NC1a):** finish the 4-slide group report in the shared file: plan, data table, graph with point M, λ, percentage error and its reasons." },
          { vi: "**AI (NLa, NLb):** viết bộ 3 quy tắc chia sẻ dữ liệu môi trường do AI tạo ra; tìm một tin về băng tan và chỉ ra nó là dữ liệu khoa học hay thông tin cần kiểm chứng (nêu lí do).", en: "**AI (NLa, NLb):** write your 3 rules for sharing AI-made environmental data; find one news item about melting ice and say whether it is scientific evidence or needs checking (give reasons)." },
          { vi: "Chuẩn bị Bài 6. Nhiệt hoá hơi riêng.", en: "Prepare Lesson 6. Specific latent heat of vaporization." }
        ], so: true }
      ],
      giang: [["For homework, finish your group report and your AI rules.", "Bài về nhà: hoàn thiện báo cáo nhóm và bộ quy tắc AI."], ["Next time: specific latent heat of vaporization.", "Buổi sau: nhiệt hoá hơi riêng."]],
      hoiGV: [["What are the four parts of your report?", "Báo cáo gồm bốn phần nào?", "Plan, data, graph, result and error (phương án, số liệu, đồ thị, kết quả và sai số)."]],
      lenh: [["Submit your report before the next lesson.", "Nộp báo cáo trước buổi học sau."]],
      tu: [["submit", "/səbˈmɪt/", "nộp"], ["specific latent heat of vaporization", "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˌveɪpəraɪˈzeɪʃn/", "nhiệt hoá hơi riêng"]],
      meo: "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (bài tập Vận dụng, SBT, chuẩn bị Bài 6: Nhiệt hoá hơi riêng). Sản phẩm đáp ứng năng lực số 1.3, 2.4, 3.1.NC1a và NLa, NLb (Phụ lục I/III)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 6. Nhiệt hoá hơi riêng.", en: "See you in Lesson 6. Specific latent heat of vaporization." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
