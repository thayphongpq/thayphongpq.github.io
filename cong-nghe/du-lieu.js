/* Công nghệ (định hướng công nghiệp) lớp 10, 11, 12 – khung bài theo chương trình GDPT 2018.
   Mỗi bài: so, ten, y (ý chính, mỗi ý một slide), hoi ([câu hỏi, đáp án]), mp (mô phỏng của trang, nếu có).
   Nội dung do Góc Lý Tin tự soạn, không ghi tên bộ sách. */
const CONG_NGHE = {
"10": { ten: "Công nghệ 10 – Thiết kế và công nghệ", chuong: [
 { ten: "Chương I. Đại cương về công nghệ", bai: [
  { so: 1, ten: "Công nghệ và đời sống", y: [
    "Khoa học khám phá bản chất, quy luật của tự nhiên và xã hội; kĩ thuật ứng dụng khoa học để giải quyết vấn đề thực tiễn; công nghệ là giải pháp, quy trình, bí quyết để biến đổi nguồn lực thành sản phẩm.",
    "Khoa học, kĩ thuật và công nghệ gắn bó chặt chẽ: khoa học là cơ sở của kĩ thuật, kĩ thuật và công nghệ tạo công cụ mới giúp khoa học phát triển.",
    "Công nghệ tác động tích cực: nâng cao năng suất, chất lượng cuộc sống, sức khoẻ, giao thông, thông tin liên lạc.",
    "Công nghệ cũng có mặt trái: ô nhiễm môi trường, cạn kiệt tài nguyên, rác thải điện tử, mất việc làm do tự động hoá."
  ], hoi: [["Chiếc điện thoại thông minh là sản phẩm của khoa học, kĩ thuật hay công nghệ?", "Là sản phẩm công nghệ: dựa trên hiểu biết khoa học (điện từ, bán dẫn), được kĩ thuật thiết kế và công nghệ chế tạo hàng loạt."], ["Nêu một tác động tiêu cực của công nghệ tới môi trường.", "Ví dụ: khí thải động cơ đốt trong gây ô nhiễm không khí; rác thải điện tử chứa kim loại nặng."]] },
  { so: 2, ten: "Hệ thống kĩ thuật", y: [
    "Hệ thống kĩ thuật gồm các phần tử liên kết với nhau để thực hiện một nhiệm vụ nhất định.",
    "Cấu trúc chung: đầu vào → bộ phận xử lí → đầu ra; có thể có bộ phận điều khiển.",
    "Hệ thống kĩ thuật mạch hở: không có tín hiệu phản hồi; mạch kín: có phản hồi từ đầu ra về để điều chỉnh (ví dụ bàn là có rơ le nhiệt).",
    "Ví dụ: hệ thống truyền động bánh răng, hệ thống điều hoà nhiệt độ, hệ thống đèn giao thông."
  ], hoi: [["Bàn là tự ngắt khi đủ nóng là hệ thống mạch hở hay mạch kín? Vì sao?", "Mạch kín, vì nhiệt độ đầu ra được cảm biến (rơ le nhiệt) phản hồi về để đóng, ngắt điện."], ["Trong quạt điện, đầu vào và đầu ra là gì?", "Đầu vào là điện năng; đầu ra là cơ năng làm cánh quạt quay tạo gió."]] },
  { so: 3, ten: "Công nghệ phổ biến", y: [
    "Công nghệ luyện kim (kim loại đen, kim loại màu), công nghệ đúc, gia công cắt gọt, gia công áp lực.",
    "Công nghệ hàn: nối các chi tiết kim loại bằng cách nung nóng chỗ nối đến trạng thái chảy hoặc dẻo.",
    "Công nghệ sản xuất điện năng: nhiệt điện, thuỷ điện, điện hạt nhân, điện gió, điện mặt trời.",
    "Công nghệ điện – quang (đèn LED, pin quang điện) và công nghệ điện – cơ (động cơ điện biến điện năng thành cơ năng)."
  ], hoi: [["Nhà máy thuỷ điện biến đổi năng lượng như thế nào?", "Thế năng của nước → động năng dòng nước → cơ năng tuabin → điện năng ở máy phát."], ["Đúc là gì?", "Rót kim loại lỏng vào khuôn, để nguội đông đặc được vật đúc có hình dạng của lòng khuôn."]] },
  { so: 4, ten: "Một số công nghệ mới", y: [
    "Công nghệ nano: tạo, xử lí vật liệu ở kích thước nanomet (1 nm = 10⁻⁹ m).",
    "Công nghệ CAD/CAM/CNC: thiết kế và gia công bằng máy tính điều khiển số.",
    "Công nghệ in 3D: tạo vật thể bằng cách đắp từng lớp vật liệu theo mô hình số.",
    "Công nghệ năng lượng tái tạo, Internet vạn vật (IoT), trí tuệ nhân tạo (AI), robot thông minh."
  ], hoi: [["In 3D khác gia công cắt gọt ở điểm nào?", "In 3D đắp dần vật liệu (gia công bồi đắp), còn cắt gọt bóc bớt vật liệu khỏi phôi."], ["Kể tên một ứng dụng của IoT trong gia đình.", "Ví dụ: ổ cắm thông minh điều khiển qua điện thoại, camera giám sát, tưới cây tự động."]] },
  { so: 5, ten: "Đánh giá công nghệ", y: [
    "Đánh giá công nghệ là đưa ra nhận định về công nghệ dựa trên các tiêu chí để lựa chọn, sử dụng phù hợp.",
    "Tiêu chí đánh giá: hiệu quả (năng suất, chất lượng), độ tin cậy, kinh tế (chi phí), môi trường.",
    "Đánh giá sản phẩm công nghệ: cấu tạo, tính năng, độ bền, thẩm mĩ, giá thành, an toàn.",
    "Đánh giá giúp người dùng chọn mua đúng sản phẩm và giúp nhà sản xuất cải tiến."
  ], hoi: [["Nêu bốn tiêu chí đánh giá công nghệ.", "Hiệu quả, độ tin cậy, kinh tế, môi trường."], ["Khi chọn mua quạt điện, em đánh giá theo những tiêu chí nào?", "Công suất, lưu lượng gió, độ ồn, tiết kiệm điện, độ bền, an toàn, giá thành."]] },
  { so: 6, ten: "Cách mạng công nghiệp", y: [
    "Lần thứ nhất (cuối thế kỉ XVIII): cơ giới hoá bằng máy hơi nước.",
    "Lần thứ hai (cuối thế kỉ XIX – đầu XX): điện năng và dây chuyền sản xuất hàng loạt.",
    "Lần thứ ba (từ những năm 1960–1970): điện tử, máy tính, tự động hoá sản xuất.",
    "Lần thứ tư (đầu thế kỉ XXI): kết nối thực – số, IoT, AI, dữ liệu lớn, robot."
  ], hoi: [["Đặc trưng của cách mạng công nghiệp lần thứ hai là gì?", "Sử dụng điện năng và dây chuyền sản xuất hàng loạt."], ["Vì sao nói cách mạng công nghiệp lần thứ tư là kết nối thực – số?", "Vì các thiết bị, máy móc được kết nối Internet, thu thập dữ liệu và điều khiển thông minh bằng AI."]] },
  { so: 7, ten: "Ngành nghề kĩ thuật, công nghệ", y: [
    "Nhóm nghề kĩ thuật, công nghệ: kĩ sư cơ khí, điện, điện tử, xây dựng; kĩ thuật viên; thợ vận hành.",
    "Yêu cầu chung: sức khoẻ tốt, tư duy logic, cẩn thận, tuân thủ an toàn lao động, yêu thích kĩ thuật.",
    "Kĩ sư thường thiết kế, tính toán, giám sát; kĩ thuật viên lắp đặt, vận hành, bảo dưỡng.",
    "Thị trường lao động cần nhiều nhân lực kĩ thuật có kĩ năng số và ngoại ngữ."
  ], hoi: [["Kĩ sư và kĩ thuật viên khác nhau thế nào về công việc?", "Kĩ sư chủ yếu thiết kế, tính toán, quản lí; kĩ thuật viên trực tiếp lắp đặt, vận hành, sửa chữa."], ["Nêu hai phẩm chất cần có của người làm nghề kĩ thuật.", "Cẩn thận, tuân thủ an toàn lao động; tư duy logic, kiên trì."]] }
 ] },
 { ten: "Chương II. Vẽ kĩ thuật", bai: [
  { so: 8, ten: "Bản vẽ kĩ thuật và tiêu chuẩn trình bày bản vẽ kĩ thuật", y: [
    "Bản vẽ kĩ thuật trình bày thông tin kĩ thuật của sản phẩm dưới dạng hình vẽ và kí hiệu theo quy tắc thống nhất.",
    "Khổ giấy: A0 (1189 × 841 mm), A1, A2, A3, A4 (297 × 210 mm); mỗi khổ nhỏ bằng một nửa khổ lớn liền trước.",
    "Tỉ lệ: thu nhỏ (1 : 2, 1 : 5…), nguyên hình (1 : 1), phóng to (2 : 1, 5 : 1…).",
    "Nét vẽ: liền đậm (cạnh thấy), liền mảnh (kích thước), nét đứt (cạnh khuất), gạch chấm mảnh (trục, tâm).",
    "Ghi kích thước: đường kích thước, đường gióng, chữ số kích thước (đơn vị mm, không ghi đơn vị)."
  ], hoi: [["Khổ A4 có kích thước bao nhiêu?", "297 mm × 210 mm."], ["Cạnh khuất được vẽ bằng nét gì?", "Nét đứt mảnh."]] },
  { so: 9, ten: "Hình chiếu vuông góc", y: [
    "Phép chiếu vuông góc: các tia chiếu vuông góc với mặt phẳng hình chiếu.",
    "Ba hình chiếu: chiếu đứng (nhìn từ trước), chiếu bằng (nhìn từ trên), chiếu cạnh (nhìn từ trái).",
    "Theo phương pháp chiếu góc thứ nhất: hình chiếu bằng đặt dưới hình chiếu đứng, hình chiếu cạnh đặt bên phải hình chiếu đứng.",
    "Các hình chiếu phải đúng quan hệ: dóng thẳng hàng, cùng tỉ lệ."
  ], hoi: [["Hình chiếu cạnh đặt ở đâu so với hình chiếu đứng (PP góc thứ nhất)?", "Bên phải hình chiếu đứng."], ["Hình chiếu bằng có hướng chiếu nào?", "Từ trên xuống."]], mp: "cn10-hinh-chieu" },
  { so: 10, ten: "Hình cắt và mặt cắt", y: [
    "Mặt cắt: hình biểu diễn phần vật thể nằm trên mặt phẳng cắt.",
    "Hình cắt: hình biểu diễn mặt cắt và phần vật thể phía sau mặt phẳng cắt.",
    "Hình cắt toàn bộ, hình cắt một nửa (vật đối xứng), hình cắt cục bộ.",
    "Mặt cắt được kẻ gạch gạch bằng nét liền mảnh, nghiêng 45°."
  ], hoi: [["Hình cắt khác mặt cắt thế nào?", "Hình cắt vẽ cả mặt cắt và phần vật thể phía sau mặt phẳng cắt; mặt cắt chỉ vẽ phần nằm trên mặt phẳng cắt."], ["Hình cắt một nửa dùng cho vật như thế nào?", "Vật thể đối xứng."]] },
  { so: 11, ten: "Hình chiếu trục đo", y: [
    "Hình chiếu trục đo là hình biểu diễn ba chiều của vật, vẽ bằng phép chiếu song song.",
    "Hình chiếu trục đo vuông góc đều: góc giữa các trục 120°, hệ số biến dạng p = q = r = 1.",
    "Hình chiếu trục đo xiên góc cân: X'O'Z' = 90°, X'O'Y' = Y'O'Z' = 135°, p = r = 1, q = 0,5.",
    "Cách vẽ: vẽ hệ trục → vẽ khối bao → vẽ các phần tử → tô đậm cạnh thấy."
  ], hoi: [["Hệ số biến dạng của hình chiếu trục đo xiên góc cân trên trục O'Y' bằng bao nhiêu?", "q = 0,5."], ["Góc giữa các trục đo trong hình chiếu trục đo vuông góc đều?", "120°."]], mp: "cn10-hinh-chieu" },
  { so: 12, ten: "Hình chiếu phối cảnh", y: [
    "Hình chiếu phối cảnh dùng phép chiếu xuyên tâm, tạo cảm giác xa gần như mắt nhìn.",
    "Các yếu tố: mặt tranh, mặt phẳng vật thể, đường chân trời (ngang tầm mắt), điểm tụ.",
    "Phối cảnh một điểm tụ: mặt tranh song song với một mặt của vật.",
    "Phối cảnh hai điểm tụ: mặt tranh không song song với mặt nào của vật; hay dùng trong bản vẽ kiến trúc."
  ], hoi: [["Hình chiếu phối cảnh dùng phép chiếu nào?", "Phép chiếu xuyên tâm."], ["Đường chân trời nằm ở đâu?", "Ngang tầm mắt người quan sát."]] },
  { so: 13, ten: "Biểu diễn quy ước ren", y: [
    "Ren là đường xoắn ốc trên mặt trụ hoặc côn, dùng để ghép nối hoặc truyền động.",
    "Ren ngoài (trục): đường đỉnh ren vẽ nét liền đậm, đường chân ren vẽ nét liền mảnh.",
    "Ren trong (lỗ) ở hình cắt: đường đỉnh ren liền đậm, đường chân ren liền mảnh; đường giới hạn ren liền đậm.",
    "Kí hiệu ren hệ mét: M + đường kính danh nghĩa × bước ren, ví dụ M20 × 1; ren trái ghi LH."
  ], hoi: [["M16 × 1,5 cho biết gì?", "Ren hệ mét, đường kính danh nghĩa 16 mm, bước ren 1,5 mm."], ["Đường chân ren của ren ngoài vẽ bằng nét gì?", "Nét liền mảnh."]] },
  { so: 14, ten: "Bản vẽ cơ khí", y: [
    "Bản vẽ chi tiết gồm: hình biểu diễn, kích thước, yêu cầu kĩ thuật, khung tên.",
    "Đọc bản vẽ chi tiết: khung tên → hình biểu diễn → kích thước → yêu cầu kĩ thuật → tổng hợp.",
    "Bản vẽ lắp thể hiện hình dạng, vị trí tương quan các chi tiết của sản phẩm; có bảng kê.",
    "Đọc bản vẽ lắp: khung tên → bảng kê → hình biểu diễn → kích thước → phân tích chi tiết → tổng hợp."
  ], hoi: [["Bản vẽ lắp có thêm nội dung nào mà bản vẽ chi tiết không có?", "Bảng kê các chi tiết."], ["Bước đầu tiên khi đọc bản vẽ chi tiết?", "Đọc khung tên."]] },
  { so: 15, ten: "Bản vẽ xây dựng", y: [
    "Bản vẽ xây dựng gồm bản vẽ mặt bằng tổng thể, bản vẽ nhà, bản vẽ kết cấu…",
    "Bản vẽ nhà có: mặt bằng (hình cắt bằng), mặt đứng, mặt cắt.",
    "Kí hiệu quy ước: cửa đi, cửa sổ, cầu thang, thiết bị vệ sinh.",
    "Đọc bản vẽ nhà: khung tên → hình biểu diễn → kích thước → các bộ phận."
  ], hoi: [["Mặt bằng của ngôi nhà là hình cắt gì?", "Hình cắt bằng, mặt phẳng cắt nằm ngang đi qua cửa sổ."], ["Kể ba hình biểu diễn chính của bản vẽ nhà.", "Mặt bằng, mặt đứng, mặt cắt."]] },
  { so: 16, ten: "Vẽ kĩ thuật với sự trợ giúp của máy tính", y: [
    "CAD (Computer Aided Design): thiết kế, vẽ kĩ thuật có máy tính trợ giúp.",
    "Ưu điểm: nhanh, chính xác, dễ sửa, lưu trữ và chia sẻ thuận tiện, dựng mô hình 3D.",
    "Một số phần mềm: AutoCAD, SolidWorks, Inventor, Fusion 360, FreeCAD.",
    "Quy trình: lập bản vẽ 2D hoặc dựng mô hình 3D → xuất bản vẽ → in hoặc chuyển sang gia công CNC, in 3D."
  ], hoi: [["CAD là viết tắt của gì?", "Computer Aided Design – thiết kế có máy tính trợ giúp."], ["Nêu hai ưu điểm của vẽ bằng máy tính.", "Chính xác, dễ chỉnh sửa, lưu trữ và chia sẻ nhanh."]] }
 ] },
 { ten: "Chương III. Thiết kế kĩ thuật", bai: [
  { so: 17, ten: "Khái quát về thiết kế kĩ thuật", y: [
    "Thiết kế kĩ thuật là quá trình tạo ra giải pháp (sản phẩm, quy trình) đáp ứng nhu cầu.",
    "Mục đích: tạo sản phẩm mới, cải tiến sản phẩm cũ, nâng cao chất lượng, giảm giá thành.",
    "Vai trò: quyết định chất lượng, giá thành, tính cạnh tranh của sản phẩm.",
    "Nghề liên quan: kĩ sư thiết kế cơ khí, điện, kiến trúc sư, nhà thiết kế công nghiệp."
  ], hoi: [["Nêu một mục đích của thiết kế kĩ thuật.", "Tạo sản phẩm mới hoặc cải tiến sản phẩm đã có."], ["Vì sao thiết kế quyết định giá thành sản phẩm?", "Vì vật liệu, cấu tạo, cách gia công đều được chọn ở khâu thiết kế."]] },
  { so: 18, ten: "Quy trình thiết kế kĩ thuật", y: [
    "Bước 1: Xác định vấn đề, xây dựng tiêu chí.",
    "Bước 2: Tìm hiểu tổng quan, đề xuất và lựa chọn giải pháp.",
    "Bước 3: Xây dựng nguyên mẫu (mô hình).",
    "Bước 4: Thử nghiệm, đánh giá.",
    "Bước 5: Lập hồ sơ kĩ thuật; quy trình có thể lặp lại để cải tiến."
  ], hoi: [["Bước nào tạo ra mô hình để thử?", "Bước xây dựng nguyên mẫu."], ["Nếu nguyên mẫu chưa đạt tiêu chí thì làm gì?", "Quay lại các bước trước để điều chỉnh giải pháp rồi thử lại."]] },
  { so: 19, ten: "Những yếu tố ảnh hưởng đến thiết kế kĩ thuật", y: [
    "Yếu tố sản phẩm: thẩm mĩ, nhân trắc (kích thước cơ thể người dùng), an toàn, năng lượng, vòng đời.",
    "Yếu tố nguồn lực: tài chính, vật liệu, công nghệ, nhân lực.",
    "Yếu tố môi trường, pháp luật, văn hoá của nơi sử dụng.",
    "Thiết kế tốt cân bằng các yếu tố để sản phẩm hữu ích và bền vững."
  ], hoi: [["Yếu tố nhân trắc là gì?", "Kích thước, tư thế cơ thể người dùng, để sản phẩm vừa vặn, dễ dùng."], ["Nêu một yếu tố nguồn lực.", "Tài chính, vật liệu, công nghệ hoặc nhân lực."]] },
  { so: 20, ten: "Nguyên tắc thiết kế kĩ thuật", y: [
    "Nguyên tắc đơn giản hoá: giảm số chi tiết, dễ chế tạo, dễ dùng.",
    "Nguyên tắc tối ưu: đạt chức năng với chi phí, vật liệu, năng lượng hợp lí nhất.",
    "Nguyên tắc tiêu chuẩn hoá, thống nhất hoá: dùng chi tiết tiêu chuẩn để dễ thay thế.",
    "Nguyên tắc bảo vệ môi trường và an toàn cho người dùng."
  ], hoi: [["Vì sao nên dùng bu lông, đai ốc tiêu chuẩn?", "Dễ mua, dễ thay thế, giảm chi phí (nguyên tắc tiêu chuẩn hoá)."], ["Nêu ví dụ về nguyên tắc đơn giản hoá.", "Ghế nhựa đúc liền khối thay cho ghế nhiều chi tiết ghép."]] },
  { so: 21, ten: "Phương pháp, phương tiện hỗ trợ thiết kế kĩ thuật", y: [
    "Phương pháp: động não, sơ đồ tư duy, phân tích sản phẩm cùng loại, mô phỏng trên máy tính.",
    "Phương tiện: dụng cụ vẽ, máy tính với phần mềm CAD, máy in 3D, dụng cụ đo.",
    "Mô hình hoá giúp kiểm tra ý tưởng trước khi chế tạo thật.",
    "Dự án: thiết kế một sản phẩm đơn giản theo đúng quy trình thiết kế kĩ thuật."
  ], hoi: [["Kể một phương pháp tìm ý tưởng thiết kế.", "Động não hoặc sơ đồ tư duy."], ["Máy in 3D hỗ trợ thiết kế như thế nào?", "Tạo nhanh nguyên mẫu để thử nghiệm."]] }
 ] }
] },
"11": { ten: "Công nghệ 11 – Công nghệ cơ khí", chuong: [
 { ten: "Chương I. Giới thiệu chung về cơ khí chế tạo", bai: [
  { so: 1, ten: "Khái quát về cơ khí chế tạo", y: [
    "Cơ khí chế tạo tạo ra máy móc, thiết bị, chi tiết cho các ngành kinh tế.",
    "Vai trò: cung cấp công cụ sản xuất, phục vụ đời sống, thúc đẩy công nghiệp hoá.",
    "Quy trình chế tạo cơ khí: thiết kế → chế tạo phôi → gia công → xử lí, lắp ráp → kiểm tra.",
    "Triển vọng: gắn với tự động hoá, CNC, robot, in 3D."
  ], hoi: [["Nêu các bước của quy trình chế tạo cơ khí.", "Thiết kế, chế tạo phôi, gia công, xử lí và lắp ráp, kiểm tra."], ["Vì sao cơ khí chế tạo được gọi là ngành “xương sống” của công nghiệp?", "Vì tạo ra máy móc, thiết bị cho mọi ngành sản xuất."]] },
  { so: 2, ten: "Ngành nghề trong lĩnh vực cơ khí chế tạo", y: [
    "Kĩ sư cơ khí: thiết kế, tính toán, giám sát chế tạo máy.",
    "Kĩ thuật viên, thợ gia công: vận hành máy tiện, phay, hàn, CNC.",
    "Thợ lắp ráp, bảo trì máy móc, kiểm tra chất lượng.",
    "Yêu cầu: sức khoẻ, cẩn thận, đọc được bản vẽ, tuân thủ an toàn lao động."
  ], hoi: [["Người vận hành máy CNC thuộc nhóm nghề nào?", "Kĩ thuật viên, thợ gia công cơ khí."], ["Nêu một yêu cầu đối với người làm nghề cơ khí.", "Đọc được bản vẽ kĩ thuật, tuân thủ an toàn lao động."]] }
 ] },
 { ten: "Chương II. Vật liệu cơ khí", bai: [
  { so: 3, ten: "Tổng quan về vật liệu cơ khí", y: [
    "Vật liệu cơ khí gồm: kim loại và hợp kim, phi kim loại (chất dẻo, cao su, gốm), vật liệu composite.",
    "Tính chất cơ học: độ bền, độ cứng, độ dẻo, độ dai.",
    "Tính chất vật lí (khối lượng riêng, nhiệt độ nóng chảy, tính dẫn điện, dẫn nhiệt), tính chất hoá học (chống ăn mòn).",
    "Tính công nghệ: khả năng đúc, hàn, rèn, cắt gọt."
  ], hoi: [["Độ cứng là gì?", "Khả năng chống lại biến dạng dẻo cục bộ khi có vật khác ấn vào bề mặt."], ["Kể ba nhóm vật liệu cơ khí.", "Kim loại và hợp kim; phi kim loại; composite."]] },
  { so: 4, ten: "Vật liệu kim loại và hợp kim", y: [
    "Gang: hợp kim sắt – cacbon với hàm lượng cacbon trên 2,14 %; cứng, giòn, đúc tốt.",
    "Thép: hợp kim sắt – cacbon với hàm lượng cacbon dưới 2,14 %; bền, dẻo hơn gang.",
    "Kim loại màu: nhôm (nhẹ, dẫn điện tốt), đồng (dẫn điện, dẫn nhiệt rất tốt) và hợp kim của chúng.",
    "Ứng dụng: thép làm khung, trục; gang làm vỏ máy; đồng làm dây điện; nhôm làm vỏ máy bay."
  ], hoi: [["Ranh giới hàm lượng cacbon giữa gang và thép?", "2,14 %."], ["Vì sao dây điện thường làm bằng đồng?", "Đồng dẫn điện rất tốt, dẻo, dễ kéo sợi."]] },
  { so: 5, ten: "Vật liệu phi kim loại", y: [
    "Chất dẻo nhiệt: nóng chảy khi nung, tái chế được (PE, PP, PVC).",
    "Chất dẻo nhiệt rắn: hoá rắn sau khi gia nhiệt, không nóng chảy lại (nhựa bakelit, epoxy).",
    "Cao su: đàn hồi, cách điện, giảm chấn (lốp xe, gioăng).",
    "Gốm kĩ thuật: cứng, chịu nhiệt, cách điện (dao cắt, sứ cách điện)."
  ], hoi: [["Chất dẻo nào tái chế được?", "Chất dẻo nhiệt."], ["Nêu một ứng dụng của gốm kĩ thuật.", "Sứ cách điện hoặc mảnh dao cắt."]] },
  { so: 6, ten: "Vật liệu mới", y: [
    "Vật liệu nano: cấu trúc kích thước nanomet, có tính chất đặc biệt.",
    "Vật liệu composite: kết hợp vật liệu nền và vật liệu cốt (sợi thuỷ tinh, sợi carbon) để tăng độ bền, giảm khối lượng.",
    "Vật liệu thông minh: hợp kim nhớ hình, vật liệu áp điện.",
    "Ứng dụng: hàng không, ô tô, y tế, thể thao (vợt, khung xe đạp carbon)."
  ], hoi: [["Composite gồm những thành phần nào?", "Vật liệu nền và vật liệu cốt."], ["Vợt pickleball mặt carbon dùng loại vật liệu gì?", "Vật liệu composite sợi carbon."]] }
 ] },
 { ten: "Chương III. Các phương pháp gia công cơ khí", bai: [
  { so: 7, ten: "Khái quát về gia công cơ khí", y: [
    "Gia công cơ khí biến phôi thành chi tiết có hình dạng, kích thước, độ chính xác theo yêu cầu.",
    "Gia công không phoi: đúc, gia công áp lực (rèn, dập, cán, kéo), hàn.",
    "Gia công có phoi (cắt gọt): tiện, phay, khoan, bào, mài.",
    "Phôi là vật liệu ban đầu chưa gia công hoặc đã qua gia công sơ bộ."
  ], hoi: [["Kể hai phương pháp gia công không phoi.", "Đúc, rèn (gia công áp lực) hoặc hàn."], ["Tiện thuộc loại gia công nào?", "Gia công cắt gọt (có phoi)."]] },
  { so: 8, ten: "Một số phương pháp gia công cơ khí", y: [
    "Đúc trong khuôn cát: làm mẫu → làm khuôn → nấu chảy kim loại → rót khuôn → lấy vật đúc.",
    "Rèn, dập: dùng ngoại lực làm kim loại biến dạng dẻo; không làm thay đổi khối lượng vật liệu.",
    "Hàn hồ quang tay: nhiệt hồ quang điện làm nóng chảy que hàn và mép chi tiết.",
    "Tiện: phôi quay tròn, dao tịnh tiến; gia công mặt trụ, mặt côn, ren. Phay: dao quay, phôi tịnh tiến."
  ], hoi: [["Khi tiện, chuyển động chính là chuyển động nào?", "Chuyển động quay tròn của phôi."], ["Hàn hồ quang dùng nguồn nhiệt nào?", "Nhiệt của hồ quang điện."]], mp: "cn11-may-tien" },
  { so: 9, ten: "Quy trình công nghệ gia công chi tiết", y: [
    "Quy trình công nghệ: các bước gia công theo thứ tự để tạo ra chi tiết.",
    "Các bước: nghiên cứu bản vẽ → chọn phôi → lập quy trình (nguyên công) → gia công → kiểm tra.",
    "Lập quy trình gia công một chi tiết đơn giản, ví dụ trục bậc: cắt phôi, tiện mặt đầu, tiện trụ, vát mép.",
    "Kiểm tra kích thước bằng thước cặp, panme."
  ], hoi: [["Bước đầu tiên trong quy trình gia công chi tiết?", "Nghiên cứu bản vẽ chi tiết."], ["Dụng cụ đo đường kính trục chính xác đến 0,01 mm?", "Panme."]] }
 ] },
 { ten: "Chương IV. Sản xuất cơ khí", bai: [
  { so: 11, ten: "Quá trình sản xuất cơ khí", y: [
    "Sản xuất cơ khí gồm: chuẩn bị, chế tạo phôi, gia công chi tiết, lắp ráp, kiểm tra, đóng gói.",
    "Sản xuất đơn chiếc, hàng loạt, hàng khối.",
    "Quản lí chất lượng trong từng công đoạn.",
    "Tổ chức sản xuất hợp lí giúp tăng năng suất, giảm giá thành."
  ], hoi: [["Kể ba dạng sản xuất cơ khí.", "Đơn chiếc, hàng loạt, hàng khối."], ["Lắp ráp đứng ở đâu trong quá trình sản xuất?", "Sau gia công chi tiết, trước kiểm tra và đóng gói."]] },
  { so: 12, ten: "Dây chuyền sản xuất tự động với sự tham gia của robot", y: [
    "Dây chuyền tự động: các máy, thiết bị liên kết, hoạt động theo chương trình.",
    "Robot công nghiệp: tay máy có nhiều bậc tự do, lập trình được (hàn, sơn, gắp đặt).",
    "Cấu tạo robot: tay máy, bộ điều khiển, cảm biến, cơ cấu chấp hành.",
    "Ưu điểm: năng suất cao, chất lượng đồng đều, làm việc ở môi trường độc hại."
  ], hoi: [["Kể ba công việc robot công nghiệp thường làm.", "Hàn, sơn, gắp đặt sản phẩm."], ["Nêu một ưu điểm của dây chuyền tự động.", "Năng suất cao, chất lượng đồng đều."]] },
  { so: 13, ten: "Tự động hoá quá trình sản xuất dưới tác động của cách mạng công nghiệp lần thứ tư", y: [
    "Nhà máy thông minh: máy móc kết nối IoT, thu thập dữ liệu, tự điều chỉnh.",
    "Công nghệ: CNC, robot cộng tác, AI, bản sao số (digital twin), in 3D.",
    "Sản xuất linh hoạt, cá nhân hoá sản phẩm.",
    "Yêu cầu người lao động có kĩ năng số, lập trình, bảo trì hệ thống tự động."
  ], hoi: [["Bản sao số (digital twin) là gì?", "Mô hình số mô phỏng chính xác máy móc, dây chuyền thật để theo dõi và tối ưu."], ["Vì sao người lao động cần kĩ năng số?", "Vì phải vận hành, lập trình, giám sát các hệ thống tự động, kết nối."]] },
  { so: 14, ten: "An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí", y: [
    "Nguy cơ mất an toàn: vật văng bắn, bỏng, điện giật, bụi, tiếng ồn, kẹt tay vào máy.",
    "Biện pháp: che chắn, trang bị bảo hộ (kính, găng, giày), tuân thủ nội quy vận hành máy.",
    "Ô nhiễm: dầu mỡ, phoi, khí hàn, nước thải.",
    "Bảo vệ môi trường: thu gom, tái chế phoi, xử lí nước thải, dùng công nghệ sạch."
  ], hoi: [["Khi tiện cần đeo gì để bảo vệ mắt?", "Kính bảo hộ."], ["Phoi kim loại nên xử lí thế nào?", "Thu gom, phân loại để tái chế."]] }
 ] },
 { ten: "Chương V. Giới thiệu chung về cơ khí động lực", bai: [
  { so: 15, ten: "Khái quát về cơ khí động lực", y: [
    "Cơ khí động lực: chế tạo, khai thác máy móc sinh công hoặc truyền động (ô tô, tàu thuỷ, máy bay, máy nông nghiệp).",
    "Cấu tạo chung: nguồn động lực → hệ thống truyền lực → máy công tác; có hệ thống điều khiển.",
    "Nguồn động lực: động cơ đốt trong, động cơ điện, động cơ lai (hybrid).",
    "Xu hướng: phương tiện điện, tiết kiệm nhiên liệu, giảm phát thải."
  ], hoi: [["Kể ba phần chính của một máy động lực.", "Nguồn động lực, hệ thống truyền lực, máy công tác."], ["Động cơ hybrid là gì?", "Kết hợp động cơ đốt trong với động cơ điện."]] },
  { so: 16, ten: "Ngành nghề trong lĩnh vực cơ khí động lực", y: [
    "Kĩ sư cơ khí động lực: thiết kế, nghiên cứu động cơ, ô tô.",
    "Kĩ thuật viên sửa chữa, bảo dưỡng ô tô, xe máy, máy thuỷ.",
    "Thợ vận hành, lắp ráp tại nhà máy sản xuất phương tiện.",
    "Yêu cầu: hiểu cấu tạo, nguyên lí máy; có kĩ năng chẩn đoán bằng thiết bị điện tử."
  ], hoi: [["Kể một nghề trong lĩnh vực cơ khí động lực.", "Kĩ thuật viên sửa chữa, bảo dưỡng ô tô."], ["Vì sao thợ sửa ô tô hiện đại cần hiểu điện tử?", "Vì ô tô dùng nhiều cảm biến, bộ điều khiển điện tử, phải chẩn đoán bằng máy."]] }
 ] },
 { ten: "Chương VI. Động cơ đốt trong", bai: [
  { so: 17, ten: "Đại cương về động cơ đốt trong", y: [
    "Động cơ đốt trong: nhiên liệu đốt cháy bên trong xi lanh, nhiệt năng biến thành cơ năng.",
    "Phân loại: theo nhiên liệu (xăng, diesel, gas), theo số kì (2 kì, 4 kì), số xi lanh, cách bố trí.",
    "Cấu tạo chung: thân máy, nắp máy, cơ cấu trục khuỷu – thanh truyền, cơ cấu phân phối khí và các hệ thống (bôi trơn, làm mát, nhiên liệu, đánh lửa, khởi động).",
    "Thông số: điểm chết trên (ĐCT), điểm chết dưới (ĐCD), hành trình S = 2R, thể tích công tác, tỉ số nén ε = V_toàn phần / V_buồng cháy."
  ], hoi: [["Hành trình pít-tông liên hệ với bán kính quay trục khuỷu thế nào?", "S = 2R."], ["Tỉ số nén là gì?", "Tỉ số giữa thể tích toàn phần và thể tích buồng cháy."]], mp: "cn11-dong-co-4-ki" },
  { so: 18, ten: "Nguyên lí làm việc của động cơ đốt trong", y: [
    "Động cơ 4 kì: một chu trình gồm 4 hành trình nạp – nén – cháy giãn nở (sinh công) – thải, trục khuỷu quay 2 vòng (720°).",
    "Kì nạp: pít-tông đi xuống, xupap nạp mở; kì nén: hai xupap đóng, pít-tông đi lên.",
    "Kì cháy – giãn nở: hỗn hợp cháy đẩy pít-tông đi xuống, là kì duy nhất sinh công; kì thải: xupap thải mở, pít-tông đi lên.",
    "Động cơ xăng đốt cháy bằng tia lửa điện (bugi); động cơ diesel tự cháy do nén không khí đến nhiệt độ cao rồi phun nhiên liệu.",
    "Động cơ 2 kì: một chu trình ứng với 1 vòng quay trục khuỷu; dùng cửa nạp, cửa thải, cửa quét."
  ], hoi: [["Trong một chu trình động cơ 4 kì, trục khuỷu quay bao nhiêu vòng?", "2 vòng (720°)."], ["Kì nào sinh công?", "Kì cháy – giãn nở."], ["Động cơ diesel có bugi không?", "Không, nhiên liệu tự bốc cháy khi phun vào không khí bị nén nóng."]], mp: "cn11-dong-co-4-ki" },
  { so: 19, ten: "Các cơ cấu trong động cơ đốt trong", y: [
    "Cơ cấu trục khuỷu – thanh truyền: biến chuyển động tịnh tiến của pít-tông thành chuyển động quay của trục khuỷu.",
    "Pít-tông gồm đỉnh, đầu (có rãnh xéc-măng), thân (có lỗ chốt).",
    "Cơ cấu phân phối khí: đóng, mở các cửa nạp, thải đúng lúc; loại dùng xupap hoặc van trượt.",
    "Trục cam quay với tốc độ bằng một nửa tốc độ trục khuỷu (động cơ 4 kì)."
  ], hoi: [["Cơ cấu nào biến chuyển động tịnh tiến thành chuyển động quay?", "Cơ cấu trục khuỷu – thanh truyền."], ["Tốc độ trục cam so với trục khuỷu ở động cơ 4 kì?", "Bằng một nửa."]], mp: "cn11-dong-co-4-ki" },
  { so: 20, ten: "Các hệ thống trong động cơ đốt trong", y: [
    "Hệ thống bôi trơn: đưa dầu tới bề mặt ma sát, giảm mài mòn, làm mát, làm sạch.",
    "Hệ thống làm mát: bằng nước (két nước, bơm, quạt, van hằng nhiệt) hoặc bằng không khí (cánh tản nhiệt).",
    "Hệ thống nhiên liệu: động cơ xăng (phun xăng điện tử), động cơ diesel (bơm cao áp, vòi phun).",
    "Hệ thống đánh lửa (động cơ xăng) và hệ thống khởi động (bằng tay, bằng động cơ điện)."
  ], hoi: [["Van hằng nhiệt trong hệ thống làm mát có tác dụng gì?", "Tự điều chỉnh lượng nước qua két để giữ nhiệt độ động cơ ổn định."], ["Động cơ nào cần hệ thống đánh lửa?", "Động cơ xăng."]] }
 ] },
 { ten: "Chương VII. Ô tô", bai: [
  { so: 21, ten: "Khái quát chung về ô tô", y: [
    "Cấu tạo chung: động cơ, hệ thống truyền lực, hệ thống di chuyển (khung, treo, bánh xe), hệ thống điều khiển (lái, phanh), hệ thống điện, thân vỏ.",
    "Phân loại: xe con, xe khách, xe tải, xe chuyên dùng; theo nguồn động lực: xăng, diesel, điện, hybrid.",
    "Ô tô điện dùng pin (ắc quy) và động cơ điện, không phát thải tại chỗ.",
    "Xu hướng: xe tự lái, kết nối, tiết kiệm năng lượng."
  ], hoi: [["Kể các hệ thống điều khiển của ô tô.", "Hệ thống lái và hệ thống phanh."], ["Ô tô điện lấy năng lượng từ đâu?", "Pin (ắc quy) nạp điện."]] },
  { so: 22, ten: "Hệ thống truyền lực", y: [
    "Nhiệm vụ: truyền, biến đổi mô men từ động cơ tới bánh xe chủ động.",
    "Các bộ phận: li hợp → hộp số → truyền lực các đăng → truyền lực chính → bộ vi sai → bán trục.",
    "Li hợp nối, ngắt truyền động; hộp số thay đổi tỉ số truyền, cho xe lùi.",
    "Bộ vi sai cho hai bánh xe chủ động quay với tốc độ khác nhau khi xe vào cua."
  ], hoi: [["Vì sao ô tô cần bộ vi sai?", "Khi vào cua, bánh ngoài đi quãng đường dài hơn bánh trong nên phải quay nhanh hơn."], ["Bộ phận nào giúp xe đi lùi?", "Hộp số."]], mp: "cn11-hop-so" },
  { so: 23, ten: "Bánh xe và hệ thống treo", y: [
    "Bánh xe gồm vành, lốp; lốp đỡ tải và bám đường, giảm chấn.",
    "Hệ thống treo nối khung (thân) với cầu, bánh xe; gồm bộ phận đàn hồi (nhíp, lò xo), giảm chấn, dẫn hướng.",
    "Treo phụ thuộc: hai bánh trên cùng một dầm cầu; treo độc lập: mỗi bánh dao động riêng.",
    "Áp suất lốp đúng giúp an toàn, tiết kiệm nhiên liệu."
  ], hoi: [["Giảm chấn trong hệ thống treo có tác dụng gì?", "Dập tắt nhanh dao động, giúp xe êm."], ["Treo độc lập khác treo phụ thuộc thế nào?", "Mỗi bánh dao động riêng, không ảnh hưởng bánh bên kia."]] },
  { so: 24, ten: "Hệ thống lái", y: [
    "Nhiệm vụ: thay đổi và giữ hướng chuyển động của ô tô.",
    "Cấu tạo: vô lăng, trục lái, cơ cấu lái, dẫn động lái (thanh kéo, khớp).",
    "Trợ lực lái (thuỷ lực hoặc điện) giúp đánh lái nhẹ.",
    "Yêu cầu: quay vòng ổn định, an toàn, lái nhẹ."
  ], hoi: [["Trợ lực lái có tác dụng gì?", "Giảm lực người lái phải tác dụng lên vô lăng."], ["Kể các bộ phận chính của hệ thống lái.", "Vô lăng, trục lái, cơ cấu lái, dẫn động lái."]], mp: "cn11-lai" },
  { so: 25, ten: "Hệ thống phanh và an toàn khi tham gia giao thông", y: [
    "Nhiệm vụ: giảm tốc độ, dừng xe, giữ xe đứng yên.",
    "Phanh dẫn động thuỷ lực, khí nén; cơ cấu phanh tang trống, phanh đĩa.",
    "Hệ thống chống bó cứng phanh ABS giúp bánh không bị trượt lết, vẫn lái được khi phanh gấp.",
    "An toàn: giữ khoảng cách, thắt dây an toàn, kiểm tra phanh, lốp định kì."
  ], hoi: [["ABS có tác dụng gì?", "Chống bó cứng bánh khi phanh gấp, giữ khả năng điều khiển hướng."], ["Kể hai loại cơ cấu phanh.", "Phanh tang trống và phanh đĩa."]], mp: "cn11-phanh" }
 ] }
] },
"12": { ten: "Công nghệ 12 – Công nghệ điện – điện tử", chuong: [
 { ten: "Chương 1. Giới thiệu chung về kĩ thuật điện", bai: [
  { so: 1, ten: "Giới thiệu tổng quan về kĩ thuật điện", y: [
    "Kĩ thuật điện nghiên cứu sản xuất, truyền tải, phân phối và sử dụng điện năng.",
    "Vai trò: cung cấp năng lượng cho sản xuất và đời sống, nền tảng của tự động hoá.",
    "Các lĩnh vực: sản xuất điện, truyền tải – phân phối, thiết bị điện, điều khiển – tự động hoá.",
    "Triển vọng: năng lượng tái tạo, lưới điện thông minh, xe điện."
  ], hoi: [["Kể các khâu của ngành điện từ nhà máy tới hộ dùng.", "Sản xuất, truyền tải, phân phối, sử dụng."], ["Lưới điện thông minh là gì?", "Lưới điện ứng dụng công nghệ số để giám sát, điều khiển và tối ưu việc cung cấp điện."]] },
  { so: 2, ten: "Ngành nghề trong lĩnh vực kĩ thuật điện", y: [
    "Kĩ sư điện: thiết kế, giám sát hệ thống điện.",
    "Kĩ thuật viên, thợ điện: lắp đặt, vận hành, sửa chữa thiết bị, mạng điện.",
    "Môi trường làm việc: nhà máy điện, trạm biến áp, công ty điện lực, nhà máy sản xuất.",
    "Yêu cầu: hiểu biết an toàn điện, cẩn thận, sức khoẻ tốt (làm việc trên cao)."
  ], hoi: [["Người lắp đặt điện cho toà nhà thuộc nghề nào?", "Thợ điện, kĩ thuật viên điện."], ["Vì sao người làm nghề điện cần nắm vững an toàn điện?", "Vì thường xuyên tiếp xúc nguồn điện nguy hiểm đến tính mạng."]] }
 ] },
 { ten: "Chương 2. Hệ thống điện quốc gia", bai: [
  { so: 3, ten: "Mạch điện xoay chiều ba pha", y: [
    "Nguồn ba pha gồm ba suất điện động cùng biên độ, cùng tần số, lệch pha nhau 120° (2π/3).",
    "Nối hình sao (Y): U_d = √3·U_p, I_d = I_p; có dây trung tính.",
    "Nối tam giác (Δ): U_d = U_p, I_d = √3·I_p.",
    "Lưới hạ áp ở nước ta: U_p = 220 V, U_d = 380 V."
  ], hoi: [["Tải nối sao có U_p = 220 V. Điện áp dây bằng bao nhiêu?", "U_d = √3·220 ≈ 380 V."], ["Ba suất điện động của nguồn ba pha lệch pha nhau bao nhiêu?", "120°."]], mp: "cn12-ba-pha" },
  { so: 4, ten: "Hệ thống điện quốc gia", y: [
    "Hệ thống điện quốc gia gồm nguồn điện, lưới điện và hộ tiêu thụ liên kết với nhau.",
    "Lưới truyền tải: 500 kV, 220 kV, 110 kV; lưới phân phối: 35 kV, 22 kV, 10 kV, 0,4 kV.",
    "Truyền tải điện áp cao để giảm hao phí: P_hp = P²R/(U²cos²φ).",
    "Đường dây 500 kV Bắc – Nam là xương sống của hệ thống điện Việt Nam."
  ], hoi: [["Tăng điện áp truyền tải lên 2 lần thì công suất hao phí thay đổi thế nào?", "Giảm 4 lần."], ["Kể các cấp điện áp của lưới truyền tải.", "500 kV, 220 kV, 110 kV."]], mp: "cn12-truyen-tai" },
  { so: 5, ten: "Sản xuất điện năng", y: [
    "Nhiệt điện: nhiên liệu → nhiệt năng → hơi nước → tuabin → máy phát.",
    "Thuỷ điện: thế năng nước → động năng → tuabin nước → máy phát.",
    "Điện hạt nhân: năng lượng phân hạch → nhiệt → hơi nước → tuabin.",
    "Điện gió, điện mặt trời (pin quang điện biến quang năng trực tiếp thành điện năng): sạch, tái tạo nhưng phụ thuộc thời tiết."
  ], hoi: [["Nhà máy điện nào không dùng tuabin?", "Điện mặt trời dùng pin quang điện."], ["Nêu một nhược điểm của điện gió, điện mặt trời.", "Công suất phụ thuộc thời tiết, không ổn định."]] },
  { so: 6, ten: "Mạng điện sản xuất quy mô nhỏ", y: [
    "Mạng điện sản xuất quy mô nhỏ cấp điện cho xưởng, cơ sở sản xuất; nhận điện từ trạm biến áp riêng hoặc lưới hạ áp.",
    "Cấu trúc: trạm biến áp → tủ phân phối → tủ động lực (động cơ) và tủ chiếu sáng.",
    "Thiết bị: aptomat, cầu dao, công tơ, dây dẫn, cáp điện.",
    "Yêu cầu: an toàn, liên tục, dễ vận hành, có nối đất bảo vệ."
  ], hoi: [["Tủ động lực cấp điện cho thiết bị nào?", "Các động cơ, máy móc sản xuất."], ["Thiết bị nào bảo vệ quá tải và ngắn mạch?", "Aptomat."]] },
  { so: 7, ten: "Mạng điện hạ áp dùng trong sinh hoạt", y: [
    "Mạng điện sinh hoạt thường là mạng một pha 220 V lấy từ lưới ba pha bốn dây 380/220 V.",
    "Cấu trúc: đường dây hạ áp → công tơ → tủ điện tổng → các nhánh.",
    "Các hộ được phân đều vào ba pha để cân bằng tải.",
    "Yêu cầu: an toàn, đủ công suất, đo đếm chính xác."
  ], hoi: [["Điện áp mạng sinh hoạt một pha là bao nhiêu?", "220 V."], ["Vì sao phải chia đều các hộ cho ba pha?", "Để tải ba pha cân bằng, giảm dòng dây trung tính và tổn thất."]] }
 ] },
 { ten: "Chương 3. Hệ thống điện trong gia đình", bai: [
  { so: 8, ten: "Hệ thống điện trong gia đình", y: [
    "Cấu trúc: nguồn (sau công tơ) → aptomat tổng → các mạch nhánh (chiếu sáng, ổ cắm, điều hoà, bếp…).",
    "Mỗi mạch nhánh có thiết bị bảo vệ riêng.",
    "Thiết bị đóng cắt: công tắc, aptomat; bảo vệ: cầu chì, aptomat, thiết bị chống dòng rò (RCD/RCCB).",
    "Nối đất vỏ thiết bị kim loại để an toàn."
  ], hoi: [["Vì sao nên chia hệ thống điện nhà thành nhiều mạch nhánh?", "Để khi một nhánh sự cố chỉ ngắt nhánh đó, dễ sửa chữa và an toàn."], ["Thiết bị nào ngắt điện khi có dòng rò qua người?", "Thiết bị chống dòng rò (RCD, RCCB, ELCB)."]], mp: "cn12-dien-nha" },
  { so: 9, ten: "Thiết bị điện trong hệ thống điện gia đình", y: [
    "Aptomat (cầu dao tự động): tự ngắt khi quá tải hoặc ngắn mạch; chọn theo dòng định mức.",
    "Công tắc: đóng, cắt mạch đèn; công tắc hai cực dùng cho mạch cầu thang (đèn đảo chiều).",
    "Ổ cắm, phích cắm; công tơ điện đo điện năng tiêu thụ (kWh).",
    "Dây dẫn chọn theo dòng điện cho phép (tiết diện)."
  ], hoi: [["Công tơ điện đo đại lượng gì? Đơn vị?", "Điện năng tiêu thụ, đơn vị kWh."], ["Mạch đèn cầu thang bật tắt ở hai nơi dùng loại công tắc nào?", "Hai công tắc đảo chiều (ba cực)."]] },
  { so: 10, ten: "Thiết kế và lắp đặt mạch điện điều khiển trong gia đình", y: [
    "Quy trình: xác định yêu cầu → vẽ sơ đồ nguyên lí → vẽ sơ đồ lắp đặt → chọn thiết bị → lắp đặt → kiểm tra.",
    "Sơ đồ nguyên lí thể hiện liên hệ điện; sơ đồ lắp đặt thể hiện vị trí thực tế.",
    "Công tắc luôn lắp trên dây pha; cầu chì, aptomat lắp trên dây pha.",
    "Có thể dùng cảm biến (chuyển động, ánh sáng) để tự động bật đèn."
  ], hoi: [["Vì sao công tắc phải lắp trên dây pha?", "Để khi tắt, bóng đèn và dây sau công tắc không còn điện, an toàn khi thay bóng."], ["Sơ đồ nào thể hiện vị trí lắp thực tế?", "Sơ đồ lắp đặt."]], mp: "cn12-den-cau-thang" }
 ] },
 { ten: "Chương 4. An toàn và tiết kiệm điện năng", bai: [
  { so: 11, ten: "An toàn điện", y: [
    "Tai nạn điện: chạm trực tiếp vật mang điện, chạm vỏ thiết bị bị rò điện, điện áp bước.",
    "Dòng điện xoay chiều trên khoảng 10 mA qua người đã gây nguy hiểm.",
    "Biện pháp: cách điện, nối đất bảo vệ, dùng RCD, dụng cụ an toàn (găng, ủng cách điện).",
    "Sơ cứu: ngắt nguồn điện hoặc tách nạn nhân bằng vật cách điện, rồi hô hấp nhân tạo nếu cần, gọi cấp cứu 115."
  ], hoi: [["Bước đầu tiên khi cứu người bị điện giật?", "Ngắt nguồn điện hoặc tách nạn nhân khỏi nguồn bằng vật cách điện khô."], ["Nối đất vỏ máy giặt để làm gì?", "Khi rò điện, dòng điện đi xuống đất, giảm nguy hiểm cho người chạm vào."]], mp: "cn12-dien-nha" },
  { so: 12, ten: "Tiết kiệm điện năng", y: [
    "Điện năng tiêu thụ: A = P·t (kWh).",
    "Dùng thiết bị hiệu suất cao (đèn LED, nhãn năng lượng 5 sao, máy có inverter).",
    "Tắt thiết bị khi không dùng, tận dụng ánh sáng, gió tự nhiên; đặt điều hoà 26–27 °C.",
    "Tiết kiệm điện giảm chi phí và giảm phát thải khí nhà kính."
  ], hoi: [["Bóng LED 10 W bật 5 giờ mỗi ngày trong 30 ngày tiêu thụ bao nhiêu điện?", "A = 10 × 5 × 30 = 1500 Wh = 1,5 kWh."], ["Nêu hai cách tiết kiệm điện ở nhà.", "Dùng đèn LED; tắt thiết bị khi không dùng; đặt điều hoà 26–27 °C."]] }
 ] },
 { ten: "Chương 5. Giới thiệu chung về kĩ thuật điện tử", bai: [
  { so: 13, ten: "Khái quát về kĩ thuật điện tử", y: [
    "Kĩ thuật điện tử nghiên cứu, ứng dụng linh kiện điện tử để xử lí tín hiệu, điều khiển, truyền thông.",
    "Vai trò trong sản xuất (tự động hoá), đời sống (điện thoại, tivi), y tế, quốc phòng.",
    "Điện tử tương tự xử lí tín hiệu liên tục; điện tử số xử lí tín hiệu rời rạc 0 và 1.",
    "Xu hướng: vi mạch tích hợp cao, IoT, thiết bị thông minh."
  ], hoi: [["Điện tử số khác điện tử tương tự thế nào?", "Điện tử số xử lí tín hiệu hai mức 0, 1; tương tự xử lí tín hiệu biến thiên liên tục."], ["Kể hai thiết bị điện tử trong gia đình.", "Tivi, điện thoại, máy tính…"]] },
  { so: 14, ten: "Ngành nghề và dịch vụ trong lĩnh vực kĩ thuật điện tử", y: [
    "Kĩ sư điện tử: thiết kế mạch, vi mạch, hệ thống nhúng.",
    "Kĩ thuật viên lắp ráp, kiểm tra, sửa chữa thiết bị điện tử.",
    "Dịch vụ: bảo hành, sửa chữa, lắp đặt camera, mạng, hệ thống điều khiển.",
    "Việt Nam có nhiều nhà máy điện tử lớn, nhu cầu nhân lực cao."
  ], hoi: [["Kể một nghề trong lĩnh vực điện tử.", "Kĩ sư thiết kế mạch; kĩ thuật viên sửa chữa thiết bị điện tử."], ["Hệ thống nhúng là gì?", "Hệ thống có vi điều khiển, vi xử lí gắn trong thiết bị để điều khiển một chức năng riêng."]] }
 ] },
 { ten: "Chương 6. Linh kiện điện tử", bai: [
  { so: 15, ten: "Điện trở, tụ điện và cuộn cảm", y: [
    "Điện trở hạn chế dòng điện, chia áp; đơn vị Ω; đọc trị số bằng vòng màu (đen 0, nâu 1, đỏ 2, cam 3, vàng 4, lục 5, lam 6, tím 7, xám 8, trắng 9).",
    "Tụ điện tích điện, cho dòng xoay chiều đi qua, ngăn dòng một chiều; đơn vị F; dung kháng Z_C = 1/(2πfC).",
    "Cuộn cảm cho dòng một chiều đi qua, cản trở dòng xoay chiều; đơn vị H; cảm kháng Z_L = 2πfL.",
    "Kí hiệu trên sơ đồ và cách kiểm tra bằng đồng hồ vạn năng."
  ], hoi: [["Điện trở có vòng màu nâu – đen – đỏ có trị số bao nhiêu?", "10 × 10² = 1000 Ω = 1 kΩ."], ["Linh kiện nào ngăn dòng một chiều, cho dòng xoay chiều qua?", "Tụ điện."]], mp: "cn12-vong-mau" },
  { so: 16, ten: "Diode, transistor và mạch tích hợp IC", y: [
    "Diode: cho dòng điện đi theo một chiều từ anode (A) sang cathode (K); dùng chỉnh lưu. LED phát sáng khi phân cực thuận; diode Zener ổn áp.",
    "Transistor lưỡng cực (BJT) có ba cực B, C, E; loại NPN và PNP; dùng khuếch đại hoặc làm khoá điện tử.",
    "Mạch tích hợp IC: nhiều linh kiện chế tạo trên một phiến bán dẫn; IC tương tự, IC số.",
    "Mạch chỉnh lưu cầu dùng 4 diode biến điện xoay chiều thành một chiều."
  ], hoi: [["Diode dẫn điện khi nào?", "Khi phân cực thuận: anode có điện thế cao hơn cathode (vượt ngưỡng)."], ["Ba cực của transistor lưỡng cực?", "Base (B), Collector (C), Emitter (E)."]], mp: "cn12-chinh-luu" },
  { so: 17, ten: "Thực hành: Mạch phát hiện dòng điện xoay chiều trong dây dẫn", y: [
    "Nguyên lí: dây có điện xoay chiều tạo điện trường biến thiên; anten cảm ứng đưa tín hiệu nhỏ vào transistor khuếch đại làm LED sáng.",
    "Linh kiện: transistor NPN (ghép Darlington), điện trở, LED, pin, dây anten.",
    "Các bước: đọc sơ đồ → kiểm tra linh kiện → lắp trên bo mạch → kiểm tra → đánh giá.",
    "An toàn: không chạm vào dây điện trần, chỉ đưa anten lại gần vỏ dây."
  ], hoi: [["Vì sao cần ghép hai transistor?", "Để hệ số khuếch đại đủ lớn với tín hiệu cảm ứng rất nhỏ."], ["Khi thử mạch cần chú ý an toàn gì?", "Chỉ đưa anten lại gần dây có vỏ cách điện, không chạm vào phần mang điện."]] }
 ] },
 { ten: "Chương 7. Điện tử tương tự", bai: [
  { so: 18, ten: "Giới thiệu về điện tử tương tự", y: [
    "Tín hiệu tương tự biến thiên liên tục theo thời gian (âm thanh, nhiệt độ).",
    "Mạch khuếch đại làm tăng biên độ tín hiệu; hệ số khuếch đại K = U_ra/U_vào.",
    "Mạch tạo xung, mạch lọc, mạch ổn áp.",
    "Ứng dụng: âm li, micro, cảm biến."
  ], hoi: [["Hệ số khuếch đại điện áp tính thế nào?", "K = U_ra / U_vào."], ["Kể một tín hiệu tương tự.", "Tín hiệu âm thanh từ micro."]] },
  { so: 19, ten: "Khuếch đại thuật toán", y: [
    "Khuếch đại thuật toán (op-amp) có hai đầu vào: đảo (−) và không đảo (+), một đầu ra.",
    "Mạch khuếch đại đảo: U_ra = −(R_ht/R_1)·U_vào, tín hiệu ra ngược pha.",
    "Mạch khuếch đại không đảo: U_ra = (1 + R_ht/R_1)·U_vào, cùng pha.",
    "Mạch so sánh: đầu ra bão hoà dương hoặc âm tuỳ U+ lớn hơn hay nhỏ hơn U−."
  ], hoi: [["Mạch khuếch đại đảo có R_1 = 10 kΩ, R_ht = 100 kΩ, U_vào = 0,2 V. Tính U_ra.", "U_ra = −(100/10)·0,2 = −2 V."], ["Mạch khuếch đại không đảo cho tín hiệu ra thế nào so với vào?", "Cùng pha, hệ số 1 + R_ht/R_1."]], mp: "cn12-op-amp" },
  { so: 20, ten: "Thực hành: Mạch khuếch đại đảo", y: [
    "Lắp mạch khuếch đại đảo dùng IC op-amp (ví dụ LM358) với R_1, R_ht.",
    "Đo U_vào, U_ra bằng đồng hồ vạn năng, tính hệ số khuếch đại đo được.",
    "So sánh với lí thuyết K = −R_ht/R_1.",
    "Chú ý cấp nguồn đúng cực, U_ra không vượt quá điện áp nguồn (bão hoà)."
  ], hoi: [["Vì sao U_ra không thể lớn hơn điện áp nguồn?", "Op-amp bão hoà ở gần mức điện áp nguồn cấp."], ["Muốn K = −5 với R_1 = 2 kΩ thì R_ht bằng bao nhiêu?", "R_ht = 10 kΩ."]], mp: "cn12-op-amp" }
 ] },
 { ten: "Chương 8. Điện tử số", bai: [
  { so: 21, ten: "Tín hiệu số và các cổng logic cơ bản", y: [
    "Tín hiệu số có hai mức logic: 0 (mức thấp) và 1 (mức cao).",
    "Cổng NOT: Y = Ā; cổng AND: Y = A·B (ra 1 khi tất cả vào bằng 1); cổng OR: Y = A + B (ra 1 khi có ít nhất một vào bằng 1).",
    "Cổng NAND = NOT(AND), NOR = NOT(OR); XOR ra 1 khi hai đầu vào khác nhau.",
    "Bảng chân lí mô tả đầu ra với mọi tổ hợp đầu vào."
  ], hoi: [["Cổng NAND với A = 1, B = 1 cho đầu ra bằng bao nhiêu?", "0."], ["Cổng nào cho ra 1 khi hai đầu vào khác nhau?", "XOR."]], mp: "cn12-cong-logic" },
  { so: 22, ten: "Một số mạch xử lí tín hiệu trong điện tử số", y: [
    "Mạch tổ hợp: đầu ra chỉ phụ thuộc đầu vào hiện tại (mạch mã hoá, giải mã, cộng).",
    "Mạch dãy: đầu ra phụ thuộc cả trạng thái trước; phần tử nhớ là flip-flop (trigơ).",
    "Flip-flop RS, D, JK; mạch đếm, thanh ghi.",
    "Ứng dụng: đồng hồ số, bộ đếm sản phẩm, bộ nhớ máy tính."
  ], hoi: [["Phần tử nhớ cơ bản của mạch dãy?", "Flip-flop (trigơ)."], ["Mạch đếm sản phẩm thuộc loại mạch nào?", "Mạch dãy."]] },
  { so: 23, ten: "Thực hành: Lắp ráp, kiểm tra mạch báo cháy sử dụng các cổng logic cơ bản", y: [
    "Cảm biến nhiệt, khói tạo tín hiệu logic đưa vào cổng logic.",
    "Cổng OR: có cảm biến nào báo là chuông kêu; cổng AND: cần đủ điều kiện mới báo.",
    "Lắp mạch trên bo cắm, thử bằng cách kích hoạt từng cảm biến.",
    "Đánh giá mạch theo tiêu chí hoạt động đúng, gọn, an toàn."
  ], hoi: [["Muốn chuông kêu khi có khói HOẶC nhiệt độ cao, dùng cổng nào?", "Cổng OR."], ["Nếu dùng cổng AND thì chuông kêu khi nào?", "Khi cả khói và nhiệt độ cao cùng xuất hiện."]], mp: "cn12-cong-logic" }
 ] },
 { ten: "Chương 9. Vi điều khiển", bai: [
  { so: 24, ten: "Khái quát về vi điều khiển", y: [
    "Vi điều khiển là máy tính nhỏ trên một chip: CPU, bộ nhớ (ROM/Flash, RAM), cổng vào/ra, bộ định thời, ADC.",
    "Vi điều khiển đọc cảm biến (đầu vào), xử lí theo chương trình, điều khiển cơ cấu chấp hành (đầu ra).",
    "Ứng dụng: máy giặt, lò vi sóng, robot, thiết bị IoT.",
    "Một số họ phổ biến: AVR (ATmega328P), PIC, ARM, ESP32."
  ], hoi: [["Kể các thành phần chính trong vi điều khiển.", "CPU, bộ nhớ, cổng vào/ra, bộ định thời, ADC."], ["ADC trong vi điều khiển làm gì?", "Chuyển tín hiệu tương tự (điện áp cảm biến) thành số."]] },
  { so: 25, ten: "Bo mạch lập trình vi điều khiển", y: [
    "Bo mạch Arduino Uno dùng vi điều khiển ATmega328P, có 14 chân số (6 chân PWM) và 6 chân tương tự A0–A5.",
    "Lập trình bằng Arduino IDE (C/C++) hoặc kéo thả khối; chương trình gồm setup() chạy một lần và loop() lặp mãi.",
    "Lệnh cơ bản: pinMode, digitalWrite, digitalRead, analogRead (0–1023), analogWrite (PWM 0–255), delay.",
    "Quy trình: viết chương trình → biên dịch → nạp qua cáp USB → chạy thử."
  ], hoi: [["analogRead trả về giá trị trong khoảng nào?", "0 đến 1023."], ["Hàm nào chạy lặp lại liên tục trong chương trình Arduino?", "loop()."]], mp: "cn12-arduino-led" },
  { so: 26, ten: "Thực hành: Thiết kế, lắp ráp, kiểm tra mạch tự động điều chỉnh cường độ sáng của LED theo môi trường", y: [
    "Cảm biến quang trở (LDR) nối cầu phân áp vào chân A0; LED nối chân PWM qua điện trở.",
    "Chương trình: đọc giá trị ánh sáng → đổi sang độ sáng LED bằng map() → analogWrite.",
    "Môi trường càng tối, LED càng sáng.",
    "Kiểm tra: che cảm biến, quan sát LED; đánh giá và cải tiến."
  ], hoi: [["Vì sao LED phải nối vào chân có PWM?", "Để điều chỉnh độ sáng bằng analogWrite (độ rộng xung)."], ["Hàm map(x, 0, 1023, 255, 0) làm gì?", "Đổi giá trị đọc 0–1023 thành độ sáng 255–0, tối thì sáng mạnh."]], mp: "cn12-arduino-led" }
 ] }
] }
};

