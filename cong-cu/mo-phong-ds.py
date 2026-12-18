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
    js=["loi/co-hoc-10.js?v=1", "vl10-sai-so.js?v=1"],
))
