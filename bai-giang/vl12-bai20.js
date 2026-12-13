/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương III. Từ trường – Bài 20. Bài tập về từ trường
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 25–26; yêu cầu cần đạt,
     năng lực số 1.3.NC1b, 5.2.NC1b, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLb.
   - PowerPoint bộ KGV: "VL12_KNTT_C3. Bai 20_bai_tap_vt_truong.pptx" (khởi động vẽ sơ đồ tư duy; "Một số lưu ý khi giải bài tập"
     – định tính, định lượng, thí nghiệm và đồ thị; 30 câu trắc nghiệm luyện tập; câu đúng/sai về máy phát điện; 4 câu Vận dụng SGK
     với Bảng 20.1).
   - PowerPoint bộ PPTVL 12: "BÀI 20 Bài tập TỪ TRƯỜNG.pptx" (fileId 1CNIceuCvcItDxRGypIQYnctlHP7tPp0P): sơ đồ ôn tập, ba phiếu học tập
     (PHT 1: nam châm lại gần vòng dây – định luật Lenz; PHT 2: lực từ và góc; PHT 3: biểu thức từ thông và suất điện động),
     trò chơi “Ong non” 10 câu, Vận dụng – Bảng 20.1 đầy đủ (L = 1,2 cm và 0,7 cm), “Tìm tòi mở rộng” (phanh điện từ, bếp từ, sạc không dây).
   - Trang bài học bai/vl12-b20-bai-tap-tu-truong.json (tên tiếng Anh, thuật ngữ); hình dùng lại: ../bai/hinh/vl12-b16-tu-thong.svg,
     ../bai/hinh/vl12-b18-may-bien-ap.svg. Hình mới (sơ đồ tư duy, Lenz, thanh treo, khung dây) vẽ trong vl12-bai20/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV, câu 18: với B = 0,3 mT, I = 0,1 A, θ = 60°, F = 2·10⁻³ N thì L ≈ 77 m (không phải 77 cm) → bài giảng đổi I = 10 A để đáp án
     77 cm đúng (L = F/(BI sinθ) ≈ 0,77 m).
   - KGV, Vận dụng câu 3: lời giải ghi Φ = BScos30° = 3,5·10⁻⁴ Wb. Đề cho “mặt phẳng vòng dây hợp với B⃗ góc 30°” nên góc giữa n⃗ và B⃗
     là 60° → Φ = BScos60° = 2·10⁻⁴ Wb (bài giảng dùng kết quả này).
   - KGV, Bảng 20.1 mất hàng L của hai cột cuối (ghi 1,2 cm) → lấy theo PPTVL 12 (0,7 cm), khớp với các giá trị B mà KGV tính.
     Tính lại: B̄ ≈ 0,250 T, ΔB̄ ≈ 0,006 T.
   - PPTVL 12, trò chơi câu 4 (khung tam giác): phương án đúng bị mất chữ; tính lại F_NP = 0,2√3 N ≈ 0,35 N, góc giữa hai lực 150° → dùng
     ở hộp quà với đáp án 150°. Câu 10 (hộp sắt) bỏ vì dễ gây tranh cãi.
   - Các câu có công thức/hình bị mất (KGV câu 4, 7, 9, 14, 15, câu đúng/sai về mô hình máy phát; PPTVL 12 câu 1) → bỏ.
     Vận dụng câu 2 (Hình 20.5) cần hình SGK → giao về nhà, đáp án theo KGV (cạnh AB: dòng điện từ B đến A).
   - Hình 20.4 SGK không đọc được: hình khung-nen.svg vẽ dòng điện ngược chiều kim đồng hồ để lực từ nén khung (đáp án C của KGV);
     đổi chiều dòng điện thì lực từ làm dãn khung – trong cả hai trường hợp khung không quay.
   - Phụ lục (khung 3439) nhắc “lực Lorentz”: SGK KNTT Bài 20 dùng lực từ F = BIL sinθ và định luật Faraday → hoạt động AI dùng hai nội dung này.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,25), tiếng Anh dùng dấu chấm (0.25). Suất điện động cảm ứng viết e_c (SGK: e c chỉ số dưới).
   Liên kết ngoài chỉ ở slide thí nghiệm (phần thêm).
   Rà soát 13/12/2026: đối chiếu SGK tr.88 (vietjack.com): Bảng 20.1 và B̄ = 0,250 T khớp; Bài tập 1 (C – nén khung), 3 (2·10⁻⁴ Wb)
   khớp; đổi tên “Vận dụng câu …” thành “Bài tập … SGK tr.88”, ghi đáp án Bài tập 2 (B → A → D → C) vào meo. Tính lại mọi phép tính
   (đều đúng). Thêm slide 13 (thí nghiệm, phần thêm): PhET “Faraday's Electromagnetic Lab” (màn hình Pickup Coil) và video YouTube
   X31bjQpjb9s “Motor Effect F=BIL - Physics A-level Practical” (Malmesbury Education); slide 13–20 cũ thành 14–21, đã sửa các chỗ
   nhắc “slide N”. Hình: bỏ kí tự mũi tên vectơ hiện thành ô vuông trong 4 hình; sửa nhãn “B of the induced current” bị tràn khung
   (lenz-vong-day.svg). Thêm khbd 8 hoạt động. Thầy xem lại: xem trước video để chọn đoạn; chiều dòng điện trên hình vòng dây
   (lenz-vong-day.svg) chỉ minh hoạ, lời giải ghi “ngược chiều kim đồng hồ khi nhìn từ phía nam châm”. */
