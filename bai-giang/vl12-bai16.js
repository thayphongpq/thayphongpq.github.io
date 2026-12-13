/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương III. Từ trường – Bài 16. Từ thông. Hiện tượng cảm ứng điện từ
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 3 tiết, tuần 21–22; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 1.3.NC1a, 2.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLa, NLc.
   - PowerPoint bộ KGV: "VL12_KNTT_C3. bai 16_tu_thong_ud KGV.pptx" (khởi động; I. Từ thông Φ = BScosα, dấu của Φ, câu hỏi tr67,
     đơn vị Wb; II. Hiện tượng cảm ứng điện từ, Hoạt động tr67; III. Định luật Lenz – Hoạt động tr68 (hai cuộn dây, đóng/ngắt K);
     IV. Định luật Faraday – Hoạt động tr70 (thanh MN trượt trên hai thanh ray); luyện tập câu 2–5; vận dụng khung dây 20 cm × 10 cm;
     hướng dẫn về nhà).
   - Trang bài học bai/vl12-b16-cam-ung-dien-tu.json (ví dụ 1, 2; câu hỏi tự kiểm tra; thuật ngữ) và hình có sẵn
     bai/hinh/vl12-b16-tu-thong.svg (dùng lại).
   - KHÔNG ĐỌC ĐƯỢC: bộ PPTVL 12 "Bai 16 TỪ THÔNG. CẢM ỨNG ĐIỆN TỪ.pptx" (fileId 12gTYVCdxXFU_KcjrCJ7VSCRGCaKM_cie, ~54 MB) –
     công cụ đọc trả về rỗng hai lần; không tìm thấy bản khác của Bài 16 trong thư mục PPTVL 12.
   Công cụ đọc PowerPoint chỉ trả chữ: các hình 16.4, 16.5, 16.9… và công thức bị mất → vẽ lại sơ đồ trong vl12-bai16/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại)
   - Hoạt động tr67 và tr68: KGV chỉ còn ý chính của câu trả lời → bài giảng viết lại câu hỏi và trả lời theo nội dung SGK (thí nghiệm
     nam châm – cuộn dây – điện kế; hai cuộn dây đồng trục, đóng/ngắt K). Thầy đối chiếu số thứ tự câu hỏi với SGK.
   - KGV câu 4 (500 vòng, S = 0,1 m², B = 10⁻³ T): đáp án 0,05 Wb là từ thông qua CẢ cuộn dây (NBS); bài giảng ghi rõ điều này
     vì SGK định nghĩa Φ = BScosα cho một vòng.
   - KGV câu 2, câu 3: phương án bị mất một phần chữ → viết lại các phương án nhiễu, giữ nguyên đáp án đúng (A: phát biểu Lenz;
     D: từ thông tỉ lệ với số đường sức qua S).
   - Hoạt động AI dùng bảng số liệu giả định (ghi rõ “dữ liệu giả định”) để kiểm chứng định luật Faraday bằng bảng tính.
   - Góc thí nghiệm (slide 13, phần thêm): mô phỏng PhET “Faraday's Law” và video thật của kênh ISLE Physics (đã kiểm tra 13/12/2026);
     học sinh vẫn tự tìm mô phỏng theo từ khoá trước (năng lực 1.1, slide 12).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,05), tiếng Anh dùng dấu chấm (0.05). Suất điện động cảm ứng viết e_c (không có chữ c chỉ số
   dưới trong Unicode; thống nhất với vl12-bai20.js). Liên kết ngoài chỉ có ở khối thiNghiem (slide 13).
   Rà soát 13/12/2026: đối chiếu số trang/câu hỏi với SGK KNTT (lời giải SGK trên loigiaihay.com): Câu hỏi mở đầu và Câu hỏi tr66,
   Hoạt động tr67 (Hình 16.4, 16.5), Câu hỏi tr67, Hoạt động 1–2 tr68 (Hình 16.6, 16.7), Hoạt động tr69 (Lenz), Hoạt động tr70 (Hình 16.9)
   → sửa ghi chú nguồn ở slide 5, 7, 8, 10, 11, 14; viết lại bảng slide 11 đúng 3 câu hỏi của Hoạt động 1 tr68; thêm dòng “dịch con chạy
   biến trở” ở slide 14 (Thí nghiệm 2 có biến trở). Hình: bỏ kí tự vectơ kết hợp (U+20D7) không hiển thị trong 3 hình (B⃗c viết B có chỉ số
   dưới c), sửa nhãn I đè kí hiệu ⊗ (thanh-truot.svg), e → e_c (ai-nang-luong-sach.svg); thêm hình hai-cuon-day.svg (slide 14).
   Thêm slide 13 Góc thí nghiệm (PhET Faraday's Law + video ISLE Physics AAD_aHLrbFQ), đánh số lại slide 13–29 → 14–30; thêm khbd.
   Đã tính lại mọi đáp số (5·10⁻³ Wb; 0,05 Wb; 1 V; 3 V; α = 0°; 4 V; 0,6 V; bảng tính 6 V, 2 V): đều đúng.
   Thầy xem lại: chiều dòng điện ở Hình 16.9 SGK phụ thuộc chiều B⃗ trong hình in (lời giải ghi N → M); hình thanh-truot.svg tự chọn
   B⃗ hướng vào trang, thanh trượt về phía điện kế nên dòng M → N (đã kiểm tra bằng Lenz và quy tắc bàn tay phải). */
window.BAI_GIANG = {
  ma: "vl12-bai16",
  tomTat: "../#/bai/bai-16-tu-thong-hien-tuong-cam-ung-dien-tu",
  tieuDe: { vi: "Bài 16. Từ thông. Hiện tượng cảm ứng điện từ", en: "Lesson 16. Magnetic flux. Electromagnetic induction" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl12-bai16.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "3 tiết (135 phút) · tuần 21–22 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video (slide 13).", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 13)." },
        { vi: "Bộ thí nghiệm cảm ứng điện từ (Hình 16.6): nam châm thẳng, cuộn dây nhiều vòng, điện kế nhạy (hoặc ampe kế µA), dây nối.", en: "Induction kit (Figure 16.6): a bar magnet, a coil with many turns, a sensitive galvanometer (or a microammeter), leads." },
        { vi: "Bộ thí nghiệm hai cuộn dây (Hình 16.7): cuộn dây có lõi sắt, nguồn điện một chiều, khoá K, biến trở, cuộn dây thứ hai, điện kế.", en: "Two-coil kit (Figure 16.7): a coil with an iron core, a DC supply, switch K, a rheostat, a second coil, a galvanometer." },
        { vi: "Phiếu học tập (3 câu hỏi Hoạt động 1 tr68; bảng định luật Lenz); tệp bảng tính mẫu kiểm chứng định luật Faraday.", en: "Worksheets (the 3 questions of Activity 1, p. 68; the Lenz's law table); a sample spreadsheet for checking Faraday's law." }
      ],
      hs: [
        { vi: "SGK Vật lí 12 (Kết nối tri thức), vở ghi, máy tính cầm tay; ôn Bài 14–15 (từ trường, cảm ứng từ, quy tắc nắm tay phải).", en: "Physics 12 textbook, notebook, calculator; review Lessons 14–15 (magnetic field, flux density, right-hand grip rule)." },
        { vi: "Mỗi nhóm một điện thoại hoặc máy tính có trình duyệt, ứng dụng bảng tính, tài khoản Google Docs hoặc Padlet (nếu có).", en: "One phone or computer per group with a browser, a spreadsheet app and Google Docs or Padlet (if available)." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu, ô chữ FARADAY và câu hỏi mở đầu", en: "Warm-up: objectives, the FARADAY crossword, the starting question" }, slide: [1, 5], tiet: 1,
        mucTieu: { vi: "Ôn từ trường, cảm ứng từ (Bài 14–15); tạo hứng thú; nêu vấn đề: làm sao cho số đường sức qua cuộn dây thay đổi?", en: "Review magnetic fields and flux density; get interested; raise the question of how to change the field lines through a coil." },
        noiDung: { vi: "Mục tiêu, năng lực số và AI; ô chữ 7 hàng, từ khoá FARADAY; Câu hỏi mở đầu SGK tr66.", en: "Objectives, digital skills and AI; a 7-row crossword, keyword FARADAY; the starting question on p. 66." },
        sanPham: { vi: "Từ khoá FARADAY; các cách học sinh đề xuất: dịch nam châm, dịch cuộn dây, quay nam châm hoặc cuộn dây.", en: "The keyword FARADAY; students' ideas: move the magnet, move the coil, turn the magnet or the coil." },
        toChuc: {
          chuyenGiao: "GV chào lớp, giới thiệu bài, mục tiêu (slide 1–3); chia 4 đội chơi ô chữ (slide 4): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm. Sau đó nêu câu hỏi mở đầu (slide 5): “How can we change the number of field lines passing through the coil?”.",
          thucHien: "Các đội chọn hàng, thảo luận 15 giây, đánh vần đáp án bằng tiếng Anh; với câu hỏi mở đầu, học sinh thảo luận cặp 1 phút.",
          baoCao: "Đội đúng đánh vần từ; GV mở hàng, cộng điểm. Một vài cặp nêu cách làm số đường sức qua cuộn dây thay đổi.",
          ketLuan: "GV chốt từ khoá FARADAY, ghi các ý kiến lên góc bảng, chưa kết luận “có gì xảy ra” – để kiểm chứng bằng thí nghiệm ở slide 10."
        } },
      { ten: { vi: "Hình thành kiến thức I: Từ thông (định nghĩa, dấu, đơn vị, cách làm từ thông thay đổi, ví dụ)", en: "Magnetic flux: definition, sign, unit, how to change it, examples" }, slide: [6, 9], tiet: 1,
        mucTieu: { vi: "Định nghĩa được từ thông Φ = BScosα và đơn vị weber (Wb); xác định dấu của Φ; nêu cách làm Φ biến thiên; tính được từ thông.", en: "Define magnetic flux Φ = BS cos α and the weber; find the sign of Φ; say how to change Φ; calculate flux." },
        noiDung: { vi: "Hình vòng dây trong từ trường đều; bảng dấu của Φ theo α (Câu hỏi tr66); Hoạt động tr67 (Hình 16.4, 16.5); Ví dụ 1 (5·10⁻³ Wb), Ví dụ 2 (0,05 Wb).", en: "A loop in a uniform field; the sign table (Question, p. 66); Activity, p. 67 (Figures 16.4, 16.5); Examples 1 and 2." },
        sanPham: { vi: "Công thức Φ = BScosα trong vở; bảng dấu của Φ; bảng cách thay đổi B, S, α; lời giải Ví dụ 1, 2.", en: "The formula in notebooks; the sign table; the table of ways to change B, S, α; answers to Examples 1 and 2." },
        toChuc: {
          chuyenGiao: "GV chiếu hình (slide 6), giới thiệu pháp tuyến n⃗ và góc α; yêu cầu học sinh “cầm sách xoay” để tìm vị trí Φ = 0 (slide 7); giao nhóm 4 làm Hoạt động tr67 (slide 8); gọi 2 học sinh lên bảng giải Ví dụ 1, 2 (slide 9).",
          thucHien: "Học sinh chép công thức, trả lời câu hỏi nhanh; các nhóm điền bảng thay đổi B, S, α (3 phút); cả lớp giải ví dụ vào vở.",
          baoCao: "Học sinh chọn đáp án câu hỏi nhanh slide 7; đại diện nhóm trình bày bảng; học sinh lên bảng trình bày lời giải.",
          ketLuan: "GV chốt định nghĩa, đơn vị 1 Wb = 1 T·m²; nhấn mạnh α là góc giữa B⃗ và pháp tuyến (không phải mặt phẳng); cuộn N vòng: Φ = NBScosα."
        } },
      { ten: { vi: "Hình thành kiến thức II.1: Thí nghiệm nam châm – cuộn dây – điện kế", en: "Experiment: a magnet, a coil and a galvanometer" }, slide: [10, 10], tiet: 1,
        mucTieu: { vi: "Tiến hành được thí nghiệm đơn giản minh hoạ hiện tượng cảm ứng điện từ (cho nam châm chuyển động qua cuộn dây); ghi chép trung thực.", en: "Do a simple experiment that shows electromagnetic induction (move a magnet through a coil); record results honestly." },
        noiDung: { vi: "Câu hỏi tr67 (đề xuất phương án) và Thí nghiệm 1 – Hoạt động 1 tr68 (Hình 16.6).", en: "Question, p. 67 (plan an experiment) and Experiment 1 – Activity 1, p. 68 (Figure 16.6)." },
        sanPham: { vi: "Phiếu ghi kết quả của nhóm: nam châm lại gần / ra xa / đứng yên – kim lệch phía nào, nhiều hay ít.", en: "Each group's results sheet: magnet in, out or still – which way and how far the needle moves." },
        toChuc: {
          chuyenGiao: "GV yêu cầu học sinh đề xuất phương án thí nghiệm, sau đó phát dụng cụ: “Group leaders, come and get the equipment.” Giao làm 3 bước trên slide 10 trong 5 phút.",
          thucHien: "Nhóm nối cuộn dây với điện kế, đưa cực Bắc lại gần, giữ yên, kéo ra xa; lặp lại nhanh hơn; ghi kết quả vào phiếu.",
          baoCao: "Nhóm báo cáo nhanh kết quả quan sát bằng câu tiếng Anh ngắn (“The needle deflects to the left.”).",
          ketLuan: "GV ghi nhận kết quả các nhóm; giao về nhà suy nghĩ 3 câu hỏi của Hoạt động 1 tr68 để thảo luận ở tiết 2. Kết thúc tiết 1."
        } },
      { ten: { vi: "Hình thành kiến thức II.2: Kết luận về hiện tượng cảm ứng điện từ; hoạt động số tìm mô phỏng; góc thí nghiệm", en: "Conclusion on induction; digital task; experiment corner" }, slide: [11, 13], tiet: 2,
        mucTieu: { vi: "Nêu được hiện tượng cảm ứng điện từ, dòng điện cảm ứng; tìm kiếm, lọc mô phỏng tin cậy (1.1.NC1b); kiểm chứng bằng mô phỏng và video thật.", en: "State what electromagnetic induction and induced current are; search for and filter reliable simulations (1.1.NC1b); check with a simulation and a real video." },
        noiDung: { vi: "3 câu hỏi Hoạt động 1 tr68 và kết luận; tìm mô phỏng bằng từ khoá tiếng Anh; mô phỏng PhET Faraday's Law và video ISLE Physics (slide 13, phần thêm).", en: "The 3 questions of Activity 1, p. 68 and the conclusion; search with English keywords; the PhET Faraday's Law simulation and the ISLE Physics video (slide 13, optional)." },
        sanPham: { vi: "Bảng trả lời 3 câu hỏi; kết luận trong vở; địa chỉ mô phỏng các cặp tìm được; dự đoán và kết quả quan sát (đèn sáng hơn khi nam châm chuyển động nhanh hơn).", en: "Answers to the 3 questions; the conclusion in notebooks; the simulation sites found; predictions and observations." },
        toChuc: {
          chuyenGiao: "GV chiếu 3 câu hỏi (slide 11), giao nhóm thảo luận 3 phút; giao cặp tìm mô phỏng trong 3 phút (slide 12): “Search in pairs. You have three minutes.”; slide 13: yêu cầu ghi dự đoán trước khi chạy mô phỏng và xem video.",
          thucHien: "Nhóm trả lời câu hỏi dựa trên kết quả thí nghiệm tiết 1; cặp tìm, lọc nguồn, ghi tên trang; quan sát mô phỏng (chậm/nhanh, đổi cực, 2 hay 4 vòng) và video (dừng sau mỗi lần nam châm chuyển động).",
          baoCao: "Đại diện nhóm đọc câu trả lời; các cặp nêu trang tìm được và lí do tin cậy; cả lớp so sánh dự đoán với kết quả mô phỏng, video.",
          ketLuan: "GV chốt định nghĩa hiện tượng cảm ứng điện từ: chỉ có dòng điện cảm ứng khi từ thông qua mạch kín biến thiên; nhắc tiêu chí nguồn tin cậy. Thiếu giờ hoặc không có mạng thì bỏ slide 13."
        } },
      { ten: { vi: "Hình thành kiến thức III: Chiều dòng điện cảm ứng – Định luật Lenz", en: "Direction of the induced current – Lenz's law" }, slide: [14, 17], tiet: 2,
        mucTieu: { vi: "Phát biểu và vận dụng được định luật Lenz để xác định chiều dòng điện cảm ứng; hợp tác trực tuyến viết báo cáo nhóm (2.4.NC1a).", en: "State and use Lenz's law to find the direction of the induced current; write a group report online together (2.4.NC1a)." },
        noiDung: { vi: "Thí nghiệm 2 – Hoạt động 2 tr68 (Hình 16.7) và Hoạt động tr69; phát biểu định luật Lenz; 4 bước xác định chiều; câu hỏi cực Nam lại gần; báo cáo nhóm trên Google Docs/Padlet; thử thách vòng nhôm nhảy (phần thêm).", en: "Experiment 2 – Activity 2, p. 68 (Figure 16.7) and Activity, p. 69; Lenz's law; the four steps; the S-pole question; a group report on Google Docs or Padlet; the jumping ring (optional)." },
        sanPham: { vi: "Bảng kết quả đóng/ngắt K, dịch biến trở; phát biểu định luật Lenz; đáp án câu hỏi (mặt đối diện là cực Nam, đẩy nam châm); báo cáo nhóm 4 trường hợp.", en: "The table for closing/opening K and moving the slider; Lenz's law in notebooks; the answer (an S pole that repels); the group report on 4 cases." },
        toChuc: {
          chuyenGiao: "GV làm thí nghiệm biểu diễn hai cuộn dây (slide 14): “Look at the needle when I close and open the switch.”; giới thiệu định luật Lenz (slide 14–15); giao câu hỏi và báo cáo nhóm (slide 16), thử thách vòng nhôm (slide 17).",
          thucHien: "Học sinh quan sát, điền bảng; đọc theo 4 bước; mỗi thành viên vẽ một trường hợp (N lại gần, N ra xa, S lại gần, S ra xa) trên tài liệu chung, góp ý cho bạn.",
          baoCao: "Học sinh nêu kết quả đóng/ngắt K; lớp chọn đáp án câu hỏi nhanh; nhóm chia sẻ tệp với GV, một nhóm trình bày.",
          ketLuan: "GV chốt: dòng cảm ứng chống lại SỰ BIẾN THIÊN của từ thông (không phải chống lại từ thông); Φ tăng → B⃗c ngược B⃗, Φ giảm → B⃗c cùng B⃗. Báo cáo nhóm hoàn thiện ở nhà."
        } },
      { ten: { vi: "Hình thành kiến thức IV.1: Hoạt động thanh MN trượt trên hai thanh ray", en: "Activity: rod MN sliding on two rails" }, slide: [18, 18], tiet: 2,
        mucTieu: { vi: "Vận dụng định luật Lenz xác định chiều dòng điện trong thanh trượt; nhận ra suất điện động cảm ứng phụ thuộc tốc độ biến thiên từ thông.", en: "Use Lenz's law for the sliding rod; see that the induced emf depends on the rate of change of flux." },
        noiDung: { vi: "Hoạt động SGK tr70 (Hình 16.9): diện tích mạch giảm, ΔS = −MN·vΔt, dòng cảm ứng từ M đến N; trượt nhanh → kim lệch nhiều.", en: "Activity, p. 70 (Figure 16.9): the area falls, ΔS = −MN·vΔt, the current flows from M to N; faster sliding → bigger deflection." },
        sanPham: { vi: "Chiều dòng điện trong thanh (M → N) và lời giải thích; nhận xét về tốc độ trượt.", en: "The current direction in the rod (M → N) with a reason; a comment on the sliding speed." },
        toChuc: {
          chuyenGiao: "GV chiếu hình thanh trượt (slide 18), hỏi: “The rod slides towards G. Does the flux increase or decrease?”; giao cặp xác định chiều dòng điện.",
          thucHien: "Học sinh dùng 4 bước của định luật Lenz, kiểm tra bằng tay phải; trả lời câu hỏi “nếu thanh trượt ra xa G”.",
          baoCao: "Một cặp trình bày trên bảng; lớp nhận xét.",
          ketLuan: "GV chốt chiều M → N; nêu vấn đề: độ lớn suất điện động phụ thuộc gì? → tiết 3. Kết thúc tiết 2."
        } },
      { ten: { vi: "Hình thành kiến thức IV.2: Suất điện động cảm ứng – Định luật Faraday; ví dụ", en: "Induced emf – Faraday's law; worked examples" }, slide: [19, 20], tiet: 3,
        mucTieu: { vi: "Phát biểu được định luật Faraday; vận dụng e_c = −N·ΔΦ/Δt để tính suất điện động cảm ứng.", en: "State Faraday's law; use e_c = −N·ΔΦ/Δt to calculate the induced emf." },
        noiDung: { vi: "e_c = −ΔΦ/Δt, cuộn N vòng e_c = −N·ΔΦ/Δt; ý nghĩa dấu “−”; thanh trượt |e_c| = Bvℓ; Ví dụ 3 (1 V), Ví dụ 4 (3 V).", en: "e_c = −ΔΦ/Δt and e_c = −N·ΔΦ/Δt; the minus sign; the sliding rod |e_c| = Bvℓ; Examples 3 (1 V) and 4 (3 V)." },
        sanPham: { vi: "Định luật Faraday trong vở; chứng minh 1 Wb/s = 1 V; lời giải Ví dụ 3, 4.", en: "Faraday's law in notebooks; 1 Wb/s = 1 V; answers to Examples 3 and 4." },
        toChuc: {
          chuyenGiao: "GV nhắc lại kết quả thanh trượt, phát biểu định luật Faraday (slide 19): “Copy Faraday's law into your notebook.”; giao cá nhân giải Ví dụ 4 trước, Ví dụ 3 theo cặp (slide 20).",
          thucHien: "Học sinh chép định luật, chứng minh đơn vị; giải ví dụ, chú ý đổi cm² ra m².",
          baoCao: "Hai học sinh lên bảng; lớp so sánh đáp số.",
          ketLuan: "GV chốt: Lenz cho chiều, Faraday cho độ lớn; khi tính độ lớn dùng |e_c| = N·|ΔΦ|/Δt; lỗi thường gặp là quên đổi đơn vị diện tích."
        } },
      { ten: { vi: "Năng lực số và tích hợp AI: kiểm chứng định luật Faraday bằng bảng tính; AI cho năng lượng sạch", en: "Digital skills and AI: a Faraday's law spreadsheet; AI for clean energy" }, slide: [21, 22], tiet: 3,
        mucTieu: { vi: "Tổ chức, lưu trữ dữ liệu số để kiểm chứng định luật Faraday (1.3.NC1a); đề xuất mô hình AI tối ưu sản xuất điện tái tạo (NLa); cải tiến câu lệnh và đánh giá sạc không dây có AI (NLc).", en: "Organise and store data to check Faraday's law (1.3.NC1a); propose an AI model for renewable electricity (NLa); improve prompts and judge AI wireless chargers (NLc)." },
        noiDung: { vi: "Bảng số liệu giả định Φ(t), công thức bảng tính, đồ thị Φ–t; sơ đồ nguồn tái tạo → AI → lưới điện thông minh; so sánh hai câu lệnh cho chatbot.", en: "A made-up Φ(t) table, a spreadsheet formula, the Φ–t graph; renewable sources → AI → smart grid; comparing two chatbot prompts." },
        sanPham: { vi: "Tệp bảng tính của nhóm (e = 6 V, 6 V, 6 V, 2 V); ý tưởng trang trại gió thông minh; nhận xét về câu trả lời của chatbot.", en: "Each group's spreadsheet (6 V, 6 V, 6 V, 2 V); a smart wind farm idea; comments on the chatbot's answer." },
        toChuc: {
          chuyenGiao: "GV hướng dẫn nhập số liệu và công thức (slide 21); giao nhóm thiết kế trang trại gió thông minh và so sánh hai câu lệnh (slide 22). Lớp không có máy: tính tay một giá trị, thảo luận trên giấy.",
          thucHien: "Nhóm nhập số liệu, vẽ đồ thị, kiểm tra một giá trị bằng máy tính cầm tay; thảo luận dữ liệu AI cần, quyết định AI đưa ra; GV chiếu câu trả lời chatbot từ tài khoản giáo viên.",
          baoCao: "Nhóm đọc kết quả bảng tính; mỗi nhóm viết một ý tưởng lên bảng; lớp chỉ ra chỗ chatbot đúng/sai so với lời giải slide 20.",
          ketLuan: "GV chốt: e tỉ lệ với độ dốc đồ thị Φ(t); AI chỉ là công cụ hỗ trợ, luôn kiểm chứng bằng kiến thức vật lí; không nhập thông tin cá nhân vào chatbot."
        } },
      { ten: { vi: "Hình thành kiến thức (tiếp): Ứng dụng của hiện tượng cảm ứng điện từ", en: "Uses of electromagnetic induction" }, slide: [23, 23], tiet: 3,
        mucTieu: { vi: "Giải thích được một số ứng dụng đơn giản của hiện tượng cảm ứng điện từ trong thực tế.", en: "Explain some simple real-life uses of electromagnetic induction." },
        noiDung: { vi: "Máy phát điện, sạc không dây, bếp từ, micro điện động, cổng an ninh: tìm nguyên nhân từ thông biến thiên.", en: "Generators, wireless chargers, induction cookers, dynamic microphones, security gates: what makes the flux change." },
        sanPham: { vi: "Bảng giải thích; câu trả lời “vì sao bếp từ không đun được nồi thuỷ tinh”.", en: "The table of explanations; the answer about the glass pot." },
        toChuc: {
          chuyenGiao: "GV chiếu bảng thiết bị (slide 23): “In each device, find what makes the flux change.”",
          thucHien: "Học sinh thảo luận cặp 2 phút, kể thêm một thiết bị.",
          baoCao: "Một số cặp trả lời bằng câu tiếng Anh ngắn.",
          ketLuan: "GV chốt: mọi ứng dụng đều dựa trên từ thông biến thiên; máy phát điện xoay chiều học kĩ ở Bài 17, bếp từ và phanh từ ở Bài 18."
        } },
      { ten: { vi: "Luyện tập: trò chơi hộp quà bí mật", en: "Practice: the mystery-box game" }, slide: [24, 24], tiet: 3,
        mucTieu: { vi: "Củng cố định nghĩa từ thông, định luật Lenz, định luật Faraday qua câu hỏi trắc nghiệm và bài tính.", en: "Practise flux, Lenz's law and Faraday's law with quick questions and calculations." },
        noiDung: { vi: "6 hộp: câu hỏi PowerPoint KGV (câu 2, 3, 5), bài 200 vòng (4 V), hộp may mắn.", en: "6 boxes: the KGV questions (2, 3, 5), the 200-turn coil (4 V), a lucky box." },
        sanPham: { vi: "Đáp án các hộp (α = 0°; 4 V; …); điểm của các đội.", en: "Answers for each box (α = 0°; 4 V; …); team scores." },
        toChuc: {
          chuyenGiao: "GV chia 4 đội, phổ biến luật: mỗi hộp 30 giây, trả lời tiếng Anh được thưởng điểm.",
          thucHien: "Các đội chọn hộp, thảo luận, tính bằng máy tính cầm tay.",
          baoCao: "Đội trả lời, giải thích ngắn; GV mở đáp án.",
          ketLuan: "GV sửa lỗi thường gặp: đổi cm² ra m², nhầm α với góc giữa B⃗ và mặt phẳng."
        } },
      { ten: { vi: "Vận dụng: khung dây 20 cm × 10 cm trong từ trường giảm đều", en: "Application: a 20 cm × 10 cm loop in a falling field" }, slide: [25, 25], tiet: 3,
        mucTieu: { vi: "Vận dụng định luật Faraday tính độ lớn và định luật Lenz xác định chiều dòng điện cảm ứng trong một bài toán hoàn chỉnh.", en: "Use Faraday's law for the size and Lenz's law for the direction in one complete problem." },
        noiDung: { vi: "Bài toán vận dụng của PowerPoint KGV: S = 0,02 m², |ΔΦ| = 0,012 Wb, |e_c| = 0,6 V, dòng cùng chiều kim đồng hồ.", en: "The KGV application problem: S = 0.02 m², |ΔΦ| = 0.012 Wb, |e_c| = 0.6 V, a clockwise current." },
        sanPham: { vi: "Lời giải trong vở: 0,6 V; chiều cùng chiều kim đồng hồ.", en: "The solution in notebooks: 0.6 V, clockwise." },
        toChuc: {
          chuyenGiao: "GV giao bài (slide 25): “Solve it in your notebook, then check with your partner.”",
          thucHien: "Học sinh giải cá nhân 3 phút rồi đổi vở kiểm tra chéo.",
          baoCao: "Một học sinh trình bày; lớp trả lời câu hỏi “nếu B tăng thì sao?”.",
          ketLuan: "GV chốt các bước: tính S, ΔΦ, |e_c|; xét Φ tăng/giảm → B⃗c → quy tắc nắm tay phải."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review, summary and homework" }, slide: [26, 30], tiet: 3,
        mucTieu: { vi: "Hệ thống kiến thức, từ vựng; kiểm tra nhanh mức độ hiểu bài; giao sản phẩm số và nhiệm vụ AI về nhà.", en: "Sum up knowledge and vocabulary; quick check; give digital and AI homework." },
        noiDung: { vi: "Trò chơi đúng/sai, ghép thẻ Anh – Việt (phần thêm); phần Ghi nhớ; nhiệm vụ về nhà (báo cáo Lenz, bảng tính Faraday, đề xuất AI cho nhà máy điện địa phương, chuẩn bị Bài 17).", en: "True or false, card matching (optional); the summary; homework (Lenz report, Faraday spreadsheet, an AI idea for a local power plant, prepare Lesson 17)." },
        sanPham: { vi: "Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.", en: "Game results; homework written down." },
        toChuc: {
          chuyenGiao: "GV tổ chức trò chơi đúng/sai (slide 26), ghép thẻ nếu còn giờ (slide 27); chiếu tổng kết (slide 28) và nhiệm vụ về nhà (slide 29).",
          thucHien: "Học sinh giơ thẻ Đúng/Sai trong 15 giây, sửa câu sai bằng tiếng Anh; đọc to thuật ngữ.",
          baoCao: "Đội đúng nhiều nhất được khen; vài học sinh nói lại các ý tổng kết bằng tiếng Anh.",
          ketLuan: "GV tổng kết: Φ = BScosα; Lenz cho chiều, Faraday cho độ lớn; giao nhiệm vụ về nhà, chào lớp (slide 30)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Từ trường", en: "Chapter III. Magnetic fields" },
      tieu: { vi: "Bài 16. Từ thông. Hiện tượng cảm ứng điện từ", en: "Lesson 16. Magnetic flux. Electromagnetic induction" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 3 tiết · Tuần 21–22 (theo kế hoạch giáo dục)", en: "Time: 3 periods · Weeks 21–22 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start Lesson 16.", "Chào cả lớp. Hôm nay chúng ta bắt đầu Bài 16."],
        ["A current makes a magnetic field. Can a magnetic field make a current?", "Dòng điện sinh ra từ trường. Từ trường có sinh ra dòng điện được không?"],
        ["The answer is yes. This idea gives us electricity in our homes.", "Câu trả lời là có. Ý tưởng này đem điện đến mọi nhà."]
      ],
      lenh: [["Please sit in your groups.", "Các em ngồi theo nhóm."], ["Open your books to Lesson 16.", "Mở sách đến Bài 16."]],
      tu: [["magnetic flux", "/mæɡˈnetɪk flʌks/", "từ thông"], ["electromagnetic induction", "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/", "hiện tượng cảm ứng điện từ"]],
      meo: "Bài 3 tiết (Phụ lục III: tuần 21–22, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Từ thông, II. thí nghiệm cảm ứng điện từ (slide 2–10). Tiết 2: kết luận về cảm ứng điện từ, hoạt động số, góc thí nghiệm (mô phỏng PhET + video thật, slide 13, phần thêm), III. Định luật Lenz, mở đầu IV với thí nghiệm thanh trượt (slide 11–18). Tiết 3: định luật Faraday, ví dụ, năng lực số/AI, ứng dụng, luyện tập, vận dụng, củng cố (slide 19–30). Soạn theo bộ KGV; bộ PPTVL 12 của bài này không đọc được."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** Định nghĩa được từ thông và đơn vị weber (Wb).", en: "**Knowledge:** Define magnetic flux and its unit, the weber (Wb)." },
          { vi: "**Kiến thức:** Tiến hành được các thí nghiệm đơn giản minh hoạ hiện tượng cảm ứng điện từ (ví dụ: cho nam châm chuyển động qua cuộn dây).", en: "**Knowledge:** Do simple experiments that show electromagnetic induction (e.g. moving a magnet through a coil)." },
          { vi: "**Năng lực:** Vận dụng định luật Faraday để tính suất điện động cảm ứng và định luật Lenz để xác định chiều dòng điện cảm ứng.", en: "**Skills:** Use Faraday's law to calculate the induced emf and Lenz's law to find the direction of the induced current." },
          { vi: "**Năng lực:** Giải thích được một số ứng dụng đơn giản của hiện tượng cảm ứng điện từ trong thực tế.", en: "**Skills:** Explain some simple real-life uses of electromagnetic induction." },
          { vi: "**Phẩm chất:** Chăm học; có trách nhiệm trong hoạt động nhóm; trung thực khi ghi chép, báo cáo kết quả thí nghiệm.", en: "**Attitudes:** Study hard; be responsible in group work; record and report results honestly." }
        ], so: true },
        { p: { vi: "Nội dung: I. Từ thông · II. Hiện tượng cảm ứng điện từ · III. Chiều dòng điện cảm ứng – Định luật Lenz · IV. Suất điện động cảm ứng – Định luật Faraday", en: "Outline: I. Magnetic flux · II. Electromagnetic induction · III. Direction of the induced current – Lenz's law · IV. Induced emf – Faraday's law" } }
      ],
      giang: [
        ["Let's read our objectives together.", "Cùng đọc mục tiêu của bài."],
        ["We meet two famous laws today: Lenz's law and Faraday's law.", "Hôm nay ta gặp hai định luật nổi tiếng: định luật Lenz và định luật Faraday."]
      ],
      hoiGV: [["What is the unit of magnetic flux?", "Đơn vị của từ thông là gì?", "The weber, Wb (vêbe)."]],
      lenh: [["Read after me, please.", "Các em đọc theo thầy/cô."]],
      tu: [["induced current", "/ɪnˈdjuːst ˈkʌrənt/", "dòng điện cảm ứng"], ["induced emf", "/ɪnˈdjuːst ˌiː em ˈef/", "suất điện động cảm ứng"], ["Lenz's law", "/ˈlentsɪz lɔː/", "định luật Lenz"]],
      meo: "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I, chỉ rút gọn câu chữ. emf = electromotive force (suất điện động)."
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc mô phỏng thí nghiệm (như PhET) về nam châm chuyển động qua cuộn dây làm xuất hiện dòng điện cảm ứng.", en: "Search for and filter simulations (such as PhET) of a magnet moving through a coil and making an induced current." }],
            [{ vi: "1.3.NC1a", en: "1.3.NC1a" }, { vi: "Tổ chức, lưu trữ dữ liệu số (từ thông, suất điện động) để tính toán và kiểm chứng định luật Faraday.", en: "Organise and store digital data (flux, emf) to calculate and check Faraday's law." }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Đề xuất công cụ cộng tác trực tuyến (Padlet, Google Docs) để nhóm cùng viết báo cáo về chiều dòng điện cảm ứng theo định luật Lenz.", en: "Suggest online tools (Padlet, Google Docs) so the group can write a report together on the direction of the induced current (Lenz's law)." }],
            [{ vi: "AI – NLa", en: "AI – NLa" }, { vi: "Đề xuất giải pháp AI (mô hình lí thuyết) giúp tối ưu sản xuất điện từ năng lượng tái tạo, giảm lãng phí, vì lợi ích cộng đồng.", en: "Suggest an AI solution (a theoretical model) to make renewable electricity production better, cut waste and help the community." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Cải tiến câu lệnh (prompt) để chatbot AI giải thích bài toán biến thiên từ thông; đánh giá tính bền vững, hiệu quả của sạc không dây tích hợp AI.", en: "Improve prompts so an AI chatbot explains problems on changing flux; judge how sustainable and efficient AI wireless chargers are." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: khám phá cách AI hỗ trợ quản lí năng lượng sạch và vận hành máy phát điện thông minh dựa trên nguyên lí cảm ứng điện từ.", en: "AI goal: explore how AI helps manage clean energy and run smart generators based on electromagnetic induction." } }
      ],
      giang: [
        ["In this lesson we also practise digital skills.", "Trong bài này, chúng ta cũng rèn năng lực số."],
        ["You will find a simulation, work with data and write a group report online.", "Các em sẽ tìm mô phỏng, xử lí dữ liệu và viết báo cáo nhóm trực tuyến."],
        ["We will also see how AI helps power stations that use induction.", "Ta cũng sẽ thấy AI hỗ trợ các nhà máy điện dùng cảm ứng điện từ như thế nào."]
      ],
      hoiGV: [["Name an online tool for group writing.", "Kể tên một công cụ trực tuyến để cả nhóm cùng viết.", "Google Docs, Padlet…"]],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["renewable energy", "/rɪˈnjuːəbl ˈenədʒi/", "năng lượng tái tạo"], ["prompt", "/prɒmpt/", "câu lệnh cho AI"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 12–13 (1.1.NC1b: tìm mô phỏng, rồi đối chiếu với mô phỏng PhET đã kiểm tra), 16 (2.4.NC1a), 21 (1.3.NC1a), 22 (NLa, NLc) và nhiệm vụ về nhà."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi ô chữ: tìm tên nhà khoa học", en: "Crossword: find the scientist's name" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "FARADAY",
          hang: [
            { dap: "FIELD", vt: 0, goiY: { vi: "Vùng không gian quanh nam châm, nơi có lực từ tác dụng (từ trường = magnetic …)", en: "The region around a magnet where a magnetic force acts (magnetic …)" } },
            { dap: "TESLA", vt: 4, goiY: { vi: "Đơn vị của cảm ứng từ", en: "The unit of magnetic flux density" } },
            { dap: "CURRENT", vt: 2, goiY: { vi: "Dòng các hạt mang điện chuyển động có hướng (dòng điện)", en: "A flow of electric charges" } },
            { dap: "MAGNET", vt: 1, goiY: { vi: "Vật hút được sắt, có cực Bắc và cực Nam", en: "An object that attracts iron and has N and S poles" } },
            { dap: "DENSITY", vt: 0, goiY: { vi: "B là magnetic flux … (cảm ứng từ)", en: "B is the magnetic flux …" } },
            { dap: "AMPERE", vt: 0, goiY: { vi: "Đơn vị cơ bản SI của cường độ dòng điện", en: "The SI base unit of electric current" } },
            { dap: "ENERGY", vt: 5, goiY: { vi: "Máy phát điện biến cơ năng thành điện … (năng lượng)", en: "A generator changes mechanical … into electrical …" } }
          ],
          loiKet: { vi: "Michael Faraday (1791–1867) phát hiện hiện tượng cảm ứng điện từ năm 1831.", en: "Michael Faraday (1791–1867) discovered electromagnetic induction in 1831." }
        } }
      ],
      giang: [
        ["Let's play a crossword. Each answer gives one letter of a famous name.", "Cùng chơi ô chữ. Mỗi đáp án cho một chữ cái của một tên nổi tiếng."],
        ["Faraday discovered how to make electricity from magnetism.", "Faraday đã tìm ra cách tạo ra điện từ từ trường."]
      ],
      hoiGV: [["What did Faraday discover?", "Faraday đã phát hiện ra điều gì?", "Electromagnetic induction (hiện tượng cảm ứng điện từ)."]],
      lenh: [["Raise your hand to choose a row.", "Giơ tay để chọn hàng."]],
      tu: [["crossword", "/ˈkrɒswɜːd/", "ô chữ"], ["discover", "/dɪˈskʌvə(r)/", "phát hiện"]],
      meo: "Tự soạn để ôn Bài 14–15 và dẫn vào tên định luật Faraday. Từ khoá dọc: FARADAY."
    },

    /* ===== 5. Tình huống mở đầu ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Câu hỏi mở đầu", en: "Starting question" },
      khoi: [
        { p: { vi: "Em có một nam châm và một cuộn dây dẫn kín. **Có những cách nào làm cho số đường sức từ xuyên qua cuộn dây thay đổi?** Khi đó trong cuộn dây có gì xảy ra?", en: "You have a magnet and a closed coil. **How can we change the number of field lines passing through the coil?** What happens in the coil then?" } },
        { ds: [
          { vi: "Dịch nam châm lại gần hoặc ra xa cuộn dây.", en: "Move the magnet towards or away from the coil." },
          { vi: "Dịch cuộn dây lại gần hoặc ra xa nam châm.", en: "Move the coil towards or away from the magnet." },
          { vi: "Quay nam châm hoặc quay cuộn dây.", en: "Turn the magnet or turn the coil." }
        ] }
      ],
      giang: [
        ["Think about the field lines of a magnet.", "Hãy nghĩ về đường sức từ của nam châm."],
        ["How can we make more lines, or fewer lines, go through the coil?", "Làm thế nào để có nhiều hơn, hoặc ít hơn, đường sức đi qua cuộn dây?"]
      ],
      hoiGV: [["Where are the field lines densest around a bar magnet?", "Quanh nam châm thẳng, đường sức dày nhất ở đâu?", "Near the poles (gần hai cực)."]],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh một phút."]],
      tu: [["closed coil", "/kləʊzd kɔɪl/", "cuộn dây kín"], ["turn", "/tɜːn/", "quay"]],
      meo: "Theo PowerPoint KGV, slide khởi động và Câu hỏi mở đầu SGK tr66 (cách làm số đường sức qua cuộn dây biến thiên). Chưa cần trả lời phần “có gì xảy ra” – để học sinh dự đoán, kiểm chứng ở slide 10."
    },

    /* ===== 6. I. Từ thông ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 1 · I. Từ thông", en: "Period 1 · I. Magnetic flux" },
      tieu: { vi: "1. Định nghĩa từ thông", en: "1. Definition of magnetic flux" },
      khoi: [
        { cot: [
          [{ hinh: "../bai/hinh/vl12-b16-tu-thong.svg", w: 560, h: 330,
             alt: "Vòng dây diện tích S nhìn nghiêng trong từ trường đều; vectơ pháp tuyến n hợp với vectơ cảm ứng từ B góc alpha",
             chu: { vi: "Vòng dây diện tích S trong từ trường đều; α là góc giữa B⃗ và pháp tuyến n⃗.", en: "A loop of area S in a uniform field; α is the angle between B⃗ and the normal n⃗." } }],
          [{ ghiNho: [
            { vi: "Xét mặt phẳng diện tích S đặt trong từ trường đều B⃗; n⃗ là vectơ pháp tuyến của mặt; α = (n⃗, B⃗). **Từ thông** qua diện tích S: **Φ = BS cosα**.", en: "A flat surface of area S is in a uniform field B⃗; n⃗ is its normal; α is the angle between n⃗ and B⃗. The **magnetic flux** through S is **Φ = BS cos α**." },
            { vi: "Từ thông diễn tả **số đường sức từ** xuyên qua diện tích S.", en: "Flux shows the **number of field lines** passing through S." },
            { vi: "Cuộn dây N vòng giống nhau: từ thông qua cả cuộn dây Φ = NBS cosα.", en: "A coil of N identical turns: flux through the whole coil Φ = NBS cos α." }
          ] }]
        ] }
      ],
      giang: [
        ["Magnetic flux tells us how many field lines go through a surface.", "Từ thông cho biết có bao nhiêu đường sức từ đi qua một mặt."],
        ["Phi equals B S cos alpha. Alpha is the angle between B and the normal, not the surface.", "Φ = BS cos α. α là góc giữa B⃗ và pháp tuyến, không phải giữa B⃗ và mặt phẳng."],
        ["A bigger field, a bigger area, or a smaller angle gives more flux.", "Từ trường mạnh hơn, diện tích lớn hơn, hoặc góc nhỏ hơn thì từ thông lớn hơn."]
      ],
      hoiGV: [
        ["What is the normal to a surface?", "Pháp tuyến của một mặt là gì?", "A line perpendicular to the surface (đường vuông góc với mặt)."],
        ["When is the flux largest?", "Khi nào từ thông lớn nhất?", "When α = 0: B⃗ is perpendicular to the surface (B⃗ vuông góc với mặt phẳng)."]
      ],
      lenh: [["Copy the formula into your notebook.", "Chép công thức vào vở."]],
      tu: [["normal vector", "/ˈnɔːml ˈvektə(r)/", "vectơ pháp tuyến"], ["surface", "/ˈsɜːfɪs/", "mặt, bề mặt"], ["area", "/ˈeəriə/", "diện tích"]],
      meo: "Theo PowerPoint KGV (mục I) và trang bài học. Hình dùng lại bai/hinh/vl12-b16-tu-thong.svg. Lỗi thường gặp: lấy α là góc giữa B⃗ và MẶT PHẲNG – nhắc học sinh luôn dựng pháp tuyến trước."
    },

    /* ===== 7. Dấu của Φ, đơn vị ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · I. Từ thông", en: "Period 1 · I. Magnetic flux" },
      tieu: { vi: "2. Dấu và đơn vị của từ thông", en: "2. Sign and unit of magnetic flux" },
      khoi: [
        { bang: {
          dau: [{ vi: "Góc α", en: "Angle α" }, { vi: "Từ thông Φ", en: "Flux Φ" }, { vi: "Ý nghĩa", en: "Meaning" }],
          hang: [
            [{ vi: "α = 0°", en: "α = 0°" }, { vi: "Φ = BS (lớn nhất)", en: "Φ = BS (largest)" }, { vi: "B⃗ vuông góc với mặt", en: "B⃗ perpendicular to the surface" }],
            [{ vi: "α < 90°", en: "α < 90°" }, { vi: "Φ > 0", en: "Φ > 0" }, { vi: "Đường sức đi qua theo chiều n⃗", en: "Lines pass in the direction of n⃗" }],
            [{ vi: "α = 90°", en: "α = 90°" }, { vi: "Φ = 0", en: "Φ = 0" }, { vi: "Mặt song song với đường sức", en: "Surface parallel to the field lines" }],
            [{ vi: "α > 90°", en: "α > 90°" }, { vi: "Φ < 0", en: "Φ < 0" }, { vi: "Đường sức đi qua ngược chiều n⃗", en: "Lines pass against n⃗" }]
          ]
        } },
        { ghiNho: [{ vi: "Đơn vị từ thông: **weber (Wb)**: 1 Wb = 1 T · 1 m². (1 Wb = 1 kg·m²·s⁻²·A⁻¹)", en: "Unit of flux: the **weber (Wb)**: 1 Wb = 1 T × 1 m². (1 Wb = 1 kg·m²·s⁻²·A⁻¹)" }] },
        { hoi: {
          cau: { vi: "Một khung dây đặt trong từ trường đều sao cho mặt khung song song với đường sức từ. Từ thông qua khung", en: "A loop is in a uniform field with its surface parallel to the field lines. The flux through the loop is" },
          chon: [{ vi: "lớn nhất.", en: "largest." }, { vi: "bằng 0.", en: "zero." }, { vi: "âm.", en: "negative." }, { vi: "bằng BS/2.", en: "BS/2." }],
          dung: 1,
          giai: { vi: "Mặt song song với đường sức → n⃗ vuông góc với B⃗ → α = 90° → Φ = 0 (không có đường sức nào xuyên qua).", en: "Surface parallel to the lines → n⃗ perpendicular to B⃗ → α = 90° → Φ = 0 (no lines pass through)." }
        } }
      ],
      giang: [
        ["The flux can be positive, zero or negative. It depends on the angle.", "Từ thông có thể dương, bằng không hoặc âm. Điều đó phụ thuộc vào góc."],
        ["The unit is the weber. One weber is one tesla times one square metre.", "Đơn vị là vêbe. Một vêbe bằng một tesla nhân một mét vuông."]
      ],
      hoiGV: [["Why can the flux be negative?", "Vì sao từ thông có thể âm?", "Because cos α < 0 when α > 90°; the lines go against the chosen normal (đường sức đi ngược chiều pháp tuyến đã chọn)."]],
      lenh: [["Hold your book like a loop. Turn it until the flux is zero.", "Cầm quyển sách như một vòng dây. Xoay đến khi từ thông bằng 0."]],
      tu: [["weber", "/ˈveɪbə(r)/", "vêbe (đơn vị từ thông)"], ["positive", "/ˈpɒzətɪv/", "dương"], ["negative", "/ˈneɡətɪv/", "âm"]],
      meo: "Theo PowerPoint KGV (dấu của Φ theo α; kết luận đơn vị Wb), Câu hỏi SGK tr66 (khi nào Φ bằng 0, dương, âm) và trang bài học (câu tự kiểm tra 1). Hoạt động “cầm sách xoay” giúp học sinh hình dung α thay đổi."
    },

    /* ===== 8. Hoạt động tr67: cách thay đổi Φ ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Từ thông", en: "Period 1 · I. Magnetic flux" },
      tieu: { vi: "3. Câu hỏi: làm thế nào để từ thông thay đổi?", en: "3. Question: how can the flux change?" },
      khoi: [
        { p: { vi: "Từ biểu thức **Φ = BS cosα**: muốn từ thông qua một vòng dây thay đổi, ta thay đổi **B**, **S** hoặc **α**.", en: "From **Φ = BS cos α**: to change the flux through a loop, we change **B**, **S** or **α**." } },
        { bang: {
          dau: [{ vi: "Thay đổi", en: "Change" }, { vi: "Với nam châm vĩnh cửu (như Hình 16.4)", en: "With a permanent magnet (like Fig. 16.4)" }, { vi: "Với nam châm điện (như Hình 16.5)", en: "With an electromagnet (like Fig. 16.5)" }],
          hang: [
            [{ vi: "B", en: "B" }, { vi: "Đưa nam châm lại gần / ra xa vòng dây", en: "Move the magnet towards / away from the loop" }, { vi: "Thay đổi cường độ dòng điện; đóng, ngắt khoá K", en: "Change the current; close or open switch K" }],
            [{ vi: "S", en: "S" }, { vi: "Bóp méo vòng dây, làm diện tích thay đổi", en: "Squeeze the loop so its area changes" }, { vi: "Như vậy", en: "The same" }],
            [{ vi: "α", en: "α" }, { vi: "Quay vòng dây hoặc quay nam châm", en: "Turn the loop or the magnet" }, { vi: "Quay vòng dây hoặc quay nam châm điện", en: "Turn the loop or the electromagnet" }]
          ]
        } }
      ],
      giang: [
        ["Look at the formula. There are three ways to change the flux.", "Nhìn vào công thức. Có ba cách làm thay đổi từ thông."],
        ["Change B, change S, or change the angle.", "Thay đổi B, thay đổi S, hoặc thay đổi góc."]
      ],
      hoiGV: [["With an electromagnet, how can we change B without moving anything?", "Với nam châm điện, làm sao thay đổi B mà không di chuyển gì?", "Change the current or switch it on/off (thay đổi dòng điện, đóng/ngắt khoá)."]],
      lenh: [["Each group gives one more example.", "Mỗi nhóm nêu thêm một ví dụ."]],
      tu: [["permanent magnet", "/ˈpɜːmənənt ˈmæɡnət/", "nam châm vĩnh cửu"], ["electromagnet", "/ɪˈlektrəʊmæɡnət/", "nam châm điện"], ["switch", "/swɪtʃ/", "khoá, công tắc"]],
      meo: "Theo PowerPoint KGV, Hoạt động (SGK – tr67): Hình 16.4 (nam châm vĩnh cửu), Hình 16.5 (nam châm điện) – trả lời “thay đổi B, S, α”. Hình SGK không đọc được nên trình bày bằng bảng."
    },

    /* ===== 9. Ví dụ tính từ thông ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 1 · I. Từ thông", en: "Period 1 · I. Magnetic flux" },
      tieu: { vi: "4. Ví dụ tính từ thông", en: "4. Worked examples on flux" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Ví dụ 1.** Khung dây phẳng diện tích 0,05 m² trong từ trường đều B = 0,2 T; pháp tuyến hợp với B⃗ góc 60°. Tính từ thông.", en: "**Example 1.** A flat loop of area 0.05 m² is in a uniform field B = 0.2 T; its normal is at 60° to B⃗. Find the flux." } },
            { p: { vi: "**Giải:** Φ = BS cosα = 0,2 · 0,05 · cos60° = **5·10⁻³ Wb**.", en: "**Solution:** Φ = BS cos α = 0.2 × 0.05 × cos 60° = **5 × 10⁻³ Wb**." } }
          ],
          [
            { p: { vi: "**Ví dụ 2.** Cuộn dây 500 vòng, mỗi vòng diện tích 0,1 m², đặt vuông góc với đường sức của từ trường đều B = 10⁻³ T. Tính từ thông qua cả cuộn dây.", en: "**Example 2.** A coil of 500 turns, each of area 0.1 m², is perpendicular to the lines of a uniform field B = 10⁻³ T. Find the flux through the whole coil." } },
            { p: { vi: "**Giải:** α = 0 → Φ = NBS = 500 · 10⁻³ · 0,1 = **0,05 Wb** (mỗi vòng: 10⁻⁴ Wb).", en: "**Solution:** α = 0 → Φ = NBS = 500 × 10⁻³ × 0.1 = **0.05 Wb** (each turn: 10⁻⁴ Wb)." } }
          ]
        ] }
      ],
      giang: [
        ["First find the angle between B and the normal.", "Trước tiên tìm góc giữa B⃗ và pháp tuyến."],
        ["If the coil is perpendicular to the field lines, alpha is zero.", "Nếu cuộn dây vuông góc với đường sức thì α bằng 0."]
      ],
      hoiGV: [["In Example 1, what is the flux if we turn the loop so α = 90°?", "Ở ví dụ 1, nếu quay khung để α = 90° thì từ thông bằng bao nhiêu?", "Zero (bằng 0)."]],
      lenh: [["Two students, come to the board.", "Hai em lên bảng."]],
      tu: [["turn (of a coil)", "/tɜːn/", "vòng dây"], ["perpendicular", "/ˌpɜːpənˈdɪkjələ(r)/", "vuông góc"]],
      meo: "Ví dụ 1 theo trang bài học; ví dụ 2 theo PowerPoint KGV, luyện tập câu 4 (đáp án 0,05 Wb là từ thông qua cả cuộn dây N vòng). “Cuộn dây vuông góc với đường sức” nghĩa là mặt vòng dây vuông góc với B⃗, nên α = 0."
    },

    /* ===== 10. II. Thí nghiệm cảm ứng điện từ ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · II. Hiện tượng cảm ứng điện từ", en: "Period 1 · II. Electromagnetic induction" },
      tieu: { vi: "1. Thí nghiệm: nam châm và cuộn dây", en: "1. Experiment: a magnet and a coil" },
      khoi: [
        { hinh: "vl12-bai16/thi-nghiem-cam-ung.svg", w: 820, h: 400,
          alt: "Nam châm thẳng có cực Bắc hướng về cuộn dây, mũi tên vận tốc hướng vào cuộn dây; hai đầu cuộn dây nối với điện kế có kim lệch",
          chu: { vi: "Sơ đồ thí nghiệm: nam châm, cuộn dây, điện kế (G).", en: "Set-up: a magnet, a coil, a galvanometer (G)." } },
        { ds: [
          { vi: "Nối hai đầu cuộn dây với điện kế (cuộn dây và điện kế thành mạch kín).", en: "Connect the coil to the galvanometer (a closed circuit)." },
          { vi: "Đưa cực Bắc của nam châm lại gần cuộn dây; giữ nam châm đứng yên; rồi kéo nam châm ra xa. Quan sát kim điện kế.", en: "Move the N pole towards the coil; hold the magnet still; then pull it away. Watch the needle." },
          { vi: "Lặp lại với tốc độ nhanh hơn; thử giữ nam châm cố định và dịch chuyển cuộn dây.", en: "Repeat faster; try holding the magnet still and moving the coil." }
        ], so: true }
      ],
      giang: [
        ["There is no battery in this circuit. Watch the needle.", "Mạch này không có pin. Hãy quan sát kim điện kế."],
        ["When the magnet moves, the needle moves. When the magnet stops, the needle goes back to zero.", "Khi nam châm chuyển động, kim lệch. Khi nam châm dừng, kim trở về số 0."]
      ],
      hoiGV: [
        ["Is there a current when the magnet is still?", "Khi nam châm đứng yên có dòng điện không?", "No, the needle reads zero (không, kim chỉ số 0)."],
        ["What happens when we move the magnet faster?", "Di chuyển nam châm nhanh hơn thì sao?", "The needle deflects more (kim lệch nhiều hơn)."]
      ],
      lenh: [["Group leaders, come and get the equipment.", "Nhóm trưởng lên nhận dụng cụ."], ["Write down what you see.", "Ghi lại điều quan sát được."]],
      tu: [["galvanometer", "/ˌɡælvəˈnɒmɪtə(r)/", "điện kế"], ["needle", "/ˈniːdl/", "kim (đồng hồ đo)"], ["deflect", "/dɪˈflekt/", "lệch"]],
      meo: "Theo PowerPoint KGV (phương án thí nghiệm), Câu hỏi SGK tr67 (đề xuất thí nghiệm) và Hoạt động 1 – Thí nghiệm 1 SGK tr68 (Hình 16.6: nam châm, cuộn dây, điện kế); trang bài học (mục II). Đáp ứng yêu cầu “tiến hành thí nghiệm đơn giản minh hoạ hiện tượng cảm ứng điện từ”. Không có điện kế nhạy: dùng ampe kế µA hoặc đèn LED nối hai đầu cuộn dây nhiều vòng. Kết thúc tiết 1."
    },

    /* ===== 11. II. Kết luận ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · II. Hiện tượng cảm ứng điện từ", en: "Period 2 · II. Electromagnetic induction" },
      tieu: { vi: "2. Thảo luận và kết luận", en: "2. Discussion and conclusion" },
      khoi: [
        { bang: {
          dau: [{ vi: "Câu hỏi", en: "Question" }, { vi: "Trả lời", en: "Answer" }],
          hang: [
            [{ vi: "1. Khi nào kim điện kế bị lệch? Kim lệch cho biết điều gì?", en: "1. When does the needle deflect? What does it tell us?" }, { vi: "Lệch khi cực Bắc lại gần hoặc ra xa cuộn dây (chỉ 0 khi nam châm và cuộn dây đứng yên); kim lệch → trong mạch có dòng điện.", en: "It deflects when the N pole moves towards or away from the coil (it reads 0 when nothing moves). A deflection means there is a current in the circuit." }],
            [{ vi: "2. Từ thông qua cuộn dây thay đổi thế nào trong mỗi trường hợp?", en: "2. How does the flux through the coil change in each case?" }, { vi: "Lại gần: Φ tăng; ra xa: Φ giảm. Kim lệch về hai phía ngược nhau → dòng điện đổi chiều.", en: "Towards: Φ increases. Away: Φ decreases. The needle deflects to opposite sides, so the current reverses." }],
            [{ vi: "3. Sự biến thiên từ thông và dòng điện cảm ứng có quan hệ gì?", en: "3. How is the change in flux related to the induced current?" }, { vi: "Dòng điện cảm ứng chỉ xuất hiện khi từ thông qua cuộn dây biến thiên.", en: "An induced current appears only while the flux through the coil is changing." }]
          ]
        } },
        { ghiNho: [
          { vi: "Khi **từ thông qua mạch kín biến thiên** thì trong mạch xuất hiện dòng điện gọi là **dòng điện cảm ứng**. Hiện tượng đó gọi là **hiện tượng cảm ứng điện từ**.", en: "When the **flux through a closed circuit changes**, a current appears in it, called the **induced current**. This is **electromagnetic induction**." },
          { vi: "Hiện tượng chỉ tồn tại **trong khoảng thời gian từ thông biến thiên**.", en: "It lasts **only while the flux is changing**." }
        ] }
      ],
      giang: [
        ["The current appears only when the flux changes.", "Dòng điện chỉ xuất hiện khi từ thông thay đổi."],
        ["We call it the induced current. The whole effect is electromagnetic induction.", "Ta gọi nó là dòng điện cảm ứng. Hiện tượng gọi là cảm ứng điện từ."]
      ],
      hoiGV: [
        ["Why is there no induced current when the magnet is still near the coil?", "Vì sao nam châm đứng yên cạnh cuộn dây thì không có dòng cảm ứng?", "The flux does not change (từ thông không biến thiên)."],
        ["Does the circuit need to be closed?", "Mạch có cần kín không?", "Yes, for a current; an open circuit has only an induced emf (có; mạch hở chỉ có suất điện động cảm ứng)."]
      ],
      lenh: [["Group two, read your answers.", "Nhóm hai đọc câu trả lời."]],
      tu: [["change", "/tʃeɪndʒ/", "biến thiên, thay đổi"], ["opposite side", "/ˈɒpəzɪt saɪd/", "phía ngược lại"]],
      meo: "Theo Hoạt động 1 SGK tr68 (3 câu hỏi sau Thí nghiệm 1, rà soát 13/12/2026 theo lời giải SGK trên loigiaihay.com), PowerPoint KGV (kết luận) và trang bài học (câu tự kiểm tra 4)."
    },

    /* ===== 12. Hoạt động số: mô phỏng ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · Năng lực số", en: "Period 2 · Digital skills" },
      tieu: { vi: "Hoạt động số: tìm và dùng mô phỏng", en: "Digital task: find and use a simulation" },
      khoi: [
        { ds: [
          { vi: "**Bước 1 – Tìm kiếm (1.1.NC1b):** gõ từ khoá tiếng Anh “Faraday's law simulation”, “magnet and coil simulation”. Lọc nguồn: ưu tiên trang của trường đại học, tổ chức giáo dục (ví dụ mô phỏng PhET “Faraday's Law” của Đại học Colorado); tránh trang đòi cài ứng dụng lạ.", en: "**Step 1 – Search (1.1.NC1b):** type English keywords: “Faraday's law simulation”, “magnet and coil simulation”. Filter: choose sites of universities or education groups (e.g. the PhET simulation “Faraday's Law” from the University of Colorado); avoid sites that ask you to install strange apps." },
          { vi: "**Bước 2 – Thử nghiệm:** kéo nam châm qua cuộn dây chậm rồi nhanh; đổi cực nam châm; dùng cuộn dây 2 vòng và 4 vòng. Quan sát đèn và kim vôn kế.", en: "**Step 2 – Experiment:** move the magnet through the coil slowly, then quickly; flip the magnet; use a 2-turn and a 4-turn coil. Watch the bulb and the voltmeter." },
          { vi: "**Bước 3 – Kết luận:** suất điện động lớn hơn khi nào? Chiều kim vôn kế đổi khi nào?", en: "**Step 3 – Conclude:** when is the emf bigger? When does the voltmeter needle change direction?" }
        ], so: true },
        { p: { vi: "Kết quả mong đợi: di chuyển càng nhanh, cuộn dây càng nhiều vòng thì suất điện động càng lớn; đổi chiều chuyển động hoặc đổi cực thì kim lệch ngược lại.", en: "Expected: faster movement and more turns give a bigger emf; reversing the motion or the pole reverses the needle." } }
      ],
      giang: [
        ["Search for a simulation with English keywords. Choose a safe, reliable site.", "Tìm mô phỏng bằng từ khoá tiếng Anh. Chọn trang an toàn, tin cậy."],
        ["Move the magnet faster. What happens to the bulb?", "Di chuyển nam châm nhanh hơn. Bóng đèn thế nào?"]
      ],
      hoiGV: [["How do you know a website is reliable?", "Làm sao biết một trang web đáng tin cậy?", "Made by a university or education group, no strange ads or apps (của trường đại học, tổ chức giáo dục; không quảng cáo, ứng dụng lạ)."]],
      lenh: [["Search in pairs. You have three minutes.", "Tìm theo cặp. Các em có ba phút."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"], ["voltmeter", "/ˈvəʊltmiːtə(r)/", "vôn kế"]],
      meo: "Hoạt động cho năng lực số 1.1.NC1b (Phụ lục I/III; trang bài học có gợi ý mô phỏng PhET “faradays-law”). Học sinh tự tìm theo từ khoá trước, sau đó GV mở mô phỏng PhET đã kiểm tra ở slide 13 để cả lớp đối chiếu nguồn tìm được. Có thể tải sẵn bản HTML ngoại tuyến của PhET để lớp không có mạng vẫn dùng được. Kết quả bước 3 dẫn vào định luật Lenz và Faraday."
    },

    /* ===== 13. Góc thí nghiệm: mô phỏng PhET và video thật ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · Thí nghiệm · Experiment", en: "Period 2 · Experiment corner" },
      tieu: { vi: "Kiểm chứng hiện tượng cảm ứng điện từ: mô phỏng và video thật", en: "Check electromagnetic induction: a simulation and a real video" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Định luật Faraday – nam châm và cuộn dây (PhET Faraday's Law)", en: "Faraday's Law – a magnet and a coil (PhET)" },
              url: "https://phet.colorado.edu/sims/html/faradays-law/latest/faradays-law_all.html?locale=en",
              nguon: "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
              kiem: "13/12/2026: WebFetch mở được, tiêu đề trang “Faraday's Law”",
              ds: [
                { vi: "Chọn 1 cuộn dây; bật vôn kế (Voltmeter) và đường sức từ (Field lines).", en: "Choose one coil. Turn on the voltmeter and the field lines." },
                { vi: "Dự đoán: đưa nam châm vào cuộn dây chậm rồi nhanh, đèn và kim vôn kế thay đổi thế nào?", en: "Predict: what happens to the bulb and the voltmeter when the magnet moves into the coil slowly, then quickly?" },
                { vi: "Quan sát: giữ nam châm đứng yên trong cuộn dây; kéo ra; đổi cực nam châm (Flip magnet); thử 2 cuộn dây (2 vòng và 4 vòng).", en: "Observe: hold the magnet still inside the coil, pull it out, flip the magnet, then try two coils (2 turns and 4 turns)." },
                { vi: "Kết luận: chỉ có dòng điện khi từ thông biến thiên; biến thiên càng nhanh, càng nhiều vòng thì suất điện động càng lớn.", en: "Conclude: there is a current only while the flux changes. A faster change and more turns give a bigger emf." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Nam châm, cuộn dây và điện kế – thí nghiệm quan sát (video thật)", en: "Magnet, coil and galvanometer – an observational experiment (real video)" },
              yt: "AAD_aHLrbFQ",
              nguon: "YouTube – kênh ISLE Physics (dự án giáo dục vật lí ISLE), miễn phí",
              kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Magnet, coil and galvanometer, Observational Experiment”, kênh ISLE Physics",
              ds: [
                { vi: "Đối chiếu dụng cụ với Hình 16.6 (slide 10): nam châm, cuộn dây, điện kế.", en: "Compare the apparatus with Figure 16.6 (slide 10): a magnet, a coil and a galvanometer." },
                { vi: "Dừng video sau mỗi lần nam châm chuyển động; học sinh ghi: nam châm vào / ra / đứng yên – kim lệch phía nào?", en: "Pause after each movement. Students record: magnet in, out or still – which way does the needle move?" },
                { vi: "So sánh với kết luận ở slide 11.", en: "Compare with the conclusion on slide 11." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Now let's check what we found with a simulation and a real video.", "Bây giờ ta kiểm chứng điều đã tìm ra bằng một mô phỏng và một video thật."],
        ["First, predict: what happens if the magnet moves faster?", "Trước hết, hãy dự đoán: nam châm chuyển động nhanh hơn thì sao?"],
        ["Look at the voltmeter. When the magnet stops, the reading goes back to zero.", "Nhìn vôn kế. Khi nam châm dừng, số chỉ trở về 0."],
        ["In the real video, watch the needle each time the magnet moves in or out.", "Trong video thật, quan sát kim mỗi lần nam châm đi vào hoặc đi ra."]
      ],
      hoiGV: [
        ["What happens to the bulb when you move the magnet faster?", "Đèn thế nào khi em di chuyển nam châm nhanh hơn?", "It glows brighter: the flux changes faster, so the emf is bigger (sáng hơn vì từ thông biến thiên nhanh hơn)."],
        ["Why is there no current when the magnet rests inside the coil?", "Vì sao nam châm nằm yên trong cuộn dây thì không có dòng điện?", "The flux does not change (từ thông không biến thiên)."],
        ["Which coil gives a bigger reading, 2 turns or 4 turns?", "Cuộn nào cho số chỉ lớn hơn, 2 vòng hay 4 vòng?", "The 4-turn coil: e_c = −N·ΔΦ/Δt (cuộn 4 vòng)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Watch carefully. I will pause the video.", "Quan sát kĩ. Thầy/cô sẽ dừng video."]
      ],
      tu: [["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["prediction", "/prɪˈdɪkʃn/", "dự đoán"], ["flip", "/flɪp/", "lật, đổi chiều"], ["bulb", "/bʌlb/", "bóng đèn"]],
      meo: "Slide thêm (góc thí nghiệm) sau hoạt động tìm mô phỏng ở slide 12 – yêu cầu cần đạt “tiến hành thí nghiệm đơn giản minh hoạ hiện tượng cảm ứng điện từ” (Phụ lục I) và năng lực số 1.1.NC1b. Cần mạng: “↗ Mở tab mới” (PhET) và “▶ Mở ngay trên slide” (video). Thí nghiệm thật với điện kế (slide 10) vẫn là chính; mô phỏng và video dùng khi thiếu dụng cụ hoặc để chiếu cho cả lớp. Không có mạng: bỏ qua slide này. Thầy xem trước video để chọn đoạn chiếu (khoảng 2–3 phút).",
      them: true
    },

    /* ===== 14. III. Thí nghiệm Lenz ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · III. Định luật Lenz", en: "Period 2 · III. Lenz's law" },
      tieu: { vi: "1. Thí nghiệm: chiều dòng điện cảm ứng", en: "1. Experiment: direction of the induced current" },
      khoi: [
        { hinh: "vl12-bai16/hai-cuon-day.svg", w: 820, h: 420,
          alt: "Hai cuộn dây đặt đồng trục: cuộn 1 có lõi sắt nối với nguồn, khoá K và biến trở; cuộn 2 nối với điện kế G",
          chu: { vi: "Cuộn (1) nối nguồn qua khoá K và biến trở; cuộn (2) nối điện kế G (tương tự Hình 16.7).", en: "Coil (1): supply, switch K, rheostat. Coil (2): galvanometer G (like Figure 16.7)." } },
        { bang: {
          dau: [{ vi: "Thao tác", en: "Action" }, { vi: "Từ thông qua cuộn (2)", en: "Flux through coil (2)" }, { vi: "Từ trường cảm ứng B⃗c so với B⃗ của cuộn (1)", en: "Induced field B⃗c compared with B⃗ of coil (1)" }],
          hang: [
            [{ vi: "Đóng K", en: "Close K" }, { vi: "Tăng", en: "Increases" }, { vi: "**Ngược chiều** B⃗", en: "**Opposite** to B⃗" }],
            [{ vi: "Ngắt K", en: "Open K" }, { vi: "Giảm", en: "Decreases" }, { vi: "**Cùng chiều** B⃗", en: "**Same direction** as B⃗" }],
            [{ vi: "Dịch con chạy biến trở (I trong cuộn 1 tăng / giảm)", en: "Move the rheostat slider (the current in coil 1 rises / falls)" }, { vi: "Tăng / giảm", en: "Increases / decreases" }, { vi: "Ngược chiều / cùng chiều B⃗", en: "Opposite to / same as B⃗" }],
            [{ vi: "K đóng, dòng điện không đổi", en: "K closed, steady current" }, { vi: "Không đổi", en: "No change" }, { vi: "Không có dòng điện cảm ứng", en: "No induced current" }]
          ]
        } },
        { p: { vi: "Từ chiều lệch của kim điện kế → chiều dòng điện cảm ứng → dùng quy tắc nắm tay phải tìm chiều B⃗c.", en: "From the needle's direction → direction of the induced current → right-hand grip rule gives the direction of B⃗c." } }
      ],
      giang: [
        ["When we close the switch, the flux in coil two increases. The induced field is opposite.", "Khi đóng khoá, từ thông qua cuộn hai tăng. Từ trường cảm ứng ngược chiều."],
        ["When we open the switch, the flux decreases. The induced field is in the same direction.", "Khi ngắt khoá, từ thông giảm. Từ trường cảm ứng cùng chiều."]
      ],
      hoiGV: [["The induced field always tries to do what?", "Từ trường cảm ứng luôn “cố gắng” làm gì?", "Keep the flux the same; it opposes the change (giữ từ thông không đổi, chống lại sự biến thiên)."]],
      lenh: [["Look at the needle when I close and open the switch.", "Quan sát kim khi thầy/cô đóng và ngắt khoá."]],
      tu: [["axis", "/ˈæksɪs/", "trục"], ["steady", "/ˈstedi/", "ổn định, không đổi"], ["oppose", "/əˈpəʊz/", "chống lại"]],
      meo: "Theo Hoạt động 2 – Thí nghiệm 2 SGK tr68 (Hình 16.7: nam châm điện, cuộn dây, điện kế, khoá K, nguồn, biến trở), Hoạt động SGK tr69 (dùng định luật Lenz kiểm tra chiều dòng điện cảm ứng khi đóng/ngắt K) và PowerPoint KGV; kết luận “Φ giảm → B⃗c cùng hướng B⃗; Φ tăng → B⃗c ngược hướng B⃗”. Nhắc lại quy tắc nắm tay phải (Bài 14) để từ chiều dòng điện suy ra chiều B⃗c."
    },

    /* ===== 15. III. Định luật Lenz ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · III. Định luật Lenz", en: "Period 2 · III. Lenz's law" },
      tieu: { vi: "2. Định luật Lenz", en: "2. Lenz's law" },
      khoi: [
        { hinh: "vl12-bai16/dinh-luat-lenz.svg", w: 960, h: 460,
          alt: "Hai hình: (a) cực Bắc nam châm lại gần vòng dây, từ thông tăng, từ trường cảm ứng ngược chiều, nhìn từ nam châm dòng điện ngược chiều kim đồng hồ, mặt đối diện là cực Bắc đẩy nam châm; (b) nam châm ra xa, từ thông giảm, từ trường cảm ứng cùng chiều, dòng điện cùng chiều kim đồng hồ, mặt đối diện là cực Nam hút nam châm",
          chu: { vi: "Áp dụng định luật Lenz khi đưa cực Bắc lại gần (a) và ra xa (b) vòng dây.", en: "Lenz's law with the N pole moving towards (a) and away from (b) a loop." } },
        { ghiNho: [
          { vi: "**Định luật Lenz:** Dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra có tác dụng **chống lại sự biến thiên** của từ thông qua mạch kín đó.", en: "**Lenz's law:** The induced current flows in a direction such that its magnetic field **opposes the change** in flux through the circuit." }
        ] }
      ],
      giang: [
        ["Lenz's law: the induced current opposes the change.", "Định luật Lenz: dòng điện cảm ứng chống lại sự biến thiên."],
        ["The magnet comes closer, so the loop pushes it back. The magnet moves away, so the loop pulls it back.", "Nam châm lại gần thì vòng dây đẩy nó ra. Nam châm ra xa thì vòng dây hút nó lại."],
        ["Four steps: find B, decide if the flux increases or decreases, find Bc, then use the right-hand grip rule.", "Bốn bước: xác định B⃗, xét từ thông tăng hay giảm, suy ra B⃗c, rồi dùng quy tắc nắm tay phải."]
      ],
      hoiGV: [
        ["Does Lenz's law oppose the flux, or the change in flux?", "Định luật Lenz chống lại từ thông hay sự biến thiên của từ thông?", "The change in flux (sự biến thiên của từ thông)."],
        ["Why do we need to push the magnet with a force? Where does the energy go?", "Vì sao phải dùng lực đẩy nam châm? Năng lượng đi đâu?", "The loop repels it; our work becomes electrical energy (công của ta chuyển thành điện năng – phù hợp định luật bảo toàn năng lượng)."]
      ],
      lenh: [["Say the four steps with me.", "Nói bốn bước cùng thầy/cô."]],
      tu: [["repel", "/rɪˈpel/", "đẩy"], ["attract", "/əˈtrækt/", "hút"], ["anticlockwise", "/ˌæntiˈklɒkwaɪz/", "ngược chiều kim đồng hồ"], ["clockwise", "/ˈklɒkwaɪz/", "cùng chiều kim đồng hồ"]],
      meo: "Theo PowerPoint KGV (kết luận và phát biểu định luật Lenz) và trang bài học (mục III: mặt đối diện thành cực Bắc → đẩy; thành cực Nam → hút). Hình tự vẽ; chiều dòng điện ghi “nhìn từ phía nam châm” (B⃗c hướng về phía người nhìn → ngược chiều kim đồng hồ). Có thể nêu ý bảo toàn năng lượng để học sinh khá giỏi hiểu vì sao phải “chống lại”."
    },

    /* ===== 16. III. Vận dụng Lenz + báo cáo nhóm ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 2 · III. Định luật Lenz", en: "Period 2 · III. Lenz's law" },
      tieu: { vi: "3. Luyện tập và báo cáo nhóm trực tuyến", en: "3. Practice and online group report" },
      khoi: [
        { hoi: {
          cau: { vi: "Đưa cực Nam của nam châm lại gần một vòng dây kín. Mặt vòng dây đối diện nam châm trở thành", en: "The S pole of a magnet moves towards a closed loop. The face of the loop near the magnet becomes" },
          chon: [{ vi: "cực Bắc, hút nam châm.", en: "a N pole and attracts the magnet." }, { vi: "cực Nam, đẩy nam châm.", en: "a S pole and repels the magnet." }, { vi: "cực Bắc, đẩy nam châm.", en: "a N pole and repels the magnet." }, { vi: "không thành cực nào.", en: "no pole at all." }],
          dung: 1,
          giai: { vi: "Từ thông tăng → vòng dây chống lại bằng cách đẩy nam châm → mặt đối diện cùng tên với cực đang tới: cực Nam.", en: "The flux increases → the loop opposes it by repelling the magnet → its near face has the same pole: S." }
        } },
        { p: { vi: "**Báo cáo nhóm (2.4.NC1a):** mỗi nhóm tạo một tệp Google Docs (hoặc một cột trên Padlet) chung; mỗi thành viên viết một trường hợp (N lại gần, N ra xa, S lại gần, S ra xa): vẽ B⃗, B⃗c, chiều dòng điện; cả nhóm góp ý bằng bình luận, thống nhất bản cuối.", en: "**Group report (2.4.NC1a):** each group makes one shared Google Docs file (or a Padlet column); each member writes one case (N in, N out, S in, S out): draw B⃗, B⃗c and the current; the group comments and agrees on a final version." } }
      ],
      giang: [
        ["Use Lenz's law. The loop always fights the change.", "Dùng định luật Lenz. Vòng dây luôn chống lại sự thay đổi."],
        ["Work together online. Write one case each, then comment on each other's work.", "Làm việc cùng nhau trực tuyến. Mỗi em viết một trường hợp, rồi góp ý cho bạn."]
      ],
      hoiGV: [["Why is a shared document useful for group work?", "Vì sao tài liệu chung có ích cho làm việc nhóm?", "Everyone writes at the same time and sees the changes; the teacher can see who did what (mọi người cùng viết, xem được thay đổi, giáo viên biết ai làm gì)."]],
      lenh: [["Share the file with your group and with me.", "Chia sẻ tệp với nhóm và với thầy/cô."], ["Comments must be polite and helpful.", "Bình luận phải lịch sự và có ích."]],
      tu: [["shared document", "/ʃeəd ˈdɒkjumənt/", "tài liệu chung"], ["comment", "/ˈkɒment/", "bình luận, góp ý"]],
      meo: "Câu hỏi tự soạn theo định luật Lenz. Hoạt động cho năng lực số 2.4.NC1a (Phụ lục I/III). Lớp không có máy: làm trên giấy A3, chụp ảnh tải lên Padlet ở nhà. Hoàn thiện báo cáo ở nhà (slide 29)."
    },

    /* ===== 17. Luyện tập nhanh Lenz ===== */
    {
      them: true, phut: 3,
      hd: { vi: "Tiết 2 · III. Định luật Lenz", en: "Period 2 · III. Lenz's law" },
      tieu: { vi: "Thử thách: vòng nhôm nhảy", en: "Challenge: the jumping ring" },
      khoi: [
        { p: { vi: "Một vòng nhôm nhẹ được lồng vào lõi sắt của một cuộn dây (đặt thẳng đứng). Đóng khoá K cho dòng điện chạy qua cuộn dây: vòng nhôm **bị bắn lên**. Giải thích bằng định luật Lenz.", en: "A light aluminium ring sits on the iron core of an upright coil. When switch K is closed and a current flows in the coil, the ring **jumps up**. Explain with Lenz's law." } },
        { p: { vi: "**Gợi ý:** Đóng K → từ thông qua vòng tăng → dòng cảm ứng trong vòng sinh B⃗c ngược chiều → mặt dưới vòng cùng tên với cực trên của cuộn dây → bị đẩy lên.", en: "**Hint:** Close K → flux through the ring increases → the induced current makes B⃗c opposite → the bottom face of the ring has the same pole as the top of the coil → it is pushed up." } }
      ],
      giang: [["Close the switch: the ring jumps. Why?", "Đóng khoá: vòng nhảy lên. Vì sao?"]],
      hoiGV: [["What happens if the ring has a cut in it?", "Nếu vòng nhôm bị cắt hở thì sao?", "No induced current, so it does not jump (không có dòng cảm ứng nên không nhảy)."]],
      lenh: [["Discuss in groups for one minute.", "Thảo luận nhóm một phút."]],
      tu: [["aluminium ring", "/ˌæljəˈmɪniəm rɪŋ/", "vòng nhôm"], ["iron core", "/ˈaɪən kɔː(r)/", "lõi sắt"]],
      meo: "Phần thêm – tình huống quen thuộc (thí nghiệm vòng Thomson). Bộ PPTVL “Bài 20 Bài tập từ trường” cũng có tình huống vòng bị đẩy ra; chỉ dùng ý, không dùng số liệu."
    },

    /* ===== 18. IV. Thí nghiệm thanh trượt ===== */
    {
      phut: 8,
      hd: { vi: "Tiết 2 · IV. Định luật Faraday", en: "Period 2 · IV. Faraday's law" },
      tieu: { vi: "1. Hoạt động: thanh MN trượt trên hai thanh ray", en: "1. Activity: rod MN sliding on two rails" },
      khoi: [
        { hinh: "vl12-bai16/thanh-truot.svg", w: 820, h: 400,
          alt: "Hai thanh ray nằm ngang MQ và NP nối với điện kế G ở đầu trái, đặt trong từ trường hướng vào trang; thanh MN trượt sang trái làm diện tích mạch giảm; dòng điện cảm ứng chạy từ M đến N",
          chu: { vi: "Thanh MN trượt trên hai thanh ray trong từ trường đều (tương tự Hình 16.9).", en: "Rod MN sliding on two rails in a uniform field (like Figure 16.9)." } },
        { ds: [
          { vi: "Thanh MN trượt về phía điện kế → diện tích mạch kín **giảm**: ΔS = −MN · vΔt → từ thông giảm.", en: "Rod MN slides towards G → the circuit area **decreases**: ΔS = −MN × vΔt → the flux decreases." },
          { vi: "Theo Lenz: B⃗c cùng chiều B⃗ (hướng vào trang) → dòng cảm ứng chạy trong thanh **từ M đến N**.", en: "By Lenz's law: B⃗c is in the same direction as B⃗ (into the page) → the induced current in the rod flows **from M to N**." },
          { vi: "Thanh trượt **càng nhanh** → kim điện kế lệch **càng nhiều** → suất điện động cảm ứng phụ thuộc **tốc độ biến thiên** của từ thông.", en: "The **faster** the rod slides → the **more** the needle deflects → the induced emf depends on the **rate of change** of flux." }
        ] }
      ],
      giang: [
        ["The rod moves, so the area of the circuit gets smaller and the flux decreases.", "Thanh chuyển động nên diện tích mạch nhỏ đi và từ thông giảm."],
        ["Move it faster: the needle moves more. The emf depends on how fast the flux changes.", "Di chuyển nhanh hơn: kim lệch nhiều hơn. Suất điện động phụ thuộc vào từ thông biến thiên nhanh hay chậm."]
      ],
      hoiGV: [
        ["If the rod slides away from G, what is the direction of the current?", "Nếu thanh trượt ra xa điện kế thì dòng điện có chiều thế nào?", "Area and flux increase, B⃗c is out of the page, current from N to M (diện tích tăng, B⃗c hướng ra, dòng từ N đến M)."]
      ],
      lenh: [["Use your right hand to check the current direction.", "Dùng tay phải kiểm tra chiều dòng điện."]],
      tu: [["rail", "/reɪl/", "thanh ray"], ["slide", "/slaɪd/", "trượt"], ["rate of change", "/reɪt əv tʃeɪndʒ/", "tốc độ biến thiên"]],
      meo: "Theo PowerPoint KGV, Hoạt động (SGK – tr70), Hình 16.9: thanh MN trượt trên MQ, NP; diện tích giảm; dòng cảm ứng M → N; ΔS = −vΔt·MN; trượt nhanh → kim lệch nhiều. Hình SGK không đọc được – hình tự vẽ theo đúng kết quả này (B⃗ hướng vào trang, thanh trượt về phía điện kế). Kết thúc tiết 2."
    },

    /* ===== 19. IV. Định luật Faraday ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 3 · IV. Định luật Faraday", en: "Period 3 · IV. Faraday's law" },
      tieu: { vi: "2. Suất điện động cảm ứng. Định luật Faraday", en: "2. Induced emf. Faraday's law" },
      khoi: [
        { ghiNho: [
          { vi: "Suất điện động sinh ra dòng điện cảm ứng gọi là **suất điện động cảm ứng** e_c.", en: "The emf that drives the induced current is the **induced emf** e_c." },
          { vi: "**Định luật Faraday:** Độ lớn của suất điện động cảm ứng trong mạch kín tỉ lệ với **tốc độ biến thiên** của từ thông qua mạch: **e_c = −ΔΦ/Δt**. Cuộn dây N vòng: **e_c = −N·ΔΦ/Δt**.", en: "**Faraday's law:** The size of the induced emf in a closed circuit is proportional to the **rate of change** of flux through it: **e_c = −ΔΦ/Δt**. A coil of N turns: **e_c = −N·ΔΦ/Δt**." },
          { vi: "Dấu “−” thể hiện định luật Lenz. Khi tính độ lớn: |e_c| = N·|ΔΦ|/Δt; dòng điện cảm ứng I = |e_c|/R.", en: "The minus sign shows Lenz's law. For the size: |e_c| = N·|ΔΦ|/Δt; induced current I = |e_c|/R." }
        ] },
        { p: { vi: "**Thanh trượt:** |ΔΦ| = B·|ΔS| = B·MN·vΔt → |e_c| = **B·v·ℓ** (ℓ = MN, thanh vuông góc B⃗ và v⃗).", en: "**Sliding rod:** |ΔΦ| = B·|ΔS| = B·MN·vΔt → |e_c| = **B·v·ℓ** (ℓ = MN, rod perpendicular to B⃗ and v⃗)." } }
      ],
      giang: [
        ["Faraday's law: the emf equals minus the change in flux divided by the time.", "Định luật Faraday: suất điện động bằng trừ độ biến thiên từ thông chia cho thời gian."],
        ["The faster the flux changes, the bigger the emf.", "Từ thông biến thiên càng nhanh, suất điện động càng lớn."],
        ["The minus sign reminds us of Lenz's law.", "Dấu trừ nhắc ta về định luật Lenz."]
      ],
      hoiGV: [
        ["Show that one weber per second is one volt.", "Chứng minh 1 Wb/s = 1 V.", "1 Wb/s = 1 kg·m²·s⁻³·A⁻¹ = 1 V (từ 1 V = 1 W/A)."],
        ["How can we make a bigger emf?", "Làm sao tạo ra suất điện động lớn hơn?", "More turns, a stronger magnet, faster motion (nhiều vòng hơn, nam châm mạnh hơn, chuyển động nhanh hơn)."]
      ],
      lenh: [["Copy Faraday's law into your notebook.", "Chép định luật Faraday vào vở."]],
      tu: [["induced emf", "/ɪnˈdjuːst ˌiː em ˈef/", "suất điện động cảm ứng"], ["Faraday's law", "/ˈfærədeɪz lɔː/", "định luật Faraday"], ["proportional", "/prəˈpɔːʃənl/", "tỉ lệ"]],
      meo: "Theo PowerPoint KGV (mục IV: e_c = −ΔΦ/Δt) và trang bài học (cuộn N vòng: e_c = −N·ΔΦ/Δt). Công thức thanh trượt e = Bvℓ suy ra từ ΔS = −vΔt·MN của KGV; nếu SGK chưa yêu cầu thì chỉ giới thiệu."
    },

    /* ===== 20. Ví dụ Faraday ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 3 · IV. Định luật Faraday", en: "Period 3 · IV. Faraday's law" },
      tieu: { vi: "3. Ví dụ có lời giải", en: "3. Worked examples" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Ví dụ 3.** Cuộn dây 100 vòng, mỗi vòng diện tích 20 cm², đặt vuông góc với đường sức từ (α = 0). Trong 0,1 s, cảm ứng từ tăng đều từ 0 đến 0,5 T. Tính độ lớn suất điện động cảm ứng.", en: "**Example 3.** A coil of 100 turns, each of area 20 cm², is perpendicular to the field lines (α = 0). In 0.1 s, B rises steadily from 0 to 0.5 T. Find the size of the induced emf." } },
            { p: { vi: "**Giải:** ΔΦ (một vòng) = ΔB·S = 0,5 · 2·10⁻³ = 10⁻³ Wb. |e_c| = N·ΔΦ/Δt = 100 · 10⁻³/0,1 = **1 V**.", en: "**Solution:** ΔΦ (one turn) = ΔB·S = 0.5 × 2 × 10⁻³ = 10⁻³ Wb. |e_c| = N·ΔΦ/Δt = 100 × 10⁻³/0.1 = **1 V**." } }
          ],
          [
            { p: { vi: "**Ví dụ 4.** Từ thông qua một khung dây giảm đều từ 0,06 Wb về 0 trong 0,02 s. Tính độ lớn suất điện động cảm ứng.", en: "**Example 4.** The flux through a loop falls steadily from 0.06 Wb to 0 in 0.02 s. Find the size of the induced emf." } },
            { p: { vi: "**Giải:** |e_c| = |ΔΦ|/Δt = 0,06/0,02 = **3 V**.", en: "**Solution:** |e_c| = |ΔΦ|/Δt = 0.06/0.02 = **3 V**." } }
          ]
        ] }
      ],
      giang: [
        ["Change square centimetres to square metres: twenty square centimetres is two times ten to the minus three square metres.", "Đổi cm² ra m²: 20 cm² = 2·10⁻³ m²."],
        ["Then divide the change in flux by the time and multiply by the number of turns.", "Sau đó lấy độ biến thiên từ thông chia thời gian, nhân số vòng."]
      ],
      hoiGV: [["In Example 3, what is the emf if B rises in 0.2 s instead?", "Ở ví dụ 3, nếu B tăng trong 0,2 s thì suất điện động bằng bao nhiêu?", "0.5 V (giảm một nửa)."]],
      lenh: [["Solve Example 4 on your own first.", "Tự giải ví dụ 4 trước."]],
      tu: [["square metre", "/skweə ˈmiːtə(r)/", "mét vuông"], ["steadily", "/ˈstedəli/", "đều đặn"]],
      meo: "Theo trang bài học (ví dụ 2 và câu tự kiểm tra 5). Lỗi thường gặp: quên đổi cm² ra m² (1 cm² = 10⁻⁴ m²)."
    },

    /* ===== 21. Năng lực số: kiểm chứng Faraday ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 3 · Năng lực số", en: "Period 3 · Digital skills" },
      tieu: { vi: "Hoạt động số: kiểm chứng định luật Faraday bằng bảng tính", en: "Digital task: check Faraday's law with a spreadsheet" },
      khoi: [
        { cot: [
          [{ bang: {
            dau: [{ vi: "t (s)", en: "t (s)" }, { vi: "Φ (mWb)", en: "Φ (mWb)" }, { vi: "|e_c| = N·ΔΦ/Δt (V)", en: "|e_c| = N·ΔΦ/Δt (V)" }],
            hang: [
              [{ vi: "0", en: "0" }, { vi: "0", en: "0" }, { vi: "–", en: "–" }],
              [{ vi: "0,02", en: "0.02" }, { vi: "1,2", en: "1.2" }, { vi: "6", en: "6" }],
              [{ vi: "0,04", en: "0.04" }, { vi: "2,4", en: "2.4" }, { vi: "6", en: "6" }],
              [{ vi: "0,06", en: "0.06" }, { vi: "3,6", en: "3.6" }, { vi: "6", en: "6" }],
              [{ vi: "0,08", en: "0.08" }, { vi: "4,0", en: "4.0" }, { vi: "2", en: "2" }]
            ]
          } },
          { p: { vi: "Dữ liệu giả định, từ thông qua một vòng, cuộn dây N = 100 vòng.", en: "Sample (made-up) data, flux through one turn, coil of N = 100 turns." } }],
          [{ ds: [
            { vi: "**1.3.NC1a:** nhập t, Φ vào bảng tính; cột e: `=100*(B3-B2)/1000/(A3-A2)`; lưu tệp tên rõ ràng trong thư mục nhóm.", en: "**1.3.NC1a:** enter t and Φ in a spreadsheet; e column: `=100*(B3-B2)/1000/(A3-A2)`; save the file with a clear name in the group folder." },
            { vi: "Vẽ đồ thị Φ theo t: đoạn dốc đều → e không đổi; đoạn dốc ít hơn → e nhỏ hơn.", en: "Plot Φ against t: a steady slope → constant e; a gentler slope → smaller e." },
            { vi: "Kết luận: e tỉ lệ với **độ dốc** của đồ thị Φ(t), tức tốc độ biến thiên từ thông.", en: "Conclusion: e is proportional to the **slope** of the Φ(t) graph, i.e. the rate of change of flux." }
          ], so: true }]
        ] }
      ],
      giang: [
        ["Put the data in a spreadsheet and calculate the emf for each time step.", "Nhập số liệu vào bảng tính và tính suất điện động cho từng khoảng thời gian."],
        ["A steeper graph means a bigger emf.", "Đồ thị càng dốc thì suất điện động càng lớn."]
      ],
      hoiGV: [["Why is the emf smaller in the last time step?", "Vì sao ở khoảng thời gian cuối suất điện động nhỏ hơn?", "The flux changes more slowly: only 0.4 mWb in 0.02 s (từ thông biến thiên chậm hơn)."]],
      lenh: [["Check one value by hand with your calculator.", "Kiểm tra một giá trị bằng máy tính cầm tay."]],
      tu: [["slope", "/sləʊp/", "độ dốc"], ["time step", "/taɪm step/", "khoảng thời gian"], ["data", "/ˈdeɪtə/", "dữ liệu"]],
      meo: "Hoạt động cho năng lực số 1.3.NC1a (Phụ lục I/III). Số liệu là giả định (ghi rõ trên slide) – nếu có cảm biến từ trường/bộ thu dữ liệu thì thay bằng số liệu đo thật. Kiểm tra: (1,2·10⁻³ Wb)/0,02 s · 100 = 6 V; (0,4·10⁻³)/0,02 · 100 = 2 V. Công thức bảng tính chia 1000 để đổi mWb ra Wb (cột A: t, cột B: Φ)."
    },

    /* ===== 22. AI và năng lượng sạch ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 3 · AI", en: "Period 3 · AI" },
      tieu: { vi: "AI hỗ trợ năng lượng sạch và máy phát điện thông minh", en: "AI for clean energy and smart generators" },
      khoi: [
        { hinh: "vl12-bai16/ai-nang-luong-sach.svg", w: 940, h: 380,
          alt: "Sơ đồ: nguồn tái tạo (máy phát gió, thuỷ điện hoạt động nhờ cảm ứng điện từ, có cảm biến) → AI dự báo gió, nắng, nhu cầu và điều chỉnh góc cánh, tốc độ → lưới điện thông minh lưu trữ hoặc truyền tải; dữ liệu từ lưới quay lại AI",
          chu: { vi: "Mô hình lí thuyết: AI tối ưu sản xuất điện từ năng lượng tái tạo (NLa).", en: "A theoretical model: AI improves renewable electricity production (NLa)." } },
        { ds: [
          { vi: "**NLa – Đề xuất:** nhóm em thiết kế một trang trại gió “thông minh”: AI dùng dữ liệu nào? quyết định gì? giúp cộng đồng thế nào?", en: "**NLa – Propose:** design a “smart” wind farm: what data does the AI use? what does it decide? how does it help the community?" },
          { vi: "**NLc – Cải tiến câu lệnh:** thay “giải bài này” bằng “Hãy giải thích từng bước: xác định B, S, α, tính ΔΦ, rồi dùng định luật Faraday; chỉ ra lỗi thường gặp”. So sánh hai câu trả lời và kiểm tra lại bằng công thức.", en: "**NLc – Better prompts:** replace “solve this” with “Explain step by step: find B, S, α, calculate ΔΦ, then use Faraday's law; point out common mistakes”. Compare the two answers and check them with the formula." },
          { vi: "**NLc – Đánh giá:** sạc không dây (dùng cảm ứng điện từ) có AI điều chỉnh công suất theo pin: lợi ích (an toàn, bền pin) và hạn chế (hao phí nhiệt, hiệu suất thấp hơn sạc dây).", en: "**NLc – Evaluate:** a wireless charger (using induction) with AI that adjusts power to the battery: benefits (safety, longer battery life) and limits (heat loss, lower efficiency than a cable)." }
        ] }
      ],
      giang: [
        ["Wind and hydro generators use electromagnetic induction.", "Máy phát điện gió và thuỷ điện dùng hiện tượng cảm ứng điện từ."],
        ["AI can forecast the wind and the demand, and adjust the generators to waste less energy.", "AI có thể dự báo gió và nhu cầu, rồi điều chỉnh máy phát để giảm lãng phí năng lượng."],
        ["A good prompt asks the AI to explain step by step. Always check the answer yourself.", "Câu lệnh tốt yêu cầu AI giải thích từng bước. Luôn tự kiểm tra lại câu trả lời."]
      ],
      hoiGV: [
        ["What data would a smart wind farm need?", "Trang trại gió thông minh cần dữ liệu gì?", "Wind speed and direction, weather forecast, power demand, generator speed (tốc độ, hướng gió, dự báo thời tiết, nhu cầu điện, tốc độ máy phát)."],
        ["Why must we check a chatbot's answer?", "Vì sao phải kiểm tra câu trả lời của chatbot?", "It can make mistakes in physics or calculation (nó có thể sai về kiến thức hoặc tính toán)."]
      ],
      lenh: [["Each group writes one idea on the board.", "Mỗi nhóm viết một ý tưởng lên bảng."]],
      tu: [["wind farm", "/ˈwɪnd fɑːm/", "trang trại điện gió"], ["forecast", "/ˈfɔːkɑːst/", "dự báo"], ["wireless charging", "/ˈwaɪələs ˈtʃɑːdʒɪŋ/", "sạc không dây"], ["efficiency", "/ɪˈfɪʃnsi/", "hiệu suất"]],
      meo: "Đáp ứng mục tiêu tích hợp AI và khung 3439 NLa, NLc (Phụ lục I/III). Đây là mô hình lí thuyết, không cần lập trình. Nếu cho học sinh dùng chatbot: dùng tài khoản của giáo viên chiếu lên màn hình, không nhập thông tin cá nhân; so sánh câu trả lời với lời giải ở slide 20."
    },

    /* ===== 23. Ứng dụng ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 3 · Ứng dụng", en: "Period 3 · Applications" },
      tieu: { vi: "Ứng dụng của hiện tượng cảm ứng điện từ", en: "Uses of electromagnetic induction" },
      khoi: [
        { bang: {
          dau: [{ vi: "Thiết bị", en: "Device" }, { vi: "Từ thông biến thiên do…", en: "The flux changes because…" }],
          hang: [
            [{ vi: "Máy phát điện (Bài 17)", en: "Generator (Lesson 17)" }, { vi: "Khung dây quay trong từ trường (α thay đổi)", en: "A coil turns in a magnetic field (α changes)" }],
            [{ vi: "Sạc không dây", en: "Wireless charger" }, { vi: "Dòng điện xoay chiều trong cuộn phát → B biến thiên qua cuộn thu trong điện thoại", en: "AC in the sending coil → changing B through the receiving coil in the phone" }],
            [{ vi: "Bếp từ", en: "Induction cooker" }, { vi: "B biến thiên → dòng điện cảm ứng (dòng Foucault) trong đáy nồi làm nóng nồi", en: "Changing B → induced (eddy) currents in the pan base heat the pan" }],
            [{ vi: "Micro điện động", en: "Dynamic microphone" }, { vi: "Màng rung kéo cuộn dây dao động trong từ trường của nam châm", en: "The vibrating diaphragm moves a coil in a magnet's field" }],
            [{ vi: "Cổng an ninh, thẻ từ", en: "Security gates, key cards" }, { vi: "Vật kim loại hoặc thẻ đi qua vùng từ trường biến thiên", en: "Metal objects or cards pass through a changing field" }]
          ]
        } }
      ],
      giang: [
        ["Electromagnetic induction is everywhere: in generators, chargers and cookers.", "Cảm ứng điện từ có ở khắp nơi: máy phát điện, bộ sạc, bếp từ."],
        ["In each device, find what makes the flux change.", "Với mỗi thiết bị, hãy tìm điều gì làm từ thông biến thiên."]
      ],
      hoiGV: [["Why can't an induction cooker heat a glass pot?", "Vì sao bếp từ không đun nóng được nồi thuỷ tinh?", "Glass does not conduct, so no induced currents (thuỷ tinh không dẫn điện nên không có dòng cảm ứng)."]],
      lenh: [["Name one more device that uses induction.", "Kể thêm một thiết bị dùng cảm ứng điện từ."]],
      tu: [["generator", "/ˈdʒenəreɪtə(r)/", "máy phát điện"], ["induction cooker", "/ɪnˈdʌkʃn ˈkʊkə(r)/", "bếp từ"], ["eddy current", "/ˈedi ˈkʌrənt/", "dòng điện Foucault"]],
      meo: "Đáp ứng yêu cầu “giải thích được một số ứng dụng đơn giản” (Phụ lục I). Dòng Foucault chỉ nêu tên, không đi sâu. Máy phát điện xoay chiều học kĩ ở Bài 17."
    },

    /* ===== 24. Luyện tập: hộp quà ===== */
    {
      phut: 6,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Dòng điện cảm ứng trong mạch kín có chiều", en: "The induced current in a closed circuit flows in a direction" },
              chon: ["sao cho từ trường nó sinh ra chống lại sự biến thiên từ thông / so that its field opposes the change in flux", "sao cho từ trường nó sinh ra luôn cùng chiều từ trường ngoài / so that its field is always along the outside field", "luôn cùng chiều kim đồng hồ / always clockwise", "phụ thuộc điện trở của mạch / that depends on the resistance"], dung: 0,
              dap: { vi: "Định luật Lenz.", en: "Lenz's law." } },
            { cau: { vi: "Từ thông qua diện tích S", en: "The magnetic flux through an area S" },
              chon: ["luôn dương / is always positive", "không phụ thuộc góc α / does not depend on α", "đo bằng tesla / is measured in teslas", "tỉ lệ với số đường sức từ qua S / is proportional to the number of field lines through S"], dung: 3,
              dap: { vi: "Từ thông diễn tả số đường sức từ xuyên qua S; đơn vị Wb; có thể âm.", en: "Flux shows the number of field lines through S; unit Wb; it can be negative." } },
            { cau: { vi: "Khung dây hình vuông cạnh 5 cm trong từ trường đều B = 4·10⁻⁴ T, từ thông qua khung là 10⁻⁶ Wb. Góc giữa B⃗ và pháp tuyến của khung là", en: "A square loop of side 5 cm is in a uniform field B = 4 × 10⁻⁴ T; the flux is 10⁻⁶ Wb. The angle between B⃗ and the normal is" },
              chon: ["0°", "30°", "60°", "90°"], dung: 0,
              dap: { vi: "S = 25·10⁻⁴ m²; cosα = Φ/(BS) = 10⁻⁶/(4·10⁻⁴ · 25·10⁻⁴) = 1 → α = 0°.", en: "S = 25 × 10⁻⁴ m²; cos α = Φ/(BS) = 10⁻⁶/(4 × 10⁻⁴ × 25 × 10⁻⁴) = 1 → α = 0°." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Đơn vị của từ thông là", en: "The unit of magnetic flux is" },
              chon: ["tesla (T)", "weber (Wb)", "henry (H)", "volt (V)"], dung: 1,
              dap: { vi: "Weber: 1 Wb = 1 T·m².", en: "Weber: 1 Wb = 1 T·m²." } },
            { cau: { vi: "Cuộn dây 200 vòng; từ thông qua mỗi vòng tăng đều 2·10⁻³ Wb trong 0,1 s. Độ lớn suất điện động cảm ứng là", en: "A coil has 200 turns; the flux through each turn rises steadily by 2 × 10⁻³ Wb in 0.1 s. The size of the induced emf is" },
              chon: ["0,4 V / 0.4 V", "2 V", "4 V", "40 V"], dung: 2,
              dap: { vi: "|e_c| = N·ΔΦ/Δt = 200 · 2·10⁻³/0,1 = 4 V.", en: "|e_c| = N·ΔΦ/Δt = 200 × 2 × 10⁻³/0.1 = 4 V." } },
            { cau: { vi: "Trường hợp nào **không** xuất hiện dòng điện cảm ứng trong vòng dây kín?", en: "In which case is there **no** induced current in a closed loop?" },
              chon: ["Đưa nam châm lại gần vòng dây / a magnet moves towards it", "Vòng dây quay trong từ trường / it turns in a field", "Vòng dây đứng yên cạnh nam châm đứng yên / it is still next to a still magnet", "Ngắt dòng điện của nam châm điện gần đó / a nearby electromagnet is switched off"], dung: 2,
              dap: { vi: "Từ thông không biến thiên → không có dòng điện cảm ứng.", en: "The flux does not change → no induced current." } }
          ]
        } }
      ],
      giang: [["Mystery boxes! Remember: Lenz for direction, Faraday for size.", "Hộp quà bí mật! Nhớ: Lenz cho chiều, Faraday cho độ lớn."]],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have thirty seconds for each box.", "Mỗi hộp có ba mươi giây."]],
      tu: [["size", "/saɪz/", "độ lớn"], ["direction", "/dəˈrekʃn/", "chiều"]],
      meo: "Theo PowerPoint KGV (luyện tập câu 2 – đáp án A, câu 3 – đáp án D, câu 5 – α = 0°; phương án nhiễu của câu 2, 3 viết lại vì bị mất chữ) và câu tự soạn. Đã tính lại các đáp án."
    },

    /* ===== 25. Vận dụng ===== */
    {
      phut: 5,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng", en: "Application" },
      khoi: [
        { p: { vi: "**Bài toán:** Khung dây dẫn hình chữ nhật 20 cm × 10 cm đặt trong từ trường đều, B⃗ vuông góc với mặt khung và hướng vào trong trang giấy. Cảm ứng từ giảm đều từ 0,92 T xuống 0,32 T trong 0,02 s. Tính độ lớn suất điện động cảm ứng và xác định chiều dòng điện cảm ứng.", en: "**Problem:** A rectangular loop, 20 cm × 10 cm, is in a uniform field; B⃗ is perpendicular to the loop and points into the page. B falls steadily from 0.92 T to 0.32 T in 0.02 s. Find the size of the induced emf and the direction of the induced current." } },
        { ds: [
          { vi: "S = 0,2 · 0,1 = 0,02 m²; |ΔΦ| = |ΔB|·S = 0,6 · 0,02 = 0,012 Wb.", en: "S = 0.2 × 0.1 = 0.02 m²; |ΔΦ| = |ΔB|·S = 0.6 × 0.02 = 0.012 Wb." },
          { vi: "|e_c| = |ΔΦ|/Δt = 0,012/0,02 = **0,6 V**.", en: "|e_c| = |ΔΦ|/Δt = 0.012/0.02 = **0.6 V**." },
          { vi: "Từ thông giảm → B⃗c cùng chiều B⃗ (hướng vào trang) → quy tắc nắm tay phải: dòng điện **cùng chiều kim đồng hồ**.", en: "The flux decreases → B⃗c is along B⃗ (into the page) → right-hand grip rule: the current is **clockwise**." }
        ], so: true }
      ],
      giang: [
        ["First find the area in square metres, then the change in flux.", "Trước hết tìm diện tích theo mét vuông, rồi độ biến thiên từ thông."],
        ["The flux decreases, so the induced field has the same direction as B.", "Từ thông giảm nên từ trường cảm ứng cùng chiều B⃗."]
      ],
      hoiGV: [["If B increased instead, what would the current direction be?", "Nếu B tăng thì dòng điện có chiều nào?", "Anticlockwise (ngược chiều kim đồng hồ)."]],
      lenh: [["Solve it in your notebook, then check with your partner.", "Giải vào vở rồi kiểm tra với bạn bên cạnh."]],
      tu: [["rectangular", "/rekˈtæŋɡjələ(r)/", "hình chữ nhật"], ["fall steadily", "/fɔːl ˈstedəli/", "giảm đều"]],
      meo: "Theo PowerPoint KGV (vận dụng; KGV chọn B⃗ hướng vào trang, đáp án 0,6 V và dòng cùng chiều kim đồng hồ). Đã tính lại."
    },

    /* ===== 26. Củng cố: đúng/sai ===== */
    {
      phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi: Đúng hay sai?", en: "Game: True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Từ thông qua một mặt phẳng song song với đường sức từ bằng 0.", en: "The flux through a surface parallel to the field lines is zero.", dung: true, giai: { vi: "Đúng: α = 90°.", en: "True: α = 90°." } },
            { vi: "Nam châm đứng yên cạnh cuộn dây kín vẫn tạo ra dòng điện cảm ứng.", en: "A still magnet next to a closed coil still makes an induced current.", dung: false,
              giai: { vi: "Sai. Từ thông không biến thiên nên không có dòng cảm ứng.", en: "False. The flux does not change, so there is no induced current." } },
            { vi: "Dòng điện cảm ứng có chiều sao cho từ trường của nó chống lại sự biến thiên của từ thông.", en: "The induced current flows so that its field opposes the change in flux.", dung: true, giai: { vi: "Đúng: định luật Lenz.", en: "True: Lenz's law." } },
            { vi: "Suất điện động cảm ứng tỉ lệ với độ lớn của từ thông.", en: "The induced emf is proportional to the size of the flux.", dung: false,
              giai: { vi: "Sai. Tỉ lệ với tốc độ biến thiên của từ thông ΔΦ/Δt.", en: "False. It is proportional to the rate of change of flux ΔΦ/Δt." } },
            { vi: "1 Wb = 1 T·m².", en: "1 Wb = 1 T·m².", dung: true, giai: { vi: "Đúng.", en: "True." } },
            { vi: "Khi đưa cực Bắc nam châm ra xa vòng dây, mặt vòng dây đối diện nam châm là cực Bắc.", en: "When the N pole moves away from a loop, the near face of the loop is a N pole.", dung: false,
              giai: { vi: "Sai. Mặt đối diện là cực Nam để hút nam châm lại.", en: "False. The near face is a S pole, which attracts the magnet back." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."], ["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Tự soạn theo nội dung bài."
    },

    /* ---- Thêm: ghép thẻ ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ghép thẻ thuật ngữ Anh – Việt", en: "Match the English and Vietnamese terms" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["magnetic flux", "từ thông"],
            ["weber", "vêbe (Wb)"],
            ["normal vector", "vectơ pháp tuyến"],
            ["electromagnetic induction", "hiện tượng cảm ứng điện từ"],
            ["induced current", "dòng điện cảm ứng"],
            ["induced emf", "suất điện động cảm ứng"],
            ["Lenz's law", "định luật Lenz"],
            ["galvanometer", "điện kế"],
            ["rate of change", "tốc độ biến thiên"],
            ["generator", "máy phát điện"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What is the English for “từ thông”?", "“Từ thông” tiếng Anh là gì?", "Magnetic flux."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Phần thêm. Thiếu thời gian thì giao về nhà."
    },

    /* ===== 28. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Từ thông **Φ = BS cosα** (α là góc giữa B⃗ và n⃗), đơn vị **Wb** (1 Wb = 1 T·m²); diễn tả số đường sức từ qua S.", en: "Flux **Φ = BS cos α** (α between B⃗ and n⃗), unit **Wb** (1 Wb = 1 T·m²); it shows the number of field lines through S." },
          { vi: "Từ thông qua mạch kín biến thiên → xuất hiện **dòng điện cảm ứng** (hiện tượng cảm ứng điện từ).", en: "Changing flux through a closed circuit → an **induced current** (electromagnetic induction)." },
          { vi: "**Lenz:** dòng cảm ứng chống lại sự biến thiên của từ thông. **Faraday:** e_c = −N·ΔΦ/Δt.", en: "**Lenz:** the induced current opposes the change in flux. **Faraday:** e_c = −N·ΔΦ/Δt." }
        ] }
      ],
      giang: [["Let's sum up the lesson together.", "Cùng tổng kết bài học."], ["Lenz gives the direction. Faraday gives the size.", "Lenz cho chiều. Faraday cho độ lớn."]],
      hoiGV: [["Write Faraday's law for a coil of N turns.", "Viết định luật Faraday cho cuộn dây N vòng.", "e_c = −N·ΔΦ/Δt."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Có thể cho học sinh tự nói lại từng ý bằng tiếng Anh trước khi bấm hiện."
    },

    /* ===== 29. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Ôn bài; làm bài tập trong sách bài tập và đề luyện tập Bài 16 trên trang.", en: "Review the lesson; do the workbook exercises and the Lesson 16 practice test on the website." },
          { vi: "**Sản phẩm số (2.4.NC1a, 1.3.NC1a):** hoàn thiện báo cáo nhóm về định luật Lenz trên tài liệu chung; nộp bảng tính kiểm chứng định luật Faraday.", en: "**Digital products (2.4.NC1a, 1.3.NC1a):** finish the group report on Lenz's law in the shared document; hand in the spreadsheet that checks Faraday's law." },
          { vi: "**AI (NLa):** viết 5–7 câu (hoặc sơ đồ) đề xuất một giải pháp AI giúp một nhà máy điện gió/thuỷ điện ở địa phương giảm lãng phí điện năng.", en: "**AI (NLa):** write 5–7 sentences (or a diagram) suggesting an AI solution to help a local wind or hydro power plant waste less energy." },
          { vi: "Chuẩn bị Bài 17. Máy phát điện xoay chiều.", en: "Prepare Lesson 17. Alternating current generators." }
        ], so: true }
      ],
      giang: [["For homework, finish your group report and your spreadsheet.", "Bài về nhà: hoàn thiện báo cáo nhóm và bảng tính."], ["Next time we learn how a generator works.", "Buổi sau ta học máy phát điện hoạt động thế nào."]],
      hoiGV: [["Who in your group will check the final report?", "Ai trong nhóm sẽ kiểm tra bản báo cáo cuối?", ""]],
      lenh: [["Hand in your work before the next lesson.", "Nộp bài trước buổi học sau."]],
      tu: [["hand in", "/hænd ɪn/", "nộp"], ["power plant", "/ˈpaʊə plɑːnt/", "nhà máy điện"]],
      meo: "Theo PowerPoint KGV (hướng dẫn về nhà: xem trước Bài 17). Sản phẩm số và AI đáp ứng 2.4.NC1a, 1.3.NC1a, NLa."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 17. Máy phát điện xoay chiều.", en: "See you in Lesson 17. Alternating current generators." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
