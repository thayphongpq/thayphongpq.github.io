/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 28. Động lượng
   Nguồn:
   - KHÔNG CÓ POWERPOINT: đã tìm trong thư mục "LÝ 10" trên Google Drive (tìm theo "28", "động lượng", "dong luong")
     – chỉ có Bài 29 (Bảo toàn động lượng) và Bài 30 (Thực hành), không có tệp Bài 28 → bài soạn theo SGK Vật lí 10 KNTT,
     Phụ lục I/III và trang bài học đã có.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 28;
     năng lực số 1.1.NC1b, 1.2.NC1b, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLb.
   - Trang bài học bai/vl10-b28-dong-luong.json (tên tiếng Anh, thuật ngữ, ví dụ 1–3, câu tự kiểm tra 2, 4, 5).
   Hình: dùng lại ../bai/hinh/vl10-b28-bong-dap-tuong.svg, ../bai/hinh/vl10-b28-luc-va-cham.svg;
   hình mới tự vẽ: vl10-bai28/p-va-wd.svg (so sánh động lượng – động năng, sơ đồ minh hoạ).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: động lượng p⃗ = m v⃗ (độ lớn p = mv), xung lượng F⃗Δt, động năng W_đ (tiếng Anh E_k).
   Thầy/cô nên kiểm tra lại:
   - Cách chia mục I (Động lượng), II (Xung lượng của lực, F⃗Δt = Δp⃗), III (Ứng dụng) theo trang bài học và Phụ lục I;
     nếu SGK KNTT xếp “mối liên hệ giữa lực và tốc độ thay đổi động lượng” sang bài khác thì dời slide 10–13 cho khớp.
   - Ví dụ quả bóng tennis (slide 15): khối lượng ≈ 58 g theo quy chuẩn bóng tennis; tốc độ và thời gian tiếp xúc
     (20 m/s, 30 m/s, 0,005 s) là SỐ LIỆU MINH HOẠ. Ví dụ cú sút bóng đá (25 m/s, 0,01 s) cũng là số liệu minh hoạ.
   - Thời gian dừng có/không có túi khí (0,2 s; 0,01 s) theo trang bài học, là số liệu minh hoạ.
   Rà soát 13/12/2026: đối chiếu cấu trúc SGK (I. Động lượng; II. Xung lượng của lực, liên hệ F⃗Δt = Δp⃗, dạng tổng quát
   định luật 2 Newton – theo tóm tắt lí thuyết KNTT trên vietjack.com) → giữ slide 10–13; tính lại mọi phép tính (đúng);
   tiếng Anh: “size” → “magnitude” (8 chỗ, thêm từ magnitude ở slide 6); hình: sửa nhãn p_B đè nhau ở p-va-wd.svg,
   thay 2 hình chung (chỉ tiếng Việt) bằng bản sao song ngữ vl10-bai28/bong-dap-tuong.svg, vl10-bai28/luc-va-cham.svg;
   thêm slide 14 thí nghiệm (them): PhET Collision Lab (màn Intro, bật mũi tên Momentum) + video YouTube “Throwing an egg
   into a bedsheet” (MillerSTEM); slide 14–23 cũ thành 15–24, đã sửa các chỗ nhắc số slide; thêm khbd 8 hoạt động.
   Thầy xem lại: tiết 1 (slide 1–11) dự kiến 50 phút – nếu thiếu giờ chuyển ví dụ 1 sang đầu tiết 2; mục “III. Ứng dụng”
   là cách chia của người soạn (tóm tắt lí thuyết SGK không có mục III riêng). */
