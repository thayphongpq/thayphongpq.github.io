/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương I. Vật lí nhiệt – Bài 7. Bài tập về vật lí nhiệt
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 7–8; yêu cầu cần đạt,
     năng lực số 1.3.NC1b, 5.2.NC1b, 3.1.NC1b; mục tiêu tích hợp AI (AI là trợ lí giải bài toán nhiệt đa tham số, tư duy phản biện);
     khung 3439 NLc (cải tiến câu lệnh – prompt), NLa (AI trong tối ưu hiệu suất nhiệt, tiết kiệm năng lượng).
   - PowerPoint bộ KGV: "kenhgiaovien_b7_bai_tap_ve_vat_li_nhiet.pptx" (khởi động: vẽ sơ đồ kiến thức chương I; chia 6 nhóm, phiếu học tập
     5 bài với trò gieo xúc xắc; các lưu ý khi giải; luyện tập 10 câu trắc nghiệm + 2 câu đúng/sai; vận dụng Bài 3, 4, 5 SGK tr.32; hướng dẫn về nhà).
     Slide đầu tệp ghi nhầm “bài 6”.
   - PowerPoint bộ PPTVL 12: không tìm thấy tệp nào cho Bài 7 (bài tập vật lí nhiệt) trong thư mục "PPTVL 12" (đã tìm theo tên và nội dung).
   - Trang bài học bai/vl12-b07-bai-tap-vat-li-nhiet.json (tên tiếng Anh, các lưu ý, quy ước dấu).
   ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV luyện tập Câu 7 (làm lạnh từ 50 °C xuống 0 °C) đánh dấu đáp án “136,5 K” là SAI → đáp án đúng là 50 K (độ giảm theo kelvin bằng độ giảm theo °C).
   - SGK Bài 4, 5 tr.32: KGV mất công thức → đã viết lại lời giải đầy đủ, tính lại: 100,8 s; còn khoảng 247 g nước; 1 224 240 J; khoảng 777 W.
   - Phiếu học tập Bài 5 (nước và rượu): Q1/Q2 = (1 000 · 4 200)/(800 · 2 500) = 2,10 → đáp án D.
   - Các tình huống AI (câu trả lời sai giả định của chatbot) là ví dụ minh hoạ để học sinh tập phản biện, không phải kết quả của một công cụ cụ thể.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (4,2), tiếng Anh dùng dấu chấm (4.2).
   Rà soát 13/12/2026: đối chiếu đề và đáp số Bài 3, 4, 5 SGK tr.32 với lời giải trên vietjack.com (100,8 s; còn 247 g; 777,3 J/s – khớp);
   sửa sơ đồ chương (nhãn “Latent heat of …” → “Specific latent heat of …”, khớp “nhiệt … riêng”); thêm hình xi-lanh – lực ma sát (slide 7)
   và đồ thị nhiệt độ – thời gian khi đun nước (slide 15); ghi rõ “bỏ qua áp suất khí quyển” ở Bài 2 và câu đúng/sai slide 13; τ → t;
   thêm đáp án mẫu cho câu hỏi hộp quà; thêm slide 17 góc thí nghiệm (PhET Energy Forms and Changes; video ISLE Physics “Teabags in hot
   and cold water”), đánh số lại slide 17–22 → 18–23; thêm khbd (8 hoạt động). Thầy xem lại: cách hiểu đề Bài 5 (777 J/s hay 583 J/s, xem
   ghi chú slide 16); mô phỏng và video cần mạng (slide 17 là phần thêm). */
