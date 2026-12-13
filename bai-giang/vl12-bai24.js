/* Bài giảng song ngữ – Vật lí 12 (Kết nối tri thức) – Chương IV. Vật lí hạt nhân – Bài 24. Công nghiệp hạt nhân
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 32, 33; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 1.2.NC1b, 2.4.NC1a, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLa, NLc.
   - PowerPoint bộ KGV: "Bài 24 Công nghiệp hạt nhân - Vật lí 12 - KNTT.pptx" (fileId 1ZD00teINkgLiIoeWWcaG9X46nb6PTWj7): 6 câu khởi động,
     tình huống “nhiều nước định đóng cửa nhà máy điện hạt nhân”, “Trạm dừng thú vị” 3 trạm × 7 phút (Trạm 1: nhà máy điện hạt nhân;
     Trạm 2: y học hạt nhân; Trạm 3: công nghệ sinh học và bảo quản thực phẩm) kèm đáp án, sơ đồ tổng kết, trò chơi Domino, nhiệm vụ về nhà.
   - PowerPoint bộ PPTVL 12: "Bài 24 Công nghiệp hạt nhân - Vật lí 12 - KNTT (1).pptx" (fileId 11Aqbri9jQ5Zyy-w7iKkJpJriC3F0gAGf) – gần như
     TRÙNG bộ KGV (thêm “Tiết 64-65”, đánh số mục I, II). Tệp thứ hai trong thư mục PPTVL 12, "KNTT Bai 24 Cong nghiep hat nhan.pptx"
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
   Rà soát 13/12/2026: đối chiếu SGK KNTT Bài 24 tr.114–118 (qua lời giải loigiaihay.com, vietjack.com): bộ KGV khớp SGK (3 trạm = mục I, II, III);
   ghi số trang/câu hỏi SGK vào meo; đổi tên mục III theo SGK (“Ứng dụng của phóng xạ hạt nhân trong công nghệ sinh học và trong bảo quản thực phẩm”),
   slide thách thức đổi tiêu đề thành “Thách thức” (SGK đặt ý chất thải ở mục I); thêm ví dụ thuốc ²²³Ra, ¹⁷⁷Lu (SGK), quả trái mùa/không hạt;
   sửa phương án nhiễu “chở nhiên liệu bằng tàu” (lời giải SGK coi vận chuyển là lí do phụ) → “dòng sông làm quay tua bin”; thêm đáp án hoiGV hộp quà,
   câu hỏi “mục đích hoà bình” (mục Em có thể tr.118), lenh cho 10 slide. Hình: vẽ lại nha-may.svg (đầu mũi tên quá to che chữ, thêm thanh nhiên liệu,
   nước làm chậm); thêm chup-anh-gamma.svg (slide 11), cs137-con-lai.svg (slide 14). Thêm slide 8 thí nghiệm (them): video Harvard “Mousetrap Fission”
   (vjqIJW_Qr3c) và lò TRIGA thật (hDN9n9S7_OU) – không có mô phỏng phân hạch HTML5 trên PhET/oPhysics/GeoGebra/Walter Fendt. Thêm khbd 8 hoạt động.
   Đã tính lại mọi phép tính (8,21·10¹³ J; ≈ 2 830 t than; 3,19 kg ²³⁵U/ngày; 9 000 t than/ngày; 2⁻¹⁰). Thầy xem lại: video TRIGA có chiếu được ở lớp;
   tiết 1 khá dày (trạm + thí nghiệm), slide 12 có thể sang đầu tiết 2. */
