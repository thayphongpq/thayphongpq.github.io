/* Bài giảng song ngữ – Vật lí 10 (Kết nối tri thức) – Bài 14. Định luật 1 Newton
   Nguồn:
   - PowerPoint ghi trong danh sách: "Bài 14 Định luật I Newton.pptx" (Google Drive, ~83 MB) – CHƯA ĐỌC ĐƯỢC:
     công cụ đọc trả về rỗng và tệp vượt giới hạn tải 10 MB → chưa đối chiếu được với tệp này.
   - Thay vào đó đã đọc phần chữ của tệp cùng bài trong Drive của thầy: "Bai 14 - Dinh luat I Newton.pptx"
     (khởi động tàu Voyager; I. Lực và chuyển động – Aristotle, thí nghiệm Galilei; II. Định luật I Newton, ý nghĩa
     (quả cầu treo, người trượt ván); III. Quán tính – thí nghiệm xe lăn trên mặt phẳng nghiêng, hành khách trên ô tô,
     thắt dây an toàn, tra đầu búa, tai nạn do quán tính – cuộn thép). Tiến trình bài giảng bám theo tệp này và SGK.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 12, 13;
     năng lực số 1.1.NC1b, 2.4.NC1a, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLa, NLb.
   - Trang bài học bai/vl10-b14-dinh-luat-1-newton.json (tên tiếng Anh của bài, ví dụ ô tô 2 000 N, quả cầu 0,5 kg).
   Hình: dùng lại ../bai/hinh/vl10-b14-thi-nghiem-galilei.svg, ../bai/hinh/vl10-b14-quan-tinh-xe-buyt.svg;
   hình mới tự vẽ trong thư mục vl10-bai14/ (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Đối chiếu với PowerPoint 83 MB của thầy (chưa đọc được), nhất là phần khởi động và các câu hỏi luyện tập.
   - Slide AI (phanh khẩn cấp tự động): thời gian phản ứng 1 s / 0,2 s và gia tốc phanh 5 m/s² là SỐ LIỆU GIẢ ĐỊNH để minh hoạ.
   - Khởi động Voyager: chỉ giữ các ý chắc chắn (phóng năm 1977 từ Florida, Mỹ; đã bay ra khỏi vùng gió Mặt Trời). */