window.BAI_GIANG = {
  ma: "vl12-bai20",
  tomTat: "../#/bai/bai-20-bai-tap-ve-tu-truong",
  tieuDe: { vi: "Bài 20. Bài tập về từ trường", en: "Lesson 20. Problems on magnetic fields" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl12-bai20.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 25–26 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET, video thí nghiệm và hoạt động AI.", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation, the video and the AI task." },
        { vi: "Phiếu học tập số 1 (định luật Lenz), số 2 (lực từ và góc), số 3 (biểu thức từ thông, suất điện động); bảng phụ sơ đồ tư duy Chương III.", en: "Worksheet 1 (Lenz's law), Worksheet 2 (force and angle), Worksheet 3 (flux and e.m.f. equations); a board with the Chapter III mind map." },
        { vi: "Nếu có: nam châm thẳng, vòng nhôm treo bằng chỉ (minh hoạ Ví dụ 1); một lời giải AI in sẵn có lỗi (cho lớp không có mạng).", en: "If available: a bar magnet and an aluminium ring on a thread (Example 1); a printed AI solution with a mistake (for classes without Internet)." }
      ],
      hs: [
        { vi: "SGK Vật lí 12 (Kết nối tri thức), vở ghi, máy tính cầm tay (chế độ độ – D), giấy A3 và bút màu vẽ sơ đồ tư duy.", en: "Physics 12 textbook, notebook, calculator (degree mode), A3 paper and coloured pens for the mind map." },
        { vi: "Ôn Bài 14–19 (Chương III); mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính) và trợ lí AI nếu được phép.", en: "Review Lessons 14–19 (Chapter III); one phone or computer per group with a spreadsheet and an AI assistant, if allowed." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu và ô chữ FARADAY", en: "Warm-up: objectives and the FARADAY crossword" }, slide: [1, 4], tiet: 1,
        mucTieu: { vi: "Ôn nhanh thuật ngữ Chương III bằng tiếng Anh; nắm mục tiêu, năng lực số và AI của tiết bài tập.", en: "Quickly review the Chapter III words in English; know the objectives, digital skills and AI goals." },
        noiDung: { vi: "Mục tiêu (theo Phụ lục I), bảng năng lực số – AI; ô chữ 7 hàng (FLUX, TRANSFORMER, GENERATOR, WAVE, INDUCED, TESLA, FREQUENCY), từ khoá FARADAY.", en: "Objectives, digital skills and AI; a 7-row crossword with the keyword FARADAY." },
        sanPham: { vi: "Các từ của ô chữ và từ khoá FARADAY; học sinh nêu được công thức lực từ F = BIL sinθ.", en: "The crossword answers and the keyword FARADAY; students recall F = BIL sinθ." },
        toChuc: {
          chuyenGiao: "GV giới thiệu bài và mục tiêu (slide 1–3, 4 phút); chia lớp 4 đội, phổ biến luật ô chữ: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 4, 5 phút).",
          thucHien: "Các đội chọn hàng, nghe gợi ý tiếng Anh, thảo luận 15 giây và đánh vần đáp án.",
          baoCao: "Đội trả lời đúng được mở hàng; đội đoán được từ khoá FARADAY được thưởng điểm.",
          ketLuan: "GV chốt từ khoá FARADAY (định luật cảm ứng điện từ) và dẫn vào phần hệ thống kiến thức."
        } },
      { ten: { vi: "Hình thành kiến thức: hệ thống hoá kiến thức Chương III và lưu ý khi giải bài tập", en: "Key ideas of Chapter III and tips for solving problems" }, slide: [5, 6], tiet: 1,
        mucTieu: { vi: "Hệ thống hoá các công thức trọng tâm (lực từ, từ thông, Faraday – Lenz, máy phát, máy biến áp, sóng điện từ); phân biệt góc θ và α; nắm các loại bài tập và bốn bước giải.", en: "Sum up the key formulas; tell θ from α; know the types of problems and the four solving steps." },
        noiDung: { vi: "Sơ đồ tư duy 6 nhánh; đơn vị T, Wb, N, V; quy tắc bàn tay trái, định luật Lenz; bảng ba loại bài tập (định tính, định lượng, thí nghiệm – đồ thị); bốn bước giải.", en: "A 6-branch mind map; units; the left-hand rule and Lenz's law; three types of problems; four solving steps." },
        sanPham: { vi: "Sơ đồ tư duy trên giấy A3 của mỗi nhóm; bốn bước giải ghi trong vở.", en: "Each group's A3 mind map; the four steps in notebooks." },
        toChuc: {
          chuyenGiao: "GV giao nhóm 2–3 học sinh vẽ sơ đồ tư duy Chương III trong 5 phút (slide 5), sau đó chiếu sơ đồ mẫu để so sánh; giới thiệu bảng lưu ý (slide 6, 3 phút).",
          thucHien: "Nhóm vẽ sơ đồ, ghi công thức và đơn vị; đối chiếu với sơ đồ trên màn hình, bổ sung chỗ thiếu.",
          baoCao: "Hai nhóm treo sơ đồ, trình bày ngắn; lớp nhận xét chỗ nhầm góc θ – α, đơn vị.",
          ketLuan: "GV chốt các công thức và bốn bước giải: tóm tắt, đổi SI → vẽ hình, xác định góc → chọn công thức → tính, kiểm tra đơn vị."
        } },
      { ten: { vi: "Luyện tập 1: Dạng 1 (chiều dòng điện cảm ứng) và Dạng 2 (lực từ)", en: "Practice 1: direction of the induced current; magnetic force" }, slide: [7, 9], tiet: 1,
        mucTieu: { vi: "Vận dụng định luật Lenz xác định chiều dòng điện cảm ứng; vận dụng F = BIL sinθ và điều kiện cân bằng lực để giải bài toán lực từ.", en: "Use Lenz's law to find the induced current; use F = BIL sinθ and force balance to solve force problems." },
        noiDung: { vi: "Ví dụ 1 (PHT 1): nam châm lại gần vòng dây; Ví dụ 2 (PHT 2): F = 0,05 N, θ ≈ 60°; Ví dụ 3: thanh đồng treo, I = 10√3 A, T = 2 N.", en: "Example 1 (Worksheet 1): a magnet and a ring; Example 2 (Worksheet 2): F = 0.05 N, θ ≈ 60°; Example 3: a hanging rod, I = 10√3 A, T = 2 N." },
        sanPham: { vi: "Phiếu học tập 1, 2 hoàn chỉnh; hình vẽ ba lực tác dụng lên thanh đồng; đáp án câu hỏi nhanh (vòng bị hút; B = 0,1 T).", en: "Completed Worksheets 1 and 2; the three-force diagram; quick-question answers (the ring is attracted; B = 0.1 T)." },
        toChuc: {
          chuyenGiao: "GV giao nhóm làm PHT 1 (slide 7, 8 phút), PHT 2 (slide 8, 7 phút); Ví dụ 3 giải theo cặp (slide 9, 8 phút), nhắc vẽ đủ ba lực.",
          thucHien: "Học sinh dùng quy tắc nắm tay phải, bàn tay trái; tính bằng máy tính cầm tay (chế độ độ); GV đi quanh lớp gợi ý bằng câu lệnh tiếng Anh ngắn.",
          baoCao: "Đại diện nhóm trình bày trên bảng; lớp chọn đáp án câu hỏi nhanh; học sinh khác nhận xét.",
          ketLuan: "GV chốt mẹo “lại gần thì đẩy, ra xa thì hút”; lỗi thường gặp: quên đổi cm → m, quên có hai sợi dây (T = 2 N mỗi dây). Hết tiết 1."
        } },
      { ten: { vi: "Luyện tập 2: Dạng 3 (từ thông, suất điện động), Dạng 4 (máy phát, máy biến áp, sóng điện từ), bài tập thí nghiệm", en: "Practice 2: flux and e.m.f.; generators, transformers, EM waves; the experiment problem" }, slide: [10, 13], tiet: 2,
        mucTieu: { vi: "Viết biểu thức từ thông, suất điện động của khung dây quay; vận dụng công thức máy biến áp, máy phát, λ = c/f; xử lí số liệu Bảng 20.1 tính B và sai số.", en: "Write the flux and e.m.f. of a rotating coil; use the transformer, generator and λ = c/f formulas; process Table 20.1 to find B and its error." },
        noiDung: { vi: "Ví dụ 4 (PHT 3): Φ = 0,02cos(100πt) Wb, e = 6,28cos(100πt − π/2) V; Ví dụ 5 a–c (380 vòng, 0,08 A; T ≈ 0,01 s; 10 m); Ví dụ 6 – Bài tập 4 SGK tr.88 (B = 0,250 ± 0,006 T); mô phỏng PhET và video F = BIL (phần thêm).", en: "Example 4 (Worksheet 3); Example 5 a–c; Example 6 – Exercise 4, p.88 (B = 0.250 ± 0.006 T); the PhET simulation and the F = BIL video (extra)." },
        sanPham: { vi: "PHT 3 hoàn chỉnh; lời giải ba bài ngắn của các nhóm; bảng tính B từng lần đo, B̄ và ΔB̄.", en: "Completed Worksheet 3; each group's solution to one short problem; the table of B, its mean and error." },
        toChuc: {
          chuyenGiao: "GV giao PHT 3 (slide 10, 8 phút); chia nhóm, mỗi nhóm một câu a, b, c của Ví dụ 5 (slide 11, 6 phút); mỗi học sinh tính B cho một cột Bảng 20.1 (slide 12, 7 phút); slide 13: yêu cầu dự đoán trước khi chạy mô phỏng, xem video.",
          thucHien: "Học sinh đổi đơn vị, tính ω = 2πn, E₀ = ωNBS; nhóm giải và trình bày; cá nhân tính B rồi ghép kết quả cả lớp; quan sát mô phỏng (đưa nam châm vào – ra cuộn dây) và video.",
          baoCao: "Học sinh viết biểu thức lên bảng; đại diện nhóm trình bày câu được giao; lớp tính B̄ và nhận xét lần đo kém tin cậy.",
          ketLuan: "GV chốt: E₀ = ωNBS, e trễ pha π/2 so với Φ; máy biến áp lí tưởng U₁/U₂ = N₁/N₂ = I₂/I₁; cách tính giá trị trung bình và sai số. Thiếu giờ thì bỏ slide 13 (phần thêm)."
        } },
      { ten: { vi: "Năng lực số và AI: bảng tính và trợ lí AI – tin nhưng phải kiểm chứng", en: "Digital skills and AI: a spreadsheet and an AI assistant" }, slide: [14, 14], tiet: 2,
        mucTieu: { vi: "Tổ chức dữ liệu bài toán vào bảng tính (1.3.NC1b), dùng công cụ số tính nhanh (5.2.NC1b); cải tiến prompt cho chatbot (NLc); đánh giá độ tin cậy của lời giải AI, liêm chính học thuật (NLb).", en: "Organise data in a spreadsheet; calculate with digital tools; improve prompts; judge AI solutions and act with integrity." },
        noiDung: { vi: "Nhập Bảng 20.1, công thức =C2/(A2*B2/100), AVERAGE, ABS; prompt sơ sài và prompt tốt cho Ví dụ 3; kiểm tra lỗi “quên hai dây”, “dùng sin thay tan”.", en: "Enter Table 20.1 and formulas; a poor and a good prompt for Example 3; check for “forgot the two threads” and “sin instead of tan”." },
        sanPham: { vi: "Bảng tính của nhóm (B̄ ≈ 0,250 T); hai prompt và nhận xét đúng/sai về lời giải AI; ghi chú phần AI hỗ trợ.", en: "Each group's spreadsheet (mean B ≈ 0.250 T); two prompts and comments on the AI solution; a note on AI use." },
        toChuc: {
          chuyenGiao: "GV hướng dẫn hai nhiệm vụ (slide 14, 7 phút): nửa lớp làm bảng tính, nửa lớp viết prompt và kiểm chứng AI; lớp không có mạng thì GV chiếu lời giải AI có lỗi in sẵn.",
          thucHien: "Nhóm nhập số liệu, kéo công thức; nhóm khác viết prompt, so sánh câu trả lời AI với lời giải của lớp (I = 10√3 A, T = 2 N).",
          baoCao: "Nhóm bảng tính đọc B̄; nhóm AI chỉ ra lỗi của AI và cách sửa prompt.",
          ketLuan: "GV nhấn mạnh: AI chỉ là trợ lí, học sinh chịu trách nhiệm với bài làm; luôn ghi rõ phần có AI hỗ trợ và cách đã kiểm tra."
        } },
      { ten: { vi: "Luyện tập 3: trắc nghiệm và trò chơi hộp quà", en: "Practice 3: multiple choice and mystery boxes" }, slide: [15, 16], tiet: 2,
        mucTieu: { vi: "Củng cố kĩ năng tính L, N, nhiệt lượng; ôn định tính về máy biến áp, máy phát, điện trường xoáy, sóng điện từ.", en: "Practise finding L, N and heat; review transformers, generators, induced electric fields and EM waves." },
        noiDung: { vi: "3 câu trắc nghiệm (77 cm; 40 vòng; 1 480 J); 6 hộp quà (tải; phần cảm – phần ứng; điện trường xoáy; dây thép; E = 0,5E₀; F_NP = 0,2√3 N, 150°).", en: "3 multiple-choice questions; 6 mystery boxes." },
        sanPham: { vi: "Đáp án D, B, D của 3 câu trắc nghiệm; điểm của các đội.", en: "Answers D, B, D; team scores." },
        toChuc: {
          chuyenGiao: "GV giao 3 câu trắc nghiệm làm cá nhân (slide 15, 4 phút); tổ chức hộp quà theo 4 đội (slide 16, 4 phút).",
          thucHien: "Học sinh làm vào vở, so với bạn; các đội chọn hộp, thảo luận 15 giây.",
          baoCao: "Học sinh giải thích đáp án; đội trả lời tiếng Anh được 2 điểm.",
          ketLuan: "GV chốt: nhiệt lượng tính theo giá trị hiệu dụng; E, B đồng pha; lực từ tỉ lệ với chiều dài đoạn dây."
        } },
      { ten: { vi: "Vận dụng: lực từ lên khung dây, từ thông, ứng dụng thực tế (Bài tập 1, 3 SGK tr.88)", en: "Application: force on a loop, flux, real uses (Exercises 1 and 3, p.88)" }, slide: [17, 17], tiet: 2,
        mucTieu: { vi: "Giải thích lực từ nén (hoặc làm dãn) khung dây; tính từ thông khi biết góc với mặt phẳng khung; giải thích phanh điện từ, bếp từ, sạc không dây.", en: "Explain why the forces squeeze (or stretch) a loop; find flux from the angle with the plane; explain magnetic brakes, induction cookers and wireless chargers." },
        noiDung: { vi: "Bài tập 1 (Hình 20.4): đáp án C – nén khung; Bài tập 3: Φ = 2·10⁻⁴ Wb (α = 60°); tìm tòi mở rộng.", en: "Exercise 1 (Fig. 20.4): C – squeezes the loop; Exercise 3: Φ = 2 × 10⁻⁴ Wb (α = 60°); exploring real devices." },
        sanPham: { vi: "Lời giải Bài tập 1, 3; câu giải thích một thiết bị của mỗi cặp.", en: "Answers to Exercises 1 and 3; each pair's explanation of one device." },
        toChuc: {
          chuyenGiao: "GV chiếu Bài tập 1 và 3 (slide 17, 4 phút), nhấn mạnh góc 30° là góc với mặt phẳng; giao cặp giải thích một thiết bị.",
          thucHien: "Học sinh dùng quy tắc bàn tay trái vẽ lực trên bốn cạnh; tính Φ; giải thích thiết bị cho bạn trong 1 phút.",
          baoCao: "Hai học sinh trình bày; lớp nhận xét.",
          ketLuan: "GV chốt: mặt khung vuông góc với B⃗ thì lực từ chỉ nén hoặc dãn khung, không làm quay; Bài tập 2 (Hình 20.5) giao về nhà."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review, summary and homework" }, slide: [18, 21], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức và thuật ngữ Chương III; giao sản phẩm số sơ đồ tư duy (3.1.NC1b).", en: "Review Chapter III ideas and words; give the digital mind-map task (3.1.NC1b)." },
        noiDung: { vi: "Trò chơi đúng/sai 8 câu; ghép thẻ Anh – Việt (phần thêm); Ghi nhớ công thức; nhiệm vụ về nhà.", en: "An 8-statement true/false game; matching cards (extra); the Remember box; homework." },
        sanPham: { vi: "Kết quả trò chơi; học sinh ghi nhiệm vụ: sơ đồ tư duy số, Bài tập 2 SGK, SBT, chuẩn bị Bài 21.", en: "Game results; homework: digital mind map, Exercise 2, workbook, prepare Lesson 21." },
        toChuc: {
          chuyenGiao: "GV tổ chức trò đúng/sai (slide 18, 3 phút); nếu còn giờ chơi ghép thẻ (slide 19); chiếu tổng kết và nhiệm vụ về nhà (slide 20, 2 phút).",
          thucHien: "Học sinh giơ thẻ Đúng/Sai, sửa câu sai bằng tiếng Anh; đọc to thuật ngữ.",
          baoCao: "Học sinh nói lại câu đúng; đội ghép thẻ nhanh nhất được khen.",
          ketLuan: "GV tổng kết bốn dạng bài tập, nêu tiêu chí chấm sơ đồ tư duy số; dặn chuẩn bị Chương IV – Bài 21; chào lớp (slide 21)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Từ trường", en: "Chapter III. Magnetic fields" },
      tieu: { vi: "Bài 20. Bài tập về từ trường", en: "Lesson 20. Problems on magnetic fields" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 25–26 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 25–26 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we finish Chapter III: magnetic fields.", "Chào cả lớp. Hôm nay chúng ta kết thúc Chương III: Từ trường."],
        ["This is a problem-solving lesson. We will review the formulas and solve many problems.", "Đây là bài tập. Chúng ta ôn lại công thức và giải nhiều bài tập."],
        ["Please get your calculators ready.", "Các em chuẩn bị máy tính cầm tay nhé."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 20, please.", "Các em mở sách đến Bài 20."],
        ["Work in groups of two or three.", "Làm việc theo nhóm 2–3 bạn."]
      ],
      tu: [["magnetic field", "/mæɡˈnetɪk fiːld/", "từ trường"], ["problem", "/ˈprɒbləm/", "bài tập, bài toán"], ["calculator", "/ˈkælkjuleɪtə(r)/", "máy tính cầm tay"]],
      meo: "Bài tập 2 tiết (Phụ lục III: tuần 25, 26; dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, hệ thống kiến thức, lưu ý giải bài tập, Dạng 1 (chiều dòng điện cảm ứng), Dạng 2 (lực từ) – slide 4–9. Tiết 2: Dạng 3 (từ thông, suất điện động), Dạng 4 (máy phát, máy biến áp, sóng điện từ), bài tập thí nghiệm, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố, tổng kết – slide 10–20 (slide 13 thí nghiệm và slide 19 ghép thẻ là phần thêm). Bài soạn gộp hai bộ PowerPoint: KGV (lưu ý giải bài tập, 30 câu trắc nghiệm, Vận dụng) và PPTVL 12 (sơ đồ ôn tập, 3 phiếu học tập, trò chơi “Ong non”, tìm tòi mở rộng)."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Hệ thống hoá, củng cố các yêu cầu cần đạt (nhận biết, thông hiểu, vận dụng) của Chương III. Từ trường.", en: "**Knowledge:** Review and strengthen the key points (knowing, understanding, applying) of Chapter III. Magnetic fields." },
          { vi: "**Năng lực:** Giải bài tập tính toán về lực từ (F = BIL sinθ), cảm ứng từ, từ thông (Φ = BS cos α), suất điện động cảm ứng và các đặc trưng của dòng điện xoay chiều.", en: "**Skills:** Solve problems on the magnetic force (F = BIL sinθ), magnetic flux density, magnetic flux (Φ = BS cos α), induced e.m.f. and alternating current." },
          { vi: "**Năng lực:** Giải thích một số ứng dụng thực tế của hiện tượng cảm ứng điện từ và mô hình sóng điện từ.", en: "**Skills:** Explain some real uses of electromagnetic induction and the electromagnetic wave model." },
          { vi: "**Phẩm chất:** Chăm học, chịu khó tìm tài liệu; có trách nhiệm trong nhóm; trung thực, cẩn thận khi ghi kết quả.", en: "**Attitudes:** Study hard and look for information; be responsible in group work; record results honestly and carefully." }
        ], so: true },
        { p: { vi: "Nội dung: Hệ thống kiến thức · Dạng 1. Chiều dòng điện cảm ứng · Dạng 2. Lực từ · Dạng 3. Từ thông, suất điện động · Dạng 4. Máy phát, máy biến áp, sóng điện từ · Bài tập thí nghiệm", en: "Outline: Key ideas · Type 1. Direction of the induced current · Type 2. Magnetic force · Type 3. Flux and e.m.f. · Type 4. Generators, transformers, EM waves · Experiment problem" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["Today we use the formulas of the chapter to solve problems.", "Hôm nay ta dùng các công thức của chương để giải bài tập."],
        ["We will also explain some uses in real life.", "Ta cũng giải thích một số ứng dụng trong đời sống."]
      ],
      hoiGV: [["Which formula gives the magnetic force on a wire?", "Công thức nào cho lực từ tác dụng lên dây dẫn?", "F = BIL sinθ."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["magnetic force", "/mæɡˈnetɪk fɔːs/", "lực từ"], ["magnetic flux", "/mæɡˈnetɪk flʌks/", "từ thông"], ["induced e.m.f.", "/ɪnˈdjuːst ˌiː em ˈef/", "suất điện động cảm ứng"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ."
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
            [{ vi: "1.3.NC1b", en: "1.3.NC1b" }, { vi: "Sắp xếp dữ liệu các bài toán (F, B, Φ) vào bảng tính có cấu trúc để tính toán.", en: "Organise the data of problems (F, B, Φ) in a structured spreadsheet to calculate." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng công cụ số, phần mềm giải toán để tính nhanh, chính xác các đại lượng vật lí.", en: "Use digital tools and maths software to calculate physical quantities quickly and correctly." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Tự thiết kế sơ đồ tư duy số tổng hợp các công thức trọng tâm của chương Từ trường.", en: "Design a digital mind map of the key formulas of the Magnetic fields chapter." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Dùng và cải tiến câu lệnh (prompt) để chatbot AI hỗ trợ giải bài về lực từ, định luật Faraday; kiểm tra logic, độ chính xác.", en: "Use and improve prompts so that an AI chatbot helps with magnetic force and Faraday's law problems; check the logic and accuracy." }],
            [{ vi: "AI – NLb", en: "AI – NLb" }, { vi: "Đánh giá độ tin cậy của lời giải do AI tạo ra; trung thực, liêm chính học thuật khi dùng công cụ hỗ trợ.", en: "Judge how reliable AI solutions are; be honest (academic integrity) when you use these tools." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: dùng AI như một trợ lí học tập cá nhân để phân tích các bài toán phức hợp về lực từ và từ thông, đồng thời rèn tư duy phản biện.", en: "AI goal: use AI as a personal study assistant to analyse complex problems on magnetic force and flux, and to train critical thinking." } }
      ],
      giang: [
        ["In this lesson we also practise digital skills.", "Trong bài này, chúng ta cũng rèn năng lực số."],
        ["You will use a spreadsheet, ask an AI chatbot and check its answer.", "Các em sẽ dùng bảng tính, hỏi chatbot AI và kiểm tra câu trả lời."],
        ["AI can be wrong. You are responsible for your answer.", "AI có thể sai. Các em chịu trách nhiệm về bài làm của mình."]
      ],
      hoiGV: [["Can we copy an AI answer without checking?", "Có thể chép lời giải của AI mà không kiểm tra không?", "No. We must check the steps, units and numbers (không, phải kiểm tra các bước, đơn vị, con số)."]],
      tu: [["prompt", "/prɒmpt/", "câu lệnh (cho AI)"], ["spreadsheet", "/ˈspredʃiːt/", "bảng tính"], ["academic integrity", "/ˌækəˈdemɪk ɪnˈteɡrəti/", "liêm chính học thuật"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 12 và 14 (xử lí số liệu, bảng tính, AI) và nhiệm vụ về nhà (sơ đồ tư duy số, slide 20)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "FARADAY",
          hang: [
            { dap: "FLUX", vt: 0, goiY: { vi: "Đại lượng Φ = BS cos α (từ thông), tiếng Anh là magnetic ___.", en: "The quantity Φ = BS cos α is the magnetic ___." } },
            { dap: "TRANSFORMER", vt: 2, goiY: { vi: "Thiết bị làm tăng hoặc giảm điện áp xoay chiều.", en: "A device that steps an alternating voltage up or down." } },
            { dap: "GENERATOR", vt: 4, goiY: { vi: "Máy phát điện xoay chiều: alternating current ___.", en: "A machine that makes alternating current: an AC ___." } },
            { dap: "WAVE", vt: 1, goiY: { vi: "Điện từ trường lan truyền trong không gian là sóng điện từ – electromagnetic ___.", en: "An electromagnetic field travelling through space is an electromagnetic ___." } },
            { dap: "INDUCED", vt: 2, goiY: { vi: "Dòng điện xuất hiện khi từ thông qua mạch kín biến thiên: ___ current.", en: "The current that appears when the flux through a closed circuit changes: ___ current." } },
            { dap: "TESLA", vt: 4, goiY: { vi: "Đơn vị của cảm ứng từ B (kí hiệu T).", en: "The unit of magnetic flux density B (symbol T)." } },
            { dap: "FREQUENCY", vt: 8, goiY: { vi: "Tần số f = 1/T, đơn vị Hz.", en: "f = 1/T, measured in Hz." } }
          ],
          loiKet: { vi: "FARADAY – định luật Faraday về cảm ứng điện từ: |e_c| = |ΔΦ/Δt|. Hôm nay ta dùng nó để giải bài tập!", en: "FARADAY – Faraday's law of electromagnetic induction: |e_c| = |ΔΦ/Δt|. Today we use it to solve problems!" }
        } }
      ],
      giang: [
        ["Let's play a crossword game. There are seven rows and one secret keyword.", "Chơi ô chữ nhé. Có bảy hàng ngang và một từ khoá bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["The keyword is the name of a famous scientist in this chapter.", "Từ khoá là tên một nhà khoa học nổi tiếng trong chương này."]
      ],
      hoiGV: [["Which row do you choose?", "Đội em chọn hàng số mấy?", ""], ["What is the keyword?", "Từ khoá là gì?", "FARADAY."]],
      lenh: [["Team one, choose a row.", "Đội một chọn hàng."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["transformer", "/trænsˈfɔːmə(r)/", "máy biến áp"], ["generator", "/ˈdʒenəreɪtə(r)/", "máy phát điện"], ["frequency", "/ˈfriːkwənsi/", "tần số"]],
      meo: "Trò chơi khởi động theo kết cấu bài (ôn nhanh thuật ngữ của chương). Có thể kết hợp câu hỏi gợi nhớ của PowerPoint PPTVL 12: “Biết B, I, L, góc α thì xác định lực từ thế nào? Biết chiều chuyển động của nam châm thì xác định chiều dòng điện cảm ứng thế nào?”."
    },

    /* ===== 5. Hệ thống kiến thức ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · Hệ thống kiến thức", en: "Period 1 · Key ideas" },
      tieu: { vi: "Sơ đồ tư duy: kiến thức trọng tâm Chương III", en: "Mind map: key ideas of Chapter III" },
      khoi: [
        { hinh: "vl12-bai20/so-do-chuong3.svg", w: 800, h: 460,
          alt: "Sơ đồ tư duy: ở giữa là Từ trường; xung quanh sáu ô: lực từ, từ thông, Faraday – Lenz, máy phát điện xoay chiều, máy biến áp, sóng điện từ, mỗi ô có công thức.",
          chu: { vi: "θ: góc giữa B⃗ và chiều dòng điện; α: góc giữa B⃗ và vectơ pháp tuyến n⃗ của mặt khung; N: số vòng dây.", en: "θ: angle between B⃗ and the current; α: angle between B⃗ and the normal n⃗ of the coil; N: number of turns." } },
        { ds: [
          { vi: "Đơn vị: B (T), Φ (Wb; 1 Wb = 1 T·m²), F (N), e (V).", en: "Units: B (T), Φ (Wb; 1 Wb = 1 T·m²), F (N), e (V)." },
          { vi: "Lực từ: điểm đặt tại trung điểm đoạn dây; phương vuông góc với I và B⃗; chiều theo **quy tắc bàn tay trái**.", en: "Magnetic force: acts at the middle of the wire; perpendicular to I and B⃗; direction by the **left-hand rule**." },
          { vi: "Định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra **chống lại sự biến thiên** của từ thông qua mạch.", en: "Lenz's law: the induced current flows so that its magnetic field **opposes the change** in flux through the circuit." }
        ] }
      ],
      giang: [
        ["Here is a mind map of the chapter. The magnetic field is in the centre.", "Đây là sơ đồ tư duy của chương. Từ trường ở chính giữa."],
        ["Around it we have six topics, each with its key formula.", "Xung quanh có sáu chủ đề, mỗi chủ đề có công thức chính."],
        ["Be careful with the angles: theta is between B and the current, alpha is between B and the normal.", "Chú ý các góc: θ là góc giữa B và dòng điện, α là góc giữa B và pháp tuyến."]
      ],
      hoiGV: [
        ["What is the unit of magnetic flux?", "Đơn vị của từ thông là gì?", "The weber, Wb (vêbe)."],
        ["When does an induced current appear?", "Khi nào xuất hiện dòng điện cảm ứng?", "When the flux through a closed circuit changes (khi từ thông qua mạch kín biến thiên)."]
      ],
      lenh: [["In your group, draw your own mind map in five minutes.", "Nhóm em vẽ sơ đồ tư duy của nhóm trong năm phút."], ["Compare it with the mind map on the screen.", "So sánh với sơ đồ trên màn hình."]],
      tu: [["mind map", "/ˈmaɪnd mæp/", "sơ đồ tư duy"], ["normal", "/ˈnɔːml/", "pháp tuyến"], ["weber", "/ˈveɪbə(r)/", "vêbe (Wb)"], ["left-hand rule", "/ˌleft ˈhænd ruːl/", "quy tắc bàn tay trái"]],
      meo: "Theo PowerPoint KGV, slide “Khởi động: chia nhóm 2–3 HS, vẽ sơ đồ tư duy phần Từ trường” và sơ đồ ôn tập của PowerPoint PPTVL 12 (từ thông, lực từ, cảm ứng điện từ, định luật Lenz). Cho nhóm vẽ trên giấy trước rồi mới chiếu sơ đồ để so sánh. Sơ đồ số hoàn chỉnh giao về nhà (3.1.NC1b)."
    },

    /* ===== 6. Lưu ý giải bài tập ===== */
    {
      phut: 3,
      hd: { vi: "Tiết 1 · Lưu ý khi giải bài tập", en: "Period 1 · Tips for solving problems" },
      tieu: { vi: "Một số lưu ý khi giải bài tập về từ trường", en: "Tips for solving problems on magnetic fields" },
      khoi: [
        { bang: {
          dau: [{ vi: "Loại bài tập", en: "Type" }, { vi: "Thường yêu cầu", en: "Usually asks you to" }],
          hang: [
            [{ vi: "**Định tính**", en: "**Qualitative**" }, { vi: "Mô tả từ trường; xác định phương, chiều của B⃗, của lực từ; chiều và điều kiện xuất hiện dòng điện cảm ứng; mô tả sự lan truyền sóng điện từ; giải thích ứng dụng.", en: "Describe a magnetic field; find the direction of B⃗ and of the magnetic force; find the direction of, and condition for, an induced current; describe how EM waves travel; explain uses." }],
            [{ vi: "**Định lượng**", en: "**Quantitative**" }, { vi: "Tính lực từ; suất điện động cảm ứng; suất điện động của máy phát điện xoay chiều; các giá trị hiệu dụng trong máy biến áp.", en: "Calculate the magnetic force; the induced e.m.f.; the e.m.f. of an AC generator; r.m.s. values in a transformer." }],
            [{ vi: "**Thí nghiệm, đồ thị**", en: "**Experiments, graphs**" }, { vi: "Tiến hành thí nghiệm, thu thập và xử lí số liệu, đọc đồ thị; chọn trục toạ độ và đơn vị phù hợp.", en: "Do the experiment, collect and process data, read graphs; choose suitable axes and units." }]
          ]
        } },
        { p: { vi: "**Bốn bước:** đọc đề, tóm tắt, đổi đơn vị SI (cm² → m², mT → T) → vẽ hình, xác định góc → chọn công thức → tính và kiểm tra đơn vị.", en: "**Four steps:** read and list the data, change to SI units (cm² → m², mT → T) → draw a diagram, find the angle → choose a formula → calculate and check the unit." } }
      ],
      giang: [
        ["There are three types of problems: qualitative, quantitative, and experiment or graph problems.", "Có ba loại bài tập: định tính, định lượng, và thí nghiệm hoặc đồ thị."],
        ["Always change the units to SI first. Square centimetres must become square metres.", "Luôn đổi đơn vị sang SI trước. Xentimét vuông phải đổi ra mét vuông."],
        ["Draw a diagram to find the correct angle.", "Vẽ hình để xác định đúng góc."]
      ],
      hoiGV: [["How many square metres is 20 square centimetres?", "20 cm² bằng bao nhiêu m²?", "20 × 10⁻⁴ m² = 2 × 10⁻³ m²."]],
      lenh: [["Write the four steps in your notebook.", "Ghi bốn bước vào vở."]],
      tu: [["qualitative", "/ˈkwɒlɪtətɪv/", "định tính"], ["quantitative", "/ˈkwɒntɪtətɪv/", "định lượng"], ["r.m.s. value", "/ˌɑːr em ˈes ˈvæljuː/", "giá trị hiệu dụng"]],
      meo: "Theo PowerPoint KGV, hai slide “Một số lưu ý trong việc giải bài tập về từ trường” (bài tập định tính, định lượng, thí nghiệm và đồ thị). Bốn bước giải là gợi ý thêm để học sinh trình bày gọn."
    },

    /* ===== 7. Dạng 1: Lenz ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · Dạng 1. Chiều dòng điện cảm ứng", en: "Period 1 · Type 1. Direction of the induced current" },
      tieu: { vi: "Ví dụ 1 (PHT số 1): Đưa nam châm lại gần vòng dây", en: "Example 1 (worksheet 1): A magnet moves towards a ring" },
      khoi: [
        { p: { vi: "Đưa cực Bắc (N) của một thanh nam châm lại gần một vòng dây kín được treo bằng sợi dây. Xác định chiều dòng điện cảm ứng trong vòng dây và cho biết vòng dây chuyển động về phía nào.", en: "The north pole (N) of a bar magnet moves towards a closed ring hanging on a thread. Find the direction of the induced current in the ring. Which way does the ring move?" } },
        { hinh: "vl12-bai20/lenz-vong-day.svg", w: 800, h: 360,
          alt: "Nam châm thẳng, cực N quay về phía vòng dây, chuyển động lại gần. Cảm ứng từ của nam châm hướng sang phải, cảm ứng từ của dòng điện cảm ứng hướng sang trái, vòng dây bị đẩy ra xa.",
          chu: { vi: "Sơ đồ minh hoạ (tương tự Hình 20.1, 20.2 SGK).", en: "Diagram (like Figures 20.1 and 20.2 in the textbook)." } },
        { ds: [
          { vi: "B⃗ của nam châm đi ra từ cực N → tại vòng dây, B⃗ hướng từ nam châm sang vòng dây. Nam châm lại gần → **Φ tăng**.", en: "B⃗ comes out of the N pole → at the ring, B⃗ points from the magnet to the ring. The magnet moves closer → **Φ increases**." },
          { vi: "Định luật Lenz: B⃗ của dòng điện cảm ứng **ngược chiều** B⃗ của nam châm. Quy tắc nắm tay phải → nhìn từ phía nam châm, dòng điện cảm ứng chạy **ngược chiều kim đồng hồ**.", en: "Lenz's law: the B⃗ of the induced current is **opposite** to the magnet's B⃗. Right-hand grip rule → seen from the magnet, the induced current flows **anticlockwise**." },
          { vi: "Mặt vòng dây đối diện nam châm là **mặt Bắc** → hai cực Bắc đẩy nhau → **vòng dây bị đẩy ra xa** nam châm.", en: "The face of the ring towards the magnet is a **north face** → two north poles repel → **the ring is pushed away** from the magnet." }
        ], so: true },
        { hoi: {
          cau: { vi: "Nếu kéo nam châm ra xa vòng dây thì vòng dây sẽ", en: "If we pull the magnet away from the ring, the ring will" },
          chon: [
            { vi: "bị hút về phía nam châm.", en: "be pulled towards the magnet." },
            { vi: "bị đẩy ra xa nam châm.", en: "be pushed away from the magnet." },
            { vi: "đứng yên.", en: "stay still." },
            { vi: "quay tròn quanh sợi dây.", en: "spin around the thread." }
          ],
          dung: 0,
          giai: { vi: "Φ giảm → dòng điện cảm ứng chống lại sự giảm: mặt đối diện thành mặt Nam → bị cực N hút lại gần.", en: "Φ decreases → the induced current opposes the decrease: the near face becomes a south face → it is attracted by the N pole." }
        } }
      ],
      giang: [
        ["The north pole moves closer, so the flux through the ring increases.", "Cực Bắc lại gần nên từ thông qua vòng dây tăng."],
        ["The induced current makes a field that opposes this increase.", "Dòng điện cảm ứng tạo ra từ trường chống lại sự tăng này."],
        ["So the ring becomes a small magnet with its north face towards the magnet. It is pushed away.", "Vậy vòng dây thành một nam châm nhỏ có mặt Bắc hướng về nam châm. Nó bị đẩy ra xa."]
      ],
      hoiGV: [
        ["Does the flux increase or decrease?", "Từ thông tăng hay giảm?", "It increases (tăng)."],
        ["Which rule gives the direction of the current from its field?", "Quy tắc nào cho biết chiều dòng điện từ chiều từ trường của nó?", "The right-hand grip rule (quy tắc nắm tay phải)."]
      ],
      lenh: [["Complete worksheet number one in your group.", "Các nhóm hoàn thành phiếu học tập số 1."], ["Show me your right hand.", "Giơ bàn tay phải lên."]],
      tu: [["Lenz's law", "/ˈlents ɪz lɔː/", "định luật Lenz"], ["induced current", "/ɪnˈdjuːst ˈkʌrənt/", "dòng điện cảm ứng"], ["right-hand grip rule", "/ˌraɪt hænd ˈɡrɪp ruːl/", "quy tắc nắm tay phải"], ["repel", "/rɪˈpel/", "đẩy"]],
      meo: "Theo PowerPoint PPTVL 12, “Nhiệm vụ 1 – Phiếu học tập số 1” (Hình 20.1, 20.2) và Ví dụ 1 SGK. Cách nói “ngược chiều kim đồng hồ khi nhìn từ phía nam châm” tương đương hình 20.2 SGK; thầy chỉ trên hình SGK. Mẹo nhớ: lại gần thì đẩy, ra xa thì hút (dòng điện cảm ứng luôn chống lại chuyển động tương đối)."
    },

    /* ===== 8. Dạng 2: lực từ ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · Dạng 2. Lực từ", en: "Period 1 · Type 2. Magnetic force" },
      tieu: { vi: "Ví dụ 2 (PHT số 2): Lực từ và góc giữa B⃗ và dòng điện", en: "Example 2 (worksheet 2): Magnetic force and the angle" },
      khoi: [
        { p: { vi: "Dây dẫn dài L = 10 cm đặt trong từ trường đều B = 5·10⁻² T, dòng điện I = 10 A. a) Tính lực từ khi dây vuông góc với B⃗. b) Khi lực từ bằng 0,043 N, tính góc giữa B⃗ và chiều dòng điện.", en: "A wire of length L = 10 cm is in a uniform field B = 5 × 10⁻² T, with current I = 10 A. a) Find the force when the wire is perpendicular to B⃗. b) When the force is 0.043 N, find the angle between B⃗ and the current." } },
        { cot: [
          [
            { p: { vi: "**a)** θ = 90°: F = BIL sinθ = 5·10⁻² · 10 · 0,1 · sin 90° = **0,05 N**.", en: "**a)** θ = 90°: F = BIL sinθ = 5 × 10⁻² × 10 × 0.1 × sin 90° = **0.05 N**." } },
            { p: { vi: "Phương: vuông góc với dây và với B⃗; chiều: quy tắc bàn tay trái.", en: "Direction: perpendicular to the wire and to B⃗; use the left-hand rule." } }
          ],
          [
            { p: { vi: "**b)** sinθ = F/(BIL) = 0,043/0,05 = 0,86 → **θ ≈ 60°** (hoặc 120°).", en: "**b)** sinθ = F/(BIL) = 0.043/0.05 = 0.86 → **θ ≈ 60°** (or 120°)." } },
            { p: { vi: "Kiểm tra: sin 60° ≈ 0,866 → F ≈ 0,0433 N ✔.", en: "Check: sin 60° ≈ 0.866 → F ≈ 0.0433 N ✔." } }
          ]
        ] },
        { hoi: {
          cau: { vi: "Một đoạn dây dài 20 cm mang dòng điện 2 A đặt vuông góc với đường sức của từ trường đều, chịu lực từ 0,04 N. Cảm ứng từ B bằng", en: "A 20 cm wire carrying 2 A is perpendicular to the field lines of a uniform field. The force on it is 0.04 N. B is" },
          chon: [
            { vi: "0,1 T", en: "0.1 T" },
            { vi: "0,01 T", en: "0.01 T" },
            { vi: "0,001 T", en: "0.001 T" },
            { vi: "1,0 T", en: "1.0 T" }
          ],
          dung: 0,
          giai: { vi: "B = F/(IL) = 0,04/(2 · 0,2) = 0,1 T.", en: "B = F/(IL) = 0.04/(2 × 0.2) = 0.1 T." }
        } }
      ],
      giang: [
        ["First change ten centimetres to zero point one metre.", "Trước hết đổi 10 cm thành 0,1 m."],
        ["When the wire is perpendicular to B, sine theta is one, so the force is the biggest.", "Khi dây vuông góc với B, sin θ bằng 1 nên lực lớn nhất."],
        ["For part b, we find sine theta first, then the angle.", "Ở câu b, ta tìm sin θ trước rồi suy ra góc."]
      ],
      hoiGV: [
        ["When is the magnetic force zero?", "Khi nào lực từ bằng 0?", "When the wire is parallel to B (θ = 0° or 180°) – dây song song với đường sức."],
        ["Why are there two possible angles?", "Vì sao có hai giá trị góc?", "sin 60° = sin 120°; both give the same force (sin hai góc bù nhau bằng nhau)."]
      ],
      lenh: [["Complete worksheet number two.", "Hoàn thành phiếu học tập số 2."], ["Check your calculator is in degree mode.", "Kiểm tra máy tính đang ở chế độ độ (D)."]],
      tu: [["perpendicular", "/ˌpɜːpənˈdɪkjələ(r)/", "vuông góc"], ["parallel", "/ˈpærəlel/", "song song"], ["angle", "/ˈæŋɡl/", "góc"]],
      meo: "Theo PowerPoint PPTVL 12, “Nhiệm vụ 2 – Phiếu học tập số 2” (Ví dụ 2 SGK); câu hỏi nhanh lấy từ trò chơi “Ong non”, câu 3 (đề gốc ghi nhầm “điện trường đều”, đã sửa thành từ trường đều). Tính chính xác: sinθ = 0,86 → θ ≈ 59,3° ≈ 60°."
    },

    /* ===== 9. Dạng 2: thanh đồng treo ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · Dạng 2. Lực từ", en: "Period 1 · Type 2. Magnetic force" },
      tieu: { vi: "Ví dụ 3: Thanh đồng treo trong từ trường", en: "Example 3: A copper rod hanging in a magnetic field" },
      khoi: [
        { cot: [
          [
            { p: { vi: "Thanh đồng dài 1 m, khối lượng 200 g treo bằng hai dây nhẹ thẳng đứng trong từ trường đều B = 0,2 T hướng thẳng đứng từ dưới lên. Cho dòng điện qua thanh, dây treo lệch 60° so với phương thẳng đứng. Lấy g = 10 m/s². Tính I và lực căng T của mỗi dây.", en: "A copper rod, 1 m long, mass 200 g, hangs on two light vertical threads in a uniform field B = 0.2 T pointing vertically up. With a current, the threads swing 60° from the vertical. Take g = 10 m/s². Find I and the tension T in each thread." } },
            { hinh: "vl12-bai20/thanh-treo.svg", w: 800, h: 420,
              alt: "Nhìn dọc theo thanh: dây treo lệch 60° so với phương thẳng đứng; ba lực: trọng lực P hướng xuống, lực từ F nằm ngang, lực căng T dọc theo dây.",
              chu: { vi: "Nhìn dọc theo thanh: B⃗ thẳng đứng → F⃗ nằm ngang.", en: "View along the rod: B⃗ is vertical → F⃗ is horizontal." } }
          ],
          [
            { ds: [
              { vi: "P = mg = 0,2 · 10 = 2 N.", en: "P = mg = 0.2 × 10 = 2 N." },
              { vi: "Cân bằng: tan 60° = F/P → F = 2√3 ≈ 3,46 N.", en: "Equilibrium: tan 60° = F/P → F = 2√3 ≈ 3.46 N." },
              { vi: "F = BIL → I = F/(BL) = 2√3/(0,2 · 1) = **10√3 ≈ 17,3 A**.", en: "F = BIL → I = F/(BL) = 2√3/(0.2 × 1) = **10√3 ≈ 17.3 A**." },
              { vi: "Tổng lực căng hai dây: P/cos 60° = 4 N → mỗi dây **T = 2 N**.", en: "Total tension of the two threads: P/cos 60° = 4 N → each thread **T = 2 N**." }
            ], so: true }
          ]
        ] }
      ],
      giang: [
        ["Three forces act on the rod: weight, the magnetic force and the tension.", "Có ba lực tác dụng lên thanh: trọng lực, lực từ và lực căng."],
        ["B is vertical, so the magnetic force is horizontal.", "B thẳng đứng nên lực từ nằm ngang."],
        ["Tan sixty degrees equals F over P. Don't forget: there are two threads.", "tan 60° bằng F chia P. Đừng quên: có hai sợi dây."]
      ],
      hoiGV: [
        ["Why is the magnetic force horizontal?", "Vì sao lực từ nằm ngang?", "F is perpendicular to B, and B is vertical (F vuông góc với B, mà B thẳng đứng)."],
        ["What is a common mistake in this problem?", "Bài này hay sai ở đâu?", "Forgetting the two threads (T = 4 N instead of 2 N) – quên chia đôi cho hai dây."]
      ],
      lenh: [["Draw the three forces on your diagram.", "Vẽ ba lực lên hình của em."]],
      tu: [["tension", "/ˈtenʃn/", "lực căng"], ["weight", "/weɪt/", "trọng lượng"], ["equilibrium", "/ˌiːkwɪˈlɪbriəm/", "cân bằng"], ["rod", "/rɒd/", "thanh"]],
      meo: "Theo PowerPoint KGV, câu 30 (đáp án C: 10√3 A và 2 N) – tính lại đầy đủ. Bài kết hợp kiến thức cân bằng lực (Vật lí 10). Hình vẽ chọn dòng điện đi vào trang giấy để F⃗ hướng sang phải (quy tắc bàn tay trái). Bài này dùng tiếp cho hoạt động AI (slide 14)."
    },

    /* ===== 10. Dạng 3: từ thông, suất điện động ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · Dạng 3. Từ thông, suất điện động", en: "Period 2 · Type 3. Flux and e.m.f." },
      tieu: { vi: "Ví dụ 4 (PHT số 3): Khung dây quay trong từ trường", en: "Example 4 (worksheet 3): A coil rotating in a magnetic field" },
      khoi: [
        { p: { vi: "Khung dây phẳng S = 20 cm², N = 100 vòng, quay đều 50 vòng/s quanh trục vuông góc với đường sức của từ trường đều B = 0,1 T. Lúc t = 0, n⃗ cùng chiều B⃗. a) Viết biểu thức từ thông. b) Viết biểu thức suất điện động cảm ứng.", en: "A flat coil, S = 20 cm², N = 100 turns, rotates at 50 revolutions per second about an axis perpendicular to a uniform field B = 0.1 T. At t = 0, n⃗ points the same way as B⃗. a) Write the flux. b) Write the induced e.m.f." } },
        { cot: [
          [
            { hinh: "../bai/hinh/vl12-b16-tu-thong.svg", w: 560, h: 330,
              alt: "Mặt phẳng S trong từ trường đều B, vectơ pháp tuyến n hợp với B góc α; Φ = BS cos α.",
              chu: { vi: "α = ωt: góc giữa n⃗ và B⃗ tăng đều theo thời gian.", en: "α = ωt: the angle between n⃗ and B⃗ grows steadily." } }
          ],
          [
            { ds: [
              { vi: "ω = 2π · 50 = 100π rad/s; S = 20·10⁻⁴ m².", en: "ω = 2π × 50 = 100π rad/s; S = 20 × 10⁻⁴ m²." },
              { vi: "Φ₀ = NBS = 100 · 0,1 · 20·10⁻⁴ = 0,02 Wb → **Φ = 0,02 cos(100πt) (Wb)**.", en: "Φ₀ = NBS = 100 × 0.1 × 20 × 10⁻⁴ = 0.02 Wb → **Φ = 0.02 cos(100πt) (Wb)**." },
              { vi: "E₀ = ωNBS = 100π · 0,02 = 2π ≈ 6,28 V → **e = 6,28 cos(100πt − π/2) (V)**.", en: "E₀ = ωNBS = 100π × 0.02 = 2π ≈ 6.28 V → **e = 6.28 cos(100πt − π/2) (V)**." },
              { vi: "e trễ pha π/2 so với Φ: khi Φ cực đại thì e = 0.", en: "e lags Φ by π/2: when Φ is maximum, e = 0." }
            ], so: true }
          ]
        ] },
        { hoi: {
          cau: { vi: "Từ thông qua một khung dây đặt trong từ trường đều đạt cực đại khi", en: "The flux through a coil in a uniform field is maximum when" },
          chon: [
            { vi: "đường sức từ vuông góc với mặt phẳng khung.", en: "the field lines are perpendicular to the plane of the coil." },
            { vi: "đường sức từ song song với mặt phẳng khung.", en: "the field lines are parallel to the plane of the coil." },
            { vi: "đường sức từ hợp với mặt phẳng khung góc 30°.", en: "the field lines make 30° with the plane of the coil." },
            { vi: "đường sức từ hợp với mặt phẳng khung góc 60°.", en: "the field lines make 60° with the plane of the coil." }
          ],
          dung: 0,
          giai: { vi: "Đường sức vuông góc với mặt khung → n⃗ song song B⃗ → α = 0, cos α = 1 → Φ cực đại.", en: "Field lines perpendicular to the plane → n⃗ parallel to B⃗ → α = 0, cos α = 1 → Φ is maximum." }
        } }
      ],
      giang: [
        ["Fifty revolutions per second gives omega equals one hundred pi radians per second.", "50 vòng/giây cho ω = 100π rad/s."],
        ["The flux changes like a cosine. Its maximum is N B S.", "Từ thông biến thiên theo hàm cosin. Giá trị cực đại là NBS."],
        ["The e.m.f. has a maximum of omega N B S, and it lags the flux by pi over two.", "Suất điện động có cực đại ωNBS và trễ pha π/2 so với từ thông."]
      ],
      hoiGV: [
        ["What is the angle alpha at time t?", "Góc α tại thời điểm t bằng bao nhiêu?", "α = ωt (because n⃗ and B⃗ have the same direction at t = 0)."],
        ["If the coil turns twice as fast, what happens to E₀?", "Nếu khung quay nhanh gấp đôi thì E₀ thế nào?", "E₀ doubles because E₀ = ωNBS (tăng gấp đôi)."]
      ],
      lenh: [["Complete worksheet number three.", "Hoàn thành phiếu học tập số 3."]],
      tu: [["revolution", "/ˌrevəˈluːʃn/", "vòng (quay)"], ["angular speed", "/ˈæŋɡjələ spiːd/", "tốc độ góc"], ["coil", "/kɔɪl/", "khung dây, cuộn dây"]],
      meo: "Theo PowerPoint PPTVL 12, “Nhiệm vụ 3 – Phiếu học tập số 3” (Ví dụ 3 SGK, Hình 20.3; đề gốc ghi “S = 20 cm” – đúng là 20 cm²). Câu hỏi nhanh từ trò chơi “Ong non”, câu 6. Có thể viết e = 6,28 sin(100πt) (V) – tương đương. Hình dùng lại từ trang bài học Bài 16."
    },

    /* ===== 11. Dạng 4: máy phát, máy biến áp, sóng ĐT ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Dạng 4. Máy phát, máy biến áp, sóng điện từ", en: "Period 2 · Type 4. Generators, transformers, EM waves" },
      tieu: { vi: "Ví dụ 5: Ba bài toán ngắn", en: "Example 5: Three short problems" },
      khoi: [
        { cot: [
          [
            { hinh: "../bai/hinh/vl12-b18-may-bien-ap.svg", w: 560, h: 330,
              alt: "Máy biến áp: lõi thép hình khung, cuộn sơ cấp N1 nối nguồn xoay chiều, cuộn thứ cấp N2 nối tải.",
              chu: { vi: "Máy biến áp lí tưởng: U₁/U₂ = N₁/N₂ = I₂/I₁.", en: "Ideal transformer: U₁/U₂ = N₁/N₂ = I₂/I₁." } }
          ],
          [
            { ds: [
              { vi: "**a) Máy biến áp:** U₁ = 380 V; U₂ = 20 V, I₂ = 1,5 A, N₂ = 20 vòng. → N₁ = N₂U₁/U₂ = **380 vòng**; I₁ = I₂U₂/U₁ = 1,5 · 20/380 ≈ **0,08 A**.", en: "**a) Transformer:** U₁ = 380 V; U₂ = 20 V, I₂ = 1.5 A, N₂ = 20 turns. → N₁ = N₂U₁/U₂ = **380 turns**; I₁ = I₂U₂/U₁ = 1.5 × 20/380 ≈ **0.08 A**." },
              { vi: "**b) Máy phát:** N = 500 vòng, B = 0,2 T, S = 50 cm², E = 220 V. → E₀ = 220√2 ≈ 311 V; ω = E₀/(NBS) = 311/(500 · 0,2 · 50·10⁻⁴) ≈ 622 rad/s → T = 2π/ω ≈ **0,01 s**.", en: "**b) Generator:** N = 500, B = 0.2 T, S = 50 cm², E = 220 V. → E₀ = 220√2 ≈ 311 V; ω = E₀/(NBS) = 311/(500 × 0.2 × 50 × 10⁻⁴) ≈ 622 rad/s → T = 2π/ω ≈ **0.01 s**." },
              { vi: "**c) Sóng điện từ:** f = 30 MHz, c = 3·10⁸ m/s → λ = c/f = 3·10⁸/(3·10⁷) = **10 m**.", en: "**c) EM wave:** f = 30 MHz, c = 3 × 10⁸ m/s → λ = c/f = 3 × 10⁸/(3 × 10⁷) = **10 m**." }
            ] }
          ]
        ] }
      ],
      giang: [
        ["In an ideal transformer, the voltage ratio equals the turns ratio.", "Trong máy biến áp lí tưởng, tỉ số điện áp bằng tỉ số số vòng."],
        ["The current ratio is the other way round.", "Tỉ số cường độ dòng điện thì ngược lại."],
        ["For a generator, remember: the r.m.s. value equals the peak value divided by root two.", "Với máy phát, nhớ: giá trị hiệu dụng bằng giá trị cực đại chia √2."]
      ],
      hoiGV: [
        ["Is the transformer in part a a step-up or a step-down transformer?", "Máy biến áp ở câu a là máy tăng áp hay hạ áp?", "Step-down: 380 V → 20 V (hạ áp)."],
        ["The coil in part b gives 220 V. What is the peak e.m.f.?", "Khung ở câu b cho 220 V. Suất điện động cực đại bằng bao nhiêu?", "E₀ = 220√2 ≈ 311 V."]
      ],
      lenh: [["Each group solves one part, then explains it to the class.", "Mỗi nhóm giải một câu rồi trình bày cho cả lớp."]],
      tu: [["primary coil", "/ˈpraɪməri kɔɪl/", "cuộn sơ cấp"], ["secondary coil", "/ˈsekəndri kɔɪl/", "cuộn thứ cấp"], ["step-down", "/ˈstep daʊn/", "hạ áp"], ["wavelength", "/ˈweɪvleŋθ/", "bước sóng"]],
      meo: "Theo PowerPoint KGV, câu 24 (máy biến áp, đáp án A), câu 23 (máy phát, đáp án A) và câu 28 (sóng điện từ, đáp án C) – đã tính lại: ω ≈ 622,3 rad/s, T ≈ 0,0101 s. Hình máy biến áp dùng lại từ trang bài học Bài 18."
    },

    /* ===== 12. Bài tập thí nghiệm ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · Bài tập thí nghiệm", en: "Period 2 · Experiment problem" },
      tieu: { vi: "Ví dụ 6 (Bài tập 4, SGK tr.88): Đo cảm ứng từ bằng cân điện tử (Bảng 20.1)", en: "Example 6 (Exercise 4, p.88): Measuring B with an electronic balance (Table 20.1)" },
      khoi: [
        { p: { vi: "Đoạn dây nằm ngang, vuông góc với B⃗ của nam châm đặt trên cân (dây không chạm nam châm). a) Vì sao cân điện tử đo được lực từ? b) Tính B.", en: "A horizontal wire is perpendicular to B⃗ of a magnet that sits on a balance (the wire does not touch it). a) Why can the balance measure the magnetic force? b) Find B." } },
        { bang: {
          dau: [{ vi: "I (A)", en: "I (A)" }, { vi: "2,5", en: "2.5" }, { vi: "5,1", en: "5.1" }, { vi: "10,1", en: "10.1" }, { vi: "20,2", en: "20.2" }, { vi: "5,1", en: "5.1" }, { vi: "10,1", en: "10.1" }],
          hang: [
            [{ vi: "L (cm)", en: "L (cm)" }, { vi: "1,2", en: "1.2" }, { vi: "1,2", en: "1.2" }, { vi: "1,2", en: "1.2" }, { vi: "1,2", en: "1.2" }, { vi: "0,7", en: "0.7" }, { vi: "0,7", en: "0.7" }],
            [{ vi: "F (N)", en: "F (N)" }, { vi: "0,008", en: "0.008" }, { vi: "0,015", en: "0.015" }, { vi: "0,030", en: "0.030" }, { vi: "0,060", en: "0.060" }, { vi: "0,009", en: "0.009" }, { vi: "0,017", en: "0.017" }],
            [{ vi: "**B = F/(IL) (T)**", en: "**B = F/(IL) (T)**" }, { vi: "0,267", en: "0.267" }, { vi: "0,245", en: "0.245" }, { vi: "0,248", en: "0.248" }, { vi: "0,248", en: "0.248" }, { vi: "0,252", en: "0.252" }, { vi: "0,240", en: "0.240" }]
          ]
        } },
        { ds: [
          { vi: "**a)** Lực từ lên dây có phương thẳng đứng (trùng phương trọng lực). Theo định luật III Newton, dây tác dụng lên nam châm lực bằng và ngược chiều → số chỉ của cân thay đổi đúng bằng độ lớn lực từ.", en: "**a)** The force on the wire is vertical (like weight). By Newton's third law, the wire pushes on the magnet with an equal, opposite force → the balance reading changes by exactly the magnetic force." },
          { vi: "**b)** B̄ ≈ 0,250 T; ΔB̄ ≈ 0,006 T → **B = 0,250 ± 0,006 T**.", en: "**b)** B̄ ≈ 0.250 T; ΔB̄ ≈ 0.006 T → **B = 0.250 ± 0.006 T**." }
        ] }
      ],
      giang: [
        ["The wire is fixed and does not touch the magnet. The magnet sits on the balance.", "Dây được giữ cố định, không chạm nam châm. Nam châm đặt trên cân."],
        ["The wire pushes back on the magnet, so the balance reading changes.", "Dây tác dụng ngược lại lên nam châm nên số chỉ của cân thay đổi."],
        ["We calculate B for each column, then the mean value and the error.", "Ta tính B cho từng cột, rồi tính giá trị trung bình và sai số."]
      ],
      hoiGV: [
        ["Remember to change L to metres. What is 1.2 centimetres in metres?", "Nhớ đổi L ra mét. 1,2 cm bằng bao nhiêu mét?", "0.012 m."],
        ["Which reading is the least reliable? Why?", "Lần đo nào kém tin cậy nhất? Vì sao?", "The first one (0.267 T): F = 0.008 N is very small, so the relative error is large (lực nhỏ, sai số tỉ đối lớn)."]
      ],
      lenh: [["Calculate B for one column each, then share your results.", "Mỗi bạn tính B cho một cột rồi chia sẻ kết quả."]],
      tu: [["electronic balance", "/ɪˌlekˈtrɒnɪk ˈbæləns/", "cân điện tử"], ["mean value", "/miːn ˈvæljuː/", "giá trị trung bình"], ["absolute error", "/ˈæbsəluːt ˈerə(r)/", "sai số tuyệt đối"]],
      meo: "SGK tr.88, Bài tập 4 (Hình 20.6, Bảng 20.1 – đã đối chiếu số liệu và đáp án B̄ = 0,250 T với lời giải SGK trên vietjack.com). Theo PowerPoint KGV, Vận dụng câu 4 (Bảng 20.1 và bảng lời giải B, ΔB) và PowerPoint PPTVL 12 (Bảng 20.1 với L = 0,7 cm ở hai cột cuối). Tính lại: B lần lượt 0,2667; 0,2451; 0,2475; 0,2475; 0,2521; 0,2405 T; trung bình 0,2499 T; sai số trung bình 0,0063 T. Bổ sung ý “định luật III Newton” cho câu a (KGV chỉ nêu lực từ thẳng đứng)."
    },

    /* ===== 13. Thí nghiệm: mô phỏng và video thật ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment" },
      tieu: { vi: "Kiểm chứng bằng thí nghiệm: định luật Lenz và F = BIL", en: "Check with experiments: Lenz's law and F = BIL" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Phòng thí nghiệm điện từ Faraday (PhET)", en: "Faraday's Electromagnetic Lab (PhET)" },
              url: "https://phet.colorado.edu/sims/html/faradays-electromagnetic-lab/latest/faradays-electromagnetic-lab_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
              kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Faraday's Electromagnetic Lab”",
              ds: [
                { vi: "Chọn màn hình Pickup Coil (cuộn dây thu nối bóng đèn); bật hiển thị đường sức (field).", en: "Choose the Pickup Coil screen (a coil with a light bulb); show the field lines." },
                { vi: "Dự đoán (Ví dụ 1): đưa cực N lại gần cuộn dây rồi kéo ra xa, đèn sáng lúc nào? Dòng điện có đổi chiều không?", en: "Predict (Example 1): move the N pole towards the coil, then away. When does the bulb light? Does the current change direction?" },
                { vi: "Quan sát: đèn chỉ sáng khi nam châm chuyển động; chuyển động nhanh hơn → sáng hơn (|e_c| = N|ΔΦ/Δt|); đổi sang vôn kế để thấy dòng đổi chiều.", en: "Observe: the bulb lights only while the magnet moves; faster → brighter (|e| = N|ΔΦ/Δt|); switch to the voltmeter to see the current reverse." },
                { vi: "Kết luận: từ thông biến thiên mới có dòng điện cảm ứng; chiều dòng điện chống lại sự biến thiên (Lenz).", en: "Conclude: only a changing flux gives an induced current; its direction opposes the change (Lenz)." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Đo lực từ F = BIL bằng cân điện tử (thí nghiệm thật)", en: "Motor effect F = BIL with a top-pan balance (real practical)" },
              yt: "X31bjQpjb9s",
              nguon: "YouTube – kênh Malmesbury Education, miễn phí",
              kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Motor Effect F=BIL - Physics A-level Practical”, tác giả Malmesbury Education",
              ghi: { vi: "Cách bố trí tương tự Hình 20.6 (Bài tập 4); thầy/cô xem trước để chọn đoạn chiếu.", en: "The set-up is like Figure 20.6 (Exercise 4); preview the video to choose the part to show." },
              ds: [
                { vi: "Hỏi trước khi xem: tăng I gấp đôi thì số chỉ của cân thay đổi thế nào? (F ∝ I → độ thay đổi gấp đôi).", en: "Ask before watching: if I doubles, how does the balance reading change? (F ∝ I → the change doubles)." },
                { vi: "Quan sát cách đặt dây cố định, nam châm trên cân, cách ghi I và số chỉ của cân.", en: "Watch how the wire is fixed, the magnets sit on the balance, and how I and the reading are recorded." },
                { vi: "Kết luận: F = Δm·g tỉ lệ với I; độ dốc đồ thị F – I bằng BL → tính được B (như Bảng 20.1).", en: "Conclude: F = Δm·g is proportional to I; the slope of the F–I graph is BL → we can find B (as in Table 20.1)." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's check our answers with a simulation and a real experiment.", "Cùng kiểm chứng đáp án bằng một mô phỏng và một thí nghiệm thật."],
        ["Move the north pole towards the coil. The bulb lights only while the magnet moves.", "Đưa cực Bắc lại gần cuộn dây. Đèn chỉ sáng khi nam châm đang chuyển động."],
        ["In the video, the magnets sit on a balance and the wire is fixed above them.", "Trong video, nam châm đặt trên cân, dây dẫn được giữ cố định phía trên."],
        ["When the current flows, the balance reading changes by the magnetic force.", "Khi có dòng điện, số chỉ của cân thay đổi đúng bằng lực từ."]
      ],
      hoiGV: [
        ["Why does the bulb go out when the magnet stops?", "Vì sao đèn tắt khi nam châm dừng lại?", "The flux no longer changes, so there is no induced e.m.f. (từ thông không biến thiên nên không có suất điện động cảm ứng)."],
        ["The reading changes by 1.5 g. What is the magnetic force? (g = 10 m/s²)", "Số chỉ của cân thay đổi 1,5 g. Lực từ bằng bao nhiêu? (g = 10 m/s²)", "F = 0.0015 × 10 = 0.015 N (F = 0,0015 · 10 = 0,015 N)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Watch the balance reading carefully.", "Quan sát kĩ số chỉ của cân."]
      ],
      tu: [["pickup coil", "/ˈpɪkʌp kɔɪl/", "cuộn dây thu"], ["top-pan balance", "/ˌtɒp pæn ˈbæləns/", "cân đĩa (cân điện tử)"], ["reading", "/ˈriːdɪŋ/", "số chỉ"], ["motor effect", "/ˈməʊtə ɪˈfekt/", "tác dụng lực từ lên dòng điện"]],
      meo: "Slide thêm, kiểm chứng Ví dụ 1 (định luật Lenz) và Ví dụ 6 (Bài tập 4, đo B bằng cân điện tử). Cần mạng: mô phỏng PhET mở ngay trên slide, video mở ngay trên slide. Không có mạng: làm thí nghiệm nam châm – ống dây – điện kế của Bài 16 nếu phòng thí nghiệm có. Câu hỏi 1,5 g ứng với cột thứ hai của Bảng 20.1 (F = 0,015 N). Video là bài thực hành chương trình A-level (Anh), dùng đơn vị SI; thầy/cô xem trước để chọn đoạn.",
      them: true
    },

    /* ===== 14. Hoạt động năng lực số / AI ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · Năng lực số & AI", en: "Period 2 · Digital skills & AI" },
      tieu: { vi: "Hoạt động số: bảng tính và “trợ lí AI” – tin nhưng phải kiểm chứng", en: "Digital task: a spreadsheet and an “AI assistant” – trust, but check" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**1. Bảng tính (1.3.NC1b, 5.2.NC1b)**", en: "**1. Spreadsheet (1.3.NC1b, 5.2.NC1b)**" } },
            { ds: [
              { vi: "Nhập Bảng 20.1 theo cột: A = I (A), B = L (cm), C = F (N).", en: "Type Table 20.1 in columns: A = I (A), B = L (cm), C = F (N)." },
              { vi: "Ô D2: `=C2/(A2*B2/100)` rồi kéo xuống → B từng lần đo.", en: "Cell D2: `=C2/(A2*B2/100)`, then fill down → B for each reading." },
              { vi: "`=AVERAGE(D2:D7)` → B̄; cột E: `=ABS(D2-$D$8)` → ΔB.", en: "`=AVERAGE(D2:D7)` → mean B; column E: `=ABS(D2-$D$8)` → ΔB." },
              { vi: "So với kết quả tính tay ở slide 12.", en: "Compare with your hand calculation on slide 12." }
            ], so: true }
          ],
          [
            { p: { vi: "**2. Cải tiến prompt, kiểm chứng AI (NLc, NLb)**", en: "**2. Improve the prompt, check the AI (NLc, NLb)**" } },
            { ds: [
              { vi: "Prompt 1 (sơ sài): “Giải bài thanh đồng treo trong từ trường.” → AI thiếu dữ kiện, có thể tự bịa số.", en: "Prompt 1 (poor): “Solve the copper rod problem.” → the AI lacks data and may invent numbers." },
              { vi: "Prompt 2 (tốt): ghi đủ dữ kiện (Ví dụ 3), yêu cầu “vẽ các lực, giải từng bước, ghi đơn vị, kiểm tra kết quả”.", en: "Prompt 2 (good): give all the data (Example 3) and ask: “draw the forces, solve step by step, give units, check the result”." },
              { vi: "Kiểm chứng: so với lời giải của lớp (I = 10√3 A, T = 2 N). AI có quên **hai dây** không? Có dùng nhầm sin thay tan không?", en: "Check: compare with the class solution (I = 10√3 A, T = 2 N). Did the AI forget the **two threads**? Did it use sin instead of tan?" }
            ], so: true }
          ]
        ] },
        { p: { vi: "**Liêm chính học thuật:** bài nộp ghi rõ phần nào có AI hỗ trợ và em đã kiểm tra lại thế nào. Không có mạng: giáo viên chiếu sẵn một lời giải AI (có lỗi) để cả lớp tìm lỗi.", en: "**Academic integrity:** say which part the AI helped with and how you checked it. No internet? The teacher shows a prepared AI solution (with a mistake) and the class finds the mistake." } }
      ],
      giang: [
        ["A spreadsheet calculates B for every reading in one second.", "Bảng tính tính B cho mọi lần đo chỉ trong một giây."],
        ["A good prompt gives all the data and asks for the steps.", "Một prompt tốt cho đủ dữ kiện và yêu cầu trình bày từng bước."],
        ["AI can make mistakes. Compare its answer with our own solution.", "AI có thể sai. Hãy so câu trả lời của nó với lời giải của chúng ta."]
      ],
      hoiGV: [
        ["Why do we divide B2 by one hundred in the formula?", "Vì sao chia B2 cho 100 trong công thức?", "To change centimetres to metres (đổi cm sang m)."],
        ["The AI says T = 4 N. Is it right?", "AI trả lời T = 4 N. Đúng không?", "No. 4 N is the total for two threads; each thread has 2 N (sai, đó là tổng của hai dây)."]
      ],
      lenh: [["Open a new spreadsheet and type the table.", "Mở bảng tính mới và nhập bảng số liệu."], ["Write your prompt, then check the AI answer with your group.", "Viết prompt rồi cùng nhóm kiểm tra câu trả lời của AI."]],
      tu: [["formula", "/ˈfɔːmjələ/", "công thức"], ["fill down", "/fɪl daʊn/", "kéo (sao chép) xuống"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"], ["check", "/tʃek/", "kiểm tra, kiểm chứng"]],
      meo: "Hoạt động cho năng lực số 1.3.NC1b, 5.2.NC1b và khung 3439 NLc, NLb (Phụ lục I/III). Bảng tính tiếng Việt có thể dùng “;” thay “,” trong hàm. Gợi ý lỗi thường gặp của AI với Ví dụ 3: dùng F = P sin 60°, quên hai dây, đổi g = 9,8 trong khi đề cho g = 10. Phụ lục nhắc “lực Lorentz” – SGK KNTT dùng lực từ F = BIL sinθ và định luật Faraday nên hoạt động bám hai nội dung này."
    },

    /* ===== 15. Luyện tập: trắc nghiệm ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "Đoạn dây dài L đặt trong từ trường đều B = 0,3 mT, hợp với đường sức góc 60°, dòng điện I = 10 A, lực từ 2·10⁻³ N. L bằng", en: "A wire of length L is in a uniform field B = 0.3 mT at 60° to the field lines; I = 10 A; the force is 2 × 10⁻³ N. L is" },
          chon: [{ vi: "32 cm", en: "32 cm" }, { vi: "133 cm", en: "133 cm" }, { vi: "16 cm", en: "16 cm" }, { vi: "77 cm", en: "77 cm" }],
          dung: 3,
          giai: { vi: "L = F/(BI sin 60°) = 2·10⁻³/(0,3·10⁻³ · 10 · 0,866) ≈ 0,77 m = 77 cm.", en: "L = F/(BI sin 60°) = 2 × 10⁻³/(0.3 × 10⁻³ × 10 × 0.866) ≈ 0.77 m = 77 cm." }
        } },
        { hoi: {
          cau: { vi: "Khung dây có diện tích 0,5 m² đặt vuông góc với B⃗, B = 0,1 T. Từ thông qua khung là 2 Wb. Số vòng dây là", en: "A coil of area 0.5 m² is perpendicular to B⃗, B = 0.1 T. The flux through it is 2 Wb. The number of turns is" },
          chon: [{ vi: "10 vòng", en: "10 turns" }, { vi: "40 vòng", en: "40 turns" }, { vi: "70 vòng", en: "70 turns" }, { vi: "100 vòng", en: "100 turns" }],
          dung: 1,
          giai: { vi: "N = Φ/(BS) = 2/(0,1 · 0,5) = 40 vòng.", en: "N = Φ/(BS) = 2/(0.1 × 0.5) = 40 turns." }
        } },
        { hoi: {
          cau: { vi: "Phần ứng của máy phát có 100 vòng; từ thông cực đại qua mỗi vòng 0,01 Wb, tần số 25 Hz; nối với R = 500 Ω. Nhiệt lượng toả ra trên R trong 1 phút là", en: "A generator armature has 100 turns; the maximum flux per turn is 0.01 Wb, f = 25 Hz; it is connected to R = 500 Ω. The heat produced in R in 1 minute is" },
          chon: [{ vi: "1 417 J", en: "1 417 J" }, { vi: "4 120 J", en: "4 120 J" }, { vi: "2 465 J", en: "2 465 J" }, { vi: "1 480 J", en: "1 480 J" }],
          dung: 3,
          giai: { vi: "E₀ = NωΦ₀ = 100 · 50π · 0,01 ≈ 157 V; E = E₀/√2 ≈ 111 V; Q = E²t/R ≈ 111² · 60/500 ≈ 1 480 J.", en: "E₀ = NωΦ₀ = 100 × 50π × 0.01 ≈ 157 V; E = E₀/√2 ≈ 111 V; Q = E²t/R ≈ 111² × 60/500 ≈ 1 480 J." }
        } }
      ],
      giang: [
        ["Work alone first, then check with your partner.", "Làm cá nhân trước, rồi kiểm tra với bạn bên cạnh."],
        ["Write the formula before you put in the numbers.", "Viết công thức trước khi thay số."]
      ],
      hoiGV: [["In question 3, why do we use the r.m.s. value?", "Ở câu 3, vì sao dùng giá trị hiệu dụng?", "Heat (Joule's law) uses r.m.s. values: Q = E²t/R (nhiệt lượng tính theo giá trị hiệu dụng)."]],
      lenh: [["You have four minutes for three questions.", "Các em có bốn phút cho ba câu."]],
      tu: [["armature", "/ˈɑːmətʃə(r)/", "phần ứng"], ["resistor", "/rɪˈzɪstə(r)/", "điện trở"], ["heat", "/hiːt/", "nhiệt lượng"]],
      meo: "Theo PowerPoint KGV, câu 18, 22, 27. Câu 18 đã sửa số liệu: đề gốc I = 0,1 A cho L ≈ 77 m, không có trong phương án → đổi I = 10 A để đáp án 77 cm đúng. Câu 27 tính lại: Q ≈ 1 480,4 J. Còn thời gian: dùng đề luyện tập Bài 20 trên trang."
    },

    /* ===== 16. Luyện tập: hộp quà ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Cuộn thứ cấp của máy biến áp được nối với", en: "The secondary coil of a transformer is connected to" },
              chon: ["Nguồn một chiều / a DC source", "Nguồn xoay chiều / an AC source", "Tải tiêu thụ điện / the load", "Một cuộn dây khác / another coil"], dung: 2,
              dap: { vi: "Tải tiêu thụ điện (cuộn sơ cấp nối với nguồn xoay chiều).", en: "The load (the primary coil is connected to the AC source)." } },
            { cau: { vi: "Máy phát điện xoay chiều gồm hai bộ phận chính là", en: "The two main parts of an AC generator are" },
              chon: ["Phần cảm và phần ứng / the field magnet and the armature", "Phần điện và phần từ / the electric part and the magnetic part", "Phần cảm và phần điện / the field magnet and the electric part", "Lõi thép và vỏ / the core and the case"], dung: 0,
              dap: { vi: "Phần cảm (tạo từ trường) và phần ứng (tạo ra dòng điện).", en: "The field magnet (makes the field) and the armature (produces the current)." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Trong vùng không gian có từ trường biến thiên theo thời gian thì xuất hiện", en: "Where a magnetic field changes with time, there appears" },
              chon: ["Lực từ / a magnetic force", "Điện trường xoáy / an induced (vortex) electric field", "Điện trường tĩnh / an electrostatic field", "Dòng điện không đổi / a direct current"], dung: 1,
              dap: { vi: "Điện trường xoáy (đường sức là những đường cong kín).", en: "An induced electric field (its field lines are closed curves)." } },
            { cau: { vi: "Dây đàn ghi ta điện được làm bằng", en: "Electric guitar strings are made of" },
              chon: ["Thép / steel", "Nhôm / aluminium", "Đồng / copper", "Nhựa / plastic"], dung: 0,
              dap: { vi: "Thép (vật liệu từ): dây rung làm biến thiên từ thông qua cuộn dây của bộ thu → tạo ra dòng điện cảm ứng.", en: "Steel (a magnetic material): the vibrating string changes the flux through the pickup coil → an induced current." } },
            { cau: { vi: "Sóng điện từ tại M có E₀, B₀. Khi cảm ứng từ tại M bằng 0,5B₀ thì cường độ điện trường bằng", en: "An EM wave at M has peaks E₀ and B₀. When B = 0.5B₀ at M, E is" },
              chon: ["0,5E₀ / 0.5E₀", "E₀", "2E₀", "0,25E₀ / 0.25E₀"], dung: 0,
              dap: { vi: "E⃗ và B⃗ dao động cùng pha → E/E₀ = B/B₀ → E = 0,5E₀.", en: "E⃗ and B⃗ oscillate in phase → E/E₀ = B/B₀ → E = 0.5E₀." } },
            { cau: { vi: "Khung dây tam giác MNP vuông tại M, góc N = 30°, đặt vuông góc với B⃗. Lực từ lên cạnh MN là 0,3 N. Lực từ lên cạnh NP là", en: "A right-angled triangle loop MNP (right angle at M, angle N = 30°) is perpendicular to B⃗. The force on side MN is 0.3 N. The force on side NP is" },
              chon: ["0,2√3 N ≈ 0,35 N / 0.2√3 N ≈ 0.35 N", "0,6 N / 0.6 N", "0,15 N / 0.15 N", "0,3 N / 0.3 N"], dung: 0,
              dap: { vi: "F tỉ lệ với chiều dài: NP = MN/cos 30° → F_NP = 0,3/cos 30° = 0,2√3 N; góc giữa hai lực bằng góc giữa hai dòng điện: 150°.", en: "F is proportional to length: NP = MN/cos 30° → F_NP = 0.3/cos 30° = 0.2√3 N; the angle between the forces equals the angle between the currents: 150°." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “F = BIL sinθ”.", en: "Read aloud in English: “F = BIL sinθ”." },
              dap: { vi: "“F equals B I L sine theta.”", en: "“F equals B I L sine theta.”" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""], ["Can you explain your answer?", "Em giải thích được không?", ""]],
      lenh: [["You have fifteen seconds to discuss with your team.", "Các em có mười lăm giây để bàn với đội."], ["Who will answer for your team?", "Ai trả lời thay cho đội?"]],
      tu: [["load", "/ləʊd/", "tải tiêu thụ"], ["pickup", "/ˈpɪkʌp/", "bộ thu (đàn ghi ta điện)"], ["in phase", "/ɪn feɪz/", "cùng pha"]],
      meo: "Theo PowerPoint KGV, câu 1, 3, 5, 6, 20 và trò chơi “Ong non” của PowerPoint PPTVL 12 (câu 4 – khung tam giác: phương án đúng trong tệp gốc bị mất chữ; tính lại F_NP = 0,2√3 N ≈ 0,346 N, góc giữa hai lực 150°)."
    },

    /* ===== 17. Vận dụng ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: lực từ lên khung dây, từ thông, ứng dụng thực tế", en: "Application: force on a loop, flux, real uses" },
      khoi: [
        { cot: [
          [
            { hinh: "vl12-bai20/khung-nen.svg", w: 800, h: 380,
              alt: "Khung dây hình chữ nhật có dòng điện ngược chiều kim đồng hồ, đặt trong từ trường hướng vào trong mặt phẳng; lực từ trên bốn cạnh đều hướng vào trong.",
              chu: { vi: "Bài tập 1 SGK tr.88 (Hình 20.4): mặt khung vuông góc với B⃗ → các lực từ cùng nằm trong mặt khung, hướng vào trong → **nén khung**, khung không quay.", en: "Exercise 1, p.88 (Fig. 20.4): the loop is perpendicular to B⃗ → all forces lie in its plane and point inwards → they **squeeze the loop**; it does not rotate." } }
          ],
          [
            { p: { vi: "**Bài tập 3 (tr.88):** S = 40 cm², B = 0,1 T, mặt vòng dây hợp với B⃗ góc 30° → góc giữa n⃗ và B⃗ là α = 60°.", en: "**Exercise 3 (p.88):** S = 40 cm², B = 0.1 T, the plane makes 30° with B⃗ → the angle between n⃗ and B⃗ is α = 60°." } },
            { p: { vi: "Φ = BS cos α = 0,1 · 40·10⁻⁴ · cos 60° = **2·10⁻⁴ Wb**.", en: "Φ = BS cos α = 0.1 × 40 × 10⁻⁴ × cos 60° = **2 × 10⁻⁴ Wb**." } },
            { p: { vi: "**Tìm tòi mở rộng:** giải thích phanh điện từ, bếp từ, sạc điện thoại không dây bằng hiện tượng cảm ứng điện từ (từ trường biến thiên → dòng điện cảm ứng).", en: "**Explore:** explain electromagnetic brakes, induction cookers and wireless phone chargers with electromagnetic induction (changing field → induced current)." } }
          ]
        ] }
      ],
      giang: [
        ["When the loop is perpendicular to B, all the forces are in the plane of the loop.", "Khi khung vuông góc với B, mọi lực từ đều nằm trong mặt phẳng khung."],
        ["They squeeze or stretch the loop, but they do not turn it.", "Chúng nén hoặc làm dãn khung, nhưng không làm khung quay."],
        ["Be careful: thirty degrees is the angle with the plane, not with the normal.", "Cẩn thận: 30° là góc với mặt phẳng, không phải với pháp tuyến."]
      ],
      hoiGV: [
        ["If we reverse the current, what happens to the loop?", "Nếu đổi chiều dòng điện thì khung thế nào?", "The forces point outwards: the loop is stretched (lực hướng ra, khung bị dãn)."],
        ["How does an induction cooker heat the pot?", "Bếp từ làm nóng nồi như thế nào?", "A changing magnetic field makes induced currents in the pot base, and they heat it (dòng điện cảm ứng trong đáy nồi toả nhiệt)."]
      ],
      lenh: [["Explain one of these devices to your partner in one minute.", "Giải thích một thiết bị cho bạn bên cạnh trong một phút."]],
      tu: [["squeeze", "/skwiːz/", "nén, ép"], ["induction cooker", "/ɪnˈdʌkʃn ˈkʊkə(r)/", "bếp từ"], ["wireless charger", "/ˈwaɪələs ˈtʃɑːdʒə(r)/", "sạc không dây"], ["electromagnetic brake", "/ɪˌlektrəʊmæɡˈnetɪk breɪk/", "phanh điện từ"]],
      meo: "SGK tr.88, Bài tập 1 và 3 (đáp án SGK: C – nén khung; Φ = 2·10⁻⁴ Wb, đã đối chiếu vietjack.com). Theo PowerPoint KGV và PPTVL 12, phần “Vận dụng” (SGK câu 1, 3) và “Tìm tòi mở rộng” của PPTVL 12. Câu 3: lời giải KGV ghi cos 30° → 3,5·10⁻⁴ Wb là nhầm góc; đúng là 2·10⁻⁴ Wb. Hình 20.4 SGK không đọc được: hình vẽ chọn chiều dòng điện để lực nén khung (như đáp án C của KGV). Bài tập 2 (Hình 20.5) giao về nhà – đáp án SGK: dòng điện cảm ứng chạy theo thứ tự B → A → D → C."
    },

    /* ===== 18. Củng cố: đúng/sai ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows a card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Từ thông là một đại lượng có hướng.", en: "Magnetic flux is a vector quantity.", dung: false,
              giai: { vi: "Sai. Từ thông là đại lượng đại số (vô hướng, có thể âm, dương hoặc bằng 0).", en: "False. Magnetic flux is a scalar (it can be positive, negative or zero)." } },
            { vi: "Dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra chống lại sự biến thiên của từ thông qua mạch.", en: "The induced current flows so that its field opposes the change in flux through the circuit.", dung: true,
              giai: { vi: "Đúng (định luật Lenz).", en: "True (Lenz's law)." } },
            { vi: "Khung dây chuyển động tịnh tiến (nhanh dần) trong từ trường đều rộng, mặt khung luôn vuông góc với đường sức, thì từ thông qua khung thay đổi.", en: "A loop moves without turning (speeding up) in a wide uniform field, always perpendicular to the field lines: the flux through it changes.", dung: false,
              giai: { vi: "Sai. B, S, α không đổi → Φ không đổi, không có dòng điện cảm ứng.", en: "False. B, S and α stay the same → Φ does not change, no induced current." } },
            { vi: "Điện trường xoáy có đường sức là những đường cong không kín.", en: "An induced (vortex) electric field has open field lines.", dung: false,
              giai: { vi: "Sai. Đường sức của điện trường xoáy là những đường cong kín.", en: "False. Its field lines are closed curves." } },
            { vi: "Sóng điện từ không lan truyền được trong chân không.", en: "Electromagnetic waves cannot travel in a vacuum.", dung: false,
              giai: { vi: "Sai. Sóng điện từ truyền được trong chân không với tốc độ c = 3·10⁸ m/s.", en: "False. They travel in a vacuum at c = 3 × 10⁸ m/s." } },
            { vi: "Tại một điểm có sóng điện từ truyền qua, E⃗ và B⃗ luôn dao động cùng pha.", en: "At a point where an EM wave passes, E⃗ and B⃗ always oscillate in phase.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Máy biến áp gồm hai cuộn dây có cùng số vòng.", en: "A transformer has two coils with the same number of turns.", dung: false,
              giai: { vi: "Sai. Hai cuộn có số vòng khác nhau thì mới biến đổi được điện áp.", en: "False. The coils have different numbers of turns, so the voltage changes." } },
            { vi: "Xung quanh chỗ có tia lửa điện có điện từ trường.", en: "There is an electromagnetic field around an electric spark.", dung: true,
              giai: { vi: "Đúng. Tia lửa điện là dòng điện biến thiên rất nhanh → sinh ra điện từ trường (sóng điện từ).", en: "True. A spark is a very fast-changing current → it makes an electromagnetic field (EM waves)." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."], ["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["scalar", "/ˈskeɪlə(r)/", "vô hướng"], ["vacuum", "/ˈvækjuːm/", "chân không"], ["spark", "/spɑːk/", "tia lửa điện"]],
      meo: "Theo PowerPoint KGV, câu 2, 11, 13, 19 và trò chơi “Ong non” (PPTVL 12) câu 5, 8, 9. Đã chuyển sang dạng đúng/sai để củng cố nhanh."
    },

    /* ---- Thêm: ghép thẻ ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["magnetic force", "lực từ"],
            ["magnetic flux density", "cảm ứng từ"],
            ["magnetic flux", "từ thông"],
            ["induced current", "dòng điện cảm ứng"],
            ["electromotive force", "suất điện động"],
            ["left-hand rule", "quy tắc bàn tay trái"],
            ["transformer", "máy biến áp"],
            ["secondary coil", "cuộn thứ cấp"],
            ["r.m.s. value", "giá trị hiệu dụng"],
            ["electromagnetic wave", "sóng điện từ"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What is the difference between magnetic flux and magnetic flux density?", "Từ thông và cảm ứng từ khác nhau thế nào?", "Flux Φ = BS cos α (Wb); flux density is B (T) – từ thông (Wb), cảm ứng từ (T)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read the word aloud, please.", "Em đọc to từ đó nhé."]],
      tu: [["match", "/mætʃ/", "ghép, nối"], ["electromotive force", "/ɪˌlektrəʊˈməʊtɪv fɔːs/", "suất điện động"]],
      meo: "Phần thêm. Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Hết giờ thì giao về nhà ôn từ vựng."
    },

    /* ===== 19. Tổng kết + về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Tổng kết và nhiệm vụ về nhà", en: "Summary and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Lực từ: F = BIL sinθ (θ giữa B⃗ và dòng điện), chiều theo quy tắc bàn tay trái.", en: "Magnetic force: F = BIL sinθ (θ between B⃗ and the current); direction by the left-hand rule." },
          { vi: "Từ thông: Φ = NBS cos α (α giữa B⃗ và n⃗). Suất điện động cảm ứng: |e_c| = N|ΔΦ/Δt|; chiều dòng điện cảm ứng theo định luật Lenz.", en: "Flux: Φ = NBS cos α (α between B⃗ and n⃗). Induced e.m.f.: |e_c| = N|ΔΦ/Δt|; direction of the induced current by Lenz's law." },
          { vi: "Khung quay đều: E₀ = ωNBS, E = E₀/√2. Máy biến áp lí tưởng: U₁/U₂ = N₁/N₂ = I₂/I₁. Sóng điện từ: λ = c/f.", en: "Rotating coil: E₀ = ωNBS, E = E₀/√2. Ideal transformer: U₁/U₂ = N₁/N₂ = I₂/I₁. EM waves: λ = c/f." }
        ] },
        { ds: [
          { vi: "**Sản phẩm số (3.1.NC1b):** thiết kế sơ đồ tư duy số (phần mềm vẽ sơ đồ hoặc 3–5 trang chiếu) tổng hợp mọi công thức trọng tâm của chương Từ trường, mỗi công thức một ví dụ có số. Ghi rõ phần nào có AI hỗ trợ.", en: "**Digital product (3.1.NC1b):** design a digital mind map (a mind-map app or 3–5 slides) with all the key formulas of the Magnetic fields chapter, each with one worked example. Say which part AI helped with." },
          { vi: "Làm Bài tập 2 SGK tr.88 (Hình 20.5) và bài tập Chương III trong sách bài tập; làm đề luyện tập Bài 20 trên trang.", en: "Do Exercise 2 on p.88 of the textbook (Fig. 20.5) and the Chapter III exercises in the workbook; do the Lesson 20 practice test on the website." },
          { vi: "Chuẩn bị Chương IV. Vật lí hạt nhân – Bài 21. Cấu trúc hạt nhân.", en: "Prepare Chapter IV. Nuclear physics – Lesson 21. The structure of the nucleus." }
        ], so: true }
      ],
      giang: [
        ["Let's sum up the four types of problems we solved today.", "Cùng tổng kết bốn dạng bài tập hôm nay."],
        ["For homework, design a digital mind map of the whole chapter.", "Bài về nhà: thiết kế sơ đồ tư duy số cho cả chương."],
        ["Next time we start nuclear physics.", "Buổi sau chúng ta bắt đầu học vật lí hạt nhân."]
      ],
      hoiGV: [["Which formula did you find the most difficult today?", "Hôm nay em thấy công thức nào khó nhất?", ""]],
      lenh: [["Send your mind map to me before the next lesson.", "Gửi sơ đồ tư duy cho thầy/cô trước buổi học sau."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["nuclear physics", "/ˈnjuːkliə ˈfɪzɪks/", "vật lí hạt nhân"]],
      meo: "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (ôn kiến thức, Vận dụng và SBT, xem trước Bài 21) và PPTVL 12. Sơ đồ tư duy số đáp ứng năng lực số 3.1.NC1b. Tiêu chí gợi ý: đủ công thức (4 điểm), đơn vị và ý nghĩa góc đúng (3 điểm), ví dụ có số (2 điểm), trình bày, ghi nguồn (1 điểm)."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 21. Cấu trúc hạt nhân.", en: "See you in Lesson 21. The structure of the nucleus." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