window.BAI_GIANG = {
  ma: "vl10-bai28",
  tomTat: "../#/bai/bai-28-dong-luong",
  tieuDe: { vi: "Bài 28. Động lượng", en: "Lesson 28. Momentum" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl10-bai28.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 28 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.", en: "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the PhET simulation and the video." },
        { vi: "Thí nghiệm thả trứng: 2 quả trứng luộc, 1 chiếc gối (hoặc tấm vải căng), khay hứng; quả bóng nhẹ để làm mẫu bóng bật tường.", en: "Egg-drop demo: 2 boiled eggs, a pillow (or a stretched cloth), a tray; a light ball for the wall-bounce demo." },
        { vi: "Phiếu học tập: bảng so sánh động lượng – động năng, bảng tiêu chí đánh giá video (slide 16); thẻ Đúng/Sai; bộ thẻ ghép Anh – Việt.", en: "Worksheets: momentum–kinetic energy table, video checklist (slide 16); TRUE/FALSE cards; English–Vietnamese word cards." }
      ],
      hs: [
        { vi: "SGK Vật lí 10 (Kết nối tri thức), vở ghi, máy tính cầm tay.", en: "Physics 10 textbook, notebook, calculator." },
        { vi: "Ôn định luật 2 Newton (F = ma) và động năng (W_đ = ½mv²); mỗi nhóm một điện thoại/máy tính bảng có mạng để tìm video và làm sơ đồ tư duy.", en: "Review Newton's second law (F = ma) and kinetic energy (½mv²); one phone or tablet with Internet per group for videos and mind maps." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu và khởi động", en: "Warm-up" }, slide: [1, 5], tiet: 1,
        mucTieu: { vi: "Ôn định luật Newton, động năng; tạo nhu cầu tìm một đại lượng gồm cả khối lượng và vận tốc.", en: "Review Newton's laws and kinetic energy; feel the need for a quantity that combines mass and velocity." },
        noiDung: { vi: "Mục tiêu, năng lực số và AI; ô chữ 8 hàng, từ khoá MOMENTUM; tình huống bóng bàn – bi sắt, xe tải – xe đạp, quả trứng rơi.", en: "Objectives, digital skills and AI; an 8-row crossword with the keyword MOMENTUM; the table-tennis ball and iron ball, lorry and bicycle, falling egg." },
        sanPham: { vi: "Từ khoá MOMENTUM; câu trả lời: tác dụng truyền chuyển động phụ thuộc cả m và v; dự đoán về quả trứng.", en: "The keyword MOMENTUM; the answer that the effect depends on both m and v; a guess about the egg." },
        toChuc: {
          chuyenGiao: "GV chào lớp, giới thiệu bài và mục tiêu (slide 1–3, 4 phút); chia lớp 4 đội, phổ biến luật ô chữ: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 4); nêu 3 tình huống (slide 5).",
          thucHien: "Các đội chọn hàng, nghe gợi ý tiếng Anh, thảo luận 15 giây; sau ô chữ, học sinh thảo luận cặp 1 phút về 3 tình huống; GV có thể thả thật quả trứng luộc xuống gối.",
          baoCao: "Đội trả lời đúng đánh vần từ bằng tiếng Anh; vài cặp nêu câu trả lời tình huống; lớp chọn đáp án câu hỏi nhanh.",
          ketLuan: "GV chốt: cần đại lượng gồm cả m và v⃗ – đó là động lượng (momentum); giữ câu hỏi quả trứng để trả lời ở slide 13."
        } },
      { ten: { vi: "Hình thành kiến thức I: Động lượng; so sánh động lượng và động năng", en: "Momentum; momentum and kinetic energy" }, slide: [6, 8], tiet: 1,
        mucTieu: { vi: "Phát biểu định nghĩa, viết công thức, nêu đơn vị động lượng; tính động lượng trong chuyển động thẳng; so sánh động lượng (vectơ) và động năng (vô hướng).", en: "Define momentum (formula, unit); calculate it for straight-line motion; compare momentum (vector) and kinetic energy (scalar)." },
        noiDung: { vi: "p⃗ = m v⃗, đơn vị kg·m/s; bảng so sánh động lượng viên đạn, bóng đá, học sinh, xe tải; bảng động lượng – động năng, W_đ = p²/(2m), hình hai ô tô ngược chiều.", en: "p⃗ = m v⃗, unit kg m/s; the bullet, football, student and lorry table; the momentum–kinetic energy table, E_k = p²/(2m), two cars moving towards each other." },
        sanPham: { vi: "Công thức trong vở; đáp án câu hỏi nhanh (3 kg·m/s; xe tải lớn hơn 2,5 lần; p tăng 2 lần, W_đ tăng 4 lần); bảng so sánh hoàn chỉnh.", en: "Formula in notebooks; quick-question answers (3 kg m/s; the lorry, 2.5 times; p doubles, E_k ×4); the completed table." },
        toChuc: {
          chuyenGiao: "GV giới thiệu định nghĩa (slide 6, 6 phút); giao học sinh tính cột p = mv theo cặp (slide 7, 5 phút); giao nhóm 4 hoàn thành bảng so sánh động lượng – động năng (slide 8, 6 phút).",
          thucHien: "Học sinh tính bằng máy tính cầm tay, nhớ đổi g → kg, km/h → m/s; nhóm thảo luận cột “Loại đại lượng”, “Phụ thuộc v”; GV đi quanh lớp hỗ trợ bằng câu lệnh tiếng Anh ngắn.",
          baoCao: "Đại diện cặp đọc kết quả bằng tiếng Anh (“five kilogram metres per second”); một nhóm trình bày bảng so sánh; lớp chọn đáp án câu hỏi nhanh.",
          ketLuan: "GV chốt: động lượng là vectơ cùng hướng vận tốc, p = mv, đơn vị kg·m/s; động năng vô hướng, tỉ lệ v²; W_đ = p²/(2m). Học sinh chép bảng vào vở."
        } },
      { ten: { vi: "Hình thành kiến thức II: Xung lượng của lực; liên hệ xung lượng và độ biến thiên động lượng", en: "Impulse; impulse and change in momentum" }, slide: [9, 11], tiet: 1,
        mucTieu: { vi: "Phát biểu định nghĩa, viết công thức, nêu đơn vị xung lượng của lực; thiết lập F⃗Δt = Δp⃗ và dạng F⃗ = Δp⃗/Δt của định luật 2 Newton; tính Δp khi vật đổi chiều.", en: "Define impulse (formula, unit); derive F⃗Δt = Δp⃗ and F⃗ = Δp⃗/Δt; find Δp when an object reverses." },
        noiDung: { vi: "Xung lượng F⃗Δt, đơn vị N·s; từ F = ma suy ra F⃗Δt = Δp⃗; ví dụ 1 bóng đập tường (Δp = 9 kg·m/s; F = 180 N).", en: "Impulse F⃗Δt, unit N s; from F = ma to F⃗Δt = Δp⃗; Example 1, a ball bouncing off a wall (Δp = 9 kg m/s; F = 180 N)." },
        sanPham: { vi: "Đáp án câu hỏi nhanh (10 N·s; 60 kg·m/s hướng xuống); phép biến đổi trong vở; lời giải ví dụ 1 có hình vẽ chiều dương.", en: "Quick-question answers (10 N s; 60 kg m/s downwards); the derivation in notebooks; the Example 1 solution with a positive direction drawn." },
        toChuc: {
          chuyenGiao: "GV nêu định nghĩa xung lượng với ví dụ đá bóng, vợt tennis (slide 9, 5 phút); hướng dẫn học sinh tự biến đổi từ F = ma (slide 10, 6 phút); giao ví dụ 1 cá nhân (slide 11, 5 phút): “Draw the arrows for p₁ and p₂ first.”",
          thucHien: "Học sinh biến đổi từng bước vào vở; giải ví dụ 1, vẽ mũi tên p₁, p₂ và chiều dương; GV quan sát lỗi lấy 5 − 4 = 1.",
          baoCao: "Một học sinh lên bảng trình bày phép biến đổi, một học sinh giải ví dụ 1; lớp nhận xét về dấu của p₁.",
          ketLuan: "GV chốt: F⃗Δt = Δp⃗; 1 N·s = 1 kg·m/s; tính trên một phương phải chọn chiều dương và xét dấu. Hết tiết 1 (nếu thiếu giờ, ví dụ 1 chuyển sang đầu tiết 2)."
        } },
      { ten: { vi: "Hình thành kiến thức II (tiếp) và III: túi khí, ứng dụng, thí nghiệm kiểm chứng, động lượng trong thể thao", en: "Airbags, applications, experiment corner, momentum in sport" }, slide: [12, 15], tiet: 2,
        mucTieu: { vi: "Giải thích vì sao túi khí, đệm, khuỵu gối giảm chấn thương dựa vào F = Δp/Δt; phân tích sự thay đổi động lượng trong thể thao, đề xuất vấn đề nghiên cứu.", en: "Explain why airbags, padding and bent knees reduce injuries using F = Δp/Δt; analyse momentum changes in sport and ask research questions." },
        noiDung: { vi: "Ví dụ 2, 3 ô tô – túi khí (150 000 N; 90 000 N và 4 500 N); bảng muốn lực nhỏ / muốn lực lớn; mô phỏng PhET Collision Lab và video ném trứng vào tấm ga; bài tennis (580 N), bóng đá (1 125 N).", en: "Examples 2 and 3 (150 000 N; 90 000 N and 4 500 N); the small-force / large-force table; PhET Collision Lab and the egg-into-a-bedsheet video; tennis (580 N) and football (1 125 N)." },
        sanPham: { vi: "Lời giải ví dụ 2, 3; câu trả lời quả trứng; dự đoán được mô phỏng và video xác nhận; lời giải tennis, bóng đá; một câu hỏi nghiên cứu của mỗi cặp.", en: "Solutions to Examples 2 and 3; the egg answer; predictions checked by the simulation and the video; tennis and football solutions; one research question per pair." },
        toChuc: {
          chuyenGiao: "GV chia nửa lớp làm ví dụ 2, nửa làm ví dụ 3 (slide 12, 6 phút); nêu lại câu hỏi quả trứng, cho cả lớp nhảy tại chỗ khuỵu gối / thẳng chân (slide 13, 5 phút); slide 14 (phần thêm, 5 phút): yêu cầu dự đoán trước khi chạy mô phỏng và xem video; giao bài thể thao theo cặp (slide 15, 5 phút).",
          thucHien: "Học sinh giải, so sánh hai đồ thị F–t có diện tích bằng nhau; điền bảng ứng dụng; ghi dự đoán, quan sát mũi tên động lượng trong mô phỏng và tấm ga lõm trong video; cặp giải tennis/bóng đá rồi giảng cho nhau.",
          baoCao: "Đại diện hai nửa lớp trình bày, so sánh F₁ và F₂ (gấp 20 lần); học sinh giải thích quả trứng bằng tiếng Anh ngắn (“The pillow makes Δt longer”); vài cặp đọc câu hỏi nghiên cứu.",
          ketLuan: "GV chốt: cùng Δp, Δt càng dài thì lực càng nhỏ (túi khí, dây an toàn, mũ bảo hiểm); muốn lực lớn thì rút ngắn Δt (búa, đục). Thiếu giờ thì bỏ slide 14 hoặc chỉ chiếu video."
        } },
      { ten: { vi: "Năng lực số và tích hợp AI: tìm kiếm, đánh giá video túi khí, sơ đồ tư duy; AI dự báo lực va chạm", en: "Digital skills and AI" }, slide: [16, 17], tiet: 2,
        mucTieu: { vi: "Tìm kiếm, lọc và đánh giá video về túi khí, thể thao (1.1.NC1b, 1.2.NC1b); tạo sơ đồ tư duy so sánh p⃗ và W_đ (3.1.NC1b); trình bày quy trình AI xử lí dữ liệu m, v và đánh giá độ chính xác dự báo (NLc, NLb).", en: "Search, filter and judge airbag and sport videos; make a mind map comparing p⃗ and E_k; describe how an AI processes m and v and judge its predictions." },
        noiDung: { vi: "Từ khoá tìm kiếm, bảng tiêu chí đánh giá video; sơ đồ tư duy “Động lượng và động năng”; bảng dữ liệu vào – xử lí – kết quả; câu trả lời mẫu của AI cài 2 lỗi.", en: "Search keywords and the video checklist; the mind map “Momentum and kinetic energy”; input – processing – output table; a sample AI answer with two mistakes." },
        sanPham: { vi: "Bảng tiêu chí đã điền cho một video; sơ đồ tư duy (hoàn thành ở nhà, đăng Padlet); hai lỗi của AI và lời giải đúng (Δp = 9 kg·m/s; F = 180 N).", en: "A completed checklist for one video; a mind map (finished at home, posted on Padlet); the two AI mistakes and the correct answer (9 kg m/s; 180 N)." },
        toChuc: {
          chuyenGiao: "GV chiếu một video túi khí đã chọn (slide 16, 5 phút), giao nhóm điền bảng tiêu chí; giao nhiệm vụ tìm hai lỗi trong câu trả lời mẫu của AI (slide 17, 5 phút). Lớp không có mạng: dùng video đã tải về và câu trả lời mẫu trên slide.",
          thucHien: "Nhóm xem video, điền Có/Không từng tiêu chí; đọc câu trả lời AI, đối chiếu với ví dụ 1 (slide 11) và bảng so sánh (slide 8).",
          baoCao: "Nhóm nêu kết luận về độ tin cậy của video; học sinh chỉ ra lỗi 1 (quên hướng) và lỗi 2 (p tỉ lệ v, W_đ tỉ lệ v²).",
          ketLuan: "GV nhấn mạnh: luôn kiểm tra nguồn và kiến thức vật lí trước khi tin video hay AI; dự báo sai trong an toàn giao thông có thể nguy hiểm. Sơ đồ tư duy giao về nhà."
        } },
      { ten: { vi: "Luyện tập", en: "Practice" }, slide: [18, 19], tiet: 2,
        mucTieu: { vi: "Vận dụng F⃗Δt = Δp⃗ và so sánh động lượng – động năng trong bài tập; củng cố từ vựng tiếng Anh.", en: "Use F⃗Δt = Δp⃗ and compare momentum and kinetic energy in problems; practise the English words." },
        noiDung: { vi: "Bài thủ môn bắt bóng (80 N, 400 N); bài ô tô tăng tốc (Δp = 12 000 kg·m/s, W_đ tăng 4 lần); trò chơi hộp quà bí mật.", en: "The goalkeeper problem (80 N, 400 N); the car speeding up (Δp = 12 000 kg m/s, E_k ×4); the mystery-box game." },
        sanPham: { vi: "Lời giải hai bài tập; điểm các đội trong trò chơi.", en: "Solutions to the two problems; team scores in the game." },
        toChuc: {
          chuyenGiao: "GV giao bài 1 cá nhân, bài 2 theo cặp (slide 18, 6 phút); tổ chức trò chơi hộp quà theo 4 đội (slide 19, 6 phút).",
          thucHien: "Học sinh giải vào vở; các đội chọn hộp, có 20 giây thảo luận, trả lời bằng tiếng Anh hoặc tiếng Việt.",
          baoCao: "Hai học sinh lên bảng trình bày; đội trả lời tiếng Anh đúng được 2 điểm.",
          ketLuan: "GV sửa lỗi thường gặp: quên đổi tấn → kg, quên dấu khi vật đổi chiều, nhầm “tăng 2 lần” của p và W_đ."
        } },
      { ten: { vi: "Vận dụng: động lượng và an toàn giao thông", en: "Real life: momentum and road safety" }, slide: [20, 20], tiet: 2,
        mucTieu: { vi: "Giải thích quy tắc an toàn giao thông bằng động lượng; đề xuất vấn đề nghiên cứu, trung thực khi ghi kết quả.", en: "Explain road safety rules with momentum; ask a research question and record results honestly." },
        noiDung: { vi: "Chạy chậm, giữ khoảng cách với xe tải nặng, đội mũ bảo hiểm, thắt dây an toàn; vấn đề nghiên cứu độ dày lớp đệm.", en: "Slowing down, keeping away from heavy lorries, helmets and seat belts; the padding-thickness research question." },
        sanPham: { vi: "Mỗi cặp nêu một quy tắc an toàn giao thông và giải thích bằng động lượng.", en: "Each pair states one road safety rule and explains it with momentum." },
        toChuc: {
          chuyenGiao: "GV nêu các tình huống trên slide 20 (3 phút), yêu cầu: “Tell your partner one road safety rule and explain it with momentum.”",
          thucHien: "Học sinh thảo luận cặp 1 phút.",
          baoCao: "Hai, ba học sinh trả lời bằng tiếng Anh ngắn.",
          ketLuan: "GV chốt: tốc độ và khối lượng lớn → động lượng lớn, khó dừng; mũ bảo hiểm, dây an toàn kéo dài Δt. Giao thí nghiệm thả trứng làm ở nhà theo nhóm."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review and homework" }, slide: [21, 24], tiet: 2,
        mucTieu: { vi: "Hệ thống kiến thức, thuật ngữ; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà.", en: "Sum up knowledge and vocabulary; quick check; give homework." },
        noiDung: { vi: "Ghép thẻ Anh – Việt; đúng/sai (phần thêm); phần Ghi nhớ; bài tập về nhà (đáp số Δp = 5 kg·m/s, F = 125 N).", en: "Match the cards; true or false (extra); Remember box; homework (Δp = 5 kg m/s, F = 125 N)." },
        sanPham: { vi: "Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.", en: "Game results; homework written down." },
        toChuc: {
          chuyenGiao: "GV tổ chức ghép thẻ (slide 21, 3 phút) và đúng/sai nếu còn giờ (slide 22, 4 phút); chiếu phần tổng kết (slide 23, 2 phút).",
          thucHien: "Mỗi đội cử một bạn lên ghép, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai.",
          baoCao: "Đội nhanh và đúng nhất được khen; học sinh sửa câu sai thành câu đúng.",
          ketLuan: "GV tổng kết, giao sơ đồ tư duy, thí nghiệm thả trứng và bài tập; dặn đọc trước Bài 29; chào lớp (slide 24)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương V. Động lượng", en: "Chapter 5. Momentum" },
      tieu: { vi: "Bài 28. Động lượng", en: "Lesson 28. Momentum" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 28 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Week 28 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start a new chapter: momentum.", "Hôm nay chúng ta bắt đầu chương mới: động lượng."],
        ["Momentum helps us understand collisions, sport and road safety.", "Động lượng giúp ta hiểu va chạm, thể thao và an toàn giao thông."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 28, please.", "Các em mở sách đến Bài 28."],
        ["Take out your notebooks and a calculator.", "Các em lấy vở và máy tính cầm tay ra."]
      ],
      tu: [["momentum", "/məˈmentəm/", "động lượng"], ["impulse", "/ˈɪmpʌls/", "xung lượng"], ["collision", "/kəˈlɪʒn/", "va chạm"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 28). Tiết 1: khởi động, I. Động lượng (khái niệm, so sánh, động lượng và động năng), II. Xung lượng của lực, ví dụ bóng đập tường (slide 1–11). Tiết 2: ví dụ ô tô – túi khí, III. Ứng dụng, thể thao, hoạt động năng lực số và AI, luyện tập, vận dụng, củng cố (slide 12–23). Không có PowerPoint của thầy cho bài này: tiến trình theo SGK, Phụ lục I/III và trang bài học. Nếu thiếu giờ: sơ đồ tư duy (slide 16) giao về nhà; slide 14 (thí nghiệm) và slide 22 là phần thêm."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Phát biểu được định nghĩa, viết công thức và nêu đơn vị của động lượng và xung lượng của lực.", en: "State the definitions, formulas and units of momentum and of the impulse of a force." },
          { vi: "Nêu được ý nghĩa vật lí của động lượng qua ví dụ thực tế (va chạm, hệ vật chuyển động).", en: "Explain the meaning of momentum with real examples (collisions, moving objects)." },
          { vi: "So sánh được động lượng (vectơ) và động năng (vô hướng): khác nhau và liên hệ.", en: "Compare momentum (a vector) and kinetic energy (a scalar): how they differ and how they are linked." }
        ], so: true },
        { p: { vi: "**Năng lực**: tính động lượng trong chuyển động thẳng đơn giản; giải thích hiện tượng dựa vào mối liên hệ giữa lực và thời gian tác dụng (túi khí ô tô); phân tích sự thay đổi động lượng, đề xuất vấn đề nghiên cứu về tương tác giữa các vật.", en: "**Skills**: work out momentum in simple straight-line motion; explain real events using the link between force and contact time (car airbags); analyse changes in momentum and ask research questions about how objects interact." } },
        { p: { vi: "**Phẩm chất**: hứng thú liên hệ thể thao (đá bóng, tennis), an toàn giao thông; tỉ mỉ, chính xác với vectơ và hướng động lượng; trung thực khi quan sát, ghi chép thí nghiệm va chạm.", en: "**Attitudes**: link physics to sport (football, tennis) and road safety; be careful with vectors and directions; be honest when you watch and record collision experiments." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["Momentum is mass times velocity. It has a direction.", "Động lượng bằng khối lượng nhân vận tốc. Nó có hướng."],
        ["We will also find out why airbags save lives.", "Chúng ta cũng sẽ tìm hiểu vì sao túi khí cứu sống con người."]
      ],
      hoiGV: [["Which is harder to stop: a bicycle or a lorry at the same speed?", "Cùng tốc độ, xe đạp hay xe tải khó dừng hơn?", "The lorry – it has more mass (xe tải, vì khối lượng lớn hơn)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["vector", "/ˈvektə(r)/", "vectơ"], ["scalar", "/ˈskeɪlə(r)/", "vô hướng"], ["airbag", "/ˈeəbæɡ/", "túi khí"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
    },

    /* ===== 3. Năng lực số và AI ===== */
    {
      phut: 2,
      hd: { vi: "Năng lực số và AI · Digital skills and AI", en: "Digital skills and AI" },
      tieu: { vi: "Năng lực số và AI trong bài", en: "Digital skills and AI in this lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em làm gì", en: "What you do" }],
          hang: [
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm thông tin, hình ảnh, video về động lượng trong thể thao (đá bóng, tennis) và va chạm trong đời sống.", en: "Search for information, pictures and videos about momentum in sport (football, tennis) and in everyday collisions." }],
            [{ vi: "1.2.NC1b", en: "1.2.NC1b" }, { vi: "Đánh giá video mô phỏng cơ chế túi khí ô tô; giải thích giảm chấn thương bằng quan hệ lực – thời gian tác dụng.", en: "Judge simulation videos of car airbags; explain how injuries are reduced using the link between force and contact time." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Tạo sơ đồ tư duy hoặc slide so sánh động lượng (vectơ) và động năng (vô hướng).", en: "Make a mind map or slides that compare momentum (a vector) and kinetic energy (a scalar)." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Trình bày quy trình AI xử lí dữ liệu (m, v) để tính động lượng; dùng AI/tìm kiếm thông minh phân tích khác biệt p⃗ và W_đ.", en: "Describe how an AI processes data (m, v) to work out momentum; use AI or smart search to analyse how p⃗ differs from kinetic energy." }],
            [{ vi: "NLb", en: "NLb" }, { vi: "Đánh giá độ chính xác của mô hình AI dự báo va chạm so với thực tế; có trách nhiệm khi dùng kết quả mô phỏng giải thích an toàn giao thông.", en: "Judge how accurate AI collision predictions are compared with reality; use simulation results responsibly when explaining road safety." }]
          ]
        } }
      ],
      giang: [
        ["Today you will search for videos, judge them, and make a mind map.", "Hôm nay các em sẽ tìm video, đánh giá chúng và làm sơ đồ tư duy."],
        ["We will also see how an AI predicts the force in a crash, and check if it is right.", "Chúng ta cũng xem AI dự báo lực trong va chạm thế nào và kiểm tra nó có đúng không."]
      ],
      hoiGV: [["Is every video on the internet reliable?", "Mọi video trên mạng có đáng tin không?", "No – we must check the source and the physics (không, phải kiểm tra nguồn và kiến thức vật lí)."]],
      tu: [["mind map", "/ˈmaɪnd mæp/", "sơ đồ tư duy"], ["prediction", "/prɪˈdɪkʃn/", "dự báo"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 1.1.NC1b, 1.2.NC1b, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLb). Thực hiện ở slide 16 (tìm kiếm, đánh giá video, sơ đồ tư duy) và slide 17 (AI)."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi ô chữ: Lực và năng lượng", en: "Crossword: Force and energy" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "MOMENTUM",
          hang: [
            { dap: "MASS", vt: 0, goiY: { vi: "Đại lượng đo mức quán tính của vật, đơn vị kg (khối lượng).", en: "The measure of an object's inertia, in kg." } },
            { dap: "FORCE", vt: 1, goiY: { vi: "Định luật 2 Newton: … = ma (lực).", en: "Newton's second law: … = ma." } },
            { dap: "MOTION", vt: 0, goiY: { vi: "Định luật 1 Newton: vật giữ nguyên trạng thái đứng yên hoặc … thẳng đều (chuyển động).", en: "Newton's first law: an object stays at rest or in uniform straight-line …" } },
            { dap: "KINETIC", vt: 3, goiY: { vi: "½mv² là … energy (động năng).", en: "½mv² is … energy." } },
            { dap: "NEWTON", vt: 0, goiY: { vi: "Đơn vị của lực trong hệ SI.", en: "The SI unit of force." } },
            { dap: "VECTOR", vt: 3, goiY: { vi: "Vận tốc có độ lớn và hướng: nó là một đại lượng … (vectơ).", en: "Velocity has a magnitude and a direction: it is a … quantity." } },
            { dap: "JOULE", vt: 2, goiY: { vi: "Đơn vị của năng lượng trong hệ SI.", en: "The SI unit of energy." } },
            { dap: "IMPACT", vt: 1, goiY: { vi: "Cú va chạm mạnh trong thời gian rất ngắn (tiếng Anh, 6 chữ cái).", en: "A strong hit that lasts a very short time (6 letters)." } }
          ],
          loiKet: { vi: "MOMENTUM – động lượng, đại lượng chính của bài hôm nay!", en: "MOMENTUM – the key quantity of today's lesson!" }
        } }
      ],
      giang: [
        ["Let's play a crossword. There are eight rows and one keyword.", "Chúng ta chơi ô chữ. Có tám hàng ngang và một từ khoá."],
        ["The words come from Newton's laws and energy.", "Các từ thuộc các định luật Newton và năng lượng."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "MOMENTUM (động lượng)."]],
      lenh: [["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."], ["Spell the word, please.", "Em đánh vần từ đó nhé."]],
      tu: [["crossword", "/ˈkrɒswɜːd/", "ô chữ"], ["impact", "/ˈɪmpækt/", "va chạm mạnh"], ["inertia", "/ɪˈnɜːʃə/", "quán tính"]],
      meo: "Ô chữ do người soạn thiết kế (không có PowerPoint), ôn định luật Newton (Chương III) và năng lượng (Chương IV) để dẫn vào động lượng."
    },

    /* ===== 5. Tình huống ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Tình huống: Quả bóng bàn và viên bi sắt", en: "A table-tennis ball and an iron ball" },
      khoi: [
        { ds: [
          { vi: "Một quả bóng bàn và một viên bi sắt bay tới em với **cùng tốc độ**. Quả nào nguy hiểm hơn?", en: "A table-tennis ball and an iron ball fly towards you at **the same speed**. Which one is more dangerous?" },
          { vi: "Một xe tải chạy chậm và một xe đạp chạy nhanh hơn. Xe nào khó dừng hơn?", en: "A lorry moves slowly and a bicycle moves faster. Which one is harder to stop?" },
          { vi: "Thả một quả trứng xuống sàn gạch và xuống một chiếc gối. Vì sao trứng rơi xuống gối không vỡ?", en: "Drop an egg onto a tiled floor and onto a pillow. Why does the egg on the pillow not break?" }
        ], so: true },
        { hoi: {
          cau: { vi: "Hiệu quả truyền chuyển động khi va chạm phụ thuộc vào", en: "How strongly a moving object affects another in a collision depends on" },
          chon: [
            { vi: "cả khối lượng và vận tốc của vật", en: "both the mass and the velocity of the object" },
            { vi: "chỉ khối lượng", en: "the mass only" },
            { vi: "chỉ vận tốc", en: "the velocity only" },
            { vi: "màu sắc của vật", en: "the colour of the object" }
          ],
          dung: 0,
          giai: { vi: "Cần một đại lượng gồm cả m và v⃗: đó là **động lượng** p⃗ = m v⃗.", en: "We need a quantity with both m and v⃗: **momentum**, p⃗ = m v⃗." }
        } }
      ],
      giang: [
        ["Both balls move at the same speed, but the iron ball is much heavier.", "Hai quả bóng cùng tốc độ, nhưng viên bi sắt nặng hơn nhiều."],
        ["So the effect of a moving object depends on mass and velocity.", "Vậy tác dụng của vật chuyển động phụ thuộc khối lượng và vận tốc."],
        ["Keep the egg question in mind. We will answer it later.", "Ghi nhớ câu hỏi quả trứng. Chúng ta sẽ trả lời sau."]
      ],
      hoiGV: [["Why does the pillow protect the egg? Make a guess.", "Vì sao chiếc gối bảo vệ quả trứng? Em đoán thử.", "The egg stops more slowly, so the force is smaller (trứng dừng lại chậm hơn nên lực nhỏ hơn) – checked on slide 13."]],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh trong một phút."]],
      tu: [["table-tennis ball", "/ˈteɪbl tenɪs bɔːl/", "quả bóng bàn"], ["lorry", "/ˈlɒri/", "xe tải"], ["pillow", "/ˈpɪləʊ/", "cái gối"]],
      meo: "Tình huống theo trang bài học (bóng bàn – bi sắt, xe tải – xe đạp) và thí nghiệm thả trứng (có thể làm thật với trứng luộc chín cho đỡ bẩn). Câu hỏi quả trứng được trả lời ở slide 13."
    },

    /* ===== 6. I.1 Khái niệm động lượng ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Động lượng", en: "Period 1 · I. Momentum" },
      tieu: { vi: "1. Khái niệm động lượng", en: "1. What is momentum?" },
      khoi: [
        { p: { vi: "**Động lượng** của một vật khối lượng m đang chuyển động với vận tốc v⃗ là đại lượng xác định bởi:", en: "The **momentum** of an object of mass m moving with velocity v⃗ is:" } },
        { ghiNho: [{ vi: "**p⃗ = m v⃗**", en: "**p⃗ = m v⃗**" }] },
        { ds: [
          { vi: "Động lượng là **đại lượng vectơ**, cùng hướng với vận tốc.", en: "Momentum is a **vector**; it has the same direction as the velocity." },
          { vi: "Độ lớn: **p = mv**; đơn vị: **kg·m/s** (kilôgam mét trên giây).", en: "Magnitude: **p = mv**; unit: **kg m/s** (kilogram metre per second)." },
          { vi: "Vận tốc phụ thuộc hệ quy chiếu nên động lượng cũng vậy; thường lấy vận tốc so với mặt đất.", en: "Velocity depends on the frame of reference, and so does momentum; we usually measure velocity relative to the ground." }
        ] },
        { hoi: {
          cau: { vi: "Một quả bóng 0,5 kg bay với vận tốc 6 m/s. Độ lớn động lượng của bóng là", en: "A 0.5 kg ball flies at 6 m/s. The magnitude of its momentum is" },
          chon: [{ vi: "3 kg·m/s", en: "3 kg m/s" }, { vi: "12 kg·m/s", en: "12 kg m/s" }, { vi: "9 kg·m/s", en: "9 kg m/s" }, { vi: "3 J", en: "3 J" }],
          dung: 0,
          giai: { vi: "p = mv = 0,5 · 6 = 3 kg·m/s (đơn vị không phải jun).", en: "p = mv = 0.5 × 6 = 3 kg m/s (the unit is not the joule)." }
        } }
      ],
      giang: [
        ["Momentum is mass times velocity: p equals m v.", "Động lượng bằng khối lượng nhân vận tốc: p = mv."],
        ["It is a vector. It points the same way as the velocity.", "Nó là vectơ. Nó cùng hướng với vận tốc."],
        ["The unit is kilogram metre per second.", "Đơn vị là kilôgam mét trên giây."]
      ],
      hoiGV: [
        ["What is the momentum of a parked car?", "Động lượng của ô tô đang đỗ là bao nhiêu?", "Zero, because v = 0 (bằng 0)."],
        ["Two identical balls move at the same speed in opposite directions. Is their momentum the same?", "Hai quả bóng giống nhau cùng tốc độ nhưng ngược chiều. Động lượng có bằng nhau không?", "No – same magnitude, opposite directions (cùng độ lớn, ngược hướng nên khác nhau)."]
      ],
      lenh: [["Copy the formula and the unit into your notebook.", "Chép công thức và đơn vị vào vở."]],
      tu: [["momentum", "/məˈmentəm/", "động lượng"], ["magnitude", "/ˈmæɡnɪtjuːd/", "độ lớn"], ["direction", "/dəˈrekʃn/", "hướng"], ["frame of reference", "/freɪm əv ˈrefrəns/", "hệ quy chiếu"]],
      meo: "Theo SGK (định nghĩa động lượng) và trang bài học. Trong phần tiếng Anh, đơn vị viết “kg m/s” (cách viết thông dụng); tiếng Việt viết kg·m/s. Nhấn mạnh: động lượng là vectơ – chuẩn bị cho phần so sánh với động năng."
    },

    /* ===== 7. I.2 So sánh động lượng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Động lượng", en: "Period 1 · I. Momentum" },
      tieu: { vi: "2. So sánh động lượng của một số vật", en: "2. Comparing the momentum of some objects" },
      khoi: [
        { bang: {
          dau: [{ vi: "Vật", en: "Object" }, { vi: "m", en: "m" }, { vi: "v", en: "v" }, { vi: "p = mv (kg·m/s)", en: "p = mv (kg m/s)" }],
          hang: [
            [{ vi: "Viên đạn", en: "A bullet" }, { vi: "10 g = 0,01 kg", en: "10 g = 0.01 kg" }, { vi: "500 m/s", en: "500 m/s" }, { vi: "5", en: "5" }],
            [{ vi: "Quả bóng đá", en: "A football" }, { vi: "0,45 kg", en: "0.45 kg" }, { vi: "20 m/s", en: "20 m/s" }, { vi: "9", en: "9" }],
            [{ vi: "Học sinh đi bộ", en: "A student walking" }, { vi: "50 kg", en: "50 kg" }, { vi: "1,4 m/s", en: "1.4 m/s" }, { vi: "70", en: "70" }],
            [{ vi: "Xe tải chạy chậm", en: "A slow lorry" }, { vi: "5 tấn = 5 000 kg", en: "5 tonnes = 5 000 kg" }, { vi: "2 m/s", en: "2 m/s" }, { vi: "10 000", en: "10 000" }]
          ]
        } },
        { p: { vi: "→ Vật nhẹ nhưng rất nhanh vẫn có động lượng đáng kể; vật rất nặng dù chậm vẫn có động lượng rất lớn.", en: "→ A light but very fast object can still have a lot of momentum; a very heavy object has huge momentum even when it is slow." } },
        { hoi: {
          cau: { vi: "Xe tải 5 tấn chạy 36 km/h và ô tô con 1 tấn chạy 72 km/h. Xe nào có động lượng lớn hơn?", en: "A 5-tonne lorry moves at 36 km/h and a 1-tonne car moves at 72 km/h. Which has more momentum?" },
          chon: [{ vi: "Xe tải, lớn hơn 2,5 lần", en: "The lorry, 2.5 times more" }, { vi: "Ô tô con, lớn hơn 2 lần", en: "The car, 2 times more" }, { vi: "Bằng nhau", en: "They are equal" }],
          dung: 0,
          giai: { vi: "Xe tải: 5 000 · 10 = 50 000 kg·m/s; ô tô: 1 000 · 20 = 20 000 kg·m/s; 50 000 / 20 000 = 2,5.", en: "Lorry: 5 000 × 10 = 50 000 kg m/s; car: 1 000 × 20 = 20 000 kg m/s; 50 000 / 20 000 = 2.5." }
        } }
      ],
      giang: [
        ["Let's compare some objects. Remember to use kilograms and metres per second.", "Cùng so sánh vài vật. Nhớ dùng kilôgam và mét trên giây."],
        ["A football can have more momentum than a bullet!", "Quả bóng đá có thể có động lượng lớn hơn viên đạn!"],
        ["Change kilometres per hour into metres per second first.", "Đổi km/h ra m/s trước."]
      ],
      hoiGV: [
        ["Does the bullet have more momentum than the football?", "Viên đạn có động lượng lớn hơn quả bóng không?", "No: 5 < 9 kg m/s (không: 5 < 9)."],
        ["What is your own momentum when you walk?", "Động lượng của em khi đi bộ là bao nhiêu?", "About m × 1.4 m/s, e.g. 50 kg → 70 kg m/s."]
      ],
      lenh: [["Work out your own momentum when you walk and when you cycle.", "Tính động lượng của em khi đi bộ và khi đi xe đạp."]],
      tu: [["bullet", "/ˈbʊlɪt/", "viên đạn"], ["tonne", "/tʌn/", "tấn"], ["compare", "/kəmˈpeə(r)/", "so sánh"]],
      meo: "Theo trang bài học (mục so sánh động lượng; câu tự kiểm tra 2) – đáp ứng yêu cầu “tính được động lượng của vật trong các bài toán chuyển động thẳng đơn giản” của Phụ lục I. Đã tính lại: 5; 9; 70; 10 000 kg·m/s; 50 000 và 20 000 kg·m/s, tỉ số 2,5."
    },

    /* ===== 8. Động lượng và động năng ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Động lượng", en: "Period 1 · I. Momentum" },
      tieu: { vi: "3. Động lượng (vectơ) và động năng (vô hướng)", en: "3. Momentum (a vector) and kinetic energy (a scalar)" },
      khoi: [
        { cot: [
          [ { bang: {
              dau: [{ vi: "", en: "" }, { vi: "Động lượng", en: "Momentum" }, { vi: "Động năng", en: "Kinetic energy" }],
              hang: [
                [{ vi: "Công thức", en: "Formula" }, { vi: "p⃗ = m v⃗", en: "p⃗ = m v⃗" }, { vi: "W_đ = ½mv²", en: "E_k = ½mv²" }],
                [{ vi: "Loại đại lượng", en: "Type" }, { vi: "Vectơ (có hướng)", en: "Vector (has a direction)" }, { vi: "Vô hướng (luôn ≥ 0)", en: "Scalar (always ≥ 0)" }],
                [{ vi: "Đơn vị", en: "Unit" }, { vi: "kg·m/s", en: "kg m/s" }, { vi: "J", en: "J" }],
                [{ vi: "Phụ thuộc v", en: "How it depends on v" }, { vi: "Tỉ lệ với v", en: "Proportional to v" }, { vi: "Tỉ lệ với v²", en: "Proportional to v²" }]
              ]
            } },
            { ghiNho: [{ vi: "Liên hệ: **W_đ = p² / (2m)**", en: "Link: **E_k = p² / (2m)**" }] } ],
          [ { hinh: "vl10-bai28/p-va-wd.svg", w: 800, h: 360, alt: "Hai ô tô cùng khối lượng, cùng tốc độ, ngược chiều: tổng động lượng bằng 0, tổng động năng 100 000 J",
              chu: { vi: "Tổng động lượng hai xe bằng 0, nhưng tổng động năng là 100 000 J.", en: "The total momentum of the two cars is 0, but the total kinetic energy is 100 000 J." } },
            { hoi: {
              cau: { vi: "Vận tốc của vật tăng gấp đôi thì", en: "If an object's velocity doubles," },
              chon: [
                { vi: "động lượng tăng 2 lần, động năng tăng 4 lần", en: "its momentum doubles and its kinetic energy becomes 4 times larger" },
                { vi: "cả hai đều tăng 2 lần", en: "both double" },
                { vi: "cả hai đều tăng 4 lần", en: "both become 4 times larger" }
              ],
              dung: 0,
              giai: { vi: "p tỉ lệ với v; W_đ tỉ lệ với v².", en: "p is proportional to v; E_k is proportional to v²." }
            } } ]
        ] }
      ],
      giang: [
        ["Momentum and kinetic energy both use mass and velocity, but they are different.", "Động lượng và động năng đều dùng khối lượng và vận tốc, nhưng chúng khác nhau."],
        ["Momentum has a direction. Kinetic energy has no direction.", "Động lượng có hướng. Động năng không có hướng."],
        ["Two cars moving towards each other: total momentum zero, but a lot of kinetic energy.", "Hai xe chạy ngược chiều nhau: tổng động lượng bằng 0, nhưng động năng rất lớn."]
      ],
      hoiGV: [
        ["Can kinetic energy be negative? Can momentum be negative?", "Động năng có thể âm không? Động lượng (trên một trục) có thể âm không?", "E_k: never; p on an axis: yes, when it points in the negative direction (động năng không; p có thể âm khi ngược chiều dương)."],
        ["A bullet (0.01 kg, 500 m/s) and a football (0.45 kg, 20 m/s): which has more kinetic energy?", "Viên đạn và quả bóng ở slide trước: vật nào có động năng lớn hơn?", "The bullet: 1 250 J > 90 J, although its momentum is smaller (viên đạn, dù động lượng nhỏ hơn)."]
      ],
      lenh: [["Copy the table into your notebook.", "Chép bảng vào vở."]],
      tu: [["proportional", "/prəˈpɔːʃənl/", "tỉ lệ"], ["opposite", "/ˈɒpəzɪt/", "ngược chiều"], ["total", "/ˈtəʊtl/", "tổng"]],
      meo: "Theo yêu cầu Phụ lục I “so sánh được sự khác biệt và mối liên hệ giữa động lượng (vectơ) và động năng (vô hướng)”. Đã tính lại: mỗi xe 1 000 · 10 = 10 000 kg·m/s; ½ · 1 000 · 10² = 50 000 J; viên đạn ½ · 0,01 · 500² = 1 250 J, bóng đá ½ · 0,45 · 20² = 90 J. W_đ = p²/(2m): thay p = mv được ½mv²."
    },

    /* ===== 9. II.1 Xung lượng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Xung lượng của lực", en: "Period 1 · II. Impulse" },
      tieu: { vi: "1. Xung lượng của lực", en: "1. The impulse of a force" },
      khoi: [
        { p: { vi: "Khi một lực F⃗ (không đổi) tác dụng lên vật trong khoảng thời gian Δt thì tích **F⃗Δt** gọi là **xung lượng của lực** trong khoảng thời gian đó.", en: "When a constant force F⃗ acts on an object for a time Δt, the product **F⃗Δt** is the **impulse** of the force over that time." } },
        { ds: [
          { vi: "Xung lượng là vectơ cùng hướng với lực; đơn vị **N·s** (niutơn giây).", en: "Impulse is a vector in the same direction as the force; unit: **N s** (newton second)." },
          { vi: "Ví dụ: cú đá bóng, cú vợt tennis, búa đóng đinh – lực rất lớn trong thời gian rất ngắn.", en: "Examples: kicking a ball, hitting with a tennis racket, hammering a nail – a very large force for a very short time." }
        ] },
        { hoi: {
          cau: { vi: "Lực 50 N tác dụng lên vật trong 0,2 s. Độ lớn xung lượng của lực là", en: "A 50 N force acts on an object for 0.2 s. The magnitude of the impulse is" },
          chon: [{ vi: "10 N·s", en: "10 N s" }, { vi: "250 N·s", en: "250 N s" }, { vi: "0,004 N·s", en: "0.004 N s" }, { vi: "50 N·s", en: "50 N s" }],
          dung: 0,
          giai: { vi: "F·Δt = 50 · 0,2 = 10 N·s.", en: "F × Δt = 50 × 0.2 = 10 N s." }
        } }
      ],
      giang: [
        ["Impulse is force times time.", "Xung lượng bằng lực nhân thời gian."],
        ["When you kick a ball, a big force acts for a very short time.", "Khi em đá bóng, một lực lớn tác dụng trong thời gian rất ngắn."]
      ],
      hoiGV: [["Is impulse a vector or a scalar?", "Xung lượng là vectơ hay vô hướng?", "A vector, in the direction of the force (vectơ, cùng hướng lực)."]],
      lenh: [["Write the unit of impulse.", "Viết đơn vị của xung lượng."]],
      tu: [["impulse", "/ˈɪmpʌls/", "xung lượng"], ["product", "/ˈprɒdʌkt/", "tích"], ["racket", "/ˈrækɪt/", "vợt"]],
      meo: "Theo yêu cầu Phụ lục I “phát biểu được định nghĩa, viết công thức và nêu được đơn vị của… xung lượng của lực” và trang bài học (mục II.1)."
    },

    /* ===== 10. II.2 F Δt = Δp ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · II. Xung lượng của lực", en: "Period 1 · II. Impulse" },
      tieu: { vi: "2. Xung lượng và độ biến thiên động lượng", en: "2. Impulse and change in momentum" },
      khoi: [
        { p: { vi: "Lực F⃗ tác dụng lên vật m trong Δt, vận tốc đổi từ v⃗₁ đến v⃗₂. Theo định luật 2 Newton:", en: "A force F⃗ acts on mass m for Δt; the velocity changes from v⃗₁ to v⃗₂. By Newton's second law:" } },
        { ds: [
          { vi: "F⃗ = m a⃗ = m (v⃗₂ − v⃗₁) / Δt", en: "F⃗ = m a⃗ = m (v⃗₂ − v⃗₁) / Δt" },
          { vi: "→ **F⃗Δt = m v⃗₂ − m v⃗₁ = p⃗₂ − p⃗₁ = Δp⃗**", en: "→ **F⃗Δt = m v⃗₂ − m v⃗₁ = p⃗₂ − p⃗₁ = Δp⃗**" }
        ], so: true },
        { ghiNho: [
          { vi: "Độ biến thiên động lượng của vật bằng xung lượng của lực tác dụng lên vật: **F⃗Δt = Δp⃗**; 1 N·s = 1 kg·m/s.", en: "The change in an object's momentum equals the impulse of the force on it: **F⃗Δt = Δp⃗**; 1 N s = 1 kg m/s." },
          { vi: "Dạng khác của định luật 2 Newton: **F⃗ = Δp⃗ / Δt**. Trong va chạm, F là **lực trung bình**.", en: "Another form of Newton's second law: **F⃗ = Δp⃗ / Δt**. In a collision, F is the **average force**." },
          { vi: "Tính trên một phương: **chọn chiều dương**, xét dấu của từng động lượng.", en: "Along a line: **choose a positive direction** and give each momentum its sign." }
        ] },
        { hoi: {
          cau: { vi: "Vật 2 kg rơi tự do (g = 10 m/s²). Độ biến thiên động lượng sau 3 s đầu là", en: "A 2 kg object falls freely (g = 10 m/s²). Its change in momentum in the first 3 s is" },
          chon: [{ vi: "60 kg·m/s, hướng xuống", en: "60 kg m/s, downwards" }, { vi: "6 kg·m/s, hướng xuống", en: "6 kg m/s, downwards" }, { vi: "30 kg·m/s, hướng lên", en: "30 kg m/s, upwards" }, { vi: "90 kg·m/s, hướng xuống", en: "90 kg m/s, downwards" }],
          dung: 0,
          giai: { vi: "Δp = F·Δt = mg·Δt = 2 · 10 · 3 = 60 kg·m/s, cùng hướng trọng lực (xuống).", en: "Δp = F × Δt = mg × Δt = 2 × 10 × 3 = 60 kg m/s, in the direction of gravity (down)." }
        } }
      ],
      giang: [
        ["Start from Newton's second law: F equals m a.", "Bắt đầu từ định luật 2 Newton: F = ma."],
        ["Acceleration is change in velocity over time. Multiply both sides by delta t.", "Gia tốc là độ biến thiên vận tốc chia thời gian. Nhân hai vế với Δt."],
        ["Force is the rate of change of momentum.", "Lực bằng tốc độ biến thiên động lượng."]
      ],
      hoiGV: [
        ["Why is 1 N s equal to 1 kg m/s?", "Vì sao 1 N·s = 1 kg·m/s?", "1 N = 1 kg m/s², so 1 N s = 1 kg m/s (vì 1 N = 1 kg·m/s²)."],
        ["Check the free-fall answer another way.", "Kiểm tra bài rơi tự do bằng cách khác.", "v = gt = 30 m/s; Δp = 2 × 30 − 0 = 60 kg m/s."]
      ],
      lenh: [["Derive the formula in your notebook, step by step.", "Tự thiết lập công thức vào vở, từng bước."]],
      tu: [["change in momentum", "/tʃeɪndʒ ɪn məˈmentəm/", "độ biến thiên động lượng"], ["average force", "/ˈævərɪdʒ fɔːs/", "lực trung bình"], ["rate of change", "/reɪt əv tʃeɪndʒ/", "tốc độ biến thiên"]],
      meo: "Theo trang bài học (mục II.2) và yêu cầu Phụ lục I. Câu hỏi nhanh là câu tự kiểm tra 4, đã tính lại: 2 · 10 · 3 = 60 kg·m/s (kiểm tra: v = 30 m/s, p = 60 kg·m/s)."
    },

    /* ===== 11. Ví dụ 1: bóng đập tường ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · II. Xung lượng của lực", en: "Period 1 · II. Impulse" },
      tieu: { vi: "Ví dụ 1: Bóng đập vào tường rồi bật ngược lại", en: "Example 1: A ball hits a wall and bounces back" },
      khoi: [
        { p: { vi: "Bóng 0,5 kg bay vuông góc với tường với vận tốc 10 m/s, bật ngược lại theo phương cũ với vận tốc 8 m/s. Thời gian va chạm 0,05 s. Tính Δp và lực trung bình do tường tác dụng lên bóng.", en: "A 0.5 kg ball hits a wall at right angles at 10 m/s and bounces straight back at 8 m/s. The collision lasts 0.05 s. Find Δp and the average force of the wall on the ball." } },
        { cot: [
          [ { ds: [
              { vi: "Chọn chiều dương là chiều bóng bật ra.", en: "Take the direction of the rebound as positive." },
              { vi: "p₁ = 0,5 · (−10) = −5 kg·m/s; p₂ = 0,5 · 8 = 4 kg·m/s.", en: "p₁ = 0.5 × (−10) = −5 kg m/s; p₂ = 0.5 × 8 = 4 kg m/s." },
              { vi: "**Δp = p₂ − p₁ = 4 − (−5) = 9 kg·m/s**.", en: "**Δp = p₂ − p₁ = 4 − (−5) = 9 kg m/s**." },
              { vi: "**F = Δp / Δt = 9 / 0,05 = 180 N**, hướng ra xa tường.", en: "**F = Δp / Δt = 9 / 0.05 = 180 N**, away from the wall." },
              { vi: "Sai thường gặp: lấy 5 − 4 = 1 kg·m/s (quên hai động lượng ngược chiều).", en: "Common mistake: 5 − 4 = 1 kg m/s (forgetting that the two momenta are opposite)." }
            ], so: true } ],
          [ { hinh: "vl10-bai28/bong-dap-tuong.svg", w: 520, h: 440, alt: "Bóng đập vào tường với 10 m/s, bật ra với 8 m/s; Δp cùng hướng lực của tường",
              chu: { vi: "Δp⃗ cùng hướng với lực của tường tác dụng lên bóng.", en: "Δp⃗ has the same direction as the wall's force on the ball." } } ]
        ] }
      ],
      giang: [
        ["First, choose the positive direction.", "Trước hết, chọn chiều dương."],
        ["Before the hit, the momentum is negative. After the hit, it is positive.", "Trước va chạm động lượng âm. Sau va chạm động lượng dương."],
        ["So the change is four minus minus five: nine.", "Vậy độ biến thiên là 4 trừ (−5): bằng 9."]
      ],
      hoiGV: [["Why is the answer not 1 kg m/s?", "Vì sao đáp số không phải 1 kg·m/s?", "The ball changes direction; the momenta have opposite signs (bóng đổi chiều, hai động lượng trái dấu)."]],
      lenh: [["Draw the arrows for p₁ and p₂ first.", "Vẽ mũi tên p₁ và p₂ trước."]],
      tu: [["bounce back", "/baʊns bæk/", "bật ngược lại"], ["positive direction", "/ˈpɒzətɪv dəˈrekʃn/", "chiều dương"], ["rebound", "/rɪˈbaʊnd/", "sự bật lại"]],
      meo: "Ví dụ 1 của trang bài học (hình 28.1 của trang). Đã tính lại: −5; 4; 9 kg·m/s; 180 N. Rèn “tác phong khoa học: tỉ mỉ, chính xác khi xác định hướng của động lượng” (Phụ lục I). Hết tiết 1."
    },

    /* ===== 12. Ví dụ 2, 3: ô tô và túi khí ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · II. Xung lượng của lực", en: "Period 2 · II. Impulse" },
      tieu: { vi: "Ví dụ 2, 3: Ô tô đâm vào tường – có và không có túi khí", en: "Examples 2 and 3: A car hits a wall – with and without an airbag" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Ví dụ 2.** Ô tô 1 000 kg chạy 54 km/h đâm vào tường, dừng lại sau 0,1 s. Tính động lượng trước va chạm và lực trung bình tường tác dụng lên xe.", en: "**Example 2.** A 1 000 kg car at 54 km/h hits a wall and stops in 0.1 s. Find its momentum before the crash and the average force of the wall on the car." } },
            { ds: [
              { vi: "v₁ = 54 : 3,6 = 15 m/s; chiều dương là chiều chuyển động: p₁ = 15 000 kg·m/s; p₂ = 0.", en: "v₁ = 54 ÷ 3.6 = 15 m/s; positive = direction of motion: p₁ = 15 000 kg m/s; p₂ = 0." },
              { vi: "F = (0 − 15 000) / 0,1 = **−150 000 N**: độ lớn 1,5·10⁵ N, ngược chiều chuyển động, gấp 15 lần trọng lượng xe.", en: "F = (0 − 15 000) / 0.1 = **−150 000 N**: magnitude 1.5 × 10⁵ N, opposite to the motion, 15 times the car's weight." }
            ] },
            { p: { vi: "**Ví dụ 3.** Người lái 60 kg trong xe trên: không có túi khí dừng trong 0,01 s; có túi khí dừng trong 0,2 s. Lực trung bình lên người lái?", en: "**Example 3.** A 60 kg driver in this car: without an airbag the driver stops in 0.01 s; with an airbag, in 0.2 s. Find the average force on the driver." } },
            { ds: [
              { vi: "|Δp| = 60 · 15 = 900 kg·m/s (như nhau).", en: "|Δp| = 60 × 15 = 900 kg m/s (the same in both cases)." },
              { vi: "Không túi khí: F₁ = 900 / 0,01 = **90 000 N**; có túi khí: F₂ = 900 / 0,2 = **4 500 N** → nhỏ hơn **20 lần**.", en: "No airbag: F₁ = 900 / 0.01 = **90 000 N**; with an airbag: F₂ = 900 / 0.2 = **4 500 N** → **20 times** smaller." }
            ] } ],
          [ { hinh: "vl10-bai28/luc-va-cham.svg", w: 520, h: 450, alt: "Biểu đồ lực theo thời gian: không túi khí 90 000 N trong 0,01 s, có túi khí 4 500 N trong 0,2 s, diện tích bằng nhau",
              chu: { vi: "Cùng Δp = 900 kg·m/s: Δt dài gấp 20 lần thì lực nhỏ đi 20 lần.", en: "Same Δp = 900 kg m/s: 20 times longer Δt → 20 times smaller force." } } ]
        ] }
      ],
      giang: [
        ["In a crash, the change in momentum is fixed. We cannot change it.", "Trong va chạm, độ biến thiên động lượng là cố định. Ta không thay đổi được."],
        ["But we can make the stopping time longer.", "Nhưng ta có thể làm thời gian dừng lại dài hơn."],
        ["A longer time means a smaller force. That is how an airbag protects the driver.", "Thời gian dài hơn thì lực nhỏ hơn. Đó là cách túi khí bảo vệ người lái."]
      ],
      hoiGV: [
        ["Look at the graph. What is equal for the two rectangles?", "Nhìn đồ thị. Hai hình chữ nhật có gì bằng nhau?", "Their areas: F × Δt = Δp = 900 kg m/s (diện tích bằng nhau)."],
        ["Why must you also wear a seat belt?", "Vì sao vẫn phải thắt dây an toàn?", "It holds you in place and also makes the stopping time longer (giữ người, kéo dài thời gian dừng)."]
      ],
      lenh: [["Half of the class does Example 2, the other half does Example 3.", "Một nửa lớp làm ví dụ 2, nửa còn lại làm ví dụ 3."]],
      tu: [["crash", "/kræʃ/", "vụ đâm xe"], ["seat belt", "/ˈsiːt belt/", "dây an toàn"], ["steering wheel", "/ˈstɪərɪŋ wiːl/", "vô lăng"]],
      meo: "Ví dụ 2, 3 của trang bài học; đáp ứng yêu cầu Phụ lục I “giải thích… tại sao túi khí trong ô tô giúp giảm chấn thương khi va chạm”. Đã tính lại: 15 m/s; 15 000 kg·m/s; −150 000 N (trọng lượng xe 10 000 N với g = 10 m/s²); 900 kg·m/s; 90 000 N; 4 500 N; tỉ số 20. Thời gian dừng 0,01 s và 0,2 s là số liệu minh hoạ."
    },

    /* ===== 13. III. Ứng dụng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Ứng dụng", en: "Period 2 · III. Applications" },
      tieu: { vi: "III. Ứng dụng: Kéo dài thời gian để giảm lực", en: "III. Applications: Longer time, smaller force" },
      khoi: [
        { ghiNho: [{ vi: "Cùng Δp: **Δt càng dài → lực càng nhỏ**; Δt càng ngắn → lực càng lớn (F = Δp / Δt).", en: "For the same Δp: **longer Δt → smaller force**; shorter Δt → larger force (F = Δp / Δt)." }] },
        { bang: {
          dau: [{ vi: "Muốn lực nhỏ (kéo dài Δt)", en: "Small force wanted (longer Δt)" }, { vi: "Muốn lực lớn (rút ngắn Δt)", en: "Large force wanted (shorter Δt)" }],
          hang: [
            [{ vi: "Túi khí, dây an toàn ô tô", en: "Airbags and seat belts" }, { vi: "Búa thép đóng đinh", en: "A steel hammer for nails" }],
            [{ vi: "Khuỵu gối khi nhảy từ trên cao xuống", en: "Bending your knees when you land" }, { vi: "Võ sĩ ra đòn dứt khoát", en: "A boxer's quick, sharp punch" }],
            [{ vi: "Găng tay thủ môn, co tay về khi bắt bóng", en: "Goalkeeper gloves; pulling your hands back when you catch" }, { vi: "Gậy, vợt cứng đánh bóng đi xa", en: "A stiff bat or racket sends the ball far" }],
            [{ vi: "Đệm mút nhảy cao; mũ bảo hiểm có lớp xốp", en: "Foam mats for the high jump; helmets with foam inside" }, { vi: "Dao, đục sắc dùng lực lớn trong thời gian ngắn", en: "A chisel struck sharply" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Vì sao quả trứng rơi xuống gối không vỡ còn rơi xuống sàn gạch thì vỡ?", en: "Why does an egg dropped onto a pillow not break, but one dropped onto tiles does?" },
          chon: [
            { vi: "Gối làm thời gian dừng dài hơn nên lực lên trứng nhỏ hơn", en: "The pillow makes the stopping time longer, so the force on the egg is smaller" },
            { vi: "Rơi xuống gối, động lượng của trứng nhỏ hơn", en: "The egg has less momentum when it falls onto the pillow" },
            { vi: "Gối làm trứng nhẹ đi", en: "The pillow makes the egg lighter" }
          ],
          dung: 0,
          giai: { vi: "Δp như nhau (cùng độ cao rơi), nhưng Δt trên gối dài hơn nhiều → F nhỏ hơn.", en: "Δp is the same (same drop height), but Δt on the pillow is much longer → F is smaller." }
        } }
      ],
      giang: [
        ["When you land after a jump, bend your knees. This makes the stopping time longer.", "Khi tiếp đất sau khi nhảy, hãy khuỵu gối. Điều này làm thời gian dừng dài hơn."],
        ["A hammer is hard and stops in a very short time, so the force on the nail is large.", "Búa cứng và dừng lại trong thời gian rất ngắn, nên lực lên đinh rất lớn."]
      ],
      hoiGV: [
        ["Why do goalkeepers pull their hands back when they catch the ball?", "Vì sao thủ môn co tay về khi bắt bóng?", "To make Δt longer and the force smaller (tăng Δt, giảm lực)."],
        ["Why does a motorbike helmet have a foam layer?", "Vì sao mũ bảo hiểm có lớp xốp?", "The foam squashes slowly, so the head stops over a longer time (lớp xốp kéo dài thời gian va chạm)."]
      ],
      lenh: [["Stand up. Jump and land with straight legs, then with bent knees. Which feels softer?", "Đứng dậy. Nhảy và tiếp đất với chân thẳng, rồi với gối khuỵu. Cách nào êm hơn?"]],
      tu: [["bend your knees", "/bend jɔː niːz/", "khuỵu gối"], ["goalkeeper", "/ˈɡəʊlkiːpə(r)/", "thủ môn"], ["helmet", "/ˈhelmɪt/", "mũ bảo hiểm"], ["foam", "/fəʊm/", "lớp xốp, mút"]],
      meo: "Theo trang bài học (mục III. Ứng dụng) và phẩm chất của Phụ lục I (liên hệ thể thao, an toàn giao thông). Trả lời câu hỏi quả trứng ở slide 5. Hoạt động nhảy tại chỗ: nhảy thấp, an toàn."
    },

    /* ===== 14. Thí nghiệm: mô phỏng và video thật (thêm 13/12/2026) ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment corner" },
      tieu: { vi: "Quan sát động lượng và xung lượng: mô phỏng và video thật", en: "Watch momentum and impulse: a simulation and a real video" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Phòng thí nghiệm va chạm – màn hình Intro (PhET)", en: "Collision Lab – Intro screen (PhET)" },
              url: "https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí", dai: "~3 phút",
              kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Collision Lab”",
              ds: [
                { vi: "Chọn màn hình Intro, bật Velocity, Momentum và Values. Đặt bi 1: m = 0,5 kg, v = 1 m/s; bi 2: m = 1,5 kg đứng yên.", en: "Choose the Intro screen. Turn on Velocity, Momentum and Values. Set ball 1: m = 0.5 kg, v = 1 m/s; ball 2: m = 1.5 kg, at rest." },
                { vi: "Dự đoán: p₁ = 0,5 · 1 = 0,5 kg·m/s; mũi tên động lượng cùng hướng mũi tên vận tốc. Đọc giá trị để kiểm tra.", en: "Predict: p₁ = 0.5 × 1 = 0.5 kg m/s, and the momentum arrow points the same way as the velocity arrow. Read the values to check." },
                { vi: "Bấm Play: quan sát mũi tên động lượng của mỗi bi đổi độ lớn, đổi hướng sau va chạm (mỗi bi nhận một xung lượng).", en: "Press Play. Watch each ball's momentum arrow change size and direction after the collision (each ball gets an impulse)." },
                { vi: "Kết luận: p⃗ = m v⃗ là vectơ; lực va chạm làm động lượng mỗi vật thay đổi: F⃗Δt = Δp⃗.", en: "Conclude: p⃗ = m v⃗ is a vector; the collision force changes each object's momentum: F⃗Δt = Δp⃗." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Ném quả trứng vào tấm ga trải giường", en: "Throwing an egg into a bedsheet" },
              yt: "7RSUjxiZnME",
              nguon: "YouTube – kênh MillerSTEM, miễn phí",
              kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Throwing an egg into a bedsheet”, kênh MillerSTEM",
              ds: [
                { vi: "Hỏi trước khi xem: ném mạnh quả trứng vào tấm ga đang căng (mép dưới cong lên), trứng có vỡ không?", en: "Ask before watching: if we throw an egg hard into a hanging bedsheet (bottom edge curled up), will it break?" },
                { vi: "Quan sát tấm ga lõm vào rồi trứng mới dừng lại.", en: "Watch the sheet stretch before the egg stops." },
                { vi: "Giải thích: Δp như nhau, tấm ga kéo dài Δt nên F = Δp / Δt nhỏ → trứng không vỡ (như túi khí).", en: "Explain: Δp is the same, but the sheet makes Δt longer, so F = Δp / Δt is small and the egg does not break (like an airbag)." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's see momentum as an arrow in a simulation.", "Cùng xem động lượng dưới dạng một mũi tên trong mô phỏng."],
        ["The momentum arrow always points the same way as the velocity arrow.", "Mũi tên động lượng luôn cùng hướng với mũi tên vận tốc."],
        ["In the collision, each ball gets an impulse, so its momentum changes.", "Trong va chạm, mỗi quả bóng nhận một xung lượng nên động lượng của nó thay đổi."],
        ["Now watch the video. The sheet makes the stopping time longer, so the force on the egg is small.", "Bây giờ xem video. Tấm ga làm thời gian dừng dài hơn nên lực lên quả trứng nhỏ."]
      ],
      hoiGV: [
        ["Ball 1 has a mass of 0.5 kg and moves at 1 m/s. What is its momentum?", "Bi 1 khối lượng 0,5 kg, vận tốc 1 m/s. Động lượng của nó bằng bao nhiêu?", "p = 0.5 × 1 = 0.5 kg m/s, in the direction of the velocity (0,5 kg·m/s, cùng hướng vận tốc)."],
        ["Why does the egg not break in the bedsheet?", "Vì sao quả trứng không vỡ khi ném vào tấm ga?", "The sheet makes Δt longer; Δp is the same, so the force is smaller (tấm ga kéo dài Δt, Δp như nhau nên lực nhỏ)."],
        ["What would happen if we threw the egg at a wall?", "Nếu ném trứng vào tường thì sao?", "Δt is very short, so the force is very large – the egg breaks (Δt rất ngắn, lực rất lớn, trứng vỡ)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Watch the arrows carefully.", "Quan sát kĩ các mũi tên."]
      ],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["bedsheet", "/ˈbedʃiːt/", "ga trải giường"], ["stretch", "/stretʃ/", "căng, giãn ra"], ["prediction", "/prɪˈdɪkʃn/", "dự đoán"]],
      meo: "Slide thêm (13/12/2026) để kiểm chứng: động lượng là vectơ cùng hướng vận tốc; kéo dài Δt thì giảm lực (yêu cầu Phụ lục I về túi khí). Cần mạng: mô phỏng PhET nhúng được trên slide (bản tiếng Anh); video bấm “▶ Mở ngay trên slide”. Không có mạng: làm thật với quả trứng luộc ném vào tấm vải căng do 2 học sinh giữ (mép dưới kéo cong lên). Trong mô phỏng có thể thả bi 2 đứng yên để thấy rõ bi 2 nhận xung lượng.",
      them: true
    },
    /* ===== 15. Thể thao ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Ứng dụng", en: "Period 2 · III. Applications" },
      tieu: { vi: "Động lượng trong thể thao: tennis và bóng đá", en: "Momentum in sport: tennis and football" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Tennis.** Quả bóng 58 g bay tới vợt với 20 m/s, bật ngược lại với 30 m/s; thời gian tiếp xúc 0,005 s (số liệu minh hoạ). Lực trung bình của vợt lên bóng?", en: "**Tennis.** A 58 g ball reaches the racket at 20 m/s and leaves in the opposite direction at 30 m/s; contact time 0.005 s (illustrative data). Find the average force of the racket on the ball." } },
            { ds: [
              { vi: "Chiều dương là chiều bóng bật ra: p₁ = 0,058 · (−20) = −1,16; p₂ = 0,058 · 30 = 1,74 kg·m/s.", en: "Positive = direction of the return: p₁ = 0.058 × (−20) = −1.16; p₂ = 0.058 × 30 = 1.74 kg m/s." },
              { vi: "Δp = 1,74 − (−1,16) = 2,9 kg·m/s → **F = 2,9 / 0,005 = 580 N**.", en: "Δp = 1.74 − (−1.16) = 2.9 kg m/s → **F = 2.9 / 0.005 = 580 N**." }
            ] } ],
          [ { p: { vi: "**Bóng đá.** Cầu thủ sút quả bóng 0,45 kg đang đứng yên bay đi với 25 m/s; chân tiếp xúc bóng 0,01 s (số liệu minh hoạ). Lực trung bình của chân lên bóng?", en: "**Football.** A player kicks a 0.45 kg ball from rest to 25 m/s; the foot touches the ball for 0.01 s (illustrative data). Find the average force of the foot on the ball." } },
            { ds: [
              { vi: "Δp = 0,45 · 25 − 0 = 11,25 kg·m/s.", en: "Δp = 0.45 × 25 − 0 = 11.25 kg m/s." },
              { vi: "**F = 11,25 / 0,01 = 1 125 N** – gấp khoảng 250 lần trọng lượng quả bóng.", en: "**F = 11.25 / 0.01 = 1 125 N** – about 250 times the ball's weight." }
            ] } ]
        ] },
        { p: { vi: "Đề xuất vấn đề nghiên cứu: “Khi tăng thời gian tiếp xúc (vung vợt “theo bóng”), tốc độ bóng bật ra thay đổi thế nào?”", en: "Research question: “If the contact time gets longer (a follow-through swing), how does the speed of the ball change?”" } }
      ],
      giang: [
        ["In tennis, the ball changes direction, so the change in momentum is large.", "Trong tennis, bóng đổi chiều nên độ biến thiên động lượng lớn."],
        ["A kick lasts about one hundredth of a second, but the force is more than one thousand newtons.", "Một cú sút kéo dài khoảng một phần trăm giây, nhưng lực hơn một nghìn niutơn."]
      ],
      hoiGV: [
        ["Why do players follow through after they hit the ball?", "Vì sao vận động viên vung vợt/chân theo bóng sau khi đánh?", "The force acts for longer, so the impulse and the ball's momentum are larger (lực tác dụng lâu hơn, xung lượng lớn hơn)."],
        ["Compare the force of the kick with the ball's weight.", "So sánh lực sút với trọng lượng quả bóng.", "1 125 N vs 0.45 × 10 = 4.5 N → 250 times (gấp 250 lần)."]
      ],
      lenh: [["Work in pairs: one does tennis, one does football. Then explain to each other.", "Làm theo cặp: một bạn bài tennis, một bạn bài bóng đá. Rồi giải thích cho nhau."]],
      tu: [["follow-through", "/ˈfɒləʊ θruː/", "động tác vung theo"], ["kick", "/kɪk/", "cú sút, đá"], ["contact time", "/ˈkɒntækt taɪm/", "thời gian tiếp xúc"]],
      meo: "Theo phẩm chất “hứng thú học tập: liên hệ đá bóng, đánh tennis” và yêu cầu “phân tích sự thay đổi động lượng trong các tình huống thực tế và đề xuất vấn đề nghiên cứu” của Phụ lục I. Khối lượng bóng tennis ≈ 56–59,4 g theo quy chuẩn; tốc độ và thời gian tiếp xúc là SỐ LIỆU MINH HOẠ. Đã tính lại: −1,16; 1,74; 2,9 kg·m/s; 580 N; 11,25 kg·m/s; 1 125 N; 1 125 / 4,5 = 250."
    },

    /* ===== 16. Năng lực số ===== */
    {
      phut: 5,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Tìm kiếm, đánh giá video túi khí và làm sơ đồ tư duy", en: "Search, judge airbag videos and make a mind map" },
      khoi: [
        { cot: [
          [ { ds: [
              { vi: "**Tìm kiếm [1.1.NC1b]:** từ khoá tiếng Anh/Việt: `airbag slow motion`, `\"túi khí ô tô hoạt động\"`, `tennis ball impact slow motion`; lọc video từ nhà sản xuất, tổ chức thử nghiệm an toàn, kênh giáo dục.", en: "**Search [1.1.NC1b]:** keywords in English and Vietnamese: `airbag slow motion`, `tennis ball impact slow motion`; filter videos from car makers, crash-test organisations and education channels." },
              { vi: "**Đánh giá video [1.2.NC1b]:** Ai làm? Có số liệu (thời gian bung túi, tốc độ) không? Có phải mô phỏng hay quay thật? Giải thích có đúng F = Δp / Δt không?", en: "**Judge the video [1.2.NC1b]:** Who made it? Does it give data (inflation time, speed)? Is it a simulation or real film? Does its explanation agree with F = Δp / Δt?" },
              { vi: "**Sản phẩm số [3.1.NC1b]:** sơ đồ tư duy (giấy, Canva, MindMeister…) “Động lượng và động năng”: công thức, vectơ/vô hướng, đơn vị, phụ thuộc v, ví dụ.", en: "**Digital product [3.1.NC1b]:** a mind map (on paper, Canva, MindMeister…) “Momentum and kinetic energy”: formulas, vector/scalar, units, how they depend on v, examples." }
            ], so: true } ],
          [ { bang: {
              dau: [{ vi: "Tiêu chí đánh giá video", en: "Checklist for a video" }, { vi: "Có / Không", en: "Yes / No" }],
              hang: [
                [{ vi: "Nguồn rõ ràng (tổ chức, chuyên gia)", en: "Clear source (organisation, expert)" }, { vi: "☐ Có  ☐ Không", en: "☐ Yes  ☐ No" }],
                [{ vi: "Có số liệu đo, đơn vị đúng", en: "Measured data with correct units" }, { vi: "☐ Có  ☐ Không", en: "☐ Yes  ☐ No" }],
                [{ vi: "Phân biệt rõ mô phỏng và quay thật", en: "Clearly says simulation or real film" }, { vi: "☐ Có  ☐ Không", en: "☐ Yes  ☐ No" }],
                [{ vi: "Giải thích khớp F = Δp / Δt", en: "Explanation agrees with F = Δp / Δt" }, { vi: "☐ Có  ☐ Không", en: "☐ Yes  ☐ No" }]
              ]
            } } ]
        ] }
      ],
      giang: [
        ["Search for a slow-motion video of an airbag.", "Tìm một video quay chậm về túi khí."],
        ["Before you trust a video, check its source and its data.", "Trước khi tin một video, hãy kiểm tra nguồn và số liệu của nó."],
        ["Then make a mind map that compares momentum and kinetic energy.", "Sau đó làm sơ đồ tư duy so sánh động lượng và động năng."]
      ],
      hoiGV: [["A video says “the airbag makes the crash softer because it reduces the momentum”. Is that right?", "Một video nói “túi khí làm va chạm êm hơn vì làm giảm động lượng”. Đúng không?", "Not exactly – Δp is the same; the airbag makes Δt longer, so F is smaller (chưa đúng: Δp như nhau, túi khí kéo dài Δt)."]],
      lenh: [["Fill in the checklist for one video.", "Điền bảng tiêu chí cho một video."], ["Post your mind map on the class Padlet.", "Đăng sơ đồ tư duy lên Padlet của lớp."]],
      tu: [["slow motion", "/sləʊ ˈməʊʃn/", "quay chậm"], ["checklist", "/ˈtʃeklɪst/", "bảng tiêu chí"], ["crash test", "/kræʃ test/", "thử nghiệm va chạm"]],
      meo: "Theo năng lực số 1.1.NC1b, 1.2.NC1b, 3.1.NC1b của Phụ lục I/III. Trên lớp: giáo viên chiếu sẵn 1 video đã chọn (tải về trước nếu lớp không có mạng) để cả lớp điền bảng tiêu chí; sơ đồ tư duy làm ở nhà. Câu hỏi gợi ý cài sẵn một giải thích sai thường gặp để luyện đánh giá nội dung số."
    },

    /* ===== 17. AI ===== */
    {
      phut: 5,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "AI dự báo lực va chạm: xử lí dữ liệu thế nào, đúng đến đâu?", en: "AI predicts crash forces: how does it work, and how accurate is it?" },
      khoi: [
        { cot: [
          [ { bang: {
              dau: [{ vi: "Bước", en: "Step" }, { vi: "Hệ thống AI dự báo va chạm (mô hình đơn giản)", en: "An AI crash-prediction system (simple model)" }],
              hang: [
                [{ vi: "Dữ liệu vào", en: "Input data" }, { vi: "Khối lượng m, vận tốc v (từ cảm biến, camera, radar).", en: "Mass m and velocity v (from sensors, cameras, radar)." }],
                [{ vi: "Xử lí", en: "Processing" }, { vi: "Tính p = mv; ước lượng Δt từ dữ liệu va chạm đã học; F = Δp / Δt.", en: "Work out p = mv; estimate Δt from crash data it has learnt; F = Δp / Δt." }],
                [{ vi: "Kết quả", en: "Output" }, { vi: "Dự báo lực, quyết định bung túi khí, phanh khẩn cấp.", en: "Predicts the force; decides to fire the airbag or brake hard." }]
              ]
            } },
            { p: { vi: "**[NLc]** Hỏi một trợ lí AI: “So sánh động lượng và động năng” – đối chiếu câu trả lời với bảng ở slide 8.", en: "**[NLc]** Ask an AI assistant: “Compare momentum and kinetic energy” – check its answer against the table on slide 8." } } ],
          [ { p: { vi: "**[NLb]** Câu trả lời mẫu của AI (giáo viên soạn để luyện tập) cho bài bóng 0,5 kg đập tường 10 m/s, bật lại 8 m/s, Δt = 0,05 s:", en: "**[NLb]** A sample AI answer (written by the teacher for practice) for the 0.5 kg ball that hits the wall at 10 m/s and bounces back at 8 m/s, Δt = 0.05 s:" } },
            { p: { vi: "“Δp = 0,5 · 10 − 0,5 · 8 = 1 kg·m/s, nên F = 1 / 0,05 = 20 N. Vì động năng giảm, động lượng cũng giảm cùng tỉ lệ.”", en: "“Δp = 0.5 × 10 − 0.5 × 8 = 1 kg m/s, so F = 1 / 0.05 = 20 N. Because the kinetic energy goes down, the momentum goes down by the same fraction.”" } },
            { ds: [
              { vi: "Lỗi 1: quên hướng – đúng là Δp = 9 kg·m/s, F = 180 N (gấp 9 lần).", en: "Error 1: it ignores direction – correct: Δp = 9 kg m/s, F = 180 N (9 times more)." },
              { vi: "Lỗi 2: p tỉ lệ v, W_đ tỉ lệ v² – không giảm “cùng tỉ lệ”.", en: "Error 2: p is proportional to v, E_k to v² – they do not change by the same fraction." },
              { vi: "Dùng mô phỏng để giải thích an toàn giao thông: ghi rõ giả thiết, không phóng đại, không chia sẻ thông tin sai.", en: "When you use simulations to explain road safety: state the assumptions, don't exaggerate, don't share false information." }
            ] } ]
        ] }
      ],
      giang: [
        ["An AI needs input data: mass and velocity. Then it calculates momentum and force.", "AI cần dữ liệu vào: khối lượng và vận tốc. Sau đó nó tính động lượng và lực."],
        ["This AI answer forgets that momentum is a vector. The force is nine times too small.", "Câu trả lời AI này quên rằng động lượng là vectơ. Lực bị tính nhỏ đi chín lần."],
        ["A wrong prediction in road safety can be dangerous. Always check.", "Dự báo sai trong an toàn giao thông có thể nguy hiểm. Luôn kiểm tra."]
      ],
      hoiGV: [
        ["Why can an AI prediction be different from a real crash?", "Vì sao dự báo của AI có thể khác va chạm thật?", "Data errors, Δt depends on the car and the obstacle, the model is simplified (sai số dữ liệu, Δt phụ thuộc xe và vật cản, mô hình đơn giản hoá)."],
        ["What did the AI do wrong with direction?", "AI sai gì về hướng?", "It subtracted the magnitudes; the momenta are opposite, so Δp = 4 − (−5) = 9 (trừ độ lớn, quên dấu)."]
      ],
      lenh: [["Find the two mistakes in the AI answer.", "Tìm hai lỗi trong câu trả lời của AI."]],
      tu: [["input data", "/ˈɪnpʊt ˈdeɪtə/", "dữ liệu đầu vào"], ["radar", "/ˈreɪdɑː(r)/", "ra-đa"], ["assumption", "/əˈsʌmpʃn/", "giả thiết"], ["exaggerate", "/ɪɡˈzædʒəreɪt/", "phóng đại"]],
      meo: "Theo mục tiêu tích hợp AI (AI xử lí dữ liệu đầu vào khối lượng, vận tốc để dự báo lực và xung lượng trong va chạm) và khung 3439 NLc, NLb của Phụ lục I/III. Câu trả lời “AI” là mẫu do giáo viên soạn, cài 2 lỗi – không cần mạng. Bảng hệ thống AI là mô hình đơn giản hoá để minh hoạ, không mô tả một sản phẩm cụ thể."
    },

    /* ===== 18. Luyện tập ===== */
    {
      phut: 6,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Luyện tập: Thủ môn bắt bóng", en: "Practice: A goalkeeper catches a ball" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Bài 1.** Quả bóng 0,4 kg bay với vận tốc 20 m/s được thủ môn bắt dính và dừng lại trong 0,1 s. a) Tính lực trung bình tác dụng lên tay thủ môn. b) Lực này bằng bao nhiêu nếu bóng dừng lại trong 0,02 s?", en: "**Problem 1.** A 0.4 kg ball flying at 20 m/s is caught by a goalkeeper and stops in 0.1 s. a) Find the average force on the goalkeeper's hands. b) What is the force if the ball stops in 0.02 s?" } },
            { ds: [
              { vi: "|Δp| = 0,4 · 20 − 0 = 8 kg·m/s.", en: "|Δp| = 0.4 × 20 − 0 = 8 kg m/s." },
              { vi: "a) **F = 8 / 0,1 = 80 N**; b) **F = 8 / 0,02 = 400 N** (gấp 5 lần).", en: "a) **F = 8 / 0.1 = 80 N**; b) **F = 8 / 0.02 = 400 N** (5 times more)." }
            ] } ],
          [ { p: { vi: "**Bài 2.** Xe 1,2 tấn tăng tốc từ 10 m/s lên 20 m/s trên đường thẳng. a) Tính động lượng lúc đầu, lúc sau và Δp. b) Động năng tăng bao nhiêu lần?", en: "**Problem 2.** A 1.2-tonne car speeds up from 10 m/s to 20 m/s on a straight road. a) Find the momentum before and after, and Δp. b) How many times larger is the kinetic energy?" } },
            { ds: [
              { vi: "a) p₁ = 1 200 · 10 = 12 000; p₂ = 1 200 · 20 = 24 000 kg·m/s; **Δp = 12 000 kg·m/s**.", en: "a) p₁ = 1 200 × 10 = 12 000; p₂ = 1 200 × 20 = 24 000 kg m/s; **Δp = 12 000 kg m/s**." },
              { vi: "b) v tăng 2 lần → p tăng 2 lần, **W_đ tăng 4 lần** (60 000 J → 240 000 J).", en: "b) v doubles → p doubles, **E_k becomes 4 times larger** (60 000 J → 240 000 J)." }
            ] } ]
        ] }
      ],
      giang: [
        ["The goalkeeper cannot change the ball's momentum, but can change the stopping time.", "Thủ môn không thay đổi được động lượng của bóng, nhưng thay đổi được thời gian dừng."],
        ["When the speed doubles, momentum doubles but kinetic energy becomes four times larger.", "Khi tốc độ tăng gấp đôi, động lượng tăng gấp đôi nhưng động năng tăng gấp bốn."]
      ],
      hoiGV: [
        ["In Problem 1, which catch hurts more?", "Ở bài 1, cách bắt nào đau tay hơn?", "Stopping in 0.02 s: 400 N (dừng trong 0,02 s)."],
        ["In Problem 2, what force acts if the car speeds up in 5 s?", "Bài 2: nếu xe tăng tốc trong 5 s thì hợp lực bằng bao nhiêu?", "F = 12 000 / 5 = 2 400 N."]
      ],
      lenh: [["Do Problem 1 on your own, then Problem 2 in pairs.", "Tự làm bài 1, rồi làm bài 2 theo cặp."]],
      tu: [["catch", "/kætʃ/", "bắt (bóng)"], ["speed up", "/spiːd ʌp/", "tăng tốc"]],
      meo: "Bài 1: câu tự kiểm tra 5 của trang bài học; bài 2 do người soạn đặt để so sánh động lượng – động năng. Đã tính lại: 8 kg·m/s; 80 N; 400 N; 12 000 và 24 000 kg·m/s; ½ · 1 200 · 10² = 60 000 J; ½ · 1 200 · 20² = 240 000 J; 12 000 / 5 = 2 400 N."
    },

    /* ===== 19. Hộp quà ===== */
    {
      phut: 6,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Đơn vị của động lượng là", en: "The unit of momentum is" },
              chon: ["kg·m/s", "kg·m/s²", "J", "N/s"], dung: 0,
              dap: { vi: "p = mv → kg·m/s (= N·s).", en: "p = mv → kg m/s (= N s)." } },
            { cau: { vi: "Vật 3 kg chuyển động với vận tốc 4 m/s. Động lượng của vật là", en: "A 3 kg object moves at 4 m/s. Its momentum is" },
              chon: ["12 kg·m/s / 12 kg m/s", "24 kg·m/s / 24 kg m/s", "7 kg·m/s / 7 kg m/s", "0,75 kg·m/s / 0.75 kg m/s"], dung: 0,
              dap: { vi: "p = 3 · 4 = 12 kg·m/s.", en: "p = 3 × 4 = 12 kg m/s." } },
            { cau: { vi: "Động lượng là đại lượng gì? Động năng là đại lượng gì?", en: "Is momentum a vector or a scalar? And kinetic energy?" },
              dap: { vi: "Động lượng: vectơ; động năng: vô hướng.", en: "Momentum: a vector; kinetic energy: a scalar." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Lực 20 N tác dụng trong 0,5 s lên vật đứng yên. Động lượng vật thu được là", en: "A 20 N force acts for 0.5 s on an object at rest. The momentum it gains is" },
              chon: ["10 kg·m/s / 10 kg m/s", "40 kg·m/s / 40 kg m/s", "20 kg·m/s / 20 kg m/s", "0,025 kg·m/s / 0.025 kg m/s"], dung: 0,
              dap: { vi: "Δp = FΔt = 20 · 0,5 = 10 kg·m/s.", en: "Δp = FΔt = 20 × 0.5 = 10 kg m/s." } },
            { cau: { vi: "Vì sao túi khí giúp giảm chấn thương khi ô tô va chạm?", en: "Why do airbags reduce injuries in a car crash?" },
              dap: { vi: "Túi khí kéo dài thời gian dừng Δt; với cùng Δp, lực F = Δp / Δt nhỏ hơn.", en: "The airbag makes the stopping time Δt longer; for the same Δp, the force F = Δp / Δt is smaller." } },
            { cau: { vi: "Vận tốc vật giảm một nửa thì động năng", en: "If an object's speed is halved, its kinetic energy" },
              chon: ["giảm 4 lần / becomes 4 times smaller", "giảm 2 lần / halves", "không đổi / stays the same", "tăng 2 lần / doubles"], dung: 0,
              dap: { vi: "W_đ tỉ lệ v²: (1/2)² = 1/4. (Động lượng giảm 2 lần.)", en: "E_k is proportional to v²: (1/2)² = 1/4. (Momentum halves.)" } },
            { cau: { vi: "Đọc to bằng tiếng Anh: F⃗Δt = Δp⃗", en: "Read aloud in English: F⃗Δt = Δp⃗" },
              dap: { vi: "“The impulse of the force equals the change in momentum.”", en: "“The impulse of the force equals the change in momentum.”" } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"]],
      meo: "Câu hỏi ôn các ý chính của bài (người soạn đặt). Đã tính lại: 12 kg·m/s; 10 kg·m/s; (1/2)² = 1/4."
    },

    /* ===== 20. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Vận dụng: Động lượng và an toàn giao thông", en: "Real life: Momentum and road safety" },
      khoi: [
        { ds: [
          { vi: "**Chạy chậm lại:** p = mv – tốc độ càng lớn, động lượng càng lớn, càng khó dừng; động năng tăng theo v² nên va chạm càng nguy hiểm.", en: "**Slow down:** p = mv – the faster you go, the more momentum you have and the harder it is to stop; kinetic energy grows with v², so crashes get much more dangerous." },
          { vi: "**Xe tải chở nặng** có động lượng rất lớn → cần quãng đường phanh dài; không đi sát, không vượt ẩu.", en: "**Heavy lorries** have huge momentum → they need a long distance to stop; don't drive too close or overtake carelessly." },
          { vi: "**Đội mũ bảo hiểm, thắt dây an toàn:** kéo dài thời gian va chạm, giảm lực lên cơ thể.", en: "**Wear a helmet and a seat belt:** they make the collision time longer and the force on your body smaller." },
          { vi: "**Vấn đề nghiên cứu:** “Độ dày lớp đệm ảnh hưởng thế nào đến lực va chạm?” – thả trứng xuống các lớp đệm khác nhau, ghi kết quả trung thực.", en: "**Research question:** “How does the thickness of padding affect the impact force?” – drop eggs onto different padding and record the results honestly." }
        ] }
      ],
      giang: [
        ["Momentum explains why speed and heavy loads are dangerous on the road.", "Động lượng giải thích vì sao tốc độ cao và xe chở nặng nguy hiểm trên đường."],
        ["Always wear a helmet. It makes the collision time longer.", "Luôn đội mũ bảo hiểm. Nó kéo dài thời gian va chạm."]
      ],
      hoiGV: [["Why is it dangerous to ride very close behind a heavy lorry?", "Vì sao đi sát sau xe tải nặng rất nguy hiểm?", "It cannot stop quickly and you cannot see well; if it brakes hard you may crash into it (xe khó dừng, tầm nhìn hạn chế)."]],
      lenh: [["Tell your partner one road safety rule and explain it with momentum.", "Nói với bạn bên cạnh một quy tắc an toàn giao thông và giải thích bằng động lượng."]],
      tu: [["road safety", "/rəʊd ˈseɪfti/", "an toàn giao thông"], ["overtake", "/ˌəʊvəˈteɪk/", "vượt xe"], ["padding", "/ˈpædɪŋ/", "lớp đệm"]],
      meo: "Theo phẩm chất của Phụ lục I (liên hệ an toàn giao thông; trung thực khi quan sát, ghi chép thí nghiệm va chạm) và yêu cầu “đề xuất vấn đề nghiên cứu về tương tác giữa các vật”. Thí nghiệm thả trứng có thể giao nhóm làm ở nhà, quay video, báo cáo ngắn."
    },

    /* ===== 21. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["momentum", "động lượng"],
            ["impulse", "xung lượng"],
            ["change in momentum", "độ biến thiên động lượng"],
            ["vector quantity", "đại lượng vectơ"],
            ["collision", "va chạm"],
            ["average force", "lực trung bình"],
            ["airbag", "túi khí"],
            ["rebound", "bật ngược lại"]
          ]
        } }
      ],
      giang: [["Come to the board and match the cards.", "Em lên bảng ghép các thẻ."], ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]],
      hoiGV: [["What is momentum?", "Động lượng là gì?", "Mass times velocity, a vector (khối lượng nhân vận tốc, là vectơ)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"]],
      meo: "Thuật ngữ theo trang bài học. Mỗi đội cử 1 bạn lên ghép; đội ghép nhanh và đọc đúng được cộng điểm."
    },

    /* ---- Thêm: đúng hay sai ---- */
    {
      them: true, phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Động lượng cùng hướng với vận tốc của vật.", en: "Momentum has the same direction as the velocity.", dung: true,
              giai: { vi: "Đúng: p⃗ = m v⃗ với m > 0.", en: "True: p⃗ = m v⃗ and m > 0." } },
            { vi: "Hai vật có cùng động năng thì có cùng động lượng.", en: "Two objects with the same kinetic energy have the same momentum.", dung: false,
              giai: { vi: "Sai. Có thể khác hướng, hoặc khác m (W_đ = p²/2m).", en: "False. They can move in different directions or have different masses (E_k = p²/2m)." } },
            { vi: "1 N·s = 1 kg·m/s.", en: "1 N s = 1 kg m/s.", dung: true,
              giai: { vi: "Đúng, vì 1 N = 1 kg·m/s².", en: "True, because 1 N = 1 kg m/s²." } },
            { vi: "Túi khí làm giảm độ biến thiên động lượng của người lái.", en: "An airbag reduces the driver's change in momentum.", dung: false,
              giai: { vi: "Sai. Δp như nhau; túi khí kéo dài Δt nên giảm lực.", en: "False. Δp is the same; the airbag makes Δt longer, so the force is smaller." } },
            { vi: "Bóng đập vào tường rồi bật ngược lại thì |Δp| bằng tổng độ lớn hai động lượng.", en: "When a ball bounces straight back from a wall, |Δp| is the sum of the magnitudes of the two momenta.", dung: true,
              giai: { vi: "Đúng, vì hai động lượng ngược chiều.", en: "True, because the two momenta are opposite." } },
            { vi: "Vật đứng yên có động lượng bằng 0.", en: "An object at rest has zero momentum.", dung: true,
              giai: { vi: "Đúng: v = 0 nên p = 0.", en: "True: v = 0, so p = 0." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ."
    },

    /* ===== 23. Tổng kết, về nhà ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Động lượng: **p⃗ = m v⃗**, vectơ cùng hướng vận tốc; đơn vị kg·m/s.", en: "Momentum: **p⃗ = m v⃗**, a vector in the direction of the velocity; unit kg m/s." },
          { vi: "Xung lượng của lực: **F⃗Δt**, đơn vị N·s = kg·m/s.", en: "Impulse: **F⃗Δt**, unit N s = kg m/s." },
          { vi: "**F⃗Δt = Δp⃗** hay **F⃗ = Δp⃗ / Δt** (dạng khác của định luật 2 Newton); tính trên một phương phải chọn chiều dương.", en: "**F⃗Δt = Δp⃗** or **F⃗ = Δp⃗ / Δt** (another form of Newton's second law); along a line, choose a positive direction." },
          { vi: "Động lượng (vectơ, tỉ lệ v) khác động năng (vô hướng, tỉ lệ v²); W_đ = p² / (2m).", en: "Momentum (vector, proportional to v) is different from kinetic energy (scalar, proportional to v²); E_k = p² / (2m)." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Hoàn thành sơ đồ tư duy “Động lượng và động năng”, đăng lên Padlet (slide 16).", en: "Finish your mind map “Momentum and kinetic energy” and post it on Padlet (slide 16)." },
          { vi: "Nhóm: thí nghiệm thả trứng với các lớp đệm khác nhau, quay video, báo cáo kết quả trung thực.", en: "Groups: the egg-drop experiment with different padding; film it and report your results honestly." },
          { vi: "Bài tập: quả bóng 0,2 kg bay ngang với 15 m/s đập vào tường, bật ngược lại với 10 m/s, va chạm trong 0,04 s. Tính lực trung bình của tường. (Đáp số: Δp = 5 kg·m/s; F = 125 N)", en: "Problem: a 0.2 kg ball moving horizontally at 15 m/s hits a wall and bounces back at 10 m/s; the impact lasts 0.04 s. Find the average force of the wall. (Answer: Δp = 5 kg m/s; F = 125 N)" },
          { vi: "Đọc trước Bài 29. Định luật bảo toàn động lượng.", en: "Read Lesson 29. The law of conservation of momentum." }
        ] }
      ],
      giang: [
        ["Let's sum up. Momentum is mass times velocity, and it is a vector.", "Cùng tổng kết. Động lượng bằng khối lượng nhân vận tốc, và là vectơ."],
        ["Force times time equals the change in momentum.", "Lực nhân thời gian bằng độ biến thiên động lượng."],
        ["Next lesson: conservation of momentum. Thank you, class. See you next time!", "Bài sau: bảo toàn động lượng. Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [
        ["What is the unit of momentum?", "Đơn vị của động lượng là gì?", "kg m/s (or N s)."],
        ["How does an airbag protect the driver?", "Túi khí bảo vệ người lái thế nào?", "It makes Δt longer, so F is smaller (kéo dài Δt, giảm F)."]
      ],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["conservation of momentum", "/ˌkɒnsəˈveɪʃn əv məˈmentəm/", "bảo toàn động lượng"]],
      meo: "Tóm tắt theo trang bài học. Bài về nhà đã tính lại: chiều dương là chiều bật ra: p₁ = 0,2 · (−15) = −3; p₂ = 0,2 · 10 = 2; Δp = 5 kg·m/s; F = 5 / 0,04 = 125 N. Trang bai/vl10-b28-dong-luong và các đề de/vl10-bai28-* để giao thêm."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 29. Định luật bảo toàn động lượng.", en: "See you in Lesson 29. Conservation of momentum." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