window.BAI_GIANG = {
  ma: "vl12-bai07",
  tomTat: "../#/bai/bai-7-bai-tap-ve-vat-li-nhiet",
  tieuDe: { vi: "Bài 7. Bài tập về vật lí nhiệt", en: "Lesson 7. Problems on thermal physics" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl12-bai07.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 7–8 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video." },
        { vi: "Phiếu học tập 5 bài (in cho 6 nhóm); 6 con xúc xắc; bảng điểm nhóm.", en: "The 5-problem worksheet (printed for 6 groups); 6 dice; a group score sheet." },
        { vi: "Hai cốc thuỷ tinh trong, nước nóng và nước nguội, hai túi trà lọc giống nhau (Bài 3 SGK tr.32).", en: "Two clear glasses, hot and cold water, two identical tea bags (Problem 3, page 32)." },
        { vi: "Tệp bảng tính mẫu (cột giai đoạn, m, c/λ/L, ΔT, Q); câu trả lời mẫu của chatbot in sẵn cho lớp không có mạng.", en: "A sample spreadsheet (stage, m, c/λ/L, ΔT, Q); printed sample chatbot answers for classes without Internet." }
      ],
      hs: [
        { vi: "SGK Vật lí 12 (Kết nối tri thức), vở ghi, máy tính cầm tay.", en: "Physics 12 textbook, notebook, calculator." },
        { vi: "Ôn Bài 1–6 (cấu trúc chất, nhiệt độ, nội năng, định luật I, c, λ, L); mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính).", en: "Review Lessons 1–6; one phone or computer with a spreadsheet app per group." },
        { vi: "Giấy A3, bút màu để vẽ sơ đồ chương (hoặc ứng dụng sơ đồ tư duy số).", en: "A3 paper and coloured pens for the chapter map (or a digital mind-map app)." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu, sơ đồ kiến thức Chương I và ô chữ", en: "Warm-up: objectives, chapter map and crossword" }, slide: [1, 5], tiet: 1,
        mucTieu: { vi: "Nhớ lại hệ thống kiến thức Chương I (cấu trúc chất, nhiệt độ, nội năng, định luật I, c, λ, L); tạo hứng thú; nắm mục tiêu, năng lực số và AI của bài.", en: "Recall the main ideas of Chapter I; get interested; know the objectives, digital skills and AI goals." },
        noiDung: { vi: "Mục tiêu, năng lực số 1.3.NC1b, 5.2.NC1b, 3.1.NC1b, khung AI NLc, NLa; nhóm vẽ sơ đồ tư duy chương; ô chữ 6 hàng, từ khoá ENERGY.", en: "Objectives, digital skills and AI goals; groups draw a chapter mind map; a 6-row crossword with the keyword ENERGY." },
        sanPham: { vi: "Sơ đồ tư duy Chương I của 6 nhóm; các từ trong ô chữ và từ khoá ENERGY.", en: "Six groups' chapter maps; the crossword answers and the keyword ENERGY." },
        toChuc: {
          chuyenGiao: "GV chào lớp, chia 6 nhóm, giới thiệu mục tiêu và năng lực số – AI (slide 1–3). Giao nhiệm vụ: “Draw a mind map of Chapter I with your group” trong 3 phút (slide 4); sau đó tổ chức ô chữ (slide 5): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
          thucHien: "Nhóm vẽ sơ đồ trên giấy A3 (đặt Thermal physics ở giữa, 6 nhánh, mỗi nhánh có công thức); các đội chọn hàng ô chữ, thảo luận 15 giây, đánh vần từ bằng tiếng Anh.",
          baoCao: "Hai nhóm treo sơ đồ, các nhóm khác so sánh với sơ đồ gợi ý trên slide 4; đội trả lời đúng mở hàng ô chữ, đội đoán được từ khoá được thưởng điểm.",
          ketLuan: "GV chốt mối liên hệ: nội năng thay đổi bằng thực hiện công hoặc truyền nhiệt (ΔU = A + Q); truyền nhiệt làm đổi nhiệt độ (Q = mcΔT) hoặc chuyển thể (Q = λm, Q = Lm); từ khoá ENERGY – dẫn vào phần lưu ý khi giải bài tập."
        } },
      { ten: { vi: "Hình thành kiến thức: hệ thống hoá công thức, quy ước dấu và phương pháp giải bài tập vật lí nhiệt", en: "Tips and formulas for thermal physics problems" }, slide: [6, 6], tiet: 1,
        mucTieu: { vi: "Hệ thống hoá được các cách làm biến đổi nội năng và công thức tương ứng; nắm quy ước dấu của A, Q; tổ chức bảng hệ thống hoá số (1.3.NC1b).", en: "Organise the ways internal energy changes and the matching formulas; know the sign rules for A and Q; build a digital summary table (1.3.NC1b)." },
        noiDung: { vi: "Bảng: chỉ truyền nhiệt (Q = mcΔT; Q = λm, Q = Lm), cân bằng nhiệt |Q_toả| = |Q_thu|, cả công và nhiệt (ΔU = A + Q); quy ước dấu; tệp bảng tính “Ôn tập Chương I”.", en: "The table: heat only (Q = mcΔT; Q = λm, Q = Lm), heat balance, heat and work (ΔU = A + Q); sign rules; the “Chapter I review” spreadsheet." },
        sanPham: { vi: "Bảng hệ thống hoá trong vở hoặc tệp bảng tính có thêm cột ví dụ, đơn vị; câu trả lời “A âm khi khí nở ra”.", en: "The summary table in notebooks or a spreadsheet with example and unit columns; the answer “A is negative when the gas expands”." },
        toChuc: {
          chuyenGiao: "GV chiếu bảng (slide 6), hỏi “How does the internal energy change? By work, by heat or by both?”; giao mỗi học sinh chép bảng vào vở hoặc tệp bảng tính “Ôn tập Chương I” (2 phút).",
          thucHien: "Học sinh trả lời hai câu hỏi nhanh (khí nở ra đẩy pit-tông: A > 0 hay A < 0; nhiệt nóng chảy và nhiệt đông đặc của 1 kg nước đá có bằng nhau không), chép bảng, thêm cột ví dụ.",
          baoCao: "Một số học sinh trả lời bằng câu tiếng Anh ngắn (“Negative, the gas does work”); lớp nhận xét.",
          ketLuan: "GV chốt quy trình 3 bước: xác định cách nội năng thay đổi → chọn công thức → dùng đúng quy ước dấu (vật nhận công, nhận nhiệt thì A, Q dương)."
        } },
      { ten: { vi: "Luyện tập 1: phiếu học tập 5 bài (trò gieo xúc xắc)", en: "Practice 1: the 5-problem worksheet (dice game)" }, slide: [7, 9], tiet: 1,
        mucTieu: { vi: "Vận dụng định luật I, cân bằng nhiệt, nhiệt dung riêng để giải bài tập; làm việc nhóm trung thực, có trách nhiệm.", en: "Use the first law, heat balance and specific heat capacity in problems; work honestly and responsibly in groups." },
        noiDung: { vi: "Bài 1 (ΔU = 110 kJ), Bài 2 (A = −2 J, ΔU = 23 J – hình xi-lanh), Bài 3 (10 lít nước sôi + 20 lít nước 10 °C), Bài 4 (quy ước dấu), Bài 5 (Q₁ = 2,10Q₂).", en: "Problem 1 (110 kJ), Problem 2 (−2 J, 23 J – cylinder figure), Problem 3 (10 L + 20 L), Problem 4 (sign rules), Problem 5 (Q₁ = 2.10Q₂)." },
        sanPham: { vi: "Lời giải 5 bài trong phiếu; bảng điểm xúc xắc của từng nhóm.", en: "Solutions to the 5 problems; each group's dice scores." },
        toChuc: {
          chuyenGiao: "GV phát phiếu, phổ biến luật (slide 7): làm đúng một bài (nhóm trưởng kiểm tra) mới được gieo xúc xắc, điểm = số chấm × hệ số bài; mốc 18 điểm. Thời gian 20 phút.",
          thucHien: "Học sinh giải cá nhân, nhóm trưởng kiểm tra đáp án (GV đưa đáp án cho nhóm trưởng); GV đi quanh lớp, nhắc bằng câu lệnh tiếng Anh (“Check your signs”, “Write the two equations”).",
          baoCao: "Đại diện 3 nhóm trình bày Bài 2, 3, 5 trên bảng; GV dùng hình xi-lanh (slide 7) giải thích vì sao A = −F·s; hỏi bẫy ở Bài 5 (quên khối lượng riêng → 1,68).",
          ketLuan: "GV chốt lỗi thường gặp: sai dấu A, quên đổi cm → m, nhầm thể tích bằng nhau với khối lượng bằng nhau; khen nhóm đạt mốc 18 điểm."
        } },
      { ten: { vi: "Năng lực số 5.2.NC1b: giải bài toán nhiệt nhiều giai đoạn bằng bảng tính", en: "Digital skills 5.2.NC1b: heat problems in a spreadsheet" }, slide: [10, 10], tiet: 1,
        mucTieu: { vi: "Dùng bảng tính (phần mềm) để tính nhiệt lượng trong bài toán nhiều giai đoạn và thử “nếu… thì…” (5.2.NC1b).", en: "Use a spreadsheet to calculate heat in multi-stage problems and try “what if” (5.2.NC1b)." },
        noiDung: { vi: "Bảng 5 cột (giai đoạn, m, c/λ/L, ΔT, Q) với công thức =B2*C2*D2, =B3*C3, =SUM(E2:E3); thử thay m₁ ở Bài 3 đến khi Q₁ = Q₂.", en: "A 5-column table with =B2*C2*D2, =B3*C3, =SUM(E2:E3); change m₁ in Problem 3 until Q₁ = Q₂." },
        sanPham: { vi: "Tệp bảng tính của nhóm tính đúng Bài 3 (m₁ = 10 kg) và dùng lại được cho Bài 4, 5 SGK.", en: "Each group's spreadsheet that gives m₁ = 10 kg and can be reused for Problems 4 and 5." },
        toChuc: {
          chuyenGiao: "GV chiếu bảng mẫu (slide 10), hướng dẫn gõ công thức bắt đầu bằng dấu “=”; giao nhóm lập bảng trên điện thoại/máy tính trong 5 phút. Lớp không có thiết bị: dùng chế độ SOLVE của máy tính cầm tay.",
          thucHien: "Nhóm nhập số liệu Bài 3, thay m₁ (hoặc dùng Goal Seek) đến khi Q₁ = Q₂; trả lời “Why is the ΔT cell empty for a change of state?”.",
          baoCao: "Một nhóm chiếu hoặc giơ màn hình bảng tính; lớp đối chiếu với lời giải tay.",
          ketLuan: "GV chốt: bảng tính giúp tính lặp nhanh, giảm sai số học; nhưng phải hiểu công thức vật lí. Giao lưu tệp vào thư mục “Ôn tập Chương I”."
        } },
      { ten: { vi: "Luyện tập 2: trắc nghiệm, hộp quà bí mật, đúng/sai", en: "Practice 2: multiple choice, mystery boxes, true or false" }, slide: [11, 13], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả chương qua câu hỏi trắc nghiệm, tính toán nhanh; luyện đọc đề tiếng Anh.", en: "Review the whole chapter with multiple-choice and quick calculations; practise reading problems in English." },
        noiDung: { vi: "4 câu trắc nghiệm (khoảng cách phân tử, thể lỏng, hoá hơi, ΔT = 50 K); hộp quà (2 J, ≈ 113 K, 8,57·10⁵ J, ≈ 6,06 J…); đúng/sai (1,2 J; 0,3 J; 2·10⁵ Pa; 6 mL; cọ xát là thực hiện công).", en: "4 multiple-choice questions; mystery boxes (2 J, ≈ 113 K, 8.57×10⁵ J, ≈ 6.06 J…); true or false (1.2 J; 0.3 J; 2×10⁵ Pa; 6 mL; rubbing is doing work)." },
        sanPham: { vi: "Đáp án của học sinh (thẻ A, B, C, D); điểm các đội trong trò chơi.", en: "Students' answer cards; team scores in the games." },
        toChuc: {
          chuyenGiao: "GV chiếu từng câu trắc nghiệm (slide 11), học sinh giơ thẻ khi đếm “one, two, three”; tổ chức hộp quà theo 4 đội (slide 12, 30 giây/hộp tính toán); đúng/sai 25 giây/câu (slide 13).",
          thucHien: "Học sinh làm cá nhân rồi thống nhất trong đội; dùng máy tính cầm tay cho các hộp tính toán.",
          baoCao: "Đội trả lời và giải thích ngắn bằng tiếng Anh; GV mở lời giải trên slide.",
          ketLuan: "GV sửa lỗi: độ chênh 1 °C bằng độ chênh 1 K; 1 lít = 10⁻³ m³; cọ xát làm thay đổi nội năng bằng thực hiện công."
        } },
      { ten: { vi: "Vận dụng: Bài 3, 4, 5 SGK tr.32 và góc thí nghiệm (mô phỏng PhET, video túi trà)", en: "Application: Problems 3–5 (page 32) and the experiment corner" }, slide: [14, 17], tiet: 2,
        mucTieu: { vi: "Vận dụng mô hình động học phân tử giải thích hiện tượng; giải bài toán nhiệt nhiều giai đoạn có hiệu suất; kiểm chứng bằng mô phỏng và video thật.", en: "Explain a real event with the kinetic model; solve multi-stage heat problems with efficiency; check with a simulation and a real video." },
        noiDung: { vi: "Bài 3 (túi trà: nước nóng lan nhanh hơn); Bài 4 (100,8 s; còn 247 g – đồ thị nhiệt độ – thời gian); Bài 5 (1 224 240 J; 777 J/s); mô phỏng Energy Forms and Changes; video ISLE Physics.", en: "Problem 3 (tea bags); Problem 4 (100.8 s; 247 g left – temperature–time graph); Problem 5 (1 224 240 J; 777 J/s); the Energy Forms and Changes simulation; the ISLE Physics video." },
        sanPham: { vi: "Lời giải thích Bài 3 (hai câu tiếng Anh); lời giải Bài 4, 5; dự đoán và kết luận ở góc thí nghiệm.", en: "Two-sentence explanations for Problem 3; solutions to Problems 4 and 5; predictions and conclusions in the experiment corner." },
        toChuc: {
          chuyenGiao: "GV làm nhanh Bài 3 với hai cốc nước thật (slide 14); giao Bài 4 cá nhân (slide 15), Bài 5 theo nhóm, mỗi bạn tính một giai đoạn (slide 16); slide 17 (thêm): yêu cầu ghi dự đoán trước khi chạy mô phỏng và xem video.",
          thucHien: "Học sinh quan sát cốc trà, giải thích với bạn; giải Bài 4, 5, đọc đồ thị; quan sát nhiệt kế trong mô phỏng (nước dừng ở 100 °C khi sôi, dầu nóng nhanh hơn) và video.",
          baoCao: "Học sinh trình bày lời giải trên bảng; trả lời “Why is the line flat after 101 s?”; so sánh dự đoán với mô phỏng, video.",
          ketLuan: "GV chốt: bài nhiều giai đoạn thì cộng nhiệt lượng từng giai đoạn; có hiệu suất H thì Q_toàn phần = Q_có ích/H; kết quả chỉ gần đúng vì bỏ qua hao phí. Thiếu giờ: bỏ slide 17 hoặc giao xem video ở nhà."
        } },
      { ten: { vi: "Tích hợp AI (NLc, NLa) và năng lực số 3.1.NC1b: cải tiến câu lệnh, AI và tiết kiệm năng lượng", en: "AI (NLc, NLa) and digital skills 3.1.NC1b" }, slide: [18, 19], tiet: 2,
        mucTieu: { vi: "Cải tiến câu lệnh để chatbot giải thích, kiểm chứng bài toán nhiệt; phản biện kết quả AI; phân tích ảnh hưởng của AI trong tối ưu hiệu suất nhiệt, tiết kiệm năng lượng; khởi tạo infographic (3.1.NC1b).", en: "Improve prompts so a chatbot explains and checks heat problems; judge AI results; analyse AI in saving energy; start an infographic (3.1.NC1b)." },
        noiDung: { vi: "So sánh câu lệnh 1 (sơ sài) và câu lệnh 2 (đủ dữ kiện, yêu cầu từng bước, tự kiểm tra); bảng 3 kết quả sai giả định (583; 750; 46 640 J/s); hao phí 408 080 J; lợi ích – rủi ro của AI; infographic “5 cách tiết kiệm năng lượng khi đun nấu”.", en: "Prompt 1 vs prompt 2; three wrong results to explain; 408 080 J wasted; benefits and risks of AI; the infographic “5 ways to save energy when cooking”." },
        sanPham: { vi: "Câu lệnh 3 do từng cặp viết; chỉ ra đúng lỗi của từng kết quả sai; bản nháp infographic của nhóm.", en: "Each pair's prompt 3; the mistake behind each wrong result; each group's draft infographic." },
        toChuc: {
          chuyenGiao: "GV chiếu hai câu lệnh (slide 18), hỏi “What makes prompt 2 better?”; giao cặp tìm lỗi của 3 kết quả sai và viết câu lệnh 3; slide 19: nêu câu hỏi thảo luận về AI điều khiển lò hơi và giao làm infographic.",
          thucHien: "Cặp so sánh với lời giải 777 J/s, chỉ ra lỗi; nếu có mạng, thử câu lệnh với một chatbot và đối chiếu; nhóm phác thảo infographic, mỗi cách tiết kiệm kèm một công thức Chương I.",
          baoCao: "Một số cặp đọc câu lệnh 3 bằng tiếng Việt hoặc tiếng Anh; nhóm nêu một lợi ích, một rủi ro khi để AI điều khiển thiết bị nhiệt.",
          ketLuan: "GV chốt: câu lệnh tốt cần đủ dữ kiện có đơn vị, yêu cầu từng bước, tự kiểm tra; học sinh chịu trách nhiệm về đáp án cuối; AI hỗ trợ tiết kiệm năng lượng nhưng con người phải giám sát. Infographic hoàn thiện ở nhà."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review, summary and homework" }, slide: [20, 23], tiet: 2,
        mucTieu: { vi: "Hệ thống lại từ vựng và phương pháp giải cả chương; giao nhiệm vụ về nhà.", en: "Sum up the vocabulary and problem-solving steps of the chapter; give homework." },
        noiDung: { vi: "Trò chơi ghép thẻ Anh – Việt 10 thuật ngữ; phần Ghi nhớ; nhiệm vụ về nhà (bảng tính ôn tập, infographic, câu lệnh kiểm tra Bài 4, chuẩn bị Bài 8).", en: "Match 10 English–Vietnamese cards; the Remember box; homework (review spreadsheet, infographic, a prompt to check Problem 4, prepare Lesson 8)." },
        sanPham: { vi: "Kết quả ghép thẻ; học sinh ghi nhiệm vụ về nhà.", en: "Card-matching results; homework written down." },
        toChuc: {
          chuyenGiao: "GV mời học sinh xung phong ghép thẻ (slide 20), chiếu tổng kết (slide 21) và nhiệm vụ về nhà (slide 22).",
          thucHien: "Học sinh ghép thẻ, đọc to thuật ngữ tiếng Anh; trả lời “What is the first question to ask in any thermal problem?”.",
          baoCao: "Học sinh đọc phần Ghi nhớ; lớp nhận xét phần ghép thẻ.",
          ketLuan: "GV tổng kết chương, nhắc hạn nộp bảng tính và infographic lên thư mục lớp; chuẩn bị Bài 8; chào lớp (slide 23)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương I. Vật lí nhiệt", en: "Chapter I. Thermal physics" },
      tieu: { vi: "Bài 7. Bài tập về vật lí nhiệt", en: "Lesson 7. Problems on thermal physics" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 7–8 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 7–8 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we solve problems on the whole of Chapter I.", "Chào cả lớp. Hôm nay chúng ta giải bài tập cả Chương I."],
        ["We will use the first law of thermodynamics and the three heat formulas.", "Ta sẽ dùng định luật I của nhiệt động lực học và ba công thức nhiệt lượng."],
        ["We will also use AI as a smart assistant, and check its answers.", "Ta cũng dùng AI như một trợ lí thông minh và kiểm tra câu trả lời của nó."]
      ],
      lenh: [["Sit in six groups, please.", "Các em ngồi thành sáu nhóm."], ["Take out your calculators.", "Lấy máy tính cầm tay ra."]],
      tu: [["problem", "/ˈprɒbləm/", "bài tập, bài toán"], ["thermal physics", "/ˈθɜːml ˈfɪzɪks/", "vật lí nhiệt"], ["calculator", "/ˈkælkjuleɪtə(r)/", "máy tính cầm tay"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 7, 8, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động (sơ đồ chương), các lưu ý và bảng hệ thống công thức, phiếu học tập 5 bài (trò gieo xúc xắc), giải bằng bảng tính (slide 2–10). Tiết 2: luyện tập, vận dụng (Bài 3, 4, 5 SGK tr.32), góc thí nghiệm (slide 17, thêm), hoạt động AI, củng cố, tổng kết (slide 11–23). Theo PowerPoint KGV; chuẩn bị 6 con xúc xắc."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Hệ thống hoá và vận dụng kiến thức về cấu trúc chất, nội năng, định luật I nhiệt động lực học, nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng để giải bài tập.", en: "**Knowledge:** Organise and use what you know about the structure of matter, internal energy, the first law of thermodynamics, specific heat capacity and specific latent heats to solve problems." },
          { vi: "**Kiến thức:** Vận dụng kiến thức, kĩ năng để giải thích và chứng minh một số vấn đề thực tiễn của chương Vật lí nhiệt.", en: "**Knowledge:** Use your knowledge and skills to explain and prove some real-life points in thermal physics." },
          { vi: "**Năng lực:** Giải quyết các tình huống phức hợp trong thực tế liên quan đến năng lượng nhiệt.", en: "**Skills:** Solve complex real-life situations about thermal energy." },
          { vi: "**Phẩm chất:** Chăm học, chủ động tự học, thực hiện nhiệm vụ được giao; trách nhiệm và trung thực khi báo cáo kết quả thảo luận nhóm.", en: "**Attitudes:** Study hard, learn on your own and do your tasks; be responsible and honest when you report your group's results." }
        ], so: true },
        { p: { vi: "Nội dung: I. Lưu ý khi giải bài tập · II. Bài tập ví dụ (phiếu học tập) · III. Luyện tập – vận dụng", en: "Outline: I. Tips for solving problems · II. Worked problems (worksheet) · III. Practice and application" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["This is a problem lesson. You will work a lot in groups.", "Đây là tiết bài tập. Các em sẽ làm việc nhóm nhiều."]
      ],
      hoiGV: [["Which lessons are in Chapter I?", "Chương I gồm những bài nào?", "Lessons 1–6: structure of matter, internal energy, temperature, c, λ, L (Bài 1–6)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["organise", "/ˈɔːɡənaɪz/", "hệ thống hoá, sắp xếp"], ["complex", "/ˈkɒmpleks/", "phức hợp"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực đặc thù – phẩm chất), chỉ rút gọn câu chữ."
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
            [{ vi: "1.3.NC1b", en: "1.3.NC1b" }, { vi: "Tổ chức dữ liệu về cấu trúc chất, nội năng và các loại nhiệt riêng trong bảng hệ thống hoá số để dễ tra cứu, ôn tập.", en: "Organise the facts about matter, internal energy and the specific heats in a digital summary table that is easy to search and review." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng công cụ số, phần mềm giải toán (bảng tính…) để tính nhiệt lượng trong các tình huống thực tế phức tạp.", en: "Use digital tools and maths software (spreadsheets…) to calculate heat in complex real situations." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Tạo infographic hoặc sơ đồ tư duy số trình bày kết quả thảo luận nhóm về vấn đề thực tiễn.", en: "Make an infographic or digital mind map to present your group's ideas about a real-life problem." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Cải tiến câu lệnh (prompt) để chatbot giải thích hoặc kiểm chứng bài toán phức hợp về định luật I và các nhiệt riêng.", en: "Improve your prompts so a chatbot explains or checks complex problems on the first law and the specific heats." }],
            [{ vi: "AI – NLa", en: "AI – NLa" }, { vi: "Phân tích ảnh hưởng của AI trong quyết định kĩ thuật tối ưu hiệu suất nhiệt, tiết kiệm năng lượng, phát triển bền vững.", en: "Analyse how AI affects technical decisions to improve thermal efficiency, save energy and support sustainable development." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: dùng AI như một trợ lí thông minh để giải bài toán nhiệt động học đa tham số và rèn tư duy phản biện với các giải pháp công nghệ.", en: "AI goal: use AI as a smart assistant for multi-step thermal problems, and think critically about technology." } }
      ],
      giang: [
        ["Today we use a spreadsheet to calculate and a chatbot to check.", "Hôm nay ta dùng bảng tính để tính và chatbot để kiểm tra."],
        ["A good prompt gives a better answer. But you are still the judge.", "Câu lệnh tốt cho câu trả lời tốt hơn. Nhưng em vẫn là người đánh giá."]
      ],
      hoiGV: [["What is a prompt?", "Câu lệnh (prompt) là gì?", "The question or instruction we type for an AI (câu hỏi, yêu cầu ta gõ cho AI)."]],
      tu: [["prompt", "/prɒmpt/", "câu lệnh cho AI"], ["infographic", "/ˌɪnfəʊˈɡræfɪk/", "đồ hoạ thông tin"], ["mind map", "/maɪnd mæp/", "sơ đồ tư duy"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 6 (1.3.NC1b), slide 10 (5.2.NC1b), slide 18 (NLc), slide 19 (NLa, 3.1.NC1b); góc thí nghiệm slide 17."
    },

    /* ===== 4. Khởi động: sơ đồ chương ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Vẽ sơ đồ kiến thức Chương I", en: "Draw a map of Chapter I" },
      khoi: [
        { hinh: "vl12-bai07/so-do-chuong-1.svg", w: 800, h: 380,
          alt: "Sơ đồ tư duy: ở giữa là Vật lí nhiệt; sáu nhánh: cấu trúc của chất (mô hình động học), nhiệt độ T = t + 273, nội năng và định luật I ΔU = A + Q, nhiệt dung riêng Q = mcΔT, nhiệt nóng chảy riêng Q = λm, nhiệt hoá hơi riêng Q = Lm",
          chu: { vi: "Các nhóm vẽ sơ đồ của mình trước (3 phút), rồi so sánh với sơ đồ gợi ý.", en: "Groups draw their own map first (3 minutes), then compare with this one." } },
        { ds: [
          { vi: "Nội năng thay đổi bằng **thực hiện công** (ΔU = A) hoặc **truyền nhiệt** (ΔU = Q), hay cả hai: ΔU = A + Q.", en: "Internal energy changes by **doing work** (ΔU = A) or by **heat transfer** (ΔU = Q), or both: ΔU = A + Q." },
          { vi: "Truyền nhiệt làm vật thay đổi nhiệt độ (Q = mcΔT) hoặc chuyển thể ở nhiệt độ không đổi (Q = λm, Q = Lm).", en: "Heat transfer changes an object's temperature (Q = mcΔT) or its state at constant temperature (Q = λm, Q = Lm)." }
        ] }
      ],
      giang: [
        ["Draw a mind map of Chapter I with your group.", "Vẽ sơ đồ tư duy Chương I cùng nhóm."],
        ["Put thermal physics in the middle and add the six main ideas.", "Đặt vật lí nhiệt ở giữa và thêm sáu ý chính."]
      ],
      hoiGV: [["Which formula links work, heat and internal energy?", "Công thức nào liên hệ công, nhiệt lượng và nội năng?", "ΔU = A + Q."]],
      lenh: [["You have three minutes. Use colours for different branches.", "Các em có ba phút. Dùng màu khác nhau cho các nhánh."]],
      tu: [["branch", "/brɑːntʃ/", "nhánh"], ["internal energy", "/ɪnˈtɜːnl ˈenədʒi/", "nội năng"], ["first law of thermodynamics", "/fɜːst lɔː əv ˌθɜːməʊdaɪˈnæmɪks/", "định luật I nhiệt động lực học"]],
      meo: "Theo PowerPoint KGV, slide “Khởi động: Vẽ sơ đồ thể hiện mối quan hệ giữa các nội dung kiến thức trong chương I” (sơ đồ gồm nhiệt độ – thang nhiệt độ, cấu trúc của chất, nội năng, định luật I, nhiệt dung riêng, nóng chảy, hoá hơi). Sơ đồ vẽ lại song ngữ."
    },

    /* ===== 5. Khởi động: ô chữ ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "ENERGY",
          hang: [
            { dap: "MELTING", vt: 1, goiY: { vi: "Sự nóng chảy – chuyển từ thể rắn sang thể lỏng.", en: "Changing from solid to liquid." } },
            { dap: "INTERNAL", vt: 1, goiY: { vi: "“… energy” – nội năng, kí hiệu U.", en: "“… energy”, symbol U." } },
            { dap: "KELVIN", vt: 1, goiY: { vi: "Đơn vị nhiệt độ trong hệ SI.", en: "The SI unit of temperature." } },
            { dap: "FRICTION", vt: 1, goiY: { vi: "Ma sát – cọ xát làm vật nóng lên.", en: "Rubbing against it makes things warm." } },
            { dap: "GAS", vt: 0, goiY: { vi: "Thể khí – các phân tử ở xa nhau nhất.", en: "The state in which particles are farthest apart." } },
            { dap: "THERMODYNAMICS", vt: 7, goiY: { vi: "Nhiệt động lực học – “the first law of …”.", en: "“The first law of …”." } }
          ],
          loiKet: { vi: "ENERGY – năng lượng: mọi bài tập hôm nay đều là bài toán năng lượng!", en: "ENERGY – every problem today is an energy problem!" }
        } }
      ],
      giang: [["Let's play a crossword with six rows.", "Chơi ô chữ sáu hàng nhé."], ["Answer in English to get two points.", "Trả lời bằng tiếng Anh được hai điểm."]],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "ENERGY (năng lượng)."]],
      lenh: [["Team four, choose a row.", "Đội bốn chọn hàng."]],
      tu: [["friction", "/ˈfrɪkʃn/", "ma sát"], ["energy", "/ˈenədʒi/", "năng lượng"]],
      meo: "Trò chơi khởi động theo kết cấu bài; các hàng ôn từ vựng của cả chương."
    },

    /* ===== 6. Lưu ý + bảng hệ thống (1.3.NC1b) ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Lưu ý khi giải bài tập", en: "Period 1 · I. Tips for solving problems" },
      tieu: { vi: "I. Các lưu ý khi giải bài tập vật lí nhiệt", en: "I. Tips for solving thermal physics problems" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nội năng biến đổi bằng cách…", en: "Internal energy changes by…" }, { vi: "Công thức", en: "Formula" }],
          hang: [
            [{ vi: "Chỉ truyền nhiệt, vật thay đổi nhiệt độ", en: "Heat transfer only, temperature changes" }, { vi: "ΔU = Q; Q = mcΔT", en: "ΔU = Q; Q = mcΔT" }],
            [{ vi: "Chỉ truyền nhiệt, vật chuyển thể ở nhiệt độ không đổi", en: "Heat transfer only, change of state at constant temperature" }, { vi: "Q = λm (nóng chảy); Q = Lm (hoá hơi)", en: "Q = λm (melting); Q = Lm (vaporizing)" }],
            [{ vi: "Nhiều vật chỉ trao đổi nhiệt với nhau", en: "Several objects exchange heat only with each other" }, { vi: "|Q_toả| = |Q_thu|", en: "|Q_given out| = |Q_taken in|" }],
            [{ vi: "Cả truyền nhiệt và thực hiện công", en: "Both heat transfer and work" }, { vi: "ΔU = A + Q; A = F·s, A = mgh, A = P·t", en: "ΔU = A + Q; A = F·s, A = mgh, A = P·t" }]
          ]
        } },
        { ds: [
          { vi: "**Quy ước dấu:** vật nhận công A > 0, thực hiện công A < 0; vật nhận nhiệt Q > 0, truyền nhiệt Q < 0.", en: "**Sign rules:** work done on the object A > 0, work done by it A < 0; heat taken in Q > 0, heat given out Q < 0." },
          { vi: "Nhiệt lượng vật thu vào để chuyển từ thể a sang thể b bằng nhiệt lượng vật toả ra khi chuyển từ thể b về thể a.", en: "The heat taken in to change from state a to state b equals the heat given out when changing back from b to a." },
          { vi: "**1.3.NC1b:** mỗi em chép bảng này vào một tệp bảng tính “Ôn tập Chương I”, thêm cột “ví dụ” và “đơn vị” để tra cứu khi ôn thi.", en: "**1.3.NC1b:** copy this table into a spreadsheet called “Chapter I review” and add columns for “example” and “unit” for revision." }
        ] }
      ],
      giang: [
        ["First ask: how does the internal energy change? By work, by heat or by both?", "Trước hết hỏi: nội năng thay đổi bằng cách nào? Bằng công, bằng nhiệt hay cả hai?"],
        ["Then choose the right formula and use the sign rules.", "Sau đó chọn công thức phù hợp và dùng đúng quy ước dấu."]
      ],
      hoiGV: [
        ["A gas expands and pushes a piston. Is A positive or negative?", "Khí nở ra đẩy pit-tông. A dương hay âm?", "Negative, the gas does work (âm, khí thực hiện công)."],
        ["Is the heat to melt 1 kg of ice the same as the heat given out when 1 kg of water freezes?", "Nhiệt làm tan 1 kg nước đá có bằng nhiệt toả ra khi 1 kg nước đông đặc không?", "Yes: 3.34×10⁵ J (có, bằng nhau)."]
      ],
      lenh: [["Copy the table into your notebook or a spreadsheet.", "Chép bảng vào vở hoặc vào bảng tính."]],
      tu: [["sign rule", "/saɪn ruːl/", "quy ước dấu"], ["heat transfer", "/hiːt ˈtrænsfɜː(r)/", "truyền nhiệt"], ["do work", "/duː wɜːk/", "thực hiện công"]],
      meo: "Theo PowerPoint KGV (“Các lưu ý khi giải bài tập vật lí nhiệt”) và trang bài học (bài tập định tính, định lượng, thí nghiệm; quy ước dấu). Bảng là sản phẩm năng lực số 1.3.NC1b (Phụ lục I/III)."
    },

    /* ===== 7. Phiếu học tập: Bài 1, 2 ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · II. Phiếu học tập", en: "Period 1 · II. Worksheet" },
      tieu: { vi: "Phiếu học tập – Bài 1, 2: định luật I nhiệt động lực học", en: "Worksheet – Problems 1 and 2: the first law of thermodynamics" },
      khoi: [
        { p: { vi: "**Luật chơi:** chia 6 nhóm. Bài 1 → 5 có hệ số 1 – 2 – 3 – 4 – 5. Làm đúng một bài (nhóm trưởng kiểm tra) thì được gieo xúc xắc: điểm = số chấm × hệ số. Ai đạt 18 điểm đầu tiên thắng trong nhóm; nhóm có mọi bạn ≥ 18 điểm được cộng điểm.", en: "**Rules:** 6 groups. Problems 1 → 5 are worth ×1, ×2, ×3, ×4, ×5. Solve one correctly (the leader checks) and roll the dice: points = dots × multiplier. The first to reach 18 points wins in the group; a group where everyone reaches 18 gets a bonus." } },
        { cot: [
          [
            { p: { vi: "**Bài 1.** Một lượng khí được truyền 10 kJ nhiệt năng để nóng lên, đồng thời bị nén bởi một công có độ lớn 100 kJ. Tính độ biến thiên nội năng của khí.", en: "**Problem 1.** A gas takes in 10 kJ of heat and is compressed by 100 kJ of work. Find the change in its internal energy." } },
            { p: { vi: "Khí nhận nhiệt và nhận công: Q = +10 kJ, A = +100 kJ → ΔU = A + Q = **110 kJ**.", en: "The gas takes in heat and work is done on it: Q = +10 kJ, A = +100 kJ → ΔU = A + Q = **110 kJ**." } }
          ],
          [
            { p: { vi: "**Bài 2.** Cung cấp 25 J cho khí trong xi-lanh nằm ngang; khí nở ra đẩy pit-tông đi 10 cm. Lực ma sát 20 N, pit-tông chuyển động đều. Tính ΔU.", en: "**Problem 2.** 25 J of heat is given to a gas in a horizontal cylinder; it expands and pushes the piston 10 cm. Friction is 20 N and the piston moves at constant speed. Find ΔU." } },
            { p: { vi: "Công khí thực hiện: |A| = F·s = 20 · 0,1 = 2 J → A = −2 J; Q = +25 J → ΔU = −2 + 25 = **23 J**.", en: "Work done by the gas: |A| = F·s = 20 × 0.1 = 2 J → A = −2 J; Q = +25 J → ΔU = −2 + 25 = **23 J**." } },
            { hinh: "vl12-bai07/xi-lanh-ma-sat.svg", w: 800, h: 330,
              alt: "Xi-lanh nằm ngang: khí nhận nhiệt Q = +25 J, đẩy pit-tông đi s = 10 cm; lực đẩy F của khí hướng sang phải, lực ma sát 20 N hướng sang trái",
              chu: { vi: "Pit-tông chuyển động đều: F = F_ms (bỏ qua áp suất khí quyển) → A = −F·s.", en: "The piston moves at constant speed: F = F_ms (ignore the air outside) → A = −F·s." } }
          ]
        ] }
      ],
      giang: [
        ["Read the rules. Solve a problem, then roll the dice.", "Đọc luật chơi. Giải một bài rồi gieo xúc xắc."],
        ["In problem 2, the gas does work, so A is negative.", "Ở bài 2, khí thực hiện công nên A âm."]
      ],
      hoiGV: [["Why does the gas do work equal to F times s here?", "Vì sao công khí thực hiện ở đây bằng F·s?", "The piston moves at constant speed, so the gas force equals friction; we ignore the air pressure outside (pit-tông đều nên lực đẩy của khí bằng lực ma sát; bỏ qua áp suất khí quyển)."], ["Which arrow in the picture shows friction? Which way does it point?", "Mũi tên nào trong hình là lực ma sát? Nó hướng về phía nào?", "The red arrow, to the left, against the motion (mũi tên đỏ, sang trái, ngược chiều chuyển động)."]],
      lenh: [["Group leaders, check your members' answers.", "Nhóm trưởng kiểm tra bài của các bạn."], ["Roll the dice only after a correct answer.", "Chỉ gieo xúc xắc khi đã làm đúng."]],
      tu: [["dice", "/daɪs/", "xúc xắc"], ["piston", "/ˈpɪstən/", "pit-tông"], ["cylinder", "/ˈsɪlɪndə(r)/", "xi-lanh"], ["compress", "/kəmˈpres/", "nén"]],
      meo: "Theo PowerPoint KGV, “Hướng dẫn hoạt động theo nhóm” (gieo xúc xắc, hệ số 1–5, mốc 18 điểm) và Phiếu học tập Bài 1, 2 (giống ví dụ SGK). Đã kiểm tra: 110 kJ; 23 J. Hình xi-lanh tự vẽ (rà soát 13/12/2026) giúp học sinh thấy chiều lực ma sát và vì sao A < 0."
    },

    /* ===== 8. Phiếu học tập: Bài 3 ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · II. Phiếu học tập", en: "Period 1 · II. Worksheet" },
      tieu: { vi: "Phiếu học tập – Bài 3: cân bằng nhiệt", en: "Worksheet – Problem 3: heat balance" },
      khoi: [
        { p: { vi: "**Bài 3.** Muốn có 30 lít nước ở 40 °C thì phải đổ bao nhiêu lít nước đang sôi (áp suất tiêu chuẩn) vào bao nhiêu lít nước ở 10 °C? Lấy khối lượng riêng của nước 1 kg/lít; bỏ qua trao đổi nhiệt với bên ngoài.", en: "**Problem 3.** To get 30 litres of water at 40 °C, how many litres of boiling water (standard pressure) must be poured into how many litres of water at 10 °C? Take 1 kg/litre for water; ignore heat exchange with the surroundings." } },
        { ds: [
          { vi: "Gọi m₁ là khối lượng nước sôi (100 °C), m₂ là khối lượng nước 10 °C.", en: "Let m₁ be the mass of boiling water (100 °C) and m₂ the mass of water at 10 °C." },
          { vi: "Nước sôi toả: Q₁ = m₁c(100 − 40) = 60m₁c; nước lạnh thu: Q₂ = m₂c(40 − 10) = 30m₂c.", en: "Boiling water gives out: Q₁ = m₁c(100 − 40) = 60m₁c; cold water takes in: Q₂ = m₂c(40 − 10) = 30m₂c." },
          { vi: "Cân bằng nhiệt Q₁ = Q₂ → m₂ = 2m₁; và m₁ + m₂ = 30 kg.", en: "Heat balance Q₁ = Q₂ → m₂ = 2m₁; and m₁ + m₂ = 30 kg." },
          { vi: "→ m₁ = 10 kg, m₂ = 20 kg: đổ **10 lít nước sôi** vào **20 lít nước 10 °C**.", en: "→ m₁ = 10 kg, m₂ = 20 kg: pour **10 litres of boiling water** into **20 litres at 10 °C**." }
        ], so: true }
      ],
      giang: [
        ["Hot water gives out heat. Cold water takes in heat.", "Nước nóng toả nhiệt. Nước lạnh thu nhiệt."],
        ["Heat given out equals heat taken in. We get two equations.", "Nhiệt toả ra bằng nhiệt thu vào. Ta có hai phương trình."]
      ],
      hoiGV: [
        ["Why can we cancel c in the equation?", "Vì sao có thể giản ước c trong phương trình?", "Both liquids are water, with the same c (cả hai đều là nước, cùng c)."],
        ["Check: is the final temperature closer to 10 °C or to 100 °C? Why?", "Kiểm tra: nhiệt độ cuối gần 10 °C hay 100 °C hơn? Vì sao?", "Closer to 10 °C, because there is more cold water (gần 10 °C hơn vì nước lạnh nhiều hơn)."]
      ],
      lenh: [["Write the two equations, then solve them.", "Viết hai phương trình rồi giải."]],
      tu: [["heat balance", "/hiːt ˈbæləns/", "cân bằng nhiệt"], ["equation", "/ɪˈkweɪʒn/", "phương trình"], ["litre", "/ˈliːtə(r)/", "lít"]],
      meo: "Theo PowerPoint KGV, Phiếu học tập Bài 3 (hệ số 3). Đã kiểm tra: 10 · 60 = 20 · 30 = 600."
    },

    /* ===== 9. Phiếu học tập: Bài 4, 5 ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · II. Phiếu học tập", en: "Period 1 · II. Worksheet" },
      tieu: { vi: "Phiếu học tập – Bài 4, 5", en: "Worksheet – Problems 4 and 5" },
      khoi: [
        { hoi: {
          cau: { vi: "Bài 4. Quy ước dấu nào sau đây phù hợp với định luật I của nhiệt động lực học?", en: "Problem 4. Which sign rule matches the first law of thermodynamics?" },
          chon: [
            { vi: "Vật nhận công: A < 0; vật nhận nhiệt lượng: Q < 0.", en: "Work done on the object: A < 0; heat taken in: Q < 0." },
            { vi: "Vật nhận công: A > 0; vật nhận nhiệt lượng: Q > 0.", en: "Work done on the object: A > 0; heat taken in: Q > 0." },
            { vi: "Vật thực hiện công: A > 0; vật truyền nhiệt lượng: Q > 0.", en: "Work done by the object: A > 0; heat given out: Q > 0." },
            { vi: "Vật thực hiện công: A > 0; vật truyền nhiệt lượng: Q < 0.", en: "Work done by the object: A > 0; heat given out: Q < 0." }
          ],
          dung: 1,
          giai: { vi: "Năng lượng vật nhận vào (công hoặc nhiệt) mang dấu dương.", en: "Energy the object takes in (work or heat) is positive." }
        } },
        { hoi: {
          cau: { vi: "Bài 5. Nước và rượu có thể tích bằng nhau nhận nhiệt lượng Q₁ và Q₂. Khối lượng riêng: nước 1 000 kg/m³, rượu 800 kg/m³; nhiệt dung riêng: nước 4 200 J/kg.K, rượu 2 500 J/kg.K. Để độ tăng nhiệt độ bằng nhau thì", en: "Problem 5. Equal volumes of water and alcohol take in heat Q₁ and Q₂. Densities: water 1 000 kg/m³, alcohol 800 kg/m³; c: water 4 200 J/kg·K, alcohol 2 500 J/kg·K. For the same temperature rise" },
          chon: [
            { vi: "Q₁ = Q₂.", en: "Q₁ = Q₂." },
            { vi: "Q₁ = 1,25Q₂.", en: "Q₁ = 1.25Q₂." },
            { vi: "Q₁ = 1,68Q₂.", en: "Q₁ = 1.68Q₂." },
            { vi: "Q₁ = 2,10Q₂.", en: "Q₁ = 2.10Q₂." }
          ],
          dung: 3,
          giai: { vi: "m = ρV; Q₁/Q₂ = (ρ₁c₁)/(ρ₂c₂) = (1 000 · 4 200)/(800 · 2 500) = 2,10.", en: "m = ρV; Q₁/Q₂ = (ρ₁c₁)/(ρ₂c₂) = (1 000 × 4 200)/(800 × 2 500) = 2.10." }
        } }
      ],
      giang: [
        ["Energy in is positive. Energy out is negative.", "Năng lượng vào mang dấu dương. Năng lượng ra mang dấu âm."],
        ["In problem 5, the volumes are equal, not the masses.", "Ở bài 5, thể tích bằng nhau chứ không phải khối lượng."]
      ],
      hoiGV: [["In problem 5, which wrong answer do you get if you forget the densities?", "Ở bài 5, nếu quên khối lượng riêng thì ra đáp án sai nào?", "Q₁ = 1.68Q₂ (4 200/2 500)."]],
      lenh: [["Explain your answer to your group before you roll the dice.", "Giải thích đáp án cho nhóm trước khi gieo xúc xắc."]],
      tu: [["density", "/ˈdensəti/", "khối lượng riêng"], ["volume", "/ˈvɒljuːm/", "thể tích"]],
      meo: "Theo PowerPoint KGV, Phiếu học tập Bài 4, 5 (hệ số 4, 5). Đã tính lại Bài 5: 4,2·10⁶ / 2·10⁶ = 2,10 → D. Phương án C (1,68) là “bẫy” khi quên khối lượng riêng."
    },

    /* ===== 10. Năng lực số 5.2.NC1b: bảng tính ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · Năng lực số 5.2.NC1b", en: "Period 1 · Digital skills 5.2.NC1b" },
      tieu: { vi: "Hoạt động số: giải bài toán nhiệt bằng bảng tính", en: "Digital task: solving heat problems with a spreadsheet" },
      khoi: [
        { bang: {
          dau: [{ vi: "Cột", en: "Column" }, { vi: "A: Giai đoạn", en: "A: Stage" }, { vi: "B: m (kg)", en: "B: m (kg)" }, { vi: "C: c hoặc λ, L", en: "C: c or λ, L" }, { vi: "D: ΔT (K)", en: "D: ΔT (K)" }, { vi: "E: Q (J)", en: "E: Q (J)" }],
          hang: [
            [{ vi: "Hàng 2", en: "Row 2" }, { vi: "Làm nóng", en: "Warming" }, { vi: "…", en: "…" }, { vi: "c", en: "c" }, { vi: "…", en: "…" }, { vi: "`=B2*C2*D2`", en: "`=B2*C2*D2`" }],
            [{ vi: "Hàng 3", en: "Row 3" }, { vi: "Chuyển thể", en: "Change of state" }, { vi: "…", en: "…" }, { vi: "λ hoặc L", en: "λ or L" }, { vi: "–", en: "–" }, { vi: "`=B3*C3`", en: "`=B3*C3`" }],
            [{ vi: "Hàng 4", en: "Row 4" }, { vi: "Tổng", en: "Total" }, { vi: "–", en: "–" }, { vi: "–", en: "–" }, { vi: "–", en: "–" }, { vi: "`=SUM(E2:E3)`", en: "`=SUM(E2:E3)`" }]
          ]
        } },
        { ds: [
          { vi: "Lập bảng một lần, dùng lại cho mọi bài nhiều giai đoạn: chỉ thay số ở cột B, C, D.", en: "Build the table once and reuse it for any multi-step problem: just change the numbers in columns B, C, D." },
          { vi: "**Thử “Nếu… thì…”:** với Bài 3, nhập m₁ vào một ô, tính Q₁ và Q₂; thay m₁ đến khi Q₁ = Q₂ → kiểm tra m₁ = 10 kg.", en: "**Try “what if”:** for Problem 3, type m₁ in a cell and calculate Q₁ and Q₂; change m₁ until Q₁ = Q₂ → check that m₁ = 10 kg." },
          { vi: "Không có máy tính: dùng máy tính cầm tay ở chế độ giải phương trình (SOLVE) hoặc lập bảng trên giấy.", en: "No computers? Use the equation-solving mode of your calculator (SOLVE) or make the table on paper." }
        ] }
      ],
      giang: [
        ["A spreadsheet can do the same calculation many times. You only change the numbers.", "Bảng tính có thể tính lặp lại nhiều lần. Em chỉ cần thay số."],
        ["Try different values and watch how Q changes.", "Thử các giá trị khác nhau và xem Q thay đổi thế nào."]
      ],
      hoiGV: [["Why is the ΔT cell empty for a change of state?", "Vì sao ô ΔT để trống khi chuyển thể?", "The temperature does not change while melting or boiling (nhiệt độ không đổi khi nóng chảy, sôi)."]],
      lenh: [["Type the formulas carefully. Start each formula with an equals sign.", "Gõ công thức cẩn thận. Mỗi công thức bắt đầu bằng dấu bằng."]],
      tu: [["cell", "/sel/", "ô (bảng tính)"], ["row", "/rəʊ/", "hàng"], ["column", "/ˈkɒləm/", "cột"]],
      meo: "Hoạt động cho năng lực số 5.2.NC1b (Phụ lục I/III): dùng phần mềm tính nhiệt lượng trong bài toán nhiều giai đoạn. Bảng tính tiếng Việt có thể dùng dấu “;” trong hàm. Học sinh khá có thể dùng Goal Seek (Tìm mục tiêu) cho Bài 3."
    },

    /* ===== 11. Luyện tập: trắc nghiệm ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Luyện tập", en: "Period 2 · Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Gọi x, y, z lần lượt là khoảng cách trung bình giữa các phân tử của một chất ở thể rắn, lỏng, khí. Hệ thức đúng là", en: "1. x, y, z are the average distances between particles of a substance as a solid, a liquid and a gas. Which is correct?" },
          chon: [{ vi: "z < y < x", en: "z < y < x" }, { vi: "x < y < z", en: "x < y < z" }, { vi: "y < x < z", en: "y < x < z" }, { vi: "x < z < y", en: "x < z < y" }],
          dung: 1,
          giai: { vi: "Phân tử chất rắn gần nhau nhất, chất khí xa nhau nhất.", en: "Particles are closest in a solid and farthest apart in a gas." }
        } },
        { hoi: {
          cau: { vi: "2. Vật ở thể lỏng có đặc điểm", en: "2. A liquid" },
          chon: [
            { vi: "có thể tích và hình dạng riêng, khó nén.", en: "has its own volume and shape, and is hard to compress." },
            { vi: "có thể tích và hình dạng riêng, dễ nén.", en: "has its own volume and shape, and is easy to compress." },
            { vi: "có thể tích riêng nhưng không có hình dạng riêng, khó nén.", en: "has its own volume but no fixed shape, and is hard to compress." },
            { vi: "có thể tích riêng nhưng không có hình dạng riêng, dễ nén.", en: "has its own volume but no fixed shape, and is easy to compress." }
          ],
          dung: 2,
          giai: { vi: "Chất lỏng có thể tích riêng, có hình dạng của bình chứa, rất khó nén.", en: "A liquid has its own volume, takes the shape of its container and is very hard to compress." }
        } },
        { hoi: {
          cau: { vi: "3. Sự hoá hơi có thể xảy ra dưới hình thức", en: "3. Vaporization can happen as" },
          chon: [{ vi: "bay hơi và nóng chảy.", en: "evaporation and melting." }, { vi: "bay hơi và sôi.", en: "evaporation and boiling." }, { vi: "sôi và đông đặc.", en: "boiling and freezing." }, { vi: "nóng chảy và thăng hoa.", en: "melting and sublimation." }],
          dung: 1,
          giai: { vi: "Hai hình thức hoá hơi: bay hơi (ở mặt thoáng) và sôi.", en: "Two kinds of vaporization: evaporation (at the surface) and boiling." }
        } },
        { hoi: {
          cau: { vi: "4. Một vật được làm lạnh từ 50 °C xuống 0 °C. Theo thang Kelvin, nhiệt độ của vật đã giảm đi", en: "4. An object is cooled from 50 °C to 0 °C. On the Kelvin scale, its temperature falls by" },
          chon: [{ vi: "273 K.", en: "273 K." }, { vi: "136,5 K.", en: "136.5 K." }, { vi: "32 K.", en: "32 K." }, { vi: "50 K.", en: "50 K." }],
          dung: 3,
          giai: { vi: "ΔT (K) = Δt (°C): từ 323 K xuống 273 K, giảm 50 K.", en: "ΔT (K) = Δt (°C): from 323 K to 273 K, a fall of 50 K." }
        } }
      ],
      giang: [["Read each question carefully and choose one answer.", "Đọc kĩ từng câu và chọn một đáp án."]],
      hoiGV: [["In question 4, why is the answer not 273 K?", "Ở câu 4, vì sao đáp án không phải 273 K?", "A change of 1 °C equals a change of 1 K (độ chênh 1 °C bằng độ chênh 1 K)."]],
      lenh: [["Show your answer cards on three: one, two, three!", "Giơ thẻ đáp án khi thầy/cô đếm đến ba: một, hai, ba!"]],
      tu: [["sublimation", "/ˌsʌblɪˈmeɪʃn/", "sự thăng hoa"], ["average distance", "/ˈævərɪdʒ ˈdɪstəns/", "khoảng cách trung bình"]],
      meo: "Theo PowerPoint KGV, Luyện tập Phần 1, Câu 1, 2, 3, 7. LƯU Ý: KGV đánh dấu Câu 7 đáp án “136,5 K” là sai; đáp án đúng 50 K (đã sửa)."
    },

    /* ===== 12. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Luyện tập", en: "Period 2 · Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Hệ thức mô tả quá trình vật vừa nhận nhiệt lượng, vừa nhận công là ΔU = A + Q với", en: "For an object that takes in heat and has work done on it, ΔU = A + Q with" },
              chon: ["Q > 0, A < 0", "Q < 0, A < 0", "Q < 0, A > 0", "Q > 0, A > 0"], dung: 3,
              dap: { vi: "Q > 0 và A > 0.", en: "Q > 0 and A > 0." } },
            { cau: { vi: "Theo định luật I, độ biến thiên nội năng của vật bằng tổng", en: "By the first law, the change in internal energy equals the sum of" },
              chon: ["công, động năng, thế năng / work, KE, PE", "động năng và thế năng / KE and PE", "động năng và nhiệt lượng / KE and heat", "công và nhiệt lượng vật nhận được / work and heat received"], dung: 3,
              dap: { vi: "Công và nhiệt lượng mà vật nhận được.", en: "The work and the heat the object receives." } },
            { cau: { vi: "Cung cấp 3,5 J cho khí trong xi-lanh nằm ngang; khí đẩy pit-tông đi 5 cm, ma sát 30 N, pit-tông chuyển động đều. ΔU của khí là", en: "3.5 J is given to a gas in a horizontal cylinder; it pushes the piston 5 cm against 30 N of friction at constant speed. ΔU of the gas is" },
              chon: ["5 J", "2 J", "1,5 J / 1.5 J", "3,5 J / 3.5 J"], dung: 1,
              dap: { vi: "A = −30 · 0,05 = −1,5 J; ΔU = 3,5 − 1,5 = 2 J.", en: "A = −30 × 0.05 = −1.5 J; ΔU = 3.5 − 1.5 = 2 J." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "Viên đạn chì 3 g bay với tốc độ 240 m/s cắm vào tường gỗ; 50% công cản dùng làm nóng đạn; c_chì = 127 J/kg.K. Nhiệt độ đạn tăng thêm khoảng", en: "A 3 g lead bullet at 240 m/s hits a wooden wall; 50% of the work goes into heating the bullet; c of lead = 127 J/kg·K. Its temperature rises by about" },
              chon: ["113 K", "226 K", "96 K", "56,5 K / 56.5 K"], dung: 0,
              dap: { vi: "W_đ = ½ · 0,003 · 240² = 86,4 J; Q = 43,2 J; ΔT = 43,2/(0,003 · 127) ≈ 113 K.", en: "KE = ½ × 0.003 × 240² = 86.4 J; Q = 43.2 J; ΔT = 43.2/(0.003 × 127) ≈ 113 K." } },
            { cau: { vi: "Nhiệt hoá hơi riêng của rượu là 8,57·10⁵ J/kg. Nhiệt lượng làm 1 kg rượu ở 78 °C hoá hơi hoàn toàn là", en: "L of alcohol is 8.57×10⁵ J/kg. The heat to vaporize 1 kg of alcohol at 78 °C completely is" },
              chon: ["8,57·10⁵ J / 8.57×10⁵ J", "4,95·10⁵ J / 4.95×10⁵ J", "1,65·10⁵ J / 1.65×10⁵ J", "9,9·10⁵ J / 9.9×10⁵ J"], dung: 0,
              dap: { vi: "Q = Lm = 8,57·10⁵ · 1 = 8,57·10⁵ J.", en: "Q = Lm = 8.57×10⁵ × 1 = 8.57×10⁵ J." } },
            { cau: { vi: "Ở 27 °C, phân tử hydrogen (khối lượng 33,6·10⁻²⁸ kg) có tốc độ trung bình khoảng 1 900 m/s. Động năng trung bình của 10²¹ phân tử là", en: "At 27 °C, hydrogen molecules (mass 33.6×10⁻²⁸ kg) move at about 1 900 m/s on average. The average kinetic energy of 10²¹ molecules is" },
              chon: ["3,36 J / 3.36 J", "6,06 J / 6.06 J", "3,06 J / 3.06 J", "6,33 J / 6.33 J"], dung: 1,
              dap: { vi: "10²¹ · ½ · 33,6·10⁻²⁸ · 1 900² ≈ 6,06 J.", en: "10²¹ × ½ × 33.6×10⁻²⁸ × 1 900² ≈ 6.06 J." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Độ biến thiên nội năng bằng tổng công và nhiệt lượng mà vật nhận được.”", en: "Read aloud in English: the first law of thermodynamics." },
              dap: { vi: "“The change in internal energy equals the work done on the object plus the heat it receives.”", en: "“The change in internal energy equals the work done on the object plus the heat it receives.”" } }
          ]
        } }
      ],
      giang: [["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", "“We choose box number three.” (Đội em chọn hộp số 3.)"], ["How do you find the work done by the gas in box 3?", "Ở hộp 3, tính công khí thực hiện thế nào?", "A = −F·s = −30 × 0.05 = −1.5 J (công âm vì khí thực hiện công)."]],
      lenh: [["You have thirty seconds for a calculation box.", "Hộp có tính toán được ba mươi giây."]],
      tu: [["bullet", "/ˈbʊlɪt/", "viên đạn"], ["kinetic energy", "/kɪˈnetɪk ˈenədʒi/", "động năng"]],
      meo: "Theo PowerPoint KGV, Luyện tập Phần 1, Câu 4, 5, 6, 8, 9, 10. Đã tính lại: 2 J; 86,4 J → 113,4 K; 6,065 J."
    },

    /* ===== 13. Luyện tập: đúng/sai ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập", en: "Period 2 · Exercises" },
      tieu: { vi: "Luyện tập: Đúng hay sai?", en: "Exercises: True or false?" },
      khoi: [
        { p: { vi: "**Câu 1–4:** Cung cấp 1,5 J cho khí trong xi-lanh nằm ngang; khí đẩy pit-tông đi 6 cm; ma sát 20 N; tiết diện pit-tông 1 cm²; pit-tông chuyển động đều (bỏ qua áp suất khí quyển). **Câu 5–6:** Dùng tay cọ xát miếng kim loại vào sàn nhà, miếng kim loại nóng lên.", en: "**Statements 1–4:** 1.5 J is given to a gas in a horizontal cylinder; it pushes the piston 6 cm; friction 20 N; piston area 1 cm²; constant speed (ignore the air pressure outside). **Statements 5–6:** You rub a metal piece on the floor and it gets warm." } },
        { troChoi: {
          loai: "dungSai", giay: 25,
          cau: [
            { vi: "Công khối khí thực hiện là 1,2 J.", en: "The work done by the gas is 1.2 J.", dung: true,
              giai: { vi: "Đúng: A = 20 · 0,06 = 1,2 J.", en: "True: A = 20 × 0.06 = 1.2 J." } },
            { vi: "Độ biến thiên nội năng của khối khí là 0,5 J.", en: "The change in internal energy of the gas is 0.5 J.", dung: false,
              giai: { vi: "Sai: ΔU = 1,5 − 1,2 = 0,3 J.", en: "False: ΔU = 1.5 − 1.2 = 0.3 J." } },
            { vi: "Trong quá trình dãn nở, áp suất của khí là 2·10⁵ Pa.", en: "While expanding, the gas pressure is 2×10⁵ Pa.", dung: true,
              giai: { vi: "Đúng: p = F/S = 20/10⁻⁴ = 2·10⁵ Pa.", en: "True: p = F/S = 20/10⁻⁴ = 2×10⁵ Pa." } },
            { vi: "Thể tích khí trong xi-lanh tăng 6 lít.", en: "The gas volume increases by 6 litres.", dung: false,
              giai: { vi: "Sai: ΔV = S·s = 10⁻⁴ · 0,06 = 6·10⁻⁶ m³ = 6 mL.", en: "False: ΔV = S·s = 10⁻⁴ × 0.06 = 6×10⁻⁶ m³ = 6 mL." } },
            { vi: "Ta đã làm thay đổi nội năng của miếng kim loại bằng cách truyền nhiệt.", en: "We changed the metal's internal energy by heat transfer.", dung: false,
              giai: { vi: "Sai: bằng cách thực hiện công (cọ xát); nội năng tăng.", en: "False: by doing work (rubbing); the internal energy increases." } },
            { vi: "Khi cọ xát đủ lâu có thể tạo ra lửa (như cách người xưa tạo lửa).", en: "Rubbing long enough can make fire (as people did long ago).", dung: true,
              giai: { vi: "Đúng: công của lực ma sát làm nội năng, nhiệt độ tăng mạnh.", en: "True: the work against friction raises the internal energy and the temperature a lot." } }
          ]
        } }
      ],
      giang: [["Calculate first, then decide: true or false?", "Tính trước rồi quyết định: đúng hay sai?"]],
      hoiGV: [["How many cubic metres are there in one litre?", "Một lít bằng bao nhiêu mét khối?", "10⁻³ m³."]],
      lenh: [["You have twenty-five seconds for each statement.", "Mỗi câu có hai mươi lăm giây."]],
      tu: [["cross-sectional area", "/ˌkrɒs ˈsekʃənl ˈeəriə/", "diện tích tiết diện"], ["rub", "/rʌb/", "cọ xát"]],
      meo: "Theo PowerPoint KGV, Luyện tập Phần 2 (đúng/sai): Câu 1 (Đ – S – Đ – S) và Câu 2 (bỏ ý “nội năng giảm” – S và ý “có ma sát” – Đ cho gọn). Đã tính lại: 1,2 J; 0,3 J; 2·10⁵ Pa; 6 mL."
    },

    /* ===== 14. Vận dụng: Bài 3 SGK ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · Vận dụng", en: "Period 2 · Application" },
      tieu: { vi: "Vận dụng – Bài 3 (SGK tr.32): túi trà lọc trong nước nóng và nước nguội", en: "Application – Problem 3 (textbook page 32): tea bags in hot and cold water" },
      khoi: [
        { p: { vi: "Thả nhẹ hai túi trà lọc giống nhau, một túi vào cốc nước nguội, một túi vào cốc nước nóng, để các túi nằm yên ở đáy cốc. Quan sát và dùng mô hình động học phân tử để giải thích.", en: "Gently put two identical tea bags at the bottom of two glasses, one with cold water and one with hot water. Observe and explain with the kinetic model of matter." } },
        { cot: [
          [
            { p: { vi: "**Hiện tượng:** trà ở hai cốc đều tan dần, nước có màu trà; ở cốc nước nóng trà tan **nhanh hơn**.", en: "**Observation:** the tea spreads in both glasses and colours the water; it spreads **faster** in the hot water." } }
          ],
          [
            { p: { vi: "**Giải thích:** phân tử nước chuyển động hỗn loạn, va chạm vào các hạt trà, làm các phân tử trà tách ra và xen vào khoảng cách giữa các phân tử nước. Nước nóng: phân tử chuyển động nhanh hơn (động năng lớn hơn) → va chạm mạnh hơn → trà tan nhanh hơn.", en: "**Explanation:** water molecules move randomly and hit the tea particles, so tea molecules separate and move into the gaps between water molecules. In hot water the molecules move faster (more kinetic energy) → stronger collisions → the tea spreads faster." } }
          ]
        ] }
      ],
      giang: [
        ["Which glass turns brown first? The hot one.", "Cốc nào chuyển màu trước? Cốc nước nóng."],
        ["Hot water molecules move faster, so the tea spreads faster.", "Phân tử nước nóng chuyển động nhanh hơn nên trà lan nhanh hơn."]
      ],
      hoiGV: [["Why must the tea bags lie still?", "Vì sao túi trà phải nằm yên?", "So that only molecular motion spreads the tea, not stirring (để chỉ có chuyển động phân tử làm trà lan, không do khuấy)."]],
      lenh: [["Explain it to your partner in English in two sentences.", "Giải thích cho bạn bằng hai câu tiếng Anh."]],
      tu: [["tea bag", "/ˈtiː bæɡ/", "túi trà lọc"], ["spread", "/spred/", "lan ra"], ["random motion", "/ˈrændəm ˈməʊʃn/", "chuyển động hỗn loạn"]],
      meo: "Theo PowerPoint KGV, “Vận dụng – Bài 3 (SGK tr.32)” (hiện tượng và giải thích). Bài tập định tính về cấu trúc chất; có thể làm nhanh tại lớp nếu có hai cốc và trà túi lọc."
    },

    /* ===== 15. Vận dụng: Bài 4 SGK ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Vận dụng", en: "Period 2 · Application" },
      tieu: { vi: "Vận dụng – Bài 4 (SGK tr.32): ấm điện 1 000 W", en: "Application – Problem 4 (textbook page 32): a 1 000 W kettle" },
      khoi: [
        { p: { vi: "Ấm điện công suất 1 000 W đun 300 g nước từ 20 °C đến khi sôi (áp suất tiêu chuẩn). a) Tính thời gian đun. Vì sao kết quả chỉ gần đúng? b) Nếu để nước sôi thêm 2 phút thì lượng nước còn lại là bao nhiêu? (c = 4,2·10³ J/kg.K; L = 2,26·10⁶ J/kg)", en: "A 1 000 W kettle heats 300 g of water from 20 °C to boiling (standard pressure). a) Find the heating time. Why is the result only approximate? b) If the water boils for 2 more minutes, how much water is left? (c = 4.2×10³ J/kg·K; L = 2.26×10⁶ J/kg)" } },
        { cot: [
          [ { ds: [
            { vi: "a) Q = mcΔT = 0,3 · 4 200 · 80 = 100 800 J → t = Q/P = 100 800/1 000 ≈ **101 s**.", en: "a) Q = mcΔT = 0.3 × 4 200 × 80 = 100 800 J → t = Q/P = 100 800/1 000 ≈ **101 s**." },
            { vi: "Gần đúng vì bỏ qua nhiệt toả ra môi trường, nhiệt làm nóng ấm, và coi áp suất đúng bằng áp suất tiêu chuẩn.", en: "Approximate because we ignore heat lost to the surroundings and to the kettle, and assume exactly standard pressure." },
            { vi: "b) Thêm 2 phút: Q′ = 1 000 · 120 = 120 000 J → m_hơi = Q′/L = 120 000/2,26·10⁶ ≈ 0,053 kg = 53 g.", en: "b) 2 more minutes: Q′ = 1 000 × 120 = 120 000 J → m_steam = Q′/L = 120 000/2.26×10⁶ ≈ 0.053 kg = 53 g." },
            { vi: "Nước còn lại ≈ 300 − 53 = **247 g**.", en: "Water left ≈ 300 − 53 = **247 g**." }
          ], so: true } ],
          [ { hinh: "vl12-bai07/do-thi-dun-nuoc.svg", w: 800, h: 350,
              alt: "Đồ thị nhiệt độ theo thời gian: nước nóng từ 20 °C lên 100 °C trong khoảng 101 s (Q₁ = 100 800 J), rồi sôi ở 100 °C thêm 120 s (Q₂ = 120 000 J)",
              chu: { vi: "Hai giai đoạn: nóng lên (Q = mcΔT) rồi sôi ở nhiệt độ không đổi (Q = Lm). Bỏ qua hao phí.", en: "Two stages: warming (Q = mcΔT), then boiling at constant temperature (Q = Lm). Heat losses ignored." } } ]
        ] }
      ],
      giang: [
        ["First the water warms to 100 degrees. Then some of it turns into steam.", "Đầu tiên nước nóng lên tới 100 độ. Sau đó một phần hoá hơi."],
        ["Real kettles lose some heat, so the real time is longer.", "Ấm thật có hao phí nhiệt nên thời gian thật dài hơn."]
      ],
      hoiGV: [["Is the real heating time longer or shorter than 101 s?", "Thời gian đun thực tế dài hay ngắn hơn 101 s?", "Longer, because of heat loss (dài hơn vì hao phí nhiệt)."], ["Look at the graph. Why is the line flat after 101 s?", "Nhìn đồ thị. Vì sao sau 101 s đường đồ thị nằm ngang?", "While water boils, the heat changes its state, not its temperature (khi sôi, nhiệt dùng để chuyển thể, nhiệt độ không đổi)."]],
      lenh: [["Solve part b on your own, then compare with your partner.", "Tự giải ý b rồi so với bạn."]],
      tu: [["approximate", "/əˈprɒksɪmət/", "gần đúng"], ["surroundings", "/səˈraʊndɪŋz/", "môi trường xung quanh"]],
      meo: "Theo PowerPoint KGV, “Bài 4 (SGK tr.32)”; KGV mất công thức và đáp số → đã viết lại và tính lại: 100,8 s; 0,0531 kg; còn 246,9 g (khớp lời giải SGK trên vietjack.com: 100,8 s; còn 247 g). SGK ghi thời gian là t; ở đây viết t = Q/P với P là công suất. Đồ thị nhiệt độ – thời gian tự vẽ (rà soát 13/12/2026).",
    },

    /* ===== 16. Vận dụng: Bài 5 SGK ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · Vận dụng", en: "Period 2 · Application" },
      tieu: { vi: "Vận dụng – Bài 5 (SGK tr.32): bếp điện và ấm nhôm", en: "Application – Problem 5 (textbook page 32): an electric hob and an aluminium kettle" },
      khoi: [
        { p: { vi: "Bếp điện đun ấm nhôm 600 g đựng 1,5 lít nước ở 20 °C. Sau 35 phút, 20% lượng nước hoá hơi ở 100 °C. Chỉ 75% nhiệt lượng bếp toả ra dùng để đun ấm nước. Tính nhiệt lượng trung bình bếp cung cấp mỗi giây. (c_nhôm = 880 J/kg.K; c_nước = 4 200 J/kg.K; L = 2,26·10⁶ J/kg; 1 kg/lít)", en: "An electric hob heats a 600 g aluminium kettle with 1.5 litres of water at 20 °C. After 35 minutes, 20% of the water has vaporized at 100 °C. Only 75% of the hob's heat goes into the kettle and water. Find the average heat the hob gives out per second. (c of aluminium = 880 J/kg·K; c of water = 4 200 J/kg·K; L = 2.26×10⁶ J/kg; 1 kg/litre)" } },
        { ds: [
          { vi: "Ấm nhôm nóng lên: Q₁ = 0,6 · 880 · 80 = 42 240 J.", en: "Kettle warms up: Q₁ = 0.6 × 880 × 80 = 42 240 J." },
          { vi: "Nước nóng lên đến 100 °C: Q₂ = 1,5 · 4 200 · 80 = 504 000 J.", en: "Water warms to 100 °C: Q₂ = 1.5 × 4 200 × 80 = 504 000 J." },
          { vi: "20% nước hoá hơi (0,3 kg): Q₃ = 0,3 · 2,26·10⁶ = 678 000 J.", en: "20% of the water vaporizes (0.3 kg): Q₃ = 0.3 × 2.26×10⁶ = 678 000 J." },
          { vi: "Có ích: Q = Q₁ + Q₂ + Q₃ = 1 224 240 J → bếp toả: Q_bếp = Q/0,75 = 1 632 320 J.", en: "Useful: Q = Q₁ + Q₂ + Q₃ = 1 224 240 J → hob gives out: Q_hob = Q/0.75 = 1 632 320 J." },
          { vi: "Mỗi giây: 1 632 320 / (35 · 60) ≈ **777 J/s** (≈ 777 W).", en: "Per second: 1 632 320 / (35 × 60) ≈ **777 J/s** (≈ 777 W)." }
        ], so: true }
      ],
      giang: [
        ["There are three stages: the kettle warms, the water warms, some water boils away.", "Có ba giai đoạn: ấm nóng lên, nước nóng lên, một phần nước hoá hơi."],
        ["Add them up. Then remember: only 75% of the hob's heat is useful.", "Cộng lại. Rồi nhớ: chỉ 75% nhiệt của bếp là có ích."]
      ],
      hoiGV: [
        ["Which stage needs the most heat?", "Giai đoạn nào cần nhiều nhiệt nhất?", "Vaporizing: 678 000 J (hoá hơi)."],
        ["How much heat is wasted?", "Bao nhiêu nhiệt bị hao phí?", "1 632 320 − 1 224 240 = 408 080 J."]
      ],
      lenh: [["Each member calculates one stage. Then add your results together.", "Mỗi bạn tính một giai đoạn. Rồi cộng kết quả lại."]],
      tu: [["hob", "/hɒb/", "bếp (điện)"], ["aluminium", "/ˌæljəˈmɪniəm/", "nhôm"], ["stage", "/steɪdʒ/", "giai đoạn"], ["wasted", "/ˈweɪstɪd/", "bị hao phí"]],
      meo: "Theo PowerPoint KGV, “Bài 5 (SGK tr.32)”; KGV mất công thức → đã viết lại và tính lại: 42 240 + 504 000 + 678 000 = 1 224 240 J; /0,75 = 1 632 320 J; /2 100 s = 777,3 J/s. Đáp số 777,3 J/s khớp lời giải SGK trên vietjack.com. Lưu ý: đề SGK ghi “nhiệt lượng bếp cung cấp cho ấm nước mỗi giây, biết chỉ 75% nhiệt lượng bếp toả ra dùng để đun”; lời giải phổ biến hiểu là nhiệt lượng bếp toả ra mỗi giây (777 J/s); nếu hiểu là phần ấm nước nhận được thì là 583 J/s – thầy chọn cách hiểu thống nhất với lớp. Bài này dùng tiếp cho hoạt động AI (slide 18, 19)."
    },

    /* ===== 17. Góc thí nghiệm: mô phỏng và video thật (thêm, rà soát 13/12/2026) ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment corner" },
      tieu: { vi: "Kiểm chứng: đun nóng nước (mô phỏng) và túi trà trong nước nóng, nước lạnh (video thật)", en: "Check it: heating water (simulation) and tea bags in hot and cold water (real video)" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Các dạng năng lượng và sự chuyển hoá (PhET)", en: "Energy Forms and Changes (PhET)" },
              url: "https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
              kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Energy Forms and Changes”",
              ds: [
                { vi: "Chọn màn hình Intro; đặt cốc nước lên bếp, kéo một nhiệt kế vào cốc, bật “Energy Symbols”.", en: "Choose the Intro screen. Put the beaker of water on a burner, drag a thermometer into it and tick Energy Symbols." },
                { vi: "Dự đoán: kéo cần bếp lên “Heat”, nhiệt độ nước thay đổi thế nào? Đến 100 °C thì sao?", en: "Predict: when you move the burner to Heat, how does the water temperature change? What happens at 100 °C?" },
                { vi: "Quan sát: nhiệt độ tăng dần rồi dừng ở 100 °C, nước sôi và có hơi nước bay lên (khớp đồ thị slide 15).", en: "Observe: the temperature rises, then stays at 100 °C while the water boils and steam rises (like the graph on slide 15)." },
                { vi: "So sánh: đun cùng lượng dầu ô liu – dầu nóng nhanh hơn vì nhiệt dung riêng nhỏ hơn.", en: "Compare: heat the olive oil – it warms up faster because its specific heat capacity is smaller." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Túi trà trong nước nóng và nước lạnh (video thật)", en: "Tea bags in hot and cold water (real video)" },
              yt: "DBRX9pu7Nhs",
              nguon: "YouTube – kênh ISLE Physics, miễn phí",
              kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Teabags in hot and cold water: Observational experiment”, kênh ISLE Physics",
              ds: [
                { vi: "Trước khi xem: dự đoán cốc nào đổi màu nhanh hơn (Bài 3 SGK tr.32).", en: "Before watching: predict which glass changes colour faster (Problem 3, page 32)." },
                { vi: "Quan sát: trà lan nhanh hơn trong nước nóng.", en: "Observe: the tea spreads faster in the hot water." },
                { vi: "Kết luận: nhiệt độ càng cao, phân tử chuyển động hỗn loạn càng nhanh → khuếch tán càng nhanh.", en: "Conclude: the higher the temperature, the faster the random motion of the molecules, so the tea spreads faster." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's check two of today's problems with a simulation and a real video.", "Chúng ta kiểm chứng hai bài hôm nay bằng một mô phỏng và một video thật."],
        ["Heat the water and watch the thermometer. At one hundred degrees, the temperature stops rising.", "Đun nước và quan sát nhiệt kế. Đến 100 độ, nhiệt độ ngừng tăng."],
        ["Now heat the olive oil. It warms up faster, because its specific heat capacity is smaller.", "Giờ đun dầu ô liu. Dầu nóng nhanh hơn vì nhiệt dung riêng nhỏ hơn."],
        ["In the video, watch the two tea bags. Which glass turns brown first?", "Trong video, quan sát hai túi trà. Cốc nào chuyển màu nâu trước?"]
      ],
      hoiGV: [
        ["Why does the temperature stay at 100 °C while the water boils?", "Vì sao nhiệt độ giữ ở 100 °C khi nước sôi?", "The heat is used to change water into steam: Q = Lm (nhiệt dùng để hoá hơi: Q = Lm)."],
        ["Same mass, same heat: which warms up more, water or oil? Why?", "Cùng khối lượng, cùng nhiệt lượng: nước hay dầu nóng lên nhiều hơn? Vì sao?", "Oil, because its c is smaller: ΔT = Q/(mc) (dầu, vì c nhỏ hơn)."],
        ["Why does the tea spread faster in hot water?", "Vì sao trà lan nhanh hơn trong nước nóng?", "Hot water molecules move faster (phân tử nước nóng chuyển động nhanh hơn)."]
      ],
      lenh: [
        ["Write your prediction first.", "Ghi dự đoán trước."],
        ["Watch the thermometer, not the flame.", "Nhìn nhiệt kế, đừng chỉ nhìn ngọn lửa."]
      ],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["beaker", "/ˈbiːkə(r)/", "cốc thí nghiệm"], ["burner", "/ˈbɜːnə(r)/", "bếp, đèn đốt"], ["diffusion", "/dɪˈfjuːʒn/", "sự khuếch tán"]],
      meo: "Slide thêm (rà soát 13/12/2026) để kiểm chứng Bài 3, 4 SGK tr.32. Cần mạng: mô phỏng PhET bấm “↗ Mở tab mới” hoặc mở ngay trên slide; video bấm “▶ Mở ngay trên slide”. Không có mạng: làm thật Bài 3 với hai cốc nước nóng, nguội và hai túi trà (rất dễ) và dùng đồ thị slide 15. Mô phỏng chỉ định tính (không đo được Q chính xác). Thiếu giờ: chỉ chiếu đoạn đầu video.",
      them: true
    },

    /* ===== 18. AI – NLc: cải tiến prompt ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · AI – NLc", en: "Period 2 · AI – NLc" },
      tieu: { vi: "Hoạt động AI: cải tiến câu lệnh để chatbot kiểm chứng lời giải", en: "AI task: improve your prompt so a chatbot checks the solution" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Câu lệnh 1 (sơ sài):** “Giải bài ấm nhôm trên bếp điện.” → chatbot phải tự đoán số liệu, dễ trả lời sai.", en: "**Prompt 1 (too short):** “Solve the aluminium kettle problem.” → the chatbot must guess the data and can easily be wrong." } },
            { p: { vi: "**Câu lệnh 2 (cải tiến):** “Em là học sinh lớp 12. Ấm nhôm 0,6 kg (c = 880 J/kg.K) chứa 1,5 kg nước (c = 4 200 J/kg.K) ở 20 °C; sau 35 phút 20% nước hoá hơi ở 100 °C (L = 2,26·10⁶ J/kg); hiệu suất 75%. Hãy liệt kê từng giai đoạn nhận nhiệt, viết công thức, thay số có đơn vị, rồi tính nhiệt lượng bếp cung cấp mỗi giây. Cuối cùng tự kiểm tra lại đơn vị và kết quả.”", en: "**Prompt 2 (improved):** “I am a Grade 12 student. A 0.6 kg aluminium kettle (c = 880 J/kg·K) holds 1.5 kg of water (c = 4 200 J/kg·K) at 20 °C; after 35 minutes 20% of the water has vaporized at 100 °C (L = 2.26×10⁶ J/kg); efficiency 75%. List each heating stage, write the formula, substitute with units, then find the hob's heat per second. Finally check the units and the result.”" } }
          ],
          [
            { p: { vi: "**Phản biện:** so sánh với lời giải của em (777 J/s). Nếu chatbot cho các kết quả sau, nó đã sai ở đâu?", en: "**Think critically:** compare with your own answer (777 J/s). If the chatbot gives these results, what went wrong?" } },
            { bang: {
              dau: [{ vi: "Kết quả của chatbot", en: "Chatbot result" }, { vi: "Lỗi", en: "Mistake" }],
              hang: [
                [{ vi: "≈ 583 J/s", en: "≈ 583 J/s" }, { vi: "Quên chia cho hiệu suất 75%.", en: "It forgot to divide by the 75% efficiency." }],
                [{ vi: "≈ 750 J/s", en: "≈ 750 J/s" }, { vi: "Quên nhiệt lượng làm nóng ấm nhôm.", en: "It forgot the heat for the aluminium kettle." }],
                [{ vi: "≈ 46 640 J/s", en: "≈ 46 640 J/s" }, { vi: "Chia cho 35 (phút) thay vì 2 100 s.", en: "It divided by 35 (minutes) instead of 2 100 s." }]
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["A short prompt gives a weak answer. Give all the data and ask for steps.", "Câu lệnh ngắn cho câu trả lời kém. Hãy đưa đủ số liệu và yêu cầu từng bước."],
        ["Never copy the chatbot's answer. Compare it with your own solution.", "Đừng chép câu trả lời của chatbot. Hãy so với lời giải của em."]
      ],
      hoiGV: [
        ["What makes prompt 2 better than prompt 1?", "Câu lệnh 2 tốt hơn câu lệnh 1 ở điểm nào?", "Full data with units, clear steps, a self-check (đủ số liệu có đơn vị, yêu cầu từng bước, tự kiểm tra)."],
        ["Who is responsible for the final answer: you or the AI?", "Ai chịu trách nhiệm về đáp án cuối cùng: em hay AI?", "You (em)."]
      ],
      lenh: [["In pairs, write your own prompt 3 to ask the AI to explain the 75% efficiency.", "Theo cặp, viết câu lệnh 3 nhờ AI giải thích ý nghĩa hiệu suất 75%."]],
      tu: [["critical thinking", "/ˈkrɪtɪkl ˈθɪŋkɪŋ/", "tư duy phản biện"], ["substitute", "/ˈsʌbstɪtjuːt/", "thay số"], ["chatbot", "/ˈtʃætbɒt/", "chatbot, trợ lí trò chuyện"]],
      meo: "Hoạt động cho khung 3439 NLc (cải tiến prompt) và mục tiêu AI (Phụ lục I/III). Các kết quả sai là giả định để luyện phản biện; đã tính: 1 224 240/2 100 = 583 J/s; (504 000 + 678 000)/0,75/2 100 = 750,5 J/s; 1 632 320/35 = 46 638 J/s. Không có mạng: giáo viên chiếu sẵn câu trả lời mẫu của chatbot (in hoặc chụp màn hình trước)."
    },

    /* ===== 19. AI – NLa + 3.1.NC1b ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · AI – NLa · 3.1.NC1b", en: "Period 2 · AI – NLa · 3.1.NC1b" },
      tieu: { vi: "AI, hiệu suất nhiệt và tiết kiệm năng lượng", en: "AI, thermal efficiency and saving energy" },
      khoi: [
        { p: { vi: "Ở Bài 5, mỗi lần đun hao phí khoảng **408 080 J** (25%). Trong nhà máy, lò hơi, điều hoà… các hệ thống AI có thể theo dõi nhiệt độ, công suất và tự điều chỉnh để giảm hao phí.", en: "In Problem 5, about **408 080 J** (25%) is wasted each time. In factories, boilers and air conditioners, AI systems can watch temperature and power and adjust themselves to waste less." } },
        { ds: [
          { vi: "**NLa – con người là trung tâm:** Lợi ích: tiết kiệm điện, giảm phát thải, giảm chi phí cho cộng đồng. Cần cân nhắc: an toàn khi AI tự điều khiển thiết bị nhiệt, ai chịu trách nhiệm khi sai, quyền riêng tư dữ liệu sử dụng điện, việc làm của người vận hành.", en: "**NLa – people first:** Benefits: save electricity, cut emissions, lower costs for the community. Think about: safety when AI controls heating equipment, who is responsible for mistakes, privacy of energy-use data, the operators' jobs." },
          { vi: "**3.1.NC1b – infographic:** mỗi nhóm làm một infographic hoặc sơ đồ tư duy số “5 cách tiết kiệm năng lượng khi đun nấu” (đậy nắp, chọn nồi vừa đáy bếp, không đun quá nhiều nước, tắt bếp sớm tận dụng nhiệt dư…), mỗi cách giải thích bằng một công thức của Chương I.", en: "**3.1.NC1b – infographic:** each group makes an infographic or digital mind map “5 ways to save energy when cooking” (use a lid, match the pot to the hob, do not boil too much water, switch off early and use the leftover heat…), explaining each with a Chapter I formula." }
        ] }
      ],
      giang: [
        ["A quarter of the energy was wasted. How can we waste less?", "Một phần tư năng lượng bị lãng phí. Làm sao lãng phí ít hơn?"],
        ["AI can help to save energy, but people must stay in control.", "AI có thể giúp tiết kiệm năng lượng, nhưng con người phải nắm quyền kiểm soát."]
      ],
      hoiGV: [
        ["Why does a lid save energy?", "Vì sao đậy nắp giúp tiết kiệm năng lượng?", "Less water vaporizes and less heat escapes (ít nước hoá hơi, ít nhiệt thoát ra)."],
        ["Should an AI system be allowed to switch off a factory boiler by itself? Why?", "Có nên để AI tự tắt lò hơi nhà máy? Vì sao?", "Only with human checks and safety rules (chỉ khi có người giám sát và quy tắc an toàn)."]
      ],
      lenh: [["Start your infographic in class and finish it at home.", "Bắt đầu infographic ở lớp và hoàn thiện ở nhà."]],
      tu: [["efficiency", "/ɪˈfɪʃnsi/", "hiệu suất"], ["emission", "/iˈmɪʃn/", "sự phát thải"], ["sustainable", "/səˈsteɪnəbl/", "bền vững"]],
      meo: "Hoạt động cho khung 3439 NLa và năng lực số 3.1.NC1b (Phụ lục I/III). Đã tính: 1 632 320 − 1 224 240 = 408 080 J. Không nêu số liệu thống kê tiết kiệm năng lượng cụ thể của AI để tránh số liệu chưa kiểm chứng."
    },

    /* ===== 20. Củng cố: ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ cả chương", en: "Review: Match the chapter words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["internal energy", "nội năng"],
            ["first law of thermodynamics", "định luật I nhiệt động lực học"],
            ["work", "công"],
            ["heat", "nhiệt lượng"],
            ["specific heat capacity", "nhiệt dung riêng"],
            ["specific latent heat of fusion", "nhiệt nóng chảy riêng"],
            ["specific latent heat of vaporization", "nhiệt hoá hơi riêng"],
            ["heat balance", "cân bằng nhiệt"],
            ["efficiency", "hiệu suất"],
            ["prompt", "câu lệnh cho AI"]
          ]
        } }
      ],
      giang: [["Let's review the words of the whole chapter. Match the cards.", "Cùng ôn từ vựng cả chương. Ghép các thẻ."]],
      hoiGV: [["Which three quantities are called “specific”?", "Ba đại lượng nào được gọi là “riêng”?", "c, λ, L."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 21. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Xác định nội năng thay đổi bằng cách nào (công, truyền nhiệt hay cả hai) để chọn công thức: ΔU = A + Q, đúng quy ước dấu.", en: "Decide how the internal energy changes (work, heat or both) to choose the formula ΔU = A + Q, with the right signs." },
          { vi: "Nhiệt lượng: Q = mcΔT (đổi nhiệt độ), Q = λm (nóng chảy), Q = Lm (hoá hơi); bài nhiều giai đoạn thì cộng từng giai đoạn.", en: "Heat: Q = mcΔT (temperature change), Q = λm (melting), Q = Lm (vaporizing); for several stages, add them up." },
          { vi: "Các vật chỉ trao đổi nhiệt với nhau: |Q_toả| = |Q_thu|; có hiệu suất H thì Q_có ích = H·Q_toàn phần.", en: "Objects exchanging heat only with each other: |Q_given out| = |Q_taken in|; with efficiency H, Q_useful = H·Q_total." },
          { vi: "Dùng bảng tính và AI như trợ lí: đưa đủ dữ kiện, yêu cầu từng bước và luôn tự kiểm tra kết quả.", en: "Use spreadsheets and AI as assistants: give full data, ask for steps and always check the result yourself." }
        ] }
      ],
      giang: [["Let's sum up the whole chapter.", "Cùng tổng kết cả chương."]],
      hoiGV: [["What is the first question to ask in any thermal problem?", "Câu hỏi đầu tiên cần đặt ra trong mọi bài nhiệt là gì?", "How does the internal energy change? (Nội năng thay đổi bằng cách nào?)"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Tóm tắt theo PowerPoint KGV (các lưu ý) và trang bài học."
    },

    /* ===== 22. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Xem lại các dạng bài trong buổi học; hoàn thành bài tập trong sách bài tập và đề luyện tập Bài 7 trên trang.", en: "Review the problem types from today; finish the workbook exercises and the Lesson 7 practice test on the website." },
          { vi: "**1.3.NC1b:** hoàn thiện tệp bảng tính “Ôn tập Chương I” (công thức, đơn vị, ví dụ, bảng giá trị c, λ, L).", en: "**1.3.NC1b:** finish your spreadsheet “Chapter I review” (formulas, units, examples, tables of c, λ, L)." },
          { vi: "**3.1.NC1b, NLa:** hoàn thiện infographic “5 cách tiết kiệm năng lượng khi đun nấu” và nộp lên thư mục chung của lớp.", en: "**3.1.NC1b, NLa:** finish the infographic “5 ways to save energy when cooking” and upload it to the class folder." },
          { vi: "**NLc:** viết câu lệnh nhờ chatbot kiểm tra lời giải Bài 4 (SGK tr.32); ghi lại một chỗ chatbot làm đúng và một chỗ em phải sửa.", en: "**NLc:** write a prompt asking a chatbot to check your solution to Problem 4 (page 32); note one thing it did well and one thing you had to correct." },
          { vi: "Chuẩn bị Chương II – Bài 8. Mô hình động học phân tử chất khí.", en: "Prepare Chapter II – Lesson 8. The kinetic molecular model of gases." }
        ], so: true }
      ],
      giang: [["For homework, finish your review spreadsheet and your infographic.", "Bài về nhà: hoàn thiện bảng tính ôn tập và infographic."], ["Next time we start Chapter II: ideal gases.", "Buổi sau ta bắt đầu Chương II: khí lí tưởng."]],
      hoiGV: [["What will you put in your review spreadsheet?", "Em sẽ đưa gì vào bảng tính ôn tập?", "Formulas, units, examples and tables of values (công thức, đơn vị, ví dụ, bảng giá trị)."]],
      lenh: [["Upload your work before the next lesson.", "Nộp bài lên trước buổi học sau."]],
      tu: [["upload", "/ˌʌpˈləʊd/", "tải lên"], ["ideal gas", "/aɪˈdiːəl ɡæs/", "khí lí tưởng"]],
      meo: "Theo PowerPoint KGV, “Hướng dẫn về nhà” (xem lại các dạng bài, SBT, chuẩn bị Chương II – Bài 8). Sản phẩm đáp ứng năng lực số 1.3, 3.1.NC1b và NLc, NLa (Phụ lục I/III)."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 8. Mô hình động học phân tử chất khí.", en: "See you in Lesson 8. The kinetic molecular model of gases." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