/* Số tiết và yêu cầu cần đạt theo kế hoạch dạy học năm học 2026–2027 của tổ Tin – Công nghệ (Phụ lục 1, 3). */
const CN_PPCT = {
"10": { 1: [2, "Nêu được các khái niệm khoa học, kĩ thuật, công nghệ và mối liên hệ giữa chúng.|Mô tả được mối quan hệ giữa công nghệ với tự nhiên, con người và xã hội."],
 2: [2, "Trình bày được khái niệm, cấu trúc của hệ thống kĩ thuật."],
 3: [4, "Kể tên được một số công nghệ phổ biến.|Tóm tắt được nội dung cơ bản của một số công nghệ phổ biến."],
 4: [4, "Trình bày được bản chất của một số công nghệ mới.|Phát biểu được hướng ứng dụng của một số công nghệ mới."],
 5: [2, "Giải thích được các tiêu chí cơ bản trong đánh giá công nghệ.|Đánh giá được một số sản phẩm công nghệ phổ biến."],
 6: [2, "Tóm tắt được nội dung cơ bản, vai trò, đặc điểm của các cuộc cách mạng công nghiệp."],
 7: [2, "Trình bày được yêu cầu, triển vọng, thông tin chính về thị trường lao động của một số ngành nghề kĩ thuật, công nghệ; đánh giá được sự phù hợp của bản thân với những ngành nghề đó."],
 8: [2, "Trình bày được khái niệm, vai trò của bản vẽ kĩ thuật.|Mô tả được các tiêu chuẩn trình bày bản vẽ kĩ thuật."],
 9: [4, "Trình bày được khái niệm hình chiếu vuông góc, các loại hình chiếu vuông góc.|Phân tích được phương pháp và vẽ được hình chiếu vuông góc của vật thể đơn giản."],
 10: [2, "Trình bày được khái niệm hình cắt, mặt cắt và ứng dụng của chúng.|Phân tích được phương pháp và vẽ được hình cắt, mặt cắt của vật thể đơn giản."],
 11: [4, "Trình bày được khái niệm, thông số và các loại hình chiếu trục đo.|Vẽ được hình chiếu trục đo của vật thể đơn giản."],
 12: [2, "Trình bày được đặc điểm các loại hình chiếu phối cảnh.|Vẽ được hình chiếu phối cảnh một điểm tụ của vật thể đơn giản."],
 13: [2, "Trình bày được quy định biểu diễn ren, nhận dạng được ren trên bản vẽ; đọc được bản vẽ chi tiết có ren.|Vẽ được hình biểu diễn quy ước ren của vật thể."],
 14: [3, "Lập và đọc được bản vẽ chi tiết đơn giản.|Đọc được bản vẽ lắp của vật thể đơn giản."],
 15: [3, "Trình bày được khái niệm, ứng dụng, các loại bản vẽ xây dựng.|Lập và đọc được bản vẽ xây dựng đơn giản."],
 16: [4, "Vẽ được một số hình biểu diễn của vật thể đơn giản với sự hỗ trợ của máy tính."],
 17: [2, "Trình bày được vai trò, ý nghĩa của hoạt động thiết kế kĩ thuật.|Mô tả được đặc điểm, tính chất của một số nghề nghiệp liên quan đến thiết kế."],
 18: [3, "Giải thích được quy trình thiết kế kĩ thuật; trình bày được công việc cụ thể của từng bước."],
 19: [2, "Phân tích được các yếu tố ảnh hưởng trong quá trình thiết kế kĩ thuật."],
 20: [2, "Nêu được các nguyên tắc thiết kế kĩ thuật."],
 21: [4, "Trình bày được các phương pháp, phương tiện hỗ trợ trong từng bước của quá trình thiết kế kĩ thuật."],
 22: [4, "Vận dụng được kiến thức về thiết kế kĩ thuật để thiết kế được một sản phẩm đơn giản."] },
"11": { 1: [2, "Trình bày được khái niệm, vai trò, đặc điểm của cơ khí chế tạo.|Mô tả được các bước cơ bản trong quy trình chế tạo cơ khí."],
 2: [2, "Nhận biết được một số ngành nghề phổ biến trong lĩnh vực cơ khí chế tạo."],
 3: [2, "Trình bày được khái niệm cơ bản và phân loại các vật liệu cơ khí."],
 4: [2, "Mô tả được tính chất cơ bản, công dụng của vật liệu kim loại và hợp kim.|Nhận biết được tính chất của một số vật liệu kim loại phổ biến bằng phương pháp đơn giản."],
 5: [2, "Mô tả được tính chất cơ bản, công dụng của vật liệu phi kim loại.|Nhận biết được tính chất của một số vật liệu phi kim loại phổ biến bằng phương pháp đơn giản."],
 6: [2, "Mô tả được tính chất, công dụng của một số loại vật liệu mới."],
 7: [2, "Trình bày được khái niệm, phân loại phương pháp gia công cơ khí."],
 8: [2, "Tóm tắt được nội dung cơ bản của một số phương pháp gia công cơ khí."],
 9: [2, "Lập được quy trình công nghệ gia công một chi tiết đơn giản."],
 10: [4, "Gia công được một số chi tiết cơ khí đơn giản bằng phương pháp gia công cắt gọt."],
 11: [3, "Phân tích được các bước của quá trình sản xuất cơ khí."],
 12: [3, "Mô tả được dây chuyền sản xuất tự động hoá có sử dụng robot công nghiệp."],
 13: [2, "Nhận biết được mối quan hệ của cách mạng công nghiệp 4.0 với tự động hoá quá trình sản xuất."],
 14: [2, "Nhận thức được tầm quan trọng của an toàn lao động và bảo vệ môi trường trong sản xuất cơ khí."],
 15: [2, "Trình bày được cấu tạo, vai trò của từng bộ phận của hệ thống cơ khí động lực.|Kể tên được một số máy móc thường gặp thuộc cơ khí động lực."],
 16: [2, "Nhận biết được một số ngành nghề phổ biến liên quan đến cơ khí động lực."],
 17: [2, "Trình bày được khái niệm, phân loại động cơ đốt trong."],
 18: [4, "Giải thích được nguyên lí làm việc của động cơ đốt trong.|Giải thích được ý nghĩa một số thông số kĩ thuật cơ bản của động cơ đốt trong."],
 19: [3, "Mô tả được cấu tạo và nguyên lí làm việc của các cơ cấu trong động cơ đốt trong.|Nêu được nhiệm vụ và mô tả cấu tạo của thân máy, nắp máy."],
 20: [6, "Mô tả được cấu tạo và giải thích được nguyên lí làm việc của các hệ thống trong động cơ đốt trong."],
 21: [2, "Trình bày được vai trò của ô tô trong đời sống và sản xuất.|Mô tả được cấu tạo chung của ô tô."],
 22: [2, "Trình bày được cấu tạo và hoạt động của các bộ phận chính của hệ thống truyền lực.|Nhận biết được ý nghĩa của việc sử dụng đúng cách, bảo dưỡng định kì hệ thống truyền lực."],
 23: [2, "Trình bày được cấu tạo, nguyên lí làm việc của bánh xe và hệ thống treo.|Nhận biết được nội dung cơ bản về sử dụng, bảo dưỡng bánh xe và hệ thống treo."],
 24: [2, "Trình bày được cấu tạo, nguyên lí hoạt động của hệ thống lái.|Nhận biết được nội dung cơ bản về sử dụng, bảo dưỡng hệ thống lái."],
 25: [3, "Trình bày được cấu tạo, nguyên lí hoạt động của hệ thống phanh thường gặp.|Nhận biết được nội dung cơ bản về sử dụng, bảo dưỡng hệ thống phanh và sử dụng ô tô an toàn."] },
"12": { 1: [2, "Trình bày được khái niệm kĩ thuật điện.|Tóm tắt được vị trí, vai trò và triển vọng phát triển của kĩ thuật điện trong sản xuất và đời sống."],
 2: [2, "Nhận biết được một số ngành nghề thuộc lĩnh vực kĩ thuật điện."],
 3: [3, "Trình bày được khái niệm và nguyên lí tạo ra dòng điện xoay chiều ba pha.|Mô tả được cách nối nguồn, tải ba pha.|Xác định được các thông số hiệu dụng của mạch ba pha đối xứng."],
 4: [2, "Vẽ và mô tả được cấu trúc chung và vai trò của từng thành phần trong hệ thống điện quốc gia."],
 5: [2, "Trình bày được nội dung cơ bản về các phương pháp sản xuất điện năng chủ yếu (thuỷ điện, nhiệt điện, điện hạt nhân, điện gió, điện mặt trời).|Trình bày được ưu điểm và hạn chế của mỗi phương pháp."],
 6: [2, "Mô tả được cấu trúc chung, các thiết bị và vai trò của chúng trong mạng điện sản xuất quy mô nhỏ."],
 7: [2, "Vẽ và trình bày được sơ đồ, các thông số kĩ thuật của mạng điện hạ áp dùng trong sinh hoạt."],
 8: [3, "Vẽ và mô tả được cấu trúc chung của hệ thống điện trong gia đình.|Vẽ được sơ đồ nguyên lí và sơ đồ lắp đặt của hệ thống điện trong gia đình."],
 9: [3, "Trình bày được chức năng và thông số kĩ thuật của một số thiết bị điện phổ biến trong gia đình.|Xác định được thông số kĩ thuật cho thiết bị đóng cắt, bảo vệ, truyền dẫn điện."],
 10: [4, "Thiết kế và lắp đặt được một mạch điều khiển điện đơn giản trong gia đình."],
 11: [2, "Trình bày được khái niệm, biện pháp và thực hiện được một số biện pháp an toàn điện."],
 12: [2, "Trình bày được khái niệm, biện pháp và thực hiện được một số biện pháp tiết kiệm điện năng."],
 13: [2, "Trình bày được khái niệm kĩ thuật điện tử.|Tóm tắt được vị trí, vai trò và triển vọng phát triển của kĩ thuật điện tử."],
 14: [2, "Nhận biết được một số ngành nghề thuộc lĩnh vực kĩ thuật điện tử.|Kể tên và mô tả được một số dịch vụ phổ biến có ứng dụng kĩ thuật điện tử."],
 15: [2, "Vẽ được kí hiệu, trình bày được công dụng và thông số kĩ thuật của điện trở, tụ điện, cuộn cảm.|Nhận biết, đọc số liệu kĩ thuật, lựa chọn, kiểm tra được điện trở, tụ điện, cuộn cảm."],
 16: [2, "Vẽ được kí hiệu, trình bày được công dụng và thông số kĩ thuật của diode, transistor và IC.|Nhận biết, đọc số liệu kĩ thuật, lựa chọn, kiểm tra được diode, transistor và IC."],
 17: [2, "Lắp ráp, kiểm tra được một mạch điện tử đơn giản dùng các linh kiện điện tử cơ bản."],
 18: [2, "Trình bày được nội dung cơ bản về tín hiệu và một số mạch xử lí tín hiệu của điện tử tương tự."],
 19: [3, "Trình bày được kí hiệu, nguyên lí làm việc và ứng dụng cơ bản của mạch khuếch đại thuật toán."],
 20: [2, "Lắp ráp và kiểm tra được một mạch điện tử ứng dụng khuếch đại thuật toán."],
 21: [2, "Trình bày được nội dung cơ bản về tín hiệu số.|Vẽ kí hiệu, trình bày được công dụng và nhận biết được một số cổng logic cơ bản."],
 22: [3, "Trình bày được nội dung cơ bản về một số mạch xử lí tín hiệu trong điện tử số."],
 23: [2, "Lắp ráp, kiểm tra được mạch điện tử số đơn giản dùng các cổng logic cơ bản."],
 24: [2, "Trình bày được khái niệm, phân loại và ứng dụng của vi điều khiển.|Vẽ và giải thích được sơ đồ chức năng của vi điều khiển."],
 25: [4, "Mô tả được cấu trúc, ứng dụng của một bo mạch lập trình vi điều khiển.|Mô tả được công cụ lập trình của bo mạch lập trình vi điều khiển."],
 26: [2, "Thiết kế, lắp ráp, kiểm tra được mạch điện tử ứng dụng dùng bo mạch lập trình vi điều khiển."] }
};
(function () {
  /* bài dự án theo kế hoạch của tổ */
  CONG_NGHE["10"].chuong[2].bai.push({ so: 22, ten: "Dự án: Thiết kế sản phẩm đơn giản", y: [
    "Chọn một vấn đề thực tiễn nhỏ ở lớp, ở nhà (ví dụ giá để điện thoại, hộp bút, kệ sách mini) và xây dựng tiêu chí cho sản phẩm.",
    "Tìm hiểu sản phẩm cùng loại, đề xuất nhiều giải pháp, chọn giải pháp tốt nhất theo tiêu chí.",
    "Lập bản vẽ (vẽ tay hoặc CAD) và làm nguyên mẫu bằng vật liệu dễ kiếm (bìa cứng, gỗ mỏng, nhựa, in 3D).",
    "Thử nghiệm, đánh giá theo tiêu chí, cải tiến; lập hồ sơ và trình bày sản phẩm trước lớp."
  ], hoi: [["Tiêu chí của một chiếc giá để điện thoại có thể gồm những gì?", "Giữ chắc máy, góc nhìn phù hợp, gọn nhẹ, dễ làm, vật liệu rẻ, thẩm mĩ."], ["Nguyên mẫu không đứng vững khi đặt máy lên thì nhóm làm gì?", "Phân tích nguyên nhân (đế nhỏ, trọng tâm cao), sửa thiết kế rồi thử lại."]] });
  var c3 = CONG_NGHE["11"].chuong[2].bai;
  c3.push({ so: 10, ten: "Dự án: Chế tạo sản phẩm bằng phương pháp gia công cắt gọt", y: [
    "Chọn sản phẩm đơn giản (ví dụ móc treo, giá đỡ, bu lông dài, tay nắm) và đọc hoặc lập bản vẽ chi tiết.",
    "Chọn vật liệu, phôi và lập quy trình gia công: cắt phôi, khoan, giũa, tiện hoặc phay (theo thiết bị có ở trường).",
    "Gia công theo quy trình, kiểm tra kích thước bằng thước cặp; tuân thủ nội quy an toàn: đeo kính, không đeo găng khi đứng máy quay, tắt máy khi đo.",
    "Đánh giá sản phẩm theo kích thước, độ nhẵn, thẩm mĩ; báo cáo quá trình và bài học rút ra."
  ], hoi: [["Vì sao không được đeo găng tay khi làm việc với máy khoan, máy tiện đang quay?", "Găng có thể bị cuốn vào trục quay, kéo tay vào máy gây tai nạn."], ["Sau khi gia công, dùng dụng cụ nào để kiểm tra kích thước?", "Thước cặp (hoặc panme khi cần chính xác hơn)."]] });
  var ten = { "10-10": "Mặt cắt và hình cắt", "10-13": "Biểu diễn ren", "12-17": "Thực hành: Mạch phát hiện dòng điện trong dây dẫn", "12-19": "Mạch khuếch đại thuật toán", "11-23": "Bánh xe và hệ thống treo ô tô" };
  Object.keys(CONG_NGHE).forEach(function (l) {
    CONG_NGHE[l].chuong.forEach(function (c) {
      c.bai.sort(function (a, b) { return a.so - b.so; });
      c.bai.forEach(function (b) {
        var p = CN_PPCT[l] && CN_PPCT[l][b.so];
        if (p) { b.tiet = p[0]; b.yc = p[1].split("|"); }
        if (ten[l + "-" + b.so]) b.ten = ten[l + "-" + b.so];
      });
    });
  });
})();

