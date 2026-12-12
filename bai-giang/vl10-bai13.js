/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 13. Tổng hợp và phân tích lực. Cân bằng lực
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 13 TONG HOP va PHAN TICH LUC - CAN BANG LUC.pptx" (Google Drive) – đã đọc phần chữ:
     I. Tổng hợp lực – hợp lực (điền khuyết, PHT2, hai lực cùng phương, quy tắc hình bình hành B1–B3, PHT3 “10² = 6² + 8²”);
     II. Các lực cân bằng và không cân bằng (điền khuyết, PHT4: quyển sách, bút chì, quả bóng); III. Phân tích lực
     (khái niệm, quy tắc, chú ý, lực kéo xiên, vật trên mặt phẳng nghiêng có lò xo); tóm tắt 4 ý; trò chơi “Tảng băng trôi”
     (3 câu: hai lực vuông góc, hai lực hợp góc, con nhện treo trong gió); dặn dò.
     Công thức, số liệu (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10 KNTT; đáp số đã tính lại.
   - Phụ lục I và Phụ lục III: 1 tiết, tuần 12, lớp học; năng lực số 3.1.NC1a, 5.2.NC1b, 2.2.NC1a; mục tiêu tích hợp AI
     (robot, gimbal); khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b13-tong-hop-phan-tich-luc.json (tên tiếng Anh, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b13-quy-tac-hinh-binh-hanh.svg, ../bai/hinh/vl10-b13-mat-phang-nghieng.svg (nhãn tiếng Việt);
   hình mới vl10-bai13/: den-treo.svg, keo-xien.svg, xe-sa-lay.svg (sơ đồ minh hoạ tự vẽ).
   Quy ước: slide `them: true` = phần thêm (có thể bỏ qua); `phut` = phút dự kiến (tổng các slide chính ≈ 45 phút).
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Trò chơi “Tảng băng trôi”: số liệu đề bị mất khi đọc. Câu 1 dựng lại với F = 20 N, F₁ = 12 N (khớp đáp số PowerPoint F₂ = 16 N);
     câu 2 dùng F₁ = 6 N, F₂ = 8 N, góc 60° (khớp hình trang bài học); câu 3 lấy P = 0,1 N, góc 30° (khớp đáp số 0,058 N).
   - PHT3 trong PowerPoint (“Ta thấy 10² = 6² + 8²”; hai dây cáp, hợp lực lệch 15°, góc 90°): đề bị mất – slide 7 dùng câu
     “hai lực 6 N và 8 N có hợp lực 10 N”; phần hai dây cáp diễn đạt tổng quát (hai lực bằng nhau, góc 30° và 90°), không có số liệu SGK.
   - PHT2 (“2N” – tỉ xích) dựng lại: 1 ô ứng với 2 N.
   - Ví dụ đèn treo, kéo xe sa lầy là ví dụ minh hoạ theo yêu cầu Phụ lục I, số liệu tự chọn. */
window.BAI_GIANG = {
  ma: "vl10-bai13",
  tomTat: "../#/bai/bai-13-tong-hop-va-phan-tich-luc-can-bang-luc",
  tieuDe: { vi: "Bài 13. Tổng hợp và phân tích lực. Cân bằng lực", en: "Lesson 13. Adding and resolving forces. Balanced forces" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Động lực học", en: "Chapter 3. Dynamics" },
      tieu: { vi: "Bài 13. Tổng hợp và phân tích lực. Cân bằng lực", en: "Lesson 13. Adding and resolving forces. Balanced forces" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 1 tiết · Tuần 12 (theo kế hoạch giáo dục)", en: "Time: 1 period · Week 12 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Today we start a new chapter: dynamics.", "Chào cả lớp. Hôm nay chúng ta bắt đầu chương mới: động lực học."],
        ["Kinematics describes motion. Dynamics explains why things move: because of forces.", "Động học mô tả chuyển động. Động lực học giải thích vì sao vật chuyển động: do lực."],
        ["Lesson 13: adding and resolving forces, and balanced forces.", "Bài 13: Tổng hợp và phân tích lực. Cân bằng lực."]
      ],
      lenh: [["Open your textbooks to Lesson 13, please.", "Các em mở sách đến Bài 13."], ["Take out a ruler and a pencil.", "Lấy thước kẻ và bút chì ra."]],
      tu: [["dynamics", "/daɪˈnæmɪks/", "động lực học"], ["force", "/fɔːs/", "lực"], ["resultant force", "/rɪˈzʌltənt fɔːs/", "hợp lực"]],
      meo: "Bài 1 tiết (Phụ lục III: tuần 12). Phân bố 45 phút: mục tiêu, khởi động, lực là vectơ (slide 2–5, 7 phút); I. Tổng hợp lực (slide 6–7, 9 phút); II. Cân bằng lực, điều kiện cân bằng (slide 8–9, 8 phút); III. Phân tích lực (slide 10–11, 7 phút); năng lực số, AI (slide 12–13, 6 phút); trò chơi Tảng băng trôi (slide 14, 5 phút); tổng kết (slide 19, 3 phút). Slide 15–18 là phần thêm (vận dụng xe sa lầy, hộp quà, đúng sai, ghép thẻ) – dùng ở tiết bài tập hoặc giao về nhà. Tiến trình bám theo PowerPoint của thầy."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 1,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Phát biểu định nghĩa lực; nêu được lực là đại lượng vectơ (điểm đặt, phương, chiều, độ lớn).", en: "Define force; state that force is a vector (point of application, line of action, direction, magnitude)." },
          { vi: "Phát biểu và vận dụng quy tắc hình bình hành để tổng hợp các lực đồng quy trong một mặt phẳng.", en: "State and use the parallelogram rule to add concurrent forces in a plane." },
          { vi: "Dùng hình vẽ phân tích một lực thành các lực thành phần theo các phương xác định (thường vuông góc).", en: "Use a drawing to resolve a force into components along given directions (usually at right angles)." },
          { vi: "Phát biểu điều kiện cân bằng của chất điểm: **ΣF⃗ = 0⃗**.", en: "State the condition for a particle to be in equilibrium: **ΣF⃗ = 0⃗**." }
        ], so: true },
        { p: { vi: "**Năng lực**: giải thích ứng dụng thực tế (dây treo đèn, đẩy xe sa lầy); vẽ sơ đồ lực, giải bài tập hợp lực và cân bằng đơn giản; phân tích tình huống thực tế về tương tác và cân bằng lực.", en: "**Skills**: explain real uses (lamp wires, freeing a car from mud); draw force diagrams and solve simple problems on resultant forces and equilibrium; analyse real situations with forces." } },
        { p: { vi: "**Phẩm chất**: hứng thú; khách quan, trung thực khi quan sát và vẽ sơ đồ lực; tỉ mỉ khi biểu diễn vectơ và tính toán.", en: "**Attitudes**: be curious; be objective and honest when you observe and draw force diagrams; be careful with vectors and calculations." } }
      ],
      giang: [
        ["Here are today's objectives.", "Đây là mục tiêu hôm nay."],
        ["Forces are vectors. We add them with a parallelogram.", "Lực là vectơ. Ta cộng chúng bằng hình bình hành."]
      ],
      hoiGV: [["What are the four features of a force arrow?", "Bốn yếu tố của mũi tên lực là gì?", "Point of application, line of action, direction, magnitude (điểm đặt, phương, chiều, độ lớn)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["concurrent forces", "/kənˈkʌrənt ˈfɔːsɪz/", "lực đồng quy"], ["parallelogram", "/ˌpærəˈleləɡræm/", "hình bình hành"], ["equilibrium", "/ˌiːkwɪˈlɪbriəm/", "trạng thái cân bằng"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I; PowerPoint của thầy có slide “Bài học hôm nay” với 4 ý: khái niệm lực tổng hợp; quy tắc hình bình hành; lực cân bằng và không cân bằng; phân tích lực thành các lực thành phần vuông góc."
    },

    /* ===== 3. Năng lực số và AI ===== */
    {
      phut: 1,
      hd: { vi: "Năng lực số và AI · Digital skills and AI", en: "Digital skills and AI" },
      tieu: { vi: "Năng lực số và AI trong bài", en: "Digital skills and AI in this lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Mã", en: "Code" }, { vi: "Em làm gì", en: "What you do" }],
          hang: [
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Vẽ sơ đồ lực, biểu diễn vectơ theo quy tắc hình bình hành bằng phần mềm vẽ hình hoặc mô phỏng.", en: "Draw force diagrams and add vectors with the parallelogram rule in drawing or simulation software." }],
            [{ vi: "5.2.NC1b", en: "5.2.NC1b" }, { vi: "Dùng phần mềm mô phỏng kiểm chứng điều kiện cân bằng của chất điểm chịu nhiều lực.", en: "Use simulation software to check the equilibrium condition of a particle acted on by several forces." }],
            [{ vi: "2.2.NC1a", en: "2.2.NC1a" }, { vi: "Chia sẻ sơ đồ phân tích lực và lời giải thích (ví dụ cách đẩy xe sa lầy) cho nhóm qua nền tảng số.", en: "Share your force diagrams and explanations (for example, freeing a car from mud) with your group on a digital platform." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Dùng mô phỏng kiểm chứng ΣF⃗ = 0⃗; hiểu cách mô hình số xử lí đại lượng vectơ (theo các thành phần x, y).", en: "Use simulations to check ΣF⃗ = 0⃗; understand how digital models handle vectors (as x and y components)." }],
            [{ vi: "NLd", en: "NLd" }, { vi: "Đề xuất thiết kế đơn giản cho hệ thống AI nhận biết mất cân bằng từ cảm biến lực, gia tốc.", en: "Suggest a simple design for an AI system that detects loss of balance from force and acceleration sensors." }]
          ]
        } }
      ],
      giang: [
        ["Robots and camera gimbals keep their balance with sensors and smart control.", "Robot và gimbal máy ảnh giữ thăng bằng nhờ cảm biến và điều khiển thông minh."],
        ["Today you will see the physics behind them: balanced forces.", "Hôm nay các em sẽ thấy vật lí đằng sau chúng: cân bằng lực."]
      ],
      hoiGV: [["Have you seen a self-balancing scooter or a phone gimbal?", "Em đã thấy xe tự cân bằng hay gimbal điện thoại chưa?", "Yes/No – they use sensors to stay balanced (dùng cảm biến để giữ thăng bằng)."]],
      tu: [["gimbal", "/ˈdʒɪmbl/", "thiết bị chống rung (gimbal)"], ["simulation", "/ˌsɪmjuˈleɪʃn/", "mô phỏng"], ["component", "/kəmˈpəʊnənt/", "thành phần"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu AI về robot và gimbal, khung 3439 NLc, NLd). Thực hiện ở slide 12 (vẽ sơ đồ, mô phỏng, chia sẻ) và slide 13 (AI giữ thăng bằng)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 2,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Hai bạn cùng kéo một thùng hàng", en: "Two students pull one box" },
      khoi: [
        { p: { vi: "Hai bạn buộc hai sợi dây vào một thùng hàng, mỗi bạn kéo với lực 100 N. Thùng có luôn chịu lực kéo tổng cộng 200 N không?", en: "Two students tie two ropes to a box. Each pulls with a force of 100 N. Is the total pull on the box always 200 N?" } },
        { hoi: {
          cau: { vi: "Em dự đoán thế nào?", en: "What is your guess?" },
          chon: [
            { vi: "Chỉ bằng 200 N khi hai dây kéo cùng hướng; kéo theo hai hướng khác nhau thì nhỏ hơn", en: "It is 200 N only when both ropes pull in the same direction; at an angle it is smaller" },
            { vi: "Luôn bằng 200 N", en: "It is always 200 N" },
            { vi: "Luôn bằng 100 N", en: "It is always 100 N" }
          ],
          dung: 0,
          giai: { vi: "Lực là vectơ nên phải cộng theo hướng: cùng hướng 200 N; hợp góc 60° ≈ 173 N; hợp góc 120° = 100 N (sẽ tính ở slide 7).", en: "Forces are vectors, so direction matters: same direction 200 N; at 60° ≈ 173 N; at 120° = 100 N (we will calculate this on slide 7)." }
        } }
      ],
      giang: [
        ["Two forces of one hundred newtons. Is the total always two hundred newtons?", "Hai lực 100 N. Tổng có luôn là 200 N không?"],
        ["Think about the directions of the ropes.", "Hãy nghĩ về hướng của các sợi dây."]
      ],
      hoiGV: [["What happens if they pull in opposite directions?", "Nếu hai bạn kéo ngược hướng nhau thì sao?", "The forces cancel: the resultant is 0 (hợp lực bằng 0)."]],
      lenh: [["Discuss with your partner for thirty seconds.", "Thảo luận với bạn bên cạnh ba mươi giây."]],
      tu: [["rope", "/rəʊp/", "sợi dây"], ["pull", "/pʊl/", "kéo"], ["newton", "/ˈnjuːtn/", "niutơn (N)"]],
      meo: "PowerPoint của thầy vào bài bằng mục lục (I, II, III) và điền khuyết; tình huống hai bạn kéo thùng thêm vào để gây hứng thú, dẫn tới “lực là vectơ” và quy tắc hình bình hành. Kết quả 173 N = 2·100·cos 30°."
    },

    /* ===== 5. Lực là đại lượng vectơ ===== */
    {
      phut: 3,
      hd: { vi: "I. Tổng hợp lực", en: "I. Adding forces" },
      tieu: { vi: "Lực là một đại lượng vectơ", en: "Force is a vector" },
      khoi: [
        { p: { vi: "**Lực** là đại lượng đặc trưng cho tác dụng của vật này lên vật khác, làm vật biến dạng hoặc thay đổi vận tốc. Đơn vị: newton (N).", en: "**Force** describes the action of one object on another; it can change an object's shape or velocity. Unit: the newton (N)." } },
        { ds: [
          { vi: "**Điểm đặt**: gốc mũi tên – nơi lực tác dụng lên vật.", en: "**Point of application**: the tail of the arrow – where the force acts on the object." },
          { vi: "**Phương, chiều**: phương và chiều của mũi tên (đường thẳng mang vectơ lực gọi là **giá** của lực).", en: "**Line of action and direction**: the line and direction of the arrow." },
          { vi: "**Độ lớn**: độ dài mũi tên theo tỉ xích chọn trước.", en: "**Magnitude**: the length of the arrow, using a chosen scale." }
        ] },
        { p: { vi: "**PHT 2 (tỉ xích 1 ô ứng với 2 N):** biểu diễn lực kéo 6 N nằm ngang, hướng sang phải → mũi tên dài **3 ô**. Các lực có giá cắt nhau tại một điểm gọi là **lực đồng quy**.", en: "**Worksheet 2 (scale: 1 square = 2 N):** draw a 6 N horizontal pull to the right → an arrow **3 squares** long. Forces whose lines of action meet at one point are **concurrent forces**." } }
      ],
      giang: [
        ["A force has a size and a direction, so it is a vector.", "Lực có độ lớn và hướng, nên lực là vectơ."],
        ["We draw a force as an arrow. The tail is the point of application.", "Ta vẽ lực bằng một mũi tên. Gốc mũi tên là điểm đặt."],
        ["Choose a scale: here one square is two newtons.", "Chọn tỉ xích: ở đây một ô ứng với hai niutơn."]
      ],
      hoiGV: [["With the same scale, how long is the arrow for 10 N?", "Cùng tỉ xích, lực 10 N dài mấy ô?", "5 squares (5 ô)."]],
      lenh: [["Draw the arrow in your notebook with a ruler.", "Vẽ mũi tên vào vở bằng thước."]],
      tu: [["point of application", "/pɔɪnt əv ˌæplɪˈkeɪʃn/", "điểm đặt"], ["line of action", "/laɪn əv ˈækʃn/", "giá của lực"], ["magnitude", "/ˈmæɡnɪtjuːd/", "độ lớn"], ["scale", "/skeɪl/", "tỉ xích"]],
      meo: "Theo Phụ lục I: “phát biểu định nghĩa lực, nêu lực là đại lượng vectơ”. PowerPoint có “Hoàn thành PHT2 – 2N” (đề bị mất khi đọc), ở đây dựng lại bài biểu diễn lực với tỉ xích 1 ô = 2 N; thầy/cô thay bằng PHT2 gốc nếu khác."
    },

    /* ===== 6. Tổng hợp lực – cùng phương ===== */
    {
      phut: 4,
      hd: { vi: "I. Tổng hợp lực", en: "I. Adding forces" },
      tieu: { vi: "Tổng hợp lực – hợp lực. Hai lực cùng phương", en: "Adding forces – the resultant. Two forces along one line" },
      khoi: [
        { ghiNho: [{ vi: "**Tổng hợp lực** là phép thay thế **các lực** tác dụng đồng thời vào cùng một vật bằng **một lực** có tác dụng giống hệt như các lực ấy. Lực thay thế gọi là **hợp lực**: F⃗ = F⃗₁ + F⃗₂ + …", en: "**Adding forces** means replacing **several forces** acting on one object at the same time with **one force** that has exactly the same effect. That force is the **resultant**: F⃗ = F⃗₁ + F⃗₂ + …" }] },
        { bang: {
          dau: [{ vi: "Hai lực cùng phương", en: "Two forces along one line" }, { vi: "Phương, chiều của hợp lực", en: "Line and direction of the resultant" }, { vi: "Độ lớn", en: "Magnitude" }],
          hang: [
            [{ vi: "Cùng chiều (F⃗₁ ↑↑ F⃗₂)", en: "Same direction (F⃗₁ ↑↑ F⃗₂)" }, { vi: "Cùng phương, cùng chiều với hai lực", en: "Same line, same direction as both forces" }, { vi: "**F = F₁ + F₂**", en: "**F = F₁ + F₂**" }],
            [{ vi: "Ngược chiều (F⃗₁ ↑↓ F⃗₂)", en: "Opposite directions (F⃗₁ ↑↓ F⃗₂)" }, { vi: "Cùng phương, cùng chiều với lực có độ lớn lớn hơn", en: "Same line, in the direction of the bigger force" }, { vi: "**F = |F₁ − F₂|**", en: "**F = |F₁ − F₂|**" }]
          ]
        } },
        { hoi: {
          cau: { vi: "Hai đội kéo co: đội A kéo 500 N sang trái, đội B kéo 450 N sang phải. Hợp lực là", en: "Tug of war: team A pulls 500 N to the left, team B pulls 450 N to the right. The resultant force is" },
          chon: [{ vi: "950 N sang trái", en: "950 N to the left" }, { vi: "50 N sang trái", en: "50 N to the left" }, { vi: "50 N sang phải", en: "50 N to the right" }],
          dung: 1,
          giai: { vi: "Ngược chiều: F = 500 − 450 = 50 N, cùng chiều lực lớn hơn (sang trái).", en: "Opposite: F = 500 − 450 = 50 N, in the direction of the bigger force (to the left)." }
        } }
      ],
      giang: [
        ["The resultant force does the same job as all the forces together.", "Hợp lực có tác dụng giống hệt tất cả các lực cộng lại."],
        ["Same direction: add. Opposite directions: subtract.", "Cùng chiều: cộng. Ngược chiều: trừ."]
      ],
      hoiGV: [["Fill in the blanks: Adding forces is replacing … with … . This force is called the … .", "Điền khuyết: Tổng hợp lực là phép thay thế … bằng … . Lực thay thế gọi là … .", "the forces acting at the same time on one object / one force with the same effect / resultant (các lực / một lực / hợp lực)."]],
      lenh: [["Complete the sentence in your notebook.", "Hoàn thành câu vào vở."]],
      tu: [["resultant", "/rɪˈzʌltənt/", "hợp lực"], ["tug of war", "/ˌtʌɡ əv ˈwɔː(r)/", "kéo co"], ["opposite", "/ˈɒpəzɪt/", "ngược chiều"]],
      meo: "Theo PowerPoint của thầy: slide điền khuyết “Tổng hợp lực là phép thay thế ……” rồi slide đáp án; “Lực tổng hợp của hai lực cùng phương” (cùng chiều F = F₁ + F₂; ngược chiều F = |F₁ − F₂|, cùng chiều với lực lớn hơn). Ví dụ kéo co thêm vào."
    },

    /* ===== 7. Quy tắc hình bình hành ===== */
    {
      phut: 5,
      hd: { vi: "I. Tổng hợp lực", en: "I. Adding forces" },
      tieu: { vi: "Tổng hợp hai lực đồng quy: quy tắc hình bình hành", en: "Adding two concurrent forces: the parallelogram rule" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b13-quy-tac-hinh-binh-hanh.svg", w: 520, h: 440, alt: "Quy tắc hình bình hành với F1 = 6 N, F2 = 8 N, góc 60 độ",
              chu: { vi: "F₁ = 6 N, F₂ = 8 N, α = 60° → F ≈ 12,2 N.", en: "F₁ = 6 N, F₂ = 8 N, α = 60° → F ≈ 12.2 N." } } ],
          [ { ds: [
              { vi: "**B1:** Vẽ hai vectơ F⃗₁, F⃗₂ đồng quy tại O.", en: "**Step 1:** Draw F⃗₁ and F⃗₂ from the same point O." },
              { vi: "**B2:** Vẽ hình bình hành có hai cạnh liền kề là F⃗₁, F⃗₂.", en: "**Step 2:** Draw a parallelogram with F⃗₁ and F⃗₂ as two adjacent sides." },
              { vi: "**B3:** Vẽ đường chéo từ O: đó là hợp lực F⃗.", en: "**Step 3:** Draw the diagonal from O: it is the resultant F⃗." }
            ] },
            { ghiNho: [
              { vi: "**F² = F₁² + F₂² + 2F₁F₂·cos α** (α: góc giữa F⃗₁ và F⃗₂)", en: "**F² = F₁² + F₂² + 2F₁F₂ cos α** (α: the angle between F⃗₁ and F⃗₂)" },
              { vi: "α = 90°: **F = √(F₁² + F₂²)**; luôn có |F₁ − F₂| ≤ F ≤ F₁ + F₂", en: "α = 90°: **F = √(F₁² + F₂²)**; always |F₁ − F₂| ≤ F ≤ F₁ + F₂" }
            ] } ]
        ] },
        { p: { vi: "**PHT 3:** Hai lực đồng quy 6 N và 8 N có hợp lực 10 N. Góc giữa hai lực? → Ta thấy 10² = 6² + 8² nên cos α = 0 → **α = 90°**. Hai lực bằng nhau (F₁ = F₂ = F) hợp góc α: hợp lực nằm trên phân giác, **F_hl = 2F·cos(α/2)** – ví dụ hai dây cáp hợp góc 30°: hợp lực lệch 15° so với mỗi dây; góc 90°: F_hl = F√2. Khởi động: 2 · 100 · cos 30° ≈ 173 N.", en: "**Worksheet 3:** Two concurrent forces of 6 N and 8 N have a resultant of 10 N. What is the angle between them? → 10² = 6² + 8², so cos α = 0 → **α = 90°**. Two equal forces F at an angle α: the resultant is on the bisector, **F_net = 2F cos(α/2)** – for two cables at 30°, the resultant is 15° from each cable; at 90°, F_net = F√2. Warm-up: 2 × 100 × cos 30° ≈ 173 N." } }
      ],
      giang: [
        ["Put the two forces tail to tail. Complete the parallelogram.", "Đặt hai lực chung gốc. Vẽ hoàn chỉnh hình bình hành."],
        ["The diagonal from the common point is the resultant.", "Đường chéo xuất phát từ điểm chung là hợp lực."],
        ["When the angle gets bigger, the resultant gets smaller.", "Góc càng lớn thì hợp lực càng nhỏ."]
      ],
      hoiGV: [
        ["Six, eight, ten. Which famous triangle is this?", "6, 8, 10. Đây là tam giác đặc biệt nào?", "A right-angled triangle (tam giác vuông – Pi-ta-go)."],
        ["Two 100 N forces at 120 degrees. What is the resultant?", "Hai lực 100 N hợp góc 120°. Hợp lực bằng bao nhiêu?", "2 × 100 × cos 60° = 100 N."]
      ],
      lenh: [["Draw the parallelogram with a ruler. Measure the diagonal.", "Vẽ hình bình hành bằng thước. Đo đường chéo."]],
      tu: [["parallelogram rule", "/ˌpærəˈleləɡræm ruːl/", "quy tắc hình bình hành"], ["diagonal", "/daɪˈæɡənl/", "đường chéo"], ["adjacent", "/əˈdʒeɪsnt/", "kề nhau"], ["bisector", "/baɪˈsektə(r)/", "đường phân giác"]],
      meo: "Theo PowerPoint của thầy: “Tổng hợp hai lực đồng quy tuân theo quy tắc hình bình hành” B1–B3; “Hoàn thành PHT3 – Ta thấy 10² = 6² + 8²”; phần hai dây cáp (hợp lực hướng về phía trước, lệch 15°; trường hợp góc 90°) – số liệu bị mất nên viết dạng tổng quát. Công thức định lí côsin theo SGK, hình dùng lại từ trang bài học (√148 ≈ 12,17 N)."
    },

    /* ===== 8. Lực cân bằng và không cân bằng ===== */
    {
      phut: 4,
      hd: { vi: "II. Các lực cân bằng và không cân bằng", en: "II. Balanced and unbalanced forces" },
      tieu: { vi: "Các lực cân bằng và không cân bằng", en: "Balanced and unbalanced forces" },
      khoi: [
        { ghiNho: [
          { vi: "Vật đứng yên dưới tác dụng của nhiều lực: hợp lực **bằng 0** → các lực là **các lực cân bằng**, vật ở **trạng thái cân bằng**.", en: "An object at rest under several forces: the resultant is **zero** → the forces are **balanced**, and the object is **in equilibrium**." },
          { vi: "Hợp lực **khác 0** → các lực **không cân bằng**; hợp lực này có thể làm **thay đổi vận tốc** của vật.", en: "The resultant is **not zero** → the forces are **unbalanced**; this resultant can **change the velocity** of the object." }
        ] },
        { p: { vi: "**PHT 4:** a) Quyển sách nằm yên trên bàn chịu những lực nào? b) Các lực đó có cân bằng không? c) Dùng tay đẩy bút chì chuyển động nhanh dần; quả bóng vừa rơi khỏi mép bàn: vận tốc thay đổi thế nào?", en: "**Worksheet 4:** a) What forces act on a book lying still on a desk? b) Are they balanced? c) A pencil pushed so that it speeds up; a ball that has just rolled off the desk: how does the velocity change?" } },
        { ds: [
          { vi: "a) Trọng lực P⃗ (hướng xuống) và phản lực N⃗ của bàn (hướng lên). b) Cân bằng, vì sách nằm yên: P⃗ + N⃗ = 0⃗.", en: "a) Weight P⃗ (down) and the normal force N⃗ of the desk (up). b) Balanced, because the book is at rest: P⃗ + N⃗ = 0⃗." },
          { vi: "c) Bút chì: độ lớn vận tốc tăng dần, hướng về phía trước (lực đẩy không cân bằng). Quả bóng: vận tốc tăng dần, thành phần thẳng đứng hướng xuống (trọng lực không cân bằng).", en: "c) Pencil: its speed increases, moving forward (the push is unbalanced). Ball: its speed increases, the vertical velocity points down (gravity is unbalanced)." }
        ] }
      ],
      giang: [
        ["If the resultant force is zero, the forces are balanced.", "Nếu hợp lực bằng không, các lực cân bằng."],
        ["If the resultant is not zero, the velocity changes.", "Nếu hợp lực khác không, vận tốc thay đổi."]
      ],
      hoiGV: [
        ["Two balanced forces: what are their features?", "Hai lực cân bằng có đặc điểm gì?", "On the same object, same line, same size, opposite directions (cùng tác dụng lên một vật, cùng giá, cùng độ lớn, ngược chiều)."],
        ["A car moves at a constant velocity. Are the forces on it balanced?", "Ô tô chạy với vận tốc không đổi. Các lực lên xe có cân bằng không?", "Yes (có) – we study this in Lesson 14."]
      ],
      lenh: [["Work in pairs and complete Worksheet 4.", "Làm theo cặp, hoàn thành Phiếu học tập số 4."]],
      tu: [["balanced forces", "/ˈbælənst ˈfɔːsɪz/", "các lực cân bằng"], ["unbalanced", "/ʌnˈbælənst/", "không cân bằng"], ["normal force", "/ˈnɔːml fɔːs/", "phản lực (vuông góc)"], ["weight", "/weɪt/", "trọng lực, trọng lượng"]],
      meo: "Theo PowerPoint của thầy: câu hỏi dẫn “vật có thể đứng yên hoặc chuyển động, lúc này lực tác dụng vào vật như thế nào?”; slide điền khuyết “1. Các lực cân bằng / 2. Các lực không cân bằng” và đáp án; PHT4 (quyển sách: trọng lực, phản lực, cân bằng; bút chì; quả bóng rơi khỏi mép bàn). Đặc điểm hai lực cân bằng lấy theo trang bài học."
    },

    /* ===== 9. Điều kiện cân bằng – đèn treo ===== */
    {
      phut: 4,
      hd: { vi: "II. Các lực cân bằng và không cân bằng", en: "II. Balanced and unbalanced forces" },
      tieu: { vi: "Điều kiện cân bằng của chất điểm. Vì sao dây treo đèn không bị đứt?", en: "The equilibrium condition. Why don't the lamp wires break?" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai13/den-treo.svg", w: 800, h: 440, alt: "Đèn treo bằng hai dây đối xứng, các lực T1, T2, P",
              chu: { vi: "Ba lực cân bằng: T⃗₁ + T⃗₂ + P⃗ = 0⃗.", en: "Three balanced forces: T⃗₁ + T⃗₂ + P⃗ = 0⃗." } } ],
          [ { ghiNho: [
              { vi: "Chất điểm cân bằng khi **ΣF⃗ = F⃗₁ + F⃗₂ + … = 0⃗**.", en: "A particle is in equilibrium when **ΣF⃗ = F⃗₁ + F⃗₂ + … = 0⃗**." },
              { vi: "Ba lực cân bằng: hợp lực của hai lực bất kì cân bằng với lực thứ ba.", en: "Three balanced forces: the resultant of any two balances the third." }
            ] },
            { p: { vi: "Đèn P = 20 N treo bằng hai dây đối xứng, mỗi dây hợp với phương thẳng đứng góc θ: 2T·cos θ = P → **T = P / (2cos θ)**. θ = 30°: T ≈ 11,5 N; θ = 80°: T ≈ 57,6 N. Dây càng căng ngang thì lực căng càng lớn → dễ đứt; treo dây chùng vừa phải để dây không bị đứt.", en: "A 20 N lamp hangs from two equal wires, each at θ to the vertical: 2T cos θ = P → **T = P / (2 cos θ)**. θ = 30°: T ≈ 11.5 N; θ = 80°: T ≈ 57.6 N. The flatter the wires, the larger the tension → they break more easily; let the wires sag a little so they do not break." } } ]
        ] }
      ],
      giang: [
        ["The lamp is at rest, so the three forces add up to zero.", "Đèn đứng yên, nên ba lực cộng lại bằng không."],
        ["The upward parts of the two tensions hold up the weight.", "Thành phần hướng lên của hai lực căng giữ trọng lượng đèn."],
        ["Flat wires need a very large tension. That is dangerous.", "Dây căng gần nằm ngang cần lực căng rất lớn. Điều đó nguy hiểm."]
      ],
      hoiGV: [["Can a wire holding a lamp ever be perfectly horizontal?", "Dây treo đèn có thể nằm ngang hoàn toàn không?", "No – cos 90° = 0, the tension would have to be infinite (không, lực căng phải vô cùng lớn)."]],
      tu: [["tension", "/ˈtenʃn/", "lực căng"], ["particle", "/ˈpɑːtɪkl/", "chất điểm"], ["sag", "/sæɡ/", "chùng xuống"]],
      meo: "Theo Phụ lục I: “điều kiện cân bằng của chất điểm ∑F = 0” và ví dụ “tại sao dây treo đèn không bị đứt”. Ví dụ số tự chọn, đã tính: 20/(2·cos 30°) ≈ 11,55 N; 20/(2·cos 80°) ≈ 57,6 N. Hình tự vẽ."
    },

    /* ===== 10. Phân tích lực ===== */
    {
      phut: 4,
      hd: { vi: "III. Phân tích lực", en: "III. Resolving forces" },
      tieu: { vi: "Phân tích lực theo hai phương vuông góc", en: "Resolving a force into two perpendicular components" },
      khoi: [
        { cot: [
          [ { ghiNho: [{ vi: "**Phân tích lực** là phép thay thế một lực bằng hai lực thành phần có tác dụng giống hệt lực đó (làm ngược lại tổng hợp lực).", en: "**Resolving a force** means replacing one force with two component forces that have exactly the same effect (the reverse of adding forces)." }] },
            { ds: [
              { vi: "**Quy tắc:** thường phân tích thành hai lực **vuông góc**, để thành phần này không có tác dụng theo phương của thành phần kia.", en: "**Rule:** we usually resolve into two **perpendicular** forces, so one component has no effect along the other." },
              { vi: "**Chú ý:** chỉ phân tích theo hai phương vuông góc khi biết lực có tác dụng theo hai phương đó.", en: "**Note:** only resolve along two perpendicular directions when you know the force acts along those directions." },
              { vi: "F⃗ hợp với Ox góc α: **Fₓ = F·cos α; F_y = F·sin α**.", en: "F⃗ at α to Ox: **Fₓ = F cos α; F_y = F sin α**." }
            ] } ],
          [ { hinh: "vl10-bai13/keo-xien.svg", w: 800, h: 420, alt: "Lực kéo xiên phân tích thành Fx nằm ngang và Fy thẳng đứng",
              chu: { vi: "Kéo thùng bằng dây xiên: Fₓ kéo thùng đi, F_y làm thùng ép ít hơn xuống sàn → muốn tính lực ma sát phải biết phản lực, nên phải phân tích lực kéo.", en: "Pulling a box with a slanted rope: Fₓ moves it forward, F_y makes it press less on the floor → to find friction we need the normal force, so we must resolve the pull." } } ]
        ] },
        { hoi: {
          cau: { vi: "Lực kéo 50 N hợp với phương ngang góc 30°. Thành phần nằm ngang là", en: "A 50 N pull is at 30° to the horizontal. Its horizontal component is" },
          chon: [{ vi: "25 N", en: "25 N" }, { vi: "43,3 N", en: "43.3 N" }, { vi: "50 N", en: "50 N" }],
          dung: 1,
          giai: { vi: "Fₓ = 50·cos 30° ≈ 43,3 N; F_y = 50·sin 30° = 25 N.", en: "Fₓ = 50 cos 30° ≈ 43.3 N; F_y = 50 sin 30° = 25 N." }
        } }
      ],
      giang: [
        ["Resolving is the opposite of adding.", "Phân tích lực là làm ngược lại với tổng hợp lực."],
        ["We split one force into a horizontal part and a vertical part.", "Ta tách một lực thành phần nằm ngang và phần thẳng đứng."],
        ["Only the horizontal part pulls the box forward.", "Chỉ phần nằm ngang kéo thùng đi về phía trước."]
      ],
      hoiGV: [["Why do we usually choose two perpendicular directions?", "Vì sao thường chọn hai phương vuông góc?", "One component has no effect along the other (thành phần này không ảnh hưởng theo phương kia)."]],
      tu: [["resolve", "/rɪˈzɒlv/", "phân tích (lực)"], ["perpendicular", "/ˌpɜːpənˈdɪkjələ(r)/", "vuông góc"], ["friction", "/ˈfrɪkʃn/", "ma sát"]],
      meo: "Theo PowerPoint của thầy, mục III: dẫn dắt “cần phân tích một lực thành hai thành phần vuông góc”; khái niệm; 1. Quy tắc; 2. Chú ý; ví dụ “để xác định Fms phải xác định phản lực → phân tích lực kéo thành những thành phần vuông góc”. Hình tự vẽ (PowerPoint mất hình)."
    },

    /* ===== 11. Mặt phẳng nghiêng ===== */
    {
      phut: 3,
      hd: { vi: "III. Phân tích lực", en: "III. Resolving forces" },
      tieu: { vi: "Phân tích trọng lực của vật trên mặt phẳng nghiêng", en: "Resolving weight on a slope" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b13-mat-phang-nghieng.svg", w: 520, h: 450, alt: "Trọng lực của vật trên mặt phẳng nghiêng phân tích thành P sin alpha và P cos alpha",
              chu: { vi: "α = 30°: P sin α kéo vật xuống dốc, P cos α ép vật vào mặt nghiêng.", en: "α = 30°: P sin α pulls the object down the slope, P cos α presses it on the slope." } } ],
          [ { p: { vi: "Vật trên mặt phẳng nghiêng góc α, được giữ bởi một lò xo song song với mặt nghiêng. Các lực: **trọng lực P⃗, phản lực N⃗, lực đàn hồi của lò xo**.", en: "An object on a slope at angle α is held by a spring parallel to the slope. The forces: **weight P⃗, normal force N⃗, spring force**." } },
            { ds: [
              { vi: "**Pₓ = P·sin α**: song song mặt nghiêng, kéo vật xuống dốc (lò xo giữ lại).", en: "**Pₓ = P sin α**: along the slope, pulls the object down (the spring holds it back)." },
              { vi: "**P_y = P·cos α**: vuông góc mặt nghiêng, ép vật vào mặt nghiêng; cân bằng với N⃗ → N = P·cos α.", en: "**P_y = P cos α**: perpendicular to the slope, presses the object on it; balanced by N⃗ → N = P cos α." }
            ] },
            { hoi: {
              cau: { vi: "Vật nặng P = 10 N trên mặt nghiêng 30°. Lực lò xo giữ vật đứng yên (không ma sát) là", en: "A 10 N object on a 30° slope. The spring force that holds it still (no friction) is" },
              chon: [{ vi: "5 N", en: "5 N" }, { vi: "8,7 N", en: "8.7 N" }, { vi: "10 N", en: "10 N" }],
              dung: 0,
              giai: { vi: "F_lx = P·sin 30° = 10 · 0,5 = 5 N; N = 10·cos 30° ≈ 8,7 N.", en: "F_spring = P sin 30° = 10 × 0.5 = 5 N; N = 10 cos 30° ≈ 8.7 N." }
            } } ]
        ] }
      ],
      giang: [
        ["On a slope, we resolve the weight along the slope and perpendicular to it.", "Trên mặt nghiêng, ta phân tích trọng lực theo phương song song và vuông góc với mặt nghiêng."],
        ["P sine alpha pulls it down the slope. P cosine alpha presses it on the slope.", "P sin α kéo vật xuống dốc. P cos α ép vật vào mặt nghiêng."]
      ],
      hoiGV: [["When the slope gets steeper, which component gets bigger?", "Mặt nghiêng càng dốc thì thành phần nào lớn hơn?", "P sin α (down the slope) gets bigger; P cos α gets smaller."]],
      tu: [["slope", "/sləʊp/", "mặt phẳng nghiêng, con dốc"], ["spring", "/sprɪŋ/", "lò xo"], ["steep", "/stiːp/", "dốc"]],
      meo: "Theo PowerPoint của thầy: bài vật trên mặt phẳng nghiêng (a. các lực: trọng lực, phản lực, lực kéo đàn hồi của lò xo; b. thành phần kéo vật xuống, thành phần “giữ vật trên mặt phẳng nghiêng” – ở đây diễn đạt chính xác hơn là “ép vật vào mặt nghiêng”). Hình dùng lại từ trang bài học. Kí hiệu Pₓ, P_y theo hệ trục gắn với mặt nghiêng."
    },

    /* ===== 12. Năng lực số ===== */
    {
      phut: 3,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Vẽ sơ đồ lực và kiểm chứng ΣF⃗ = 0⃗ bằng mô phỏng", en: "Draw force diagrams and check ΣF⃗ = 0⃗ with a simulation" },
      khoi: [
        { ds: [
          { vi: "**3.1.NC1a:** mở phần mềm vẽ hình (ví dụ GeoGebra) hoặc mô phỏng cộng vectơ; vẽ F⃗₁ = 6 N, F⃗₂ = 8 N hợp góc 60° theo tỉ xích; dùng công cụ cộng vectơ để vẽ hợp lực, đọc độ lớn (≈ 12,2 N).", en: "**3.1.NC1a:** open drawing software (for example GeoGebra) or a vector addition simulation; draw F⃗₁ = 6 N and F⃗₂ = 8 N at 60° to scale; use the vector tool to draw the resultant and read its size (≈ 12.2 N)." },
          { vi: "**5.2.NC1b, NLc:** thêm lực F⃗₃ = −(F⃗₁ + F⃗₂) và kiểm tra tổng ba lực bằng 0⃗. Quan sát: phần mềm lưu mỗi vectơ bằng hai thành phần (x, y) và cộng từng thành phần.", en: "**5.2.NC1b, NLc:** add F⃗₃ = −(F⃗₁ + F⃗₂) and check that the sum of the three forces is 0⃗. Notice: the software stores each vector as two components (x, y) and adds them component by component." },
          { vi: "**2.2.NC1a:** chụp màn hình sơ đồ, viết 2–3 câu giải thích (ví dụ cách kéo xe sa lầy, slide 15) và chia sẻ vào nhóm lớp (Zalo, Google Classroom, Padlet…).", en: "**2.2.NC1a:** take a screenshot of your diagram, write 2–3 sentences of explanation (for example, freeing a car from mud, slide 15) and share it with your class group (Zalo, Google Classroom, Padlet…)." }
        ], so: true },
        { bang: {
          dau: [{ vi: "Lực", en: "Force" }, { vi: "Fₓ (N)", en: "Fₓ (N)" }, { vi: "F_y (N)", en: "F_y (N)" }],
          hang: [
            [{ vi: "F₁ = 6 N, 0°", en: "F₁ = 6 N, 0°" }, { vi: "6,00", en: "6.00" }, { vi: "0,00", en: "0.00" }],
            [{ vi: "F₂ = 8 N, 60°", en: "F₂ = 8 N, 60°" }, { vi: "4,00", en: "4.00" }, { vi: "6,93", en: "6.93" }],
            [{ vi: "Hợp lực F", en: "Resultant F" }, { vi: "10,00", en: "10.00" }, { vi: "6,93", en: "6.93" }]
          ]
        } },
        { p: { vi: "F = √(10,00² + 6,93²) ≈ 12,2 N – khớp với quy tắc hình bình hành.", en: "F = √(10.00² + 6.93²) ≈ 12.2 N – the same as the parallelogram rule." } }
      ],
      giang: [
        ["A computer adds vectors with their x and y components.", "Máy tính cộng vectơ bằng các thành phần x và y."],
        ["Add all x parts, add all y parts, then use Pythagoras.", "Cộng các thành phần x, cộng các thành phần y, rồi dùng Pi-ta-go."]
      ],
      hoiGV: [["If three forces are balanced, what are the sums of the x parts and the y parts?", "Nếu ba lực cân bằng thì tổng các thành phần x và tổng các thành phần y bằng bao nhiêu?", "Both are zero (đều bằng 0)."]],
      lenh: [["Share your screenshot in the class group before the next lesson.", "Chia sẻ ảnh chụp màn hình vào nhóm lớp trước buổi sau."]],
      tu: [["screenshot", "/ˈskriːnʃɒt/", "ảnh chụp màn hình"], ["share", "/ʃeə(r)/", "chia sẻ"], ["x-component", "/ˈeks kəmˌpəʊnənt/", "thành phần x"]],
      meo: "Năng lực số 3.1.NC1a, 5.2.NC1b, 2.2.NC1a và khung 3439 NLc (Phụ lục I/III). Đã tính: 8·cos 60° = 4,00; 8·sin 60° ≈ 6,93; √(100 + 48) = √148 ≈ 12,17 N. Không có máy tính: giáo viên trình chiếu mô phỏng, học sinh làm bảng thành phần bằng tay; phần chia sẻ giao về nhà."
    },

    /* ===== 13. AI và cân bằng ===== */
    {
      phut: 3,
      hd: { vi: "Tích hợp AI · AI link", en: "AI link" },
      tieu: { vi: "AI giữ thăng bằng cho robot và gimbal", en: "How AI keeps robots and gimbals balanced" },
      khoi: [
        { ds: [
          { vi: "**Gimbal** (thiết bị chống rung máy ảnh): cảm biến gia tốc, con quay đo độ nghiêng → bộ điều khiển tính toán → động cơ tạo lực, mô-men ngược lại để giữ máy ảnh cân bằng.", en: "**Gimbal** (camera stabiliser): acceleration and gyro sensors measure the tilt → a controller calculates → motors push back to keep the camera balanced." },
          { vi: "**Robot hai chân, xe tự cân bằng:** liên tục đo lực, gia tốc; khi lệch khỏi cân bằng, hệ thống điều chỉnh để hợp lực (và tác dụng quay) trở về 0.", en: "**Two-legged robots, self-balancing scooters:** measure forces and accelerations all the time; when they start to lose balance, the system corrects itself so that the net force (and turning effect) goes back to zero." },
          { vi: "**NLd – em thiết kế:** hệ thống AI cảnh báo mất cân bằng (ví dụ cho người già): đầu vào: cảm biến gia tốc (a_x, a_y, a_z), cảm biến lực ở đế giày; xử lí: so sánh với mẫu “đi lại bình thường” đã học từ dữ liệu; đầu ra: rung, báo động khi phát hiện sắp ngã.", en: "**NLd – your design:** an AI system that warns about loss of balance (for example, for elderly people): input: acceleration sensors (a_x, a_y, a_z) and force sensors in the shoes; processing: compare with “normal walking” patterns learnt from data; output: vibrate or sound an alarm when a fall is likely." }
        ] },
        { hoi: {
          cau: { vi: "Trong gimbal, cảm biến đóng vai trò gì?", en: "What is the role of the sensors in a gimbal?" },
          chon: [{ vi: "Cung cấp dữ liệu đầu vào về độ nghiêng, gia tốc", en: "They give input data about tilt and acceleration" }, { vi: "Tạo ra lực giữ máy ảnh", en: "They produce the force that holds the camera" }, { vi: "Hiển thị hình ảnh", en: "They display the picture" }],
          dung: 0,
          giai: { vi: "Cảm biến là đầu vào; động cơ mới tạo lực (đầu ra).", en: "Sensors are the input; the motors produce the force (output)." }
        } }
      ],
      giang: [
        ["Sensors measure. The controller decides. The motors act.", "Cảm biến đo. Bộ điều khiển quyết định. Động cơ thực hiện."],
        ["The goal is simple physics: keep the net force at zero.", "Mục tiêu là vật lí đơn giản: giữ hợp lực bằng không."]
      ],
      hoiGV: [["What data would your fall-warning system need?", "Hệ thống cảnh báo ngã của em cần dữ liệu gì?", "Acceleration, tilt, force on the feet (gia tốc, độ nghiêng, lực ở bàn chân)."]],
      lenh: [["In groups, draw a block diagram: input → processing → output.", "Theo nhóm, vẽ sơ đồ khối: đầu vào → xử lí → đầu ra."]],
      tu: [["stabiliser", "/ˈsteɪbəlaɪzə(r)/", "bộ ổn định"], ["controller", "/kənˈtrəʊlə(r)/", "bộ điều khiển"], ["tilt", "/tɪlt/", "độ nghiêng"]],
      meo: "Mục tiêu tích hợp AI (Phụ lục I/III): cách hệ thống AI điều khiển cân bằng lực trong robot, gimbal; khung 3439 NLd: đề xuất hệ thống AI nhận biết mất cân bằng từ cảm biến lực, gia tốc. Ở lớp 10 chỉ nêu ý tưởng hệ thống, không đi sâu điều khiển. Có thể giao sơ đồ khối về nhà."
    },

    /* ===== 14. Trò chơi Tảng băng trôi ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi “Tảng băng trôi”", en: "Game: “The floating iceberg”" },
      khoi: [
        { hoi: {
          cau: { vi: "Câu 1. Một chất điểm chịu tác dụng của một lực có độ lớn 20 N. Hai lực thành phần của lực đó vuông góc với nhau, có độ lớn 12 N và F₂. F₂ bằng", en: "Question 1. A particle is acted on by a 20 N force. Its two perpendicular components are 12 N and F₂. F₂ is" },
          chon: [{ vi: "8 N", en: "8 N" }, { vi: "16 N", en: "16 N" }, { vi: "18 N", en: "18 N" }, { vi: "32 N", en: "32 N" }],
          dung: 1,
          giai: { vi: "F² = F₁² + F₂² → F₂ = √(400 − 144) = √256 = 16 N.", en: "F² = F₁² + F₂² → F₂ = √(400 − 144) = √256 = 16 N." }
        } },
        { hoi: {
          cau: { vi: "Câu 2. Hai lực F₁ = 6 N, F₂ = 8 N hợp với nhau góc 60°. Hợp lực có độ lớn", en: "Question 2. Two forces F₁ = 6 N and F₂ = 8 N are at 60° to each other. The resultant is" },
          chon: [{ vi: "14 N", en: "14 N" }, { vi: "12,2 N", en: "12.2 N" }, { vi: "10 N", en: "10 N" }, { vi: "2 N", en: "2 N" }],
          dung: 1,
          giai: { vi: "F² = 36 + 64 + 2·6·8·cos 60° = 148 → F ≈ 12,2 N.", en: "F² = 36 + 64 + 2 × 6 × 8 × cos 60° = 148 → F ≈ 12.2 N." }
        } },
        { hoi: {
          cau: { vi: "Câu 3. Con nhện (trọng lượng 0,1 N) treo dưới sợi tơ; gió thổi theo phương ngang làm sợi tơ lệch 30° so với phương thẳng đứng. Lực gió tác dụng lên nhện khi cân bằng là", en: "Question 3. A spider (weight 0.1 N) hangs on a thread; a horizontal wind pushes the thread to 30° from the vertical. The wind force on the spider in equilibrium is" },
          chon: [{ vi: "0,05 N", en: "0.05 N" }, { vi: "0,058 N", en: "0.058 N" }, { vi: "0,087 N", en: "0.087 N" }, { vi: "0,2 N", en: "0.2 N" }],
          dung: 1,
          giai: { vi: "P⃗ + F⃗_gió + T⃗ = 0⃗ → F_gió = P·tan 30° = 0,1 · 0,577 ≈ 0,058 N.", en: "P⃗ + F⃗_wind + T⃗ = 0⃗ → F_wind = P tan 30° = 0.1 × 0.577 ≈ 0.058 N." }
        } }
      ],
      giang: [
        ["Let's play “The floating iceberg”. Answer correctly to melt the ice!", "Chơi “Tảng băng trôi”. Trả lời đúng để làm tan băng!"],
        ["For question three, write the balance equation first.", "Với câu ba, viết phương trình cân bằng lực trước."]
      ],
      hoiGV: [["In question 3, which three forces act on the spider?", "Ở câu 3, ba lực nào tác dụng lên con nhện?", "Weight, wind force, tension of the thread (trọng lực, lực gió, lực căng sợi tơ)."]],
      lenh: [["Show your answer card: A, B, C or D.", "Giơ thẻ đáp án: A, B, C hoặc D."]],
      tu: [["iceberg", "/ˈaɪsbɜːɡ/", "tảng băng trôi"], ["spider", "/ˈspaɪdə(r)/", "con nhện"], ["thread", "/θred/", "sợi tơ, sợi chỉ"]],
      meo: "Theo PowerPoint của thầy, trò chơi “Tảng băng trôi” 3 câu (đáp án PowerPoint: câu 1 – B, F₂ = 16 N; câu 2 – B; câu 3 – F = P·tan 30° ≈ 0,058 N, có “hướng dẫn thêm câu 3”: viết phương trình cân bằng, tổng hợp lực theo quy tắc hình bình hành). Số liệu đề bị mất khi đọc, đã dựng lại cho khớp đáp số (xem chú thích đầu tệp)."
    },

    /* ===== 15. Vận dụng: xe sa lầy ===== */
    {
      them: true, phut: 3,
      hd: { vi: "Vận dụng · Apply", en: "Apply" },
      tieu: { vi: "Kéo xe bị sa lầy bằng một sợi dây", en: "Pulling a car out of the mud with a rope" },
      khoi: [
        { hinh: "vl10-bai13/xe-sa-lay.svg", w: 800, h: 400, alt: "Nhìn từ trên: dây căng giữa xe và gốc cây, kéo ngang ở giữa dây",
          chu: { vi: "Buộc dây thật căng từ xe đến gốc cây rồi kéo ngang ở giữa dây.", en: "Tie a rope tightly from the car to a tree, then pull the middle of the rope sideways." } },
        { p: { vi: "Điểm giữa dây cân bằng: 2T·sin θ = F → **T = F / (2sin θ)**. Ví dụ: kéo ngang F = 400 N, dây lệch θ = 5°: T = 400 / (2 · 0,0872) ≈ **2 300 N** – gần gấp 6 lần lực kéo! Lực căng lớn này kéo xe ra khỏi chỗ lầy.", en: "The middle of the rope is in equilibrium: 2T sin θ = F → **T = F / (2 sin θ)**. Example: a 400 N sideways pull, θ = 5°: T = 400 / (2 × 0.0872) ≈ **2 300 N** – almost 6 times the pull! This large tension pulls the car out of the mud." } }
      ],
      giang: [
        ["A small sideways pull can make a very large tension in the rope.", "Một lực kéo ngang nhỏ có thể tạo lực căng rất lớn trong dây."],
        ["This is the same idea as the lamp wires, used in a smart way.", "Đây là cùng ý tưởng với dây treo đèn, được dùng một cách thông minh."]
      ],
      hoiGV: [["Why does the trick work better when the rope is tight?", "Vì sao cách này hiệu quả hơn khi dây căng?", "θ is small, so sin θ is small and T is large (θ nhỏ → T lớn)."]],
      tu: [["mud", "/mʌd/", "bùn"], ["stuck", "/stʌk/", "bị mắc kẹt"], ["sideways", "/ˈsaɪdweɪz/", "sang ngang"]],
      meo: "Phần thêm theo Phụ lục I (“giải thích ứng dụng thực tế dựa trên quy tắc tổng hợp và phân tích lực, ví dụ cách đẩy xe sa lầy”); ví dụ số tự chọn, đã tính: 400/(2·sin 5°) ≈ 2 295 N. Có thể giao về nhà kèm nhiệm vụ chia sẻ sơ đồ (2.2.NC1a, slide 12)."
    },

    /* ===== 16. Hộp quà ===== */
    {
      them: true, phut: 6,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Hai lực 3 N và 4 N vuông góc. Hợp lực bằng", en: "Forces of 3 N and 4 N at right angles. The resultant is" },
              chon: ["7 N", "1 N", "5 N", "12 N"], dung: 2,
              dap: { vi: "√(9 + 16) = 5 N.", en: "√(9 + 16) = 5 N." } },
            { cau: { vi: "Hai lực 5 N và 12 N. Hợp lực KHÔNG thể bằng", en: "Forces of 5 N and 12 N. The resultant CANNOT be" },
              chon: ["7 N", "13 N", "17 N", "18 N"], dung: 3,
              dap: { vi: "7 N ≤ F ≤ 17 N nên không thể bằng 18 N.", en: "7 N ≤ F ≤ 17 N, so it cannot be 18 N." } },
            { cau: { vi: "Nêu bốn yếu tố của một vectơ lực.", en: "Name the four features of a force vector." },
              dap: { vi: "Điểm đặt, phương, chiều, độ lớn.", en: "Point of application, line of action, direction, magnitude." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Hai lực 10 N bằng nhau hợp góc 120°. Hợp lực bằng", en: "Two equal 10 N forces at 120°. The resultant is" },
              chon: ["20 N", "10 N", "17,3 N / 17.3 N", "0 N"], dung: 1,
              dap: { vi: "F = 2 · 10 · cos 60° = 10 N.", en: "F = 2 × 10 × cos 60° = 10 N." } },
            { cau: { vi: "Lực 20 N hợp với phương ngang góc 60°. Tính Fₓ và F_y.", en: "A 20 N force is at 60° to the horizontal. Find Fₓ and F_y." },
              dap: { vi: "Fₓ = 20·cos 60° = 10 N; F_y = 20·sin 60° ≈ 17,3 N.", en: "Fₓ = 20 cos 60° = 10 N; F_y = 20 sin 60° ≈ 17.3 N." } },
            { cau: { vi: "Điều kiện cân bằng của chất điểm là gì?", en: "What is the equilibrium condition of a particle?" },
              dap: { vi: "Hợp lực các lực tác dụng lên vật bằng 0: ΣF⃗ = 0⃗.", en: "The resultant of all the forces is zero: ΣF⃗ = 0⃗." } },
            { cau: { vi: "Kể ba bộ phận của hệ thống giữ thăng bằng trong gimbal.", en: "Name three parts of the balancing system in a gimbal." },
              dap: { vi: "Cảm biến (đầu vào) – bộ điều khiển (xử lí) – động cơ (đầu ra).", en: "Sensors (input) – controller (processing) – motors (output)." } }
          ]
        } }
      ],
      giang: [
        ["Mystery boxes! Each team chooses a box.", "Hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have thirty seconds.", "Các em có ba mươi giây."]],
      tu: [["mystery box", "/ˈmɪstri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Phần thêm (tiết bài tập). Đáp số đã tính lại: 2·10·cos 60° = 10 N; 20·sin 60° ≈ 17,32 N."
    },

    /* ===== 17. Đúng sai ===== */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Lực là đại lượng vectơ.", en: "Force is a vector.", dung: true, giai: { vi: "Đúng: có điểm đặt, phương, chiều, độ lớn.", en: "True: it has a point of application, a line, a direction and a size." } },
            { vi: "Hợp lực của hai lực luôn lớn hơn mỗi lực thành phần.", en: "The resultant of two forces is always bigger than each force.", dung: false, giai: { vi: "Sai. Ví dụ hai lực ngược chiều 5 N và 3 N có hợp lực 2 N.", en: "False. For example, 5 N and 3 N in opposite directions give 2 N." } },
            { vi: "Hai lực cân bằng phải cùng tác dụng lên một vật.", en: "Two balanced forces must act on the same object.", dung: true, giai: { vi: "Đúng.", en: "True." } },
            { vi: "Khi các lực tác dụng lên vật không cân bằng, vận tốc của vật thay đổi.", en: "When the forces on an object are unbalanced, its velocity changes.", dung: true, giai: { vi: "Đúng.", en: "True." } },
            { vi: "Phân tích lực là phép làm ngược lại với tổng hợp lực.", en: "Resolving a force is the reverse of adding forces.", dung: true, giai: { vi: "Đúng, cũng theo quy tắc hình bình hành.", en: "True, it also uses the parallelogram rule." } },
            { vi: "Trên mặt phẳng nghiêng, thành phần P·cos α kéo vật xuống dốc.", en: "On a slope, the component P cos α pulls the object down the slope.", dung: false, giai: { vi: "Sai. P·sin α kéo vật xuống dốc; P·cos α ép vật vào mặt nghiêng.", en: "False. P sin α pulls it down the slope; P cos α presses it on the slope." } }
          ]
        } }
      ],
      giang: [["Is it true or false? Show me your card.", "Đúng hay sai? Giơ thẻ lên."]],
      hoiGV: [["Why is it false? Correct it in English.", "Vì sao sai? Sửa lại bằng tiếng Anh.", "Students say the correct statement (học sinh nói câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ."
    },

    /* ===== 18. Ghép thẻ ===== */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ghép thuật ngữ Anh – Việt", en: "Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["resultant force", "hợp lực"],
            ["concurrent forces", "lực đồng quy"],
            ["parallelogram rule", "quy tắc hình bình hành"],
            ["balanced forces", "các lực cân bằng"],
            ["resolving a force", "phân tích lực"],
            ["component", "lực thành phần"],
            ["equilibrium", "trạng thái cân bằng"],
            ["tension", "lực căng"]
          ]
        } }
      ],
      giang: [["Come to the board and match the cards. Read each word aloud.", "Lên bảng ghép thẻ. Đọc to từng từ."]],
      hoiGV: [["What is the opposite of “adding forces”?", "Ngược lại với “tổng hợp lực” là gì?", "Resolving a force (phân tích lực)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Phần thêm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ===== 19. Tổng kết ===== */
    {
      phut: 3,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Lực là vectơ. **Tổng hợp lực**: thay nhiều lực bằng một hợp lực; hai lực đồng quy theo **quy tắc hình bình hành**: F² = F₁² + F₂² + 2F₁F₂cos α.", en: "Force is a vector. **Adding forces**: replace several forces with one resultant; two concurrent forces follow the **parallelogram rule**: F² = F₁² + F₂² + 2F₁F₂ cos α." },
          { vi: "**Cân bằng lực**: ΣF⃗ = 0⃗ → vật cân bằng; hợp lực khác 0 → vận tốc thay đổi.", en: "**Balanced forces**: ΣF⃗ = 0⃗ → equilibrium; a non-zero resultant → the velocity changes." },
          { vi: "**Phân tích lực**: thường theo hai phương vuông góc: Fₓ = F·cos α, F_y = F·sin α; trên mặt nghiêng: P·sin α, P·cos α.", en: "**Resolving forces**: usually along two perpendicular directions: Fₓ = F cos α, F_y = F sin α; on a slope: P sin α, P cos α." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Ôn lại nội dung chính của bài, làm bài tập trong sách bài tập.", en: "Review the main points and do the workbook exercises." },
          { vi: "Tìm hiểu thêm một số cặp lực cân bằng và không cân bằng trong thực tế; chia sẻ sơ đồ lực vào nhóm lớp (slide 12).", en: "Find more examples of balanced and unbalanced forces in real life; share your force diagrams in the class group (slide 12)." },
          { vi: "Xem trước Bài 14: Định luật 1 Newton.", en: "Read Lesson 14: Newton's first law." }
        ] }
      ],
      giang: [
        ["Let's sum up: add forces with a parallelogram, resolve them into components.", "Cùng tổng kết: tổng hợp lực bằng hình bình hành, phân tích lực thành các thành phần."],
        ["Balanced forces mean zero resultant force. Thank you, class!", "Các lực cân bằng nghĩa là hợp lực bằng không. Cảm ơn cả lớp!"]
      ],
      hoiGV: [["What is the condition for equilibrium?", "Điều kiện cân bằng là gì?", "The resultant force is zero (hợp lực bằng 0)."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."]],
      tu: [["Newton's first law", "/ˈnjuːtnz fɜːst lɔː/", "định luật 1 Newton"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Theo PowerPoint của thầy, phần “Vận dụng”: ôn lại nội dung chính, làm bài tập sách bài tập; tìm hiểu thêm một số cặp lực cân bằng và không cân bằng trong thực tế; xem trước Bài 14: Định luật I Newton."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 14. Định luật 1 Newton.", en: "See you in Lesson 14. Newton's first law." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