window.BAI_GIANG = {
  ma: "vl12-bai24",
  tomTat: "../#/bai/bai-24-cong-nghiep-hat-nhan",
  tieuDe: { vi: "Bài 24. Công nghiệp hạt nhân", en: "Lesson 24. The nuclear industry" },

  /* Kế hoạch bài dạy (ke-hoach.html, khbd/vl12-bai24.docx): hoạt động ứng với dải slide; lời giảng từng slide lấy từ giang/hoiGV/lenh/tu/meo. */
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tuần 32, 33 theo kế hoạch giáo dục",
    thietBi: {
      gv: [
        { vi: "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet để chiếu 2 video ở slide 8.", en: "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the two videos on slide 8." },
        { vi: "3 bộ phiếu học tập “Trạm dừng thú vị” (Trạm 1: nhà máy điện hạt nhân; Trạm 2: y học hạt nhân; Trạm 3: công nghệ sinh học và bảo quản thực phẩm) theo SGK tr.114–118.", en: "Three “learning station” worksheets (Station 1: nuclear power plants; Station 2: nuclear medicine; Station 3: biotechnology and food preservation), textbook pp. 114–118." },
        { vi: "Giấy nhớ, bảng phụ chia hai cột Ưu điểm/Nhược điểm; thẻ A, B, C, D; 2–3 đoạn trích in sẵn (bài báo, tài liệu khoa học, bài mạng xã hội) cho lớp không có mạng.", en: "Sticky notes, a board with Advantages/Disadvantages columns; A–B–C–D cards; 2–3 printed extracts (news, science text, social media post) for classes without Internet." }
      ],
      hs: [
        { vi: "SGK Vật lí 12 (Kết nối tri thức), vở ghi, máy tính cầm tay; ôn Bài 22 (phân hạch, phản ứng dây chuyền) và Bài 23 (phóng xạ, an toàn phóng xạ).", en: "Physics 12 textbook, notebook, calculator; review Lesson 22 (fission, chain reactions) and Lesson 23 (radioactivity, radiation safety)." },
        { vi: "Mỗi nhóm một điện thoại hoặc máy tính có Google Docs/Padlet (nếu nhà trường cho phép) để cùng viết báo cáo, làm infographic.", en: "One phone or computer with Google Docs/Padlet per group (if the school allows) to write the report and make the infographic." }
      ]
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: giới thiệu bài, mục tiêu, năng lực số – AI và khởi động", en: "Warm-up" }, slide: [1, 5], tiet: 1,
        mucTieu: { vi: "Ôn kiến thức Bài 22, 23 (phóng xạ, phân hạch, che chắn); nêu được vấn đề “xây hay đóng cửa nhà máy điện hạt nhân?”; làm quen từ reactor, nuclear power plant.", en: "Review Lessons 22–23; raise the question “build or close nuclear power plants?”; meet the words reactor and nuclear power plant." },
        noiDung: { vi: "Mục tiêu theo Phụ lục I; bảng năng lực số và AI; ô chữ 7 hàng, từ khoá REACTOR; tình huống Mở đầu SGK tr.114.", en: "Objectives; digital skills and AI table; a 7-row crossword with the keyword REACTOR; the opening question on textbook p. 114." },
        sanPham: { vi: "Từ khoá REACTOR; mỗi học sinh một giấy nhớ ghi 1 ưu điểm, 1 nhược điểm dán lên bảng phụ.", en: "The keyword REACTOR; each student's sticky note with one advantage and one disadvantage." },
        toChuc: {
          chuyenGiao: "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số – AI (slide 1–3, 4 phút); chia lớp 4 đội chơi ô chữ (slide 4): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm. Chiếu tình huống (slide 5), yêu cầu: “Write one advantage and one disadvantage.”",
          thucHien: "Các đội chọn hàng, nghe gợi ý tiếng Anh, thảo luận 15 giây rồi trả lời; sau đó mỗi học sinh viết giấy nhớ trong 1 phút.",
          baoCao: "Đội đúng đánh vần từ bằng tiếng Anh; học sinh dán giấy nhớ vào hai cột Ưu/Nhược trên bảng phụ.",
          ketLuan: "GV chốt từ khoá REACTOR (lò phản ứng); giữ bảng giấy nhớ để dùng lại ở phần Vận dụng (slide 19); dẫn vào bài: “Công nghiệp hạt nhân có vai trò gì, thách thức gì?”."
        } },
      { ten: { vi: "Hình thành kiến thức I: Nhà máy điện hạt nhân (Trạm 1) và thí nghiệm phản ứng dây chuyền", en: "Nuclear power plants (Station 1) and the chain reaction demonstration" }, slide: [6, 10], tiet: 1,
        mucTieu: { vi: "Mô tả được cấu tạo, nguyên tắc hoạt động của nhà máy điện hạt nhân (lò phản ứng, thanh điều khiển, chất làm chậm, chuyển hoá năng lượng); giải thích vì sao xây cạnh sông, biển; nêu nguy cơ khi có sự cố; đánh giá ưu, nhược điểm và vai trò với khí hậu.", en: "Describe how a nuclear power plant works; explain why it is built near water; list accident risks; judge its pros and cons and its role for the climate." },
        noiDung: { vi: "Tổ chức 3 trạm (3 × 7 phút); sơ đồ lò nước áp lực; video mô hình bẫy chuột và lò TRIGA; Câu hỏi 1, 2 và Hoạt động SGK tr.116; ước tính 1 kg ²³⁵U ≈ 2 800 tấn than.", en: "Three stations; the PWR diagram; the mousetrap and TRIGA videos; questions and activity on p. 116; 1 kg of ²³⁵U ≈ 2,800 t of coal." },
        sanPham: { vi: "Phiếu Trạm 1 hoàn chỉnh; dự đoán và kết luận về thanh điều khiển; câu trả lời trắc nghiệm “cần nước làm mát”; phép tính 2,56·10²⁴ hạt nhân.", en: "The Station 1 worksheet; predictions and conclusions about control rods; the quiz answer “cooling water”; the 2.56 × 10²⁴ nuclei calculation." },
        toChuc: {
          chuyenGiao: "GV phổ biến luật “Trạm dừng thú vị” (slide 6): 3 nhóm luân phiên 3 trạm, mỗi trạm 7 phút, điền phiếu học tập; sau đó nhóm Trạm 1 trình bày. GV chiếu sơ đồ (slide 7) và yêu cầu “Follow the arrows”; slide 8: yêu cầu dự đoán trước khi xem video.",
          thucHien: "Học sinh đọc SGK tr.114–116, thảo luận, điền phiếu tại trạm; ghi dự đoán; xem video (chiếu video TRIGA 2 lần); làm trắc nghiệm slide 9 bằng thẻ A–D; tính số hạt nhân trong 1 kg ²³⁵U (slide 10).",
          baoCao: "Đại diện nhóm Trạm 1 chỉ trên sơ đồ các bộ phận và chuỗi chuyển hoá năng lượng; lớp so sánh dự đoán với video; học sinh đọc kết quả phép tính.",
          ketLuan: "GV chốt: lò phản ứng là bộ phận chính, phân hạch dây chuyền có điều khiển; thanh điều khiển hấp thụ neutron, chất làm chậm làm chậm neutron; năng lượng hạt nhân → nhiệt → cơ → điện; cần nhiều nước làm mát; không thải CO₂ khi vận hành nhưng có rủi ro sự cố và chất thải."
        } },
      { ten: { vi: "Hình thành kiến thức II: Y học hạt nhân – chẩn đoán và điều trị (Trạm 2)", en: "Nuclear medicine: diagnosis and treatment (Station 2)" }, slide: [11, 11], tiet: 1,
        mucTieu: { vi: "Nêu được nguyên tắc chụp ảnh phóng xạ (dược chất phóng xạ phát γ, đầu dò, máy tính) và điều trị bằng dược chất phóng xạ, máy xạ trị, dao mổ gamma; nêu tác dụng phụ của xạ trị.", en: "Explain how radioactive drugs, detectors and computers make scans; describe treatment with radioactive drugs, radiotherapy and the gamma knife; list side effects." },
        noiDung: { vi: "Sơ đồ chụp ảnh phóng xạ; ví dụ ⁹⁹ᵐTc, ¹³¹I, ²²³Ra, ¹⁷⁷Lu, ⁶⁰Co; Hoạt động và Câu hỏi SGK tr.117.", en: "The scan diagram; examples ⁹⁹ᵐTc, ¹³¹I, ²²³Ra, ¹⁷⁷Lu, ⁶⁰Co; activity and question on p. 117." },
        sanPham: { vi: "Phiếu Trạm 2; câu trả lời “vì sao dùng tia γ” (ra được khỏi cơ thể) và “xạ trị có hại tế bào lành không” (có).", en: "The Station 2 worksheet; answers to “why γ rays?” and “does radiotherapy harm healthy cells?”." },
        toChuc: {
          chuyenGiao: "GV mời nhóm Trạm 2 trình bày (slide 11), hỏi: “Why do doctors use γ emitters, not α emitters, for pictures?”.",
          thucHien: "Nhóm trình bày 3 phút theo sơ đồ; các nhóm khác bổ sung vào phiếu của mình.",
          baoCao: "Học sinh trả lời câu hỏi bằng câu tiếng Anh ngắn; lớp nhận xét.",
          ketLuan: "GV chốt hai vai trò chẩn đoán – điều trị; nhấn mạnh tia X (chụp X-quang) không phải tia phóng xạ từ hạt nhân. Hết tiết 1; giao đọc trước SGK tr.118."
        } },
      { ten: { vi: "Hình thành kiến thức II (tiếp), III: Đánh giá y học hạt nhân; ứng dụng phóng xạ trong công nghệ sinh học, bảo quản thực phẩm; thách thức", en: "Judging nuclear medicine; radiation in biotechnology and food; challenges" }, slide: [12, 14], tiet: 2,
        mucTieu: { vi: "Đánh giá ưu, nhược điểm của y học hạt nhân; nêu vai trò của phóng xạ trong tạo giống, đánh dấu đồng vị, bảo quản thực phẩm (và công nghiệp, nghiên cứu); phân tích thách thức về chất thải hạt nhân và an toàn vận hành.", en: "Judge nuclear medicine; explain uses of radiation in crop breeding, tracers and food preservation; analyse the challenges of waste and safe operation." },
        noiDung: { vi: "Bảng ưu – nhược điểm; Hoạt động 1, 2 SGK tr.118 (Trạm 3); lưu ý thực phẩm chiếu xạ không trở thành chất phóng xạ; ¹³⁷Cs (T ≈ 30 năm) sau 300 năm còn ≈ 0,1%.", en: "Pros and cons table; activities 1–2 on p. 118 (Station 3); irradiated food does not become radioactive; ¹³⁷Cs: about 0.1% left after 300 years." },
        sanPham: { vi: "Phiếu Trạm 3; đáp án 2 câu trắc nghiệm (T ngắn; chu kì bán rã lớn); đọc được biểu đồ ¹³⁷Cs (sau 60 năm còn 25%).", en: "The Station 3 worksheet; answers to two quiz questions; reading the ¹³⁷Cs chart (25% left after 60 years)." },
        toChuc: {
          chuyenGiao: "GV cho lớp chọn đáp án câu hỏi chu kì bán rã (slide 12); mời nhóm Trạm 3 trình bày (slide 13); chiếu biểu đồ và hỏi: “How much is left after 60 years?” (slide 14).",
          thucHien: "Học sinh giơ thẻ A–D; nhóm Trạm 3 trình bày 3 phút; học sinh đọc biểu đồ, tính 2⁻¹⁰.",
          baoCao: "Học sinh giải thích lựa chọn; nhóm khác đặt câu hỏi “Does irradiated food give out radiation?”.",
          ketLuan: "GV chốt: phóng xạ có nhiều ứng dụng trong y tế, công nghệ sinh học, thực phẩm, công nghiệp, nghiên cứu; thách thức lớn là chất thải sống lâu và an toàn vận hành → cần che chắn, quản lí chặt chẽ, nhiều lớp bảo vệ."
        } },
      { ten: { vi: "Năng lực số và tích hợp AI: tìm kiếm – đánh giá – cộng tác; AI trong nhà máy điện hạt nhân", en: "Digital skills and AI" }, slide: [15, 16], tiet: 2,
        mucTieu: { vi: "Áp dụng kĩ thuật tìm kiếm, đánh giá nguồn tin, đề xuất công cụ cộng tác trực tuyến, tạo infographic (1.1.NC1b, 1.2.NC1b, 2.4.NC1a, 3.1.NC1b); đánh giá ảnh hưởng của AI đối với vận hành an toàn và phát triển bền vững (NLa, NLc).", en: "Search, judge sources, suggest online collaboration tools and make an infographic; judge how AI affects safe operation and sustainable development." },
        noiDung: { vi: "Từ khoá, toán tử site:, filetype:; tiêu chí đánh giá nguồn; Google Docs/Padlet chung; bảng 3 ứng dụng AI (bảo trì dự đoán, rô-bốt, quản lí lưới điện) và câu hỏi “ai quyết định?”.", en: "Keywords and operators; criteria for judging sources; a shared Google Doc/Padlet; three AI uses and the question “who decides?”." },
        sanPham: { vi: "Kết quả đánh giá 2–3 đoạn trích; tệp nhóm đã tạo (đường dẫn gửi GV); mỗi nhóm 2 câu đánh giá một ứng dụng AI.", en: "Each group's judgement of 2–3 extracts; the shared document link; two sentences judging one AI use." },
        toChuc: {
          chuyenGiao: "GV hướng dẫn quy trình 4 bước (slide 15) và giao: “Each group chooses one AI use and judges it in two sentences.” (slide 16). Lớp không có mạng: phát đoạn trích in sẵn.",
          thucHien: "Nhóm đánh giá đoạn trích theo tiêu chí (ai viết, số liệu, nguồn, ngày, một chiều hay nhiều chiều); tạo tệp chung; thảo luận ứng dụng AI 3 phút.",
          baoCao: "Đại diện nhóm đọc hai câu đánh giá; lớp trả lời câu hỏi “Should AI be allowed to restart a reactor by itself?”.",
          ketLuan: "GV chốt: luôn so sánh ít nhất 2 nguồn đáng tin cậy; AI chỉ hỗ trợ, con người quyết định về an toàn và chiến lược khí hậu. Phần tìm kiếm và infographic hoàn thành ở nhà."
        } },
      { ten: { vi: "Luyện tập", en: "Practice" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố cấu tạo, hoạt động nhà máy điện hạt nhân và các ứng dụng; luyện từ vựng tiếng Anh.", en: "Practise the structure of a nuclear plant and the uses of radiation; practise the English words." },
        noiDung: { vi: "3 câu trắc nghiệm; trò chơi Hộp quà Domino (7 hộp).", en: "Three multiple-choice questions; the Domino mystery-box game." },
        sanPham: { vi: "Đáp án B – C – A; điểm của các đội.", en: "Answers B – C – A; team scores." },
        toChuc: {
          chuyenGiao: "GV chiếu từng câu trắc nghiệm (slide 17), yêu cầu “Show your answer with your fingers.”; tổ chức trò chơi hộp quà (slide 18) theo 4 đội.",
          thucHien: "Học sinh chọn đáp án cá nhân; các đội chọn hộp, có 10 giây để thảo luận và nói vế còn lại.",
          baoCao: "Học sinh giải thích đáp án; đội trả lời tiếng Anh được 2 điểm.",
          ketLuan: "GV sửa lỗi hay gặp: nhầm thanh điều khiển (hấp thụ neutron) với chất làm chậm (làm chậm neutron); nhầm thứ tự chuyển hoá năng lượng."
        } },
      { ten: { vi: "Vận dụng: tranh biện nhanh về năng lượng hạt nhân và biến đổi khí hậu", en: "Application: a quick debate" }, slide: [19, 19], tiet: 2,
        mucTieu: { vi: "Vận dụng kiến thức vật lí để đưa ra nhận định khách quan về vai trò của năng lượng hạt nhân trong phát triển bền vững và ứng phó biến đổi khí hậu.", en: "Use physics to give fair views on nuclear energy, sustainable development and climate change." },
        noiDung: { vi: "Chủ đề tranh biện; mỗi ý kèm một dữ kiện vật lí; quay lại bảng giấy nhớ ở slide 5.", en: "The debate motion; one physics fact per point; back to the warm-up sticky notes." },
        sanPham: { vi: "Lập luận của hai đội; bảng ưu – nhược điểm đã được sửa, bổ sung.", en: "Both teams' arguments; the corrected pros and cons board." },
        toChuc: {
          chuyenGiao: "GV nêu chủ đề, chia đội Ủng hộ – Phản biện; nhắc: “Give your opinion, but support it with a fact.”",
          thucHien: "Mỗi đội chuẩn bị 1 phút, nói 1 phút; lớp nghe và ghi dữ kiện.",
          baoCao: "Hai đội trình bày; cả lớp sửa, bổ sung giấy nhớ trên bảng phụ.",
          ketLuan: "GV nhận xét tính khách quan của lập luận (dựa trên dữ kiện, nhìn cả lợi ích và thách thức), không kết luận thay học sinh."
        } },
      { ten: { vi: "Củng cố, tổng kết và giao nhiệm vụ về nhà", en: "Review and homework" }, slide: [20, 23], tiet: 2,
        mucTieu: { vi: "Hệ thống kiến thức, thuật ngữ; giải thích vì sao cần khai thác năng lượng hạt nhân vào mục đích hoà bình (mục “Em có thể” SGK tr.118); giao nhiệm vụ về nhà.", en: "Sum up knowledge and vocabulary; explain why nuclear energy must be used peacefully; give homework." },
        noiDung: { vi: "Trò chơi ghép thẻ 10 thuật ngữ; phần Ghi nhớ; nhiệm vụ về nhà (sự cố thực tế, báo cáo nhóm, infographic, ôn Bài 21–24).", en: "A 10-card matching game; the Remember box; homework." },
        sanPham: { vi: "Kết quả ghép thẻ; phần tổng kết trong vở; học sinh ghi nhiệm vụ về nhà.", en: "Matching results; the summary in notebooks; homework written down." },
        toChuc: {
          chuyenGiao: "GV tổ chức ghép thẻ (slide 20), chiếu tổng kết (slide 21) và hỏi “Why must nuclear energy be used only for peaceful purposes?”; giao nhiệm vụ (slide 22).",
          thucHien: "Học sinh lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh; chép tổng kết.",
          baoCao: "Học sinh trả lời câu hỏi mục đích hoà bình bằng 1–2 câu.",
          ketLuan: "GV tổng kết bài, nhắc hạn nộp báo cáo nhóm và infographic, chuẩn bị Bài 25; chào lớp (slide 23)."
        } }
    ]
  },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương IV. Vật lí hạt nhân", en: "Chapter IV. Nuclear physics" },
      tieu: { vi: "Bài 24. Công nghiệp hạt nhân", en: "Lesson 24. The nuclear industry" },
      khoi: [
        { p: { vi: "Vật lí 12 · Kết nối tri thức", en: "Physics 12 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 32, 33 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 32, 33 (school teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we study Lesson 24: the nuclear industry.", "Chào cả lớp. Hôm nay chúng ta học Bài 24: Công nghiệp hạt nhân."],
        ["We will see how nuclear energy and radiation are used in power plants, hospitals, farms and factories.", "Ta sẽ tìm hiểu năng lượng hạt nhân và tia phóng xạ được dùng thế nào trong nhà máy điện, bệnh viện, nông nghiệp và nhà máy."],
        ["We will also talk about the risks and how to judge them fairly.", "Ta cũng bàn về rủi ro và cách đánh giá chúng một cách khách quan."]
      ],
      lenh: [["Open your textbooks to Lesson 24, please.", "Các em mở sách đến Bài 24."], ["Sit in your three station groups.", "Các em ngồi theo ba nhóm trạm."]],
      tu: [["nuclear industry", "/ˈnjuːkliə ˈɪndəstri/", "công nghiệp hạt nhân"], ["nuclear power plant", "/ˈnjuːkliə ˈpaʊə plɑːnt/", "nhà máy điện hạt nhân"], ["nuclear medicine", "/ˈnjuːkliə ˈmedsn/", "y học hạt nhân"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 32–33, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, tổ chức “Trạm dừng thú vị”, I. Nhà máy điện hạt nhân (có slide thí nghiệm 8), II. Y học hạt nhân (slide 1–11). Tiết 2: đánh giá y học hạt nhân, III. Ứng dụng phóng xạ trong công nghệ sinh học và bảo quản thực phẩm, thách thức, hoạt động năng lực số và AI, luyện tập, vận dụng, củng cố (slide 12–23). SGK Vật lí 12 KNTT Bài 24 tr.114–118. Hai bộ PowerPoint của thầy (KGV và PPTVL 12) là cùng một bản."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { ds: [
          { vi: "**Kiến thức:** thảo luận để đánh giá vai trò của một số ngành công nghiệp hạt nhân trong đời sống: sản xuất điện năng, y tế, công nghiệp, nông nghiệp, nghiên cứu khoa học.", en: "**Knowledge:** discuss and judge the role of the nuclear industry in our lives: making electricity, medicine, industry, farming and scientific research." },
          { vi: "Phân tích được lợi ích và thách thức (rác thải hạt nhân, an toàn vận hành) mà công nghiệp hạt nhân mang lại.", en: "Analyse the benefits and the challenges (nuclear waste, safe operation) of the nuclear industry." },
          { vi: "**Năng lực:** vận dụng kiến thức vật lí để đưa ra nhận định khách quan về vai trò của năng lượng hạt nhân trong phát triển bền vững và ứng phó biến đổi khí hậu.", en: "**Skills:** use physics to give fair, evidence-based views on nuclear energy in sustainable development and climate change." },
          { vi: "**Phẩm chất:** chăm học, chủ động tìm tài liệu; có trách nhiệm trong nhóm; trung thực khi báo cáo, thảo luận.", en: "**Qualities:** work hard and look for information yourself; be responsible in your group; be honest when you report and discuss." }
        ] }
      ],
      giang: [
        ["Here are our goals for two periods.", "Đây là mục tiêu của hai tiết học."],
        ["We will look at both the benefits and the problems.", "Chúng ta sẽ xem xét cả lợi ích lẫn vấn đề."],
        ["Your opinion must be based on physics and facts.", "Nhận định của các em phải dựa trên vật lí và dữ kiện."]
      ],
      hoiGV: [["What does “objective” mean?", "“Khách quan” nghĩa là gì?", "Based on facts, not feelings (dựa trên dữ kiện, không theo cảm tính)."]],
      lenh: [["Read the objectives aloud, please.", "Các em đọc to mục tiêu."]],
      tu: [["benefit", "/ˈbenɪfɪt/", "lợi ích"], ["challenge", "/ˈtʃælɪndʒ/", "thách thức"], ["sustainable development", "/səˈsteɪnəbl dɪˈveləpmənt/", "phát triển bền vững"], ["climate change", "/ˈklaɪmət tʃeɪndʒ/", "biến đổi khí hậu"]],
      meo: "Mục tiêu rút gọn đúng ý từ “Yêu cầu cần đạt” của Phụ lục I. Lưu ý: SGK và trang bài học có thêm cấu tạo nhà máy điện hạt nhân và y học hạt nhân – đó là nội dung để đạt yêu cầu “đánh giá vai trò”."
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Dùng kĩ thuật tìm kiếm để khai thác dữ liệu về ứng dụng năng lượng hạt nhân trong y tế, nông nghiệp, sản xuất điện.", en: "Use search techniques to find data on nuclear uses in medicine, farming and power." }],
            [{ vi: "1.2.NC1b", en: "1.2.NC1b" }, { vi: "Đánh giá nội dung số để phân tích khách quan lợi ích kinh tế so với thách thức về an toàn, rác thải.", en: "Judge digital content to compare economic benefits fairly with safety and waste problems." }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Đề xuất công cụ cộng tác trực tuyến (Google Docs, Padlet) để nhóm đồng sáng tạo báo cáo về năng lượng hạt nhân và biến đổi khí hậu.", en: "Suggest online tools (Google Docs, Padlet) for your group to write a report together on nuclear energy and climate change." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Tạo bài trình chiếu đa phương tiện hoặc infographic về quy trình vận hành an toàn của nhà máy điện hạt nhân.", en: "Make multimedia slides or an infographic about how a nuclear power plant runs safely." }],
            [{ vi: "AI – NLa", en: "AI – NLa" }, { vi: "Phân tích ảnh hưởng của AI quản lí năng lượng đến quyết định của con người khi ứng phó biến đổi khí hậu; giải pháp AI vì cộng đồng.", en: "Analyse how AI energy-management systems affect people's decisions on climate change; AI solutions that help the whole community." }],
            [{ vi: "AI – NLc", en: "AI – NLc" }, { vi: "Đánh giá hiệu quả, tính bền vững của AI trong xử lí rác thải hạt nhân và tối ưu hoá bảo trì nhà máy.", en: "Judge how well and how sustainably AI helps with nuclear waste and plant maintenance." }]
          ]
        } },
        { p: { vi: "Mục tiêu AI: đánh giá ảnh hưởng của AI đối với vận hành an toàn nhà máy điện hạt nhân và phát triển bền vững cho cộng đồng.", en: "AI goal: judge how AI affects the safe running of nuclear power plants and sustainable development for the community." } }
      ],
      giang: [
        ["Today you will search, check and share information online.", "Hôm nay các em sẽ tìm kiếm, kiểm chứng và chia sẻ thông tin trên mạng."],
        ["You will also judge how AI can help a nuclear power plant, and where people must decide.", "Các em cũng đánh giá AI giúp nhà máy điện hạt nhân thế nào và chỗ nào con người phải quyết định."]
      ],
      hoiGV: [["Which online tool can your group use to write one report together?", "Nhóm em có thể dùng công cụ trực tuyến nào để cùng viết một báo cáo?", "Google Docs or Padlet (Google Docs hoặc Padlet)."]],
      lenh: [["Look at the table. Which code is about working together?", "Nhìn bảng. Mã nào nói về hợp tác?"]],
      tu: [["collaborate", "/kəˈlæbəreɪt/", "cộng tác"], ["maintenance", "/ˈmeɪntənəns/", "bảo trì"], ["community", "/kəˈmjuːnəti/", "cộng đồng"]],
      meo: "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 15 (tìm kiếm – đánh giá – cộng tác), 16 (AI) và nhiệm vụ về nhà."
    },

    /* ===== 4. Khởi động: ô chữ ===== */
    {
      phut: 5,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Ô chữ khởi động: ôn Bài 22, 23", en: "Warm-up crossword: review Lessons 22 and 23" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "REACTOR",
          hang: [
            { dap: "RADIOACTIVITY", vt: 0, goiY: { vi: "Hạt nhân không bền tự phát biến đổi thành hạt nhân khác và phát ra tia phóng xạ (13 chữ cái).", en: "An unstable nucleus changes by itself into another nucleus and gives out rays (13 letters)." } },
            { dap: "HEAT", vt: 1, goiY: { vi: "Năng lượng từ phản ứng hạt nhân chủ yếu được chuyển thành dạng năng lượng này trước tiên (nhiệt).", en: "The energy from nuclear reactions is mainly turned into this form first (4 letters)." } },
            { dap: "LEAD", vt: 2, goiY: { vi: "Kim loại thường dùng (cùng bê tông) để chặn tia phóng xạ.", en: "The metal used (with concrete) to block radiation (4 letters)." } },
            { dap: "REACTION", vt: 3, goiY: { vi: "Quá trình biến đổi hạt nhân này thành hạt nhân khác: phản ứng hạt nhân – nuclear …", en: "A process that changes one nucleus into another: a nuclear … (8 letters)." } },
            { dap: "RADIATION", vt: 5, goiY: { vi: "Trong y học, người ta khai thác tính chất của tia … (phóng xạ) để chẩn đoán và điều trị bệnh.", en: "In medicine, doctors use the properties of nuclear … to find and treat diseases (9 letters)." } },
            { dap: "FISSION", vt: 5, goiY: { vi: "Phản ứng trong đó một hạt nhân nặng vỡ thành hai hạt nhân nhẹ hơn (phân hạch).", en: "A reaction in which a heavy nucleus splits into two lighter nuclei (7 letters)." } },
            { dap: "TURBINE", vt: 2, goiY: { vi: "Hơi nước áp suất cao làm quay thiết bị này, nối với máy phát điện (tua bin).", en: "High-pressure steam turns this machine, which drives the generator (7 letters)." } }
          ],
          loiKet: { vi: "REACTOR – lò phản ứng: “trái tim” của nhà máy điện hạt nhân!", en: "REACTOR – the heart of a nuclear power plant!" }
        } }
      ],
      giang: [
        ["Let's warm up with a crossword. There are seven rows.", "Khởi động bằng ô chữ nhé. Có bảy hàng ngang."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."]
      ],
      hoiGV: [["What is the keyword?", "Từ khoá là gì?", "REACTOR (lò phản ứng)."]],
      lenh: [["Team one, choose a row.", "Đội một chọn hàng."]],
      tu: [["reactor", "/riˈæktə(r)/", "lò phản ứng"], ["fission", "/ˈfɪʃn/", "phân hạch"], ["turbine", "/ˈtɜːbaɪn/", "tua bin"]],
      meo: "Theo PowerPoint của thầy, 6 câu hỏi khởi động (năng lượng nhiệt, tia phóng xạ, chì – bê tông, phản ứng hạt nhân, phân hạch, phóng xạ) → chuyển thành ô chữ tiếng Anh, thêm hàng TURBINE để ra từ khoá REACTOR."
    },

    /* ===== 5. Khởi động: tình huống ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Tình huống: xây hay đóng cửa nhà máy điện hạt nhân?", en: "Should we build or close nuclear power plants?" },
      khoi: [
        { p: { vi: "Nhà máy điện hạt nhân có thể giải quyết vấn đề thiếu hụt năng lượng. Tuy vậy, một số quốc gia phát triển lại dự định đóng cửa các nhà máy điện hạt nhân trong tương lai.", en: "Nuclear power plants can help when there is not enough energy. However, some developed countries plan to close their nuclear power plants in the future." } },
        { p: { vi: "**Câu hỏi:** Nhà máy điện hạt nhân có những ưu điểm và nhược điểm gì? Ghi nhanh 1 ưu điểm và 1 nhược điểm vào giấy nhớ.", en: "**Question:** What are the advantages and disadvantages of nuclear power plants? Write one advantage and one disadvantage on a sticky note." } }
      ],
      giang: [
        ["Some countries build new nuclear plants. Others close them. Why?", "Một số nước xây nhà máy hạt nhân mới. Nước khác lại đóng cửa. Vì sao?"],
        ["Write one good point and one bad point. We will check them at the end.", "Viết một ưu điểm và một nhược điểm. Cuối bài ta sẽ kiểm tra lại."]
      ],
      hoiGV: [["Give one reason to close a nuclear plant.", "Nêu một lí do để đóng cửa nhà máy hạt nhân.", "Fear of accidents, nuclear waste, high cost (sợ sự cố, chất thải, chi phí cao)."]],
      lenh: [["Stick your note on the board.", "Dán giấy nhớ lên bảng."]],
      tu: [["advantage", "/ədˈvɑːntɪdʒ/", "ưu điểm"], ["disadvantage", "/ˌdɪsədˈvɑːntɪdʒ/", "nhược điểm"]],
      meo: "Theo PowerPoint của thầy, slide tình huống mở đầu (trùng câu hỏi Mở đầu SGK tr.114: “Nhà máy điện hạt nhân có những ưu điểm và nhược điểm gì?”). Chia bảng hai cột Ưu/Nhược để dán giấy nhớ; dùng lại ở slide vận dụng (tranh biện)."
    },

    /* ===== 6. Tổ chức trạm ===== */
    {
      phut: 2,
      hd: { vi: "Hình thành kiến thức", en: "New knowledge" },
      tieu: { vi: "Trạm dừng thú vị: 3 trạm, mỗi trạm 7 phút", en: "Learning stations: 3 stations, 7 minutes each" },
      khoi: [
        { bang: {
          dau: [{ vi: "Trạm", en: "Station" }, { vi: "Nội dung", en: "Topic" }],
          hang: [
            [{ vi: "1", en: "1" }, { vi: "Nhà máy điện hạt nhân: cấu tạo, vị trí xây dựng, nguy cơ sự cố, ưu – nhược điểm.", en: "Nuclear power plants: parts, location, accident risks, pros and cons." }],
            [{ vi: "2", en: "2" }, { vi: "Y học hạt nhân: chẩn đoán, điều trị, ưu – nhược điểm, tác dụng phụ của xạ trị.", en: "Nuclear medicine: diagnosis, treatment, pros and cons, side effects of radiotherapy." }],
            [{ vi: "3", en: "3" }, { vi: "Ứng dụng phóng xạ trong công nghệ sinh học, nông nghiệp, bảo quản thực phẩm, công nghiệp.", en: "Uses of radiation in biotechnology, farming, food preservation and industry." }]
          ]
        } },
        { p: { vi: "Hết 7 phút, chuyển phiếu học tập sang trạm kế tiếp. Mỗi nhóm chọn một nội dung để trình bày trước lớp.", en: "After 7 minutes, pass your worksheet to the next station. Each group chooses one topic to present to the class." } }
      ],
      giang: [
        ["There are three stations. Spend seven minutes at each one.", "Có ba trạm. Mỗi trạm các em dừng bảy phút."],
        ["When the time is up, move to the next station.", "Hết giờ thì chuyển sang trạm tiếp theo."]
      ],
      lenh: [["Group one starts at station one, group two at station two…", "Nhóm một bắt đầu ở trạm một, nhóm hai ở trạm hai…"], ["Time's up! Move to the next station.", "Hết giờ! Chuyển sang trạm tiếp theo."]],
      tu: [["station", "/ˈsteɪʃn/", "trạm"], ["worksheet", "/ˈwɜːkʃiːt/", "phiếu học tập"]],
      meo: "Theo PowerPoint của thầy, “Trạm dừng thú vị” (3 trạm × 7 phút = 21 phút). Nếu lớp đông, mỗi trạm có 2 nhóm; nhóm trình bày xong, thầy chiếu các slide 7–14 để chốt kiến thức (slide 8 là thí nghiệm mô phỏng, có thể chiếu khi chốt Trạm 1). Phần III có thể chốt đầu tiết 2."
    },

    /* ===== 7. I. Cấu tạo nhà máy ===== */
    {
      phut: 7,
      hd: { vi: "I. Nhà máy điện hạt nhân", en: "I. Nuclear power plants" },
      tieu: { vi: "Cấu tạo và hoạt động của nhà máy điện hạt nhân", en: "How a nuclear power plant works" },
      khoi: [
        { hinh: "vl12-bai24/nha-may.svg", alt: "Sơ đồ nhà máy điện hạt nhân: lò phản ứng, mạch sơ cấp, lò sinh hơi, tua bin, máy phát điện, bình ngưng, nước làm mát", w: 960, h: 460, chu: { vi: "Năng lượng hạt nhân → nhiệt → hơi nước → cơ năng của tua bin → điện năng.", en: "Nuclear energy → heat → steam → turbine (mechanical energy) → electricity." } },
        { ds: [
          { vi: "**Lò phản ứng** (bộ phận chính): phản ứng phân hạch dây chuyền **có điều khiển** của ²³⁵U trong các thanh nhiên liệu.", en: "**Reactor** (the main part): a **controlled** chain reaction of ²³⁵U fission in the fuel rods." },
          { vi: "**Thanh điều khiển** chứa chất hấp thụ neutron (boron, cadmium) giữ phản ứng không vượt tầm kiểm soát; **chất làm chậm** (thường là nước) làm neutron chậm lại để dễ gây phân hạch.", en: "**Control rods** contain neutron absorbers (boron, cadmium) to keep the reaction under control; a **moderator** (usually water) slows the neutrons so they cause fission more easily." },
          { vi: "Chất tải nhiệt sơ cấp qua tâm lò → bộ trao đổi nhiệt (lò sinh hơi) → hơi nước làm quay tua bin và máy phát điện → hơi được làm lạnh ở bình ngưng nhờ nước sông, biển.", en: "The primary coolant flows through the core → the heat exchanger (steam generator) → steam turns the turbine and generator → the steam is cooled in the condenser by river or sea water." }
        ] }
      ],
      giang: [
        ["The reactor makes heat. The heat makes steam. The steam turns the turbine.", "Lò phản ứng tạo nhiệt. Nhiệt tạo hơi nước. Hơi nước làm quay tua bin."],
        ["Control rods absorb neutrons, so the chain reaction does not run out of control.", "Thanh điều khiển hấp thụ neutron nên phản ứng dây chuyền không vượt tầm kiểm soát."],
        ["After the reactor, it works like a normal thermal power plant.", "Sau lò phản ứng, nó hoạt động giống một nhà máy nhiệt điện thông thường."]
      ],
      hoiGV: [
        ["What happens if we push the control rods deeper into the core?", "Nếu đẩy thanh điều khiển sâu hơn vào tâm lò thì sao?", "More neutrons are absorbed, so the reaction slows down (hấp thụ nhiều neutron hơn, phản ứng chậm lại)."],
        ["Name the energy changes in the plant.", "Kể các quá trình chuyển hoá năng lượng trong nhà máy.", "Nuclear → thermal → mechanical → electrical (hạt nhân → nhiệt → cơ → điện)."]
      ],
      lenh: [["Look at the diagram and follow the arrows.", "Nhìn sơ đồ và đi theo các mũi tên."], ["Point to the reactor, the turbine and the generator.", "Chỉ vào lò phản ứng, tua bin và máy phát điện."]],
      tu: [["control rod", "/kənˈtrəʊl rɒd/", "thanh điều khiển"], ["moderator", "/ˈmɒdəreɪtə(r)/", "chất làm chậm"], ["chain reaction", "/tʃeɪn riˈækʃn/", "phản ứng dây chuyền"], ["coolant", "/ˈkuːlənt/", "chất tải nhiệt"]],
      meo: "Theo PowerPoint của thầy, Trạm 1 câu 1 (lò phản ứng, chất tải nhiệt sơ cấp, bộ trao đổi nhiệt, lò sinh hơi, tua bin; tàu ngầm, tàu phá băng) và trang bài học (thanh điều khiển, chất làm chậm). SGK tr.114–115 (mục I). Hình SGK bị mất → vẽ lại sơ đồ lò nước áp lực (đã vẽ lại 13/12/2026: thêm thanh nhiên liệu, nước làm chậm, sửa đầu mũi tên quá to che chữ)."
    },

    /* ===== 8. Thí nghiệm: phản ứng dây chuyền và thanh điều khiển ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · Thí nghiệm · Experiment", en: "Period 1 · Experiment corner" },
      tieu: { vi: "Phản ứng dây chuyền và thanh điều khiển: mô hình và lò phản ứng thật", en: "Chain reactions and control rods: a model and a real reactor" },
      khoi: [
        { cot: [
          [
            { thiNghiem: {
              ten: { vi: "Lò phản ứng nghiên cứu TRIGA (Slovenia): rút nhanh thanh điều khiển", en: "A research reactor (JSI TRIGA): a control rod pulled out quickly" },
              yt: "hDN9n9S7_OU",
              nguon: "YouTube – kênh JSI TRIGA Research Reactor (Viện Jožef Stefan), miễn phí", kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “2.5 $ pulse at JSI TRIGA (HD)”, tác giả “JSI TRIGA Research Reactor”",
              ds: [
                { vi: "Lõi lò nằm sâu dưới bể nước (nước vừa làm mát vừa che chắn tia phóng xạ).", en: "The core sits deep in a pool of water (the water cools it and shields the radiation)." },
                { vi: "Dự đoán: rút rất nhanh một thanh điều khiển ra khỏi lõi thì số phân hạch và công suất thay đổi thế nào?", en: "Predict: if one control rod is pulled out very quickly, what happens to the number of fissions and the power?" },
                { vi: "Quan sát chớp sáng xanh (bức xạ Cherenkov) rất ngắn: công suất tăng vọt rồi tự giảm. Kết luận: thanh điều khiển hấp thụ neutron, giữ tốc độ phản ứng.", en: "Watch the very short blue flash (Cherenkov light): the power jumps and then falls by itself. Conclusion: control rods absorb neutrons and keep the reaction rate under control." }
              ]
            } }
          ],
          [
            { thiNghiem: {
              ten: { vi: "Mô hình phản ứng dây chuyền bằng bẫy chuột và bóng bàn (Harvard)", en: "Mousetrap fission: a model of a chain reaction (Harvard)" },
              yt: "vjqIJW_Qr3c",
              nguon: "YouTube – kênh Harvard Natural Sciences Lecture Demonstrations, miễn phí", kiem: "13/12/2026: YouTube oEmbed trả về tiêu đề “Mousetrap Fission”, tác giả “Harvard Natural Sciences Lecture Demonstrations”",
              ds: [
                { vi: "Mỗi bẫy chuột mang bóng bàn là một “hạt nhân”; mỗi quả bóng bay ra là một “neutron”.", en: "Each mousetrap with ping-pong balls is a “nucleus”; each flying ball is a “neutron”." },
                { vi: "Hỏi trước khi xem: thả một quả bóng vào thì chuyện gì xảy ra? Vì sao số bẫy bật tăng rất nhanh?", en: "Ask before watching: what happens when one ball is dropped in? Why does the number of traps going off grow so fast?" },
                { vi: "Kết luận: mỗi phân hạch sinh ra 2–3 neutron → phản ứng dây chuyền; trong lò phải giữ trung bình đúng 1 neutron gây phân hạch tiếp.", en: "Conclusion: each fission gives 2–3 neutrons → a chain reaction; in a reactor, on average exactly one neutron must cause the next fission." }
              ]
            } }
          ]
        ] }
      ],
      giang: [
        ["Let's see how a chain reaction grows and how we control it.", "Cùng xem phản ứng dây chuyền phát triển thế nào và ta điều khiển nó ra sao."],
        ["In the reactor video, a control rod is pulled out very quickly. Watch the blue flash.", "Trong video lò phản ứng, một thanh điều khiển bị rút ra rất nhanh. Quan sát chớp sáng xanh."],
        ["In the video, one ball sets off one trap, and that trap throws out more balls.", "Trong video, một quả bóng làm bật một bẫy, và bẫy đó bắn ra thêm nhiều bóng."],
        ["A reactor keeps the chain reaction steady. A bomb lets it run out of control.", "Lò phản ứng giữ phản ứng dây chuyền ổn định. Bom để nó vượt khỏi tầm kiểm soát."]
      ],
      hoiGV: [
        ["What happens when the control rod is pulled out?", "Khi rút thanh điều khiển ra thì sao?", "Fewer neutrons are absorbed, so there are more fissions and more power (ít neutron bị hấp thụ hơn, phân hạch và công suất tăng)."],
        ["What does each flying ball stand for in the video?", "Mỗi quả bóng bay ra trong video tượng trưng cho gì?", "A neutron from a fission (một neutron sinh ra từ phân hạch)."],
        ["What is the difference between a reactor and an atomic bomb?", "Lò phản ứng và bom nguyên tử khác nhau thế nào?", "A reactor keeps the chain reaction controlled (k = 1); a bomb does not (k > 1) (lò có điều khiển, bom thì không)."]
      ],
      lenh: [
        ["Make a prediction first. Write it down.", "Dự đoán trước. Ghi lại dự đoán."],
        ["Watch carefully. I will play it again in slow motion.", "Quan sát kĩ. Thầy sẽ chiếu lại chậm."]
      ],
      tu: [["pulse", "/pʌls/", "xung (công suất tăng vọt rất ngắn)"], ["neutron", "/ˈnjuːtrɒn/", "neutron"], ["absorb", "/əbˈzɔːb/", "hấp thụ"], ["out of control", "/aʊt əv kənˈtrəʊl/", "vượt tầm kiểm soát"]],
      meo: "Slide thêm (13/12/2026) minh hoạ bộ phận chính của nhà máy điện hạt nhân (Phụ lục I: vai trò, an toàn vận hành; SGK tr.114–115). Không có mô phỏng phân hạch miễn phí trên các nền tảng được phép (PhET “Nuclear Fission” chỉ còn bản Java cũ) → dùng 2 video thật: mô hình bẫy chuột (Harvard) và lò nghiên cứu TRIGA thật. Bấm “▶ Mở ngay trên slide”. Video TRIGA chỉ vài giây chớp sáng: chiếu 2 lần. Ánh sáng xanh là bức xạ Cherenkov (electron rất nhanh trong nước) – chỉ giới thiệu, không phải nội dung SGK. Lò TRIGA là lò nghiên cứu, an toàn nhờ thiết kế tự giảm công suất khi nóng lên. Hệ số nhân neutron k chỉ nêu miệng (Bài 22). Không có mạng: dùng sơ đồ slide 7 và hỏi miệng.",
      them: true
    },

    /* ===== 9. I. Vị trí, nguy cơ sự cố ===== */
    {
      phut: 5,
      hd: { vi: "I. Nhà máy điện hạt nhân", en: "I. Nuclear power plants" },
      tieu: { vi: "Vì sao xây cạnh sông, biển? Nguy cơ khi có sự cố", en: "Why near rivers and seas? Risks of an accident" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**Gần sông, hồ, biển vì:** cần rất nhiều nước để tạo hơi và nhất là để **làm mát** (năng lượng toả ra rất lớn); nước biển dồi dào, nhiệt độ thấp.", en: "**Near rivers, lakes or the sea because:** the plant needs a lot of water to make steam and above all for **cooling** (huge amounts of heat); sea water is plentiful and cool." } }
          ],
          [
            { p: { vi: "**Nếu có sự cố (rò rỉ phóng xạ):**", en: "**If there is an accident (radiation leak):**" } },
            { ds: [
              { vi: "Chất phóng xạ lan trong không khí, nước, đất; ô nhiễm lâu dài.", en: "Radioactive material spreads in the air, water and soil; long-lasting pollution." },
              { vi: "Bỏng phóng xạ, ung thư (tuyến giáp, máu…), đột biến gen.", en: "Radiation burns, cancers (thyroid, blood…), gene mutations." },
              { vi: "Hệ sinh thái bị tổn hại hàng chục năm.", en: "Ecosystems are damaged for decades." }
            ] }
          ]
        ] },
        { p: { vi: "Hai sự cố nghiêm trọng: **Chernobyl (1986)** và **Fukushima (2011, sau động đất và sóng thần)**.", en: "Two serious accidents: **Chernobyl (1986)** and **Fukushima (2011, after an earthquake and a tsunami)**." } },
        { hoi: {
          cau: { vi: "Lí do chính khiến nhà máy điện hạt nhân thường được xây cạnh sông, biển là", en: "The main reason nuclear power plants are built near rivers or the sea is" },
          chon: [{ vi: "dòng nước sông làm quay tua bin.", en: "the river current turns the turbine." }, { vi: "cần lượng nước rất lớn để làm mát.", en: "they need a very large amount of cooling water." }, { vi: "để đổ chất thải phóng xạ ra biển.", en: "to dump radioactive waste into the sea." }, { vi: "nước biển làm tăng tốc phản ứng.", en: "sea water speeds up the reaction." }],
          dung: 1,
          giai: { vi: "Cần rất nhiều nước làm mát (bình ngưng, làm mát khẩn cấp khi có sự cố). Tua bin quay nhờ hơi nước, không nhờ dòng sông; chất thải phóng xạ không được đổ ra môi trường.", en: "They need a lot of cooling water (the condenser, emergency cooling). Steam, not the river, turns the turbine; radioactive waste must never be dumped into the environment." }
        } }
      ],
      giang: [
        ["A nuclear plant needs huge amounts of cooling water.", "Nhà máy hạt nhân cần lượng nước làm mát rất lớn."],
        ["An accident can spread radioactive material over a large area.", "Một sự cố có thể làm chất phóng xạ lan ra vùng rộng lớn."],
        ["That is why safety is the first rule.", "Vì vậy an toàn là nguyên tắc số một."]
      ],
      hoiGV: [["Why is iodine-131 from an accident dangerous for the thyroid?", "Vì sao iodine-131 thoát ra từ sự cố nguy hiểm cho tuyến giáp?", "The thyroid collects iodine (tuyến giáp hấp thụ iodine)."]],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh một phút."]],
      tu: [["cooling water", "/ˈkuːlɪŋ ˈwɔːtə(r)/", "nước làm mát"], ["leak", "/liːk/", "rò rỉ"], ["accident", "/ˈæksɪdənt/", "sự cố, tai nạn"], ["ecosystem", "/ˈiːkəʊsɪstəm/", "hệ sinh thái"]],
      meo: "Theo PowerPoint của thầy, Trạm 1 câu 2, 3 (4 nhóm nguy cơ: phóng xạ, ô nhiễm không khí, sức khoẻ, môi trường lâu dài) – rút gọn. Ứng với Câu hỏi 1, 2 SGK tr.116 (lời giải SGK còn nêu: nước để làm mát khẩn cấp, thuận tiện vận chuyển thiết bị – là lí do phụ). Hai sự cố lấy từ trang bài học. Không đưa số liệu thương vong."
    },

    /* ===== 10. I. Ưu, nhược điểm ===== */
    {
      phut: 5,
      hd: { vi: "I. Nhà máy điện hạt nhân", en: "I. Nuclear power plants" },
      tieu: { vi: "Ưu điểm, nhược điểm và vai trò với khí hậu", en: "Pros, cons and the climate" },
      khoi: [
        { bang: {
          dau: [{ vi: "Ưu điểm", en: "Advantages" }, { vi: "Nhược điểm", en: "Disadvantages" }],
          hang: [
            [{ vi: "Không thải CO₂, CO… khi vận hành → giảm phát thải khí nhà kính.", en: "No CO₂ or CO while running → fewer greenhouse gases." }, { vi: "Xử lí, lưu giữ chất thải hạt nhân phức tạp, tốn kém, rất lâu dài.", en: "Nuclear waste is hard and costly to treat and must be stored for a very long time." }],
            [{ vi: "Lượng nhiên liệu nhỏ cho điện năng rất lớn; công suất lớn, ổn định.", en: "A little fuel gives a lot of energy; large and steady power." }, { vi: "Sự cố, rò rỉ phóng xạ gây hậu quả nghiêm trọng.", en: "Accidents and leaks have serious effects." }],
            [{ vi: "Hoạt động lâu dài, không cần bổ sung nhiên liệu thường xuyên.", en: "Runs for a long time without refuelling often." }, { vi: "Chi phí xây dựng cao; công chúng còn lo ngại.", en: "High building cost; many people still worry about it." }]
          ]
        } },
        { p: { vi: "**Ước tính:** 1 kg ²³⁵U phân hạch hết (khoảng 200 MeV mỗi phân hạch) toả ≈ 8,2·10¹³ J – bằng năng lượng đốt khoảng **2 800 tấn than**. Nhà máy 1 000 MW điện (hiệu suất 33%) chỉ dùng ≈ 3,2 kg ²³⁵U mỗi ngày.", en: "**Estimate:** 1 kg of ²³⁵U fully fissioned (about 200 MeV per fission) gives ≈ 8.2 × 10¹³ J – the same as burning about **2 800 tonnes of coal**. A 1 000 MW electric plant (33% efficient) uses only ≈ 3.2 kg of ²³⁵U per day." } }
      ],
      giang: [
        ["Nuclear power does not give out carbon dioxide while it runs.", "Điện hạt nhân không thải khí carbon dioxide khi vận hành."],
        ["So it can help us fight climate change.", "Vì vậy nó có thể giúp ứng phó biến đổi khí hậu."],
        ["But nuclear waste and safety are big challenges.", "Nhưng chất thải hạt nhân và an toàn là thách thức lớn."]
      ],
      hoiGV: [
        ["How can nuclear power help fight climate change?", "Điện hạt nhân giúp ứng phó biến đổi khí hậu thế nào?", "It can replace coal power, so less CO₂ (thay điện than, giảm CO₂)."],
        ["Check: 1 kg of ²³⁵U has how many nuclei?", "Kiểm tra: 1 kg ²³⁵U có bao nhiêu hạt nhân?", "1000/235 × 6.02 × 10²³ ≈ 2.56 × 10²⁴."]
      ],
      lenh: [["Use your calculator and check the number of nuclei.", "Dùng máy tính cầm tay kiểm tra số hạt nhân."]],
      tu: [["greenhouse gas", "/ˈɡriːnhaʊs ɡæs/", "khí nhà kính"], ["fuel", "/ˈfjuːəl/", "nhiên liệu"], ["emission", "/iˈmɪʃn/", "sự phát thải"]],
      meo: "Theo PowerPoint của thầy, Trạm 1 câu 4 và sơ đồ tổng kết. Phần ước tính do người soạn tính (N = 2,56·10²⁴; E = N · 200 MeV · 1,6·10⁻¹³ J/MeV ≈ 8,2·10¹³ J; than lấy 2,9·10⁷ J/kg) – liên hệ Bài 22. Ứng với Hoạt động SGK tr.116 (vai trò, ưu – nhược điểm, cơ hội phát triển). Đã kiểm tra lại 13/12/2026: 1000/235·6,022·10²³ = 2,563·10²⁴; ·200·1,602·10⁻¹³ = 8,21·10¹³ J; /2,9·10⁷ ≈ 2 830 t; 3 030 MW nhiệt·86 400 s = 2,62·10¹⁴ J/ngày → 3,19 kg ²³⁵U."
    },

    /* ===== 11. II. Y học hạt nhân ===== */
    {
      phut: 7,
      hd: { vi: "II. Y học hạt nhân", en: "II. Nuclear medicine" },
      tieu: { vi: "Chẩn đoán và điều trị bằng đồng vị phóng xạ", en: "Diagnosis and treatment with radioactive isotopes" },
      khoi: [
        { cot: [
          [
            { p: { vi: "**1. Chẩn đoán:** đưa đồng vị phóng xạ vào cơ thể qua **dược chất phóng xạ**; thiết bị ghi tia phóng xạ kết hợp máy vi tính theo dõi đường đi, nơi tập trung của dược chất → chụp ảnh cắt lớp cơ quan bên trong.", en: "**1. Diagnosis:** radioactive isotopes enter the body in a **radioactive drug**; detectors and a computer follow where the drug goes and collects → cross-section pictures of organs." } },
            { p: { vi: "Dùng đồng vị phát tia γ (đâm xuyên mạnh, ra được ngoài cơ thể tới đầu dò), chu kì bán rã ngắn: ví dụ ⁹⁹ᵐTc (T ≈ 6 giờ).", en: "Isotopes that give out γ rays (they get out of the body to the detector) and have a short half-life: e.g. ⁹⁹ᵐTc (T ≈ 6 h)." } },
            { hinh: "vl12-bai24/chup-anh-gamma.svg", alt: "Sơ đồ chụp ảnh phóng xạ: dược chất phóng xạ tập trung ở cơ quan, tia gamma ra khỏi cơ thể tới đầu dò, máy tính dựng ảnh", w: 900, h: 420, chu: { vi: "Dược chất phóng xạ → cơ quan → tia γ → đầu dò → máy tính dựng ảnh.", en: "Radioactive drug → organ → γ rays → detector → computer image." } }
          ],
          [
            { p: { vi: "**2. Điều trị:** bệnh nhân uống hoặc tiêm dược chất phóng xạ (ví dụ ¹³¹I điều trị bệnh tuyến giáp; thuốc chứa ²²³Ra, ¹⁷⁷Lu điều trị ung thư); tế bào ung thư chết khi hấp thụ tia phóng xạ.", en: "**2. Treatment:** patients swallow or are injected with a radioactive drug (e.g. ¹³¹I for thyroid disease; drugs with ²²³Ra or ¹⁷⁷Lu for cancer); cancer cells die when they absorb the radiation." } },
            { p: { vi: "**Máy xạ trị** chiếu chùm tia từ ngoài vào khối u; **dao mổ gamma** hội tụ nhiều chùm tia γ (nguồn ⁶⁰Co) vào khối u trong não.", en: "**Radiotherapy machines** aim beams at a tumour from outside; the **gamma knife** focuses many γ beams (from ⁶⁰Co) on a brain tumour." } }
          ]
        ] },
        { p: { vi: "**Tác dụng phụ của xạ trị:** tia cũng làm tổn thương tế bào lành quanh khối u → mệt mỏi, kích ứng da, buồn nôn, rụng tóc (nếu chiếu vùng đầu)… Bác sĩ tập trung chùm tia vào khối u để giảm tác hại.", en: "**Side effects of radiotherapy:** the rays also harm healthy cells near the tumour → tiredness, sore skin, sickness, hair loss (if the head is treated)… Doctors focus the beams on the tumour to reduce harm." } }
      ],
      giang: [
        ["Doctors put a small amount of a radioactive drug into the body.", "Bác sĩ đưa một lượng nhỏ dược chất phóng xạ vào cơ thể."],
        ["Gamma rays come out of the body, and a camera with a computer makes a picture.", "Tia gamma đi ra khỏi cơ thể, máy ghi và máy tính dựng thành ảnh."],
        ["Radiation can also kill cancer cells.", "Tia phóng xạ cũng có thể tiêu diệt tế bào ung thư."]
      ],
      hoiGV: [
        ["Why do doctors use γ emitters, not α emitters, for pictures?", "Vì sao chụp ảnh dùng chất phát γ mà không dùng chất phát α?", "α cannot get out of the body; γ can (α không ra khỏi cơ thể, γ thì ra được)."],
        ["Does radiotherapy harm healthy cells?", "Xạ trị có làm hại tế bào lành không?", "Yes, a little; doctors focus the beam (có, nên phải tập trung chùm tia)."]
      ],
      lenh: [["Group two, present your station, please.", "Mời nhóm hai trình bày trạm của mình."]],
      tu: [["diagnosis", "/ˌdaɪəɡˈnəʊsɪs/", "chẩn đoán"], ["tumour", "/ˈtjuːmə(r)/", "khối u"], ["gamma knife", "/ˈɡæmə naɪf/", "dao mổ gamma"], ["side effect", "/ˈsaɪd ɪfekt/", "tác dụng phụ"]],
      meo: "Theo PowerPoint của thầy, Trạm 2 (câu 1, 2, 4, 5) và slide tổng kết “Y học hạt nhân”. Đã sửa: đáp án gốc câu 1 mô tả tia đi xuyên qua xương theo mật độ (đó là chụp X-quang/CT) → viết lại đúng nguyên lí y học hạt nhân; bỏ “chụp X-quang” khỏi vai trò y học hạt nhân. Ứng với Hoạt động và Câu hỏi SGK tr.117 (“Tại sao dùng tia gamma trong chụp ảnh phóng xạ cắt lớp?”; “Tia phóng xạ có tác động lên tế bào khoẻ mạnh không?”). Ví dụ ²²³Ra, ¹⁷⁷Lu theo phần lí thuyết SGK (loigiaihay.com). Hình chup-anh-gamma.svg tự vẽ (sơ đồ nguyên lí, không phải hình SGK)."
    },

    /* ===== 12. II. Ưu nhược y học hạt nhân ===== */
    {
      phut: 4,
      hd: { vi: "II. Y học hạt nhân", en: "II. Nuclear medicine" },
      tieu: { vi: "Đánh giá y học hạt nhân", en: "Judging nuclear medicine" },
      khoi: [
        { bang: {
          dau: [{ vi: "Ưu điểm", en: "Advantages" }, { vi: "Nhược điểm", en: "Disadvantages" }],
          hang: [
            [{ vi: "Chẩn đoán nhanh, chính xác cao.", en: "Fast and very accurate diagnosis." }, { vi: "Tia phóng xạ nguy hiểm: cần quy trình an toàn nghiêm ngặt.", en: "Radiation is dangerous: strict safety procedures are needed." }],
            [{ vi: "Chữa được một số bệnh nguy hiểm, kéo dài tuổi thọ bệnh nhân ung thư.", en: "Treats some serious diseases and helps cancer patients live longer." }, { vi: "Máy móc đắt tiền.", en: "Expensive machines." }],
            [{ vi: "Phẫu thuật hiện đại không cần mở hộp sọ (dao mổ gamma).", en: "Modern surgery without opening the skull (gamma knife)." }, { vi: "Đòi hỏi bác sĩ, kĩ thuật viên tay nghề cao.", en: "Needs highly skilled doctors and technicians." }]
          ]
        } },
        { hoi: {
          cau: { vi: "Đồng vị dùng để chụp ảnh trong cơ thể nên có chu kì bán rã", en: "An isotope for body scans should have a half-life that is" },
          chon: [{ vi: "rất dài (hàng nghìn năm).", en: "very long (thousands of years)." }, { vi: "ngắn (vài giờ) – đủ để chụp, rồi nhanh chóng hết phóng xạ.", en: "short (a few hours) – long enough to scan, then it quickly stops being radioactive." }, { vi: "bằng 0.", en: "zero." }, { vi: "càng dài càng tốt để chụp nhiều lần.", en: "as long as possible to scan many times." }],
          dung: 1,
          giai: { vi: "T ngắn: đủ thời gian chụp nhưng liều chiếu cho bệnh nhân nhỏ (liên hệ ¹⁸F, ⁹⁹ᵐTc ở Bài 23).", en: "A short T gives enough time to scan but a small dose for the patient (see ¹⁸F, ⁹⁹ᵐTc in Lesson 23)." }
        } }
      ],
      giang: [
        ["Nuclear medicine saves many lives, but it needs strict safety rules.", "Y học hạt nhân cứu sống nhiều người nhưng cần quy tắc an toàn nghiêm ngặt."],
        ["A short half-life keeps the patient's dose small.", "Chu kì bán rã ngắn giúp liều chiếu cho bệnh nhân nhỏ."]
      ],
      hoiGV: [["Who should check the dose before treatment?", "Ai phải kiểm tra liều trước khi điều trị?", "Doctors and medical physicists (bác sĩ, kĩ sư vật lí y khoa)."]],
      lenh: [["Choose A, B, C or D. Hold up your card.", "Chọn A, B, C hoặc D. Giơ thẻ lên."]],
      tu: [["accurate", "/ˈækjərət/", "chính xác"], ["technician", "/tekˈnɪʃn/", "kĩ thuật viên"]],
      meo: "Theo PowerPoint của thầy, Trạm 2 câu 3 (ưu, nhược điểm và cơ hội phát triển) – Hoạt động SGK tr.117. Đầu tiết 2 (nếu tiết 1 còn giờ thì dạy luôn)."
    },

    /* ===== 13. III. Ứng dụng khác ===== */
    {
      phut: 7,
      hd: { vi: "III. Ứng dụng phóng xạ trong công nghệ sinh học, bảo quản thực phẩm", en: "III. Radiation in biotechnology and food" },
      tieu: { vi: "Công nghệ sinh học, nông nghiệp, bảo quản thực phẩm (và công nghiệp, nghiên cứu)", en: "Biotechnology, farming, food preservation (and industry, research)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lĩnh vực", en: "Field" }, { vi: "Ứng dụng", en: "Use" }],
          hang: [
            [{ vi: "Nông nghiệp, công nghệ sinh học", en: "Farming, biotechnology" }, { vi: "Chiếu xạ gây đột biến để chọn tạo giống cây trồng năng suất cao, kháng sâu bệnh, chịu hạn mặn, quả trái mùa, quả không hạt; đánh dấu đồng vị theo dõi sự hấp thụ phân bón, chất dinh dưỡng; nghiên cứu chu trình vật chất, ô nhiễm trong hệ sinh thái.", en: "Radiation causes mutations to breed high-yield, pest-resistant, drought- and salt-tolerant crops, out-of-season or seedless fruit; isotope tracers follow how plants take in fertiliser and nutrients; studying cycles and pollution in ecosystems." }],
            [{ vi: "Bảo quản thực phẩm", en: "Food preservation" }, { vi: "Chiếu xạ (tia γ, chùm electron) diệt vi khuẩn, nấm mốc, côn trùng; chống nảy mầm (khoai tây, hành…); kéo dài thời hạn sử dụng.", en: "Irradiation (γ rays, electron beams) kills bacteria, moulds and insects; stops sprouting (potatoes, onions…); food lasts longer." }],
            [{ vi: "Công nghiệp", en: "Industry" }, { vi: "Chụp ảnh bằng tia γ để kiểm tra khuyết tật kim loại, mối hàn, đường ống; tiệt trùng dụng cụ y tế.", en: "γ-ray pictures to check metal, welds and pipes for faults; sterilising medical tools." }],
            [{ vi: "Nghiên cứu khoa học", en: "Scientific research" }, { vi: "Nghiên cứu cấu trúc hạt nhân; xác định tuổi cổ vật, đá bằng định luật phóng xạ.", en: "Studying nuclei; dating old objects and rocks with the decay law." }]
          ]
        } },
        { p: { vi: "**Lưu ý:** thực phẩm chiếu xạ đúng liều cho phép **không trở thành chất phóng xạ**; nên chọn sản phẩm được cấp phép, có nhãn ghi rõ đã chiếu xạ. Giống đột biến do chiếu xạ khác với thực phẩm biến đổi gen (kĩ thuật di truyền).", en: "**Note:** food irradiated at the allowed dose **does not become radioactive**; choose licensed products that are labelled as irradiated. Mutant crops from irradiation are different from genetically modified (GM) food." } }
      ],
      giang: [
        ["Radiation helps farmers to breed better crops.", "Tia phóng xạ giúp nhà nông chọn tạo giống cây tốt hơn."],
        ["Irradiation kills bacteria in food, but the food does not become radioactive.", "Chiếu xạ diệt vi khuẩn trong thực phẩm, nhưng thực phẩm không trở thành chất phóng xạ."],
        ["Factories use gamma rays to find cracks inside metal.", "Nhà máy dùng tia gamma để tìm vết nứt bên trong kim loại."]
      ],
      hoiGV: [
        ["Does irradiated food give out radiation?", "Thực phẩm chiếu xạ có phát ra tia phóng xạ không?", "No, not at the allowed dose (không, nếu đúng liều cho phép)."],
        ["What should you look for on the label?", "Em nên xem gì trên nhãn?", "The irradiation mark and the licence (dấu hiệu đã chiếu xạ, giấy phép)."]
      ],
      lenh: [["Group three, tell us about your station.", "Mời nhóm ba trình bày trạm của mình."]],
      tu: [["irradiation", "/ɪˌreɪdiˈeɪʃn/", "sự chiếu xạ"], ["tracer", "/ˈtreɪsə(r)/", "chất đánh dấu"], ["sprout", "/spraʊt/", "nảy mầm"], ["sterilise", "/ˈsterəlaɪz/", "tiệt trùng"]],
      meo: "Theo PowerPoint của thầy, Trạm 3 câu 1–3 và sơ đồ tổng kết; bổ sung công nghiệp, nghiên cứu theo Phụ lục I và trang bài học. Đã sửa ý gốc “thực phẩm có thể bị nhiễm phóng xạ” và “tạo thực phẩm đột biến gene” (xem chú thích đầu tệp). Tên mục III theo SGK tr.118 (“Ứng dụng của phóng xạ hạt nhân trong công nghệ sinh học và trong bảo quản thực phẩm”), Hoạt động 1, 2 tr.118; công nghiệp, nghiên cứu là phần mở rộng theo Phụ lục I."
    },

    /* ===== 14. Thách thức: chất thải, an toàn ===== */
    {
      phut: 6,
      hd: { vi: "Thách thức · Challenges", en: "Challenges" },
      tieu: { vi: "Thách thức: chất thải hạt nhân và an toàn vận hành", en: "Challenges: nuclear waste and safe operation" },
      khoi: [
        { cot: [
          [
        { ds: [
          { vi: "Nhiên liệu đã qua sử dụng có tính phóng xạ rất mạnh, chứa đồng vị có chu kì bán rã dài (⁹⁰Sr, ¹³⁷Cs khoảng 30 năm; một số đồng vị hàng nghìn năm trở lên).", en: "Used fuel is very radioactive and contains isotopes with long half-lives (⁹⁰Sr and ¹³⁷Cs about 30 years; some isotopes thousands of years or more)." },
          { vi: "Vì vậy vật liệu, kho chứa chất thải phải **rất bền**, che chắn tốt và cách li với nguồn nước trong thời gian rất dài.", en: "So waste containers and stores must be **very durable**, well shielded and kept away from water for a very long time." },
          { vi: "An toàn vận hành: nhiều lớp bảo vệ, hệ thống làm mát dự phòng, đào tạo người vận hành, giám sát phóng xạ liên tục.", en: "Safe operation: many layers of protection, backup cooling, trained operators and constant radiation monitoring." }
        ] },
        { p: { vi: "**Tính nhanh:** ¹³⁷Cs có T ≈ 30 năm. Sau 300 năm (10T) còn 2⁻¹⁰ = 1/1024 ≈ 0,1% lượng ban đầu – vẫn phải quản lí cẩn thận.", en: "**Quick check:** ¹³⁷Cs has T ≈ 30 years. After 300 years (10T), 2⁻¹⁰ = 1/1024 ≈ 0.1% is left – it still needs careful management." } }
          ],
          [
            { hinh: "vl12-bai24/cs137-con-lai.svg", alt: "Biểu đồ cột lượng caesium-137 còn lại: 100%, 50%, 25%, 12,5%, 6,25%, 3,1% sau 0, 30, 60, 90, 120, 150 năm; còn 0,1% sau 300 năm", w: 760, h: 420, chu: { vi: "Sau mỗi chu kì bán rã (30 năm), lượng ¹³⁷Cs còn một nửa.", en: "After each half-life (30 years), half of the ¹³⁷Cs is left." } }
          ]
        ] },
        { hoi: {
          cau: { vi: "Vật liệu chứa chất thải hạt nhân cần có độ bền rất cao vì", en: "Containers for nuclear waste must be very durable because" },
          chon: [{ vi: "chất thải rất nặng.", en: "the waste is very heavy." }, { vi: "chu kì bán rã của một số đồng vị trong nhiên liệu đã sử dụng rất lớn.", en: "some isotopes in used fuel have very long half-lives." }, { vi: "chất thải có thể phát nổ như bom.", en: "the waste can explode like a bomb." }, { vi: "chất thải sẽ hết phóng xạ sau vài ngày.", en: "the waste stops being radioactive after a few days." }],
          dung: 1,
          giai: { vi: "Một số đồng vị có chu kì bán rã rất lớn nên chất thải phóng xạ trong thời gian rất dài.", en: "Some isotopes have very long half-lives, so the waste stays radioactive for a very long time." }
        } }
      ],
      giang: [
        ["Used fuel stays radioactive for a very long time.", "Nhiên liệu đã dùng giữ tính phóng xạ trong thời gian rất dài."],
        ["After ten half-lives, about one thousandth is left.", "Sau mười chu kì bán rã, còn khoảng một phần nghìn."],
        ["So we need strong containers and safe stores far from water.", "Vì vậy cần thùng chứa bền và kho an toàn, cách xa nguồn nước."]
      ],
      hoiGV: [["Which safety rule from Lesson 23 do waste stores use?", "Kho chất thải áp dụng nguyên tắc an toàn nào của Bài 23?", "Shielding (che chắn)."]],
      lenh: [["Read the graph: how much is left after 60 years?", "Đọc đồ thị: sau 60 năm còn lại bao nhiêu?"]],
      tu: [["nuclear waste", "/ˈnjuːkliə weɪst/", "chất thải hạt nhân"], ["used fuel", "/juːzd ˈfjuːəl/", "nhiên liệu đã qua sử dụng"], ["durable", "/ˈdjʊərəbl/", "bền"], ["monitoring", "/ˈmɒnɪtərɪŋ/", "giám sát"]],
      meo: "Theo PowerPoint của thầy, Trạm 1 câu 4 (nhược điểm), các cặp Domino “vật liệu chứa chất thải… độ bền rất cao vì chu kì bán rã… rất lớn” và trang bài học (⁹⁰Sr, ¹³⁷Cs khoảng 30 năm). Phép tính 2⁻¹⁰ do người soạn thêm để nối với Bài 23. SGK đặt ý chất thải trong mục I (tr.115–116); tách thành slide riêng theo yêu cầu “thách thức” của Phụ lục I. Hình cs137-con-lai.svg tự vẽ (100% → 3,1% sau 5T; 0,1% sau 10T)."
    },

    /* ===== 15. Năng lực số ===== */
    {
      phut: 5,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Tìm kiếm, đánh giá và cùng viết báo cáo (1.1, 1.2.NC1b; 2.4.NC1a; 3.1.NC1b)", en: "Search, judge and write a report together (1.1, 1.2.NC1b; 2.4.NC1a; 3.1.NC1b)" },
      khoi: [
        { ds: [
          { vi: "**Tìm kiếm (1.1.NC1b):** dùng từ khoá chính xác và toán tử: `\"y học hạt nhân\" ứng dụng`, `site:gov.vn điện hạt nhân`, `site:iaea.org food irradiation`, `filetype:pdf`. Lọc theo thời gian (tin mới).", en: "**Search (1.1.NC1b):** use exact keywords and operators: `\"nuclear medicine\" uses`, `site:gov.vn`, `site:iaea.org food irradiation`, `filetype:pdf`. Filter by date (recent news)." },
          { vi: "**Đánh giá (1.2.NC1b):** ai viết (cơ quan nhà nước, tổ chức khoa học, báo, mạng xã hội)? Có số liệu, nguồn, ngày? Bài chỉ nói lợi ích hay chỉ nói tác hại? So sánh ít nhất 2 nguồn.", en: "**Judge (1.2.NC1b):** who wrote it (government, science body, newspaper, social media)? Are there data, sources, a date? Does it show only benefits or only harm? Compare at least 2 sources." },
          { vi: "**Cộng tác (2.4.NC1a):** nhóm dùng một tệp Google Docs hoặc bảng Padlet chung: mỗi bạn một mục (điện năng, y tế, nông nghiệp, chất thải), ghi nguồn, góp ý bằng bình luận.", en: "**Collaborate (2.4.NC1a):** the group shares one Google Doc or Padlet board: each person writes one part (power, medicine, farming, waste), adds sources and comments on others' work." },
          { vi: "**Sản phẩm (3.1.NC1b):** infographic hoặc bài trình chiếu “Nhà máy điện hạt nhân vận hành an toàn như thế nào?” (theo sơ đồ slide 7 và các lớp bảo vệ).", en: "**Product (3.1.NC1b):** an infographic or slides: “How does a nuclear power plant run safely?” (use the diagram on slide 7 and the layers of protection)." }
        ], so: true },
        { p: { vi: "Không có mạng trong lớp: thầy phát sẵn 2–3 đoạn trích (một bài báo, một tài liệu khoa học, một bài mạng xã hội) để nhóm đánh giá; phần tìm kiếm làm ở nhà.", en: "No internet in class: the teacher gives out 2–3 printed extracts (a news article, a science text, a social media post) for groups to judge; do the searching at home." } }
      ],
      giang: [
        ["Use exact keywords and the site operator to find reliable pages.", "Dùng từ khoá chính xác và toán tử site để tìm trang đáng tin cậy."],
        ["Always compare two or more sources.", "Luôn so sánh hai nguồn trở lên."],
        ["Write your report together in one shared document.", "Cùng viết báo cáo trong một tài liệu chung."]
      ],
      hoiGV: [["A post says “nuclear power is 100% safe”. Is it objective?", "Một bài đăng viết “điện hạt nhân an toàn 100%”. Có khách quan không?", "No, no technology is 100% safe; look for data (không, cần số liệu)."]],
      lenh: [["Share the link to your group document with me.", "Chia sẻ đường dẫn tài liệu nhóm cho thầy/cô."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["source", "/sɔːs/", "nguồn"], ["shared document", "/ʃeəd ˈdɒkjumənt/", "tài liệu chung"]],
      meo: "Hoạt động năng lực số 1.1.NC1b, 1.2.NC1b, 2.4.NC1a, 3.1.NC1b (Phụ lục I/III), không có trong PowerPoint. Toán tử site:, filetype: dùng được trên Google. Học sinh không cần mở liên kết trong lớp."
    },

    /* ===== 16. AI ===== */
    {
      phut: 6,
      hd: { vi: "AI trong bài học", en: "AI in this lesson" },
      tieu: { vi: "AI trong nhà máy điện hạt nhân: giúp gì, ai quyết định?", en: "AI in nuclear power plants: how it helps, who decides?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Ứng dụng AI", en: "AI use" }, { vi: "Lợi ích", en: "Benefit" }, { vi: "Cần cân nhắc", en: "Think about" }],
          hang: [
            [{ vi: "Bảo trì dự đoán: cảm biến rung, nhiệt độ, áp suất → AI dự báo thiết bị sắp hỏng", en: "Predictive maintenance: vibration, temperature and pressure sensors → AI predicts failures" }, { vi: "Sửa trước khi hỏng, ít dừng lò, an toàn hơn", en: "Repair before failure, fewer shutdowns, safer" }, { vi: "Dữ liệu sai → cảnh báo sai; kĩ sư phải kiểm tra", en: "Bad data → false alarms; engineers must check" }],
            [{ vi: "Rô-bốt + AI ở vùng phóng xạ cao, phân loại chất thải", en: "Robots with AI in high-radiation areas, sorting waste" }, { vi: "Giảm liều chiếu cho công nhân", en: "Less radiation dose for workers" }, { vi: "Chi phí, điện năng của hệ thống AI; độ tin cậy lâu dài", en: "Cost and energy use of the AI; long-term reliability" }],
            [{ vi: "AI quản lí lưới điện: dự báo nhu cầu, phối hợp điện hạt nhân với điện mặt trời, gió", en: "AI grid management: forecasting demand, mixing nuclear with solar and wind power" }, { vi: "Giảm điện than, giảm CO₂", en: "Less coal power, less CO₂" }, { vi: "AI đề xuất, con người (nhà quản lí, cộng đồng) quyết định chiến lược", en: "AI suggests; people (managers, the community) decide the strategy" }]
          ]
        } },
        { p: { vi: "**NLa – lấy con người làm trung tâm:** AI chỉ hỗ trợ. Quyết định về an toàn và chiến lược khí hậu thuộc về con người; giải pháp phải giúp mọi người, kể cả vùng sâu, vùng xa, được dùng điện sạch, ổn định, giá hợp lí.", en: "**NLa – human-centred:** AI only supports. Decisions on safety and climate strategy belong to people; solutions should help everyone, including remote areas, get clean, steady and affordable electricity." } },
        { p: { vi: "**NLc – đánh giá:** hiệu quả (giảm sự cố, giảm liều chiếu?) và bền vững (tiết kiệm năng lượng, chi phí, có kiểm chứng được không?).", en: "**NLc – judge:** is it effective (fewer faults, lower doses?) and sustainable (saves energy and money, can it be checked?)." } }
      ],
      giang: [
        ["Sensors and AI can find a problem before a machine breaks.", "Cảm biến và AI có thể phát hiện sự cố trước khi máy hỏng."],
        ["Robots can work where the radiation is too strong for people.", "Rô-bốt có thể làm việc ở nơi phóng xạ quá mạnh với con người."],
        ["But AI only gives advice. People make the final decision.", "Nhưng AI chỉ đưa lời khuyên. Con người quyết định cuối cùng."]
      ],
      hoiGV: [
        ["Should AI be allowed to restart a reactor by itself?", "Có nên để AI tự khởi động lại lò phản ứng không?", "No; it can shut down for safety, but people decide to restart (không; có thể tự dừng để an toàn, khởi động lại do con người quyết)."],
        ["How can AI help fight climate change?", "AI giúp ứng phó biến đổi khí hậu thế nào?", "Better planning, less coal, less waste of energy (lập kế hoạch tốt, giảm than, giảm lãng phí)."]
      ],
      lenh: [["Each group chooses one AI use and judges it in two sentences.", "Mỗi nhóm chọn một ứng dụng AI và đánh giá trong hai câu."]],
      tu: [["predictive maintenance", "/prɪˈdɪktɪv ˈmeɪntənəns/", "bảo trì dự đoán"], ["power grid", "/ˈpaʊə ɡrɪd/", "lưới điện"], ["human-centred", "/ˌhjuːmən ˈsentəd/", "lấy con người làm trung tâm"]],
      meo: "Hoạt động AI theo Phụ lục I/III: mục tiêu (ảnh hưởng của AI đến vận hành an toàn và phát triển bền vững), khung 3439 NLa, NLc. Không có trong PowerPoint. Các ứng dụng nêu ở mức nguyên tắc, không gắn với nhà máy cụ thể."
    },

    /* ===== 17. Luyện tập: trắc nghiệm ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Luyện tập: trắc nghiệm", en: "Exercises: multiple choice" },
      khoi: [
        { hoi: {
          cau: { vi: "1. Bộ phận chính của nhà máy điện hạt nhân là", en: "1. The main part of a nuclear power plant is the" },
          chon: [{ vi: "tua bin.", en: "turbine." }, { vi: "lò phản ứng hạt nhân.", en: "nuclear reactor." }, { vi: "bình ngưng.", en: "condenser." }, { vi: "máy biến áp.", en: "transformer." }],
          dung: 1,
          giai: { vi: "Lò phản ứng – nơi xảy ra phân hạch dây chuyền có điều khiển.", en: "The reactor – where the controlled chain reaction happens." }
        } },
        { hoi: {
          cau: { vi: "2. Trong lò phản ứng, thanh điều khiển có tác dụng", en: "2. In a reactor, the control rods" },
          chon: [{ vi: "làm chậm neutron.", en: "slow down neutrons." }, { vi: "tạo thêm neutron.", en: "make more neutrons." }, { vi: "hấp thụ bớt neutron để điều chỉnh tốc độ phản ứng.", en: "absorb some neutrons to control the reaction rate." }, { vi: "làm mát tâm lò.", en: "cool the core." }],
          dung: 2,
          giai: { vi: "Thanh điều khiển (boron, cadmium) hấp thụ neutron; chất làm chậm (nước) mới làm chậm neutron.", en: "Control rods (boron, cadmium) absorb neutrons; the moderator (water) slows them down." }
        } },
        { hoi: {
          cau: { vi: "3. Năng lượng toả ra trong phản ứng hạt nhân ở nhà máy điện hạt nhân được chuyển hoá lần lượt thành", en: "3. In a nuclear power plant, the energy from nuclear reactions changes in turn into" },
          chon: [{ vi: "nhiệt năng → cơ năng → điện năng.", en: "thermal → mechanical → electrical energy." }, { vi: "điện năng → nhiệt năng → cơ năng.", en: "electrical → thermal → mechanical energy." }, { vi: "quang năng → điện năng.", en: "light → electrical energy." }, { vi: "hoá năng → điện năng.", en: "chemical → electrical energy." }],
          dung: 0,
          giai: { vi: "Nhiệt làm nước sôi → hơi nước quay tua bin (cơ năng) → máy phát tạo điện năng.", en: "Heat boils water → steam turns the turbine (mechanical) → the generator makes electricity." }
        } }
      ],
      giang: [["Read each question and choose the best answer.", "Đọc từng câu và chọn đáp án đúng nhất."]],
      hoiGV: [["What is the difference between a control rod and a moderator?", "Thanh điều khiển và chất làm chậm khác nhau thế nào?", "Control rods absorb neutrons; the moderator slows them (hấp thụ – làm chậm)."]],
      lenh: [["Show your answer with your fingers.", "Giơ ngón tay chọn đáp án."]],
      tu: [["transformer", "/trænsˈfɔːmə(r)/", "máy biến áp"]],
      meo: "Câu 1, 3 dựa trên các cặp Domino trong PowerPoint của thầy (“bộ phận chính… lò phản ứng”, “năng lượng toả ra… chuyển hoá thành điện năng”); câu 2 theo trang bài học."
    },

    /* ===== 18. Luyện tập: hộp quà ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Exercises", en: "Exercises" },
      tieu: { vi: "Trò chơi: Hộp quà Domino", en: "Game: Domino mystery boxes" },
      khoi: [
        { p: { vi: "Mỗi hộp là một vế Domino – đội em nói vế còn lại.", en: "Each box is half of a domino – your team says the other half." } },
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "“Hệ thống năng lượng hạt nhân có thể hoạt động trong thời gian dài mà…”", en: "“A nuclear power system can run for a long time…”" },
              dap: { vi: "…không cần bổ sung nhiên liệu thường xuyên.", en: "…without refuelling often." } },
            { cau: { vi: "“Nhà máy điện hạt nhân không trực tiếp…”", en: "“A nuclear power plant does not directly…”" },
              dap: { vi: "…phát khí thải gây ô nhiễm môi trường (CO₂, CO).", en: "…give out polluting gases (CO₂, CO)." } },
            { cau: { vi: "“Việc xử lí chất thải hạt nhân đòi hỏi…”", en: "“Treating nuclear waste needs…”" },
              dap: { vi: "…công nghệ phức tạp và chi phí cao.", en: "…complex technology and a high cost." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm.", en: "Lucky box! Your team gets two points." } },
            { cau: { vi: "“Để đưa các đồng vị phóng xạ vào cơ thể, người ta dùng…”", en: "“To put radioactive isotopes into the body, doctors use…”" },
              dap: { vi: "…dược chất phóng xạ (uống hoặc tiêm).", en: "…a radioactive drug (swallowed or injected)." } },
            { cau: { vi: "“Các tế bào ung thư sẽ…”", en: "“Cancer cells will…”" },
              dap: { vi: "…chết khi hấp thụ tia phóng xạ.", en: "…die when they absorb radiation." } },
            { cau: { vi: "Chiếu xạ khoai tây có tác dụng gì?", en: "What does irradiating potatoes do?" },
              chon: ["Chống nảy mầm, bảo quản lâu hơn / stops sprouting, keeps them longer", "Làm khoai phát sáng / makes them glow", "Làm khoai thành chất phóng xạ / makes them radioactive", "Làm khoai to hơn / makes them bigger"], dung: 0,
              dap: { vi: "Chống nảy mầm, kéo dài thời gian bảo quản.", en: "It stops sprouting and keeps them longer." } },
            { cau: { vi: "Đọc to bằng tiếng Anh: “Thanh điều khiển hấp thụ neutron.”", en: "Read aloud in English: “Control rods absorb neutrons.”" },
              dap: { vi: "“Control rods absorb neutrons.”", en: "“Control rods absorb neutrons.”" } }
          ]
        } }
      ],
      giang: [["Choose a box and finish the sentence.", "Chọn một hộp và hoàn thành câu."], ["English answers get two points.", "Trả lời tiếng Anh được hai điểm."]],
      hoiGV: [
        ["Which box do you choose?", "Đội em chọn hộp số mấy?", "Any box; the answers are behind each box (đáp án nằm sau mỗi hộp)."],
        ["Why does a nuclear plant give out no CO₂ while it runs?", "Vì sao nhà máy hạt nhân không thải CO₂ khi vận hành?", "It burns no fuel: the heat comes from fission, not burning (không đốt cháy nhiên liệu, nhiệt đến từ phân hạch)."]
      ],
      lenh: [["You have ten seconds to discuss with your team.", "Các em có mười giây để bàn với đội."]],
      tu: [["refuel", "/ˌriːˈfjuːəl/", "nạp thêm nhiên liệu"], ["absorb", "/əbˈzɔːb/", "hấp thụ"]],
      meo: "Theo PowerPoint của thầy, trò chơi Domino (8 cặp vế câu) → chuyển thành hộp quà vì bộ dựng slide không có trò Domino. Luật gốc ghi nhầm “kiến thức Hoá học”."
    },

    /* ===== 19. Vận dụng ===== */
    {
      phut: 4,
      hd: { vi: "Vận dụng · Application", en: "Application" },
      tieu: { vi: "Vận dụng: tranh biện nhanh", en: "Application: a quick debate" },
      khoi: [
        { p: { vi: "**Chủ đề:** “Năng lượng hạt nhân nên là một phần trong chiến lược phát triển bền vững và ứng phó biến đổi khí hậu.”", en: "**Motion:** “Nuclear energy should be part of the plan for sustainable development and fighting climate change.”" } },
        { ds: [
          { vi: "Nhóm Ủng hộ và nhóm Phản biện, mỗi bên 1 phút; mỗi ý phải có **một dữ kiện vật lí** (CO₂, năng lượng/kg nhiên liệu, chu kì bán rã chất thải, nước làm mát…).", en: "The For team and the Against team speak for 1 minute each; every point needs **one physics fact** (CO₂, energy per kg of fuel, half-life of waste, cooling water…)." },
          { vi: "Cả lớp quay lại giấy nhớ ưu/nhược ở slide khởi động: bổ sung, sửa cho đúng.", en: "The class goes back to the pros and cons notes from the warm-up: add to them and correct them." }
        ] }
      ],
      giang: [
        ["Give your opinion, but support it with a fact.", "Nêu ý kiến, nhưng phải có dữ kiện chứng minh."],
        ["Listen to the other team and answer politely.", "Lắng nghe đội bạn và phản hồi lịch sự."]
      ],
      hoiGV: [["What is your strongest fact?", "Dữ kiện mạnh nhất của đội em là gì?", "e.g. no CO₂ when running; waste lasts a long time (không thải CO₂; chất thải tồn tại lâu)."]],
      lenh: [["For team, you start. You have one minute.", "Đội ủng hộ bắt đầu. Các em có một phút."]],
      tu: [["debate", "/dɪˈbeɪt/", "tranh biện"], ["evidence", "/ˈevɪdəns/", "bằng chứng"], ["in favour of", "/ɪn ˈfeɪvər əv/", "ủng hộ"]],
      meo: "Vận dụng theo yêu cầu năng lực của Phụ lục I (nhận định khách quan về vai trò của năng lượng hạt nhân trong phát triển bền vững và biến đổi khí hậu). Quay lại tình huống khởi động của PowerPoint."
    },

    /* ===== 20. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["nuclear reactor", "lò phản ứng hạt nhân"],
            ["control rod", "thanh điều khiển"],
            ["moderator", "chất làm chậm"],
            ["steam generator", "lò sinh hơi"],
            ["turbine", "tua bin"],
            ["nuclear waste", "chất thải hạt nhân"],
            ["nuclear medicine", "y học hạt nhân"],
            ["radiotherapy", "xạ trị"],
            ["food irradiation", "chiếu xạ thực phẩm"],
            ["isotope tracer", "chất đánh dấu đồng vị"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Match the English and Vietnamese cards.", "Cùng ôn từ mới. Ghép thẻ tiếng Anh với tiếng Việt."]],
      hoiGV: [["Which word means “xạ trị”?", "Từ nào nghĩa là “xạ trị”?", "Radiotherapy."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép, nối"]],
      meo: "Củng cố thuật ngữ của cả bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 21. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học", en: "What we have learnt" },
      khoi: [
        { ghiNho: [
          { vi: "Nhà máy điện hạt nhân: lò phản ứng (phân hạch dây chuyền có điều khiển) → nhiệt → hơi nước → tua bin → máy phát điện. Công suất lớn, ổn định, không thải CO₂ khi vận hành.", en: "Nuclear power plants: reactor (controlled chain reaction) → heat → steam → turbine → generator. Large, steady power and no CO₂ while running." },
          { vi: "Y học hạt nhân: chẩn đoán (dược chất phóng xạ phát γ, chụp ảnh cắt lớp) và điều trị (dược chất phóng xạ, máy xạ trị, dao mổ gamma).", en: "Nuclear medicine: diagnosis (γ-emitting drugs, cross-section pictures) and treatment (radioactive drugs, radiotherapy, the gamma knife)." },
          { vi: "Ứng dụng khác: tạo giống, đánh dấu đồng vị, chiếu xạ bảo quản thực phẩm, kiểm tra khuyết tật, nghiên cứu khoa học.", en: "Other uses: crop breeding, isotope tracers, food irradiation, finding faults in metal, research." },
          { vi: "Thách thức: chất thải hạt nhân tồn tại rất lâu, nguy cơ sự cố, chi phí cao → cần an toàn và quản lí chặt chẽ.", en: "Challenges: long-lived nuclear waste, the risk of accidents, high cost → strict safety and management." }
        ] }
      ],
      giang: [["Let's sum up: power, medicine, other uses and challenges.", "Cùng tổng kết: điện năng, y học, ứng dụng khác và thách thức."]],
      hoiGV: [
        ["Name one benefit and one challenge.", "Nêu một lợi ích và một thách thức.", "No CO₂ / long-lived waste (không CO₂ / chất thải lâu dài)."],
        ["Why must nuclear energy be used only for peaceful purposes?", "Vì sao cần khai thác năng lượng hạt nhân vào mục đích hoà bình?", "It is huge: it can make clean power and save lives, but as weapons it destroys cities and pollutes for a long time (năng lượng rất lớn: dùng hoà bình thì có ích, dùng làm vũ khí thì huỷ diệt, ô nhiễm lâu dài)."]
      ],
      lenh: [["Copy the summary into your notebook.", "Chép phần tổng kết vào vở."]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"]],
      meo: "Theo PowerPoint của thầy, sơ đồ tổng kết “Công nghiệp hạt nhân” (đã tách đúng mục bảo quản thực phẩm và công nghệ sinh học). Câu hỏi 2 ứng với mục “Em có thể” SGK tr.118 (giải thích vì sao cần khai thác năng lượng hạt nhân vào mục đích hoà bình)."
    },

    /* ===== 22. Nhiệm vụ về nhà ===== */
    {
      phut: 1,
      hd: { vi: "Về nhà · Homework", en: "Homework" },
      tieu: { vi: "Nhiệm vụ về nhà", en: "Homework" },
      khoi: [
        { ds: [
          { vi: "Trả lời câu hỏi và bài tập trong SGK, sách bài tập; làm đề luyện tập Bài 24 trên trang.", en: "Answer the textbook and workbook questions; do the Lesson 24 practice test on the website." },
          { vi: "Tìm hiểu một sự cố rò rỉ hạt nhân trong thực tế: nguyên nhân, hậu quả, bài học an toàn (ghi rõ ít nhất 2 nguồn).", en: "Research one real nuclear accident: cause, effects and safety lessons (give at least 2 sources)." },
          { vi: "**Báo cáo nhóm (2.4.NC1a, 1.1, 1.2.NC1b):** hoàn thành tài liệu chung “Vai trò của năng lượng hạt nhân với biến đổi khí hậu”; **3.1.NC1b:** infographic vận hành an toàn.", en: "**Group report (2.4.NC1a, 1.1, 1.2.NC1b):** finish the shared document “Nuclear energy and climate change”; **3.1.NC1b:** the safe-operation infographic." },
          { vi: "Ôn tập Bài 21–24, chuẩn bị Bài 25. Bài tập về vật lí hạt nhân.", en: "Review Lessons 21–24 and prepare Lesson 25. Problems on nuclear physics." }
        ], so: true }
      ],
      giang: [["For homework, research a real accident and finish your group report.", "Bài về nhà: tìm hiểu một sự cố thực tế và hoàn thành báo cáo nhóm."], ["Next time we will solve problems on nuclear physics.", "Buổi sau chúng ta giải bài tập vật lí hạt nhân."]],
      hoiGV: [["Which lessons should you review?", "Các em cần ôn những bài nào?", "Lessons 21 to 24 (Bài 21 đến 24)."]],
      lenh: [["Submit your report before the next lesson.", "Nộp báo cáo trước buổi học sau."]],
      tu: [["research", "/rɪˈsɜːtʃ/", "tìm hiểu, nghiên cứu"], ["problem", "/ˈprɒbləm/", "bài toán, bài tập"]],
      meo: "Theo PowerPoint của thầy, “Nhiệm vụ về nhà” (SGK, SBT; tìm hiểu các vụ rò rỉ hạt nhân; chuẩn bị bài sau); thêm sản phẩm năng lực số theo Phụ lục I/III."
    },

    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 25. Bài tập về vật lí hạt nhân.", en: "See you in Lesson 25. Problems on nuclear physics." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