/* Video thật / hoạt hình kĩ thuật trên YouTube (tiếng Anh; bật phụ đề → Tự động dịch → Tiếng Việt). Chọn theo tiêu đề, đã kiểm video tồn tại ngày 2/1/2027; thầy nên xem trước khi dạy. */
const CN_VIDEO = {
  "11-8": [["v-K3uYJMDqA", "Máy tiện CNC hoạt động thế nào", "Inside Technical Problems"]],
  "11-10": [["v-K3uYJMDqA", "Máy tiện CNC hoạt động thế nào", "Inside Technical Problems"]],
  "11-17": [["ZSkB3zrU8T4", "Động cơ ô tô 4 kì – hoạt hình 3D", "CARinfo3d"]],
  "11-18": [["ZSkB3zrU8T4", "Động cơ ô tô 4 kì – hoạt hình 3D", "CARinfo3d"], ["n43QBPZZ6pQ", "Động cơ diesel 4 kì – hoạt hình 3D", "saVRee"]],
  "11-19": [["ZSkB3zrU8T4", "Các cơ cấu trong động cơ 4 kì – hoạt hình 3D", "CARinfo3d"]],
  "11-22": [["yYAw79386WI", "Bộ vi sai hoạt động thế nào (phim kĩ thuật 1937)", "US Auto Industry"]],
  "11-25": [["aw3PwDwYnf8", "Hệ thống chống bó cứng phanh ABS – hoạt hình 3D", "KidsOne"]],
  "12-3": [["4oRT7PoXSS0", "Điện ba pha hoạt động thế nào", "The Engineering Mindset"]],
  "12-16": [["XhER5kzxJ0E", "Mạch chỉnh lưu hoạt động thế nào", "GGHH Animations"], ["CQtSS6g00h0", "Transistor hoạt động thế nào", "The Engineering Mindset"]],
  "12-25": [["U1J92nkU6iU", "Arduino tự chỉnh độ sáng LED bằng quang trở", "DigiTech Dynamo"], ["ezzqJkH0Ef8", "Bo mạch Arduino Uno: các chân và chức năng", "SensorStack-easy"]],
  "12-26": [["U1J92nkU6iU", "Arduino tự chỉnh độ sáng LED bằng quang trở", "DigiTech Dynamo"]],
  "10-4": [["eqCO08Qpv1U", "In 3D hoạt động thế nào (hoạt hình 3D)", "FourDimensionLab"]],
  "10-9": [["JTIHExNsVxs", "Hình chiếu vuông góc (góc chiếu thứ nhất) từng bước – video dài", "Tutor Ayodele"]],
  "11-7": [["7JZJOq3iGTw", "Đúc trong khuôn cát – quy trình", "Dawang Metals"], ["flTPiOddlP4", "Phay CNC hoạt động thế nào (1 phút)", "Protolabs"]],
  "11-12": [["g3RxpoQ-KO4", "Robot trong nhà máy sản xuất ô tô", "POMS"]],
  "11-13": [["g3RxpoQ-KO4", "Robot trong nhà máy sản xuất ô tô", "POMS"]],
  "11-20": [["k0ovUHEOtyE", "Hệ thống làm mát động cơ – hoạt hình 3D", "CARinfo3d"], ["5qvoQ7iYifI", "Hệ thống bôi trơn: bơm dầu, lọc dầu, đèn áp suất dầu – 3D", "Auto Oprema"]],
  "11-23": [["PRhAG3yZojY", "Hệ thống treo ô tô: lò xo, giảm chấn, tay đòn", "The Auto Learning Project"]],
  "11-24": [["Z1Y14AejfQU", "Hệ thống lái bánh răng – thanh răng", "Engineering Explained"]],
  "12-4": [["Qo3r1hLAQns", "Hành trình điện năng từ nhà máy đến nhà em", "Svět energie"], ["9PvQPneQNRA", "Truyền tải điện và máy biến áp", "Australian Control Engineering"]],
  "12-5": [["IdPTuwKEfmA", "Nhà máy nhiệt điện hoạt động thế nào", "Sabin Civil Engineering"], ["rnPEtwQtmGQ", "Thuỷ điện hoạt động thế nào", "Robert Woodman"], ["4do1-H-XKVM", "Tua bin gió tạo ra điện thế nào", "BluEarth Renewables"]],
  "12-7": [["bOAPHrscqlY", "Dây pha, dây trung tính, dây nối đất – video dài", "Weirdward Bound"]],
  "12-8": [["bOAPHrscqlY", "Dây pha, dây trung tính, dây nối đất – video dài", "Weirdward Bound"]],
  "12-9": [["4bjp7cyKiFQ", "Aptomat (cầu dao tự động) hoạt động thế nào – 3D", "Learning Engineering"], ["mNzbsvzZTK4", "Thiết bị chống dòng rò (RCCB) hoạt động thế nào", "Electrical lectures"]],
  "12-11": [["mNzbsvzZTK4", "Thiết bị chống dòng rò (RCCB) hoạt động thế nào", "Electrical lectures"], ["FUkcCtEFI4U", "Điện giật xảy ra thế nào và cách phòng tránh", "SafetyVideos.com"]],
  "12-15": [["X4EUwTwZ110", "Tụ điện hoạt động thế nào", "The Engineering Mindset"], ["KSylo01n5FY", "Cuộn cảm hoạt động thế nào", "The Engineering Mindset"]],
  "12-18": [["2NXMnwzLn94", "Transistor thật sự hoạt động thế nào – video dài", "Weirdward Bound"]],
  "12-19": [["xrZlXtu9r1I", "Op-amp lí tưởng – hoạt hình", "Mr_FuzzyPenguin"], ["c-tGooFBnGU", "Op-amp cơ bản trong 5 phút", "Analog Circuit Design"]],
  "12-20": [["xrZlXtu9r1I", "Op-amp lí tưởng – hoạt hình", "Mr_FuzzyPenguin"]],
  "12-21": [["UvI-AMAtrvE", "Cổng AND, OR, NOT", "Computerphile"], ["agJ0WMWFF_o", "Các cổng logic trong 1 phút – hoạt hình", "CalmReels"], ["YAaTqLRfDG0", "Tín hiệu tương tự và tín hiệu số (video dài)", "Engineering Made Easy"]],
  "12-22": [["UvI-AMAtrvE", "Cổng AND, OR, NOT", "Computerphile"]],
  "12-23": [["agJ0WMWFF_o", "Các cổng logic trong 1 phút – hoạt hình", "CalmReels"]],
  "12-24": [["t68MG-kVDCU", "Vi điều khiển là gì, hoạt động thế nào", "RootSaid"], ["ezzqJkH0Ef8", "Bo mạch Arduino Uno: các chân và chức năng", "SensorStack-easy"]],
  "10-10": [["doyJeJSwiLQ", "Hình cắt trong bản vẽ kĩ thuật – cơ bản", "Maker Clan"], ["raLmKoWgLEg", "Hình cắt toàn bộ, hình cắt một nửa, kẻ gạch", "Cadify"]],
  "10-11": [["b_U7onVoG0k", "Phác hình chiếu trục đo cho người mới", "Mr Leisk D&T"]],
  "12-10": [["m_7zy1gfhe8", "Mạch đèn cầu thang hai công tắc hai ngả – hoạt hình", "LearnEngg"]],
  "12-1": [["Qo3r1hLAQns", "Hành trình điện năng từ nhà máy đến nhà em", "Svět energie"], ["c5kVXGRnJfs", "Các loại nhà máy điện – giải thích (video dài)", "GearGlimpse"]],
  "11-9": [["flTPiOddlP4", "Phay CNC hoạt động thế nào (1 phút)", "Protolabs"]],
  "11-11": [["flTPiOddlP4", "Phay CNC hoạt động thế nào (1 phút)", "Protolabs"]],
  "11-21": [["fPjOWekzeGI", "Cấu tạo chung của ô tô – hoạt hình 3D", "CARinfo3d"]],
  "11-15": [["fPjOWekzeGI", "Cấu tạo chung của ô tô – hoạt hình 3D", "CARinfo3d"]],
  "10-3": [["7JZJOq3iGTw", "Đúc trong khuôn cát – quy trình", "Dawang Metals"], ["flTPiOddlP4", "Phay CNC hoạt động thế nào (1 phút)", "Protolabs"]],
  "10-6": [["g3RxpoQ-KO4", "Robot trong nhà máy sản xuất ô tô", "POMS"]],
  "11-3": [["cSPfe77LIGw", "Phân loại vật liệu: kim loại, gốm, polymer, composite", "Engineer Businessman"]],
  "11-4": [["cSPfe77LIGw", "Phân loại vật liệu: kim loại, gốm, polymer, composite", "Engineer Businessman"]],
  "11-5": [["FD4dncoxXRY", "Vật liệu gốm, polymer và composite", "Revision Monkey"]],
  "11-6": [["FD4dncoxXRY", "Vật liệu gốm, polymer và composite", "Revision Monkey"]],
  "12-13": [["YAaTqLRfDG0", "Tín hiệu tương tự và tín hiệu số (video dài)", "Engineering Made Easy"]],
  "12-12": [["qhWLZgEHNKg", "Cách tiết kiệm năng lượng trong nhà", "B&Q"]],
  "10-16": [["5cE6cz9bQ-o", "CAD là gì – giới thiệu các phần mềm thiết kế", "Yantraix"]],
  "10-12": [["U6Evj_VGvhI", "Vẽ phối cảnh một điểm tụ – cơ bản (video dài)", "Diane Wood's Art Lesson Channel"]],
  "11-14": [["ir7ANULPXzA", "An toàn khi làm việc với máy tiện", "CDT Craft, Design & Technology"]],
  "10-21": [["5cE6cz9bQ-o", "CAD là gì – giới thiệu các phần mềm thiết kế", "Yantraix"], ["eqCO08Qpv1U", "In 3D hoạt động thế nào (hoạt hình 3D)", "FourDimensionLab"]],
  "10-14": [["raLmKoWgLEg", "Hình cắt toàn bộ, hình cắt một nửa, kẻ gạch", "Cadify"]]
};
