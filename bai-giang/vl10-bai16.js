/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 16. Định luật 3 Newton
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 16 Dinh luat III Niuton.ppt" (định dạng .ppt cũ, Google Drive). Công cụ đọc chữ
     của Drive không đọc được .ppt; đã tải tệp về, chuyển sang .pptx/PDF bằng LibreOffice để đọc chữ và xem ảnh các slide.
     Nội dung PowerPoint: khởi động “Sự tương tác” (ảnh va chạm ô tô, đá bóng, bi-a…); tình huống “Bình – An” trên ghế băng
     (hoạt hình, không có chữ); 1. Nhận xét (A tác dụng lên B, B tác dụng lên A); 2. Định luật – phiếu học tập (thời điểm
     xuất hiện, điểm đặt, phương, chiều, độ lớn); 3. Lực và phản lực (xuất hiện và mất đi đồng thời, hai lực trực đối,
     không cân bằng nhau; hình vật trên mặt bàn với N, P, P′); Vận dụng: Câu 1 bàn đạp xuất phát, Câu 2 chèo thuyền;
     ôn tập chủ đề ba định luật: BT1–BT3, Câu 1–7.
     Hình và công thức trong PowerPoint chỉ xem được qua ảnh; công thức F⃗_BA = −F⃗_AB viết lại theo SGK KNTT.
   - Phụ lục I và Phụ lục III: 1 tiết, tuần 14; năng lực số 1.2.NC1b, 2.4.NC1a, 3.1.NC1a; mục tiêu tích hợp AI;
     khung 3439 NLc, NLb.
   - Trang bài học bai/vl10-b16-dinh-luat-3-newton.json (tên tiếng Anh của bài, ví dụ quả táo – Trái Đất, hai bạn trượt ván).
   Hình: dùng lại ../bai/hinh/vl10-b16-luc-phan-luc.svg, ../bai/hinh/vl10-b16-nguoi-buoc-di.svg;
   hình mới tự vẽ trong thư mục vl10-bai16/ (sơ đồ minh hoạ).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình vật trên mặt bàn: PowerPoint kí hiệu lực vật ép lên bàn là P′; bài giảng dùng N⃗′ (áp lực của sách lên bàn) để
     nhấn mạnh đây là phản lực của N⃗, không phải trọng lực. Nếu thầy muốn giữ P′, sửa ở slide 8 và hình sach-tren-ban.svg.
   - Tình huống “Bình – An” trên ghế băng trong PowerPoint là hoạt hình không có chữ → chưa đưa vào bài giảng.
   - Ví dụ hai bạn trượt ván (50 kg, 40 kg, 100 N, 0,5 s) và quả táo 0,1 kg là số liệu minh hoạ (đã tính lại).
   - Các bài ôn định luật 1, 2 trong PowerPoint (BT1, BT2, Câu 1, 3, 5, 6, 7) đặt ở slide phần thêm và trò chơi; BT3
     (mặt phẳng nghiêng) đã dùng ở Bài 15. */
