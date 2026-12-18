# Danh sách mô phỏng tạo bằng tao-mo-phong.py (đọc bằng exec, dùng các hàm hai, truot, nut...).
DS.append(dict(
    tep="vl10-do-toc-do", lop="10",
    ten=("Đo tốc độ bằng cổng quang điện", "Measuring speed with light gates"),
    mo_ta="Mô phỏng thực hành đo tốc độ trung bình và tốc độ tức thời của viên bi lăn trên máng nghiêng bằng hai cổng quang điện (Vật lí 10, Bài 6 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 6: Thực hành đo tốc độ của vật chuyển động (Kết nối tri thức)", "Physics 10 – Lesson 6: Practical – measuring the speed of a moving object"),
    hinh=[dict(id="cv", w=640, h=320, aria="Máng nghiêng, viên bi, cổng quang A và B, đồng hồ đo thời gian"),
          dict(id="dt", w=640, h=260, aria="Đồ thị tốc độ đo được tại cổng B theo quãng đường", tieu=("Tốc độ tức thời tại B theo vị trí", "Instantaneous speed at B against position"), kq="kq-dt")],
    dieu_khien="\n".join([
        dongHo(chu=("Đồng hồ hiện số, độ chia nhỏ nhất 0,001 s.", "Digital timer, resolution 0.001 s.")),
        '''        <div class="dk-dong"><label for="che-do">''' + hai("Cách đo", "Timer mode") + '''</label></div>
        <select id="che-do">
          <option value="AB">Mode A↔B: thời gian bi đi từ A đến B · time from A to B</option>
          <option value="B">Mode B: thời gian bi chắn cổng B · time the ball blocks gate B</option>
        </select>''',
        truot("goc", "Góc nghiêng máng", "Slope angle", "α", 5, 20, 1, 10, "10°"),
        truot("xA", "Vị trí cổng A", "Position of gate A", "x<sub>A</sub>", 0.10, 0.40, 0.05, 0.20, "0,20 m"),
        truot("xB", "Vị trí cổng B", "Position of gate B", "x<sub>B</sub>", 0.30, 0.90, 0.05, 0.60, "0,60 m"),
        hangNut(nut("tha", "Thả bi", "Release"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "α", hai("Cách đo", "Mode"), "s (m)", "t (s)", "v (m/s)"],
    phieu=dict(ten=("Phiếu thực hành", "Worksheet"),
        muc_tieu=("Đo tốc độ trung bình của viên bi giữa hai cổng quang và tốc độ tức thời của bi khi đi qua cổng B.",
                  "Measure the average speed of the ball between two light gates and its instantaneous speed as it passes gate B."),
        buoc=[("Chọn Mode A↔B. Đo 3 lần thời gian t bi đi từ A đến B. Tính tốc độ trung bình v = s/t với s = x<sub>B</sub> − x<sub>A</sub>.",
               "Choose Mode A↔B. Time the ball from A to B three times. Average speed v = s/t, with s = x<sub>B</sub> − x<sub>A</sub>."),
              ("Chọn Mode B. Đo 3 lần thời gian Δt bi chắn tia sáng ở cổng B. Đường kính bi d = 2,00 cm, tốc độ tức thời v ≈ d/Δt.",
               "Choose Mode B. Time how long the ball blocks gate B three times. With ball diameter d = 2.00 cm, the instantaneous speed is v ≈ d/Δt."),
              ("Dời cổng B tới 4 – 5 vị trí khác nhau, đo tốc độ tức thời ở mỗi vị trí và xem đồ thị.",
               "Move gate B to four or five positions, measure the instantaneous speed at each and look at the graph.")],
        cau_hoi=[("Vì sao tốc độ trung bình giữa A và B nhỏ hơn tốc độ tức thời tại B?", "Why is the average speed between A and B less than the instantaneous speed at B?"),
                 ("Δt ở Mode B rất nhỏ (cỡ 0,02 s). Độ chia 0,001 s của đồng hồ gây sai số tỉ đối khoảng bao nhiêu phần trăm?", "Δt in Mode B is very short (about 0.02 s). Roughly what percentage error does the 0.001 s resolution cause?"),
                 ("Tăng góc nghiêng thì tốc độ tại B thay đổi thế nào? Vì sao?", "How does the speed at B change when the slope is steeper? Why?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Bi thép đường kính 2,00 cm lăn không trượt: a = (5/7)·g·sinα, g = 9,78 m/s²; bỏ qua ma sát lăn. Đồng hồ làm tròn tới 0,001 s.",
          "Simulation written for Góc Lý - Tin. A 2.00 cm steel ball rolls without slipping: a = (5/7)·g·sinα, g = 9.78 m/s²; rolling friction is ignored. The timer rounds to 0.001 s."),
    js=["loi/co-hoc-10.js?v=1", "vl10-do-toc-do.js?v=2"],
))
DS.append(dict(
    tep="vl10-bien-doi-deu", lop="10",
    ten=("Chuyển động thẳng biến đổi đều", "Uniformly accelerated motion"),
    mo_ta="Mô phỏng chuyển động thẳng biến đổi đều: chọn vận tốc đầu và gia tốc, xem đồ thị v–t, d–t; diện tích dưới đồ thị v–t bằng độ dịch chuyển (Vật lí 10, Bài 8, 9 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 8: Chuyển động biến đổi. Gia tốc; Bài 9: Chuyển động thẳng biến đổi đều (Kết nối tri thức)", "Physics 10 – Lesson 8: Accelerated motion. Acceleration; Lesson 9: Uniformly accelerated motion"),
    hinh=[dict(id="cv", w=640, h=200, aria="Ô tô chạy trên đường thẳng có vạch chia mét"),
          dict(id="dt", w=640, h=420, aria="Đồ thị vận tốc và độ dịch chuyển theo thời gian", tieu=("Đồ thị v–t và d–t", "v–t and d–t graphs"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("v0", "Vận tốc đầu", "Initial velocity", "v<sub>0</sub>", -6, 12, 1, 2, "2 m/s"),
        truot("a", "Gia tốc", "Acceleration", "a", -3, 3, 0.5, 1, "1 m/s²"),
        chon("dien-tich", "Tô diện tích dưới đồ thị v–t", "Shade the area under the v–t graph"),
        hangNut(nut("chay", "Chạy", "Run"), nut("lai", "Về t = 0", "Reset", "phu")),
        soLieu(),
        '        <p class="cong-thuc" id="pt"></p>',
    ]),
    phieu=dict(
        muc_tieu=("Nhận biết chuyển động nhanh dần, chậm dần qua dấu của a và v; đọc gia tốc từ độ dốc đồ thị v–t, độ dịch chuyển từ diện tích dưới đồ thị.",
                  "Tell speeding up from slowing down from the signs of a and v; read the acceleration from the gradient of the v–t graph and the displacement from the area under it."),
        buoc=[("Đặt v<sub>0</sub> = 2 m/s, a = 1 m/s². Chạy và đọc v, d tại t = 4 s. Kiểm tra bằng công thức v = v<sub>0</sub> + at, d = v<sub>0</sub>t + at²/2.",
               "Set v<sub>0</sub> = 2 m/s, a = 1 m/s². Run and read v and d at t = 4 s. Check with v = v<sub>0</sub> + at and d = v<sub>0</sub>t + at²/2."),
              ("Đặt v<sub>0</sub> = 8 m/s, a = −2 m/s². Xe dừng lại lúc nào? Sau đó xe chuyển động ra sao?",
               "Set v<sub>0</sub> = 8 m/s, a = −2 m/s². When does the car stop? What happens after that?"),
              ("Bật tô diện tích, so sánh diện tích dưới đồ thị v–t với d đọc được.", "Turn on shading and compare the area under the v–t graph with the reading of d.")],
        cau_hoi=[("Chuyển động là nhanh dần đều khi nào, chậm dần đều khi nào? (Xét dấu a·v.)", "When is the motion speeding up and when is it slowing down? (Look at the sign of a·v.)"),
                 ("Đồ thị d–t có dạng gì? Độ dốc của nó tại mỗi thời điểm cho biết đại lượng nào?", "What shape is the d–t graph? What does its gradient at each instant tell you?"),
                 ("Chứng tỏ v² − v<sub>0</sub>² = 2ad bằng số liệu em đọc được.", "Use your readings to show that v² − v<sub>0</sub>² = 2ad.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. v = v₀ + at; d = v₀t + at²/2; trục Ox chiều dương sang phải.",
          "Simulation written for Góc Lý - Tin. v = v₀ + at; d = v₀t + at²/2; the positive direction is to the right."),
    js=["loi/co-hoc-10.js?v=1", "vl10-bien-doi-deu.js?v=2"],
))
DS.append(dict(
    tep="vl10-newton-2", lop="10",
    ten=("Định luật II Newton", "Newton's second law"),
    mo_ta="Mô phỏng thí nghiệm kiểm chứng định luật II Newton: xe trên máng đệm khí được quả nặng kéo qua ròng rọc, đo gia tốc bằng cổng quang; vẽ đồ thị a theo F và a theo 1/m (Vật lí 10, Bài 15 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 15: Định luật 2 Newton (Kết nối tri thức)", "Physics 10 – Lesson 15: Newton's second law"),
    hinh=[dict(id="cv", w=640, h=330, aria="Xe trên máng đệm khí, ròng rọc, quả nặng treo, cổng quang"),
          dict(id="dt", w=640, h=280, aria="Đồ thị gia tốc theo lực kéo hoặc theo nghịch đảo khối lượng", tieu=("Đồ thị gia tốc", "Acceleration graph"), kq="kq-dt")],
    dieu_khien="\n".join([
        dongHo(chu=("Đồng hồ đo thời gian từ lúc thả xe đến khi xe chắn cổng quang.", "The timer runs from release until the cart blocks the light gate.")),
        truot("M", "Khối lượng xe (kể cả gia trọng)", "Mass of cart (with added masses)", "M", 0.20, 0.50, 0.01, 0.30, "0,30 kg"),
        truot("m", "Khối lượng quả nặng treo", "Hanging mass", "m", 0.010, 0.050, 0.010, 0.020, "20 g"),
        truot("s", "Quãng đường tới cổng quang", "Distance to the light gate", "s", 0.30, 0.70, 0.05, 0.50, "0,50 m"),
        hangNut(nut("tha", "Thả xe", "Release"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
        '''        <div class="dk-dong"><label for="truc">''' + hai("Trục hoành đồ thị", "Graph x-axis") + '''</label></div>
        <select id="truc">
          <option value="F">a theo F (giữ M + m không đổi) · a against F (constant M + m)</option>
          <option value="m">a theo 1/(M + m) (giữ F không đổi) · a against 1/(M + m) (constant F)</option>
        </select>''',
    ]),
    bang=[hai("Lần", "Trial"), "M (kg)", "m (kg)", "F = mg (N)", "M + m (kg)", "t (s)", "a = 2s/t² (m/s²)", "F/(M + m)"],
    phieu=dict(
        muc_tieu=("Kiểm chứng gia tốc tỉ lệ thuận với lực tác dụng và tỉ lệ nghịch với khối lượng của vật: a = F/m.",
                  "Check that the acceleration is proportional to the resultant force and inversely proportional to the mass: a = F/m."),
        buoc=[("Giữ tổng khối lượng không đổi: lần lượt đặt (M; m) = (0,34 kg; 10 g), (0,33 kg; 20 g), (0,32 kg; 30 g)… nghĩa là chuyển dần 10 g từ xe sang móc treo, tổng luôn 0,35 kg. Mỗi cặp đo 2 lần. Chọn đồ thị a theo F.",
               "Keep the total mass constant: set (M; m) = (0.34 kg; 10 g), (0.33 kg; 20 g), (0.32 kg; 30 g)… that is, move 10 g at a time from the cart to the hanger, so the total stays 0.35 kg. Time each pair twice. Choose the a against F graph."),
              ("Giữ lực kéo không đổi (m = 20 g), tăng M từ 0,20 kg đến 0,50 kg. Chọn đồ thị a theo 1/(M + m).",
               "Keep the pulling force constant (m = 20 g) and raise M from 0.20 kg to 0.50 kg. Choose the a against 1/(M + m) graph."),
              ("Tính gia tốc từ a = 2s/t² (xe bắt đầu từ nghỉ), so sánh với F/(M + m).",
               "Work out the acceleration from a = 2s/t² (the cart starts from rest) and compare it with F/(M + m).")],
        cau_hoi=[("Vì sao khi chuyển gia trọng từ xe sang móc treo thì khối lượng của hệ không đổi nhưng lực kéo thay đổi?", "Why does moving a mass from the cart to the hanger change the pulling force but not the mass of the system?"),
                 ("Đồ thị a theo F là đường gì? Hệ số góc của nó bằng đại lượng nào?", "What shape is the a against F graph? What does its gradient equal?"),
                 ("Nếu máng còn ma sát nhỏ, đường thẳng a theo F sẽ thay đổi thế nào?", "If the track had a little friction, how would the a against F line change?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Bỏ qua ma sát, khối lượng dây và ròng rọc: a = mg/(M + m), g = 9,78 m/s². Thời gian đo có sai số ngẫu nhiên khoảng 0,004 s. Hoạt hình chạy chậm lại cho dễ quan sát.",
          "Simulation written for Góc Lý - Tin. Friction and the mass of the string and pulley are ignored: a = mg/(M + m), g = 9.78 m/s². Timings carry a random error of about 0.004 s. The animation is slowed down so it is easy to watch."),
    js=["loi/co-hoc-10.js?v=1", "vl10-newton-2.js?v=2"],
))
DS.append(dict(
    tep="vl10-ma-sat", lop="10",
    ten=("Đo hệ số ma sát trượt trên mặt phẳng nghiêng", "Measuring the coefficient of sliding friction on a slope"),
    mo_ta="Mô phỏng đo hệ số ma sát trượt: khối gỗ trượt trên mặt phẳng nghiêng, đo quãng đường và thời gian bằng cổng quang, tính μ = tanα − 2s/(g t² cosα); hiện các lực P, N, Fms (Vật lí 10, Bài 18 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 18: Lực ma sát (Kết nối tri thức)", "Physics 10 – Lesson 18: Friction"),
    hinh=[dict(id="cv", w=640, h=330, aria="Khối gỗ trên mặt phẳng nghiêng có thước, cổng quang và các vectơ lực")],
    dieu_khien="\n".join([
        dongHo(chu=("Đồng hồ đo thời gian từ lúc thả khối gỗ đến khi chắn cổng quang.", "The timer runs from release until the block blocks the light gate.")),
        '''        <div class="dk-dong"><label for="mat">''' + hai("Mặt tiếp xúc", "Surface") + '''</label></div>
        <select id="mat">
          <option value="go">Gỗ trên gỗ · wood on wood</option>
          <option value="nhom">Gỗ trên nhôm · wood on aluminium</option>
          <option value="nhua">Gỗ trên nhựa · wood on plastic</option>
        </select>''',
        truot("goc", "Góc nghiêng", "Slope angle", "α", 10, 40, 1, 25, "25°"),
        truot("s", "Quãng đường tới cổng quang", "Distance to the light gate", "s", 0.30, 0.80, 0.05, 0.60, "0,60 m"),
        chon("luc", "Hiện các lực tác dụng lên khối gỗ", "Show the forces on the block"),
        hangNut(nut("tha", "Thả khối gỗ", "Release"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Mặt", "Surface"), "α", "s (m)", "t (s)", "a = 2s/t² (m/s²)", "μ"],
    phieu=dict(
        muc_tieu=("Đo hệ số ma sát trượt giữa khối gỗ và mặt phẳng nghiêng; nhận ra μ phụ thuộc vật liệu mặt tiếp xúc, không phụ thuộc góc nghiêng.",
                  "Measure the coefficient of sliding friction between the block and the slope; see that μ depends on the surfaces, not on the angle."),
        buoc=[("Bật hiện lực. Tăng dần góc nghiêng từ 10° đến khi khối gỗ bắt đầu trượt. Ghi góc đó.",
               "Show the forces. Raise the angle from 10° until the block starts to slide. Write that angle down."),
              ("Chọn một góc lớn hơn, đo 3 lần thời gian t trượt hết quãng đường s. Mô phỏng tính a = 2s/t² và μ = tanα − a/(g cosα).",
               "Pick a larger angle and time the block over the distance s three times. The simulation works out a = 2s/t² and μ = tan α − a/(g cos α)."),
              ("Đổi góc nghiêng, đo tiếp. Đổi mặt tiếp xúc, so sánh μ.", "Change the angle and measure again. Change the surface and compare μ.")],
        cau_hoi=[("Viết định luật II Newton cho khối gỗ theo phương mặt nghiêng để suy ra công thức tính μ.", "Write Newton's second law along the slope to derive the formula for μ."),
                 ("Khi góc nghiêng tăng, lực ma sát trượt tăng hay giảm? Vì sao?", "When the slope gets steeper, does the sliding friction force increase or decrease? Why?"),
                 ("Góc nghiêng nhỏ nhất làm khối gỗ trượt cho biết điều gì về hệ số ma sát?", "What does the smallest angle at which the block slides tell you about the coefficient of friction?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. a = g(sinα − μcosα), g = 9,78 m/s²; lấy hệ số ma sát nghỉ cực đại bằng hệ số ma sát trượt cho đơn giản. Thời gian đo có sai số ngẫu nhiên khoảng 0,003 s. Vectơ lực vẽ theo tỉ lệ cho vật 1 kg.",
          "Simulation written for Góc Lý - Tin. a = g(sin α − μ cos α), g = 9.78 m/s²; for simplicity the limiting static coefficient equals the sliding one. Timings carry a random error of about 0.003 s. Force arrows are drawn to scale for a 1 kg block."),
    js=["loi/co-hoc-10.js?v=1", "vl10-ma-sat.js?v=2"],
))
DS.append(dict(
    tep="vl10-hooke", lop="10",
    ten=("Định luật Hooke", "Hooke's law"),
    mo_ta="Mô phỏng thí nghiệm định luật Hooke: treo quả nặng 50 g vào lò xo, đọc chiều dài trên thước, vẽ đồ thị lực đàn hồi theo độ dãn và tìm độ cứng k (Vật lí 10, Bài 33 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 33: Biến dạng của vật rắn (Kết nối tri thức)", "Physics 10 – Lesson 33: Deformation of solids"),
    hinh=[dict(id="cv", w=640, h=400, aria="Lò xo treo trên giá, thước đo chiều dài và các quả nặng 50 g"),
          dict(id="dt", w=640, h=280, aria="Đồ thị lực đàn hồi theo độ dãn của lò xo", tieu=("Lực đàn hồi theo độ dãn", "Elastic force against extension"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="lo-xo">''' + hai("Chọn lò xo", "Spring") + '''</label></div>
        <select id="lo-xo">
          <option value="25">Lò xo 1 · spring 1</option>
          <option value="50">Lò xo 2 · spring 2</option>
        </select>''',
        '        <p class="ket-qua" id="so-qua">0 × 50 g = 0 g</p>',
        hangNut(nut("them", "Treo thêm 1 quả", "Add a mass"), nut("bot", "Bỏ bớt 1 quả", "Remove a mass", "phu")),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Lò xo", "Spring"), "m (kg)", "F = mg (N)", "l (cm)", "Δl = l − l₀ (cm)"],
    phieu=dict(
        muc_tieu=("Kiểm chứng lực đàn hồi tỉ lệ với độ dãn của lò xo, F = k·Δl, và xác định độ cứng k.",
                  "Check that the elastic force is proportional to the extension of the spring, F = k·Δl, and find the spring constant k."),
        buoc=[("Chưa treo quả nặng, đọc chiều dài tự nhiên l₀ ngang kim đỏ (10,0 cm).", "With no mass on, read the natural length l₀ level with the red pointer (10.0 cm)."),
              ("Treo lần lượt 1 đến 6 quả nặng 50 g. Đợi lò xo đứng yên rồi bấm Ghi số đo.", "Hang 1 to 6 masses of 50 g one at a time. Wait until the spring is still, then press Record reading."),
              ("Làm lại với lò xo 2. So sánh hai đường thẳng trên đồ thị.", "Repeat with spring 2. Compare the two lines on the graph.")],
        cau_hoi=[("Khi vật cân bằng, lực đàn hồi của lò xo bằng bao nhiêu? Vì sao?", "When the mass hangs at rest, how big is the elastic force? Why?"),
                 ("Đồ thị F theo Δl có dạng gì? Hệ số góc cho biết điều gì?", "What shape is the graph of F against Δl? What does its gradient tell you?"),
                 ("Lò xo nào cứng hơn? Căn cứ vào đâu?", "Which spring is stiffer? How can you tell?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. F = k·Δl, g = 9,78 m/s²; lò xo nhẹ, chưa vượt giới hạn đàn hồi. Đọc thước có sai số ngẫu nhiên khoảng 0,4 mm.",
          "Simulation written for Góc Lý - Tin. F = k·Δl, g = 9.78 m/s²; the spring is light and stays within its elastic limit. Readings carry a random error of about 0.4 mm."),
    js=["loi/co-hoc-10.js?v=1", "vl10-hooke.js?v=2"],
))
DS.append(dict(
    tep="vl10-co-nang", lop="10",
    ten=("Bảo toàn cơ năng – con lắc đơn", "Conservation of mechanical energy – simple pendulum"),
    mo_ta="Mô phỏng con lắc đơn: quan sát động năng, thế năng, cơ năng biến đổi theo thời gian; cơ năng bảo toàn khi không có lực cản và giảm khi có lực cản (Vật lí 10, Bài 26 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 26: Cơ năng và định luật bảo toàn cơ năng (Kết nối tri thức)", "Physics 10 – Lesson 26: Mechanical energy and its conservation"),
    hinh=[dict(id="cv", w=640, h=360, aria="Con lắc đơn dao động và ba cột động năng, thế năng, cơ năng"),
          dict(id="dt", w=640, h=260, aria="Đồ thị động năng, thế năng, cơ năng theo thời gian", tieu=("Năng lượng theo thời gian", "Energy against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("L", "Chiều dài dây", "String length", "L", 0.30, 1.50, 0.05, 1.00, "1,00 m"),
        truot("th0", "Góc lệch ban đầu", "Starting angle", "θ<sub>0</sub>", 5, 60, 1, 30, "30°"),
        truot("m", "Khối lượng quả nặng", "Mass of the bob", "m", 0.05, 0.50, 0.05, 0.20, "200 g"),
        chon("can", "Có lực cản không khí", "Include air resistance"),
        hangNut(nut("chay", "Thả con lắc", "Release"), nut("lai", "Đặt lại", "Reset", "phu")),
        soLieu(),
    ]),
    phieu=dict(
        muc_tieu=("Thấy động năng và thế năng chuyển hoá qua lại, cơ năng W = Wđ + Wt không đổi khi chỉ có trọng lực sinh công.",
                  "See kinetic and potential energy change into each other while the total W = KE + PE stays constant when only gravity does work."),
        buoc=[("Đặt L = 1 m, θ₀ = 30°, m = 200 g. Thả con lắc. Ở vị trí nào Wđ lớn nhất, Wt lớn nhất?", "Set L = 1 m, θ₀ = 30°, m = 200 g. Release. Where is KE largest? Where is PE largest?"),
              ("Tạm dừng tại vài vị trí, ghi Wđ, Wt, W. Kiểm tra W = mgL(1 − cosθ₀).", "Pause at a few positions and write down KE, PE and W. Check that W = mgL(1 − cos θ₀)."),
              ("Bật lực cản, quan sát đồ thị cơ năng.", "Turn on air resistance and watch the graph of the total energy.")],
        cau_hoi=[("Tính tốc độ của quả nặng ở vị trí thấp nhất theo L, g, θ₀. So sánh với số đo v.", "Find the speed of the bob at the lowest point in terms of L, g and θ₀. Compare with the reading of v."),
                 ("Tốc độ ở vị trí thấp nhất có phụ thuộc khối lượng m không? Vì sao?", "Does the speed at the lowest point depend on the mass m? Why?"),
                 ("Khi có lực cản, phần cơ năng mất đi chuyển thành dạng năng lượng nào?", "With air resistance, what does the lost mechanical energy turn into?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Phương trình θ'' = −(g/L)sinθ (không dùng gần đúng góc nhỏ), giải bằng Runge–Kutta 4; g = 9,78 m/s²; mốc thế năng tại vị trí thấp nhất. Lực cản lấy tỉ lệ với vận tốc.",
          "Simulation written for Góc Lý - Tin. θ'' = −(g/L) sin θ (no small-angle approximation), solved with Runge–Kutta 4; g = 9.78 m/s²; potential energy is zero at the lowest point. Drag is taken proportional to velocity."),
    js=["loi/co-hoc-10.js?v=1", "vl10-co-nang.js?v=2"],
))
DS.append(dict(
    tep="vl10-va-cham", lop="10",
    ten=("Va chạm trên đệm khí – bảo toàn động lượng", "Collisions on an air track – conservation of momentum"),
    mo_ta="Mô phỏng thực hành xác định động lượng hai xe trước và sau va chạm đàn hồi, va chạm mềm trên đệm khí; đo vận tốc bằng cổng quang, so sánh động lượng và động năng (Vật lí 10, Bài 29, 30 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 29: Định luật bảo toàn động lượng; Bài 30: Thực hành xác định động lượng của vật trước và sau va chạm (Kết nối tri thức)", "Physics 10 – Lessons 29–30: Conservation of momentum; practical on momentum before and after a collision"),
    hinh=[dict(id="cv", w=640, h=300, aria="Hai xe trên máng đệm khí, hai cổng quang")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="kieu">''' + hai("Kiểu va chạm", "Collision type") + '''</label></div>
        <select id="kieu">
          <option value="dh">Đàn hồi (lắp lò xo lá) · elastic (spring buffers)</option>
          <option value="m">Mềm (lắp băng dính gai, hai xe dính nhau) · inelastic (Velcro, carts stick)</option>
        </select>''',
        truot("m1", "Khối lượng xe 1", "Mass of cart 1", "m<sub>1</sub>", 0.10, 0.50, 0.05, 0.25, "250 g"),
        truot("m2", "Khối lượng xe 2 (đứng yên)", "Mass of cart 2 (at rest)", "m<sub>2</sub>", 0.10, 0.50, 0.05, 0.25, "250 g"),
        truot("v1", "Vận tốc xe 1 trước va chạm", "Velocity of cart 1 before", "v<sub>1</sub>", 0.20, 1.00, 0.05, 0.50, "0,50 m/s"),
        hangNut(nut("tha", "Đẩy xe 1", "Push cart 1"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Kiểu", "Type"), "m₁ (kg)", "m₂ (kg)", "v₁ (m/s)", "v₁' (m/s)", "v₂' (m/s)", hai("p trước", "p before"), hai("p sau", "p after"), hai("Wđ trước (mJ)", "KE before (mJ)"), hai("Wđ sau (mJ)", "KE after (mJ)")],
    phieu=dict(
        muc_tieu=("Xác định động lượng của hệ hai xe trước và sau va chạm; kiểm chứng định luật bảo toàn động lượng; so sánh động năng trong va chạm đàn hồi và va chạm mềm.",
                  "Find the momentum of the two carts before and after a collision; check conservation of momentum; compare the kinetic energy in elastic and inelastic collisions."),
        buoc=[("Chọn va chạm đàn hồi, m₁ = m₂ = 250 g. Đẩy xe 1. Vận tốc đo bằng cổng quang: v = d/Δt với tấm chắn d = 2,0 cm.", "Choose an elastic collision with m₁ = m₂ = 250 g. Push cart 1. The light gates give v = d/Δt with a 2.0 cm card."),
              ("Đổi m₂ = 500 g rồi m₂ = 100 g, đo tiếp. Chú ý dấu của v₁' (chiều dương sang phải).", "Change m₂ to 500 g, then 100 g, and measure again. Watch the sign of v₁' (positive to the right)."),
              ("Chọn va chạm mềm, lặp lại. So sánh p trước, p sau và Wđ trước, Wđ sau.", "Choose an inelastic collision and repeat. Compare p before and after, and KE before and after.")],
        cau_hoi=[("Trong những lần đo, động lượng của hệ trước và sau va chạm có bằng nhau không? Vì sao chỉ gần bằng?", "Is the momentum of the system the same before and after each collision? Why only nearly the same?"),
                 ("Trong va chạm mềm, phần động năng bị mất đi đâu?", "In the inelastic collision, where does the lost kinetic energy go?"),
                 ("Khi m₁ = m₂ và va chạm đàn hồi, hai xe trao đổi vận tốc. Giải thích bằng hai định luật bảo toàn.", "When m₁ = m₂ and the collision is elastic, the carts swap velocities. Explain this with the two conservation laws.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Bỏ qua ma sát trên đệm khí; va chạm đàn hồi (e = 1) và mềm (e = 0); thời gian chắn cổng làm tròn tới 0,001 s nên vận tốc đo có sai số nhỏ.",
          "Simulation written for Góc Lý - Tin. Friction on the air track is ignored; elastic (e = 1) and inelastic (e = 0) collisions; gate times are rounded to 0.001 s, so the measured velocities carry a small error."),
    js=["loi/co-hoc-10.js?v=1", "vl10-va-cham.js?v=1"],
))
DS.append(dict(
    tep="vl10-tron-deu", lop="10",
    ten=("Chuyển động tròn đều – gia tốc hướng tâm", "Uniform circular motion – centripetal acceleration"),
    mo_ta="Mô phỏng chuyển động tròn đều: vectơ vận tốc tiếp tuyến, gia tốc hướng tâm; tính tốc độ góc, tốc độ, gia tốc và lực hướng tâm khi đổi bán kính, chu kì, khối lượng (Vật lí 10, Bài 31, 32 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 31: Động học của chuyển động tròn đều; Bài 32: Lực hướng tâm và gia tốc hướng tâm (Kết nối tri thức)", "Physics 10 – Lessons 31–32: Kinematics of uniform circular motion; centripetal force and acceleration"),
    hinh=[dict(id="cv", w=640, h=400, aria="Vật chuyển động tròn đều trên đĩa quay, vectơ vận tốc và gia tốc hướng tâm")],
    dieu_khien="\n".join([
        truot("r", "Bán kính quỹ đạo", "Radius", "r", 0.10, 0.55, 0.05, 0.40, "0,40 m"),
        truot("T", "Chu kì quay", "Period", "T", 0.5, 6, 0.5, 3, "3,0 s"),
        truot("m", "Khối lượng vật", "Mass", "m", 0.05, 0.50, 0.05, 0.10, "100 g"),
        chon("vec", "Hiện vectơ vận tốc và gia tốc", "Show velocity and acceleration vectors"),
        hangNut(nut("chay", "Tạm dừng", "Pause")),
        soLieu(),
    ]),
    phieu=dict(
        muc_tieu=("Nhận biết vectơ vận tốc luôn tiếp tuyến, gia tốc luôn hướng vào tâm; vận dụng ω = 2π/T, v = ωr, a<sub>ht</sub> = v²/r = ω²r, F<sub>ht</sub> = m·a<sub>ht</sub>.",
                  "See that the velocity is always along the tangent and the acceleration always points to the centre; use ω = 2π/T, v = ωr, a = v²/r = ω²r, F = m·a."),
        buoc=[("Bật hiện vectơ. Quan sát độ lớn và hướng của v, a khi vật quay.", "Turn on the vectors. Watch the size and direction of v and a as the object goes round."),
              ("Giữ T = 3 s, tăng r từ 0,1 m đến 0,5 m. Ghi v và a<sub>ht</sub>.", "Keep T = 3 s and raise r from 0.1 m to 0.5 m. Write down v and the centripetal acceleration."),
              ("Giữ r = 0,4 m, giảm T. Khi T giảm một nửa thì a<sub>ht</sub> tăng mấy lần?", "Keep r = 0.4 m and lower T. When T halves, how many times bigger is the centripetal acceleration?")],
        cau_hoi=[("Chuyển động tròn đều có tốc độ không đổi, vì sao vẫn có gia tốc?", "The speed is constant in uniform circular motion. Why is there still an acceleration?"),
                 ("Với cùng chu kì, điểm ở xa tâm hay gần tâm có tốc độ lớn hơn?", "For the same period, does a point far from the centre or near it move faster?"),
                 ("Lực nào đóng vai trò lực hướng tâm giữ vật nằm trên đĩa quay?", "Which force acts as the centripetal force that keeps the object on the turntable?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. ω = 2π/T, v = ωr, a = v²/r, F = ma. Đĩa quay ngược chiều kim đồng hồ. Vectơ gia tốc được giới hạn độ dài khi quá lớn.",
          "Simulation written for Góc Lý - Tin. ω = 2π/T, v = ωr, a = v²/r, F = ma. The disc turns anticlockwise. Very long acceleration arrows are capped."),
    js=["loi/co-hoc-10.js?v=1", "vl10-tron-deu.js?v=2"],
))
DS.append(dict(
    tep="vl10-tong-hop-luc", lop="10",
    ten=("Tổng hợp hai lực đồng quy", "Adding two concurrent forces"),
    mo_ta="Mô phỏng tổng hợp hai lực đồng quy theo quy tắc hình bình hành; so sánh hợp lực tính được với số chỉ lực kế giữ cân bằng (Vật lí 10, Bài 13 và bài thực hành tổng hợp lực – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 13: Tổng hợp và phân tích lực. Cân bằng lực; bài thực hành tổng hợp lực (Kết nối tri thức)", "Physics 10 – Lesson 13: Adding and resolving forces. Equilibrium; practical on adding forces"),
    hinh=[dict(id="cv", w=640, h=400, aria="Hai lực F1, F2 đồng quy, hình bình hành và hợp lực F, lực cân bằng F3")],
    dieu_khien="\n".join([
        truot("F1", "Độ lớn lực F₁", "Size of F₁", "F<sub>1</sub>", 0.5, 6, 0.1, 3, "3,0 N"),
        truot("F2", "Độ lớn lực F₂", "Size of F₂", "F<sub>2</sub>", 0.5, 6, 0.1, 4, "4,0 N"),
        truot("al", "Góc giữa hai lực", "Angle between the forces", "α", 0, 180, 5, 90, "90°"),
        chon("hbh", "Vẽ hình bình hành và hợp lực", "Draw the parallelogram and the resultant"),
        soLieu(),
        hangNut(nut("ghi", "Đọc lực kế F₃", "Read balance F₃"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "F₁ (N)", "F₂ (N)", "α", hai("F₃ đo (N)", "F₃ read (N)"), hai("F tính (N)", "F worked out (N)"), hai("Sai lệch", "Difference")],
    phieu=dict(
        muc_tieu=("Tổng hợp hai lực đồng quy bằng quy tắc hình bình hành; kiểm chứng hợp lực F = √(F₁² + F₂² + 2F₁F₂cosα) bằng lực kế giữ cân bằng.",
                  "Add two concurrent forces with the parallelogram rule; check that F = √(F₁² + F₂² + 2F₁F₂ cos α) using a balance that holds the ring still."),
        buoc=[("Đặt F₁ = 3 N, F₂ = 4 N, α = 90°. Đọc F trên bảng số liệu và kiểm tra bằng định lí Py-ta-go.", "Set F₁ = 3 N, F₂ = 4 N, α = 90°. Read F and check it with Pythagoras."),
              ("Đổi α từ 0° đến 180°. Ghi F lớn nhất, nhỏ nhất và góc ứng với chúng.", "Change α from 0° to 180°. Write down the largest and smallest F and the angles they happen at."),
              ("Bấm Đọc lực kế F₃ ở vài cấu hình. So sánh F₃ đo với F tính.", "Press Read balance F₃ for a few set-ups. Compare F₃ with the F you work out.")],
        cau_hoi=[("Vì sao lực kế F₃ giữ vòng nhẫn cân bằng phải có độ lớn bằng hợp lực F và ngược chiều?", "Why must the balance F₃ that holds the ring still be equal in size and opposite in direction to F?"),
                 ("Chứng tỏ |F₁ − F₂| ≤ F ≤ F₁ + F₂.", "Show that |F₁ − F₂| ≤ F ≤ F₁ + F₂."),
                 ("Hai lực 3 N và 4 N có thể có hợp lực 8 N không? Vì sao?", "Can forces of 3 N and 4 N have a resultant of 8 N? Why?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Hợp lực theo quy tắc hình bình hành; lực kế F₃ có độ chia 0,1 N và sai số ngẫu nhiên nhỏ.",
          "Simulation written for Góc Lý - Tin. The resultant follows the parallelogram rule; balance F₃ reads to 0.1 N with a small random error."),
    js=["vl10-tong-hop-luc.js?v=2"],
))
DS.append(dict(
    tep="vl10-sai-so", lop="10",
    ten=("Sai số trong phép đo thời gian rơi", "Measurement error when timing a fall"),
    mo_ta="Mô phỏng thực hành tính sai số: đo thời gian viên bi rơi giữa hai cổng quang bằng đồng hồ hiện số và bằng đồng hồ bấm tay, tính giá trị trung bình, sai số tuyệt đối, sai số tỉ đối và ghi kết quả đo (Vật lí 10, Bài 3 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 3: Thực hành tính sai số trong phép đo. Ghi kết quả đo (Kết nối tri thức)", "Physics 10 – Lesson 3: Practical – working out measurement errors and writing results"),
    hinh=[dict(id="cv", w=640, h=340, aria="Viên bi rơi qua hai cổng quang A và B, đồng hồ đo thời gian")],
    dieu_khien="\n".join([
        dongHo(chu=("Thời gian bi đi từ cổng A đến cổng B. Hình chạy chậm 4 lần cho dễ nhìn.", "Time for the ball to go from gate A to gate B. The picture runs 4 times slower so you can follow it.")),
        '''        <div class="dk-dong"><label for="dung-cu">''' + hai("Dụng cụ đo", "Timer") + '''</label></div>
        <select id="dung-cu">
          <option value="so">Đồng hồ hiện số + cổng quang (0,001 s) · digital timer with light gates (0.001 s)</option>
          <option value="tay">Đồng hồ bấm tay (0,01 s) · hand stopwatch (0.01 s)</option>
        </select>''',
        truot("h", "Khoảng cách hai cổng", "Distance between the gates", "AB", 0.20, 0.70, 0.05, 0.50, "0,50 m"),
        hangNut(nut("tha", "Thả bi", "Drop the ball"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Dụng cụ", "Timer"), "AB (m)", "t (s)", "|t − t̄| (s)"],
    phieu=dict(ten=("Phiếu thực hành", "Worksheet"),
        muc_tieu=("Đo một đại lượng nhiều lần, tính giá trị trung bình, sai số ngẫu nhiên, sai số dụng cụ, sai số tỉ đối và ghi kết quả đo đúng quy ước.",
                  "Measure one quantity several times, work out the mean, the random error, the instrument error and the percentage error, and write the result in the standard form."),
        buoc=[("Chọn đồng hồ hiện số, AB = 0,50 m. Thả bi 5 lần, ghi t vào bảng.",
               "Choose the digital timer and AB = 0.50 m. Drop the ball five times and record t."),
              ("Tính t̄ = (t₁ + … + tₙ)/n, Δt̄ = (|t₁ − t̄| + … + |tₙ − t̄|)/n. Lấy sai số dụng cụ Δt<sub>dc</sub> bằng một độ chia nhỏ nhất (thầy cô có thể hướng dẫn lấy nửa độ chia). Δt = Δt̄ + Δt<sub>dc</sub>, δt = Δt/t̄ · 100 %.",
               "Work out t̄ = (t₁ + … + tₙ)/n and Δt̄ = (|t₁ − t̄| + … + |tₙ − t̄|)/n. Take the instrument error Δt<sub>inst</sub> as one smallest division (your teacher may ask for half a division). Δt = Δt̄ + Δt<sub>inst</sub>, δt = Δt/t̄ × 100 %."),
              ("Ghi kết quả t = t̄ ± Δt. Lặp lại 5 lần với đồng hồ bấm tay và so sánh δt.",
               "Write the result as t = t̄ ± Δt. Repeat five times with the hand stopwatch and compare δt.")],
        cau_hoi=[("Vì sao đo bằng tay có sai số tỉ đối lớn hơn nhiều? Nguyên nhân chính là sai số ngẫu nhiên hay sai số dụng cụ?", "Why is the percentage error much bigger with the hand stopwatch? Is it mainly random error or instrument error?"),
                 ("Tăng khoảng cách AB thì sai số tỉ đối của phép đo bằng tay thay đổi thế nào? Vì sao?", "What happens to the percentage error of the hand timing when AB is longer? Why?"),
                 ("Nêu hai cách giảm sai số khi đo thời gian rơi.", "Give two ways to reduce the error when timing the fall.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Bi được thả không vận tốc đầu cách cổng A 5,0 cm, g = 9,78 m/s², bỏ qua sức cản không khí. Đồng hồ hiện số có sai số ngẫu nhiên rất nhỏ; bấm tay có sai số phản xạ cỡ 0,05 – 0,1 s.",
          "Simulation written for Góc Lý - Tin. The ball is dropped from rest 5.0 cm above gate A, g = 9.78 m/s², air resistance ignored. The digital timer has a very small random error; hand timing has a reaction error of about 0.05–0.1 s."),
    js=["loi/co-hoc-10.js?v=1", "vl10-sai-so.js?v=2"],
))
DS.append(dict(
    tep="vl10-cong-suat", lop="10",
    ten=("Công và công suất – kéo thùng trên sàn", "Work and power – pulling a crate across the floor"),
    mo_ta="Mô phỏng kéo thùng gỗ trên sàn bằng lực F hợp với phương ngang góc α: tính công A = F·s·cosα, công của lực ma sát, công suất trung bình 𝒫 = A/t và công suất tức thời 𝒫 = F·v·cosα; đồ thị công theo thời gian (Vật lí 10, Bài 23–24 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 23: Năng lượng. Công cơ học; Bài 24: Công suất (Kết nối tri thức)", "Physics 10 – Lesson 23: Energy and mechanical work; Lesson 24: Power"),
    hinh=[dict(id="cv", w=640, h=320, aria="Thùng gỗ được kéo trên sàn bằng dây hợp với phương ngang góc alpha, có thước và vạch đích"),
          dict(id="dt", w=640, h=260, aria="Đồ thị công của lực kéo theo thời gian", tieu=("Công của lực kéo theo thời gian", "Work done by the pull against time"))],
    dieu_khien="\n".join([
        dongHo(chu=("Thời gian kéo thùng từ lúc đứng yên tới vạch đích.", "Time to pull the crate from rest to the finish line.")),
        truot("F", "Lực kéo", "Pulling force", "F", 10, 50, 1, 30, "30 N"),
        truot("al", "Góc giữa dây và phương ngang", "Angle of the rope to the horizontal", "α", 0, 60, 5, 30, "30°"),
        truot("m", "Khối lượng thùng", "Mass of the crate", "m", 5, 20, 1, 8, "8 kg"),
        truot("mu", "Hệ số ma sát trượt", "Coefficient of sliding friction", "μ", 0, 0.40, 0.02, 0.20, "0,20"),
        truot("s", "Quãng đường kéo", "Distance pulled", "s", 0.5, 3.0, 0.1, 2.0, "2,00 m"),
        chon("luc", "Hiện các lực tác dụng lên thùng", "Show the forces on the crate"),
        hangNut(nut("keo", "Kéo thùng", "Pull"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), "F (N)", "α", "s (m)", "t (s)", "A (J)", "𝒫 = A/t (W)"],
    phieu=dict(
        muc_tieu=("Tính công của lực không đổi A = F·s·cosα, nhận ra lực vuông góc với phương dịch chuyển không sinh công, lực ma sát sinh công âm; tính công suất 𝒫 = A/t và 𝒫 = F·v.",
                  "Work out the work done by a constant force, A = F s cos α; see that a force at right angles to the motion does no work and friction does negative work; work out power as A/t and as F v."),
        buoc=[("Đặt μ = 0, α = 0°. Kéo thùng, ghi A và t. Tăng α lên 30°, 60°, kéo lại. A thay đổi thế nào?",
               "Set μ = 0 and α = 0°. Pull the crate and write down A and t. Raise α to 30° and 60° and pull again. How does A change?"),
              ("Bật hiện lực. Đặt μ = 0,2. Vì sao khi α tăng thì lực ma sát giảm? Kiểm tra A + A<sub>ms</sub> = ½mv².",
               "Show the forces. Set μ = 0.2. Why does friction get smaller when α increases? Check that A + A(friction) = ½mv²."),
              ("Giữ nguyên s, tăng F. So sánh thời gian kéo và công suất trung bình.",
               "Keep s the same and increase F. Compare the time taken and the average power.")],
        cau_hoi=[("Trường hợp nào lực kéo không sinh công dù thùng vẫn chịu lực?", "When does the pull do no work even though it acts on the crate?"),
                 ("Hai lần kéo cùng công A nhưng thời gian khác nhau. Lần nào công suất lớn hơn?", "Two pulls do the same work A in different times. Which has the larger power?"),
                 ("Vì sao đồ thị A theo t là đường cong chứ không phải đường thẳng? Độ dốc của đồ thị cho biết gì?", "Why is the graph of A against t curved, not straight? What does its slope tell you?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Thùng bắt đầu từ trạng thái nghỉ; N = mg − F·sinα, F<sub>ms</sub> = μN, a = (F·cosα − F<sub>ms</sub>)/m; g = 9,78 m/s². Lấy hệ số ma sát nghỉ cực đại bằng hệ số ma sát trượt. Vectơ lực vẽ cùng tỉ lệ.",
          "Simulation written for Góc Lý - Tin. The crate starts from rest; N = mg − F sin α, friction = μN, a = (F cos α − friction)/m; g = 9.78 m/s². The limiting static coefficient is taken equal to the sliding one. Force arrows share one scale."),
    js=["vl10-cong-suat.js?v=3"],
))
DS.append(dict(
    tep="vl10-luc-can", lop="10",
    ten=("Lực cản của chất lưu – bi rơi trong ống", "Drag in fluids – a ball falling in a tube"),
    mo_ta="Mô phỏng viên bi rơi trong ống chứa không khí, nước hoặc glixerin: lực cản tăng theo tốc độ, bi đạt tốc độ giới hạn khi P = F_A + F_c; đo tốc độ giữa hai vạch, đồ thị v – t (Vật lí 10, Bài 19 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 19: Lực cản và lực nâng (Kết nối tri thức)", "Physics 10 – Lesson 19: Drag and lift"),
    hinh=[dict(id="cv", w=640, h=340, aria="Ống thẳng đứng chứa chất lưu, thước, hai vạch A và B, viên bi và các lực"),
          dict(id="dt", w=640, h=260, aria="Đồ thị tốc độ của bi theo thời gian", tieu=("Tốc độ của bi theo thời gian", "Speed of the ball against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        dongHo(chu=("Thời gian từ lúc thả bi ở miệng ống.", "Time since the ball was let go at the top of the tube.")),
        '''        <p class="ghi-chu" id="ghi-cham" hidden></p>''',
        '''        <div class="dk-dong"><label for="mt">''' + hai("Chất lưu trong ống", "Fluid in the tube") + '''</label></div>
        <select id="mt">
          <option value="gly">Glixerin · glycerol</option>
          <option value="nuoc">Nước · water</option>
          <option value="khi">Không khí · air</option>
        </select>''',
        '''        <div class="dk-dong"><label for="vl">''' + hai("Vật liệu viên bi", "Ball material") + '''</label></div>
        <select id="vl">
          <option value="thep">Thép · steel</option>
          <option value="nhom">Nhôm · aluminium</option>
          <option value="tt">Thuỷ tinh · glass</option>
        </select>''',
        truot("r", "Bán kính bi", "Radius of the ball", "r", 3, 8, 1, 5, "5 mm"),
        chon("luc", "Hiện các lực tác dụng lên bi", "Show the forces on the ball"),
        hangNut(nut("tha", "Thả bi", "Drop the ball"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Chất lưu", "Fluid"), hai("Bi", "Ball"), "r (mm)", "Δt<sub>AB</sub> (s)", "v = AB/Δt (m/s)"],
    phieu=dict(
        muc_tieu=("Thấy lực cản của chất lưu tăng khi tốc độ tăng; khi P = F<sub>A</sub> + F<sub>c</sub> vật rơi đều với tốc độ giới hạn. Tốc độ giới hạn phụ thuộc chất lưu, kích thước và khối lượng riêng của vật.",
                  "See that drag grows as the speed grows; when weight = upthrust + drag, the object falls at a steady terminal speed. The terminal speed depends on the fluid and on the size and density of the object."),
        buoc=[("Chọn glixerin, bi thép r = 5 mm, bật hiện lực. Thả bi. Quan sát độ dài mũi tên F<sub>c</sub> và đồ thị v – t.",
               "Choose glycerol, a 5 mm steel ball and show the forces. Drop the ball. Watch the length of the drag arrow and the v–t graph."),
              ("Đọc Δt giữa hai vạch A, B (AB = 0,40 m), tính v = AB/Δt và so sánh với tốc độ giới hạn.",
               "Read Δt between marks A and B (AB = 0.40 m), work out v = AB/Δt and compare it with the terminal speed."),
              ("Đổi bán kính, vật liệu và chất lưu. Ghi tốc độ đo được vào bảng và rút ra nhận xét.",
               "Change the radius, the material and the fluid. Record the speeds and draw a conclusion.")],
        cau_hoi=[("Vì sao lúc đầu bi tăng tốc rồi sau đó chuyển động đều?", "Why does the ball speed up at first and then move at a steady speed?"),
                 ("Bi lớn hơn rơi nhanh hơn hay chậm hơn trong glixerin? Giải thích.", "Does a bigger ball fall faster or slower in glycerol? Explain."),
                 ("Vì sao trong ống không khí cao 1 m bi gần như rơi tự do?", "Why does the ball fall almost freely in a 1 m tube of air?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Lực cản lấy gần đúng F<sub>c</sub> = 6πηrv + ½ρC·πr²·v² với C = 0,47; lực đẩy F<sub>A</sub> = ρgV; g = 9,78 m/s². Glixerin ρ = 1260 kg/m³, η = 1,41 Pa·s ở khoảng 20 °C. Hình vẽ phóng to viên bi.",
          "Simulation written for Góc Lý - Tin. Drag is approximated as 6πηrv + ½ρC·πr²·v² with C = 0.47; upthrust = ρgV; g = 9.78 m/s². Glycerol: ρ = 1260 kg/m³, η = 1.41 Pa·s at about 20 °C. The ball is drawn larger than life."),
    js=["vl10-luc-can.js?v=2"],
))
DS.append(dict(
    tep="vl10-do-thi-dt", lop="10",
    ten=("Đồ thị độ dịch chuyển – thời gian", "Displacement–time graphs"),
    mo_ta="Mô phỏng xe chạy trên đường thẳng qua ba giai đoạn với vận tốc chọn được (có thể âm): vẽ đồ thị độ dịch chuyển – thời gian, so sánh độ dịch chuyển với quãng đường, vận tốc trung bình với tốc độ trung bình; độ dốc đồ thị là vận tốc (Vật lí 10, Bài 4, 5, 7 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 4: Độ dịch chuyển và quãng đường; Bài 5: Tốc độ và vận tốc; Bài 7: Đồ thị độ dịch chuyển – thời gian (Kết nối tri thức)", "Physics 10 – Lessons 4, 5 and 7: displacement and distance; speed and velocity; displacement–time graphs"),
    hinh=[dict(id="cv", w=640, h=200, aria="Xe chạy trên đường thẳng có trục toạ độ, gốc O và vectơ độ dịch chuyển"),
          dict(id="dt", w=640, h=280, aria="Đồ thị độ dịch chuyển theo thời gian gồm ba đoạn", tieu=("Đồ thị độ dịch chuyển – thời gian", "Displacement–time graph"))],
    dieu_khien="\n".join([
        '''        <p class="ghi-chu">''' + hai("Mỗi giai đoạn kéo dài 3 s. Chiều dương hướng sang phải; vận tốc âm là xe chạy sang trái.", "Each stage lasts 3 s. Right is the positive direction; a negative velocity means the car drives to the left.", True) + '''</p>''',
        truot("v1", "Vận tốc giai đoạn 1 (0 – 3 s)", "Velocity in stage 1 (0–3 s)", "v<sub>1</sub>", -4, 4, 0.5, 3, "3,0 m/s"),
        truot("v2", "Vận tốc giai đoạn 2 (3 – 6 s)", "Velocity in stage 2 (3–6 s)", "v<sub>2</sub>", -4, 4, 0.5, 0, "0,0 m/s"),
        truot("v3", "Vận tốc giai đoạn 3 (6 – 9 s)", "Velocity in stage 3 (6–9 s)", "v<sub>3</sub>", -4, 4, 0.5, -2, "-2,0 m/s"),
        hangNut(nut("chay", "Cho xe chạy", "Run"), nut("lai", "Đặt lại", "Reset", "phu"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), "v<sub>1</sub>", "v<sub>2</sub>", "v<sub>3</sub>", "d (m)", "s (m)", "d/t (m/s)", "s/t (m/s)"],
    phieu=dict(
        muc_tieu=("Vẽ và đọc đồ thị độ dịch chuyển – thời gian; biết độ dốc của đồ thị là vận tốc; phân biệt độ dịch chuyển với quãng đường, vận tốc trung bình với tốc độ trung bình.",
                  "Draw and read a displacement–time graph; know that its slope is the velocity; tell displacement from distance and average velocity from average speed."),
        buoc=[("Để nguyên v₁ = 3, v₂ = 0, v₃ = −2 m/s. Nhìn ba đoạn nét đứt, đoán xe chạy thế nào rồi cho xe chạy để kiểm tra.",
               "Keep v₁ = 3, v₂ = 0, v₃ = −2 m/s. Look at the three dashed lines, guess how the car moves, then run it to check."),
              ("Ghi d và s vào bảng. Vì sao d < s? Khi nào d = s?", "Record d and s. Why is d less than s? When is d equal to s?"),
              ("Chọn vận tốc sao cho xe quay về đúng gốc O sau 9 s. Khi đó vận tốc trung bình bằng bao nhiêu?", "Choose velocities so the car is back at O after 9 s. What is the average velocity then?")],
        cau_hoi=[("Đoạn đồ thị nằm ngang cho biết gì về chuyển động của xe?", "What does a horizontal part of the graph tell you about the car?"),
                 ("Đoạn đồ thị đi xuống có độ dốc âm. Điều đó có nghĩa là gì?", "A part of the graph that slopes down has a negative slope. What does that mean?"),
                 ("Tính vận tốc trung bình và tốc độ trung bình trong cả 9 s từ đồ thị. So sánh với số liệu của mô phỏng.", "Use the graph to work out the average velocity and the average speed over the 9 s. Compare with the simulation.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Trong mỗi giai đoạn xe chuyển động thẳng đều; bỏ qua thời gian tăng, giảm tốc khi đổi vận tốc. Gốc toạ độ O là vị trí xuất phát, chiều dương hướng sang phải.",
          "Simulation written for Góc Lý - Tin. In each stage the car moves at a constant velocity; the time taken to speed up or slow down between stages is ignored. The origin O is the starting point and right is positive."),
    js=["vl10-do-thi-dt.js?v=2"],
))
DS.append(dict(
    tep="vl11-nguon-dien", lop="11",
    ten=("Đo suất điện động và điện trở trong của pin", "Measuring the e.m.f. and internal resistance of a cell"),
    mo_ta="Mô phỏng thực hành đo suất điện động E và điện trở trong r của pin điện hoá: mạch có pin, ampe kế, vôn kế, điện trở bảo vệ R₀ và biến trở; vẽ đồ thị U theo I và suy ra E, r (Vật lí 11, Bài 26 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 26: Thực hành: Đo suất điện động và điện trở trong của pin điện hoá (Kết nối tri thức)", "Physics 11 – Lesson 26: Practical: measuring the e.m.f. and internal resistance of a cell"),
    hinh=[dict(id="cv", w=640, h=340, aria="Sơ đồ mạch: pin, khoá K, ampe kế, điện trở R0, biến trở R, vôn kế mắc hai cực pin; hai đồng hồ số"),
          dict(id="dt", w=640, h=280, aria="Đồ thị hiệu điện thế hai cực pin theo cường độ dòng điện", tieu=("Đồ thị U theo I", "Graph of U against I"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="pin">''' + hai("Chọn pin", "Cell") + '''</label></div>
        <select id="pin">
          <option>Pin 1: pin 1,5 V mới · new 1.5 V cell</option>
          <option>Pin 2: pin 1,5 V đã dùng lâu · well-used 1.5 V cell</option>
          <option>Pin 3: hai pin 1,5 V nối tiếp · two 1.5 V cells in series</option>
        </select>''',
        truot("R", "Giá trị biến trở", "Variable resistor", "R", 0, 50, 1, 10, "10 Ω"),
        chon("K", "Đóng khoá K", "Close switch K"),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Pin", "Cell"), "R (Ω)", "I (A)", "U (V)"],
    phieu=dict(
        muc_tieu=("Đo được suất điện động E và điện trở trong r của pin từ đồ thị U = E − r·I.",
                  "Measure the e.m.f. E and the internal resistance r of a cell from the graph U = E − r I."),
        buoc=[("Khoá K mở, đọc số chỉ vôn kế. So sánh với E.", "With switch K open, read the voltmeter. Compare it with E."),
              ("Đóng K. Lần lượt đặt R = 0, 5, 10, 20, 30, 50 Ω, mỗi lần bấm Ghi số đo.", "Close K. Set R = 0, 5, 10, 20, 30 and 50 Ω in turn and press Record reading each time."),
              ("Đọc E và r trên đồ thị. Làm lại với pin 2 và pin 3, so sánh.", "Read E and r from the graph. Repeat with cell 2 and cell 3 and compare.")],
        cau_hoi=[("Vì sao khi dòng điện tăng thì số chỉ vôn kế giảm?", "Why does the voltmeter reading fall as the current rises?"),
                 ("Điện trở R₀ dùng để làm gì?", "What is the resistor R₀ for?"),
                 ("Pin đã dùng lâu khác pin mới ở đại lượng nào nhiều nhất?", "Which quantity is most different between the well-used cell and the new one?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. I = E/(R + R₀ + r), U = E − r·I; vôn kế lí tưởng mắc hai cực pin, ampe kế lí tưởng. Số đo có sai số ngẫu nhiên nhỏ (khoảng 0,4 %). Chấm vàng chạy theo chiều dòng điện quy ước.",
          "Simulation written for Góc Lý - Tin. I = E/(R + R₀ + r), U = E − r I; ideal voltmeter across the cell terminals and ideal ammeter. Readings carry a small random error (about 0.4%). Yellow dots move in the conventional current direction."),
    js=["vl11-nguon-dien.js?v=3"],
))
DS.append(dict(
    tep="vl11-song-dung", lop="11",
    ten=("Sóng dừng trên dây", "Standing waves on a string"),
    mo_ta="Mô phỏng sóng dừng trên sợi dây hai đầu cố định nối với cần rung: thay đổi tần số và lực căng dây, quan sát nút, bụng, điều kiện L = nλ/2, đồ thị biên độ bụng theo tần số; đo bước sóng và tốc độ truyền sóng (Vật lí 11, Bài 13 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 13: Sóng dừng (Kết nối tri thức)", "Physics 11 – Lesson 13: Standing waves"),
    hinh=[dict(id="cv", w=640, h=300, aria="Sợi dây dài 1 m nối cần rung, vắt qua ròng rọc treo quả nặng; dây dao động tạo sóng dừng"),
          dict(id="dt", w=640, h=260, aria="Đồ thị biên độ ở bụng sóng theo tần số cần rung", tieu=("Biên độ bụng sóng theo tần số", "Antinode amplitude against frequency"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("f", "Tần số cần rung", "Vibrator frequency", "f", 5, 60, 0.1, 12, "12,0 Hz"),
        truot("m", "Khối lượng quả nặng (lực căng dây)", "Hanging mass (sets the tension)", "m", 50, 200, 10, 100, "100 g"),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("dung", "Dừng / chạy hình", "Freeze / run", "phu"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), "m (g)", "f (Hz)", hai("Số bụng n", "Antinodes n"), "λ = 2L/n (m)", "v = λf (m/s)"],
    phieu=dict(
        muc_tieu=("Quan sát sóng dừng, nhận biết nút và bụng; kiểm chứng điều kiện có sóng dừng trên dây hai đầu cố định L = nλ/2; đo tốc độ truyền sóng.",
                  "Observe standing waves and identify nodes and antinodes; check the condition for a standing wave on a string fixed at both ends, L = nλ/2; measure the wave speed."),
        buoc=[("Giữ m = 100 g. Tăng dần tần số từ 5 Hz, tìm các tần số có 1, 2, 3, 4 bụng sóng rõ nhất. Mỗi lần bấm Ghi số đo.",
               "Keep m = 100 g. Raise the frequency from 5 Hz and find the frequencies that give 1, 2, 3 and 4 clear antinodes. Press Record reading each time."),
              ("Tính λ = 2L/n và v = λf. Tốc độ truyền sóng có thay đổi theo tần số không?", "Work out λ = 2L/n and v = λf. Does the wave speed change with frequency?"),
              ("Đổi m lên 200 g, tìm lại tần số có 2 bụng. So sánh v.", "Change m to 200 g and find the two-antinode frequency again. Compare v.")],
        cau_hoi=[("Khoảng cách giữa hai nút liên tiếp bằng bao nhiêu lần bước sóng?", "What fraction of a wavelength is the distance between two neighbouring nodes?"),
                 ("Vì sao chỉ ở một số tần số nhất định mới thấy sóng dừng rõ?", "Why do clear standing waves appear only at certain frequencies?"),
                 ("Khi tăng lực căng dây, các tần số cho sóng dừng thay đổi thế nào?", "How do the standing-wave frequencies change when the tension is increased?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Dây dài L = 1 m, khối lượng trên một đơn vị dài 4 g/m, tốc độ truyền sóng v = √(mg/μ); g = 9,78 m/s². Đầu nối cần rung dao động với biên độ 1 mm; có tắt dần nhỏ nên biên độ bụng hữu hạn. Hình chiếu chậm, biên độ phóng to.",
          "Simulation written for Góc Lý - Tin. String length L = 1 m, mass per unit length 4 g/m, wave speed v = √(mg/μ); g = 9.78 m/s². The vibrator end moves with an amplitude of 1 mm; a little damping keeps the antinode amplitude finite. Motion is slowed down and the amplitude enlarged."),
    js=["vl11-song-dung.js?v=2"],
))
DS.append(dict(
    tep="vl11-giao-thoa", lop="11",
    ten=("Giao thoa sóng trên mặt nước", "Interference of water waves"),
    mo_ta="Mô phỏng giao thoa hai sóng kết hợp cùng pha trên mặt nước: quan sát vân cực đại, cực tiểu dạng hypebol; chạm vào mặt nước để chọn điểm M, đọc d₁, d₂, kiểm tra điều kiện d₂ − d₁ = kλ và (k + ½)λ (Vật lí 11, Bài 12 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 12: Giao thoa sóng (Kết nối tri thức)", "Physics 11 – Lesson 12: Interference of waves"),
    hinh=[dict(id="cv", w=640, h=360, aria="Mặt nước nhìn từ trên xuống với hai nguồn sóng S1, S2 và điểm M chọn được bằng cách chạm")],
    dieu_khien="\n".join([
        truot("a", "Khoảng cách hai nguồn", "Distance between the sources", "S₁S₂", 2, 8, 0.5, 5, "5,0 cm"),
        truot("f", "Tần số hai nguồn", "Frequency of the sources", "f", 10, 40, 1, 20, "20 Hz"),
        chon("van", "Hiện vân cực đại (liền) và cực tiểu (nét đứt)", "Show maxima (solid) and minima (dashed)"),
        chon("dung", "Dừng hình", "Freeze"),
        '''        <p class="ghi-chu">''' + hai("Chạm hoặc kéo trên mặt nước để đặt điểm M.", "Tap or drag on the water to place point M.", True) + '''</p>''',
        '''        <p class="ket-qua" id="ket-luan"></p>''',
        soLieu(),
        hangNut(nut("ghi", "Ghi điểm M", "Record point M"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "f (Hz)", "λ (cm)", "d₁ (cm)", "d₂ (cm)", "d₂ − d₁ (cm)", "(d₂ − d₁)/λ"],
    phieu=dict(
        muc_tieu=("Quan sát hình ảnh giao thoa của hai sóng kết hợp; kiểm chứng điều kiện cực đại d₂ − d₁ = kλ, cực tiểu d₂ − d₁ = (k + ½)λ khi hai nguồn cùng pha.",
                  "Observe the interference pattern of two coherent waves; check the conditions for a maximum, d₂ − d₁ = kλ, and a minimum, d₂ − d₁ = (k + ½)λ, when the sources are in phase."),
        buoc=[("Đặt S₁S₂ = 5 cm, f = 20 Hz. Bật hiện vân. Đặt M lên vài điểm trên vân liền, ghi lại. (d₂ − d₁)/λ có đặc điểm gì?",
               "Set S₁S₂ = 5 cm and f = 20 Hz. Show the fringes. Put M on a few points of a solid line and record them. What do you notice about (d₂ − d₁)/λ?"),
              ("Làm lại với các điểm trên vân nét đứt.", "Repeat with points on a dashed line."),
              ("Tăng tần số lên 30 Hz. Đếm số vân cực đại trên đoạn S₁S₂ và so sánh với lúc 20 Hz.", "Raise the frequency to 30 Hz. Count the maxima between S₁ and S₂ and compare with 20 Hz.")],
        cau_hoi=[("Điểm nằm trên đường trung trực của S₁S₂ dao động với biên độ thế nào? Vì sao?", "How does a point on the perpendicular bisector of S₁S₂ vibrate? Why?"),
                 ("Khoảng cách giữa hai cực đại liên tiếp trên đoạn S₁S₂ bằng bao nhiêu?", "What is the distance between two neighbouring maxima on the line S₁S₂?"),
                 ("Muốn có nhiều vân giao thoa hơn thì thay đổi f như thế nào?", "How should you change f to get more fringes?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Hai nguồn cùng pha, cùng biên độ; tốc độ truyền sóng trên mặt nước v = 30 cm/s, λ = v/f. Biên độ sóng giảm dần theo khoảng cách. Vân cực đại, cực tiểu vẽ theo đúng phương trình hypebol |d₂ − d₁| = hằng số. Hình chiếu chậm.",
          "Simulation written for Góc Lý - Tin. The two sources are in phase with equal amplitude; the wave speed on the water is v = 30 cm/s, λ = v/f. The wave amplitude falls off with distance. Maxima and minima are drawn from the hyperbola |d₂ − d₁| = constant. Motion is slowed down."),
    js=["vl11-giao-thoa.js?v=2"],
))
DS.append(dict(
    tep="vl11-coulomb", lop="11",
    ten=("Định luật Coulomb", "Coulomb's law"),
    mo_ta="Mô phỏng lực tương tác giữa hai điện tích điểm: thay đổi độ lớn, dấu điện tích, khoảng cách và môi trường; quan sát lực hút, lực đẩy, đồ thị F theo r và kiểm chứng F = k|q₁q₂|/(εr²) (Vật lí 11, Bài 16 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 16: Lực tương tác giữa hai điện tích (Kết nối tri thức)", "Physics 11 – Lesson 16: The force between two charges"),
    hinh=[dict(id="cv", w=640, h=280, aria="Hai quả cầu tích điện trên giá cách điện, khoảng cách r và hai vectơ lực tương tác"),
          dict(id="dt", w=640, h=260, aria="Đồ thị độ lớn lực tương tác theo khoảng cách", tieu=("Lực tương tác theo khoảng cách", "Force against distance"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("q1", "Điện tích quả cầu 1", "Charge on sphere 1", "q₁", -5, 5, 0.5, 2, "2,0 μC"),
        truot("q2", "Điện tích quả cầu 2", "Charge on sphere 2", "q₂", -5, 5, 0.5, -3, "−3,0 μC"),
        truot("r", "Khoảng cách hai tâm", "Distance between the centres", "r", 4, 30, 0.5, 10, "10,0 cm"),
        '''        <div class="dk-dong"><label for="mt">''' + hai("Môi trường", "Medium") + '''</label></div>
        <select id="mt">
          <option>Chân không (không khí) · vacuum (air)</option>
          <option>Dầu hoả · kerosene</option>
          <option>Nước nguyên chất · pure water</option>
        </select>''',
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "q₁ (μC)", "q₂ (μC)", "ε", "r (cm)", "F (N)", "F·r² (N·m²)"],
    phieu=dict(
        muc_tieu=("Nhận biết lực hút, lực đẩy giữa hai điện tích; kiểm chứng lực tỉ lệ thuận với tích độ lớn hai điện tích, tỉ lệ nghịch với bình phương khoảng cách và giảm ε lần trong điện môi.",
                  "Tell attraction from repulsion between two charges; check that the force is proportional to the product of the charges, inversely proportional to the square of the distance, and ε times smaller in a dielectric."),
        buoc=[("Giữ q₁, q₂, đặt r = 5, 10, 15, 20 cm, mỗi lần ghi số đo. Tính F·r².", "Keep q₁ and q₂ fixed, set r = 5, 10, 15 and 20 cm and record each time. Work out F r²."),
              ("Giữ r, tăng q₂ lên gấp đôi. F thay đổi thế nào?", "Keep r fixed and double q₂. How does F change?"),
              ("Đổi môi trường sang dầu hoả rồi nước. So sánh F với trong chân không.", "Change the medium to kerosene, then water. Compare F with its value in a vacuum.")],
        cau_hoi=[("Hai điện tích cùng dấu thì hút hay đẩy nhau? Hai vectơ lực có đặc điểm gì?", "Do like charges attract or repel? What can you say about the two force vectors?"),
                 ("Khi khoảng cách giảm một nửa thì lực tăng bao nhiêu lần?", "By what factor does the force grow when the distance is halved?"),
                 ("Vì sao trong nước lực tương tác nhỏ hơn rất nhiều so với trong không khí?", "Why is the force much smaller in water than in air?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. F = k|q₁q₂|/(εr²), k = 9·10⁹ N·m²/C²; hằng số điện môi: dầu hoả 2,1, nước nguyên chất 81. Coi hai quả cầu là điện tích điểm. Độ dài mũi tên chỉ cho biết lực lớn hay nhỏ, không theo đúng tỉ lệ.",
          "Simulation written for Góc Lý - Tin. F = k|q₁q₂|/(εr²), k = 9 × 10⁹ N m²/C²; relative permittivity: kerosene 2.1, pure water 81. The spheres are treated as point charges. Arrow length shows whether the force is large or small, not to scale."),
    js=["vl11-coulomb.js?v=3"],
))
DS.append(dict(
    tep="vl11-dinh-luat-ohm", lop="11",
    ten=("Điện trở – định luật Ohm", "Resistance and Ohm's law"),
    mo_ta="Mô phỏng đo hiệu điện thế và cường độ dòng điện qua điện trở và đèn sợi đốt, vẽ đặc tuyến vôn – ampe; điện trở có I tỉ lệ với U, đèn sợi đốt có điện trở tăng khi nóng lên (Vật lí 11, Bài 23 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 23: Điện trở. Định luật Ohm (Kết nối tri thức)", "Physics 11 – Lesson 23: Resistance and Ohm's law"),
    hinh=[dict(id="cv", w=640, h=320, aria="Sơ đồ mạch: bộ nguồn điều chỉnh được, ampe kế, điện trở hoặc đèn sợi đốt, vôn kế mắc song song; hai đồng hồ số"),
          dict(id="dt", w=640, h=280, aria="Đặc tuyến vôn – ampe của các linh kiện", tieu=("Đặc tuyến vôn – ampe I(U)", "Current–voltage graph I(U)"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="lk">''' + hai("Linh kiện", "Component") + '''</label></div>
        <select id="lk">
          <option>Điện trở R1 · resistor R1</option>
          <option>Điện trở R2 · resistor R2</option>
          <option>Đèn sợi đốt 6 V – 3 W · filament lamp 6 V 3 W</option>
        </select>''',
        truot("U", "Hiệu điện thế của nguồn", "Supply voltage", "U", 0, 12, 0.5, 3, "3,0 V"),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Linh kiện", "Component"), "U (V)", "I (A)", "R = U/I (Ω)"],
    phieu=dict(
        muc_tieu=("Vẽ đặc tuyến vôn – ampe; nhận ra với vật dẫn kim loại ở nhiệt độ không đổi I tỉ lệ thuận với U (định luật Ohm), còn điện trở dây tóc đèn tăng theo nhiệt độ.",
                  "Plot current–voltage graphs; see that for a metal conductor at constant temperature I is proportional to U (Ohm's law), while a lamp filament's resistance rises with temperature."),
        buoc=[("Chọn R1. Đặt U = 0, 2, 4, 6, 8, 10, 12 V, mỗi lần ghi số đo. Tính R = U/I.", "Choose R1. Set U = 0, 2, 4, 6, 8, 10 and 12 V and record each time. Work out R = U/I."),
              ("Làm lại với R2. So sánh độ dốc hai đường thẳng.", "Repeat with R2. Compare the slopes of the two lines."),
              ("Làm lại với đèn sợi đốt. Đồ thị có còn là đường thẳng không? Theo dõi U/I.", "Repeat with the filament lamp. Is the graph still a straight line? Watch U/I.")],
        cau_hoi=[("Độ dốc của đường I(U) cho biết điều gì về điện trở?", "What does the slope of the I–U line tell you about the resistance?"),
                 ("Vì sao điện trở của đèn tăng khi hiệu điện thế tăng?", "Why does the lamp's resistance increase as the voltage increases?"),
                 ("Dây tóc đèn có tuân theo định luật Ohm không? Vì sao?", "Does the lamp filament obey Ohm's law? Why?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. R1 = 20 Ω, R2 = 40 Ω không đổi; đèn 6 V – 3 W lấy gần đúng I = 0,5·(U/6)^0,6 A, sáng đúng định mức ở 6 V. Dụng cụ đo lí tưởng, số đo có sai số ngẫu nhiên nhỏ.",
          "Simulation written for Góc Lý - Tin. R1 = 20 Ω and R2 = 40 Ω are constant; the 6 V 3 W lamp is approximated by I = 0.5 (U/6)^0.6 A, at its rated brightness at 6 V. Meters are ideal; readings carry a small random error."),
    js=["vl11-dinh-luat-ohm.js?v=2"],
))
DS.append(dict(
    tep="vl11-cong-huong", lop="11",
    ten=("Dao động tắt dần, cưỡng bức và cộng hưởng", "Damped and forced oscillations, resonance"),
    mo_ta="Mô phỏng con lắc lò xo có lực cản, treo vào giá rung: quan sát dao động tắt dần, dao động cưỡng bức, hiện tượng cộng hưởng khi tần số lực cưỡng bức bằng tần số riêng; đồ thị x – t và đường cộng hưởng (Vật lí 11, Bài 6 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 6: Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng (Kết nối tri thức)", "Physics 11 – Lesson 6: Damped and forced oscillations; resonance"),
    hinh=[dict(id="cv", w=640, h=330, aria="Con lắc lò xo treo vào giá rung có động cơ, bên phải là đồ thị li độ theo thời gian trong 10 giây"),
          dict(id="dt", w=640, h=260, aria="Đồ thị biên độ dao động cưỡng bức theo tần số lực cưỡng bức", tieu=("Đường cộng hưởng", "Resonance curve"), kq="kq-dt")],
    dieu_khien="\n".join([
        chon("cb", "Bật lực cưỡng bức (giá treo rung với biên độ 1 cm)", "Drive the support (it moves with an amplitude of 1 cm)"),
        truot("f", "Tần số lực cưỡng bức", "Driving frequency", "f", 0.2, 2.0, 0.05, 0.6, "0,60 Hz"),
        truot("b", "Hệ số lực cản", "Damping coefficient", "b", 0.2, 3.0, 0.1, 0.6, "0,6 kg/s"),
        hangNut(nut("keo", "Kéo vật xuống 15 cm rồi thả", "Pull down 15 cm and let go"), nut("lai", "Đặt lại", "Reset", "phu")),
        soLieu(),
        hangNut(nut("ghi", "Ghi biên độ", "Record amplitude"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "b (kg/s)", "f (Hz)", "A (cm)"],
    phieu=dict(
        muc_tieu=("Nhận biết dao động tắt dần, dao động cưỡng bức; thấy biên độ dao động cưỡng bức lớn nhất khi tần số lực cưỡng bức bằng tần số riêng (cộng hưởng) và phụ thuộc lực cản.",
                  "Recognise damped and forced oscillations; see that the forced amplitude is largest when the driving frequency equals the natural frequency (resonance) and that it depends on damping."),
        buoc=[("Tắt lực cưỡng bức. Bấm Kéo vật rồi thả với b = 0,6 rồi b = 2,0 kg/s. So sánh đồ thị x – t.", "Turn the driving force off. Press Pull down and let go with b = 0.6, then b = 2.0 kg/s. Compare the x–t graphs."),
              ("Bật lực cưỡng bức, b = 0,6 kg/s. Đặt f = 0,4; 0,6; 0,8; 0,9; 1,0; 1,1; 1,2; 1,5 Hz. Mỗi lần đợi khoảng 10 s rồi ghi biên độ.", "Turn the driving force on with b = 0.6 kg/s. Set f = 0.4, 0.6, 0.8, 0.9, 1.0, 1.1, 1.2 and 1.5 Hz. Wait about 10 s each time, then record the amplitude."),
              ("Đổi b = 1,5 kg/s, đo lại vài điểm gần 1 Hz. So sánh hai đường cộng hưởng.", "Change to b = 1.5 kg/s and measure a few points near 1 Hz again. Compare the two resonance curves.")],
        cau_hoi=[("Vì sao biên độ dao động tắt dần giảm theo thời gian? Năng lượng đi đâu?", "Why does the amplitude of a damped oscillation fall with time? Where does the energy go?"),
                 ("Dao động cưỡng bức ổn định có tần số bằng tần số nào?", "What is the frequency of a steady forced oscillation?"),
                 ("Nêu một ví dụ cộng hưởng có lợi và một ví dụ có hại trong thực tế.", "Give one useful and one harmful example of resonance in real life.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Vật 1 kg, lò xo k = 4π² N/m nên tần số riêng f₀ = 1 Hz; lực cản tỉ lệ với vận tốc F<sub>c</sub> = −bv; điểm treo dao động x<sub>s</sub> = 1 cm·cos(2πft). Biên độ ổn định A = A₀k/√((k − mω²)² + (bω)²).",
          "Simulation written for Góc Lý - Tin. A 1 kg mass on a spring with k = 4π² N/m, so the natural frequency f₀ = 1 Hz; damping force proportional to velocity, F = −bv; the support moves as x = 1 cm × cos(2πft). Steady amplitude A = A₀k/√((k − mω²)² + (bω)²)."),
    js=["vl11-cong-huong.js?v=2"],
))

DS.append(dict(
    tep="vl11-dien-truong-deu", lop="11",
    ten=("Điện trường đều – chuyển động của electron", "Uniform electric field – motion of an electron"),
    mo_ta="Mô phỏng electron bay vào điện trường đều giữa hai bản phẳng song song: thay đổi hiệu điện thế, khoảng cách hai bản, vận tốc ban đầu; quan sát quỹ đạo parabol, tính E = U/d, gia tốc và độ lệch (Vật lí 11, Bài 18 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 18: Điện trường đều (Kết nối tri thức)", "Physics 11 – Lesson 18: Uniform electric fields"),
    hinh=[dict(id="cv", w=640, h=280, aria="Súng electron, hai bản kim loại phẳng song song có đường sức điện trường, quỹ đạo của electron và màn huỳnh quang"),
          dict(id="dt", w=640, h=260, aria="Đồ thị độ lệch của electron khi ra khỏi hai bản theo hiệu điện thế", tieu=("Độ lệch theo hiệu điện thế", "Deflection against voltage"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("u", "Hiệu điện thế giữa hai bản", "Voltage between the plates", "U", 0, 300, 5, 100, "100 V"),
        truot("d", "Khoảng cách hai bản", "Distance between the plates", "d", 1, 4, 0.5, 2, "2,0 cm"),
        truot("v0", "Vận tốc ban đầu của electron", "Initial speed of the electron", "v₀", 2, 5, 0.1, 3, "3,0·10⁷ m/s"),
        chon("dao", "Đảo cực: bản dưới nối cực dương", "Swap polarity: the lower plate is positive"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "U (V)", "d (cm)", "v₀ (10⁷ m/s)", "E (V/m)", "y (mm)"],
    phieu=dict(
        muc_tieu=("Nhận biết điện trường đều giữa hai bản phẳng tích điện trái dấu, E = U/d; thấy electron bay vuông góc với đường sức chuyển động theo quỹ đạo parabol, lệch về phía bản dương.",
                  "Recognise the uniform field between two oppositely charged parallel plates, E = U/d; see that an electron moving across the field lines follows a parabola and bends towards the positive plate."),
        buoc=[("Giữ d = 2 cm, v₀ = 3·10⁷ m/s. Đặt U = 0, 50, 100, 150, 200 V, mỗi lần ghi số đo. Vẽ y theo U.", "Keep d = 2 cm and v₀ = 3 × 10⁷ m/s. Set U = 0, 50, 100, 150 and 200 V and record each time. Plot y against U."),
              ("Giữ U = 100 V, đổi d = 1 cm rồi 4 cm. E và y thay đổi thế nào?", "Keep U = 100 V and change d to 1 cm, then 4 cm. How do E and y change?"),
              ("Giữ U, d, tăng v₀ từ 2 lên 4·10⁷ m/s. Độ lệch giảm bao nhiêu lần?", "Keep U and d fixed and raise v₀ from 2 to 4 × 10⁷ m/s. By what factor does the deflection fall?"),
              ("Bật Đảo cực. Electron lệch về phía nào?", "Tick Swap polarity. Which way does the electron bend now?")],
        cau_hoi=[("Vì sao electron lệch về phía bản dương? Lực điện có hướng thế nào so với vectơ E?", "Why does the electron bend towards the positive plate? How is the electric force directed compared with E?"),
                 ("Vì sao quỹ đạo giữa hai bản là parabol còn sau khi ra khỏi bản là đường thẳng?", "Why is the path a parabola between the plates but a straight line after it leaves them?"),
                 ("Chứng minh y = eUℓ²/(2mdv₀²). Ứng dụng của sự lệch này trong dao động kí điện tử là gì?", "Show that y = eUℓ²/(2mdv₀²). How is this deflection used in a cathode-ray oscilloscope?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Bản dài ℓ = 8 cm, màn cách mép bản 4 cm; e/m = 1,759·10¹¹ C/kg; bỏ qua trọng lực của electron và hiệu ứng ở mép bản. Hình vẽ đúng tỉ lệ 1 cm thật = 40 px.",
          "Simulation written for Góc Lý - Tin. Plate length ℓ = 8 cm, screen 4 cm beyond the plates; e/m = 1.759 × 10¹¹ C/kg; the electron's weight and edge effects are ignored. The drawing is to scale, 1 cm = 40 px."),
    js=["vl11-dien-truong-deu.js?v=2"],
))

DS.append(dict(
    tep="vl11-tu-dien", lop="11",
    ten=("Tụ điện – điện dung, ghép tụ, năng lượng", "Capacitors – capacitance, combinations, energy"),
    mo_ta="Mô phỏng nạp điện cho tụ điện từ nguồn: thay đổi điện dung, hiệu điện thế, ghép nối tiếp hoặc song song; đọc điện tích, hiệu điện thế từng tụ, điện dung bộ tụ và năng lượng W = CU²/2 (Vật lí 11, Bài 21 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 21: Tụ điện (Kết nối tri thức)", "Physics 11 – Lesson 21: Capacitors"),
    hinh=[dict(id="cv", w=640, h=300, aria="Mạch gồm bộ pin và một hoặc hai tụ điện, các bản tụ tích điện trái dấu, ghi điện dung, điện tích và hiệu điện thế từng tụ"),
          dict(id="dt", w=640, h=260, aria="Đồ thị điện tích của bộ tụ theo hiệu điện thế", tieu=("Điện tích theo hiệu điện thế", "Charge against voltage"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="kieu">''' + hai("Cách mắc", "Arrangement") + '''</label></div>
        <select id="kieu">
          <option>Một tụ C₁ · C₁ only</option>
          <option>C₁ nối tiếp C₂ · C₁ and C₂ in series</option>
          <option>C₁ song song C₂ · C₁ and C₂ in parallel</option>
        </select>''',
        truot("c1", "Điện dung tụ 1", "Capacitance of capacitor 1", "C₁", 1, 10, 0.5, 2, "2,0 μF"),
        truot("c2", "Điện dung tụ 2", "Capacitance of capacitor 2", "C₂", 1, 10, 0.5, 3, "3,0 μF"),
        truot("u", "Hiệu điện thế của nguồn", "Supply voltage", "U", 0, 12, 0.5, 6, "6,0 V"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Cách mắc", "Arrangement"), "C<sub>b</sub> (μF)", "U (V)", "Q (μC)", "W (μJ)"],
    phieu=dict(
        muc_tieu=("Hiểu điện dung C = Q/U; tính điện dung của bộ tụ ghép nối tiếp, song song; tính năng lượng của tụ điện đã tích điện.",
                  "Understand capacitance C = Q/U; work out the capacitance of capacitors in series and in parallel; work out the energy stored in a charged capacitor."),
        buoc=[("Chọn một tụ C₁ = 2 μF. Đặt U = 2, 4, 6, 8, 10 V, mỗi lần ghi số đo. Tính Q/U.", "Choose C₁ = 2 μF only. Set U = 2, 4, 6, 8 and 10 V and record each time. Work out Q/U."),
              ("Chọn C₁ = 2 μF nối tiếp C₂ = 3 μF. So sánh điện tích và hiệu điện thế của hai tụ, so sánh C<sub>b</sub> với C₁, C₂.", "Choose C₁ = 2 μF in series with C₂ = 3 μF. Compare the charges and voltages of the two capacitors, and compare C with C₁ and C₂."),
              ("Chuyển sang song song. Lặp lại so sánh.", "Change to parallel and compare again."),
              ("Giữ một cách mắc, tăng U gấp đôi. Năng lượng W tăng bao nhiêu lần?", "Keep one arrangement and double U. By what factor does the energy W grow?")],
        cau_hoi=[("Khi ghép nối tiếp, đại lượng nào bằng nhau ở hai tụ? Khi ghép song song thì sao?", "In series, which quantity is the same for both capacitors? And in parallel?"),
                 ("Viết công thức điện dung bộ tụ ghép nối tiếp và song song. Kiểm tra bằng số liệu.", "Write the formulas for capacitors in series and in parallel. Check them against your data."),
                 ("Vì sao trong máy ảnh, đèn flash dùng tụ điện? Năng lượng của tụ chuyển hoá thành dạng nào?", "Why does a camera flash use a capacitor? What does the stored energy turn into?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Tụ lí tưởng, đã nạp đầy: Q = C<sub>b</sub>U; nối tiếp 1/C<sub>b</sub> = 1/C₁ + 1/C₂, song song C<sub>b</sub> = C₁ + C₂; W = C<sub>b</sub>U²/2. Số dấu + và − trên bản chỉ cho biết điện tích nhiều hay ít.",
          "Simulation written for Góc Lý - Tin. Ideal capacitors, fully charged: Q = CU; in series 1/C = 1/C₁ + 1/C₂, in parallel C = C₁ + C₂; W = CU²/2. The number of + and − signs on a plate only shows whether the charge is large or small."),
    js=["vl11-tu-dien.js?v=3"],
))

DS.append(dict(
    tep="vl11-song-co", lop="11",
    ten=("Sóng ngang và sóng dọc", "Transverse and longitudinal waves"),
    mo_ta="Mô phỏng sóng cơ truyền trên dãy phần tử: chọn sóng ngang hoặc sóng dọc, thay đổi tần số, tốc độ truyền, biên độ; quan sát phương dao động của phần tử, đo bước sóng và kiểm chứng v = λf (Vật lí 11, Bài 8, 9 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 8: Mô tả sóng; Bài 9: Sóng ngang. Sóng dọc (Kết nối tri thức)", "Physics 11 – Lessons 8 and 9: Describing waves; transverse and longitudinal waves"),
    hinh=[dict(id="cv", w=640, h=280, aria="Dãy phần tử môi trường dao động khi sóng truyền qua, một phần tử tô đỏ, thước đo bước sóng"),
          dict(id="dt", w=640, h=260, aria="Đồ thị li độ các phần tử theo vị trí tại một thời điểm", tieu=("Hình dạng sóng u(x)", "Wave profile u(x)"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="kieu">''' + hai("Loại sóng", "Type of wave") + '''</label></div>
        <select id="kieu">
          <option>Sóng ngang · transverse wave</option>
          <option>Sóng dọc · longitudinal wave</option>
        </select>''',
        truot("f", "Tần số", "Frequency", "f", 0.5, 4, 0.25, 1, "1,00 Hz"),
        truot("v", "Tốc độ truyền sóng", "Wave speed", "v", 5, 40, 1, 20, "20 cm/s"),
        truot("a", "Biên độ", "Amplitude", "A", 0.5, 2, 0.1, 1.5, "1,5 cm"),
        chon("dung", "Dừng hình", "Freeze"),
        soLieu(),
        hangNut(nut("lai", "Phát lại sóng", "Start the wave again", "phu"), nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "f (Hz)", "v (cm/s)", "λ (cm)", "λ·f (cm/s)"],
    phieu=dict(
        muc_tieu=("Phân biệt sóng ngang và sóng dọc theo phương dao động của phần tử; nêu được biên độ, chu kì, tần số, bước sóng, tốc độ truyền sóng và kiểm chứng v = λf.",
                  "Tell transverse from longitudinal waves by the direction in which the particles move; describe amplitude, period, frequency, wavelength and wave speed, and check that v = λf."),
        buoc=[("Chọn sóng ngang, bấm Phát lại sóng. Theo dõi phần tử đỏ: nó có đi theo sóng không?", "Choose a transverse wave and press Start the wave again. Watch the red particle: does it travel along with the wave?"),
              ("Bật Dừng hình, đọc bước sóng λ trên thước. Ghi số đo với f = 0,5; 1; 2 Hz, giữ v = 20 cm/s. Tính λ·f.", "Tick Freeze and read λ from the scale. Record readings for f = 0.5, 1 and 2 Hz with v = 20 cm/s. Work out λf."),
              ("Chuyển sang sóng dọc. Tìm chỗ nén và chỗ dãn; khoảng cách hai chỗ nén liên tiếp là bao nhiêu?", "Change to a longitudinal wave. Find the compressions and rarefactions; how far apart are two neighbouring compressions?")],
        cau_hoi=[("Sóng ngang và sóng dọc khác nhau ở điểm nào? Mỗi loại truyền được trong môi trường nào?", "How do transverse and longitudinal waves differ? Which media can each travel through?"),
                 ("Khi tăng tần số mà tốc độ truyền không đổi thì bước sóng thay đổi thế nào?", "If the frequency goes up and the wave speed stays the same, what happens to the wavelength?"),
                 ("Sóng truyền năng lượng hay truyền vật chất? Dẫn chứng từ chuyển động của phần tử đỏ.", "Does a wave carry energy or matter? Use the red particle's motion as evidence.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Phần tử ở vị trí x dao động u = A sin(2πf(t − x/v)) khi sóng đã tới. Với sóng ngang, độ lệch vẽ phóng to 2 lần cho dễ nhìn; với sóng dọc, biên độ vẽ được giảm khi bước sóng ngắn để các phần tử không vượt qua nhau.",
          "Simulation written for Góc Lý - Tin. A particle at position x moves as u = A sin(2πf(t − x/v)) once the wave has reached it. For the transverse wave the displacement is drawn twice as large to be easy to see; for the longitudinal wave the drawn amplitude is reduced at short wavelengths so that particles do not pass each other."),
    js=["vl11-song-co.js?v=2"],
))

DS.append(dict(
    tep="vl12-khi-li-tuong", lop="12",
    ten=("Định luật Boyle và định luật Charles", "Boyle's law and Charles's law"),
    mo_ta="Mô phỏng một lượng khí trong xi lanh có pit-tông: quá trình đẳng nhiệt (đẩy pit-tông, đo áp suất) và đẳng áp (đun nóng, đo thể tích); vẽ đường đẳng nhiệt p–V và đường đẳng áp V–T, kiểm chứng pV = hằng số và V/T = hằng số (Vật lí 12, Bài 9, 10 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 9: Định luật Boyle; Bài 10: Định luật Charles (Kết nối tri thức)", "Physics 12 – Lessons 9 and 10: Boyle's law; Charles's law"),
    hinh=[dict(id="cv", w=640, h=280, aria="Xi lanh nằm ngang chứa các phân tử khí chuyển động, pit-tông, áp kế và nhiệt kế"),
          dict(id="dt", w=640, h=260, aria="Đồ thị p theo V (đẳng nhiệt) hoặc V theo T (đẳng áp)", tieu=("Đồ thị của quá trình", "Graph of the process"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="qt">''' + hai("Quá trình", "Process") + '''</label></div>
        <select id="qt">
          <option>Đẳng nhiệt (Boyle) · isothermal</option>
          <option>Đẳng áp (Charles) · isobaric</option>
        </select>''',
        truot("v", "Thể tích khí (đẳng nhiệt)", "Gas volume (isothermal)", "V", 10, 50, 1, 30, "30,0 cm³"),
        truot("t", "Nhiệt độ khí", "Gas temperature", "t", 0, 100, 1, 27, "27 °C"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Quá trình", "Process"), "p (10⁵ Pa)", "V (cm³)", "T (K)", "p·V (J)", "V/T (cm³/K)"],
    phieu=dict(
        muc_tieu=("Kiểm chứng định luật Boyle (T không đổi: pV = hằng số) và định luật Charles (p không đổi: V/T = hằng số); vẽ và đọc đường đẳng nhiệt, đường đẳng áp.",
                  "Check Boyle's law (constant T: pV = constant) and Charles's law (constant p: V/T = constant); draw and read isotherms and isobars."),
        buoc=[("Chọn Đẳng nhiệt, giữ t = 27 °C. Ghi số đo với V = 15, 20, 30, 40, 50 cm³. Cột p·V có thay đổi không?", "Choose Isothermal and keep t = 27 °C. Record readings for V = 15, 20, 30, 40 and 50 cm³. Does the p·V column change?"),
              ("Đổi sang t = 80 °C rồi lặp lại. So sánh hai đường đẳng nhiệt trên đồ thị.", "Change to t = 80 °C and repeat. Compare the two isotherms on the graph."),
              ("Chọn Đẳng áp. Ghi số đo với t = 0, 25, 50, 75, 100 °C. Tính V/T và xem đường kéo dài cắt trục T ở đâu.", "Choose Isobaric. Record readings for t = 0, 25, 50, 75 and 100 °C. Work out V/T and see where the extended line meets the T axis.")],
        cau_hoi=[("Vì sao khi nén khí ở nhiệt độ không đổi thì áp suất tăng? Giải thích bằng chuyển động của phân tử.", "Why does the pressure rise when a gas is compressed at constant temperature? Explain using the molecules' motion."),
                 ("Đường đẳng nhiệt ở nhiệt độ cao hơn nằm trên hay dưới? Vì sao?", "Is the isotherm at the higher temperature above or below the other? Why?"),
                 ("Vì sao định luật Charles phải dùng nhiệt độ tuyệt đối T (K) mà không dùng t (°C)?", "Why must Charles's law use the absolute temperature T (K) rather than t (°C)?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Khí lí tưởng với nR = 0,01 J/K (khoảng 30 cm³ khí ở 27 °C và 1,0·10⁵ Pa): p = nRT/V. Trong quá trình đẳng áp, áp suất giữ 1,0·10⁵ Pa. Tốc độ chấm phân tử tỉ lệ với √T, số chấm chỉ để minh hoạ.",
          "Simulation written for Góc Lý - Tin. Ideal gas with nR = 0.01 J/K (about 30 cm³ of gas at 27 °C and 1.0·10⁵ Pa): p = nRT/V. In the isobaric process the pressure is held at 1.0·10⁵ Pa. The dots' speed is proportional to √T; their number is for illustration only."),
    js=["vl12-khi-li-tuong.js?v=1"],
))

DS.append(dict(
    tep="vl12-luc-tu", lop="12",
    ten=("Lực từ tác dụng lên dây dẫn mang dòng điện", "Magnetic force on a current-carrying wire"),
    mo_ta="Mô phỏng khung dây treo vào lực kế, cạnh dưới nằm trong từ trường đều: thay đổi cường độ dòng điện, cảm ứng từ, chiều dài đoạn dây và góc θ; đọc lực kế, kiểm chứng F = BIL sinθ và quy tắc bàn tay trái (Vật lí 12, Bài 14, 15 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 14: Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ; Bài 15: Thực hành đo độ lớn cảm ứng từ (Kết nối tri thức)", "Physics 12 – Lessons 14 and 15: Magnetic force on a current-carrying wire; measuring magnetic flux density"),
    hinh=[dict(id="cv", w=640, h=300, aria="Khung dây treo vào lực kế, chỉ cạnh dưới nằm trong vùng từ trường hướng vào trong, mũi tên dòng điện và lực từ, hình nhỏ nhìn từ trên thể hiện góc θ"),
          dict(id="dt", w=640, h=260, aria="Đồ thị lực từ F theo cường độ dòng điện I", tieu=("Lực từ theo cường độ dòng điện", "Magnetic force against current"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("i", "Cường độ dòng điện", "Current", "I", 0, 5, 0.1, 2, "2,0 A"),
        truot("b", "Cảm ứng từ", "Magnetic flux density", "B", 0.02, 0.2, 0.01, 0.1, "0,10 T"),
        truot("l", "Chiều dài đoạn dây trong từ trường", "Length of wire in the field", "L", 2, 10, 1, 8, "8 cm"),
        truot("th", "Góc giữa dây và đường sức từ", "Angle between wire and field", "θ", 0, 90, 5, 90, "90°"),
        chon("dao", "Đổi chiều dòng điện", "Reverse the current"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "I (A)", "B (T)", "L (cm)", "θ (°)", "F (mN)", "F/(IL sinθ) (T)"],
    phieu=dict(
        muc_tieu=("Kiểm chứng F = BIL sinθ; dùng quy tắc bàn tay trái xác định chiều lực từ; đo cảm ứng từ B bằng cân lực kế như bài thực hành.",
                  "Check that F = BIL sinθ; use the left-hand rule to find the direction of the force; measure B with a spring balance as in the practical lesson."),
        buoc=[("Đặt I = 0, đọc lực kế (trọng lượng khung). Tăng I lên 1; 2; 3; 4; 5 A, ghi số đo. F có tỉ lệ với I không?", "Set I = 0 and read the balance (the frame's weight). Raise I to 1, 2, 3, 4 and 5 A and record each. Is F proportional to I?"),
              ("Giữ I = 3 A, đổi θ = 90°, 60°, 30°, 0°. So sánh F với BIL sinθ.", "Keep I = 3 A and set θ = 90°, 60°, 30° and 0°. Compare F with BIL sinθ."),
              ("Bật Đổi chiều dòng điện. Lực kế chỉ tăng hay giảm? Kiểm tra bằng quy tắc bàn tay trái.", "Tick Reverse the current. Does the balance reading go up or down? Check with the left-hand rule.")],
        cau_hoi=[("Khi nào lực từ lên đoạn dây bằng 0?", "When is the magnetic force on the wire zero?"),
                 ("Từ bảng số liệu, tính B = F/(IL sinθ). Kết quả có phụ thuộc I không?", "From the table, work out B = F/(IL sinθ). Does the result depend on I?"),
                 ("Phát biểu quy tắc bàn tay trái và áp dụng cho hình mô phỏng.", "State the left-hand rule and apply it to the picture in the simulation.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Khung dây nặng 0,200 N; chỉ cạnh dưới dài L nằm trong từ trường đều nên chỉ cạnh này chịu lực từ thẳng đứng F = BIL sinθ (lực lên hai cạnh bên triệt tiêu nhau). Dòng điện sang phải, B hướng vào trong thì lực hướng lên và lực kế chỉ P − F. Độ dãn lò xo được phóng to để dễ nhìn.",
          "Simulation written for Góc Lý - Tin. The frame weighs 0.200 N; only the bottom side of length L is in the uniform field, so only it feels the vertical force F = BIL sinθ (the forces on the two sides cancel). With the current to the right and B into the page, the force is upward and the balance reads P − F. The spring stretch is exaggerated to be easy to see."),
    js=["vl12-luc-tu.js?v=3"],
))

DS.append(dict(
    tep="vl12-may-phat-dien", lop="12",
    ten=("Từ thông – Máy phát điện xoay chiều", "Magnetic flux – AC generator"),
    mo_ta="Mô phỏng khung dây quay đều trong từ trường đều giữa hai cực nam châm: từ thông qua khung biến thiên, sinh suất điện động cảm ứng làm đèn sáng nhấp nháy; thay đổi số vòng dây, cảm ứng từ, diện tích khung, tốc độ quay; vẽ đồ thị e(t) và Φ(t), tính E₀ = NBSω và giá trị hiệu dụng (Vật lí 12, Bài 16, 17 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 16: Từ thông. Hiện tượng cảm ứng điện từ; Bài 17: Máy phát điện xoay chiều (Kết nối tri thức)", "Physics 12 – Lessons 16 and 17: Magnetic flux and electromagnetic induction; the AC generator"),
    hinh=[dict(id="cv", w=640, h=300, aria="Khung dây quay giữa hai cực nam châm, vành khuyên nối với bóng đèn, hình nhỏ nhìn từ trên với pháp tuyến n và cảm ứng từ B"),
          dict(id="dt", w=640, h=260, aria="Đồ thị suất điện động e và từ thông Φ theo thời gian trong hai chu kì", tieu=("Suất điện động và từ thông theo thời gian", "E.m.f. and flux against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("n", "Số vòng dây", "Number of turns", "N", 50, 500, 50, 200, "200 vòng"),
        truot("b", "Cảm ứng từ", "Magnetic flux density", "B", 0.05, 0.5, 0.05, 0.2, "0,20 T"),
        truot("s", "Diện tích khung", "Area of the coil", "S", 50, 400, 10, 200, "200 cm²"),
        truot("q", "Tốc độ quay", "Rotation rate", "n", 0.5, 5, 0.5, 1, "1,0 vòng/s"),
        chon("dung", "Dừng hình", "Freeze"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "N", "B (T)", "S (cm²)", hai("n (vòng/s)", "n (rev/s)"), "E₀ (V)", "E (V)"],
    phieu=dict(
        muc_tieu=("Nêu được từ thông Φ = NBS cos α; giải thích hiện tượng cảm ứng điện từ khi từ thông biến thiên; mô tả nguyên tắc máy phát điện xoay chiều và kiểm chứng E₀ = NBSω, E = E₀/√2.",
                  "Describe magnetic flux Φ = NBS cos α; explain electromagnetic induction when the flux changes; describe how an AC generator works and check that E₀ = NBSω and E = E₀/√2."),
        buoc=[("Bật Dừng hình ở vài vị trí khác nhau. Khi mặt khung vuông góc với B, Φ và e bằng bao nhiêu? Khi mặt khung song song với B thì sao?", "Tick Freeze at a few positions. When the coil faces B squarely, what are Φ and e? What about when the coil is parallel to B?"),
              ("Giữ B, S, n. Ghi số đo với N = 100, 200, 400 vòng. E₀ thay đổi thế nào?", "Keep B, S and n fixed. Record readings for N = 100, 200 and 400 turns. How does E₀ change?"),
              ("Tăng tốc độ quay từ 1 lên 2 vòng/s. Chu kì, tần số và E₀ thay đổi ra sao? Quan sát đèn.", "Raise the rotation rate from 1 to 2 rev/s. How do the period, frequency and E₀ change? Watch the lamp.")],
        cau_hoi=[("Vì sao khung dây quay đều trong từ trường đều lại tạo ra suất điện động xoay chiều?", "Why does a coil spinning steadily in a uniform field produce an alternating e.m.f.?"),
                 ("Tính E₀ khi N = 200 vòng, B = 0,2 T, S = 200 cm², n = 1 vòng/s rồi so với mô phỏng.", "Work out E₀ for N = 200 turns, B = 0.2 T, S = 200 cm² and n = 1 rev/s, and compare with the simulation."),
                 ("Muốn tăng điện áp do máy phát tạo ra, có thể làm những cách nào?", "In what ways could the generator's output voltage be increased?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Khung N vòng, diện tích S quay đều với tốc độ góc ω = 2πn quanh trục vuông góc với B; góc giữa pháp tuyến và B là α = ωt nên Φ = NBS cos ωt và e = −dΦ/dt = NBSω sin ωt. Hình quay chậm 5 lần so với thực để dễ nhìn; số đo và đồ thị tính theo tốc độ thực.",
          "Simulation written for Góc Lý - Tin. A coil of N turns and area S spins at ω = 2πn about an axis perpendicular to B; the angle between its normal and B is α = ωt, so Φ = NBS cos ωt and e = −dΦ/dt = NBSω sin ωt. The picture turns 5 times slower than real so it is easy to follow; readings and graphs use the real rate."),
    js=["vl12-may-phat-dien.js?v=1"],
))

DS.append(dict(
    tep="vl12-chuyen-the", lop="12",
    ten=("Đun nóng nước đá – nhiệt dung riêng, nhiệt nóng chảy, nhiệt hoá hơi", "Heating ice – specific heat, latent heat of fusion and vaporisation"),
    mo_ta="Mô phỏng đun một lượng nước đá ở −20 °C bằng bếp điện cho tới khi hoá hơi hết: nhiệt kế, đồ thị nhiệt độ theo thời gian với hai đoạn nằm ngang khi nóng chảy và sôi; tính Q = mcΔt, Q = λm, Q = Lm (Vật lí 12, Bài 4, 5, 6 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 4: Nhiệt dung riêng; Bài 5: Nhiệt nóng chảy riêng; Bài 6: Nhiệt hoá hơi riêng (Kết nối tri thức)", "Physics 12 – Lessons 4, 5 and 6: Specific heat capacity; specific latent heat of fusion; specific latent heat of vaporisation"),
    hinh=[dict(id="cv", w=640, h=300, aria="Cốc chứa nước đá và nước trên bếp điện, nhiệt kế bên cạnh, bọt và hơi khi sôi"),
          dict(id="dt", w=640, h=260, aria="Đồ thị nhiệt độ theo thời gian khi đun", tieu=("Nhiệt độ theo thời gian", "Temperature against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("m", "Khối lượng nước đá", "Mass of ice", "m", 0.1, 0.5, 0.05, 0.2, "200 g"),
        truot("p", "Công suất bếp", "Heater power", "P", 200, 1000, 50, 500, "500 W"),
        hangNut(nut("chay", "Bật bếp", "Switch on"), nut("lai", "Làm lại", "Start again", "phu")),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Thời gian (s)", "Time (s)"), "Q (kJ)", "t (°C)", hai("Trạng thái", "State")],
    phieu=dict(
        muc_tieu=("Nêu được nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng; vận dụng Q = mcΔt, Q = λm, Q = Lm; giải thích vì sao nhiệt độ không đổi khi chuyển thể.",
                  "Describe specific heat capacity and the specific latent heats of fusion and vaporisation; use Q = mcΔt, Q = λm and Q = Lm; explain why the temperature stays the same during a change of state."),
        buoc=[("Đặt m = 200 g, P = 500 W, bấm Bật bếp. Ghi số đo khi bắt đầu và khi kết thúc mỗi đoạn trên đồ thị.", "Set m = 200 g and P = 500 W, then press Switch on. Record a reading at the start and end of each part of the graph."),
              ("Từ thời gian của đoạn nóng chảy, tính λ = P·Δt/m. So với 3,4·10⁵ J/kg.", "From the length of the melting part, work out λ = PΔt/m. Compare it with 3.4·10⁵ J/kg."),
              ("Từ đoạn nước nóng lên từ 0 °C đến 100 °C, tính c = P·Δt/(m·100). Từ đoạn sôi, tính L.", "From the part where water warms from 0 °C to 100 °C, work out c = PΔt/(m × 100). From the boiling part, work out L.")],
        cau_hoi=[("Vì sao trong khi nước đá tan, bếp vẫn cung cấp nhiệt mà nhiệt độ không tăng?", "While the ice is melting the heater still supplies heat. Why does the temperature not rise?"),
                 ("Vì sao đoạn sôi dài hơn nhiều so với đoạn nóng chảy?", "Why is the boiling part so much longer than the melting part?"),
                 ("Thực tế, nhiệt lượng bếp toả ra có truyền hết cho nước không? Kết quả đo λ, c, L sẽ lớn hơn hay nhỏ hơn giá trị thật?", "In real life does all the heater's heat go into the water? Would your measured λ, c and L come out larger or smaller than the true values?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Lấy c nước đá = 2 100 J/(kg·K), c nước = 4 200 J/(kg·K), λ = 3,4·10⁵ J/kg, L = 2,3·10⁶ J/kg; áp suất khí quyển chuẩn; coi toàn bộ nhiệt của bếp truyền cho nước đá, nước. Thời gian chạy nhanh 20 lần so với thực, số đo hiển thị theo thời gian thực.",
          "Simulation written for Góc Lý - Tin. Uses c(ice) = 2100 J/(kg·K), c(water) = 4200 J/(kg·K), λ = 3.4·10⁵ J/kg and L = 2.3·10⁶ J/kg at standard atmospheric pressure; all the heater's heat is taken to go into the ice and water. The animation runs 20 times faster than real; the readings show real time."),
    js=["vl12-chuyen-the.js?v=1"],
))

DS.append(dict(
    tep="vl11-dien-truong", lop="11",
    ten=("Điện trường – đường sức điện", "Electric field – field lines"),
    mo_ta="Mô phỏng điện trường của một hoặc hai điện tích điểm: vẽ đường sức điện, vectơ cường độ điện trường tại điểm M; đo E theo khoảng cách, kiểm chứng E = k|q|/r² và nguyên lí chồng chất điện trường (Vật lí 11, Bài 17 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 17: Khái niệm điện trường (Kết nối tri thức)", "Physics 11 – Lesson 17: The electric field"),
    hinh=[dict(id="cv", w=640, h=320, aria="Một hoặc hai điện tích điểm với các đường sức điện, điểm M và vectơ cường độ điện trường tại M"),
          dict(id="dt", w=640, h=260, aria="Đồ thị cường độ điện trường do q1 theo khoảng cách r", tieu=("Cường độ điện trường theo khoảng cách", "Field strength against distance"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("q1", "Điện tích q₁", "Charge q₁", "q₁", -10, 10, 0.5, 5, "5,0 nC"),
        chon("hai", "Thêm điện tích q₂", "Add charge q₂"),
        truot("q2", "Điện tích q₂", "Charge q₂", "q₂", -10, 10, 0.5, -5, "−5,0 nC"),
        truot("x", "Toạ độ x của M", "x position of M", "x", -14, 14, 0.5, 2, "2,0 cm"),
        truot("y", "Toạ độ y của M", "y position of M", "y", -7, 7, 0.5, 0, "0,0 cm"),
        chon("ds", "Hiện đường sức", "Show field lines"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "q₁ (nC)", "q₂ (nC)", "r₁ (cm)", "E₁ (V/m)", hai("E tại M (V/m)", "E at M (V/m)")],
    phieu=dict(
        muc_tieu=("Nêu được điện trường, cường độ điện trường E = F/q và E = k|Q|/r² của điện tích điểm; vẽ và đọc được đường sức điện; vận dụng nguyên lí chồng chất điện trường.",
                  "Describe the electric field, field strength E = F/q and E = k|Q|/r² for a point charge; draw and read field lines; use the superposition of fields."),
        buoc=[("Chỉ dùng q₁ = 5 nC, đặt M trên trục (y = 0). Ghi số đo với r₁ = 2; 4; 6; 8 cm. Khi r tăng gấp đôi thì E thay đổi thế nào?", "Use q₁ = 5 nC only and put M on the axis (y = 0). Record readings for r₁ = 2, 4, 6 and 8 cm. What happens to E when r doubles?"),
              ("Đổi dấu q₁. Hướng vectơ E tại M và chiều đường sức thay đổi ra sao?", "Change the sign of q₁. How do the direction of E at M and the direction of the field lines change?"),
              ("Bật Thêm điện tích q₂ với q₂ = −q₁ rồi q₂ = +q₁. Đặt M ở trung điểm (x = 0, y = 0). So sánh E trong hai trường hợp.", "Tick Add charge q₂ with q₂ = −q₁, then with q₂ = +q₁. Put M at the midpoint (x = 0, y = 0). Compare E in the two cases.")],
        cau_hoi=[("Đường sức điện của điện tích dương và điện tích âm có đặc điểm gì?", "What do the field lines of a positive and of a negative charge look like?"),
                 ("Vì sao ở trung điểm của hai điện tích cùng dấu, cùng độ lớn, E = 0?", "Why is E zero at the midpoint between two equal charges of the same sign?"),
                 ("Tính E tại điểm cách q = 5 nC một khoảng 3 cm trong chân không rồi so với mô phỏng.", "Work out E 3 cm from a 5 nC charge in vacuum and compare with the simulation.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Các điện tích đặt trong chân không, k = 9·10⁹ N·m²/C²; q₁ ở x = −4 cm, q₂ ở x = 4 cm. E tại M là tổng vectơ các điện trường thành phần. Số đường sức tỉ lệ với độ lớn điện tích; độ dài vectơ E vẽ theo thang lôgarit để luôn nhìn thấy được.",
          "Simulation written for Góc Lý - Tin. The charges are in vacuum, k = 9·10⁹ N·m²/C²; q₁ is at x = −4 cm and q₂ at x = 4 cm. E at M is the vector sum of the separate fields. The number of field lines is proportional to the size of the charge; the E arrow is drawn on a logarithmic scale so that it is always visible."),
    js=["vl11-dien-truong.js?v=2"],
))

DS.append(dict(
    tep="vl11-dao-dong-ki", lop="11",
    ten=("Đo tần số sóng âm bằng dao động kí", "Measuring sound frequency with an oscilloscope"),
    mo_ta="Mô phỏng dao động kí điện tử hiển thị tín hiệu âm từ micro: chọn nguồn âm (âm thoa hoặc máy phát tần số), chỉnh núm TIME/DIV và VOLTS/DIV, đếm số ô trong một chu kì để tính chu kì và tần số; có nút hiện đáp án để tự kiểm tra (Vật lí 11, Bài 10 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 10: Thực hành đo tần số của sóng âm (Kết nối tri thức)", "Physics 11 – Lesson 10: Practical – measuring the frequency of a sound wave"),
    hinh=[dict(id="cv", w=640, h=400, aria="Màn hình dao động kí có lưới 10 × 8 ô, đường tín hiệu hình sin, hai núm chỉnh TIME/DIV và VOLTS/DIV")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="nguon">''' + hai("Nguồn âm", "Sound source") + '''</label></div>
        <select id="nguon">
          <option>Âm thoa A · tuning fork A</option>
          <option>Âm thoa B · tuning fork B</option>
          <option>Âm thoa C · tuning fork C</option>
          <option>Loa + máy phát tần số · loudspeaker and signal generator</option>
        </select>''',
        truot("f", "Tần số máy phát", "Generator frequency", "f", 100, 2000, 10, 500, "500 Hz"),
        '''        <div class="dk-dong"><label for="td">TIME/DIV</label></div>
        <select id="td"><option>0,1 ms</option><option>0,2 ms</option><option>0,5 ms</option><option>1 ms</option><option>2 ms</option><option>5 ms</option></select>
        <div class="dk-dong"><label for="vd">VOLTS/DIV</label></div>
        <select id="vd"><option>0,05 V</option><option>0,1 V</option><option>0,2 V</option><option>0,5 V</option><option>1 V</option></select>''',
        truot("a", "Biên độ tín hiệu (to hay nhỏ)", "Signal amplitude (loud or soft)", "U₀", 0.1, 1, 0.05, 0.5, "0,50 V"),
        chon("dongbo", "Đồng bộ (hình đứng yên)", "Trigger on (steady trace)"),
        chon("dapan", "Hiện đáp án", "Show answer"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Nguồn", "Source"), "TIME/DIV (ms)", hai("Số ô / chu kì", "Div / period"), "T (ms)", "f (Hz)"],
    phieu=dict(
        muc_tieu=("Dùng dao động kí đo chu kì, tần số của sóng âm: đếm số ô trong một chu kì, nhân với TIME/DIV, tính f = 1/T; nhận ra âm to thì biên độ lớn, âm cao thì tần số lớn.",
                  "Use an oscilloscope to measure the period and frequency of a sound: count the divisions in one period, multiply by TIME/DIV and work out f = 1/T; see that a louder sound has a bigger amplitude and a higher-pitched one a higher frequency."),
        buoc=[("Chọn âm thoa A. Chỉnh TIME/DIV sao cho thấy 2–4 chu kì trên màn hình. Đếm số ô của một chu kì (đo nhiều chu kì rồi chia cho số chu kì để chính xác hơn).", "Choose tuning fork A. Set TIME/DIV so that 2–4 periods fit on the screen. Count the divisions in one period (measure several periods and divide, for better accuracy)."),
              ("Tính T = số ô × TIME/DIV và f = 1/T. Làm tương tự với âm thoa B, C. Bật Hiện đáp án để kiểm tra.", "Work out T = divisions × TIME/DIV and f = 1/T. Do the same for forks B and C. Tick Show answer to check."),
              ("Chọn loa + máy phát. Đổi tần số và biên độ, quan sát hình dạng tín hiệu thay đổi thế nào.", "Choose the loudspeaker and signal generator. Change the frequency and the amplitude and watch how the trace changes.")],
        cau_hoi=[("Âm thoa nào phát âm cao nhất? Vì sao?", "Which tuning fork gives the highest note? Why?"),
                 ("Nếu chọn TIME/DIV quá nhỏ hoặc quá lớn thì việc đọc số ô gặp khó khăn gì?", "What goes wrong with reading the divisions if TIME/DIV is set much too small or much too large?"),
                 ("Muốn giảm sai số khi đo chu kì, ta nên làm gì?", "How can the error in measuring the period be reduced?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Màn hình 10 ô ngang, 8 ô dọc; tín hiệu u = U₀ sin(2πft). Ba âm thoa có tần số cố định (bật Hiện đáp án để xem), máy phát tần số chỉnh được từ 100 Hz đến 2 000 Hz. Tắt đồng bộ thì hình trôi như trên máy thật.",
          "Simulation written for Góc Lý - Tin. The screen is 10 divisions across and 8 down; the signal is u = U₀ sin(2πft). The three tuning forks have fixed frequencies (tick Show answer to see them); the signal generator goes from 100 Hz to 2000 Hz. With the trigger off the trace drifts, as on a real oscilloscope."),
    js=["vl11-dao-dong-ki.js?v=1"],
))

DS.append(dict(
    tep="vl11-cuong-do-dong-dien", lop="11",
    ten=("Cường độ dòng điện – tốc độ trôi của electron", "Electric current – electron drift speed"),
    mo_ta="Mô phỏng các electron tự do trôi chậm trong dây dẫn đồng hoặc nhôm ngược chiều dòng điện: đổi cường độ dòng điện và tiết diện dây, tính tốc độ trôi v = I/(Sne), số electron qua tiết diện mỗi giây N = I/e; đồ thị v theo S (Vật lí 11, Bài 22 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 22: Cường độ dòng điện (Kết nối tri thức)", "Physics 11 – Lesson 22: Electric current"),
    hinh=[dict(id="cv", w=640, h=300, aria="Đoạn dây dẫn có các electron trôi sang trái, tiết diện S tô màu, ampe kế ở đầu dây, mũi tên chiều dòng điện và chiều electron"),
          dict(id="dt", w=640, h=240, aria="Đồ thị tốc độ trôi v theo tiết diện S của dây đồng và dây nhôm", tieu=("Tốc độ trôi theo tiết diện dây", "Drift speed against cross-sectional area"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="vl">''' + hai("Chất làm dây", "Wire material") + '''</label></div>
        <select id="vl">
          <option>Đồng (n = 8,5·10²⁸ m⁻³) · copper</option>
          <option>Nhôm (n = 6,0·10²⁸ m⁻³) · aluminium</option>
        </select>''',
        truot("i", "Cường độ dòng điện", "Current", "I", 0.5, 5, 0.1, 2, "2,0 A"),
        truot("s", "Tiết diện dây", "Cross-sectional area", "S", 0.5, 4, 0.1, 1, "1,0 mm²"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Chất", "Material"), "I (A)", "S (mm²)", "v (mm/s)"],
    phieu=dict(
        muc_tieu=("Hiểu cường độ dòng điện là điện lượng qua tiết diện dây trong một đơn vị thời gian, I = Δq/Δt; dùng I = Snev để tính tốc độ trôi của electron và thấy nó rất nhỏ.",
                  "Understand current as the charge passing a cross-section per unit time, I = Δq/Δt; use I = Snev to work out the electrons' drift speed and see how small it is."),
        buoc=[("Chọn dây đồng, S = 1 mm². Tăng I từ 1 A lên 4 A, ghi v mỗi lần. v phụ thuộc I thế nào?", "Choose copper, S = 1 mm². Raise I from 1 A to 4 A and record v each time. How does v depend on I?"),
              ("Giữ I = 2 A, đổi S từ 0,5 mm² lên 4 mm². Đọc đồ thị v theo S.", "Keep I = 2 A and change S from 0.5 mm² to 4 mm². Read the graph of v against S."),
              ("Đổi sang dây nhôm cùng I và S. So sánh tốc độ trôi và giải thích bằng mật độ electron n.", "Switch to aluminium with the same I and S. Compare the drift speeds and explain using the electron density n.")],
        cau_hoi=[("Với I = 2 A, mỗi phút có bao nhiêu culông điện lượng và bao nhiêu electron đi qua tiết diện dây?", "With I = 2 A, how many coulombs, and how many electrons, pass a cross-section each minute?"),
                 ("Electron trôi rất chậm, vậy tại sao bật công tắc là đèn sáng gần như ngay lập tức?", "Electrons drift very slowly, so why does a lamp light almost as soon as the switch is closed?"),
                 ("Hai dây đồng cùng cường độ dòng điện, dây A có đường kính gấp đôi dây B. Tốc độ trôi trong dây nào lớn hơn, lớn hơn bao nhiêu lần?", "Two copper wires carry the same current; wire A has twice the diameter of wire B. In which is the drift speed larger, and by what factor?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. I = Δq/Δt = Snev với e = 1,6·10⁻¹⁹ C; mật độ electron tự do lấy n = 8,5·10²⁸ m⁻³ (đồng) và 6,0·10²⁸ m⁻³ (nhôm). Hình phóng to và chậm, số chấm electron chỉ để minh hoạ mật độ; các số đo tính theo công thức thật.",
          "Simulation written for Góc Lý - Tin. I = Δq/Δt = Snev with e = 1.6·10⁻¹⁹ C; free-electron density n = 8.5·10²⁸ m⁻³ (copper) and 6.0·10²⁸ m⁻³ (aluminium). The picture is enlarged and slowed down, and the dots only suggest the density; readings use the real formulas."),
    js=["vl11-cuong-do-dong-dien.js?v=2"],
))

DS.append(dict(
    tep="vl11-cong-suat-dien", lop="11",
    ten=("Năng lượng điện và công suất điện – ấm điện đun nước", "Electrical energy and power – heating water in a kettle"),
    mo_ta="Mô phỏng ấm điện mắc vào nguồn qua công tơ điện: chỉnh hiệu điện thế, điện trở dây đốt và khối lượng nước, bật ấm để xem công tơ quay, điện năng tiêu thụ A = UIt, công suất P = UI = U²/R và nhiệt độ nước tăng; đồ thị nhiệt độ theo thời gian (Vật lí 11, Bài 25 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 25: Năng lượng và công suất điện (Kết nối tri thức)", "Physics 11 – Lesson 25: Electrical energy and power"),
    hinh=[dict(id="cv", w=640, h=300, aria="Ấm điện có dây đốt và nhiệt kế, nối với công tơ điện và nguồn điện, các số đo công suất và điện năng"),
          dict(id="dt", w=640, h=240, aria="Đồ thị nhiệt độ nước theo thời gian, đường dự đoán nét đứt", tieu=("Nhiệt độ nước theo thời gian", "Water temperature against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("u", "Hiệu điện thế nguồn", "Supply voltage", "U", 100, 240, 5, 220, "220 V"),
        truot("r", "Điện trở dây đốt", "Element resistance", "R", 20, 100, 0.1, 48.4, "48,4 Ω"),
        truot("m", "Khối lượng nước", "Mass of water", "m", 0.5, 2, 0.1, 1, "1,0 kg"),
        soLieu(),
        hangNut(nut("chay", "Bật ấm", "Switch on"), nut("lai", "Làm lại", "Start again", "phu")),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "U (V)", "R (Ω)", "P (W)", "t (s)", "A (kJ)", hai("Nhiệt độ (°C)", "Temp. (°C)")],
    phieu=dict(
        muc_tieu=("Tính điện năng tiêu thụ A = UIt và công suất P = UI = U²/R = RI² của dụng cụ toả nhiệt; đổi J sang kWh; so sánh điện năng với nhiệt lượng nước nhận được để thấy hiệu suất.",
                  "Work out the energy used, A = UIt, and the power, P = UI = U²/R = RI², of a heating device; convert J to kWh; compare the energy used with the heat the water takes in to see the efficiency."),
        buoc=[("Giữ U = 220 V, R = 48,4 Ω, m = 1 kg. Bật ấm, đến khi nước sôi thì ghi số đo. Kiểm tra P = U²/R và A = Pt.", "Keep U = 220 V, R = 48.4 Ω, m = 1 kg. Switch on and record a reading when the water boils. Check P = U²/R and A = Pt."),
              ("Tính nhiệt lượng nước nhận Q = mcΔt (c = 4 200 J/kg·K) và hiệu suất H = Q/A.", "Work out the heat taken in by the water, Q = mcΔt (c = 4200 J/kg·K), and the efficiency H = Q/A."),
              ("Làm lại với U = 110 V (giữ R). Công suất giảm mấy lần? Thời gian đun sôi thay đổi thế nào?", "Repeat with U = 110 V (same R). By what factor does the power fall? How does the boiling time change?")],
        cau_hoi=[("Ấm ghi 220 V – 1 000 W. Tính điện trở dây đốt và cường độ dòng điện khi ấm hoạt động bình thường.", "A kettle is marked 220 V – 1000 W. Work out the element's resistance and the current when it runs normally."),
                 ("Đun 1 kg nước từ 25 °C đến sôi hết bao nhiêu kWh điện? Với giá 2 000 đồng/kWh, tốn bao nhiêu tiền?", "How many kWh does it take to bring 1 kg of water from 25 °C to the boil? At 2000 đồng per kWh, what does it cost?"),
                 ("Muốn ấm đun nhanh hơn với cùng nguồn 220 V thì dây đốt nên có điện trở lớn hơn hay nhỏ hơn? Vì sao?", "To make the kettle boil faster on the same 220 V supply, should the element have a larger or a smaller resistance? Why?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. I = U/R, P = UI = U²/R, A = Pt; 1 kWh = 3,6·10⁶ J. Nước ban đầu 25 °C, c = 4 200 J/(kg·K), 90 % điện năng truyền cho nước; khi nước sôi nhiệt độ giữ ở 100 °C. Thời gian chạy nhanh 20 lần.",
          "Simulation written for Góc Lý - Tin. I = U/R, P = UI = U²/R, A = Pt; 1 kWh = 3.6·10⁶ J. The water starts at 25 °C, c = 4200 J/(kg·K), and 90 % of the energy goes into the water; once it boils it stays at 100 °C. Time runs 20 times faster."),
    js=["vl11-cong-suat-dien.js?v=2"],
))

DS.append(dict(
    tep="vl12-ap-suat-khi", lop="12",
    ten=("Áp suất khí theo mô hình động học phân tử", "Gas pressure from the kinetic model"),
    mo_ta="Mô phỏng các phân tử khí chuyển động hỗn loạn trong xi lanh, va chạm vào pít-tông gây ra áp suất: chọn khí He, N₂, O₂, đổi nhiệt độ và thể tích, đọc áp kế, tính p = ⅔μW_đ, W_đ = 3kT/2 và tốc độ căn quân phương; đồ thị phân bố tốc độ phân tử (Vật lí 12, Bài 12 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 12: Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ (Kết nối tri thức)", "Physics 12 – Lesson 12: Gas pressure from the kinetic model; molecular kinetic energy and temperature"),
    hinh=[dict(id="cv", w=640, h=300, aria="Xi lanh chứa các phân tử khí chuyển động hỗn loạn, pít-tông bên phải nối với áp kế"),
          dict(id="dt", w=640, h=240, aria="Đồ thị phân bố tốc độ phân tử ở nhiệt độ đang chọn và ở 300 K", tieu=("Phân bố tốc độ phân tử", "Spread of molecular speeds"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="khi">''' + hai("Chất khí (0,1 mol)", "Gas (0.1 mol)") + '''</label></div>
        <select id="khi">
          <option>Heli He (M = 4 g/mol) · helium</option>
          <option>Nitơ N₂ (M = 28 g/mol) · nitrogen</option>
          <option>Oxi O₂ (M = 32 g/mol) · oxygen</option>
        </select>''',
        truot("t", "Nhiệt độ", "Temperature", "T", 100, 600, 10, 300, "300 K"),
        truot("v", "Thể tích", "Volume", "V", 1, 5, 0.1, 2.5, "2,5 L"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Khí", "Gas"), "T (K)", "V (L)", "p (Pa)", "v_rms (m/s)"],
    phieu=dict(
        muc_tieu=("Giải thích áp suất khí bằng va chạm của phân tử lên thành bình; dùng p = ⅓μmv̄² = ⅔μW_đ và W_đ = 3kT/2 để thấy nhiệt độ là số đo động năng trung bình của phân tử.",
                  "Explain gas pressure as molecules hitting the walls; use p = ⅓μmv̄² = ⅔μW_k and W_k = 3kT/2 to see that temperature measures the average kinetic energy of the molecules."),
        buoc=[("Chọn N₂, V = 2,5 L. Tăng T từ 300 K lên 600 K. Áp suất, v_rms và W_đ thay đổi thế nào? Kiểm tra W_đ tỉ lệ với T.", "Choose N₂, V = 2.5 L. Raise T from 300 K to 600 K. How do the pressure, v_rms and W_k change? Check that W_k is proportional to T."),
              ("Giữ T = 300 K, giảm V từ 5 L xuống 1 L. Mật độ phân tử và áp suất thay đổi ra sao?", "Keep T = 300 K and reduce V from 5 L to 1 L. How do the number density and the pressure change?"),
              ("So sánh He, N₂, O₂ ở cùng T và V: áp suất, động năng trung bình và v_rms có giống nhau không?", "Compare He, N₂ and O₂ at the same T and V: are the pressure, the average kinetic energy and v_rms the same?")],
        cau_hoi=[("Vì sao ở cùng nhiệt độ, phân tử heli chuyển động nhanh hơn phân tử oxi nhưng động năng trung bình như nhau?", "Why, at the same temperature, do helium molecules move faster than oxygen molecules yet have the same average kinetic energy?"),
                 ("Tính tốc độ căn quân phương của phân tử N₂ ở 27 °C.", "Work out the root-mean-square speed of N₂ molecules at 27 °C."),
                 ("Dùng mô hình động học, giải thích vì sao nén khí đẳng nhiệt thì áp suất tăng.", "Use the kinetic model to explain why compressing a gas at constant temperature raises its pressure.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. 0,1 mol khí lí tưởng: p = nRT/V = ⅔μW_đ, W_đ = 3kT/2, v_rms = √(3RT/M); R = 8,31 J/(mol·K), k = 1,38·10⁻²³ J/K, N_A = 6,02·10²³ mol⁻¹. Tốc độ các phân tử trên hình lấy ngẫu nhiên theo phân bố Maxwell, vẽ 70 phân tử và chậm hơn thực.",
          "Simulation written for Góc Lý - Tin. 0.1 mol of ideal gas: p = nRT/V = ⅔μW_k, W_k = 3kT/2, v_rms = √(3RT/M); R = 8.31 J/(mol·K), k = 1.38·10⁻²³ J/K, N_A = 6.02·10²³ mol⁻¹. The molecules' speeds in the picture are drawn at random from the Maxwell distribution; 70 molecules are shown, moving slower than real."),
    js=["vl12-ap-suat-khi.js?v=2"],
))

DS.append(dict(
    tep="vl11-dien-the", lop="11",
    ten=("Thế năng điện – điện thế – hiệu điện thế", "Electric potential energy, potential and potential difference"),
    mo_ta="Mô phỏng điện tích di chuyển giữa hai bản kim loại phẳng song song tích điện trái dấu theo ba đường đi khác nhau: tính điện thế V_M, V_N, hiệu điện thế U_MN, công A_MN = qU_MN và thấy công không phụ thuộc hình dạng đường đi; đồ thị điện thế theo vị trí (Vật lí 11, Bài 19, 20 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 19: Thế năng điện; Bài 20: Điện thế (Kết nối tri thức)", "Physics 11 – Lessons 19 and 20: Electric potential energy; electric potential"),
    hinh=[dict(id="cv", w=640, h=300, aria="Hai bản kim loại song song, đường sức điện trường đều, hai điểm M và N nối bằng đường đi nét đứt, điện tích chạy từ M đến N"),
          dict(id="dt", w=640, h=240, aria="Đồ thị điện thế V theo khoảng cách x tính từ bản dương, đánh dấu M và N", tieu=("Điện thế theo vị trí giữa hai bản", "Potential against position between the plates"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("u", "Hiệu điện thế giữa hai bản (d = 10 cm)", "Voltage across the plates (d = 10 cm)", "U", 0, 200, 5, 100, "100 V"),
        truot("q", "Điện tích di chuyển", "Charge moved", "q", -5, 5, 0.5, 2, "2,0 µC"),
        truot("xm", "Vị trí điểm M (cách bản +)", "Position of M (from + plate)", "x_M", 0, 10, 0.5, 2, "2,0 cm"),
        truot("xn", "Vị trí điểm N (cách bản +)", "Position of N (from + plate)", "x_N", 0, 10, 0.5, 8, "8,0 cm"),
        '''        <div class="dk-dong"><label for="duong">''' + hai("Đường đi từ M đến N", "Path from M to N") + '''</label></div>
        <select id="duong">
          <option>Đường thẳng · straight line</option>
          <option>Đường gấp khúc · two straight pieces</option>
          <option>Đường cong vòng · curved detour</option>
        </select>''',
        soLieu(),
        hangNut(nut("chay", "Cho điện tích đi từ M đến N", "Move the charge from M to N")),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "q (µC)", "V_M (V)", "V_N (V)", hai("Đường đi", "Path"), "A_MN (µJ)"],
    phieu=dict(
        muc_tieu=("Hiểu thế năng điện W = qV, điện thế V, hiệu điện thế U_MN = V_M − V_N; tính công của lực điện A_MN = qU_MN = W_M − W_N và thấy công không phụ thuộc hình dạng đường đi.",
                  "Understand electric potential energy W = qV, potential V and potential difference U_MN = V_M − V_N; work out the work done by the electric force, A_MN = qU_MN = W_M − W_N, and see that it does not depend on the shape of the path."),
        buoc=[("Đặt U = 100 V, q = 2 µC, M ở 2 cm, N ở 8 cm. Bấm cho điện tích đi theo đường thẳng, đọc công trên cả đường đi.", "Set U = 100 V, q = 2 µC, M at 2 cm and N at 8 cm. Move the charge along the straight line and read the work over the whole path."),
              ("Đổi sang đường gấp khúc rồi đường cong vòng, cho điện tích đi lại. Công có thay đổi không?", "Switch to the two-piece path and then the curved detour and move the charge again. Does the work change?"),
              ("Đổi dấu q (q = −2 µC). Công âm hay dương? Thế năng điện của điện tích tăng hay giảm?", "Make q negative (q = −2 µC). Is the work positive or negative? Does the charge's potential energy rise or fall?")],
        cau_hoi=[("Tính điện thế tại M và N và hiệu điện thế U_MN trong bước 1. Kiểm tra bằng số đo.", "Work out the potentials at M and N and U_MN for step 1. Check against the readings."),
                 ("Nếu M và N cùng cách bản dương 5 cm thì công của lực điện bằng bao nhiêu? Vì sao?", "If M and N are both 5 cm from the positive plate, what is the work done by the electric force? Why?"),
                 ("Một electron đi từ bản âm sang bản dương với U = 100 V. Lực điện thực hiện công bao nhiêu (tính ra J và eV)?", "An electron goes from the negative plate to the positive plate with U = 100 V. How much work does the electric force do (in J and in eV)?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Điện trường đều E = U/d với d = 10 cm; chọn mốc điện thế ở bản âm (V = 0) nên V = U(1 − x/d). A_MN = qU_MN = qE(x_N − x_M) = W_M − W_N. Khi điện tích chạy, công được cộng dần từng đoạn nhỏ dọc đường đi.",
          "Simulation written for Góc Lý - Tin. Uniform field E = U/d with d = 10 cm; the negative plate is taken as zero potential, so V = U(1 − x/d). A_MN = qU_MN = qE(x_N − x_M) = W_M − W_N. While the charge moves, the work is added up piece by piece along the path."),
    js=["vl11-dien-the.js?v=2"],
))

DS.append(dict(
    tep="vl12-nang-luong-lien-ket", lop="12",
    ten=("Độ hụt khối – năng lượng liên kết hạt nhân", "Mass defect and nuclear binding energy"),
    mo_ta="Mô phỏng ghép các proton và nơtron rời nhau thành hạt nhân: cân so sánh tổng khối lượng các nuclôn với khối lượng hạt nhân để thấy độ hụt khối Δm, tính năng lượng liên kết W_lk = Δm·c² và năng lượng liên kết riêng của ²H, ⁴He, ⁷Li, ¹²C, ¹⁶O, ⁵⁶Fe, ²³⁵U, ²³⁸U; đồ thị W_lk/A theo số khối A (Vật lí 12, Bài 22 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 22: Phản ứng hạt nhân và năng lượng liên kết (Kết nối tri thức)", "Physics 12 – Lesson 22: Nuclear reactions and binding energy"),
    hinh=[dict(id="cv", w=640, h=300, aria="Các proton và nơtron rời nhau ghép thành hạt nhân, bên dưới là cân so sánh tổng khối lượng nuclôn với khối lượng hạt nhân"),
          dict(id="dt", w=640, h=240, aria="Đồ thị năng lượng liên kết riêng theo số khối, đánh dấu hạt nhân đang chọn", tieu=("Năng lượng liên kết riêng theo số khối", "Binding energy per nucleon against mass number"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="hn">''' + hai("Hạt nhân", "Nucleus") + '''</label></div>
        <select id="hn">
          <option>Đơteri ²H · deuterium</option>
          <option>Heli ⁴He · helium-4</option>
          <option>Liti ⁷Li · lithium-7</option>
          <option>Cacbon ¹²C · carbon-12</option>
          <option>Oxi ¹⁶O · oxygen-16</option>
          <option>Sắt ⁵⁶Fe · iron-56</option>
          <option>Urani ²³⁵U · uranium-235</option>
          <option>Urani ²³⁸U · uranium-238</option>
        </select>''',
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Hạt nhân", "Nucleus"), "Δm (u)", "W_lk (MeV)", "W_lk/A (MeV)"],
    phieu=dict(
        muc_tieu=("Hiểu độ hụt khối Δm = Zm_p + (A − Z)m_n − m_X, năng lượng liên kết W_lk = Δm·c² và năng lượng liên kết riêng W_lk/A; dùng W_lk/A để so sánh độ bền vững của hạt nhân.",
                  "Understand the mass defect Δm = Zm_p + (A − Z)m_n − m_X, the binding energy W_b = Δm·c² and the binding energy per nucleon W_b/A; use W_b/A to compare how stable nuclei are."),
        buoc=[("Chọn ⁴He. Đọc tổng khối lượng các nuclôn và khối lượng hạt nhân trên cân, tính Δm rồi W_lk (1 u = 931,5 MeV/c²). So với số đo.", "Choose ⁴He. Read the total mass of the nucleons and the mass of the nucleus from the balance, work out Δm and then W_b (1 u = 931.5 MeV/c²). Compare with the readings."),
              ("Lần lượt chọn các hạt nhân khác, ghi Δm, W_lk, W_lk/A vào bảng.", "Choose each of the other nuclei in turn and record Δm, W_b and W_b/A in the table."),
              ("Đọc đồ thị: hạt nhân nào bền nhất? Vì sao phân hạch hạt nhân nặng và tổng hợp hạt nhân nhẹ đều toả năng lượng?", "Read the graph: which nucleus is the most stable? Why do both fission of heavy nuclei and fusion of light nuclei release energy?")],
        cau_hoi=[("Hạt nhân nào có năng lượng liên kết lớn hơn: ²³⁵U hay ⁵⁶Fe? Hạt nhân nào bền hơn? Vì sao hai câu trả lời khác nhau?", "Which nucleus has the larger binding energy, ²³⁵U or ⁵⁶Fe? Which is more stable? Why are the two answers different?"),
                 ("Tính năng lượng tối thiểu cần để tách hạt nhân ¹²C thành các nuclôn riêng rẽ.", "Work out the minimum energy needed to split a ¹²C nucleus into separate nucleons."),
                 ("Vì sao khối lượng hạt nhân nhỏ hơn tổng khối lượng các nuclôn tạo nên nó?", "Why is the mass of a nucleus less than the total mass of the nucleons that make it up?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. m_p = 1,007276 u, m_n = 1,008665 u, 1 u = 931,5 MeV/c²; khối lượng hạt nhân lấy bằng khối lượng nguyên tử (bảng AME) trừ Z lần khối lượng electron. Các chấm xám trên đồ thị là giá trị W_lk/A đo được của một số hạt nhân khác. Cân vẽ phóng đại độ lệch.",
          "Simulation written for Góc Lý - Tin. m_p = 1.007276 u, m_n = 1.008665 u, 1 u = 931.5 MeV/c²; each nuclear mass is the atomic mass (AME table) minus Z electron masses. The grey dots on the graph are measured W_b/A values for some other nuclei. The tilt of the balance is exaggerated."),
    js=["vl12-nang-luong-lien-ket.js?v=2"],
))

DS.append(dict(
    tep="vl12-chuyen-dong-brown", lop="12",
    ten=("Chuyển động Brown", "Brownian motion"),
    mo_ta="Mô phỏng hạt nhỏ lơ lửng trong nước bị các phân tử nước va chạm hỗn loạn: quan sát quỹ đạo gấp khúc dưới kính hiển vi, đổi nhiệt độ và kích thước hạt, đo độ dời bình phương trung bình của 300 hạt và so với công thức Einstein ⟨r²⟩ = 4Dt (Vật lí 12, Bài 8 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 8: Mô hình động học phân tử chất khí (Kết nối tri thức)", "Physics 12 – Lesson 8: The kinetic molecular model of gases"),
    hinh=[dict(id="cv", w=640, h=300, aria="Thị trường kính hiển vi với một hạt nhỏ và quỹ đạo gấp khúc của nó; bên phải là hình phóng to hạt bị các phân tử nước va chạm"),
          dict(id="dt", w=640, h=240, aria="Đồ thị độ dời bình phương trung bình theo thời gian: các điểm đo và đường lí thuyết 4Dt", tieu=("Độ dời bình phương trung bình theo thời gian", "Mean squared displacement against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("t", "Nhiệt độ nước", "Water temperature", "t", 0, 90, 1, 20, "20 °C"),
        truot("d", "Đường kính hạt", "Particle diameter", "d", 0.5, 3, 0.1, 1, "1,0 µm"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("lai", "Quan sát lại", "Start again", "phu"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "t (°C)", "d (µm)", "t_đo (s)", hai("⟨r²⟩ đo (µm²)", "⟨r²⟩ measured (µm²)"), "4Dt (µm²)"],
    phieu=dict(
        muc_tieu=("Quan sát chuyển động Brown và giải thích nó bằng va chạm hỗn loạn của các phân tử chất lỏng; thấy chuyển động càng mạnh khi nhiệt độ càng cao và hạt càng nhỏ – bằng chứng các phân tử chuyển động không ngừng.",
                  "Observe Brownian motion and explain it by the random collisions of the liquid's molecules; see that the motion is stronger when the temperature is higher and the particle is smaller, which is evidence that molecules never stop moving."),
        buoc=[("Để t = 20 °C, d = 1,0 µm. Quan sát quỹ đạo của hạt (mỗi chấm cách nhau 1 s). Quỹ đạo có quy luật không?", "Keep t = 20 °C and d = 1.0 µm. Watch the particle's path (one dot each second). Does the path follow any pattern?"),
              ("Sau khoảng 30 s, ghi số đo. So ⟨r²⟩ đo được của 300 hạt với 4Dt.", "After about 30 s, record a reading. Compare the measured ⟨r²⟩ of 300 particles with 4Dt."),
              ("Tăng nhiệt độ lên 80 °C rồi tăng đường kính hạt lên 3 µm, mỗi lần bấm Quan sát lại. Chuyển động mạnh lên hay yếu đi?", "Raise the temperature to 80 °C, then raise the diameter to 3 µm, pressing Start again each time. Does the motion get stronger or weaker?")],
        cau_hoi=[("Vì sao hạt phấn hoa chuyển động hỗn loạn dù nước trong cốc đứng yên?", "Why does a pollen grain move about at random even though the water in the glass is still?"),
                 ("Vì sao hạt càng nhỏ thì chuyển động Brown càng rõ?", "Why is Brownian motion more noticeable for smaller particles?"),
                 ("Tốc độ trung bình của phân tử nước ở 20 °C cỡ vài trăm m/s, nhưng hạt Brown chỉ dời được cỡ µm mỗi giây. Giải thích.", "Water molecules at 20 °C move at a few hundred m/s, yet a Brownian particle moves only about a micrometre each second. Explain why.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Hạt cầu trong nước: hệ số khuếch tán D = kT/(6πηa) (Einstein – Stokes), độ nhớt của nước η(T) theo công thức thực nghiệm; mỗi bước, độ dời theo mỗi trục lấy ngẫu nhiên theo phân bố chuẩn với phương sai 2DΔt. Đồ thị dùng 300 hạt ẩn. Hình phóng to bên phải chỉ minh hoạ, không đúng tỉ lệ.",
          "Simulation written for Góc Lý - Tin. Sphere in water: diffusion coefficient D = kT/(6πηa) (Einstein – Stokes), water viscosity η(T) from an empirical formula; at each step the displacement along each axis is drawn from a normal distribution with variance 2DΔt. The graph uses 300 hidden particles. The magnified picture on the right is only an illustration, not to scale."),
    js=["vl12-chuyen-dong-brown.js?v=2"],
))

DS.append(dict(
    tep="vl12-song-dien-tu", lop="12",
    ten=("Mô hình sóng điện từ", "Model of an electromagnetic wave"),
    mo_ta="Mô phỏng sóng điện từ lan truyền: vectơ cường độ điện trường E và cảm ứng từ B vuông góc với nhau và với phương truyền, dao động cùng pha; chọn loại sóng trong thang sóng điện từ, đổi biên độ E₀, tính λ = c/f = cT, B₀ = E₀/c; đồ thị E và B theo vị trí (Vật lí 12, Bài 19 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 19: Điện từ trường. Mô hình sóng điện từ (Kết nối tri thức)", "Physics 12 – Lesson 19: The electromagnetic field; model of an electromagnetic wave"),
    hinh=[dict(id="cv", w=640, h=300, aria="Hình phối cảnh sóng điện từ: các vectơ E màu đỏ theo phương thẳng đứng, các vectơ B màu xanh theo phương nằm ngang, cùng lan truyền theo trục Ox"),
          dict(id="dt", w=640, h=240, aria="Đồ thị E và cB theo vị trí x tại một thời điểm", tieu=("E và c·B theo vị trí tại một thời điểm", "E and c·B against position at one instant"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="loai">''' + hai("Loại sóng", "Type of wave") + '''</label></div>
        <select id="loai">
          <option>Sóng vô tuyến AM (1 MHz) · AM radio</option>
          <option>Sóng vô tuyến FM (100 MHz) · FM radio</option>
          <option>Vi sóng, wifi (2,45 GHz) · microwaves, wifi</option>
          <option>Tia hồng ngoại (30 THz) · infrared</option>
          <option>Ánh sáng đỏ (450 THz) · red light</option>
          <option>Ánh sáng tím (750 THz) · violet light</option>
          <option>Tia tử ngoại (1500 THz) · ultraviolet</option>
          <option>Tia X (3·10¹⁸ Hz) · X-rays</option>
        </select>''',
        truot("e", "Biên độ điện trường", "Electric field amplitude", "E₀", 10, 1000, 10, 300, "300 V/m"),
        soLieu(),
        hangNut(nut("dung", "Tạm dừng", "Pause"), nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Loại sóng", "Wave"), "f (Hz)", "λ (m)", "E₀ (V/m)", "B₀ (T)"],
    phieu=dict(
        muc_tieu=("Mô tả sóng điện từ: E và B dao động cùng pha, vuông góc với nhau và với phương truyền; truyền trong chân không với tốc độ c; dùng λ = c/f = cT và E₀ = cB₀; xếp các loại sóng trong thang sóng điện từ.",
                  "Describe an electromagnetic wave: E and B oscillate in phase, at right angles to each other and to the direction of travel; it travels through a vacuum at speed c; use λ = c/f = cT and E₀ = cB₀; place the types of wave on the electromagnetic spectrum."),
        buoc=[("Bấm Tạm dừng. Tại một vị trí, E hướng lên thì B hướng về phía nào? Khi E bằng 0 thì B bằng bao nhiêu?", "Press Pause. At one place, when E points up, which way does B point? When E is zero, what is B?"),
              ("Lần lượt chọn từng loại sóng, ghi f, λ vào bảng. Kiểm tra λ·f = c.", "Choose each type of wave in turn and record f and λ in the table. Check that λ·f = c."),
              ("Đổi E₀ từ 100 V/m lên 1000 V/m. B₀ thay đổi thế nào? Tính E₀/B₀.", "Change E₀ from 100 V/m to 1000 V/m. How does B₀ change? Work out E₀/B₀.")],
        cau_hoi=[("Sóng điện từ là sóng ngang hay sóng dọc? Vì sao?", "Is an electromagnetic wave transverse or longitudinal? Why?"),
                 ("Tính bước sóng của sóng FM tần số 100 MHz trong chân không.", "Work out the wavelength in a vacuum of an FM radio wave of frequency 100 MHz."),
                 ("Sóng điện từ khác sóng âm ở điểm nào khi truyền qua chân không?", "How does an electromagnetic wave differ from a sound wave when it meets a vacuum?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Sóng điện từ phẳng trong chân không: E = E₀cos(ωt − kx), B = B₀cos(ωt − kx), B₀ = E₀/c, c = 3,00·10⁸ m/s, λ = c/f. Hình vẽ cùng một khoảng hai bước sóng cho mọi loại sóng và rất chậm so với thực.",
          "Simulation written for Góc Lý - Tin. Plane electromagnetic wave in a vacuum: E = E₀cos(ωt − kx), B = B₀cos(ωt − kx), B₀ = E₀/c, c = 3.00·10⁸ m/s, λ = c/f. The picture always shows two wavelengths, whatever the wave, and runs far slower than real."),
    js=["vl12-song-dien-tu.js?v=2"],
))

DS.append(dict(
    tep="vl12-dinh-luat-1", lop="12",
    ten=("Nội năng – định luật I của nhiệt động lực học", "Internal energy and the first law of thermodynamics"),
    mo_ta="Mô phỏng 1 mol khí đơn nguyên tử trong xi lanh nhận hoặc truyền nhiệt Q (ngọn lửa hoặc nước đá) và nhận hoặc thực hiện công A (đẩy hoặc kéo pít-tông): tính độ biến thiên nội năng ΔU = A + Q theo quy ước dấu của SGK, nhiệt độ cuối của khí; đồ thị ΔU theo Q (Vật lí 12, Bài 2 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 2: Nội năng. Định luật I của nhiệt động lực học (Kết nối tri thức)", "Physics 12 – Lesson 2: Internal energy; the first law of thermodynamics"),
    hinh=[dict(id="cv", w=640, h=300, aria="Xi lanh chứa khí, pít-tông bên phải có mũi tên công A, bên dưới là ngọn lửa hoặc nước đá với mũi tên nhiệt Q, bên cạnh là nhiệt kế"),
          dict(id="dt", w=640, h=240, aria="Đồ thị độ biến thiên nội năng ΔU theo nhiệt lượng Q với công A đang chọn", tieu=("Độ biến thiên nội năng theo nhiệt lượng", "Change in internal energy against heat"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("q", "Nhiệt lượng khí nhận", "Heat received by the gas", "Q", -800, 800, 50, 600, "600 J"),
        truot("a", "Công khí nhận", "Work done on the gas", "A", -800, 800, 50, -200, "−200 J"),
        soLieu(),
        hangNut(nut("lam", "Thực hiện quá trình", "Run the process"), nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "Q (J)", "A (J)", "ΔU (J)", "T₁ (K)", "T₂ (K)"],
    phieu=dict(
        muc_tieu=("Hiểu nội năng và hai cách làm thay đổi nội năng (truyền nhiệt, thực hiện công); vận dụng định luật I ΔU = A + Q với quy ước: hệ nhận thì dương, hệ truyền đi thì âm.",
                  "Understand internal energy and the two ways to change it (heating and doing work); apply the first law ΔU = A + Q with the sign rule: positive when the system receives energy, negative when it gives energy out."),
        buoc=[("Đặt A = 0, tăng Q từ 0 lên 800 J. Bấm Thực hiện quá trình. ΔU và nhiệt độ khí thay đổi thế nào?", "Set A = 0 and raise Q from 0 to 800 J. Press Run the process. How do ΔU and the gas temperature change?"),
              ("Đặt Q = 0, cho A = 400 J (nén khí) rồi A = −400 J (khí đẩy pít-tông ra). So sánh ΔU.", "Set Q = 0 and make A = 400 J (compressing the gas), then A = −400 J (the gas pushes the piston out). Compare ΔU."),
              ("Tìm một cặp Q, A khác 0 sao cho nội năng không đổi. Ghi vào bảng.", "Find a pair of non-zero Q and A that leaves the internal energy unchanged. Record it in the table.")],
        cau_hoi=[("Người ta truyền cho khí trong xi lanh 600 J nhiệt, khí nở ra thực hiện công 200 J đẩy pít-tông. Tính độ biến thiên nội năng.", "600 J of heat is given to the gas in a cylinder and the gas expands, doing 200 J of work on the piston. Work out the change in internal energy."),
                 ("Trong quá trình nào ΔU = A? Trong quá trình nào ΔU = Q?", "In which process is ΔU = A? In which is ΔU = Q?"),
                 ("Vì sao xoa hai bàn tay vào nhau thì tay nóng lên? Đó là cách nào làm thay đổi nội năng?", "Why do your hands get warm when you rub them together? Which way of changing internal energy is that?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. 1 mol khí lí tưởng đơn nguyên tử, nhiệt độ đầu 300 K: ΔU = A + Q (SGK Kết nối tri thức; hệ nhận thì dương), ΔU = (3/2)nRΔT, R = 8,31 J/(mol·K). Vị trí pít-tông chỉ minh hoạ chiều của công.",
          "Simulation written for Góc Lý - Tin. 1 mol of monatomic ideal gas, starting at 300 K: ΔU = A + Q (Kết nối tri thức textbook; positive when the system receives energy), ΔU = (3/2)nRΔT, R = 8.31 J/(mol·K). The piston's position only shows the direction of the work."),
    js=["vl12-dinh-luat-1.js?v=1"],
))

DS.append(dict(
    tep="vl12-thang-nhiet-do", lop="12",
    ten=("Thang nhiệt độ Celsius, Kelvin, Fahrenheit", "The Celsius, Kelvin and Fahrenheit scales"),
    mo_ta="Mô phỏng ba thang nhiệt độ đặt cạnh nhau: kéo nhiệt độ từ độ không tuyệt đối đến 400 °C, đọc giá trị trên thang Celsius, Kelvin, Fahrenheit, các mốc nhiệt độ quen thuộc và chuyển động nhiệt của phân tử; dùng T = t + 273,15 và t_F = 1,8t + 32; đồ thị T và t_F theo t (Vật lí 12, Bài 3 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 3: Nhiệt độ. Thang nhiệt độ – nhiệt kế (Kết nối tri thức)", "Physics 12 – Lesson 3: Temperature; temperature scales and thermometers"),
    hinh=[dict(id="cv", w=640, h=300, aria="Ba thang nhiệt độ Celsius, Kelvin, Fahrenheit đặt cạnh nhau với vạch chỉ nhiệt độ đang chọn, các mốc quen thuộc và một hộp phân tử chuyển động nhiệt"),
          dict(id="dt", w=640, h=240, aria="Đồ thị nhiệt độ Kelvin và Fahrenheit theo nhiệt độ Celsius", tieu=("T (K) và t_F (°F) theo t (°C)", "T (K) and t_F (°F) against t (°C)"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("t", "Nhiệt độ", "Temperature", "t", -273.15, 400, 0.05, 25, "25,00 °C"),
        '''        <div class="dk-dong"><label for="moc">''' + hai("Chọn nhanh mốc nhiệt độ", "Jump to a reference point") + '''</label></div>
        <select id="moc">
          <option value="">—</option>
          <option value="-273.15">Độ không tuyệt đối · absolute zero</option>
          <option value="-196">Nitơ lỏng sôi · liquid nitrogen boils</option>
          <option value="-40">−40 °C = −40 °F</option>
          <option value="0">Nước đá tan · ice melts</option>
          <option value="37">Thân nhiệt người · body temperature</option>
          <option value="100">Nước sôi (1 atm) · water boils</option>
          <option value="327.5">Chì nóng chảy · lead melts</option>
        </select>''',
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "t (°C)", "T (K)", "t_F (°F)"],
    phieu=dict(
        muc_tieu=("Biết nhiệt độ cho biết mức độ nóng lạnh và động năng trung bình của phân tử; chuyển đổi giữa các thang Celsius, Kelvin, Fahrenheit bằng T = t + 273,15 và t_F = 1,8t + 32; hiểu ý nghĩa độ không tuyệt đối.",
                  "Know that temperature tells how hot or cold something is and measures the average kinetic energy of its molecules; convert between the Celsius, Kelvin and Fahrenheit scales with T = t + 273.15 and t_F = 1.8t + 32; understand absolute zero."),
        buoc=[("Chọn lần lượt các mốc: nước đá tan, thân nhiệt, nước sôi. Ghi t, T, t_F vào bảng. Kiểm tra hai công thức chuyển đổi.", "Choose the reference points in turn: ice melting, body temperature, water boiling. Record t, T and t_F. Check the two conversion formulas."),
              ("Tăng nhiệt độ thêm 10 °C. T và t_F tăng thêm bao nhiêu? So sánh độ lớn một độ của mỗi thang.", "Raise the temperature by 10 °C. By how much do T and t_F rise? Compare the size of one degree on each scale."),
              ("Kéo về độ không tuyệt đối. Các phân tử trong hộp chuyển động thế nào? Vì sao thang Kelvin không có giá trị âm?", "Drag down to absolute zero. How do the molecules in the box move? Why does the Kelvin scale have no negative values?")],
        cau_hoi=[("Đổi 27 °C và −23 °C sang kelvin.", "Convert 27 °C and −23 °C to kelvins."),
                 ("Ở nhiệt độ nào số chỉ trên thang Celsius và thang Fahrenheit bằng nhau?", "At what temperature do the Celsius and Fahrenheit scales give the same number?"),
                 ("Một vật nóng thêm 15 K. Nhiệt độ Celsius của nó tăng thêm bao nhiêu?", "An object warms up by 15 K. By how much does its Celsius temperature rise?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. T (K) = t (°C) + 273,15; t_F (°F) = 1,8·t (°C) + 32. Tốc độ phân tử trong hộp vẽ tỉ lệ với √T, chậm hơn thực rất nhiều. Các mốc ở áp suất 1 atm.",
          "Simulation written for Góc Lý - Tin. T (K) = t (°C) + 273.15; t_F (°F) = 1.8·t (°C) + 32. The molecules in the box move at a speed proportional to √T, far slower than real. Reference points are at 1 atm pressure."),
    js=["vl12-thang-nhiet-do.js?v=2"],
))

DS.append(dict(
    tep="vl12-may-bien-ap", lop="12",
    ten=("Máy biến áp", "The transformer"),
    mo_ta="Mô phỏng máy biến áp lí tưởng: đổi điện áp cuộn sơ cấp, số vòng hai cuộn và điện trở tải; tính U₂ = U₁N₂/N₁, cường độ dòng điện hai cuộn và công suất; quan sát từ thông biến thiên trong lõi sắt, đèn sáng mạnh yếu; đồ thị điện áp tức thời u₁, u₂ (Vật lí 12, Bài 18 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 18: Ứng dụng hiện tượng cảm ứng điện từ (Kết nối tri thức)", "Physics 12 – Lesson 18: Applications of electromagnetic induction"),
    hinh=[dict(id="cv", w=640, h=300, aria="Lõi sắt hình khung với cuộn sơ cấp bên trái nối nguồn xoay chiều và cuộn thứ cấp bên phải nối bóng đèn, các vôn kế chỉ U₁, U₂"),
          dict(id="dt", w=640, h=240, aria="Đồ thị điện áp tức thời u₁ và u₂ theo thời gian trong hai chu kì", tieu=("Điện áp tức thời hai cuộn dây", "Instantaneous voltages of the two coils"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("u", "Điện áp hiệu dụng sơ cấp", "Primary r.m.s. voltage", "U₁", 0, 240, 5, 220, "220 V"),
        truot("n1", "Số vòng cuộn sơ cấp", "Primary turns", "N₁", 100, 2000, 50, 1100, "1100"),
        truot("n2", "Số vòng cuộn thứ cấp", "Secondary turns", "N₂", 25, 2000, 5, 60, "60"),
        truot("r", "Điện trở tải", "Load resistance", "R", 2, 200, 1, 6, "6 Ω"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "U₁ (V)", "N₁", "N₂", "U₂ (V)", "I₁ (A)", "I₂ (A)"],
    phieu=dict(
        muc_tieu=("Hiểu nguyên tắc hoạt động của máy biến áp dựa trên hiện tượng cảm ứng điện từ; vận dụng U₁/U₂ = N₁/N₂ và, với máy lí tưởng, U₁I₁ = U₂I₂; phân biệt máy tăng áp và máy hạ áp.",
                  "Understand that a transformer works by electromagnetic induction; use U₁/U₂ = N₁/N₂ and, for an ideal transformer, U₁I₁ = U₂I₂; tell a step-up transformer from a step-down one."),
        buoc=[("Giữ U₁ = 220 V, N₁ = 1100. Đổi N₂ = 60, 550, 2000. Ghi U₂. Máy nào tăng áp, máy nào hạ áp?", "Keep U₁ = 220 V and N₁ = 1100. Set N₂ = 60, 550 and 2000. Record U₂. Which settings step the voltage up and which step it down?"),
              ("Với N₂ = 60, giảm R. I₂, I₁ thay đổi thế nào? Kiểm tra U₁I₁ = U₂I₂.", "With N₂ = 60, reduce R. How do I₂ and I₁ change? Check that U₁I₁ = U₂I₂."),
              ("Đặt U₁ = 0. Đèn có sáng không? Vì sao máy biến áp không dùng được với dòng điện không đổi?", "Set U₁ = 0. Does the lamp light? Why can a transformer not work with a steady (direct) current?")],
        cau_hoi=[("Cuộn sơ cấp 1100 vòng nối điện áp 220 V. Muốn lấy ra 12 V thì cuộn thứ cấp cần bao nhiêu vòng?", "A 1100-turn primary is connected to 220 V. How many secondary turns are needed to get 12 V out?"),
                 ("Vì sao truyền tải điện đi xa người ta dùng máy tăng áp ở nhà máy?", "Why are step-up transformers used at power stations for sending electricity over long distances?"),
                 ("Vì sao lõi máy biến áp làm bằng các lá thép mỏng ghép cách điện?", "Why is a transformer core made of thin steel sheets insulated from one another?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Máy biến áp lí tưởng (không hao phí), tần số 50 Hz: U₂ = U₁N₂/N₁, I₂ = U₂/R, I₁ = I₂N₂/N₁, P₁ = P₂. Số vòng trên hình chỉ tượng trưng; độ sáng đèn theo công suất tải.",
          "Simulation written for Góc Lý - Tin. Ideal transformer (no losses), 50 Hz: U₂ = U₁N₂/N₁, I₂ = U₂/R, I₁ = I₂N₂/N₁, P₁ = P₂. The turns in the picture are only symbolic; the lamp's brightness follows the load power."),
    js=["vl12-may-bien-ap.js?v=1"],
))

DS.append(dict(
    tep="vl12-cau-truc-chat", lop="12",
    ten=("Cấu trúc của chất – sự chuyển thể (3D)", "Structure of matter – changes of state (3D)"),
    mo_ta="Mô phỏng 3D cấu trúc chất rắn, lỏng, khí theo mô hình động học phân tử: đun 100 g nước đá từ −20 °C bằng bếp có công suất chọn được, xem phân tử dao động quanh nút mạng, chuyển động hỗn loạn khi nóng chảy và bay tự do khi sôi; đo nhiệt độ bằng nhiệt kế độ chia 0,1 °C, đồng hồ 0,1 s; vẽ đồ thị nhiệt độ theo thời gian và tính nhiệt nóng chảy riêng, nhiệt hoá hơi riêng (Vật lí 12, Bài 1 – Kết nối tri thức). Kéo để xoay, có chế độ 2D cho máy yếu. Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 1: Cấu trúc của chất. Sự chuyển thể (Kết nối tri thức)", "Physics 12 – Lesson 1: Structure of matter. Changes of state"),
    hinh=[dict(id="cv", w=640, h=360, aria="Hộp 3D chứa 64 phân tử nước xếp thành mạng tinh thể, bên phải là nhiệt kế điện tử, đồng hồ bấm giây và nhiệt lượng đã cấp"),
          dict(id="dt", w=640, h=260, aria="Đồ thị nhiệt độ theo thời gian khi đun nước đá đến khi sôi", tieu=("Nhiệt độ theo thời gian khi đun", "Temperature against time while heating"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("m", "Khối lượng nước đá", "Mass of ice", "m", 50, 200, 10, 100, "100 g"),
        truot("p", "Công suất bếp", "Heater power", "P", 100, 500, 10, 200, "200 W"),
        '''        <div class="dk-dong"><label for="toc">''' + hai("Tốc độ thời gian", "Time speed") + '''</label></div>
        <select id="toc">
          <option value="1">×1 (thời gian thật · real time)</option>
          <option value="5">×5</option>
          <option value="20" selected>×20</option>
          <option value="100">×100</option>
        </select>''',
        soLieu(),
        hangNut(nut("chay", "Bật bếp đun", "Heater on"), nut("lai", "Làm lại", "Start again", "phu")),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "t (s)", "t (°C)", "Q (J)", hai("Giai đoạn", "Stage")],
    phieu=dict(
        muc_tieu=("Mô tả cấu trúc chất rắn, lỏng, khí bằng mô hình động học phân tử; giải thích vì sao khi nóng chảy và khi sôi nhiệt độ không đổi dù vẫn nhận nhiệt; đo thời gian chuyển thể để tính nhiệt nóng chảy riêng λ và nhiệt hoá hơi riêng L.",
                  "Describe solids, liquids and gases with the kinetic molecular model; explain why the temperature stays the same while melting and boiling although heat is supplied; time the changes of state to find the specific latent heats λ and L."),
        buoc=[("Bật bếp, xoay hình để quan sát: ở thể rắn các phân tử làm gì? Khi nóng chảy, phân tử nào rời mạng tinh thể trước?", "Turn the heater on and rotate the picture. What do the molecules do in the solid? When melting starts, which molecules leave the lattice first?"),
              ("Ghi số đo mỗi 20 s. Đọc trên đồ thị thời gian nóng chảy Δt. Tính λ = PΔt/m và so sánh với 3,34·10⁵ J/kg.", "Record a reading every 20 s. Read the melting time Δt from the graph. Work out λ = PΔt/m and compare it with 3.34×10⁵ J/kg."),
              ("Tăng công suất bếp lên 400 W, làm lại. Thời gian nóng chảy thay đổi thế nào? λ có đổi không?", "Raise the heater power to 400 W and repeat. How does the melting time change? Does λ change?")],
        cau_hoi=[("Vì sao trong khi nước đá đang tan, nhiệt độ vẫn là 0 °C dù bếp vẫn cấp nhiệt?", "Why does the temperature stay at 0 °C while the ice melts, although the heater keeps supplying heat?"),
                 ("Tính nhiệt lượng cần để 100 g nước đá ở −20 °C biến hoàn toàn thành hơi ở 100 °C.", "Work out the heat needed to turn 100 g of ice at −20 °C completely into steam at 100 °C."),
                 ("So sánh khoảng cách và chuyển động của phân tử ở ba thể rắn, lỏng, khí.", "Compare how far apart the molecules are and how they move in a solid, a liquid and a gas.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Bỏ qua hao phí nhiệt, áp suất 1 atm. c nước đá 2100, c nước 4180, c hơi nước 2010 J/(kg·K); λ = 3,34·10⁵ J/kg; L = 2,26·10⁶ J/kg. 64 phân tử trên hình chỉ là mô hình tượng trưng cho tỉ lệ rắn, lỏng, khí; số liệu đo lấy theo khối lượng thật.",
          "Simulation written for Góc Lý - Tin. No heat losses, pressure 1 atm. c of ice 2100, of water 4180, of steam 2010 J/(kg·K); λ = 3.34×10⁵ J/kg; L = 2.26×10⁶ J/kg. The 64 molecules shown only model the proportions of solid, liquid and gas; the readings use the real mass."),
    js=["loi/chuyen-the.js?v=1", "ba-chieu.js?v=1", "vl12-cau-truc-chat.js?v=2"],
))

DS.append(dict(
    tep="vl12-phuong-trinh-trang-thai", lop="12",
    ten=("Phương trình trạng thái của khí lí tưởng", "The ideal gas equation of state"),
    mo_ta="Mô phỏng một lượng khí trong xi lanh có pit-tông: đổi cùng lúc thể tích và nhiệt độ, đọc áp suất trên áp kế; ghi các trạng thái và kiểm chứng pV/T = hằng số trên đồ thị p–V với các đường đẳng nhiệt (Vật lí 12, Bài 11 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 11: Phương trình trạng thái của khí lí tưởng (Kết nối tri thức)", "Physics 12 – Lesson 11: The ideal gas equation of state"),
    hinh=[dict(id="cv", w=640, h=280, aria="Xi lanh nằm ngang chứa các phân tử khí chuyển động, pit-tông, áp kế và nhiệt kế"),
          dict(id="dt", w=640, h=260, aria="Đồ thị p theo V với các đường đẳng nhiệt và các trạng thái đã ghi", tieu=("Các trạng thái trên đồ thị p – V", "The states on a p – V graph"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("v", "Thể tích khí", "Gas volume", "V", 10, 50, 0.5, 30, "30,0 cm³"),
        truot("t", "Nhiệt độ khí", "Gas temperature", "t", 0, 100, 1, 27, "27 °C"),
        soLieu(),
        hangNut(nut("ghi", "Ghi trạng thái", "Record state"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "p (10⁵ Pa)", "V (cm³)", "T (K)", "p·V (J)", "pV/T (10⁻³ J/K)"],
    phieu=dict(
        muc_tieu=("Kiểm chứng phương trình trạng thái p₁V₁/T₁ = p₂V₂/T₂ khi cả ba thông số p, V, T cùng thay đổi; nhận ra ba định luật Boyle, Charles và đẳng tích là các trường hợp riêng.",
                  "Check the equation of state p₁V₁/T₁ = p₂V₂/T₂ when p, V and T all change; see that Boyle's law, Charles's law and the constant-volume law are special cases."),
        buoc=[("Ghi trạng thái 1: V = 30 cm³, t = 27 °C. Đổi sang V = 20 cm³, t = 77 °C rồi ghi trạng thái 2. So sánh cột pV/T.", "Record state 1: V = 30 cm³, t = 27 °C. Change to V = 20 cm³, t = 77 °C and record state 2. Compare the pV/T column."),
              ("Từ p₁, V₁, T₁, V₂, T₂ tính trước p₂ bằng phương trình trạng thái, rồi so với số chỉ áp kế.", "Use p₁, V₁, T₁, V₂ and T₂ to predict p₂ with the equation of state, then compare with the gauge reading."),
              ("Giữ V không đổi, đổi t từ 0 °C đến 100 °C và ghi 4 trạng thái. Tính p/T: đây là định luật nào?", "Keep V fixed, change t from 0 °C to 100 °C and record 4 states. Work out p/T: which law is this?")],
        cau_hoi=[("Vì sao trong phương trình trạng thái phải dùng nhiệt độ tuyệt đối T (K)?", "Why must the equation of state use the absolute temperature T (K)?"),
                 ("Một lượng khí ở 27 °C, 1,0·10⁵ Pa, 30 cm³ được nén còn 15 cm³ và nung tới 127 °C. Tính áp suất mới.", "A gas at 27 °C, 1.0·10⁵ Pa and 30 cm³ is squeezed to 15 cm³ and heated to 127 °C. Work out the new pressure."),
                 ("Từ phương trình trạng thái, suy ra định luật Boyle và định luật Charles.", "Derive Boyle's law and Charles's law from the equation of state.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Khí lí tưởng với nR = 0,01 J/K (khoảng 30 cm³ khí ở 27 °C và 1,0·10⁵ Pa): p = nRT/V, nên pV/T = 0,01 J/K ở mọi trạng thái. Tốc độ chấm phân tử tỉ lệ với √T, số chấm chỉ để minh hoạ.",
          "Simulation written for Góc Lý - Tin. Ideal gas with nR = 0.01 J/K (about 30 cm³ of gas at 27 °C and 1.0·10⁵ Pa): p = nRT/V, so pV/T = 0.01 J/K in every state. The dots' speed is proportional to √T; their number is for illustration only."),
    js=["vl12-phuong-trinh-trang-thai.js?v=1"],
))

DS.append(dict(
    tep="vl12-cau-truc-hat-nhan", lop="12",
    ten=("Cấu trúc hạt nhân (3D)", "Structure of the nucleus (3D)"),
    mo_ta="Mô phỏng 3D hạt nhân của các đồng vị từ hiđrô đến urani: đếm proton, nơtron, đọc kí hiệu hạt nhân, điện tích, bán kính R = 1,2·A^(1/3) fm và khối lượng riêng hạt nhân; vẽ đồ thị R theo A^(1/3) (Vật lí 12, Bài 21 – Kết nối tri thức). Có chế độ xem 2D cho máy yếu. Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 21: Cấu trúc hạt nhân (Kết nối tri thức)", "Physics 12 – Lesson 21: Structure of the nucleus"),
    hinh=[dict(id="cv", w=640, h=360, aria="Hình 3D hạt nhân gồm các proton màu cam và nơtron màu xám, bên phải là kí hiệu hạt nhân và số liệu"),
          dict(id="dt", w=640, h=260, aria="Đồ thị bán kính hạt nhân R theo căn bậc ba của số khối", tieu=("Bán kính hạt nhân theo A^⅓", "Nuclear radius against A^⅓"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="dv">''' + hai("Hạt nhân", "Nucleus") + '''</label></div>
        <select id="dv">
          <option>¹H · hiđrô · hydrogen</option>
          <option>²H · đơteri · deuterium</option>
          <option>³H · triti · tritium</option>
          <option>³He · heli-3 · helium-3</option>
          <option selected>⁴He · heli · helium</option>
          <option>⁷Li · liti · lithium</option>
          <option>¹²C · cacbon · carbon</option>
          <option>¹⁴C · cacbon-14 · carbon-14</option>
          <option>¹⁶O · oxi · oxygen</option>
          <option>²³Na · natri · sodium</option>
          <option>⁵⁶Fe · sắt · iron</option>
          <option>¹⁰⁷Ag · bạc · silver</option>
          <option>²³⁵U · urani-235 · uranium-235</option>
          <option>²³⁸U · urani-238 · uranium-238</option>
        </select>''',
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), hai("Hạt nhân", "Nucleus"), "Z", "N", "A", "R (fm)", "ρ (10¹⁷ kg/m³)"],
    phieu=dict(
        muc_tieu=("Mô tả hạt nhân gồm Z proton và N nơtron, A = Z + N; đọc kí hiệu hạt nhân; nhận biết đồng vị; kiểm chứng R = 1,2·A^(1/3) fm và thấy khối lượng riêng hạt nhân gần như như nhau.",
                  "Describe a nucleus as Z protons and N neutrons with A = Z + N; read nuclear notation; recognise isotopes; check R = 1.2·A^(1/3) fm and see that all nuclei have nearly the same density."),
        buoc=[("Chọn lần lượt ¹H, ²H, ³H. Đếm proton, nơtron trên hình. Ba hạt nhân này giống và khác nhau ở điểm nào?", "Choose ¹H, ²H and ³H in turn. Count the protons and neutrons in the picture. How are these three nuclei alike, and how do they differ?"),
              ("Ghi số đo với ⁴He, ¹²C, ⁵⁶Fe, ²³⁸U. Tính R/A^(1/3) và nhận xét.", "Record readings for ⁴He, ¹²C, ⁵⁶Fe and ²³⁸U. Work out R/A^(1/3) and comment."),
              ("So sánh cột khối lượng riêng ρ của các hạt nhân đã ghi. Vì sao gần như bằng nhau?", "Compare the density column ρ for the nuclei you recorded. Why are they nearly the same?")],
        cau_hoi=[("Hạt nhân ²³⁵U có bao nhiêu proton, bao nhiêu nơtron? Điện tích của nó là bao nhiêu culông?", "How many protons and neutrons are in ²³⁵U? What is its charge in coulombs?"),
                 ("Bán kính hạt nhân ²³⁸U lớn gấp bao nhiêu lần bán kính hạt nhân ⁴He?", "How many times larger is the radius of ²³⁸U than that of ⁴He?"),
                 ("Thế nào là đồng vị? Kể tên hai đồng vị có trên mô phỏng.", "What are isotopes? Name two isotopes in the simulation.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. R = R₀A^(1/3) với R₀ = 1,2 fm (1 fm = 10⁻¹⁵ m); e = 1,6·10⁻¹⁹ C; khối lượng hạt nhân lấy gần đúng bằng A·u với u = 1,66·10⁻²⁷ kg. Các nuclôn xếp đặc với mật độ không đổi nên kích thước hình đúng tỉ lệ giữa các hạt nhân; vị trí từng proton chỉ để minh hoạ.",
          "Simulation written for Góc Lý - Tin. R = R₀A^(1/3) with R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m); e = 1.6×10⁻¹⁹ C; nuclear mass taken as about A·u with u = 1.66×10⁻²⁷ kg. Nucleons are packed at a constant density, so the picture sizes are to scale between nuclei; where each proton sits is for illustration only."),
    js=["ba-chieu.js?v=1", "vl12-cau-truc-hat-nhan.js?v=2"],
))

DS.append(dict(
    tep="vl11-toc-do-am", lop="11",
    ten=("Đo tốc độ truyền âm bằng ống cộng hưởng", "Measuring the speed of sound with a resonance tube"),
    mo_ta="Mô phỏng thực hành đo tốc độ truyền âm: loa nối máy phát tần số đặt ở miệng ống, dịch pit-tông tìm hai vị trí nghe âm to nhất liền nhau, tính λ = 2(l₂ − l₁) và v = λf; có đồ thị mức âm theo vị trí pit-tông (Vật lí 11, Bài 15 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 15: Thực hành: Đo tốc độ truyền âm (Kết nối tri thức)", "Physics 11 – Lesson 15: Practical – measuring the speed of sound"),
    hinh=[dict(id="cv", w=640, h=300, aria="Ống cộng hưởng nằm ngang, loa ở miệng ống, pit-tông có thước chia milimét và thanh mức âm"),
          dict(id="dt", w=640, h=260, aria="Đồ thị mức âm theo vị trí pit-tông, các đỉnh là vị trí cộng hưởng", tieu=("Mức âm theo vị trí pit-tông", "Sound level against piston position"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("f", "Tần số máy phát", "Generator frequency", "f", 300, 1000, 10, 500, "500 Hz"),
        truot("l", "Vị trí pit-tông", "Piston position", "l", 0, 100, 0.1, 10, "10,0 cm"),
        truot("t", "Nhiệt độ phòng", "Room temperature", "t", 10, 40, 1, 25, "25 °C"),
        soLieu(),
        hangNut(nut("ghi", "Ghi vị trí âm to", "Record loud position"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "f (Hz)", "t (°C)", "l (cm)", "l₂ − l₁ (cm)", "λ (cm)", "v (m/s)"],
    phieu=dict(
        muc_tieu=("Đo tốc độ truyền âm trong không khí bằng ống cộng hưởng: tìm hai vị trí cộng hưởng liền nhau, tính λ = 2(l₂ − l₁), v = λf; đánh giá sai số.",
                  "Measure the speed of sound in air with a resonance tube: find two neighbouring resonance positions, work out λ = 2(l₂ − l₁) and v = λf, and estimate the uncertainty."),
        buoc=[("Đặt f = 500 Hz. Kéo pit-tông từ 0 cm ra xa dần, dừng ở chỗ thanh mức âm lớn nhất (0,0 dB). Bấm Ghi vị trí âm to.", "Set f = 500 Hz. Pull the piston out from 0 cm and stop where the level bar is highest (0.0 dB). Press Record loud position."),
              ("Tiếp tục kéo tới vị trí âm to tiếp theo và ghi. Bảng tự tính λ và v.", "Keep pulling to the next loud position and record it. The table works out λ and v."),
              ("Lặp lại với f = 400, 600, 800 Hz. Tính giá trị trung bình của v và sai số tuyệt đối.", "Repeat for f = 400, 600 and 800 Hz. Work out the mean v and its absolute uncertainty.")],
        cau_hoi=[("Vì sao dùng hiệu l₂ − l₁ mà không lấy λ = 4l₁?", "Why use l₂ − l₁ instead of λ = 4l₁?"),
                 ("Ở vị trí âm to nhất, tại pit-tông là nút hay bụng sóng? Tại miệng ống thì sao?", "At the loudest position, is there a node or an antinode at the piston? And at the open end?"),
                 ("Khi nhiệt độ phòng tăng, các vị trí cộng hưởng dịch về phía nào? Vì sao?", "When the room gets warmer, which way do the resonance positions move? Why?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Tốc độ âm v = 331,3·√(1 + t/273,15) m/s; ống bán kính 2 cm, hiệu chỉnh miệng ống e = 0,6r = 1,2 cm, nên cộng hưởng khi l + e = (2k + 1)λ/4 và hiệu chỉnh bị triệt tiêu khi lấy l₂ − l₁. Đỉnh cộng hưởng có độ rộng do hao phí năng lượng; thước chia đến 1 mm.",
          "Simulation written for Góc Lý - Tin. Speed of sound v = 331.3·√(1 + t/273.15) m/s; tube radius 2 cm, end correction e = 0.6r = 1.2 cm, so resonance happens when l + e = (2k + 1)λ/4, and the end correction cancels in l₂ − l₁. The resonance peaks have a width because energy is lost; the scale reads to 1 mm."),
    js=["vl11-toc-do-am.js?v=2"],
))

DS.append(dict(
    tep="vl11-thang-song-dien-tu", lop="11",
    ten=("Sóng điện từ – thang sóng điện từ", "Electromagnetic waves – the electromagnetic spectrum"),
    mo_ta="Mô phỏng sóng điện từ với vectơ E và B vuông góc; kéo bước sóng từ tia gamma tới sóng vô tuyến trên thang lôgarit, đọc tần số f = c/λ, tên miền theo Bảng 11.1 SGK; chọn nguồn thực tế như Wi-Fi, lò vi sóng, điều khiển ti vi, X quang (Vật lí 11, Bài 11 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 11: Sóng điện từ (Kết nối tri thức)", "Physics 11 – Lesson 11: Electromagnetic waves"),
    hinh=[dict(id="cv", w=640, h=340, aria="Sóng điện từ với điện trường E và từ trường B dao động vuông góc, bên dưới là thang sóng điện từ theo bước sóng", kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <div class="dk-dong"><label for="vd">''' + hai("Nguồn bức xạ", "Source") + '''</label></div>
        <select id="vd">
          <option>Tự chọn bằng thanh trượt · use the slider</option>
          <option>Côban-60 (tia gamma) · cobalt-60 (gamma)</option>
          <option>Chụp X quang · medical X-ray</option>
          <option>Đèn tử ngoại soi tiền · UV lamp</option>
          <option>Bút laser đỏ · red laser pointer</option>
          <option>Điều khiển ti vi · TV remote</option>
          <option>Lò vi sóng · microwave oven</option>
          <option>Wi-Fi 2,4 GHz</option>
          <option>Đài FM 100 MHz · FM radio</option>
          <option>Đài AM 702 kHz · AM radio</option>
        </select>''',
        truot("l", "Bước sóng (thang lôgarit)", "Wavelength (log scale)", "λ", -13, 5, 0.01, -6.3, "5,01·10⁻⁷ m"),
        soLieu(),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
    ]),
    bang=[hai("Lần", "Trial"), "λ (m)", "f (Hz)", hai("Miền", "Band"), "λ·f (m/s)"],
    phieu=dict(
        muc_tieu=("Nêu được sóng điện từ gồm điện trường và từ trường dao động vuông góc, truyền được trong chân không với tốc độ c = 3·10⁸ m/s; nhận biết các miền của thang sóng điện từ theo bước sóng hoặc tần số; vận dụng c = λf.",
                  "State that an electromagnetic wave is made of electric and magnetic fields oscillating at right angles and travels through a vacuum at c = 3×10⁸ m/s; recognise the bands of the electromagnetic spectrum by wavelength or frequency; use c = λf."),
        buoc=[("Chọn lần lượt các nguồn trong danh sách. Ghi số đo và cho biết mỗi nguồn thuộc miền nào.", "Choose each source in the list in turn. Record a reading and say which band each one belongs to."),
              ("Kéo thanh trượt từ trái sang phải. Tần số thay đổi thế nào khi bước sóng tăng?", "Move the slider from left to right. How does the frequency change as the wavelength increases?"),
              ("So sánh cột λ·f của mọi lần đo. Rút ra kết luận về tốc độ của sóng điện từ trong chân không.", "Compare the λ·f column for all readings. What can you conclude about the speed of electromagnetic waves in a vacuum?")],
        cau_hoi=[("Sóng Wi-Fi 2,4 GHz có bước sóng bao nhiêu? Thuộc miền nào?", "What is the wavelength of 2.4 GHz Wi-Fi? Which band is it in?"),
                 ("Một bức xạ có tần số 5·10¹⁴ Hz. Tính bước sóng và cho biết đó là loại bức xạ gì.", "A radiation has a frequency of 5×10¹⁴ Hz. Work out its wavelength and say what kind of radiation it is."),
                 ("Sóng điện từ và sóng âm khác nhau ở điểm nào khi truyền qua chân không?", "How do electromagnetic waves and sound waves differ when it comes to travelling through a vacuum?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. c = 3·10⁸ m/s. Phạm vi các miền theo Bảng 11.1 SGK Vật lí 11 Kết nối tri thức (vô tuyến 1 m – 100 km; vi ba 1 mm – 1 m; hồng ngoại 0,76 µm – 1 mm; nhìn thấy 0,38 – 0,76 µm; tử ngoại 10 – 400 nm; tia X 30 pm – 3 nm); tia gamma lấy dưới khoảng 10 pm. Ranh giới các miền chỉ gần đúng, có chỗ chồng nhau. Màu của ánh sáng nhìn thấy là gần đúng.",
          "Simulation written for Góc Lý - Tin. c = 3×10⁸ m/s. Band ranges follow Table 11.1 of the Kết nối tri thức Physics 11 textbook (radio 1 m – 100 km; microwaves 1 mm – 1 m; infrared 0.76 µm – 1 mm; visible 0.38 – 0.76 µm; ultraviolet 10 – 400 nm; X-rays 30 pm – 3 nm); gamma rays are taken as below about 10 pm. The band edges are approximate and some overlap. Visible colours are approximate."),
    js=["vl11-thang-song-dien-tu.js?v=2"],
))

DS.append(dict(
    tep="vl11-nang-luong-dao-dong", lop="11",
    ten=("Năng lượng trong dao động điều hoà", "Energy in simple harmonic motion"),
    mo_ta="Mô phỏng con lắc lò xo nằm ngang không ma sát: cột động năng, thế năng, cơ năng; đường thế năng theo li độ; đồ thị Wđ, Wt theo thời gian với chu kì T/2; tạm dừng để đọc x, v, Wđ, Wt và kiểm tra Wđ + Wt = ½kA² (Vật lí 11, Bài 5 và Bài 7 – Kết nối tri thức). Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 5: Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà; Bài 7: Bài tập (Kết nối tri thức)", "Physics 11 – Lesson 5: Kinetic energy, potential energy and energy changes in SHM; Lesson 7: Problems"),
    hinh=[dict(id="cv", w=640, h=300, aria="Con lắc lò xo nằm ngang, đường thế năng theo li độ và ba cột động năng, thế năng, cơ năng"),
          dict(id="dt", w=640, h=240, aria="Đồ thị động năng, thế năng và cơ năng theo thời gian", tieu=("Năng lượng theo thời gian", "Energy against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("k", "Độ cứng lò xo", "Spring constant", "k", 10, 100, 5, 40, "40 N/m"),
        truot("m", "Khối lượng vật", "Mass", "m", 0.1, 1, 0.05, 0.4, "0,40 kg"),
        truot("A", "Biên độ", "Amplitude", "A", 2, 10, 1, 5, "5 cm"),
        '''        <label for="toc">''' + hai("Tốc độ chạy", "Playback speed") + '''</label>
        <select id="toc"><option value="1">1×</option><option value="0.25" selected>0,25×</option><option value="0.1">0,1×</option></select>''',
        hangNut(nut("chay", "Tạm dừng", "Pause"), nut("ghi", "Ghi số đo", "Record reading", "phu"), nut("xoa", "Xoá bảng", "Clear table", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), "t (s)", "x (cm)", "v (m/s)", "Wđ (mJ)", "Wt (mJ)", "Wđ + Wt (mJ)"],
    phieu=dict(
        muc_tieu=("Viết được biểu thức động năng, thế năng, cơ năng của con lắc lò xo; thấy động năng và thế năng chuyển hoá cho nhau, biến đổi với chu kì T/2, còn cơ năng không đổi; vận dụng giải bài tập.",
                  "Write the expressions for the kinetic, potential and total energy of a spring–mass system; see that kinetic and potential energy turn into each other with period T/2 while the total stays constant; use this to solve problems."),
        buoc=[("Đặt k = 40 N/m, m = 0,40 kg, A = 5 cm. Tính trước ω, T và W = ½kA².", "Set k = 40 N/m, m = 0.40 kg, A = 5 cm. Work out ω, T and W = ½kA² first."),
              ("Bấm Tạm dừng ở 4 vị trí khác nhau (gần O, gần biên, giữa). Mỗi lần bấm Ghi số đo.", "Pause at 4 different positions (near O, near the end, in between). Record a reading each time."),
              ("Từ x và v trong bảng, tự tính Wđ, Wt rồi so sánh với bảng. Ở vị trí nào Wđ = Wt?", "From x and v in the table, work out KE and PE yourself and compare with the table. Where is KE = PE?")],
        cau_hoi=[("Chứng minh tại vị trí Wđ = Wt thì |x| = A/√2. Kiểm tra bằng mô phỏng.", "Show that where KE = PE, |x| = A/√2. Check it with the simulation."),
                 ("Tăng gấp đôi biên độ thì cơ năng thay đổi thế nào? Tăng gấp đôi khối lượng thì sao?", "What happens to the total energy if the amplitude is doubled? If the mass is doubled?"),
                 ("Vì sao đồ thị Wđ(t) có chu kì bằng một nửa chu kì dao động?", "Why does the KE–t graph repeat every half period of the oscillation?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Con lắc lò xo nằm ngang, bỏ qua ma sát và khối lượng lò xo; x = A cos ωt, ω = √(k/m), Wđ = ½mv², Wt = ½kx², W = ½kA². Số liệu tính đúng theo công thức tại thời điểm tạm dừng.",
          "Simulation written for Góc Lý - Tin. Horizontal spring–mass system with no friction and a massless spring; x = A cos ωt, ω = √(k/m), KE = ½mv², PE = ½kx², W = ½kA². Readings are calculated exactly from the formulas at the paused moment."),
    js=["vl11-nang-luong-dao-dong.js?v=2"],
))

DS.append(dict(
    tep="vl10-chuyen-dong-nem", lop="10",
    ten=("Chuyển động ném ngang và ném xiên (3D)", "Horizontal and oblique projectile motion (3D)"),
    mo_ta="Mô phỏng 3D chuyển động ném: chọn góc ném, vận tốc đầu, độ cao; quan sát quỹ đạo parabol, vectơ vận tốc và hai thành phần; đo thời gian bay, tầm xa, độ cao cực đại; đồ thị tầm xa theo góc ném (Vật lí 10, Bài 12 – Kết nối tri thức). Có nút xem 2D. Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 12: Chuyển động ném (Kết nối tri thức)", "Physics 10 – Lesson 12: Projectile motion"),
    hinh=[dict(id="cv", w=640, h=380, aria="Hình 3D quả bóng được ném từ đỉnh tháp, quỹ đạo parabol trên mặt đất có thước chia mét"),
          dict(id="dt", w=640, h=260, aria="Đồ thị tầm xa theo góc ném, các lần đo là chấm đỏ", tieu=("Tầm xa theo góc ném", "Range against launch angle"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("a", "Góc ném", "Launch angle", "α", 0, 90, 1, 45, "45°"),
        truot("v", "Vận tốc đầu", "Launch speed", "v₀", 1, 20, 0.5, 10, "10,0 m/s"),
        truot("h", "Độ cao ném", "Launch height", "h", 0, 20, 0.5, 0, "0,0 m"),
        '''        <label class="dk-chon"><input type="checkbox" id="vt" checked> ''' + hai("Hiện vectơ vận tốc", "Show velocity vectors") + '''</label>
        <label class="dk-chon"><input type="checkbox" id="dk"> ''' + hai("Hiện quỹ đạo dự kiến", "Show the predicted path") + '''</label>
        <label for="toc">''' + hai("Tốc độ chạy", "Playback speed") + '''</label>
        <select id="toc"><option value="1">1×</option><option value="0.5">0,5×</option><option value="0.25">0,25×</option></select>''',
        hangNut(nut("nem", "Ném", "Launch"), nut("ghi", "Ghi số đo", "Record reading", "phu"), nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), "α (°)", "v₀ (m/s)", "h (m)", "t (s)", "L (m)", "H (m)"],
    phieu=dict(
        muc_tieu=("Phân tích chuyển động ném thành hai chuyển động thành phần: thẳng đều theo phương ngang và biến đổi đều theo phương thẳng đứng; vận dụng công thức tầm xa, thời gian bay, độ cao cực đại; tìm góc ném cho tầm xa lớn nhất.",
                  "Split projectile motion into two parts: constant velocity horizontally and constant acceleration vertically; use the formulas for range, flight time and maximum height; find the angle that gives the greatest range."),
        buoc=[("Ném ngang: đặt α = 0°, h = 5 m. Ném với v₀ = 4, 8, 12 m/s. So sánh thời gian rơi và tầm xa.", "Horizontal launch: set α = 0° and h = 5 m. Launch at v₀ = 4, 8 and 12 m/s. Compare the fall time and the range."),
              ("Ném xiên từ mặt đất: h = 0, v₀ = 10 m/s. Ném với α = 15°, 30°, 45°, 60°, 75°. Ghi tầm xa L và độ cao H.", "Oblique launch from the ground: h = 0, v₀ = 10 m/s. Launch at α = 15°, 30°, 45°, 60° and 75°. Record the range L and the height H."),
              ("Đánh dấu các lần đo trên đồ thị L theo α. Góc nào cho tầm xa lớn nhất? Hai góc nào cho cùng tầm xa?", "Mark the readings on the L–α graph. Which angle gives the greatest range? Which pairs of angles give the same range?")],
        cau_hoi=[("Một vật được ném ngang từ độ cao 20 m với v₀ = 15 m/s. Tính thời gian rơi và tầm xa (g = 9,8 m/s²). Kiểm tra bằng mô phỏng.", "An object is thrown horizontally from 20 m at v₀ = 15 m/s. Work out the fall time and the range (g = 9.8 m/s²). Check with the simulation."),
                 ("Vì sao khi ném ngang, thời gian rơi không phụ thuộc vận tốc đầu?", "Why does the fall time of a horizontal launch not depend on the launch speed?"),
                 ("Ở độ cao cực đại, vận tốc của vật có bằng 0 không? Giải thích.", "Is the velocity zero at the highest point? Explain.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Bỏ qua sức cản không khí, g = 9,8 m/s². x = v₀cosα·t; y = h + v₀sinα·t − ½gt²; thời gian bay t = (v₀sinα + √(v₀²sin²α + 2gh))/g; khi h = 0: L = v₀²sin2α/g, H = v₀²sin²α/(2g). Số đo thời gian lấy đến 0,001 s, độ dài đến 0,01 m.",
          "Simulation written for Góc Lý - Tin. Air resistance is ignored and g = 9.8 m/s². x = v₀cosα·t; y = h + v₀sinα·t − ½gt²; flight time t = (v₀sinα + √(v₀²sin²α + 2gh))/g; with h = 0: L = v₀²sin2α/g, H = v₀²sin²α/(2g). Times are given to 0.001 s and lengths to 0.01 m."),
    js=["ba-chieu.js?v=1", "vl10-chuyen-dong-nem.js?v=2"],
))

DS.append(dict(
    tep="vl10-ap-suat-chat-long", lop="10",
    ten=("Áp suất chất lỏng – lực đẩy Archimedes (3D)", "Liquid pressure and upthrust (3D)"),
    mo_ta="Mô phỏng 3D bể kính chứa nước, dầu, nước biển hoặc thuỷ ngân: đầu dò đo áp suất p = pₐ + ρgh theo độ sâu; vật lập phương nhôm, sắt, đồng, gỗ treo vào lực kế nhúng dần vào chất lỏng để đo lực đẩy Archimedes F_A = ρgV, tính khối lượng riêng (Vật lí 10, Bài 34 – Kết nối tri thức; ôn HSG THCS). Có nút xem 2D. Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 34: Khối lượng riêng. Áp suất chất lỏng (Kết nối tri thức); ôn HSG THCS: lực đẩy Archimedes", "Physics 10 – Lesson 34: Density and liquid pressure; lower-secondary review: upthrust"),
    hinh=[dict(id="cv", w=640, h=400, aria="Hình 3D bể kính chứa chất lỏng, đầu dò áp suất nối đồng hồ, vật lập phương treo vào lực kế"),
          dict(id="dt", w=640, h=260, aria="Đồ thị áp suất theo độ sâu cho các chất lỏng, các lần đo là chấm xanh", tieu=("Áp suất theo độ sâu", "Pressure against depth"), kq="kq-dt")],
    dieu_khien="\n".join([
        '''        <label for="cl">''' + hai("Chất lỏng", "Liquid") + '''</label>
        <select id="cl"><option>Nước · water (1000 kg/m³)</option><option>Dầu ăn · cooking oil (800 kg/m³)</option><option>Nước biển · seawater (1030 kg/m³)</option><option>Thuỷ ngân · mercury (13 600 kg/m³)</option></select>''',
        truot("h", "Độ sâu đầu dò", "Probe depth", "h", 0, 25, 0.5, 10, "10,0 cm"),
        '''        <label for="vat">''' + hai("Vật", "Block") + '''</label>
        <select id="vat"><option>Nhôm · aluminium (2700 kg/m³)</option><option>Sắt · iron (7800 kg/m³)</option><option>Đồng · copper (8900 kg/m³)</option><option>Gỗ · wood (600 kg/m³)</option></select>''',
        truot("V", "Thể tích vật", "Block volume", "V", 20, 200, 10, 100, "100 cm³"),
        truot("d", "Độ sâu đáy vật", "Depth of the block's base", "d", -6, 20, 0.5, -3, "−3,0 cm"),
        hangNut(nut("ghip", "Ghi áp suất", "Record pressure"), nut("ghif", "Ghi lực đẩy", "Record upthrust", "phu")),
        hangNut(nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), hai("Đại lượng", "Quantity"), hai("Chất lỏng", "Liquid"), "h / V", hai("Đo được", "Measured"), "ρgh / ρgV"],
    phieu=dict(
        muc_tieu=("Đo áp suất chất lỏng ở các độ sâu, kiểm chứng p = pₐ + ρgh; đo lực đẩy Archimedes bằng lực kế, kiểm chứng F_A = ρgV; dùng lực đẩy để tính khối lượng riêng của vật.",
                  "Measure liquid pressure at different depths and check p = pₐ + ρgh; measure the upthrust with a spring balance and check F_A = ρgV; use the upthrust to find the density of the block."),
        buoc=[("Chọn nước. Đặt đầu dò ở h = 0, 5, 10, 15, 20 cm, mỗi lần bấm Ghi áp suất. Nhận xét đồ thị p theo h.", "Choose water. Put the probe at h = 0, 5, 10, 15 and 20 cm and press Record pressure each time. Describe the p–h graph."),
              ("Lặp lại với dầu ăn và nước biển. Độ dốc của đồ thị phụ thuộc vào gì?", "Repeat for cooking oil and seawater. What does the slope of the graph depend on?"),
              ("Treo vật nhôm 100 cm³. Đọc P khi vật ở ngoài chất lỏng, rồi hạ vật từng 1 cm và ghi lực đẩy. Khi vật chìm hẳn, lực đẩy còn thay đổi theo độ sâu không?", "Hang the 100 cm³ aluminium block. Read W with the block out of the liquid, then lower it 1 cm at a time and record the upthrust. Once it is fully under, does the upthrust still change with depth?")],
        cau_hoi=[("Tính chênh lệch áp suất giữa hai điểm cách nhau 15 cm theo phương thẳng đứng trong nước. So sánh với mô phỏng.", "Work out the pressure difference between two points 15 cm apart vertically in water. Compare with the simulation."),
                 ("Từ P và F_A khi vật chìm hẳn trong nước, chứng minh ρ_vật = ρ_nước·P/F_A. Tính khối lượng riêng của nhôm.", "Using W and F_A with the block fully under water, show that ρ_block = ρ_water·W/F_A. Work out the density of aluminium."),
                 ("Vì sao miếng sắt chìm trong nước nhưng nổi trên thuỷ ngân?", "Why does iron sink in water but float on mercury?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. g = 9,8 m/s², pₐ = 1,013·10⁵ Pa; khối lượng riêng: nước 1000, dầu ăn 800, nước biển 1030, thuỷ ngân 13 600, nhôm 2700, sắt 7800, đồng 8900, gỗ 600 kg/m³. Bể rộng nên bỏ qua mực chất lỏng dâng khi nhúng vật. Áp kế đọc đến 10 Pa, lực kế đọc đến 0,01 N.",
          "Simulation written for Góc Lý - Tin. g = 9.8 m/s², pₐ = 1.013×10⁵ Pa; densities: water 1000, cooking oil 800, seawater 1030, mercury 13 600, aluminium 2700, iron 7800, copper 8900, wood 600 kg/m³. The tank is wide, so the rise in liquid level is ignored. The pressure gauge reads to 10 Pa and the spring balance to 0.01 N."),
    js=["ba-chieu.js?v=1", "vl10-ap-suat-chat-long.js?v=2"],
))

DS.append(dict(
    tep="vl11-mach-dien", lop="11",
    ten=("Bàn lắp mạch điện một chiều (3D)", "DC circuit bench (3D)"),
    mo_ta="Mô phỏng 3D bàn thí nghiệm mạch điện: nguồn có suất điện động và điện trở trong, khoá K, ampe kế, vôn kế, điện trở R₁ và dây dẫn R₂ = ρl/S mắc nối tiếp hoặc song song; chấm sáng chỉ chiều dòng điện; đo U, I, kiểm chứng định luật Ohm và điện trở của dây dẫn (Vật lí 11, Bài 22–23 – Kết nối tri thức; ôn HSG THCS). Có nút xem 2D. Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 22: Cường độ dòng điện; Bài 23: Điện trở. Định luật Ohm (Kết nối tri thức); ôn HSG THCS: mạch nối tiếp, song song", "Physics 11 – Lessons 22–23: Current; resistance and Ohm's law; lower-secondary review: series and parallel circuits"),
    hinh=[dict(id="cv", w=640, h=400, aria="Hình 3D bảng gỗ có nguồn điện, khoá K, ampe kế, điện trở R1, cuộn dây R2 và vôn kế nối bằng dây đỏ"),
          dict(id="dt", w=640, h=260, aria="Đồ thị hiệu điện thế theo cường độ dòng điện của R1 và R2, các lần đo là chấm", tieu=("Đặc tuyến U – I", "U–I characteristic"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("E", "Suất điện động", "EMF", "E", 1.5, 12, 0.5, 6, "6,0 V"),
        truot("r", "Điện trở trong", "Internal resistance", "r", 0, 2, 0.1, 0.5, "0,5 Ω"),
        truot("R1", "Điện trở", "Resistor", "R₁", 1, 50, 0.5, 10, "10,0 Ω"),
        '''        <label for="day">''' + hai("Dây dẫn R₂", "Wire R₂") + '''</label>
        <select id="day"><option>Nichrome · nichrome (ρ = 1,1·10⁻⁶ Ω·m)</option><option>Constantan · constantan (ρ = 0,5·10⁻⁶ Ω·m)</option></select>''',
        truot("l", "Chiều dài dây", "Wire length", "l", 0.1, 2, 0.05, 1, "1,00 m"),
        truot("S", "Tiết diện dây", "Cross-section", "S", 0.1, 1, 0.05, 0.2, "0,20 mm²"),
        '''        <label for="kieu">''' + hai("Cách mắc R₁, R₂", "How R₁ and R₂ are joined") + '''</label>
        <select id="kieu"><option>Nối tiếp · series</option><option>Song song · parallel</option></select>
        <label for="vk">''' + hai("Vôn kế mắc vào", "Voltmeter across") + '''</label>
        <select id="vk"><option>R₁</option><option>R₂</option><option>Hai cực nguồn · source terminals</option></select>''',
        hangNut(nut("K", "Mở khoá K", "Open switch K"), nut("ghi", "Ghi số đo", "Record reading", "phu")),
        hangNut(nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), hai("Mạch", "Circuit"), "R₁ (Ω)", "R₂ (Ω)", hai("Vôn kế đo", "Voltmeter on"), "U (V)", hai("I qua phần tử (A)", "I through it (A)"), "U/I (Ω)"],
    phieu=dict(
        muc_tieu=("Đo cường độ dòng điện và hiệu điện thế trong mạch nối tiếp, song song; kiểm chứng định luật Ohm U = IR, công thức điện trở tương đương, điện trở dây dẫn R = ρl/S và định luật Ohm cho toàn mạch I = E/(R_N + r).",
                  "Measure current and voltage in series and parallel circuits; check Ohm's law U = IR, the formulas for combined resistance, the resistance of a wire R = ρl/S and Ohm's law for the whole circuit I = E/(R + r)."),
        buoc=[("Mạch nối tiếp, vôn kế vào R₁. Đổi E = 3, 6, 9, 12 V, mỗi lần ghi số đo. Vẽ đồ thị U theo I và tìm R₁.", "Series circuit, voltmeter across R₁. Set E = 3, 6, 9 and 12 V and record each time. Plot U against I and find R₁."),
              ("Vôn kế vào R₂. Giữ S, đổi l = 0,5; 1; 1,5; 2 m. R₂ thay đổi thế nào theo l? Sau đó giữ l, đổi S.", "Voltmeter across R₂. Keep S fixed and set l = 0.5, 1, 1.5 and 2 m. How does R₂ change with l? Then keep l fixed and change S."),
              ("Chuyển sang song song. So sánh I với I₁ + I₂ và so sánh U₁, U₂.", "Switch to parallel. Compare I with I₁ + I₂, and compare U₁ with U₂.")],
        cau_hoi=[("Với E = 6 V, r = 0,5 Ω, R₁ = 10 Ω, R₂ = 5,5 Ω mắc nối tiếp, tính I và U₁. Kiểm tra bằng mô phỏng.", "With E = 6 V, r = 0.5 Ω, R₁ = 10 Ω and R₂ = 5.5 Ω in series, work out I and U₁. Check with the simulation."),
                 ("Vì sao hiệu điện thế giữa hai cực nguồn nhỏ hơn suất điện động khi khoá K đóng?", "Why is the voltage across the source terminals less than the EMF when switch K is closed?"),
                 ("Muốn dây R₂ có điện trở gấp đôi mà vẫn giữ chiều dài, phải đổi tiết diện thế nào?", "To double the resistance of wire R₂ without changing its length, how must the cross-section change?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Ampe kế và vôn kế coi là lí tưởng, dây nối có điện trở không đáng kể, điện trở không đổi theo nhiệt độ. Điện trở suất ở 20 °C: nichrome 1,1·10⁻⁶ Ω·m, constantan 0,5·10⁻⁶ Ω·m. Đồng hồ đọc đến 0,01 A và 0,01 V.",
          "Simulation written for Góc Lý - Tin. The ammeter and voltmeter are ideal, the connecting wires have negligible resistance and resistance does not change with temperature. Resistivity at 20 °C: nichrome 1.1×10⁻⁶ Ω·m, constantan 0.5×10⁻⁶ Ω·m. The meters read to 0.01 A and 0.01 V."),
    js=["ba-chieu.js?v=1", "vl11-mach-dien.js?v=2"],
))

DS.append(dict(
    tep="vl10-moment-luc", lop="10",
    ten=("Moment lực – quy tắc moment (3D)", "Moment of a force – principle of moments (3D)"),
    mo_ta="Mô phỏng 3D thanh có lỗ treo quay quanh trục: treo quả nặng 50 g hai bên hoặc dùng lực kế, tìm điều kiện cân bằng M₁ = M₂, đo lực và cánh tay đòn; đồ thị F₂ theo d₂ (Vật lí 10, Bài 21 – Kết nối tri thức). Có nút xem 2D. Song ngữ Việt – Anh.",
    bai=("Vật lí 10 – Bài 21: Moment lực. Cân bằng của vật rắn (Kết nối tri thức)", "Physics 10 – Lesson 21: Moment of a force; equilibrium of a rigid body"),
    hinh=[dict(id="cv", w=640, h=380, aria="Hình 3D thanh kim loại có lỗ treo quay quanh trục O trên giá đỡ, quả nặng treo hai bên"),
          dict(id="dt", w=640, h=240, aria="Đồ thị lực F2 cần để cân bằng theo cánh tay đòn d2", tieu=("Lực cần để cân bằng theo cánh tay đòn", "Force needed to balance against distance"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("n1", "Số quả nặng bên trái", "Masses on the left", "n₁", 1, 6, 1, 2, "2"),
        truot("d1", "Khoảng cách bên trái", "Distance on the left", "d₁", 5, 25, 5, 15, "15 cm"),
        '''        <label for="phai">''' + hai("Bên phải dùng", "On the right use") + '''</label>
        <select id="phai"><option>Quả nặng · masses</option><option>Lực kế kéo thẳng đứng · a spring balance pulling down</option></select>''',
        truot("n2", "Số quả nặng bên phải", "Masses on the right", "n₂", 1, 6, 1, 3, "3"),
        truot("d2", "Khoảng cách bên phải", "Distance on the right", "d₂", 5, 25, 5, 10, "10 cm"),
        hangNut(nut("ghi", "Ghi số đo", "Record reading"), nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), "F₁ (N)", "d₁ (m)", "M₁ (N·m)", "F₂ (N)", "d₂ (m)", "M₂ (N·m)", hai("Cân bằng?", "Balanced?")],
    phieu=dict(
        muc_tieu=("Nêu được moment lực M = Fd; vận dụng quy tắc moment cho vật có trục quay cố định: vật cân bằng khi tổng moment làm vật quay theo chiều kim đồng hồ bằng tổng moment làm vật quay ngược chiều kim đồng hồ.",
                  "State that the moment of a force is M = Fd; apply the principle of moments to a body with a fixed pivot: it balances when the total clockwise moment equals the total anticlockwise moment."),
        buoc=[("Treo 2 quả nặng bên trái ở 15 cm. Bên phải dùng quả nặng, thử các vị trí và số quả khác nhau cho tới khi thanh nằm ngang. Ghi số đo.", "Hang 2 masses on the left at 15 cm. On the right, use masses and try different positions and numbers until the bar is level. Record it."),
              ("Chuyển bên phải sang lực kế. Đặt d₂ = 5, 10, 15, 20, 25 cm, đọc F₂ và ghi lại.", "Switch the right side to the spring balance. Set d₂ = 5, 10, 15, 20 and 25 cm, read F₂ and record it."),
              ("Tính F₂·d₂ cho mỗi lần. Nhận xét đồ thị F₂ theo d₂.", "Work out F₂·d₂ each time. Describe the F₂–d₂ graph.")],
        cau_hoi=[("Bên trái treo 3 quả nặng ở 20 cm. Bên phải phải treo mấy quả ở 15 cm để thanh cân bằng?", "On the left, 3 masses hang at 20 cm. How many masses at 15 cm on the right will balance the bar?"),
                 ("Vì sao tay nắm cửa đặt xa bản lề?", "Why is a door handle placed far from the hinges?"),
                 ("Lực có giá đi qua trục quay có làm vật quay không? Vì sao?", "Does a force whose line of action passes through the pivot turn the body? Why?")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Thanh nhẹ, trọng tâm ở trục quay O, bỏ qua ma sát ở trục; mỗi quả nặng 50 g, g = 9,8 m/s²; lực kế kéo theo phương thẳng đứng nên cánh tay đòn bằng khoảng cách từ điểm treo tới O khi thanh nằm ngang. Khi chưa cân bằng, thanh quay tới chốt chặn 12°.",
          "Simulation written for Góc Lý - Tin. The bar is light with its centre of mass at the pivot O, and pivot friction is ignored; each mass is 50 g and g = 9.8 m/s²; the spring balance pulls vertically, so its moment arm is the distance from O when the bar is level. When unbalanced, the bar turns until it reaches a stop at 12°."),
    js=["ba-chieu.js?v=1", "vl10-moment-luc.js?v=2"],
))

DS.append(dict(
    tep="vl11-con-lac-don", lop="11",
    ten=("Con lắc đơn – đo chu kì, tìm g (3D)", "Simple pendulum – timing the period, finding g (3D)"),
    mo_ta="Mô phỏng 3D con lắc đơn giải đúng phương trình θ'' = −(g/l)sinθ: đổi chiều dài dây, biên độ góc, nơi làm thí nghiệm (Trái Đất, Mặt Trăng, Sao Hoả); đồng hồ tự đo thời gian 10 dao động; vẽ T² theo l để tìm g; thấy chu kì tăng nhẹ khi biên độ lớn (Vật lí 11, Bài 1–2 – Kết nối tri thức). Có nút xem 2D. Song ngữ Việt – Anh.",
    bai=("Vật lí 11 – Bài 1: Dao động điều hoà; Bài 2: Mô tả dao động điều hoà – con lắc đơn (Kết nối tri thức)", "Physics 11 – Lessons 1–2: Simple harmonic motion – the simple pendulum"),
    hinh=[dict(id="cv", w=640, h=400, aria="Hình 3D con lắc đơn treo trên giá, thước đo góc và đồng hồ bấm giây điện tử"),
          dict(id="dt", w=640, h=260, aria="Đồ thị bình phương chu kì theo chiều dài dây, các lần đo là chấm đỏ", tieu=("T² theo chiều dài dây", "T² against string length"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("l", "Chiều dài dây", "String length", "l", 0.2, 2, 0.05, 1, "1,00 m"),
        truot("a", "Biên độ góc", "Angular amplitude", "α₀", 2, 30, 1, 8, "8°"),
        '''        <label for="noi">''' + hai("Nơi làm thí nghiệm", "Location") + '''</label>
        <select id="noi"><option>Trái Đất · Earth (g = 9,8 m/s²)</option><option>Mặt Trăng · Moon (g = 1,62 m/s²)</option><option>Sao Hoả · Mars (g = 3,71 m/s²)</option></select>
        <label for="toc">''' + hai("Tốc độ chạy", "Playback speed") + '''</label>
        <select id="toc"><option value="1">1×</option><option value="2">2×</option><option value="5">5×</option></select>''',
        hangNut(nut("tha", "Thả con lắc", "Release"), nut("dem", "Đo 10 dao động", "Time 10 swings", "phu")),
        hangNut(nut("ghi", "Ghi số đo", "Record reading", "phu"), nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), hai("Nơi", "Place"), "l (m)", "α₀ (°)", "t₁₀ (s)", "T (s)", "T² (s²)", "g = 4π²l/T² (m/s²)"],
    phieu=dict(
        muc_tieu=("Đo chu kì con lắc đơn bằng cách đo thời gian 10 dao động; kiểm chứng T = 2π√(l/g) khi biên độ nhỏ; dùng đồ thị T² theo l để xác định gia tốc trọng trường g.",
                  "Measure the period of a simple pendulum by timing 10 swings; check T = 2π√(l/g) for small amplitudes; use the T²–l graph to find the acceleration due to gravity g."),
        buoc=[("Trên Trái Đất, đặt α₀ = 8°. Với l = 0,4; 0,8; 1,2; 1,6; 2,0 m, bấm Thả rồi Đo 10 dao động, ghi lại.", "On Earth, set α₀ = 8°. For l = 0.4, 0.8, 1.2, 1.6 and 2.0 m, press Release then Time 10 swings, and record it."),
              ("Nhận xét đồ thị T² theo l. Tính g từ hệ số góc.", "Describe the T²–l graph. Work out g from the gradient."),
              ("Giữ l = 1 m, đổi α₀ = 5°, 15°, 30°. Chu kì có đổi không? Lặp lại trên Mặt Trăng.", "Keep l = 1 m and set α₀ = 5°, 15° and 30°. Does the period change? Repeat on the Moon.")],
        cau_hoi=[("Vì sao đo thời gian 10 dao động rồi chia 10 mà không đo một dao động?", "Why time 10 swings and divide by 10 instead of timing one swing?"),
                 ("Muốn chu kì tăng gấp đôi thì chiều dài dây phải thay đổi thế nào?", "How must the string length change to double the period?"),
                 ("Một con lắc dài 1 m trên Mặt Trăng có chu kì bao nhiêu? Kiểm tra bằng mô phỏng.", "What is the period of a 1 m pendulum on the Moon? Check with the simulation.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Giải đúng phương trình θ'' = −(g/l)sinθ (RK4, bước ≤ 2 ms), không dùng gần đúng góc nhỏ; chu kì chính xác T = 4√(l/g)·K(sin(α₀/2)). Bỏ qua sức cản không khí, dây không dãn, quả nặng coi là chất điểm. Đồng hồ đọc đến 0,01 s.",
          "Simulation written for Góc Lý - Tin. It solves θ'' = −(g/l)sinθ exactly (RK4, step ≤ 2 ms) with no small-angle approximation; the exact period is T = 4√(l/g)·K(sin(α₀/2)). Air resistance is ignored, the string does not stretch and the bob is a point mass. The timer reads to 0.01 s."),
    js=["ba-chieu.js?v=1", "vl11-con-lac-don.js?v=2"],
))

DS.append(dict(
    tep="vl12-cam-ung-dien-tu", lop="12",
    ten=("Từ trường nam châm – cảm ứng điện từ (3D)", "Magnetic field of a magnet – electromagnetic induction (3D)"),
    mo_ta="Mô phỏng 3D thanh nam châm: đường sức từ, kim nam châm thử chỉ hướng từ trường; đẩy nam châm qua cuộn dây nối điện kế, đo suất điện động cảm ứng e = −NΔΦ/Δt, thấy e đổi chiều theo định luật Lenz và tỉ lệ với N, tốc độ, độ mạnh nam châm (Vật lí 12, Bài 14 và Bài 16 – Kết nối tri thức). Có nút xem 2D. Song ngữ Việt – Anh.",
    bai=("Vật lí 12 – Bài 14: Từ trường; Bài 16: Từ thông. Hiện tượng cảm ứng điện từ (Kết nối tri thức)", "Physics 12 – Lesson 14: Magnetic fields; Lesson 16: Magnetic flux and electromagnetic induction"),
    hinh=[dict(id="cv", w=640, h=400, aria="Hình 3D thanh nam châm hai cực đỏ xanh, các đường sức từ, cuộn dây đồng nối với điện kế"),
          dict(id="dt", w=640, h=260, aria="Đồ thị suất điện động cảm ứng theo thời gian khi nam châm đi qua cuộn dây", tieu=("Suất điện động cảm ứng theo thời gian", "Induced EMF against time"), kq="kq-dt")],
    dieu_khien="\n".join([
        truot("N", "Số vòng dây", "Number of turns", "N", 100, 1000, 100, 500, "500 vòng"),
        truot("m", "Độ mạnh nam châm (mômen từ)", "Magnet strength (magnetic moment)", "m", 0.5, 5, 0.5, 1, "1,0 A·m²"),
        truot("v", "Tốc độ nam châm", "Magnet speed", "v", 0.1, 1, 0.05, 0.5, "0,50 m/s"),
        '''        <label class="dk-chon"><input type="checkbox" id="ds" checked> ''' + hai("Hiện đường sức từ", "Show field lines") + '''</label>
        <label class="dk-chon"><input type="checkbox" id="kim"> ''' + hai("Hiện kim nam châm thử", "Show test compasses") + '''</label>
        <label for="toc">''' + hai("Tốc độ chạy", "Playback speed") + '''</label>
        <select id="toc"><option value="1">1×</option><option value="0.25" selected>0,25×</option><option value="0.1">0,1×</option></select>''',
        hangNut(nut("vao", "Đẩy nam châm qua cuộn dây", "Push the magnet through"), nut("ra", "Kéo ngược lại", "Pull it back", "phu")),
        hangNut(nut("ghi", "Ghi số đo", "Record reading", "phu"), nut("xoa", "Xoá bảng", "Clear table", "phu"), nut("xem2d", "Xem 2D (máy yếu)", "2D view (slow devices)", "phu")),
        soLieu(),
    ]),
    bang=[hai("Lần", "Trial"), "N", "m (A·m²)", "v (m/s)", hai("Chiều", "Direction"), "|e|max (mV)", "I max (mA)"],
    phieu=dict(
        muc_tieu=("Mô tả từ trường của nam châm bằng đường sức từ và kim nam châm thử; nêu được từ thông và hiện tượng cảm ứng điện từ; thấy suất điện động cảm ứng e = −NΔΦ/Δt tỉ lệ với tốc độ biến thiên từ thông và đổi chiều theo định luật Lenz.",
                  "Describe the field of a magnet with field lines and test compasses; state what magnetic flux and electromagnetic induction are; see that the induced EMF e = −NΔΦ/Δt is proportional to the rate of change of flux and changes direction as Lenz's law says."),
        buoc=[("Bật Hiện kim nam châm thử. Đường sức từ đi ra từ cực nào, đi vào cực nào?", "Turn on the test compasses. Which pole do field lines leave, and which do they enter?"),
              ("Đặt N = 500, m = 1, v = 0,5 m/s. Đẩy nam châm qua cuộn dây, quan sát kim điện kế và đồ thị e(t). Ghi số đo.", "Set N = 500, m = 1 and v = 0.5 m/s. Push the magnet through the coil, watch the meter and the e–t graph. Record the reading."),
              ("Lần lượt tăng gấp đôi v, rồi N, rồi m. Mỗi lần ghi |e| lớn nhất và so sánh.", "Double v, then N, then m in turn. Record the peak |e| each time and compare.")],
        cau_hoi=[("Vì sao kim điện kế lệch sang một phía khi nam châm lại gần và lệch sang phía kia khi nam châm ra xa cuộn dây?", "Why does the meter swing one way as the magnet approaches and the other way as it moves away?"),
                 ("Khi nam châm đứng yên trong cuộn dây, có dòng điện cảm ứng không? Giải thích.", "Is there an induced current while the magnet is at rest inside the coil? Explain."),
                 ("Nêu hai cách làm tăng suất điện động cảm ứng mà không đổi nam châm.", "Give two ways to increase the induced EMF without changing the magnet.")]),
    chan=("Mô phỏng do Góc Lý - Tin tự viết. Đường sức vẽ theo mô hình hai cực từ ở hai đầu thanh. Từ thông qua cuộn dây bán kính 2 cm tính theo lưỡng cực từ đặt trên trục: Φ = μ₀ma²/(2(a² + d²)^{3/2}), nên số liệu gần đúng khi nam châm ở rất sát cuộn dây; e = −NΔΦ/Δt, điện kế có điện trở 10 Ω, bỏ qua độ tự cảm của cuộn dây.",
          "Simulation written for Góc Lý - Tin. Field lines use a two-pole model with poles at the ends of the bar. The flux through the 2 cm-radius coil is worked out for a magnetic dipole on the axis: Φ = μ₀ma²/(2(a² + d²)^{3/2}), so values are approximate when the magnet is very close to the coil; e = −NΔΦ/Δt, the meter has a resistance of 10 Ω and the coil's self-inductance is ignored."),
    js=["ba-chieu.js?v=1", "vl12-cam-ung-dien-tu.js?v=1"],
))