window.BAI_GIANG = {
  ma: "vl10-bai14",
  tomTat: "../#/bai/bai-14-dinh-luat-1-newton",
  tieuDe: { vi: "Bài 14. Định luật 1 Newton", en: "Lesson 14. Newton's first law" },

  slides: [
    /* ===== 1. Bìa ===== */
    {
      bia: true,
      hd: { vi: "Chương III. Động lực học", en: "Chapter 3. Dynamics" },
      tieu: { vi: "Bài 14. Định luật 1 Newton", en: "Lesson 14. Newton's first law" },
      khoi: [
        { p: { vi: "Vật lí 10 · Kết nối tri thức", en: "Physics 10 · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết · Tuần 12, 13 (theo kế hoạch giáo dục)", en: "Time: 2 periods · Weeks 12 and 13 (teaching plan)" } }
      ],
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start Lesson 14: Newton's first law.", "Hôm nay chúng ta học Bài 14: Định luật 1 Newton."],
        ["Do we need a force to keep something moving? Let's find out.", "Có cần lực để giữ cho một vật tiếp tục chuyển động không? Cùng tìm hiểu nhé."]
      ],
      lenh: [
        ["Open your textbooks to Lesson 14, please.", "Các em mở sách đến Bài 14."],
        ["Take out your notebooks.", "Các em lấy vở ra."]
      ],
      tu: [["dynamics", "/daɪˈnæmɪks/", "động lực học"], ["law", "/lɔː/", "định luật"], ["force", "/fɔːs/", "lực"]],
      meo: "Bài 2 tiết (Phụ lục III: tuần 12, 13). Tiết 1: khởi động (tàu Voyager), I. Lực và chuyển động (Aristotle, thí nghiệm Galilei), II. Định luật 1 Newton và ý nghĩa, ví dụ lực cân bằng (slide 1–9). Tiết 2: III. Quán tính (khái niệm, thí nghiệm xe lăn, hành khách trên xe, khối lượng và mức quán tính), ứng dụng, an toàn giao thông, hoạt động năng lực số/AI, trò chơi, củng cố (slide 10–22). PowerPoint 83 MB trong danh sách chưa đọc được; tiến trình theo tệp “Bai 14 - Dinh luat I Newton.pptx” của thầy và SGK."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học này, em sẽ…", en: "After this lesson, you will…" },
      khoi: [
        { p: { vi: "**Kiến thức**", en: "**Knowledge**" } },
        { ds: [
          { vi: "Phát biểu được định luật 1 Newton (định luật quán tính).", en: "State Newton's first law (the law of inertia)." },
          { vi: "Nêu được ý nghĩa của định luật: vật luôn có xu hướng duy trì trạng thái đứng yên hoặc chuyển động ban đầu.", en: "Explain what the law means: an object always tends to keep its state of rest or motion." },
          { vi: "Hiểu khái niệm quán tính; lấy được ví dụ về quán tính trong đời sống.", en: "Understand inertia and give everyday examples of it." }
        ], so: true },
        { p: { vi: "**Năng lực**: giải thích vì sao vật chịu các lực cân bằng thì đứng yên hoặc chuyển động thẳng đều; dùng mối liên hệ khối lượng – mức quán tính để giải thích hiện tượng (vật nặng khó thay đổi vận tốc hơn); đề xuất biện pháp phòng tránh tai nạn giao thông do quán tính (thắt dây an toàn, giữ khoảng cách).", en: "**Skills**: explain why an object under balanced forces stays at rest or moves at constant velocity; use the link between mass and inertia (a heavy object is harder to speed up or slow down); suggest ways to prevent road accidents caused by inertia (seat belts, safe distance)." } },
        { p: { vi: "**Phẩm chất**: hứng thú tìm hiểu quy luật chuyển động quanh mình; tư duy logic, liên hệ lí thuyết với kĩ thuật và đời sống.", en: "**Attitudes**: be curious about how things move; think logically and link theory to technology and daily life." } }
      ],
      giang: [
        ["Here are our objectives for today.", "Đây là mục tiêu của bài hôm nay."],
        ["We will learn Newton's first law and a new idea: inertia.", "Chúng ta học định luật 1 Newton và một khái niệm mới: quán tính."],
        ["We will also learn how inertia is linked to road safety.", "Chúng ta cũng tìm hiểu quán tính liên quan thế nào đến an toàn giao thông."]
      ],
      hoiGV: [["Why do we wear seat belts in a car? Make a guess.", "Vì sao phải thắt dây an toàn khi ngồi ô tô? Em thử đoán.", "To stop us from moving forward when the car stops suddenly – we will explain it with inertia (quán tính)."]],
      lenh: [["Read the objectives after me.", "Đọc mục tiêu theo thầy/cô."]],
      tu: [["inertia", "/ɪˈnɜːʃə/", "quán tính"], ["state of rest", "/steɪt əv rest/", "trạng thái đứng yên"], ["road safety", "/rəʊd ˈseɪfti/", "an toàn giao thông"]],
      meo: "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Đọc lướt; cuối bài quay lại kiểm tra."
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
            [{ vi: "1.1.NC1b", en: "1.1.NC1b" }, { vi: "Tìm kiếm, lọc thông tin: dùng kĩ thuật tìm kiếm để tìm video mô phỏng va chạm giao thông và vai trò của quán tính.", en: "Search and filter: use search skills to find simulation videos of road crashes and the role of inertia." }],
            [{ vi: "2.4.NC1a", en: "2.4.NC1a" }, { vi: "Hợp tác qua công nghệ số: dùng Google Docs hoặc Padlet để cùng nhóm xây dựng biện pháp phòng tránh tai nạn do quán tính.", en: "Work together online: use Google Docs or Padlet to build ways to prevent accidents caused by inertia." }],
            [{ vi: "3.1.NC1b", en: "3.1.NC1b" }, { vi: "Phát triển nội dung số: thiết kế infographic hoặc video ngắn tuyên truyền thắt dây an toàn, giữ khoảng cách.", en: "Create digital content: design an infographic or a short video about seat belts and safe distance." }],
            [{ vi: "AI · NLa", en: "AI · NLa" }, { vi: "Phân tích ảnh hưởng của hệ thống phanh tự động (tích hợp AI) đến an toàn; AI ra quyết định dựa trên dữ liệu cảm biến chuyển động.", en: "Analyse how automatic braking systems (with AI) affect safety; the AI decides using data from motion sensors." }],
            [{ vi: "NLb", en: "NLb" }, { vi: "Trách nhiệm của con người khi vận hành, thiết kế hệ thống tự hành; không phó mặc hoàn toàn cho công nghệ.", en: "People stay responsible when they drive or design self-driving systems; never leave everything to technology." }]
          ]
        } }
      ],
      giang: [
        ["In this lesson, we also use digital tools and learn about AI in cars.", "Trong bài này, chúng ta còn dùng công cụ số và tìm hiểu AI trên ô tô."],
        ["AI can help a car brake earlier. But people must stay in control.", "AI có thể giúp xe phanh sớm hơn. Nhưng con người phải luôn giữ quyền kiểm soát."]
      ],
      hoiGV: [["Have you ever used Padlet or Google Docs to work in a group?", "Em đã từng dùng Padlet hoặc Google Docs để làm việc nhóm chưa?", "Yes/No – free answer (học sinh tự trả lời)."]],
      tu: [["infographic", "/ˌɪnfəʊˈɡræfɪk/", "đồ hoạ thông tin"], ["sensor", "/ˈsensə(r)/", "cảm biến"], ["responsibility", "/rɪˌspɒnsəˈbɪləti/", "trách nhiệm"]],
      meo: "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLa, NLb). Các năng lực này được thực hiện ở slide 16 (dự án nhóm: tìm video, Padlet/Google Docs, infographic) và slide 17 (phanh khẩn cấp tự động, trách nhiệm của con người)."
    },

    /* ===== 4. Khởi động ===== */
    {
      phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Tàu Voyager bay mãi nhờ đâu?", en: "What keeps Voyager moving?" },
      khoi: [
        { p: { vi: "Hai tàu thăm dò Voyager được phóng lên năm 1977 từ Florida (Mỹ) để thăm dò các hành tinh ở xa Trái Đất. Ngày nay cả hai đã bay ra khỏi vùng chịu ảnh hưởng của gió Mặt Trời và vẫn tiếp tục bay ra xa, dù động cơ không đẩy tàu liên tục.", en: "The two Voyager space probes were launched in 1977 from Florida (USA) to explore distant planets. Today both have left the region of the solar wind and they keep flying away, although their engines do not push them all the time." } },
        { hoi: {
          cau: { vi: "Theo em, vì sao tàu vẫn tiếp tục chuyển động mà không cần động cơ đẩy liên tục?", en: "Why does the probe keep moving without a constant push from its engines?" },
          chon: [
            { vi: "Trong vũ trụ gần như không có lực cản, tàu tự giữ chuyển động của nó", en: "There is almost no drag in space, so the probe keeps its motion by itself" },
            { vi: "Vì có một lực đẩy bí ẩn trong vũ trụ", en: "A mysterious force in space pushes it" },
            { vi: "Vì vật chuyển động luôn cần lực để duy trì chuyển động", en: "Because a moving object always needs a force to keep moving" }
          ],
          dung: 0,
          giai: { vi: "Không cần lực để duy trì chuyển động. Hôm nay ta sẽ học vì sao: định luật 1 Newton và quán tính.", en: "No force is needed to keep an object moving. Today we learn why: Newton's first law and inertia." }
        } }
      ],
      giang: [
        ["Look at this story. Voyager was launched in 1977.", "Hãy xem câu chuyện này. Tàu Voyager được phóng năm 1977."],
        ["Its engines do not push it all the time, but it is still flying away from the Sun.", "Động cơ không đẩy tàu liên tục, nhưng tàu vẫn đang bay ra xa Mặt Trời."],
        ["What keeps it moving? Discuss with your partner.", "Điều gì giữ cho tàu chuyển động? Thảo luận với bạn bên cạnh."]
      ],
      hoiGV: [
        ["On Earth, a ball rolling on the floor stops. Why?", "Trên Trái Đất, quả bóng lăn trên sàn sẽ dừng lại. Vì sao?", "Because of friction and air resistance (vì ma sát và lực cản không khí)."],
        ["Is there friction in space?", "Trong vũ trụ có ma sát không?", "Almost none (gần như không)."]
      ],
      lenh: [["Discuss with your partner for one minute.", "Thảo luận với bạn bên cạnh trong một phút."]],
      tu: [["space probe", "/speɪs prəʊb/", "tàu thăm dò vũ trụ"], ["launch", "/lɔːntʃ/", "phóng (tàu)"], ["drag", "/dræɡ/", "lực cản"]],
      meo: "Theo PowerPoint của thầy (tệp “Bai 14 - Dinh luat I Newton.pptx”), slide “Khởi động” về tàu Voyager. Không cần đáp án đúng ngay; ghi các ý kiến lên bảng, cuối tiết 1 quay lại giải thích bằng định luật 1 Newton. Lưu ý: ở xa, lực hút của Mặt Trời rất nhỏ nhưng vẫn có; câu hỏi chỉ nhằm gợi ý “không cần lực để duy trì chuyển động”."
    },

    /* ===== 5. Lực và chuyển động: Aristotle ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 1 · I. Lực và chuyển động", en: "Period 1 · I. Force and motion" },
      tieu: { vi: "Có cần lực để duy trì chuyển động không?", en: "Do we need a force to keep something moving?" },
      khoi: [
        { p: { vi: "Một quyển sách nằm yên trên mặt bàn. Ta phải đẩy thì nó mới dịch chuyển; ngừng đẩy thì nó dừng lại.", en: "A book is at rest on a table. We must push it to make it move; when we stop pushing, it stops." } },
        { ghiNho: [
          { vi: "**Quan niệm của Aristotle** (384 – 322 TCN): muốn duy trì chuyển động của một vật thì phải có lực tác dụng lên nó; hết lực, vật dừng lại.", en: "**Aristotle's idea** (384 – 322 BC): to keep an object moving, a force must act on it; with no force, it stops." },
          { vi: "Quan niệm này có vẻ đúng với kinh nghiệm hằng ngày vì khi đó người ta chưa biết đến **ma sát**.", en: "This idea seems right in daily life because people did not know about **friction** then." }
        ] },
        { hoi: {
          cau: { vi: "Đẩy quyển sách rồi buông tay, sách trượt chậm dần rồi dừng. Nguyên nhân làm sách dừng lại là gì?", en: "You push a book and let go. It slows down and stops. What makes it stop?" },
          chon: [{ vi: "Lực ma sát của mặt bàn", en: "Friction from the table" }, { vi: "Không còn lực đẩy của tay", en: "There is no push from the hand" }, { vi: "Trọng lực của sách", en: "The weight of the book" }],
          dung: 0,
          giai: { vi: "Ma sát cản trở chuyển động và làm sách chậm dần. Nếu không có ma sát, sách sẽ không tự dừng.", en: "Friction acts against the motion and slows the book down. Without friction, the book would not stop by itself." }
        } }
      ],
      giang: [
        ["Imagine you live in the time of Aristotle. Nobody knows about friction.", "Hãy tưởng tượng em sống ở thời Aristotle. Chưa ai biết đến ma sát."],
        ["You push a book, it moves. You stop pushing, it stops.", "Em đẩy quyển sách, nó chuyển động. Em ngừng đẩy, nó dừng lại."],
        ["So Aristotle said: no force, no motion. Was he right?", "Vì vậy Aristotle cho rằng: không có lực thì không có chuyển động. Ông ấy đúng không?"]
      ],
      hoiGV: [["If you were Aristotle, how would you answer the question on the slide?", "Nếu em là Aristotle, em sẽ trả lời câu hỏi trên slide thế nào?", "A force is needed to keep the motion (cần lực để duy trì chuyển động)."]],
      lenh: [["Push your pen across the desk and watch it.", "Đẩy chiếc bút trượt trên bàn và quan sát."]],
      tu: [["friction", "/ˈfrɪkʃn/", "ma sát"], ["philosopher", "/fəˈlɒsəfə(r)/", "nhà triết học"], ["keep moving", "/kiːp ˈmuːvɪŋ/", "tiếp tục chuyển động"]],
      meo: "Theo PowerPoint của thầy, mục “I. Lực và chuyển động” (quyển sách trên bàn; đặt mình vào thời Aristotle 384–322 TCN). Cho học sinh làm ngay: đẩy bút trên bàn → trực giác giống Aristotle; câu hỏi trắc nghiệm dẫn tới vai trò của ma sát."
    },

    /* ===== 6. Thí nghiệm Galilei ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · I. Lực và chuyển động", en: "Period 1 · I. Force and motion" },
      tieu: { vi: "Thí nghiệm của Galilei", en: "Galileo's experiment" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b14-thi-nghiem-galilei.svg", w: 520, h: 400, alt: "Thí nghiệm hai máng nghiêng của Galilei",
              chu: { vi: "Thí nghiệm lí tưởng của Galilei với hai máng nghiêng.", en: "Galileo's ideal experiment with two ramps." } } ],
          [ { ds: [
              { vi: "Thả bi lăn xuống máng 1 → bi lăn lên máng 2 đến độ cao **thấp hơn một chút** so với ban đầu (do ma sát).", en: "Release a ball on ramp 1 → it rolls up ramp 2 to a height **a little lower** than the start (because of friction)." },
              { vi: "Giảm độ nghiêng của máng 2 → bi lăn được **xa hơn** trên máng 2.", en: "Make ramp 2 less steep → the ball rolls **further** along ramp 2." },
              { vi: "Galilei tiên đoán: không có ma sát và máng 2 **nằm ngang** → bi lăn **mãi mãi với vận tốc không đổi**.", en: "Galileo predicted: with no friction and ramp 2 **horizontal**, the ball rolls **for ever at constant velocity**." }
            ], so: true },
            { ghiNho: [{ vi: "Không cần lực để duy trì chuyển động. Ma sát làm vật chậm dần rồi dừng.", en: "No force is needed to keep an object moving. Friction slows it down and stops it." }] } ]
        ] },
        { hoi: {
          cau: { vi: "Vì sao bi không lên được đúng độ cao ban đầu trên máng 2?", en: "Why does the ball not reach exactly its starting height on ramp 2?" },
          chon: [{ vi: "Vì có ma sát", en: "Because of friction" }, { vi: "Vì máng 2 quá dốc", en: "Because ramp 2 is too steep" }, { vi: "Vì bi quá nặng", en: "Because the ball is too heavy" }],
          dung: 0,
          giai: { vi: "Galilei cho rằng ma sát làm bi mất một phần chuyển động, nên bi lên thấp hơn độ cao ban đầu.", en: "Galileo said friction takes away part of the motion, so the ball rises a little lower." }
        } }
      ],
      giang: [
        ["Galileo used two smooth ramps and a ball.", "Galilei dùng hai máng nghiêng trơn và một hòn bi."],
        ["The less steep the second ramp, the further the ball rolls.", "Máng thứ hai càng thoải, bi lăn càng xa."],
        ["If the second ramp is flat and there is no friction, the ball never stops.", "Nếu máng thứ hai nằm ngang và không có ma sát, bi không bao giờ dừng."]
      ],
      hoiGV: [
        ["What happens to the ball when ramp 2 becomes flat?", "Bi sẽ thế nào khi máng 2 nằm ngang?", "It rolls for ever at constant velocity (lăn mãi với vận tốc không đổi)."],
        ["Can we remove friction completely in real life?", "Trong thực tế có loại bỏ hoàn toàn ma sát được không?", "No – that is why it is an ideal experiment (không, nên gọi là thí nghiệm lí tưởng)."]
      ],
      lenh: [["Look at the picture and describe it in three steps.", "Nhìn hình và mô tả theo ba bước."]],
      tu: [["ramp", "/ræmp/", "máng nghiêng"], ["ideal experiment", "/aɪˈdiːəl ɪkˈsperɪmənt/", "thí nghiệm lí tưởng"], ["constant velocity", "/ˈkɒnstənt vəˈlɒsəti/", "vận tốc không đổi"]],
      meo: "Theo PowerPoint của thầy, slide “Galilei bố trí thí nghiệm như Hình” (Galilei 1564–1642; bi lên máng 2 thấp hơn độ cao ban đầu vì ma sát; máng 2 nằm ngang → lăn mãi). Hình dùng lại từ trang bài học (vẽ trường hợp lí tưởng không ma sát: bi lên đúng độ cao h) – nói rõ cho học sinh sự khác nhau giữa thực tế và lí tưởng."
    },

    /* ===== 7. Định luật 1 Newton ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · II. Định luật 1 Newton", en: "Period 1 · II. Newton's first law" },
      tieu: { vi: "Phát biểu định luật 1 Newton", en: "Newton's first law" },
      khoi: [
        { p: { vi: "Năm 1687, Isaac Newton (1642 – 1727) khái quát kết quả nghiên cứu của mình và phát triển ý tưởng của Galilei thành định luật 1 Newton (trong cuốn “Các nguyên lí toán học của triết học tự nhiên”).", en: "In 1687, Isaac Newton (1642 – 1727) developed Galileo's ideas into his first law (in the book “Mathematical Principles of Natural Philosophy”)." } },
        { ghiNho: [
          { vi: "**Định luật 1 Newton:** Nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không, thì vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ tiếp tục chuyển động thẳng đều.", en: "**Newton's first law:** If no force acts on an object, or the net force on it is zero, an object at rest stays at rest, and a moving object keeps moving in a straight line at constant speed." },
          { vi: "Viết gọn: **F⃗_hl = 0⃗ ⇔ v⃗ không đổi** (cả độ lớn và hướng).", en: "In short: **net force F⃗ = 0⃗ ⇔ v⃗ is constant** (both size and direction)." }
        ] },
        { hoi: {
          cau: { vi: "Một vật đang chuyển động với vận tốc 3 m/s. Nếu bỗng nhiên các lực tác dụng lên nó mất đi thì", en: "An object is moving at 3 m/s. If all the forces on it suddenly disappear, then" },
          chon: [
            { vi: "vật dừng lại ngay", en: "it stops at once" },
            { vi: "vật đổi hướng chuyển động", en: "it changes direction" },
            { vi: "vật chuyển động chậm dần rồi mới dừng lại", en: "it slows down and then stops" },
            { vi: "vật tiếp tục chuyển động theo hướng cũ với vận tốc 3 m/s", en: "it keeps moving in the same direction at 3 m/s" }
          ],
          dung: 3,
          giai: { vi: "Hợp lực bằng 0 → vật giữ nguyên vận tốc: chuyển động thẳng đều với 3 m/s.", en: "Net force is zero → the velocity does not change: it keeps moving in a straight line at 3 m/s." }
        } }
      ],
      giang: [
        ["Newton's first law has two parts.", "Định luật 1 Newton có hai phần."],
        ["If the net force is zero, an object at rest stays at rest.", "Nếu hợp lực bằng không, vật đang đứng yên tiếp tục đứng yên."],
        ["And a moving object keeps moving in a straight line at constant speed.", "Và vật đang chuyển động tiếp tục chuyển động thẳng đều."]
      ],
      hoiGV: [
        ["What does “net force” mean?", "“Hợp lực” nghĩa là gì?", "The sum of all the forces on the object (tổng các lực tác dụng lên vật – Bài 13)."],
        ["Say the law in English with your partner.", "Cùng bạn nói lại định luật bằng tiếng Anh.", "If the net force is zero, an object at rest stays at rest and a moving object moves at constant velocity."]
      ],
      lenh: [["Copy the law into your notebook.", "Chép định luật vào vở."], ["Read it aloud together.", "Cả lớp đọc to cùng nhau."]],
      tu: [["net force", "/net fɔːs/", "hợp lực"], ["at rest", "/ət rest/", "đứng yên"], ["uniform motion in a straight line", "/ˈjuːnɪfɔːm ˈməʊʃn ɪn ə streɪt laɪn/", "chuyển động thẳng đều"]],
      meo: "Theo PowerPoint của thầy, mục “II. Định luật I Newton” (1687, Newton 1642–1727, cuốn Principia). Câu trắc nghiệm lấy từ PowerPoint Bài 16 của thầy (phần ôn tập “Câu 1”). Lưu ý cách viết “thẳng đều” = straight line at constant speed = constant velocity."
    },

    /* ===== 8. Ý nghĩa ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 1 · II. Định luật 1 Newton", en: "Period 1 · II. Newton's first law" },
      tieu: { vi: "Ý nghĩa của định luật 1 Newton", en: "What the first law means" },
      khoi: [
        { cot: [
          [ { hinh: "vl10-bai14/luc-can-bang.svg", w: 800, h: 380, alt: "Quả cầu treo chịu lực căng và trọng lực cân bằng; vật trượt trên mặt băng nhẵn chịu phản lực và trọng lực cân bằng",
              chu: { vi: "Hợp lực bằng 0: vật đứng yên hoặc chuyển động thẳng đều.", en: "Net force zero: the object stays at rest or moves at constant velocity." } } ],
          [ { ghiNho: [
              { vi: "Lực **không phải** là nguyên nhân gây ra (duy trì) chuyển động, mà là nguyên nhân làm **thay đổi vận tốc** của vật.", en: "A force is **not** the cause of motion; it is the cause of a **change in velocity**." }
            ] },
            { ds: [
              { vi: "a) Quả cầu treo đứng yên: lực căng T⃗ cân bằng trọng lực P⃗.", en: "a) The hanging ball stays at rest: the tension T⃗ balances the weight P⃗." },
              { vi: "b) Người trượt ván (vật trượt trên băng) giữ nguyên vận tốc: trọng lực cân bằng phản lực, ma sát gần như bằng 0.", en: "b) A skateboarder (a puck on ice) keeps the same velocity: weight balances the normal force, and friction is almost zero." }
            ] } ]
        ] },
        { hoi: {
          cau: { vi: "Một vật đang nằm yên trên mặt bàn nằm ngang. Vì sao có thể khẳng định bàn đã tác dụng một lực lên vật?", en: "A book lies at rest on a horizontal table. Why can we say that the table pushes on it?" },
          chon: [
            { vi: "Vì vật chịu trọng lực mà vẫn đứng yên, phải có lực của bàn cân bằng với trọng lực", en: "The book has weight but stays at rest, so a force from the table must balance its weight" },
            { vi: "Vì bàn cứng hơn vật", en: "Because the table is harder than the book" },
            { vi: "Vì vật không có trọng lượng khi nằm trên bàn", en: "Because the book has no weight on the table" }
          ],
          dung: 0,
          giai: { vi: "Theo định luật 1: vật đứng yên ⇒ hợp lực bằng 0 ⇒ phản lực N⃗ của bàn cân bằng trọng lực P⃗.", en: "By the first law: at rest ⇒ net force zero ⇒ the normal force N⃗ from the table balances the weight P⃗." }
        } }
      ],
      giang: [
        ["Look at the hanging ball. Two forces act on it, and they balance.", "Nhìn quả cầu treo. Có hai lực tác dụng lên nó và chúng cân bằng nhau."],
        ["The net force is zero, so the ball stays at rest.", "Hợp lực bằng không nên quả cầu đứng yên."],
        ["Remember: a force changes velocity. It does not keep motion going.", "Hãy nhớ: lực làm thay đổi vận tốc. Lực không phải để duy trì chuyển động."]
      ],
      hoiGV: [
        ["What do we need to start, speed up, slow down or turn an object?", "Cần gì để làm một vật bắt đầu chuyển động, nhanh lên, chậm lại hay đổi hướng?", "A net force that is not zero (hợp lực khác 0)."],
        ["Why can a skateboarder keep the same velocity?", "Vì sao người trượt ván có thể giữ nguyên vận tốc?", "The forces on the skateboarder are balanced and friction is very small (các lực cân bằng, ma sát rất nhỏ)."]
      ],
      lenh: [["Draw the forces on the ball in your notebook.", "Vẽ các lực tác dụng lên quả cầu vào vở."]],
      tu: [["balanced forces", "/ˈbælənst ˈfɔːsɪz/", "các lực cân bằng"], ["tension", "/ˈtenʃn/", "lực căng"], ["weight", "/weɪt/", "trọng lượng, trọng lực"], ["normal force", "/ˈnɔːml fɔːs/", "phản lực (vuông góc)"]],
      meo: "Theo PowerPoint của thầy, mục “Ý nghĩa của định luật I Newton” (quả cầu treo, người trượt ván; “lực không phải là nguyên nhân gây ra chuyển động…”) và câu hỏi “vật nằm yên trên mặt bàn…”. Đây là năng lực của Phụ lục I: giải thích vật chịu lực cân bằng thì đứng yên hoặc chuyển động thẳng đều. Hình b vẽ vật trượt trên băng thay cho người trượt ván để dễ biểu diễn lực."
    },

    /* ===== 9. Ví dụ lực cân bằng ===== */
    {
      phut: 7,
      hd: { vi: "Tiết 1 · II. Định luật 1 Newton", en: "Period 1 · II. Newton's first law" },
      tieu: { vi: "Ví dụ: Vận dụng định luật 1 Newton", en: "Examples: using the first law" },
      khoi: [
        { cot: [
          [ { p: { vi: "**Ví dụ 1.** Một ô tô chạy thẳng đều trên đường nằm ngang. Lực kéo của động cơ là 2 000 N. a) Tính tổng lực cản tác dụng lên xe. b) Nếu lực kéo tăng lên 2 500 N, lực cản không đổi, xe còn chuyển động thẳng đều không?", en: "**Example 1.** A car moves at constant velocity on a flat road. The driving force is 2 000 N. a) Find the total resistive force. b) If the driving force rises to 2 500 N and the resistance stays the same, does the car still move at constant velocity?" } },
            { ds: [
              { vi: "a) Thẳng đều ⇒ hợp lực = 0 ⇒ **F_c = F_k = 2 000 N**, ngược chiều chuyển động.", en: "a) Constant velocity ⇒ net force = 0 ⇒ **resistance = 2 000 N**, opposite to the motion." },
              { vi: "b) Hợp lực = 2 500 − 2 000 = **500 N** ≠ 0, hướng về phía trước ⇒ xe **chạy nhanh dần**, không còn thẳng đều.", en: "b) Net force = 2 500 − 2 000 = **500 N** ≠ 0, forwards ⇒ the car **speeds up**; it no longer moves at constant velocity." }
            ] } ],
          [ { p: { vi: "**Ví dụ 2.** Quả cầu khối lượng 0,5 kg treo vào sợi dây, đứng yên. Lấy g = 10 m/s². a) Tính lực căng của dây. b) Dây đột ngột đứt, quả cầu chuyển động thế nào?", en: "**Example 2.** A 0.5 kg ball hangs at rest on a string. Take g = 10 m/s². a) Find the tension in the string. b) The string suddenly breaks. How does the ball move?" } },
            { ds: [
              { vi: "a) Đứng yên ⇒ **T = P = mg = 0,5 · 10 = 5 N**, hướng lên.", en: "a) At rest ⇒ **T = P = mg = 0.5 × 10 = 5 N**, upwards." },
              { vi: "b) Chỉ còn trọng lực (hợp lực ≠ 0) ⇒ quả cầu **rơi tự do** xuống.", en: "b) Only the weight acts (net force ≠ 0) ⇒ the ball **falls freely**." }
            ] } ]
        ] },
        { hoi: {
          cau: { vi: "Một máy bay bay thẳng đều ở độ cao không đổi. Hợp lực tác dụng lên máy bay", en: "A plane flies in a straight line at constant speed and height. The net force on the plane is" },
          chon: [{ vi: "bằng 0", en: "zero" }, { vi: "hướng về phía trước", en: "forwards" }, { vi: "hướng xuống dưới", en: "downwards" }],
          dung: 0,
          giai: { vi: "Vận tốc không đổi ⇒ theo định luật 1, hợp lực bằng 0 (lực đẩy cân bằng lực cản, lực nâng cân bằng trọng lực).", en: "Constant velocity ⇒ by the first law, the net force is zero (thrust balances drag, lift balances weight)." }
        } }
      ],
      giang: [
        ["The car moves at constant velocity, so the forces are balanced.", "Ô tô chuyển động thẳng đều nên các lực cân bằng."],
        ["The resistance is two thousand newtons, the same as the driving force.", "Lực cản bằng 2 000 N, bằng lực kéo."],
        ["If the driving force is bigger, the net force is not zero, so the car speeds up.", "Nếu lực kéo lớn hơn, hợp lực khác 0 nên xe chạy nhanh dần."]
      ],
      hoiGV: [
        ["When the string breaks, why does the ball fall?", "Khi dây đứt, vì sao quả cầu rơi?", "The tension disappears; the weight is not balanced any more (lực căng mất, trọng lực không còn bị cân bằng)."],
        ["Now, can you answer the Voyager question?", "Bây giờ em trả lời được câu hỏi về tàu Voyager chưa?", "It keeps moving because almost no force acts against it (gần như không có lực cản nên tàu giữ nguyên chuyển động)."]
      ],
      lenh: [["Work in pairs: one does Example 1, the other does Example 2.", "Làm theo cặp: một bạn làm ví dụ 1, một bạn làm ví dụ 2."]],
      tu: [["driving force", "/ˈdraɪvɪŋ fɔːs/", "lực kéo (động cơ)"], ["resistive force", "/rɪˈzɪstɪv fɔːs/", "lực cản"], ["string", "/strɪŋ/", "sợi dây"]],
      meo: "Ví dụ 1, 2 lấy từ trang bài học vl10-b14 (đã tính lại: 2 500 − 2 000 = 500 N; 0,5 · 10 = 5 N). Kết thúc tiết 1: quay lại câu hỏi khởi động về tàu Voyager. Giao về nhà: học thuộc định luật, đọc trước mục III. Quán tính."
    },

    /* ===== 10. Quán tính ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Quán tính", en: "Period 2 · III. Inertia" },
      tieu: { vi: "1. Quán tính là gì?", en: "1. What is inertia?" },
      khoi: [
        { ghiNho: [
          { vi: "**Quán tính** là tính chất của mọi vật có xu hướng **bảo toàn vận tốc** cả về hướng và độ lớn (bảo toàn trạng thái đứng yên hay chuyển động).", en: "**Inertia** is the property of every object to tend to **keep its velocity**, both its size and its direction (to keep its state of rest or motion)." },
          { vi: "Do có quán tính, vận tốc của vật không thể thay đổi tức thời. Định luật 1 Newton còn gọi là **định luật quán tính**; chuyển động thẳng đều gọi là **chuyển động theo quán tính**.", en: "Because of inertia, an object's velocity cannot change instantly. Newton's first law is also called **the law of inertia**; uniform straight-line motion is **motion by inertia**." }
        ] },
        { ds: [
          { vi: "Xu hướng **giữ trạng thái đứng yên**: kéo nhanh tờ giấy dưới cốc nước, cốc gần như vẫn đứng yên.", en: "Tendency to **stay at rest**: pull a sheet of paper quickly from under a glass of water – the glass almost stays where it is." },
          { vi: "Xu hướng **giữ trạng thái chuyển động**: khi va chạm, tay đua mô tô do có quán tính nên tiếp tục lao về phía trước.", en: "Tendency to **keep moving**: in a crash, a motorbike racer keeps flying forwards because of inertia." }
        ] },
        { hoi: {
          cau: { vi: "Định luật 1 Newton còn được gọi là", en: "Newton's first law is also called" },
          chon: [{ vi: "định luật quán tính", en: "the law of inertia" }, { vi: "định luật hấp dẫn", en: "the law of gravity" }, { vi: "định luật về lực ma sát", en: "the law of friction" }],
          dung: 0,
          giai: { vi: "Định luật 1 nói về xu hướng giữ nguyên vận tốc của vật – tức là quán tính.", en: "The first law is about an object keeping its velocity – that is inertia." }
        } }
      ],
      giang: [
        ["Every object tries to keep its velocity. We call this inertia.", "Mọi vật đều có xu hướng giữ nguyên vận tốc. Ta gọi đó là quán tính."],
        ["An object at rest wants to stay at rest. A moving object wants to keep moving.", "Vật đứng yên muốn tiếp tục đứng yên. Vật đang chuyển động muốn tiếp tục chuyển động."],
        ["So the first law is also called the law of inertia.", "Vì vậy định luật 1 còn gọi là định luật quán tính."]
      ],
      hoiGV: [
        ["Pull the paper slowly, then quickly. What is the difference?", "Kéo tờ giấy từ từ, rồi thật nhanh. Khác nhau thế nào?", "Slowly: the glass moves with the paper; quickly: the glass stays (kéo chậm cốc đi theo; kéo nhanh cốc đứng yên)."],
        ["How do you say “quán tính” in English?", "“Quán tính” nói bằng tiếng Anh thế nào?", "Inertia /ɪˈnɜːʃə/."]
      ],
      lenh: [["Watch my demonstration carefully.", "Quan sát kĩ thí nghiệm của thầy/cô."]],
      tu: [["inertia", "/ɪˈnɜːʃə/", "quán tính"], ["law of inertia", "/lɔː əv ɪˈnɜːʃə/", "định luật quán tính"], ["tendency", "/ˈtendənsi/", "xu hướng"]],
      meo: "Theo PowerPoint của thầy, mục “III. Quán tính – 1. Quán tính” (tính chất bảo toàn trạng thái đứng yên hay chuyển động; xu hướng bảo toàn vận tốc cả hướng và độ lớn; ví dụ tay đua va chạm). Làm nhanh thí nghiệm tờ giấy dưới cốc (dùng cốc nhựa, ít nước) thay video."
    },

    /* ===== 11. Thí nghiệm minh hoạ quán tính ===== */
    {
      phut: 6,
      hd: { vi: "Tiết 2 · III. Quán tính", en: "Period 2 · III. Inertia" },
      tieu: { vi: "Thí nghiệm minh hoạ quán tính", en: "An experiment on inertia" },
      khoi: [
        { hinh: "vl10-bai14/xe-lan-vat-chan.svg", w: 800, h: 360, alt: "Xe lăn chở vật nhỏ trượt xuống ván nghiêng, bị vật chắn giữ lại, vật nhỏ văng về phía trước",
          chu: { vi: "Xe bị chặn lại ở cuối dốc, vật nhỏ văng về phía trước.", en: "The cart is stopped at the bottom; the small object flies forwards." } },
        { cot: [
          [ { ds: [
              { vi: "**Chuẩn bị:** tấm ván dài khoảng 1 m làm mặt phẳng nghiêng, xe lăn, vật nhỏ đặt trên xe, vật chắn (quyển sách dày).", en: "**You need:** a board about 1 m long as a ramp, a cart, a small object on the cart, a stopper (a thick book)." },
              { vi: "**Tiến hành:** giữ xe và vật đứng yên ở đỉnh dốc (A); thả cho xe trượt xuống; quan sát khi xe bị chặn ở cuối dốc (B).", en: "**Steps:** hold the cart and the object at the top (A); let the cart go down; watch when it hits the stopper at the bottom (B)." }
            ], so: true } ],
          [ { p: { vi: "**Giải thích:** xe bị vật chắn giữ lại đột ngột, còn vật nhỏ do quán tính vẫn giữ vận tốc cũ nên văng về phía trước. **Cách giữ vật:** buộc (chằng) vật vào xe hoặc đặt vật chắn trên xe.", en: "**Why:** the stopper stops the cart suddenly, but the small object keeps its velocity because of inertia, so it flies forwards. **To keep it on:** tie the object to the cart or put a stop on the cart." } } ]
        ] }
      ],
      giang: [
        ["Let's do an experiment. Put a small object on the cart.", "Chúng ta làm thí nghiệm. Đặt một vật nhỏ lên xe lăn."],
        ["Let the cart go down the ramp. A book stops it at the bottom.", "Thả xe trượt xuống dốc. Quyển sách chặn xe ở cuối dốc."],
        ["The cart stops, but the object keeps moving. That is inertia.", "Xe dừng lại nhưng vật nhỏ tiếp tục chuyển động. Đó là quán tính."]
      ],
      hoiGV: [
        ["Why does the small object fly forwards?", "Vì sao vật nhỏ văng về phía trước?", "Because of inertia it keeps its velocity when the cart stops (do quán tính, vật giữ vận tốc khi xe dừng)."],
        ["How can we keep the object on the cart?", "Làm thế nào để vật không bị văng?", "Tie it to the cart, like a seat belt (buộc vật vào xe, giống dây an toàn)."]
      ],
      lenh: [["Work in groups of four. Do the experiment twice.", "Làm việc nhóm bốn bạn. Làm thí nghiệm hai lần."], ["Be careful: do not let the cart fall off the desk.", "Cẩn thận: không để xe rơi khỏi bàn."]],
      tu: [["cart", "/kɑːt/", "xe lăn"], ["stopper", "/ˈstɒpə(r)/", "vật chắn"], ["fly forwards", "/flaɪ ˈfɔːwədz/", "văng về phía trước"]],
      meo: "Theo PowerPoint của thầy, slide “Hoạt động – Thí nghiệm minh hoạ quán tính” (ván 1 m, xe lăn, vật nhỏ, vật chắn; thảo luận: vì sao vật văng, làm thế nào để vật không văng). Hình tự vẽ minh hoạ. Liên hệ ngay: vật nhỏ ~ hành khách, dây buộc ~ dây an toàn."
    },

    /* ===== 12. Hành khách trên xe ===== */
    {
      phut: 5,
      hd: { vi: "Tiết 2 · III. Quán tính", en: "Period 2 · III. Inertia" },
      tieu: { vi: "Hành khách ngồi trên ô tô", en: "A passenger in a car" },
      khoi: [
        { cot: [
          [ { hinh: "../bai/hinh/vl10-b14-quan-tinh-xe-buyt.svg", w: 520, h: 420, alt: "Hành khách ngả về phía trước khi xe phanh gấp và ngả về phía sau khi xe đột ngột chạy",
              chu: { vi: "Phanh gấp: ngả về phía trước; đột ngột tăng tốc: ngả về phía sau.", en: "Sudden braking: lean forwards; sudden speeding up: lean backwards." } } ],
          [ { bang: {
              dau: [{ vi: "Tình huống", en: "Situation" }, { vi: "Hành khách", en: "Passenger" }],
              hang: [
                [{ vi: "a) Xe đột ngột tăng tốc", en: "a) The car suddenly speeds up" }, { vi: "ngả người về phía sau", en: "leans backwards" }],
                [{ vi: "b) Xe phanh gấp", en: "b) The car brakes suddenly" }, { vi: "lao người về phía trước", en: "is thrown forwards" }],
                [{ vi: "c) Xe rẽ nhanh sang trái", en: "c) The car turns left quickly" }, { vi: "nghiêng người sang phải", en: "leans to the right" }]
              ]
            } },
            { p: { vi: "Do quán tính, thân người giữ nguyên vận tốc cũ (cả độ lớn và hướng), trong khi xe đã thay đổi vận tốc.", en: "Because of inertia, the body keeps its old velocity (size and direction) while the car changes its velocity." } },
            { hoi: {
              cau: { vi: "Xe buýt đang chạy thì rẽ đột ngột sang phải. Hành khách bị nghiêng về phía nào?", en: "A bus suddenly turns right. Which way do the passengers lean?" },
              chon: [{ vi: "Sang trái", en: "To the left" }, { vi: "Sang phải", en: "To the right" }, { vi: "Về phía trước", en: "Forwards" }],
              dung: 0,
              giai: { vi: "Người giữ hướng chuyển động cũ trong khi xe rẽ phải, nên người nghiêng sang trái so với xe.", en: "The body keeps going straight while the bus turns right, so it leans to the left relative to the bus." }
            } } ]
        ] }
      ],
      giang: [
        ["When the car brakes suddenly, your body keeps moving forwards.", "Khi xe phanh gấp, cơ thể em vẫn tiếp tục lao về phía trước."],
        ["When the car speeds up suddenly, your body stays behind, so you lean back.", "Khi xe đột ngột tăng tốc, người em có xu hướng ở lại phía sau nên ngả ra sau."],
        ["When the car turns left, you lean to the right.", "Khi xe rẽ trái, em nghiêng sang phải."]
      ],
      hoiGV: [["Describe what happens to you on a bus when it brakes suddenly.", "Mô tả điều xảy ra với em trên xe buýt khi xe phanh gấp.", "I am thrown forwards because of inertia (em bị lao về phía trước do quán tính)."]],
      lenh: [["Stand up and show me with your body: the bus brakes!", "Đứng lên và diễn tả bằng cơ thể: xe buýt phanh gấp!"]],
      tu: [["passenger", "/ˈpæsɪndʒə(r)/", "hành khách"], ["brake suddenly", "/breɪk ˈsʌdənli/", "phanh gấp"], ["speed up", "/spiːd ʌp/", "tăng tốc"], ["lean", "/liːn/", "nghiêng, ngả"]],
      meo: "Theo PowerPoint của thầy, slide “Mô tả và giải thích điều gì xảy ra đối với một hành khách ngồi trong ô tô” (a tăng tốc, b phanh gấp, c rẽ nhanh sang trái). Cho học sinh “diễn” bằng cơ thể theo lệnh tiếng Anh để nhớ lâu. Hình dùng lại từ trang bài học."
    },

    /* ===== 13. Khối lượng và mức quán tính ===== */
    {
      phut: 4,
      hd: { vi: "Tiết 2 · III. Quán tính", en: "Period 2 · III. Inertia" },
      tieu: { vi: "Vật nặng có quán tính lớn hơn", en: "Heavier objects have more inertia" },
      khoi: [
        { ghiNho: [
          { vi: "Vật có **khối lượng càng lớn** thì **mức quán tính càng lớn**: càng khó làm thay đổi vận tốc của nó (khó cho chạy, khó dừng lại, khó đổi hướng).", en: "The **greater the mass**, the **greater the inertia**: it is harder to change its velocity (to start it, stop it or turn it)." }
        ] },
        { ds: [
          { vi: "Đẩy xe đẩy rỗng dễ hơn nhiều so với xe đẩy chở đầy hàng.", en: "It is much easier to push an empty trolley than a full one." },
          { vi: "Xe tải chở nặng cần quãng đường phanh dài hơn xe máy ở cùng tốc độ.", en: "A loaded lorry needs a longer braking distance than a motorbike at the same speed." },
          { vi: "Cuộn thép lớn trên xe tải có quán tính lớn: khi phanh gấp, cuộn thép tiếp tục lao về phía trước, dồn vào cabin, gây tai nạn.", en: "A big steel coil on a lorry has a lot of inertia: when the lorry brakes hard, the coil keeps moving and crashes into the cab." }
        ] },
        { hoi: {
          cau: { vi: "Một ô tô con và một xe tải chở hàng chạy cùng tốc độ. Xe nào khó dừng lại hơn?", en: "A small car and a loaded lorry move at the same speed. Which is harder to stop?" },
          chon: [{ vi: "Xe tải chở hàng", en: "The loaded lorry" }, { vi: "Ô tô con", en: "The small car" }, { vi: "Như nhau", en: "Both the same" }],
          dung: 0,
          giai: { vi: "Xe tải có khối lượng lớn hơn nên mức quán tính lớn hơn, khó thay đổi vận tốc hơn.", en: "The lorry has a bigger mass, so more inertia; its velocity is harder to change." }
        } }
      ],
      giang: [
        ["A heavy object has more inertia than a light object.", "Vật nặng có quán tính lớn hơn vật nhẹ."],
        ["It is hard to start it, and it is hard to stop it.", "Khó làm nó chuyển động, và cũng khó làm nó dừng lại."],
        ["That is why heavy lorries must drive slowly and keep a long distance.", "Vì vậy xe tải nặng phải chạy chậm và giữ khoảng cách xa."]
      ],
      hoiGV: [["Why must goods on a lorry be tied down tightly?", "Vì sao hàng trên xe tải phải được chằng buộc chắc chắn?", "When the lorry brakes, the goods keep moving because of inertia (khi phanh, hàng vẫn chuyển động do quán tính)."]],
      lenh: [["Give one more example with your partner.", "Cùng bạn nêu thêm một ví dụ."]],
      tu: [["mass", "/mæs/", "khối lượng"], ["lorry", "/ˈlɒri/", "xe tải"], ["steel coil", "/stiːl kɔɪl/", "cuộn thép"], ["cab", "/kæb/", "cabin xe"]],
      meo: "Theo Phụ lục I (sử dụng mối liên hệ khối lượng – mức quán tính, vật nặng khó thay đổi vận tốc hơn) và ví dụ “cuộn thép dồn về phía cabin” trong PowerPoint của thầy. Bài 15 sẽ nêu chính xác: khối lượng là đại lượng đặc trưng cho mức quán tính."
    },

    /* ===== 14. Ứng dụng quán tính ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "2. Ứng dụng quán tính trong đời sống", en: "2. Using inertia in daily life" },
      khoi: [
        { ds: [
          { vi: "**Tra đầu búa vào cán:** đập mạnh đầu cán xuống nền cứng; cán dừng đột ngột, đầu búa do quán tính tiếp tục đi xuống, ngập chặt vào cán.", en: "**Fixing a hammer head:** hit the end of the handle hard on the floor; the handle stops suddenly, the head keeps moving down because of inertia and fits tightly." },
          { vi: "**Giũ bụi, rũ nước:** tấm vải dừng đột ngột, hạt bụi (giọt nước) tiếp tục chuyển động nên văng ra.", en: "**Shaking dust or water off clothes:** the cloth stops suddenly; the dust (water) keeps moving and flies off." },
          { vi: "**Chạy lấy đà:** vận động viên nhảy xa chạy lấy đà để khi bật nhảy cơ thể đã có vận tốc lớn.", en: "**A run-up:** a long jumper runs fast before jumping, so the body already has a large velocity." }
        ] },
        { hoi: {
          cau: { vi: "Để tra đầu búa vào cán, nên chọn cách nào?", en: "To fix a hammer head onto its handle, which way is better?" },
          chon: [{ vi: "Đập mạnh cán búa xuống đất", en: "Hit the handle hard on the ground" }, { vi: "Đập mạnh đầu búa xuống đất", en: "Hit the hammer head hard on the ground" }],
          dung: 0,
          giai: { vi: "Cán dừng lại khi chạm đất, đầu búa do quán tính tiếp tục đi xuống và ngập vào cán.", en: "The handle stops at the ground; the head keeps moving down by inertia and goes onto the handle." }
        } }
      ],
      giang: [
        ["We can use inertia in daily life.", "Chúng ta có thể ứng dụng quán tính trong đời sống."],
        ["To fix a hammer, hit the handle on the floor, not the head.", "Để tra búa, đập cán xuống sàn, không đập đầu búa."]
      ],
      hoiGV: [["Why do long jumpers run before they jump?", "Vì sao vận động viên nhảy xa phải chạy lấy đà?", "To have a large velocity; by inertia they keep it in the air (để có vận tốc lớn và giữ nó khi bay)."]],
      lenh: [["Choose a or b and explain.", "Chọn a hoặc b và giải thích."]],
      tu: [["hammer", "/ˈhæmə(r)/", "búa"], ["handle", "/ˈhændl/", "cán"], ["run-up", "/ˈrʌn ʌp/", "chạy lấy đà"]],
      meo: "Theo PowerPoint của thầy, slide “2. Ứng dụng quán tính trong đời sống” (câu hỏi tra đầu búa: a) đập cán búa, b) đập đầu búa → chọn a). Các ví dụ giũ bụi, chạy lấy đà lấy từ trang bài học."
    },

    /* ===== 15. An toàn giao thông ===== */
    {
      phut: 3,
      hd: { vi: "Vận dụng · Real life", en: "Real life" },
      tieu: { vi: "Quán tính và an toàn giao thông", en: "Inertia and road safety" },
      khoi: [
        { ds: [
          { vi: "**Thắt dây an toàn** trên ô tô, tàu lượn cao tốc, máy bay: khi xe dừng đột ngột hoặc va chạm, người tiếp tục lao về phía trước; dây an toàn giữ người lại.", en: "**Wear a seat belt** in a car, a roller coaster or a plane: when it stops suddenly or crashes, your body keeps moving forwards; the belt holds you back." },
          { vi: "**Giữ khoảng cách an toàn**, không phóng nhanh, không phanh gấp: xe không dừng ngay mà còn chạy thêm một đoạn.", en: "**Keep a safe distance**, do not speed, do not brake suddenly: a vehicle does not stop at once, it travels some more distance." },
          { vi: "**Chằng buộc hàng hoá** chắc chắn; xe chở nặng phải đi chậm.", en: "**Tie down loads** tightly; heavy vehicles must drive slowly." },
          { vi: "Ngồi xe máy: đội mũ bảo hiểm, bám chắc; đứng trên xe buýt: bám tay vịn.", en: "On a motorbike: wear a helmet and hold on; standing on a bus: hold the handrail." }
        ] },
        { hoi: {
          cau: { vi: "Vì sao hành khách trên ô tô phải thắt dây an toàn?", en: "Why must car passengers wear seat belts?" },
          chon: [
            { vi: "Để giữ người lại khi xe dừng đột ngột, vì người có quán tính", en: "To hold the body back when the car stops suddenly, because the body has inertia" },
            { vi: "Để xe chạy nhanh hơn", en: "To make the car go faster" },
            { vi: "Để giảm khối lượng của người", en: "To reduce the passenger's mass" }
          ],
          dung: 0,
          giai: { vi: "Khi phanh gấp/va chạm, người tiếp tục lao về phía trước do quán tính; dây an toàn tác dụng lực giữ người lại.", en: "In sudden braking or a crash the body keeps moving forwards; the seat belt pulls it back." }
        } }
      ],
      giang: [
        ["Many road accidents happen because of inertia.", "Nhiều tai nạn giao thông xảy ra do quán tính."],
        ["Always wear a seat belt and keep a safe distance.", "Luôn thắt dây an toàn và giữ khoảng cách an toàn."]
      ],
      hoiGV: [["Give one example of an accident caused by inertia and how to prevent it.", "Nêu một ví dụ tai nạn do quán tính và cách phòng tránh.", "A car brakes suddenly and the car behind hits it – keep a safe distance (xe phanh gấp, xe sau đâm vào – giữ khoảng cách)."]],
      lenh: [["Make a list of three safety rules with your group.", "Cùng nhóm lập danh sách ba quy tắc an toàn."]],
      tu: [["seat belt", "/ˈsiːt belt/", "dây an toàn"], ["safe distance", "/seɪf ˈdɪstəns/", "khoảng cách an toàn"], ["helmet", "/ˈhelmɪt/", "mũ bảo hiểm"]],
      meo: "Theo PowerPoint của thầy, câu hỏi “thắt dây an toàn” và câu hỏi 5 “Giải thích nguyên nhân của nhiều vụ tai nạn giao thông liên quan đến quán tính…”; đúng yêu cầu Phụ lục I: đề xuất biện pháp phòng chống tai nạn (thắt dây an toàn, giữ khoảng cách khi phanh gấp). Danh sách quy tắc của nhóm là đầu vào cho dự án năng lực số ở slide sau."
    },

    /* ===== 16. Năng lực số: dự án nhóm ===== */
    {
      phut: 4,
      hd: { vi: "Năng lực số · Digital skills", en: "Digital skills" },
      tieu: { vi: "Dự án nhóm: Infographic “Quán tính và an toàn giao thông”", en: "Group project: an infographic on inertia and road safety" },
      khoi: [
        { ds: [
          { vi: "**Tìm kiếm:** dùng từ khoá tiếng Anh chính xác, ví dụ \"crash test seat belt\", \"inertia car crash simulation\"; thêm tên tổ chức uy tín hoặc site:.edu, site:.gov; chọn video của trường học, cơ quan an toàn giao thông; ghi lại nguồn. **[1.1.NC1b]**", en: "**Search:** use exact English keywords, for example \"crash test seat belt\", \"inertia car crash simulation\"; add a trusted organisation or site:.edu, site:.gov; choose videos from schools or road safety agencies; write down the sources. **[1.1.NC1b]**" },
          { vi: "**Cộng tác:** giáo viên tạo một Padlet (hoặc Google Docs) chung; mỗi nhóm đăng 1 tình huống nguy hiểm + giải thích bằng quán tính + biện pháp phòng tránh; nhận xét bài của nhóm khác. **[2.4.NC1a]**", en: "**Collaborate:** the teacher makes one shared Padlet (or Google Doc); each group posts one dangerous situation + an explanation with inertia + a way to prevent it; comment on other groups' posts. **[2.4.NC1a]**" },
          { vi: "**Sáng tạo:** thiết kế một infographic (Canva, PowerPoint) hoặc video ngắn ≤ 60 s: “Thắt dây an toàn – giữ khoảng cách”, có câu giải thích bằng định luật 1 Newton. **[3.1.NC1b]**", en: "**Create:** design an infographic (Canva, PowerPoint) or a short video (60 s or less): “Wear your seat belt – keep a safe distance”, with one sentence that uses Newton's first law. **[3.1.NC1b]**" }
        ], so: true },
        { bang: {
          dau: [{ vi: "Tiêu chí đánh giá sản phẩm", en: "Checklist for your product" }, { vi: "Điểm", en: "Points" }],
          hang: [
            [{ vi: "Giải thích đúng bằng quán tính / định luật 1 Newton", en: "Correct explanation with inertia / Newton's first law" }, { vi: "4", en: "4" }],
            [{ vi: "Biện pháp an toàn cụ thể, khả thi", en: "Clear, practical safety measures" }, { vi: "3", en: "3" }],
            [{ vi: "Ghi nguồn tin cậy; không dùng hình ảnh người khác khi chưa được phép", en: "Trusted sources are listed; no photos of people without permission" }, { vi: "3", en: "3" }]
          ]
        } }
      ],
      giang: [
        ["Your group will make an infographic about inertia and road safety.", "Nhóm em sẽ làm một infographic về quán tính và an toàn giao thông."],
        ["Search with good English keywords and choose trusted sources.", "Tìm kiếm bằng từ khoá tiếng Anh phù hợp và chọn nguồn tin cậy."],
        ["Share your ideas on our class Padlet.", "Chia sẻ ý tưởng lên Padlet của lớp."]
      ],
      hoiGV: [["How do you know a video is trustworthy?", "Làm sao biết một video đáng tin cậy?", "Check who made it, the date, and compare with the textbook (xem ai làm, khi nào, đối chiếu với SGK)."]],
      lenh: [["Post your group's idea on Padlet before next lesson.", "Đăng ý tưởng của nhóm lên Padlet trước buổi học sau."], ["Write down the link of every source.", "Ghi lại đường dẫn của mọi nguồn."]],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khoá"], ["trusted source", "/ˈtrʌstɪd sɔːs/", "nguồn tin cậy"], ["collaborate", "/kəˈlæbəreɪt/", "cộng tác"]],
      meo: "Hoạt động theo năng lực số của Phụ lục I/III (1.1.NC1b tìm kiếm video mô phỏng va chạm; 2.4.NC1a Padlet/Google Docs; 3.1.NC1b infographic/video tuyên truyền). Trên lớp chỉ giao nhiệm vụ và tiêu chí (4 phút); nhóm làm ở nhà, nộp trong 1 tuần. Lớp không có mạng: vẽ infographic trên giấy A3, chụp ảnh nộp sau. Nhắc học sinh: không đăng ảnh bạn bè khi chưa được đồng ý."
    },

    /* ===== 17. AI: phanh khẩn cấp tự động ===== */
    {
      phut: 5,
      hd: { vi: "Tích hợp AI · AI", en: "AI" },
      tieu: { vi: "AI trong phanh khẩn cấp tự động", en: "AI in automatic emergency braking" },
      khoi: [
        { hinh: "vl10-bai14/phanh-tu-dong.svg", w: 800, h: 360, alt: "Sơ đồ: cảm biến, thuật toán AI, phanh; người lái giám sát và có thể can thiệp",
          chu: { vi: "Cảm biến → thuật toán AI → phanh; người lái luôn giám sát. **[NLa]**", en: "Sensors → AI algorithm → brakes; the driver always watches. **[NLa]**" } },
        { cot: [
          [ { p: { vi: "**Ví dụ (số liệu giả định):** xe chạy 72 km/h = 20 m/s, gia tốc phanh 5 m/s². Quãng đường phanh: s = v² / (2a) = 20² / (2 · 5) = **40 m**.", en: "**Example (assumed data):** a car moves at 72 km/h = 20 m/s and brakes at 5 m/s². Braking distance: s = v² / (2a) = 20² / (2 × 5) = **40 m**." } },
            { bang: {
              dau: [{ vi: "", en: "" }, { vi: "Người lái", en: "Driver" }, { vi: "Hệ thống AI", en: "AI system" }],
              hang: [
                [{ vi: "Thời gian phản ứng", en: "Reaction time" }, { vi: "1 s", en: "1 s" }, { vi: "0,2 s", en: "0.2 s" }],
                [{ vi: "Đi thêm khi phản ứng", en: "Distance while reacting" }, { vi: "20 m", en: "20 m" }, { vi: "4 m", en: "4 m" }],
                [{ vi: "Tổng quãng đường dừng", en: "Total stopping distance" }, { vi: "60 m", en: "60 m" }, { vi: "44 m", en: "44 m" }]
              ]
            } } ],
          [ { ds: [
              { vi: "AI **không xoá được quán tính**: xe vẫn cần 40 m để phanh; AI chỉ giúp **bắt đầu phanh sớm hơn**.", en: "AI **cannot remove inertia**: the car still needs 40 m to brake; AI only helps it **start braking earlier**." },
              { vi: "Cảm biến có thể sai (mưa, sương mù, camera bẩn) → AI có thể phanh nhầm hoặc không phanh.", en: "Sensors can be wrong (rain, fog, a dirty camera) → the AI may brake by mistake or not brake at all." },
              { vi: "**Trách nhiệm** vẫn thuộc về con người: người lái giữ quyền kiểm soát; người thiết kế phải kiểm thử kĩ. **[NLb]**", en: "**People stay responsible**: the driver keeps control; designers must test the system carefully. **[NLb]**" }
            ] },
            { hoi: {
              cau: { vi: "Xe có hệ thống phanh tự động. Người lái có thể dùng điện thoại khi lái không?", en: "A car has automatic braking. Can the driver use a phone while driving?" },
              chon: [{ vi: "Không, người lái vẫn phải tập trung và chịu trách nhiệm", en: "No, the driver must still pay attention and is responsible" }, { vi: "Có, vì AI sẽ lo hết", en: "Yes, the AI does everything" }],
              dung: 0,
              giai: { vi: "AI chỉ hỗ trợ; nó có thể sai và không thắng được quán tính. Con người giữ quyền kiểm soát tối cao.", en: "AI only helps; it can be wrong and it cannot beat inertia. People keep the final control." }
            } } ]
        ] }
      ],
      giang: [
        ["Some new cars have automatic emergency braking.", "Một số ô tô mới có hệ thống phanh khẩn cấp tự động."],
        ["Sensors measure distance and speed. The AI decides when to brake.", "Cảm biến đo khoảng cách và tốc độ. AI quyết định khi nào phanh."],
        ["AI reacts faster, but it cannot remove inertia. The driver is still responsible.", "AI phản ứng nhanh hơn nhưng không thể xoá quán tính. Người lái vẫn chịu trách nhiệm."]
      ],
      hoiGV: [
        ["Why is the stopping distance shorter with the AI system?", "Vì sao quãng đường dừng ngắn hơn khi có hệ thống AI?", "It reacts in 0.2 s instead of 1 s, so the car travels 4 m instead of 20 m before braking."],
        ["When can the AI make a mistake?", "Khi nào AI có thể sai?", "Bad weather, dirty sensors, unusual obstacles (thời tiết xấu, cảm biến bẩn, vật cản lạ)."]
      ],
      lenh: [["Calculate the distance while reacting: speed times reaction time.", "Tính quãng đường đi được khi phản ứng: tốc độ nhân thời gian phản ứng."]],
      tu: [["automatic emergency braking", "/ˌɔːtəˈmætɪk ɪˈmɜːdʒənsi ˈbreɪkɪŋ/", "phanh khẩn cấp tự động"], ["reaction time", "/riˈækʃn taɪm/", "thời gian phản ứng"], ["stopping distance", "/ˈstɒpɪŋ ˈdɪstəns/", "quãng đường dừng xe"], ["accountable", "/əˈkaʊntəbl/", "chịu trách nhiệm"]],
      meo: "Theo mục tiêu tích hợp AI (vai trò của AI giám sát, can thiệp khắc phục hậu quả do quán tính) và khung 3439 NLa, NLb của Phụ lục I/III. Số liệu GIẢ ĐỊNH để minh hoạ (thời gian phản ứng 1 s và 0,2 s; gia tốc phanh 5 m/s²) – đã tính lại: 20 · 1 = 20 m; 20 · 0,2 = 4 m; 400 / 10 = 40 m; 20 + 40 = 60 m; 4 + 40 = 44 m. Công thức v² − v₀² = 2as học sinh đã học ở Bài 8. Có thể giao thêm: hỏi một trợ lí AI “phanh tự động hoạt động thế nào?”, gạch chân chỗ AI nói quá (ví dụ “xe dừng ngay lập tức”)."
    },

    /* ---- Thêm: luyện tập ---- */
    {
      them: true, phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Luyện tập: Chọn câu đúng", en: "Practice: Choose the correct statement" },
      khoi: [
        { hoi: {
          cau: { vi: "Chọn câu đúng.", en: "Choose the correct statement." },
          chon: [
            { vi: "Nếu không chịu lực nào tác dụng thì mọi vật phải đứng yên.", en: "If no force acts on it, every object must be at rest." },
            { vi: "Khi không còn lực nào tác dụng lên vật nữa thì vật đang chuyển động sẽ lập tức dừng lại.", en: "When no force acts on it any more, a moving object stops at once." },
            { vi: "Khi thấy vận tốc của vật thay đổi thì chắc chắn đã có lực tác dụng lên vật.", en: "If the velocity of an object changes, a force must be acting on it." },
            { vi: "Vật chuyển động được là nhờ có lực tác dụng lên nó.", en: "An object can move only because a force acts on it." }
          ],
          dung: 2,
          giai: { vi: "Lực là nguyên nhân làm thay đổi vận tốc; không có lực, vật đứng yên hoặc chuyển động thẳng đều.", en: "A force causes a change in velocity; with no force, an object stays at rest or moves at constant velocity." }
        } },
        { p: { vi: "**Bài tập.** Một xe trượt khối lượng 20 kg chuyển động thẳng đều trên mặt đường nằm ngang khi được kéo bằng lực 60 N theo phương ngang. Lực ma sát tác dụng lên xe bằng bao nhiêu? Nếu bỏ lực kéo, xe chuyển động thế nào?", en: "**Problem.** A 20 kg sledge moves at constant velocity on flat ground when it is pulled with a horizontal force of 60 N. What is the friction force? If we stop pulling, how does the sledge move?" } },
        { ds: [
          { vi: "Thẳng đều ⇒ hợp lực = 0 ⇒ **F_ms = 60 N**, ngược chiều chuyển động.", en: "Constant velocity ⇒ net force = 0 ⇒ **friction = 60 N**, opposite to the motion." },
          { vi: "Bỏ lực kéo: chỉ còn ma sát (hợp lực ≠ 0, ngược chiều chuyển động) ⇒ xe **chậm dần rồi dừng**.", en: "Stop pulling: only friction is left (net force ≠ 0, backwards) ⇒ the sledge **slows down and stops**." }
        ] }
      ],
      giang: [
        ["Read the four statements carefully. Only one is correct.", "Đọc kĩ bốn câu. Chỉ có một câu đúng."],
        ["Remember: a force changes velocity.", "Nhớ rằng: lực làm thay đổi vận tốc."]
      ],
      hoiGV: [["Why is statement A wrong?", "Vì sao câu A sai?", "With no force, an object can also move at constant velocity (không có lực, vật vẫn có thể chuyển động thẳng đều)."]],
      lenh: [["Work alone for two minutes, then check with your partner.", "Làm cá nhân hai phút rồi đối chiếu với bạn."]],
      tu: [["statement", "/ˈsteɪtmənt/", "câu phát biểu"], ["sledge", "/sledʒ/", "xe trượt"]],
      meo: "Phần thêm. Câu trắc nghiệm lấy từ PowerPoint Bài 16 của thầy (phần ôn tập “Câu 3”, đáp án c). Bài xe trượt là bài tự soạn để luyện định luật 1 (60 N = 60 N). Có thể giao về nhà."
    },

    /* ===== 19. Hộp quà bí mật ===== */
    {
      phut: 5,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Trò chơi: Hộp quà bí mật", en: "Game: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Phát biểu định luật 1 Newton bằng tiếng Anh.", en: "State Newton's first law in English." },
              dap: { vi: "Nếu hợp lực tác dụng lên vật bằng 0 thì vật đang đứng yên tiếp tục đứng yên, đang chuyển động tiếp tục chuyển động thẳng đều.", en: "If the net force on an object is zero, an object at rest stays at rest and a moving object keeps moving in a straight line at constant speed." } },
            { cau: { vi: "Theo Galilei, nếu không có ma sát và máng 2 nằm ngang thì hòn bi sẽ", en: "According to Galileo, with no friction and a horizontal second ramp, the ball will" },
              chon: ["dừng lại / stop", "lăn mãi với vận tốc không đổi / roll for ever at constant velocity", "lăn chậm dần / slow down", "lăn ngược lại / roll back"], dung: 1,
              dap: { vi: "Lăn mãi mãi với vận tốc không đổi.", en: "It rolls for ever at constant velocity." } },
            { cau: { vi: "Ô tô chạy thẳng đều, lực kéo của động cơ 1 500 N. Tổng lực cản bằng bao nhiêu?", en: "A car moves at constant velocity. The driving force is 1 500 N. What is the total resistance?" },
              chon: ["0 N", "750 N", "1 500 N", "3 000 N"], dung: 2,
              dap: { vi: "Hợp lực bằng 0 nên lực cản = lực kéo = 1 500 N.", en: "Net force is zero, so resistance = driving force = 1 500 N." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Xe đang chạy rẽ nhanh sang trái. Hành khách nghiêng về phía nào?", en: "A car turns left quickly. Which way does the passenger lean?" },
              chon: ["trái / left", "phải / right", "trước / forwards", "sau / backwards"], dung: 1,
              dap: { vi: "Sang phải, do quán tính người giữ hướng chuyển động cũ.", en: "To the right; by inertia the body keeps its old direction." } },
            { cau: { vi: "Vật nào có mức quán tính lớn hơn: quả bóng bàn hay quả tạ 5 kg?", en: "Which has more inertia: a table-tennis ball or a 5 kg shot?" },
              dap: { vi: "Quả tạ 5 kg, vì khối lượng lớn hơn.", en: "The 5 kg shot, because its mass is bigger." } },
            { cau: { vi: "Giải thích vì sao phải giữ khoảng cách an toàn với xe phía trước.", en: "Explain why we keep a safe distance from the vehicle in front." },
              dap: { vi: "Do quán tính, xe không dừng ngay khi phanh mà còn đi thêm một đoạn; khoảng cách đủ lớn giúp không đâm vào xe trước.", en: "Because of inertia, a vehicle does not stop at once when it brakes; a large enough distance stops us hitting the vehicle in front." } },
            { cau: { vi: "Hệ thống phanh tự động dùng AI có làm mất quán tính của xe không?", en: "Does an AI braking system remove the car's inertia?" },
              chon: ["Có / Yes", "Không / No"], dung: 1,
              dap: { vi: "Không. AI chỉ giúp phanh sớm hơn; xe vẫn cần quãng đường phanh.", en: "No. AI only helps the car brake earlier; it still needs a braking distance." } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["One box is a lucky box. Good luck!", "Có một hộp may mắn. Chúc các em may mắn!"]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have twenty seconds to discuss with your team.", "Các em có 20 giây để bàn với đội."], ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]],
      tu: [["mystery box", "/ˈmɪstəri bɒks/", "hộp quà bí mật"], ["lucky", "/ˈlʌki/", "may mắn"]],
      meo: "Ôn các ý chính của bài: định luật, thí nghiệm Galilei, lực cân bằng, quán tính khi xe rẽ, khối lượng – mức quán tính, an toàn giao thông, AI. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
    },

    /* ===== 20. Củng cố: ghép thẻ ===== */
    {
      phut: 3,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Củng cố: Ghép thuật ngữ Anh – Việt", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["inertia", "quán tính"],
            ["net force", "hợp lực"],
            ["balanced forces", "các lực cân bằng"],
            ["friction", "ma sát"],
            ["at rest", "đứng yên"],
            ["constant velocity", "vận tốc không đổi"],
            ["seat belt", "dây an toàn"],
            ["braking distance", "quãng đường phanh"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["Use “inertia” in a sentence.", "Đặt một câu có từ “inertia”.", "Because of inertia, passengers lean forwards when the bus brakes."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      tu: [["match", "/mætʃ/", "ghép"], ["card", "/kɑːd/", "thẻ"]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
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
            { vi: "Muốn duy trì chuyển động của một vật thì phải có lực tác dụng lên nó.", en: "To keep an object moving, a force must act on it.", dung: false,
              giai: { vi: "Sai. Không cần lực để duy trì chuyển động; lực làm thay đổi vận tốc.", en: "False. No force is needed to keep motion; a force changes velocity." } },
            { vi: "Vật chịu các lực cân bằng có thể đang chuyển động thẳng đều.", en: "An object under balanced forces can be moving at constant velocity.", dung: true,
              giai: { vi: "Đúng (định luật 1 Newton).", en: "True (Newton's first law)." } },
            { vi: "Định luật 1 Newton còn gọi là định luật quán tính.", en: "Newton's first law is also called the law of inertia.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Vật có khối lượng càng lớn thì càng dễ thay đổi vận tốc.", en: "The bigger the mass, the easier it is to change the velocity.", dung: false,
              giai: { vi: "Sai. Khối lượng càng lớn, quán tính càng lớn, càng khó thay đổi vận tốc.", en: "False. More mass means more inertia, so the velocity is harder to change." } },
            { vi: "Khi xe phanh gấp, hành khách bị ngả về phía sau.", en: "When a car brakes suddenly, passengers lean backwards.", dung: false,
              giai: { vi: "Sai. Hành khách bị lao về phía trước.", en: "False. They are thrown forwards." } },
            { vi: "Có hệ thống phanh tự động thì xe dừng ngay lập tức.", en: "With automatic braking, a car stops instantly.", dung: false,
              giai: { vi: "Sai. Do quán tính, xe vẫn cần quãng đường phanh.", en: "False. Because of inertia, the car still needs a braking distance." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"], ["Show me your card.", "Giơ thẻ lên nào."]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", "Students say the correct statement (học sinh nói lại câu đúng)."]],
      lenh: [["You have fifteen seconds.", "Các em có mười lăm giây."], ["Time's up! Show your answers.", "Hết giờ! Giơ đáp án lên."]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"]],
      meo: "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh để được cộng điểm."
    },

    /* ===== 22. Tổng kết ===== */
    {
      phut: 2,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Em đã học – Nhiệm vụ về nhà", en: "What we learnt – Homework" },
      khoi: [
        { ghiNho: [
          { vi: "Thí nghiệm Galilei: không cần lực để duy trì chuyển động; ma sát làm vật dừng lại.", en: "Galileo's experiment: no force is needed to keep motion; friction makes objects stop." },
          { vi: "**Định luật 1 Newton:** hợp lực bằng 0 ⇒ vật đứng yên tiếp tục đứng yên, vật chuyển động tiếp tục chuyển động thẳng đều.", en: "**Newton's first law:** net force zero ⇒ an object at rest stays at rest; a moving object keeps moving at constant velocity." },
          { vi: "Lực là nguyên nhân làm **thay đổi vận tốc**, không phải nguyên nhân duy trì chuyển động.", en: "A force **changes velocity**; it does not keep motion going." },
          { vi: "**Quán tính:** xu hướng bảo toàn vận tốc; khối lượng càng lớn, quán tính càng lớn. Luôn thắt dây an toàn, giữ khoảng cách an toàn.", en: "**Inertia:** the tendency to keep velocity; more mass means more inertia. Always wear a seat belt and keep a safe distance." }
        ] },
        { p: { vi: "**Về nhà:**", en: "**Homework:**" } },
        { ds: [
          { vi: "Hoàn thành dự án nhóm: bài đăng Padlet và infographic/video “Quán tính và an toàn giao thông” (slide 16).", en: "Finish the group project: your Padlet post and infographic/video “Inertia and road safety” (slide 16)." },
          { vi: "Giải thích bằng quán tính: vì sao khi giũ quần áo, bụi bay ra? Vì sao xe tải chở nặng phải đi chậm?", en: "Explain with inertia: why does dust fly off when we shake clothes? Why must heavy lorries drive slowly?" },
          { vi: "Đọc trước Bài 15. Định luật 2 Newton.", en: "Read Lesson 15. Newton's second law." }
        ] }
      ],
      giang: [
        ["Let's sum up. If the net force is zero, the velocity does not change.", "Cùng tổng kết. Nếu hợp lực bằng 0, vận tốc không thay đổi."],
        ["Inertia is everywhere. Stay safe on the road!", "Quán tính có ở khắp nơi. Hãy an toàn khi tham gia giao thông!"],
        ["Next lesson: Newton's second law. Thank you, class. See you next time!", "Bài sau: định luật 2 Newton. Cảm ơn cả lớp. Hẹn gặp lại!"]
      ],
      hoiGV: [["What is inertia?", "Quán tính là gì?", "The tendency of an object to keep its velocity (xu hướng giữ nguyên vận tốc)."]],
      lenh: [["Write down your homework.", "Ghi bài tập về nhà."], ["See you next lesson!", "Hẹn gặp lại buổi sau!"]],
      tu: [["sum up", "/sʌm ʌp/", "tổng kết"], ["homework", "/ˈhəʊmwɜːk/", "bài tập về nhà"]],
      meo: "Tóm tắt theo PowerPoint của thầy và trang bài học. Trang bai/vl10-b14-dinh-luat-1-newton có câu tự kiểm tra để giao thêm."
    },
    /* ===== Kết thúc ===== */
    {
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 15. Định luật 2 Newton.", en: "See you in Lesson 15. Newton's second law." } }],
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