window.BAI_GIANG = {
  ma: "vl10-bai16",
  tomTat: "../#/bai/bai-16-dinh-luat-3-newton",
  tieuDe: { vi: "Bài 16. Định luật 3 Newton", en: "Lesson 16. Newton's third law" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Động lực học", en: "Chapter 3. Dynamics" },
      tieu: { vi: "Bài 16. Định luật 3 Newton", en: "Lesson 16. Newton's third law" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 1 tiết · Tuần 14 (theo kế hoạch giáo dục)", en: "Time: 1 period · Week 14 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn Newton's third law, the last of Newton's three laws of motion.", "Hôm nay chúng ta học định luật 3 Newton, định luật cuối cùng trong ba định luật chuyển động của Newton."],
        ["When you push something, does it push you back?", "Khi em đẩy một vật, vật có đẩy lại em không?"]
      ],
      lenh: [["Open your textbooks to Lesson 16, please.", "Các em mở sách đến Bài 16."]],
      tu: [["third law", "/θɜːd lɔː/", "định luật thứ ba"], ["interaction", "/ˌɪntərˈækʃn/", "sự tương tác"], ["laws of motion", "/lɔːz əv ˈməʊʃn/", "các định luật chuyển động"]],
      meo: "Bài 1 tiết (Phụ lục III: tuần 14). Tiến trình: khởi động “Sự tương tác” (slide 4), I. Nhận xét (5), II. Định luật 3 – phiếu học tập (6), III. Lực và phản lực, phân biệt với lực cân bằng (7–8), giải thích hiện tượng, kết hợp định luật 2 (9–10), năng lực số/AI (11), vận dụng (12), trò chơi, củng cố, hệ thống hoá ba định luật, tổng kết (14–15, 17–18). Slide 13 và 16 là phần thêm (ôn tập ba định luật – theo phần ôn tập trong PowerPoint của thầy). PowerPoint .ppt cũ đã đọc được sau khi chuyển định dạng."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 1,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Phát biểu được định luật 3 Newton; viết được biểu thức vectơ F⃗_BA = −F⃗_AB.", en: "State Newton's third law; write the vector form F⃗_BA = −F⃗_AB." },
          { vi: "Chỉ ra điểm đặt của lực và phản lực; phân biệt cặp lực – phản lực với cặp lực cân bằng.", en: "Show where an action and its reaction act; tell an action–reaction pair from a pair of balanced forces." }
        ], so: true },
        { p: { vi: "**Năng lực**: giải thích hiện tượng (bước từ thuyền lên bờ, súng giật, tàu phản lực, đi bộ); kết hợp định luật 3 và định luật 2 giải bài toán hệ vật tương tác.", en: "**Skills**: explain everyday events (stepping out of a boat, gun recoil, jet engines, walking); use the third and second laws together for interacting objects." } },
        { p: { vi: "**Phẩm chất**: trung thực khi quan sát, ghi chép thí nghiệm; chăm chỉ hệ thống hoá ba định luật bằng sơ đồ tư duy; tỉ mỉ khi vẽ sơ đồ lực.", en: "**Attitudes**: be honest when you observe and record; work hard to summarise the three laws in a mind map; be careful when you draw force diagrams." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["We will learn that forces always come in pairs.", "Chúng ta sẽ học rằng lực luôn xuất hiện theo từng cặp."]
      ],
      hoiGV: [["Can a force act alone, with no other force?", "Một lực có thể xuất hiện một mình, không có lực nào đi kèm không?", "No – we will see that forces come in pairs (không, lực luôn xuất hiện theo cặp)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["pair", "/peə(r)/", "cặp"], ["action", "/ˈækʃn/", "lực tác dụng"], ["reaction", "/riˈækʃn/", "phản lực"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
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
            [{ vi: "1.2.NC1b", en: "1.2.NC1b" }, { vi: "Đánh giá video quay chậm hoặc mô phỏng va chạm: lực và phản lực có thật sự xuất hiện đồng thời, ngược chiều không?", en: "Judge slow-motion videos or collision simulations: do action and reaction really appear together and in opposite directions?" }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Dùng Padlet hoặc Google Docs để cùng nhóm giải thích súng giật khi bắn, cơ chế đi bộ.", en: "Use Padlet or Google Docs with your group to explain gun recoil and how we walk." }],
            [{ vi: "3.1.NC1a", en: "3.1.NC1a" }, { vi: "Vẽ sơ đồ lực tương tác bằng công cụ số, đúng điểm đặt và chiều của vectơ lực.", en: "Draw interaction force diagrams with a digital tool, with correct points of action and directions." }],
            [{ vi: "AI · NLc", en: "AI · NLc" }, { vi: "Dùng công cụ phân tích video có thuật toán theo dõi tự động (tracking) để xác định cặp lực – phản lực trong va chạm.", en: "Use video analysis tools with automatic tracking to find action–reaction pairs in collisions." }],
            [{ vi: "NLb", en: "NLb" }, { vi: "Đánh giá độ chính xác, độ tin cậy của AI dùng trong thử nghiệm va chạm ô tô (crash test).", en: "Judge how accurate and reliable AI is in car crash tests." }]
          ]
        } }
      ],
      giang: [
        ["We will look at slow-motion videos and use AI tracking tools.", "Chúng ta sẽ xem video quay chậm và dùng công cụ theo dõi tự động bằng AI."],
        ["We must always check if the results make sense.", "Chúng ta phải luôn kiểm tra kết quả có hợp lí không."]
      ],
      hoiGV: [["What is a crash test?", "Thử nghiệm va chạm là gì?", "Crashing a car on purpose with dummies to test safety (cho xe va chạm có chủ đích để kiểm tra an toàn)."]],
      tu: [["slow motion", "/sləʊ ˈməʊʃn/", "quay chậm"], ["tracking", "/ˈtrækɪŋ/", "theo dõi tự động"], ["crash test", "/kræʃ test/", "thử nghiệm va chạm"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 1.2.NC1b, 2.4.NC1a, 3.1.NC1a; mục tiêu AI; khung 3439 NLc, NLb). Thực hiện ở slide 11; sơ đồ lực vẽ bằng công cụ số giao về nhà."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 3,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Sự tương tác", en: "Interactions" },
      khoi: [
        { ds: [
          { vi: "Hai ô tô va chạm: **cả hai** xe đều bị móp.", en: "Two cars crash: **both** cars are damaged." },
          { vi: "Chân đá vào quả bóng: bóng bay đi, chân cũng cảm thấy lực của bóng.", en: "A foot kicks a ball: the ball flies away, and the foot also feels a force from the ball." },
          { vi: "Bi-a: bi cái đập vào bi khác, bi cái cũng bị chậm lại hoặc bật lại.", en: "Billiards: the cue ball hits another ball, and the cue ball also slows down or bounces back." }
        ] },
        { hoi: {
          cau: { vi: "Khi vật A tác dụng lực lên vật B, vật B có tác dụng lực lại vật A không?", en: "When object A pushes on object B, does B push back on A?" },
          chon: [{ vi: "Có, luôn luôn", en: "Yes, always" }, { vi: "Chỉ khi B nặng hơn A", en: "Only if B is heavier than A" }, { vi: "Không bao giờ", en: "Never" }],
          dung: 0,
          giai: { vi: "Tác dụng giữa các vật luôn là tác dụng hai chiều (tương tác). Hôm nay ta tìm hiểu quy luật của nó.", en: "Objects always act on each other in both directions (they interact). Today we learn the rule." }
        } }
      ],
      giang: [
        ["Look at these pictures: a car crash, a football, billiard balls.", "Nhìn các tình huống: va chạm ô tô, quả bóng, bi-a."],
        ["In each case, two objects act on each other.", "Trong mỗi trường hợp, hai vật tác dụng lên nhau."],
        ["We call this an interaction.", "Ta gọi đó là sự tương tác."]
      ],
      hoiGV: [["Push the wall with your hand. What do you feel?", "Lấy tay đẩy vào tường. Em cảm thấy gì?", "The wall pushes my hand back (tường đẩy lại tay)."]],
      lenh: [["Push your palm against your partner's palm.", "Áp lòng bàn tay vào tay bạn và đẩy nhẹ."]],
      tu: [["crash", "/kræʃ/", "va chạm"], ["billiards", "/ˈbɪliədz/", "bi-a"], ["interact", "/ˌɪntərˈækt/", "tương tác"]],
      meo: "Theo PowerPoint của thầy, slide bìa “Inelastic Collisions” và slide “Sự tương tác” (ảnh ô tô va chạm, đá bóng, bi-a, đi bộ…). Cho học sinh làm ngay hoạt động đẩy tay với bạn. Tình huống “Bình – An” trên ghế băng trong PowerPoint là hoạt hình – thầy/cô có thể chiếu thêm từ PowerPoint gốc."
    },

    /* ===== 5. Nhận xét ===== */
    {
      phut: 3,
      hd: { vi: "I. Tương tác giữa các vật", en: "I. Interactions between objects" },
      tieu: { vi: "1. Nhận xét", en: "1. Observations" },
      khoi: [
        { ghiNho: [
          { vi: "Khi vật A tác dụng lên vật B thì vật B cũng tác dụng lại vật A. Tác dụng giữa các vật bao giờ cũng là **tác dụng hai chiều** – ta nói hai vật **tương tác** với nhau.", en: "When object A acts on object B, B also acts on A. Objects always act on each other **both ways** – we say the two objects **interact**." }
        ] },
        { ds: [
          { vi: "Đá mạnh vào vật cứng thì đau chân.", en: "Kick a hard object and your foot hurts." },
          { vi: "Hai bạn đứng trên ván trượt, một bạn đẩy bạn kia: **cả hai** cùng lùi ra xa nhau.", en: "Two friends stand on skateboards. One pushes the other: **both** move apart." },
          { vi: "Nam châm hút miếng sắt, miếng sắt cũng hút lại nam châm.", en: "A magnet pulls a piece of iron, and the iron also pulls the magnet." }
        ] },
        { hoi: {
          cau: { vi: "Bạn An đứng trên ván trượt đẩy bạn Bình (cũng đứng trên ván trượt). Điều gì xảy ra?", en: "An stands on a skateboard and pushes Binh (also on a skateboard). What happens?" },
          chon: [{ vi: "Cả hai cùng chuyển động ra xa nhau", en: "Both move away from each other" }, { vi: "Chỉ Bình chuyển động", en: "Only Binh moves" }, { vi: "Chỉ An chuyển động", en: "Only An moves" }],
          dung: 0,
          giai: { vi: "An đẩy Bình thì Bình cũng đẩy lại An, nên cả hai cùng lùi ra.", en: "An pushes Binh, so Binh pushes An back; both move away." }
        } }
      ],
      giang: [
        ["Forces never come alone. If A pushes B, B pushes A.", "Lực không bao giờ xuất hiện đơn lẻ. A đẩy B thì B đẩy A."],
        ["Even if only one friend pushes, both friends move.", "Dù chỉ một bạn đẩy, cả hai bạn đều chuyển động."]
      ],
      hoiGV: [["Give another example of an interaction.", "Nêu thêm một ví dụ về tương tác.", "A hammer hits a nail; the nail pushes the hammer back (búa đóng đinh, đinh tác dụng lại búa)."]],
      lenh: [["Give one example with your partner.", "Cùng bạn nêu một ví dụ."]],
      tu: [["magnet", "/ˈmæɡnət/", "nam châm"], ["skateboard", "/ˈskeɪtbɔːd/", "ván trượt"], ["both ways", "/bəʊθ weɪz/", "hai chiều"]],
      meo: "Theo PowerPoint của thầy, “1. Nhận xét” (Ví dụ?; sơ đồ “A tác dụng lên B – B tác dụng lên A”). Các ví dụ lấy từ trang bài học vl10-b16. Có thể dùng tên Bình – An như tình huống trong PowerPoint."
    },

    /* ===== 6. Định luật 3 Newton ===== */
    {
      phut: 5,
      hd: { vi: "II. Định luật 3 Newton", en: "II. Newton's third law" },
      tieu: { vi: "2. Định luật 3 Newton", en: "2. Newton's third law" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b16-luc-phan-luc.svg", w: 520, h: 380, alt: "Hai vật A và B đẩy nhau: lực do B tác dụng lên A và lực do A tác dụng lên B cùng giá, cùng độ lớn, ngược chiều",
              chu: { vi: "F⃗_AB đặt vào B, F⃗_BA đặt vào A.", en: "F⃗_AB acts on B; F⃗_BA acts on A." } } ],
          [ { ghiNho: [
              { vi: "**Định luật 3 Newton:** Trong mọi trường hợp, khi vật A tác dụng lên vật B một lực thì vật B cũng tác dụng lại vật A một lực. Hai lực này có cùng giá, cùng độ lớn nhưng ngược chiều.", en: "**Newton's third law:** Whenever object A exerts a force on object B, object B exerts a force on object A. The two forces have the same line of action and the same size but opposite directions." },
              { vi: "**F⃗_BA = −F⃗_AB**", en: "**F⃗_BA = −F⃗_AB**" }
            ] },
            { p: { vi: "F⃗_AB: lực do A tác dụng lên B; F⃗_BA: lực do B tác dụng lên A.", en: "F⃗_AB: the force of A on B; F⃗_BA: the force of B on A." } } ]
        ] },
        { p: { vi: "**Phiếu học tập** – so sánh hai lực:", en: "**Worksheet** – compare the two forces:" } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "F⃗_AB", en: "F⃗_AB" }, { vi: "F⃗_BA", en: "F⃗_BA" }],
          hang: [
            [{ vi: "Thời điểm xuất hiện (mất đi)", en: "When they appear (disappear)" }, { vi: "đồng thời", en: "at the same time" }, { vi: "đồng thời", en: "at the same time" }],
            [{ vi: "Điểm đặt", en: "Point of action" }, { vi: "tại B", en: "on B" }, { vi: "tại A", en: "on A" }],
            [{ vi: "Phương", en: "Line of action" }, { vi: "cùng phương (cùng giá)", en: "the same line" }, { vi: "cùng phương (cùng giá)", en: "the same line" }],
            [{ vi: "Chiều", en: "Direction" }, { vi: "ngược chiều", en: "opposite" }, { vi: "ngược chiều", en: "opposite" }],
            [{ vi: "Độ lớn", en: "Size" }, { vi: "bằng nhau", en: "equal" }, { vi: "bằng nhau", en: "equal" }]
          ]
        } }
      ],
      giang: [
        ["Newton's third law: for every action there is an equal and opposite reaction.", "Định luật 3 Newton: mỗi lực tác dụng đều có một phản lực bằng và ngược chiều."],
        ["The two forces are on the same line, equal in size, and opposite in direction.", "Hai lực cùng giá, cùng độ lớn và ngược chiều."],
        ["Be careful: they act on two different objects.", "Chú ý: chúng đặt vào hai vật khác nhau."]
      ],
      hoiGV: [
        ["Where does F_AB act: on A or on B?", "F_AB đặt vào vật nào: A hay B?", "On B (vào B)."],
        ["Read the formula in English.", "Đọc công thức bằng tiếng Anh.", "F B A equals minus F A B."]
      ],
      lenh: [["Fill in the worksheet in pairs. You have three minutes.", "Điền phiếu học tập theo cặp trong ba phút."]],
      tu: [["line of action", "/laɪn əv ˈækʃn/", "giá của lực"], ["point of action", "/pɔɪnt əv ˈækʃn/", "điểm đặt"], ["opposite direction", "/ˈɒpəzɪt dəˈrekʃn/", "ngược chiều"], ["exert", "/ɪɡˈzɜːt/", "tác dụng (lực)"]],
      meo: "Theo PowerPoint của thầy, “2. Định luật” và “Phiếu học tập” (thời điểm xuất hiện (mất đi): xuất hiện và mất đi đồng thời; điểm đặt: tại B / tại A; phương: cùng phương (cùng giá); chiều: ngược chiều; độ lớn: bằng nhau). Phụ lục I để trống biểu thức vectơ – viết theo SGK: F⃗_BA = −F⃗_AB. Phát phiếu trống, học sinh điền rồi mới hiện bảng."
    },

    /* ===== 7. Lực và phản lực ===== */
    {
      phut: 3,
      hd: { vi: "III. Lực và phản lực", en: "III. Action and reaction" },
      tieu: { vi: "3. Đặc điểm của lực và phản lực", en: "3. Features of action and reaction" },
      khoi: [
        { p: { vi: "Một trong hai lực gọi là **lực tác dụng**, lực kia là **phản lực**; gọi lực nào là lực tác dụng cũng được.", en: "One force is called the **action**, the other the **reaction**; either one can be called the action." } },
        { ghiNho: [
          { vi: "Luôn **xuất hiện và mất đi đồng thời**.", en: "They always **appear and disappear together**." },
          { vi: "Là hai lực **trực đối**: cùng giá, cùng độ lớn, ngược chiều.", en: "They are **equal and opposite**: same line, same size, opposite directions." },
          { vi: "Là hai lực **cùng loại** (cùng là lực đàn hồi, lực hấp dẫn, lực ma sát…).", en: "They are **the same type** of force (both elastic, both gravitational, both friction…)." },
          { vi: "Đặt vào **hai vật khác nhau** nên **không cân bằng nhau**.", en: "They act on **two different objects**, so they **do not balance**." }
        ] },
        { hoi: {
          cau: { vi: "Theo định luật 3 Newton thì lực và phản lực", en: "According to Newton's third law, an action and its reaction" },
          chon: [
            { vi: "là cặp lực cân bằng", en: "are balanced forces" },
            { vi: "là cặp lực có cùng điểm đặt", en: "act at the same point" },
            { vi: "là cặp lực cùng phương, cùng chiều và cùng độ lớn", en: "are on the same line, in the same direction, with the same size" },
            { vi: "là cặp lực xuất hiện và mất đi đồng thời", en: "appear and disappear together" }
          ],
          dung: 3,
          giai: { vi: "Lực và phản lực xuất hiện, mất đi đồng thời; chúng ngược chiều, đặt vào hai vật khác nhau nên không cân bằng.", en: "They appear and disappear together; they are opposite and act on different objects, so they do not balance." }
        } }
      ],
      giang: [
        ["Action and reaction appear at the same moment and disappear at the same moment.", "Lực và phản lực xuất hiện cùng lúc và mất đi cùng lúc."],
        ["They are equal and opposite, but they do not cancel out.", "Chúng bằng nhau và ngược chiều, nhưng không triệt tiêu nhau."],
        ["Why? Because they act on different objects.", "Vì sao? Vì chúng đặt vào hai vật khác nhau."]
      ],
      hoiGV: [["The Earth pulls an apple. What is the reaction force?", "Trái Đất hút quả táo. Phản lực là lực nào?", "The apple pulls the Earth with an equal gravitational force (quả táo hút Trái Đất bằng lực hấp dẫn bằng thế)."]],
      lenh: [["Say the four features with your partner.", "Cùng bạn nói lại bốn đặc điểm."]],
      tu: [["equal and opposite", "/ˈiːkwəl ənd ˈɒpəzɪt/", "trực đối"], ["cancel out", "/ˈkænsl aʊt/", "triệt tiêu"], ["at the same time", "/ət ðə seɪm taɪm/", "đồng thời"]],
      meo: "Theo PowerPoint của thầy, “3. Lực và phản lực” (xuất hiện và mất đi đồng thời; hai lực trực đối; không cân bằng nhau). Câu trắc nghiệm là “Câu 4” trong phần ôn tập của PowerPoint (đáp án D). Ý “cùng loại” theo SGK và trang bài học."
    },

    /* ===== 8. Phân biệt ===== */
    {
      phut: 4,
      hd: { vi: "III. Lực và phản lực", en: "III. Action and reaction" },
      tieu: { vi: "Lực – phản lực hay hai lực cân bằng?", en: "Action–reaction pair or balanced forces?" },
      khoi: [
        { hinh: "vl10-bai16/sach-tren-ban.svg", w: 800, h: 400, alt: "Quyển sách trên bàn: N do bàn tác dụng lên sách, P trọng lực của sách, N phẩy do sách ép lên bàn",
          chu: { vi: "N⃗ và N⃗′: lực – phản lực. N⃗ và P⃗: hai lực cân bằng.", en: "N⃗ and N⃗′: action–reaction. N⃗ and P⃗: balanced forces." } },
        { bang: {
          dau: [{ vi: "", en: "" }, { vi: "Lực và phản lực", en: "Action–reaction pair" }, { vi: "Hai lực cân bằng", en: "Balanced forces" }],
          hang: [
            [{ vi: "Giá, độ lớn, chiều", en: "Line, size, direction" }, { vi: "cùng giá, bằng nhau, ngược chiều", en: "same line, equal, opposite" }, { vi: "cùng giá, bằng nhau, ngược chiều", en: "same line, equal, opposite" }],
            [{ vi: "Điểm đặt", en: "Acts on" }, { vi: "**hai vật khác nhau**", en: "**two different objects**" }, { vi: "**cùng một vật**", en: "**the same object**" }],
            [{ vi: "Tổng hợp được?", en: "Can we add them?" }, { vi: "không (không triệt tiêu)", en: "no (they do not cancel)" }, { vi: "có, hợp lực = 0", en: "yes, net force = 0" }],
            [{ vi: "Loại lực", en: "Type" }, { vi: "luôn cùng loại", en: "always the same type" }, { vi: "có thể khác loại", en: "can be different types" }]
          ]
        } }
      ],
      giang: [
        ["Look at the book on the table. Three forces are drawn.", "Nhìn quyển sách trên bàn. Có ba lực được vẽ."],
        ["N and P act on the book. They balance, so the book is at rest.", "N và P đặt vào quyển sách. Chúng cân bằng nên sách đứng yên."],
        ["N and N prime act on two different objects. They are an action–reaction pair.", "N và N′ đặt vào hai vật khác nhau. Chúng là cặp lực – phản lực."]
      ],
      hoiGV: [
        ["Is the weight P the reaction to N? Why not?", "Trọng lực P có phải phản lực của N không? Vì sao?", "No – both act on the book and they are different types; the reaction to N is N′ (không, cả hai cùng đặt vào sách)."],
        ["What is the reaction to the weight P of the book?", "Phản lực của trọng lực P của sách là lực nào?", "The book pulls the Earth upwards (sách hút Trái Đất)."]
      ],
      lenh: [["Point to the two forces that act on the book.", "Chỉ ra hai lực đặt vào quyển sách."]],
      tu: [["normal force", "/ˈnɔːml fɔːs/", "phản lực vuông góc"], ["force diagram", "/fɔːs ˈdaɪəɡræm/", "sơ đồ lực"], ["the same object", "/ðə seɪm ˈɒbdʒɪkt/", "cùng một vật"]],
      meo: "Theo PowerPoint của thầy, slide “3. Lực và phản lực” có hình vật trên mặt bàn với N, P, P′ (PowerPoint kí hiệu P′ cho lực vật ép lên bàn; ở đây viết N⃗′ để tránh nhầm với trọng lực – xem ghi chú đầu tệp). Đúng yêu cầu Phụ lục I: phân biệt cặp lực – phản lực với cặp lực cân bằng; chỉ ra điểm đặt."
    },

    /* ===== 9. Giải thích hiện tượng ===== */
    {
      phut: 5,
      hd: { vi: "III. Lực và phản lực", en: "III. Action and reaction" },
      tieu: { vi: "Giải thích hiện tượng thực tế", en: "Explaining everyday events" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b16-nguoi-buoc-di.svg", w: 520, h: 430, alt: "Người bước đi: chân đạp đất về phía sau, đất đẩy người về phía trước; tên lửa đẩy khí xuống, khí đẩy tên lửa lên",
              chu: { vi: "Người bước đi và tên lửa bay lên.", en: "Walking and a rocket taking off." } } ],
          [ { ds: [
              { vi: "**Đi bộ:** chân đẩy mặt đất về phía sau, mặt đất đẩy chân về phía trước (lực ma sát nghỉ) → người tiến lên.", en: "**Walking:** your foot pushes the ground backwards; the ground pushes your foot forwards (static friction) → you move forwards." },
              { vi: "**Bước từ thuyền lên bờ:** chân đẩy thuyền về phía sau, thuyền đẩy người về phía trước → thuyền bị đẩy lùi ra xa bờ.", en: "**Stepping out of a boat:** your foot pushes the boat backwards; the boat pushes you forwards → the boat moves away from the bank." },
              { vi: "**Súng giật:** súng đẩy viên đạn về phía trước, đạn đẩy súng về phía sau → súng giật lùi.", en: "**Gun recoil:** the gun pushes the bullet forwards; the bullet pushes the gun backwards → the gun recoils." },
              { vi: "**Tên lửa, động cơ phản lực:** động cơ đẩy khí phụt ra phía sau, khí đẩy tên lửa (máy bay) về phía trước.", en: "**Rockets and jet engines:** the engine pushes hot gas backwards; the gas pushes the rocket (plane) forwards." }
            ] },
            { hoi: {
              cau: { vi: "Khi bước từ thuyền nhỏ lên bờ, vì sao thuyền bị đẩy lùi ra xa bờ?", en: "When you step from a small boat onto the bank, why does the boat move away?" },
              chon: [{ vi: "Vì chân người đẩy thuyền về phía sau (phản lực của lực thuyền đẩy người)", en: "Because your foot pushes the boat backwards (the reaction to the boat pushing you)" }, { vi: "Vì nước đẩy thuyền", en: "Because the water pushes the boat" }, { vi: "Vì thuyền có quán tính nhỏ nên tự lùi", en: "Because the boat moves back by itself" }],
              dung: 0,
              giai: { vi: "Người đẩy thuyền về sau; thuyền đẩy người về trước. Thuyền nhẹ nên có gia tốc đáng kể và lùi ra.", en: "You push the boat back; the boat pushes you forwards. The boat is light, so it accelerates backwards." }
            } } ]
        ] }
      ],
      giang: [
        ["When you walk, you push the ground back. The ground pushes you forward.", "Khi đi, em đẩy mặt đất về phía sau. Mặt đất đẩy em về phía trước."],
        ["A gun pushes the bullet forward. The bullet pushes the gun back.", "Súng đẩy viên đạn về phía trước. Viên đạn đẩy súng về phía sau."],
        ["A rocket pushes gas down. The gas pushes the rocket up.", "Tên lửa đẩy khí xuống. Khí đẩy tên lửa lên."]
      ],
      hoiGV: [["Why is it hard to walk on ice?", "Vì sao đi trên băng rất khó?", "Very little friction: we cannot push the ground backwards well (ma sát rất nhỏ, khó đẩy mặt đất)."]],
      lenh: [["Groups 1 and 2: explain walking. Groups 3 and 4: explain gun recoil.", "Nhóm 1, 2 giải thích việc đi bộ; nhóm 3, 4 giải thích súng giật."]],
      tu: [["recoil", "/rɪˈkɔɪl/", "giật lùi"], ["jet engine", "/dʒet ˈendʒɪn/", "động cơ phản lực"], ["bank", "/bæŋk/", "bờ sông"], ["static friction", "/ˈstætɪk ˈfrɪkʃn/", "ma sát nghỉ"]],
      meo: "Theo Phụ lục I (giải thích: bước từ thuyền lên bờ, súng giật, tàu phản lực, đi bộ). Hình dùng lại từ trang bài học. Hoạt động nhóm này là đầu vào cho bài đăng Padlet ở slide 11 (2.4.NC1a)."
    },

    /* ===== 10. Định luật 3 + định luật 2 ===== */
    {
      phut: 4,
      hd: { vi: "III. Lực và phản lực", en: "III. Action and reaction" },
      tieu: { vi: "Kết hợp định luật 3 và định luật 2", en: "Using the third and second laws together" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Ví dụ (số liệu minh hoạ).** Bạn A (50 kg) và bạn B (40 kg) đứng yên trên hai ván trượt. A đẩy B một lực 100 N trong 0,5 s. Bỏ qua ma sát, khối lượng ván. Tính gia tốc và vận tốc của mỗi bạn sau khi đẩy.", en: "**Example (illustrative data).** A (50 kg) and B (40 kg) stand still on skateboards. A pushes B with 100 N for 0.5 s. Ignore friction and the skateboards' mass. Find each person's acceleration and velocity after the push." } },
            { ds: [
              { vi: "Định luật 3: B đẩy lại A một lực **100 N** ngược chiều.", en: "Third law: B pushes A back with **100 N** in the opposite direction." },
              { vi: "Định luật 2: a_A = 100 / 50 = **2 m/s²**; a_B = 100 / 40 = **2,5 m/s²**.", en: "Second law: a_A = 100 / 50 = **2 m/s²**; a_B = 100 / 40 = **2.5 m/s²**." },
              { vi: "v = at: v_A = 2 · 0,5 = **1 m/s**; v_B = 2,5 · 0,5 = **1,25 m/s**, ngược chiều nhau.", en: "v = at: v_A = 2 × 0.5 = **1 m/s**; v_B = 2.5 × 0.5 = **1.25 m/s**, in opposite directions." }
            ] } ],
          [ { p: { vi: "**Trái Đất và quả táo:** quả táo 0,1 kg bị Trái Đất hút với lực P = 0,1 · 9,8 = 0,98 N; quả táo cũng hút Trái Đất 0,98 N. Khối lượng Trái Đất ≈ 6 · 10²⁴ kg ⇒ gia tốc của Trái Đất ≈ 0,98 / (6 · 10²⁴) ≈ 1,6 · 10⁻²⁵ m/s² – quá nhỏ để nhận ra.", en: "**The Earth and an apple:** the Earth pulls a 0.1 kg apple with P = 0.1 × 9.8 = 0.98 N; the apple also pulls the Earth with 0.98 N. The Earth's mass ≈ 6 × 10²⁴ kg ⇒ the Earth's acceleration ≈ 0.98 / (6 × 10²⁴) ≈ 1.6 × 10⁻²⁵ m/s² – far too small to notice." } },
            { hoi: {
              cau: { vi: "Xe tải va chạm với xe máy. So sánh lực xe tải tác dụng lên xe máy (F₁) và lực xe máy tác dụng lên xe tải (F₂).", en: "A lorry hits a motorbike. Compare the force of the lorry on the motorbike (F₁) with the force of the motorbike on the lorry (F₂)." },
              chon: [{ vi: "F₁ = F₂", en: "F₁ = F₂" }, { vi: "F₁ > F₂", en: "F₁ > F₂" }, { vi: "F₁ < F₂", en: "F₁ < F₂" }],
              dung: 0,
              giai: { vi: "Lực và phản lực có độ lớn bằng nhau. Xe máy khối lượng nhỏ nên gia tốc lớn → hư hại nặng hơn.", en: "Action and reaction are equal. The motorbike has a small mass, so a large acceleration → more damage." }
            } } ]
        ] }
      ],
      giang: [
        ["The forces are equal, but the accelerations are not.", "Hai lực bằng nhau, nhưng hai gia tốc không bằng nhau."],
        ["The lighter person gets the bigger acceleration.", "Bạn nhẹ hơn có gia tốc lớn hơn."],
        ["The Earth has a huge mass, so we cannot see it move.", "Trái Đất có khối lượng rất lớn nên ta không thấy nó chuyển động."]
      ],
      hoiGV: [["Why do we see the apple fall but not the Earth rise?", "Vì sao ta thấy quả táo rơi mà không thấy Trái Đất đi lên?", "Same force, but the Earth's mass is huge, so its acceleration is tiny (cùng lực, khối lượng Trái Đất rất lớn)."]],
      lenh: [["Calculate the two accelerations first.", "Tính hai gia tốc trước."]],
      tu: [["huge", "/hjuːdʒ/", "rất lớn"], ["tiny", "/ˈtaɪni/", "rất nhỏ"], ["system of objects", "/ˈsɪstəm əv ˈɒbdʒɪkts/", "hệ vật"]],
      meo: "Theo Phụ lục I (vận dụng định luật 3 kết hợp định luật 2 giải bài toán hệ vật tương tác). Số liệu minh hoạ, đã tính lại: 100/50 = 2; 100/40 = 2,5; 1 m/s; 1,25 m/s; 0,98/(6 · 10²⁴) ≈ 1,63 · 10⁻²⁵ m/s². Ví dụ quả táo theo trang bài học."
    },

    /* ===== 11. Năng lực số và AI ===== */
    {
      phut: 3,
      hd: { vi: "Năng lực số và AI · Digital skills and AI", en: "Digital skills and AI" },
      tieu: { vi: "Video quay chậm, theo dõi tự động và crash test", en: "Slow motion, auto-tracking and crash tests" },
      khoi: [
        { ds: [
          { vi: "**Đánh giá video:** xem video quay chậm hai xe đẩy va chạm (hoặc mô phỏng va chạm). Hai xe có bắt đầu biến dạng / đổi vận tốc **cùng lúc** không? Video từ nguồn nào, có bị chỉnh sửa không? **[1.2.NC1b]**", en: "**Judge a video:** watch a slow-motion collision of two carts (or a simulation). Do both carts start to change shape / velocity **at the same moment**? Who made the video, and was it edited? **[1.2.NC1b]**" },
          { vi: "**Theo dõi tự động:** phần mềm phân tích video (ví dụ Tracker, chế độ autotracker) tự bám vị trí hai xe theo từng khung hình → đồ thị vận tốc → gia tốc; với khối lượng đã biết, F = ma của hai xe có bằng nhau, ngược chiều không? **[NLc]**", en: "**Auto-tracking:** video analysis software (for example Tracker, autotracker mode) follows both carts frame by frame → velocity graphs → accelerations; with known masses, are the two F = ma values equal and opposite? **[NLc]**" },
          { vi: "**Crash test:** hãng xe dùng AI xử lí dữ liệu cảm biến trên hình nộm. Kết quả AI chỉ đáng tin khi được so với số đo thật; AI theo dõi có thể mất dấu khi hình mờ, bị che. **[NLb]**", en: "**Crash tests:** carmakers use AI to process sensor data from dummies. AI results are reliable only when checked against real measurements; tracking can fail with blurry or hidden objects. **[NLb]**" },
          { vi: "**Padlet nhóm:** đăng lời giải thích súng giật / đi bộ kèm sơ đồ lực vẽ bằng công cụ số (đúng điểm đặt, chiều). **[2.4.NC1a, 3.1.NC1a]**", en: "**Group Padlet:** post your explanation of gun recoil / walking with a force diagram drawn with a digital tool (correct points of action and directions). **[2.4.NC1a, 3.1.NC1a]**" }
        ], so: true },
        { hoi: {
          cau: { vi: "Phần mềm AI phân tích video va chạm báo: “xe A tác dụng lên xe B lực 50 N, xe B tác dụng lên xe A lực 30 N”. Em đánh giá thế nào?", en: "An AI video tool reports: “cart A pushes cart B with 50 N; cart B pushes cart A with 30 N”. What do you think?" },
          chon: [{ vi: "Kết quả không đáng tin, vì trái định luật 3 – cần kiểm tra lại dữ liệu", en: "Not reliable – it breaks the third law; check the data" }, { vi: "Tin được vì AI luôn chính xác", en: "Reliable, because AI is always accurate" }],
          dung: 0,
          giai: { vi: "Lực và phản lực luôn bằng nhau. Sai lệch có thể do theo dõi sai vị trí, nhập sai khối lượng, video mờ.", en: "Action and reaction are always equal. The error may come from bad tracking, wrong masses or a blurry video." }
        } }
      ],
      giang: [
        ["Slow-motion videos help us see that both objects change at the same moment.", "Video quay chậm giúp ta thấy cả hai vật thay đổi cùng lúc."],
        ["AI tracking tools are fast, but we must check them with physics.", "Công cụ theo dõi bằng AI rất nhanh, nhưng ta phải kiểm tra bằng vật lí."]
      ],
      hoiGV: [["How can a tracking tool make mistakes?", "Công cụ theo dõi tự động có thể sai như thế nào?", "Blurry frames, objects hidden, wrong scale or mass (hình mờ, vật bị che, sai thang đo hoặc khối lượng)."]],
      lenh: [["Post your group's explanation on Padlet tonight.", "Tối nay đăng lời giải thích của nhóm lên Padlet."]],
      tu: [["autotracker", "/ˈɔːtəʊˌtrækə(r)/", "chế độ theo dõi tự động"], ["dummy", "/ˈdʌmi/", "hình nộm"], ["reliable", "/rɪˈlaɪəbl/", "đáng tin cậy"]],
      meo: "Theo năng lực số (1.2.NC1b, 2.4.NC1a, 3.1.NC1a), mục tiêu AI và khung 3439 NLc, NLb của Phụ lục I/III. Bài 1 tiết nên trên lớp chỉ giới thiệu (3 phút) và làm câu đánh giá AI; phân tích video và Padlet giao về nhà. Không có mạng: giáo viên chiếu video tải sẵn, học sinh vẽ sơ đồ lực trên giấy. Câu trả lời “AI” trong câu hỏi là ví dụ do giáo viên soạn."
    },

    /* ===== 12. Vận dụng ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Vận dụng: bàn đạp xuất phát và chèo thuyền", en: "Starting blocks and rowing" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Câu 1.** Tìm hiểu tác dụng của bàn đạp mà vận động viên chạy cự li ngắn dùng khi xuất phát.", en: "**Question 1.** What do the starting blocks used by sprinters do?" } },
            { p: { vi: "→ Chân đạp mạnh vào bàn đạp về phía sau; bàn đạp (gắn chặt với mặt đất) đẩy lại vận động viên một lực lớn về phía trước, giúp xuất phát nhanh, không bị trượt chân.", en: "→ The feet push hard backwards on the blocks; the blocks (fixed to the ground) push the sprinter forwards with a large force, so the start is fast and the feet do not slip." } } ],
          [ { p: { vi: "**Câu 2.** Khi chèo thuyền, muốn thuyền tiến hoặc lùi phải làm thế nào?", en: "**Question 2.** When rowing, how do you make the boat go forwards or backwards?" } },
            { p: { vi: "→ Muốn tiến: đẩy mái chèo gạt nước **về phía sau**, nước đẩy mái chèo (và thuyền) về phía trước. Muốn lùi: gạt nước **về phía trước**.", en: "→ To go forwards, push the water **backwards** with the paddle; the water pushes the paddle (and the boat) forwards. To go backwards, push the water **forwards**." } } ]
        ] },
        { hoi: {
          cau: { vi: "Muốn thuyền tiến về phía trước, mái chèo phải gạt nước theo hướng nào?", en: "To move the boat forwards, which way must the paddle push the water?" },
          chon: [{ vi: "Về phía sau", en: "Backwards" }, { vi: "Về phía trước", en: "Forwards" }, { vi: "Thẳng xuống", en: "Straight down" }],
          dung: 0,
          giai: { vi: "Mái chèo đẩy nước về sau thì nước đẩy mái chèo về trước (định luật 3).", en: "The paddle pushes the water backwards, so the water pushes the paddle forwards (third law)." }
        } }
      ],
      giang: [
        ["Sprinters push back on the starting blocks. The blocks push them forward.", "Vận động viên đạp ra sau vào bàn đạp. Bàn đạp đẩy họ về phía trước."],
        ["To row forwards, push the water backwards.", "Muốn chèo thuyền tiến lên, hãy gạt nước về phía sau."]
      ],
      hoiGV: [["How does a swimmer move forwards?", "Người bơi tiến lên bằng cách nào?", "Hands and feet push the water backwards; the water pushes the swimmer forwards (đẩy nước về sau, nước đẩy người về trước)."]],
      lenh: [["Show the paddle movement with your arms.", "Diễn tả động tác chèo bằng tay."]],
      tu: [["starting blocks", "/ˈstɑːtɪŋ blɒks/", "bàn đạp xuất phát"], ["sprinter", "/ˈsprɪntə(r)/", "vận động viên chạy ngắn"], ["paddle", "/ˈpædl/", "mái chèo"], ["row", "/rəʊ/", "chèo thuyền"]],
      meo: "Theo PowerPoint của thầy, slide “VẬN DỤNG” Câu 1 (bàn đạp xuất phát) và Câu 2 (chèo thuyền tiến, lùi). PowerPoint không có đáp án – lời giải soạn theo định luật 3."
    },

    /* ---- Thêm: ôn tập ba định luật ---- */
    {
      them: true, phut: 6,
      hd: { vi: "Ôn tập · Review", en: "Review" },
      tieu: { vi: "Ôn tập chủ đề ba định luật Newton", en: "Review: Newton's three laws" },
      khoi: [
        { cot: [
          [ { p: { vi: "**BT1.** Quả bóng 0,50 kg nằm yên trên mặt đất. Cầu thủ đá bóng với lực 250 N; thời gian chân tác dụng vào bóng 0,020 s. Bóng bay đi với tốc độ bao nhiêu?", en: "**Problem 1.** A 0.50 kg ball is at rest. A player kicks it with 250 N for 0.020 s. How fast does it fly off?" } },
            { p: { vi: "a = F/m = 250 / 0,5 = 500 m/s²; v = at = 500 · 0,02 = **10 m/s**.", en: "a = F/m = 250 / 0.5 = 500 m/s²; v = at = 500 × 0.02 = **10 m/s**." } } ],
          [ { p: { vi: "**BT2.** Ô tô 1 tấn đang chạy 72 km/h thì hãm phanh, đi thêm 500 m rồi dừng. Chọn chiều dương là chiều chuyển động. Tính lực hãm.", en: "**Problem 2.** A 1-tonne car moving at 72 km/h brakes and stops after 500 m. Take the direction of motion as positive. Find the braking force." } },
            { p: { vi: "v₀ = 20 m/s; v² − v₀² = 2as ⇒ a = (0 − 400) / 1 000 = −0,4 m/s²; F = ma = 1 000 · (−0,4) = **−400 N** (ngược chiều chuyển động).", en: "v₀ = 20 m/s; v² − v₀² = 2as ⇒ a = (0 − 400) / 1 000 = −0.4 m/s²; F = ma = 1 000 × (−0.4) = **−400 N** (against the motion)." } } ]
        ] },
        { hoi: {
          cau: { vi: "Chọn câu phát biểu đúng.", en: "Choose the correct statement." },
          chon: [
            { vi: "Nếu không có lực tác dụng vào vật thì vật không chuyển động được.", en: "With no force on it, an object cannot move." },
            { vi: "Lực tác dụng luôn cùng hướng với hướng biến dạng.", en: "A force is always in the direction of the deformation." },
            { vi: "Vật luôn chuyển động theo hướng của lực tác dụng.", en: "An object always moves in the direction of the force." },
            { vi: "Nếu có hợp lực khác 0 tác dụng lên vật thì vận tốc của vật bị thay đổi.", en: "If a non-zero net force acts on an object, its velocity changes." }
          ],
          dung: 3,
          giai: { vi: "Hợp lực khác 0 ⇒ có gia tốc ⇒ vận tốc thay đổi (định luật 2). A sai theo định luật 1; C sai vì gia tốc, không phải vận tốc, cùng hướng lực.", en: "Non-zero net force ⇒ acceleration ⇒ the velocity changes (second law). A is wrong by the first law; C is wrong because the acceleration, not the velocity, is in the direction of the force." }
        } }
      ],
      giang: [
        ["Let's review all three of Newton's laws.", "Cùng ôn lại cả ba định luật Newton."],
        ["Remember to change kilometres per hour to metres per second first.", "Nhớ đổi km/h ra m/s trước."]
      ],
      hoiGV: [["What does the minus sign of the braking force mean?", "Dấu trừ của lực hãm có ý nghĩa gì?", "The force is opposite to the motion (lực ngược chiều chuyển động)."]],
      lenh: [["Do these at home if we run out of time.", "Nếu hết giờ, làm các bài này ở nhà."]],
      tu: [["braking force", "/ˈbreɪkɪŋ fɔːs/", "lực hãm"], ["review", "/rɪˈvjuː/", "ôn tập"]],
      meo: "Phần thêm – theo phần ôn tập chủ đề “Ba định luật Niu-tơn” trong PowerPoint của thầy (BT1, BT2 có lời giải; “Câu 6” – PowerPoint ghi phương án D “Nếu có lực tác dụng lên vật thì vận tốc của vật bị thay đổi”; ở đây sửa thành “hợp lực khác 0” cho chặt chẽ vì vật chịu các lực cân bằng thì vận tốc không đổi). Đã tính lại: 500 m/s², 10 m/s; −0,4 m/s², −400 N."
    },

    /* ===== 14. Hộp quà bí mật ===== */
    {
      phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Lực và phản lực có đặc điểm nào sau đây?", en: "Which is true of an action and its reaction?" },
              chon: ["cùng điểm đặt / act at the same point", "cân bằng nhau / balance each other", "xuất hiện và mất đi đồng thời / appear and disappear together", "cùng chiều / same direction"], dung: 2,
              dap: { vi: "Lực và phản lực xuất hiện và mất đi đồng thời.", en: "They appear and disappear together." } },
            { cau: { vi: "Viết biểu thức vectơ của định luật 3 Newton.", en: "Write Newton's third law as a vector equation." },
              dap: { vi: "F⃗_BA = −F⃗_AB.", en: "F⃗_BA = −F⃗_AB." } },
            { cau: { vi: "Người bước đi về phía trước nhờ lực nào?", en: "Which force moves a walking person forwards?" },
              chon: ["lực chân đẩy đất / the foot's push on the ground", "lực mặt đất đẩy chân / the ground's push on the foot", "trọng lực / weight"], dung: 1,
              dap: { vi: "Lực của mặt đất tác dụng lên chân (phản lực), hướng về phía trước.", en: "The ground's force on the foot (the reaction), forwards." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Vì sao lực và phản lực không triệt tiêu nhau?", en: "Why don't an action and its reaction cancel out?" },
              dap: { vi: "Vì chúng đặt vào hai vật khác nhau.", en: "Because they act on two different objects." } },
            { cau: { vi: "Hai bạn trên ván trượt đẩy nhau với lực 60 N. Bạn A 60 kg, bạn B 30 kg. Gia tốc mỗi bạn?", en: "Two friends on skateboards push each other with 60 N. A is 60 kg, B is 30 kg. Find each acceleration." },
              dap: { vi: "a_A = 60/60 = 1 m/s²; a_B = 60/30 = 2 m/s², ngược chiều nhau.", en: "a_A = 60/60 = 1 m/s²; a_B = 60/30 = 2 m/s², in opposite directions." } },
            { cau: { vi: "Đại lượng đặc trưng cho mức quán tính của vật là", en: "The quantity that measures an object's inertia is" },
              chon: ["trọng lượng / weight", "khối lượng / mass", "vận tốc / velocity", "lực / force"], dung: 1,
              dap: { vi: "Khối lượng.", en: "Mass." } }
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
      meo: "Hộp cuối là “Câu 7” trong phần ôn tập PowerPoint của thầy. Đã tính lại: 60/60 = 1; 60/30 = 2. Nếu còn ít thời gian, chỉ chơi 4 hộp."
    },

    /* ===== 15. Củng cố: ghép thẻ ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["action", "lực tác dụng"],
            ["reaction", "phản lực"],
            ["interaction", "sự tương tác"],
            ["line of action", "giá của lực"],
            ["point of action", "điểm đặt của lực"],
            ["recoil", "sự giật lùi"],
            ["equal and opposite", "trực đối"],
            ["balanced forces", "các lực cân bằng"]
          ]
        } }
      ],
      giang: [["Match the English words with their Vietnamese meanings.", "Ghép từ tiếng Anh với nghĩa tiếng Việt."]],
      hoiGV: [["Use “reaction” in a sentence.", "Đặt một câu có từ “reaction”.", "The reaction to my push on the wall is the wall's push on my hand."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"]],
      tu: [["match", "/mætʃ/", "ghép"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm."
    },

    /* ---- Thêm: đúng hay sai ---- */
    {
      them: true, phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Lực và phản lực luôn cùng loại.", en: "An action and its reaction are always the same type of force.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Lực và phản lực cân bằng nhau.", en: "An action and its reaction balance each other.", dung: false,
              giai: { vi: "Sai. Chúng đặt vào hai vật khác nhau nên không cân bằng.", en: "False. They act on different objects, so they do not balance." } },
            { vi: "Xe tải va chạm xe máy: lực xe tải tác dụng lên xe máy lớn hơn lực xe máy tác dụng lên xe tải.", en: "In a lorry–motorbike crash, the lorry's force on the motorbike is bigger than the motorbike's force on the lorry.", dung: false,
              giai: { vi: "Sai. Hai lực bằng nhau; xe máy có gia tốc lớn hơn vì khối lượng nhỏ hơn.", en: "False. The forces are equal; the motorbike accelerates more because its mass is smaller." } },
            { vi: "Trọng lực và phản lực của bàn lên quyển sách là cặp lực – phản lực.", en: "The weight of a book and the table's push on it are an action–reaction pair.", dung: false,
              giai: { vi: "Sai. Đó là hai lực cân bằng (cùng đặt vào quyển sách).", en: "False. They are balanced forces (both act on the book)." } },
            { vi: "Muốn chèo thuyền tiến lên, phải gạt nước về phía sau.", en: "To row forwards, you push the water backwards.", dung: true,
              giai: { vi: "Đúng (định luật 3).", en: "True (third law)." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["Show me your card.", "Giơ thẻ lên nào."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ."
    },

    /* ===== 17. Hệ thống hoá ba định luật ===== */
    {
      phut: 2,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Hệ thống hoá: Ba định luật Newton", en: "Putting it together: Newton's three laws" },
      khoi: [
        { bang: {
          dau: [{ vi: "Định luật", en: "Law" }, { vi: "Nội dung chính", en: "Main idea" }, { vi: "Công thức", en: "Formula" }, { vi: "Ví dụ", en: "Example" }],
          hang: [
            [{ vi: "1 – quán tính", en: "1 – inertia" }, { vi: "Không có lực hoặc hợp lực bằng 0: vật đứng yên tiếp tục đứng yên, đang chuyển động thì chuyển động thẳng đều.", en: "No force or zero net force: an object at rest stays at rest; a moving object keeps moving in a straight line at constant speed." }, { vi: "F⃗_hl = 0 ⇒ v⃗ không đổi", en: "F⃗_net = 0 ⇒ v⃗ constant" }, { vi: "Hành khách ngả người khi xe phanh gấp.", en: "Passengers lean forwards when a bus brakes hard." }],
            [{ vi: "2 – gia tốc", en: "2 – acceleration" }, { vi: "Gia tốc cùng hướng với lực, tỉ lệ thuận với độ lớn lực, tỉ lệ nghịch với khối lượng.", en: "Acceleration is in the direction of the force, proportional to the force and inversely proportional to the mass." }, { vi: "a⃗ = F⃗ / m", en: "a⃗ = F⃗ / m" }, { vi: "Xe chở nặng khó tăng tốc hơn.", en: "A loaded truck speeds up more slowly." }],
            [{ vi: "3 – tương tác", en: "3 – interaction" }, { vi: "Lực và phản lực cùng giá, cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau.", en: "Action and reaction: same line, same size, opposite directions, on two different objects." }, { vi: "F⃗_BA = −F⃗_AB", en: "F⃗_BA = −F⃗_AB" }, { vi: "Súng giật, tên lửa, đi bộ.", en: "Gun recoil, rockets, walking." }]
          ]
        } },
        { p: { vi: "Đây là khung cho sơ đồ tư duy em vẽ ở nhà: mỗi nhánh một định luật, thêm ứng dụng và lưu ý khi giải bài.", en: "This is the frame for your mind map at home: one branch for each law, then add uses and tips for solving problems." } }
      ],
      giang: [
        ["Let's put the three laws together.", "Cùng hệ thống hoá ba định luật."],
        ["The first law is about inertia, the second about acceleration, the third about interaction.", "Định luật 1 nói về quán tính, định luật 2 về gia tốc, định luật 3 về tương tác."]
      ],
      hoiGV: [["Which law explains why a rocket can move in space?", "Định luật nào giải thích vì sao tên lửa chuyển động được trong không gian?", "The third law: the rocket pushes gas out, the gas pushes the rocket (định luật 3)."]],
      lenh: [["Copy this table into your notebook.", "Chép bảng này vào vở."]],
      tu: [["inversely proportional", "/ɪnˈvɜːsli prəˈpɔːʃənl/", "tỉ lệ nghịch"], ["branch", "/brɑːntʃ/", "nhánh (sơ đồ tư duy)"]],
      meo: "Bài 16 là bài cuối của nhóm ba định luật Newton (PowerPoint của thầy có phần ôn tập chủ đề “Ba định luật Niu-tơn”). Bảng là khung cho sơ đồ tư duy về nhà theo phẩm chất “chăm chỉ” của Phụ lục I."
    },

    /* ===== 18. Tổng kết ===== */
    {
      phut: 1,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "**Định luật 3 Newton:** F⃗_BA = −F⃗_AB – cùng giá, cùng độ lớn, ngược chiều.", en: "**Newton's third law:** F⃗_BA = −F⃗_AB – same line, same size, opposite directions." },
          { vi: "Lực và phản lực: xuất hiện, mất đi đồng thời; cùng loại; đặt vào hai vật khác nhau nên không cân bằng.", en: "Action and reaction: appear and disappear together; same type; act on different objects, so they do not balance." },
          { vi: "Ba định luật Newton: (1) F⃗_hl = 0 ⇒ v⃗ không đổi; (2) F⃗ = m·a⃗; (3) F⃗_BA = −F⃗_AB.", en: "Newton's three laws: (1) net force 0 ⇒ v⃗ constant; (2) F⃗ = m·a⃗; (3) F⃗_BA = −F⃗_AB." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Vẽ sơ đồ tư duy “Ba định luật Newton” (phát biểu, công thức, ví dụ, ứng dụng).", en: "Draw a mind map “Newton's three laws” (statements, formulas, examples, uses)." },
          { vi: "Đăng lên Padlet của nhóm: giải thích súng giật hoặc cơ chế đi bộ, kèm sơ đồ lực vẽ bằng công cụ số.", en: "Post on your group's Padlet: explain gun recoil or walking, with a force diagram drawn with a digital tool." },
          { vi: "Làm các bài ôn tập ở slide 13 nếu chưa làm; đọc trước Bài 17. Trọng lực và lực căng.", en: "Do the review problems on slide 13 if not done; read Lesson 17. Weight and tension." }
        ] }
      ],
      giang: [
        ["Let's sum up. Forces always come in pairs.", "Cùng tổng kết. Lực luôn xuất hiện theo cặp."],
        ["Now you know all three of Newton's laws. Well done!", "Giờ các em đã biết cả ba định luật Newton. Tốt lắm!"],
        ["Thank you, class. See you next time!", "Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [["State the third law in one sentence.", "Phát biểu định luật 3 trong một câu.", "When A exerts a force on B, B exerts an equal and opposite force on A."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."]],
      tu: [["mind map", "/ˈmaɪnd mæp/", "sơ đồ tư duy"]],
      meo: "Sơ đồ tư duy ba định luật theo phẩm chất “chăm chỉ” của Phụ lục I; sơ đồ lực vẽ bằng công cụ số theo năng lực 3.1.NC1a. Tên Bài 17 theo SGK KNTT: “Trọng lực và lực căng” (trùng tên tệp PowerPoint Bài 17 của thầy)."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 17. Trọng lực và lực căng.", en: "See you in Lesson 17. Weight and tension." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
