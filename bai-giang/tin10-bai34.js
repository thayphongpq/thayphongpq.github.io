/* Bài giảng song ngữ – Tin học 10 – Bài 34. Nghề phát triển phần mềm
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Bài hướng nghiệp (Chủ đề 6, bài cuối sách), nội dung theo SGK Kết nối tri thức tr. 160–164.
   Lưu ý: KHÔNG đưa vòng lặp vô hạn vào ô Python (trình duyệt sẽ bị treo). */
window.BAI_GIANG = {
  ma: "tin10-bai34",
  pptx: "tin10-bai34/",
  tieuDe: { vi: "Bài 34. Nghề phát triển phần mềm", en: "Lesson 34. Software development as a career" },

  dich: {
    "BÀI 34:": "LESSON 34:",
    "NGHỀ PHÁT TRIỂN PHẦN MỀM": "SOFTWARE DEVELOPMENT AS A CAREER",
    "MỤC TIÊU": "OBJECTIVES",
    "Biết được khái niệm về nghề phát triển phần mềm và những kiến thức, kĩ năng cần có của người làm nghề phát triển phần mềm": "Understand what software development is and the knowledge and skills a software developer needs",
    "Biết được các ngành học và cơ hội nghề nghiệp liên quan đến phát triển phần mềm": "Know the study programmes and career opportunities in software development",
    "PHẦN MỀM QUẢN LÍ CỬA HÀNG": "SHOP MANAGEMENT SOFTWARE",
    "PHÁT TRIỂN PHẦN MỀM LÀ GÌ? 1": "WHAT IS SOFTWARE DEVELOPMENT? 1",
    "KIẾN THỨC, KĨ NĂNG CỦA NGƯỜI PHÁT TRIỂN PHẦN MỀM 2": "KNOWLEDGE AND SKILLS OF A SOFTWARE DEVELOPER 2",
    "CÔNG VIỆC PHÁT TRIỂN PHẦN MỀM 3": "JOBS IN SOFTWARE DEVELOPMENT 3",
    "1. Điều tra khảo sát": "1. Survey",
    "Quản lý cửa hàng:": "The shop manager wants to:",
    "-Biết hàng bán chạy, hàng bán kém, hàng tồn kho": "-know which goods sell well, which sell badly and which are still in stock",
    "-Biết nhân viên có đang làm việc hay không": "-know whether the staff are working or not",
    "-Biết doanh số hàng ngày, doanh thu lợi nhuận hàng tháng, hàng năm": "-know the daily sales and the monthly and yearly revenue and profit",
    "Xác định yêu cầu của khách hàng": "Find out the customer's requirements",
    "2. Phân tích hệ thống": "2. System analysis",
    "Danh sách hàng hóa đang bán": "List of goods on sale",
    "Số lượng từng loại hàng bán trong ngày, trong tháng, trong năm": "Quantity of each item sold per day, month and year",
    "Quản lí bán hàng": "Sales management",
    "Danh sách nhân viên cửa hàng": "List of shop staff",
    "Doanh số bán hàng của từng nhân viên": "Sales of each staff member",
    "Quản lí nhân viên": "Staff management",
    "Doanh thu bán hàng từng ngày, từng tháng, từng năm": "Revenue per day, month and year",
    "Tính toán lợi nhuận": "Profit calculation",
    "Báo cáo doanh thu, lợi nhuận": "Revenue and profit reports",
    "Mô tả đầy đủ yêu cầu của phần mềm": "Describe all the requirements of the software",
    "3. Thiết kế hệ thống": "3. System design",
    "Mã hàng": "Item code",
    "Tên hàng": "Item name",
    "ĐVT": "Unit",
    "Đơn giá": "Unit price",
    "Số lượng": "Quantity",
    "Máy giặt": "Washing machine",
    "Cái": "Piece",
    "Máy sấy": "Dryer",
    "Máy rửa chén": "Dishwasher",
    "Tủ lạnh": "Fridge",
    "Tivi": "TV",
    "Lò nướng": "Oven",
    "Lò viba": "Microwave",
    "Nồi chiên": "Air fryer",
    "Ngày": "Date",
    "SL bán": "Qty sold",
    "Khuyến mãi": "Discount",
    "Thành tiền": "Amount",
    "Thiết kế dữ liệu, chức năng, giao diện": "Design the data, functions and interface",
    "4. Lập trình": "4. Programming",
    "Viết chương trình (viết code)": "Write the program (write code)",
    "5. Kiểm thử": "5. Testing",
    "Kiểm tra và chạy thử để phát hiện lỗi và sửa lỗi": "Check and run the program to find and fix errors",
    "6. Chuyển giao": "6. Delivery",
    "Cài đặt và hướng dẫn khách hàng cách sử dụng": "Install the software and show the customer how to use it",
    "7. Bảo trì": "7. Maintenance",
    "Khắc phục lỗi, nâng cấp tính năng & giao diện": "Fix errors, upgrade features & interface",
    "Điều tra khảo sát": "Survey",
    "Phân tích hệ thống": "System analysis",
    "Thiết kế hệ thống": "System design",
    "Lập trình": "Programming",
    "Kiểm thử": "Testing",
    "Chuyển giao": "Delivery",
    "Bảo trì": "Maintenance",
    "Quản trị dự án": "Project management",
    "Lập kế hoạch, điều phối nhân sự, tài chính, kiểm soát chất lượng, đảm bảo thành công của dự án": "Planning, coordinating people and money, quality control – making sure the project succeeds",
    "Phát triển phần mềm gồm các công việc: điều tra khảo sát, phân tích và thiết kế hệ thống, lập trình, kiểm thử, chuyển giao, bảo trì và quản trị dự án.": "Software development includes: survey, system analysis and design, programming, testing, delivery, maintenance and project management.",
    "Lập trình viên": "Programmer",
    "Kĩ sư phần mềm": "Software engineer",
    "Người quản trị dự án": "Project manager",
    "-Hiểu biết và sử dụng thành thạo ngôn ngữ lập trình": "-Know and use programming languages well",
    "-Kiến thức về thuật toán, cấu trúc dữ liệu, khoa học máy tính, trí tuệ nhân tạo": "-Knowledge of algorithms, data structures, computer science, artificial intelligence",
    "-Hiểu biết về qui trình làm phần mềm, hiểu biết về xu hướng công nghệ": "-Know the software development process and technology trends",
    "-Có khả năng tổ chức, lập kế hoạch, điều phối nguồn lực, tổ chức giám sát": "-Able to organise, plan, coordinate resources and supervise",
    "-Hiểu biết về ngôn ngữ lập trình": "-Know programming languages",
    "-Hiểu biết về công nghệ, logic, phân tích, thiết kế": "-Know technology, logic, analysis and design",
    "-Hiểu biết về các công việc trong lĩnh vực ứng dụng": "-Understand the work in the application field",
    "Ngành học": "Study programmes",
    "Các khóa đào tạo về lập trình và phát triển phần mềm tại các trung tâm hoặc trường nghề": "Programming and software development courses at training centres or vocational schools",
    "Trung cấp, trường nghề": "Vocational schools",
    "Tin học": "Informatics",
    "Kĩ thuật phần mềm": "Software engineering",
    "Kĩ thuật máy tính": "Computer engineering",
    "Khoa học máy tính": "Computer science",
    "Công nghệ thông tin": "Information technology",
    "Cao đẳng, đại học": "Colleges and universities",
    "Công việc": "Jobs",
    "Lập trình ứng dụng": "Application programming",
    "Phát triển giao diện người dùng": "User interface development",
    "Phát triển ứng dụng trên web": "Web application development",
    "Lập trình trí tuệ nhân tạo": "Artificial intelligence programming",
    "Phát triển games": "Game development",
    "Phát triển ứng dụng di động": "Mobile app development",
    "Nhu cầu đối với nghề phát triển phần mềm là rất lớn và ngày càng tăng do mọi công việc và ngành nghề đều có ứng dụng tin học.": "The demand for software developers is very high and keeps growing, because every job and industry uses computing.",
    "Người tốt nghiệp đại học về công nghệ thông tin có thể làm các công việc sau:": "IT graduates can do these jobs:",
    "Kĩ sư phần mềm (công ty phần mềm, game, thiết kế web)": "Software engineer (software, game and web design companies)",
    "Kĩ sư phần cứng (công ty sản xuất thiết bị số, công ty tự động hóa)": "Hardware engineer (digital device and automation companies)",
    "Quản trị mạng (công ty viễn thông, ngân hàng, cơ quan)": "Network administrator (telecom companies, banks, offices)",
    "LUYỆN TẬP": "EXERCISES",
    "1. Qui trình phát triển phần mềm: điều tra khảo sát  phân tích  thiết kế  lập trình  kiểm thử  chuyển giao  bảo trì": "1. The software development process: survey → analysis → design → programming → testing → delivery → maintenance",
    "2. Để học ngành phát triển phần mềm, em cần chuẩn bị tốt các môn học: toán và tin học": "2. To study software development, you should prepare well in: maths and computer science",
    "3. Một vài phần mềm ứng dụng mà em biết là:": "3. Some application software I know:",
    "VẬN DỤNG": "APPLICATION",
    "- Các trường đại học có đào tạo nghề phát triển phần mềm:": "- Universities that teach software development:",
    "Trường Đại học Bách Khoa Hà Nội, Trường Đại Học Công Nghệ Đông Á, Trường Đại học Thăng Long, Trường Đại học Kỹ thuật Lê Quý Đôn, Trường Đại Học Hà Nội, Trường Đại học Công nghệ Giao thông Vận tải, Đại học Tài nguyên và Môi trường Hà Nội, Học viện Quản lý Giáo dục,…": "Hanoi University of Science and Technology, East Asia University of Technology, Thang Long University, Le Quy Don Technical University, Hanoi University, University of Transport Technology, Hanoi University of Natural Resources and Environment, National Academy of Education Management, …",
    "- Khối thi ngành liên quan đến phát triển phần mềm của các trường trên là : A, A1": "- The entrance exam subject groups for these programmes: A, A1",
    "Các trung tâm dạy nghề phát triển phần mềm:": "Software development training centres:",
    "FPT-Aptech, Techmaster, CodeGym, BKCAD, Bách khoa Aptech,…": "FPT-Aptech, Techmaster, CodeGym, BKCAD, Bach Khoa Aptech, …",
    "Các khóa học mà FPT-Aptech cung cấp:": "Courses at FPT-Aptech:",
    "Thiết kế web chuyên nghiệp": "Professional web design",
    "Lập trình hướng đối tượng với Java, C#, PHP": "Object-oriented programming with Java, C#, PHP",
    "Kỹ thuật phân tích thiết kế phần mềm": "Software analysis and design techniques",
    "Lập trình ứng dụng di động": "Mobile app programming",
    "Doanh nghiệp chuyên về phát triển phần mềm: FPT": "A software development company: FPT",
    "FPT có các chương trình đào tạo cho người muốn trở thành người phát triển phần mềm như:": "FPT has training programmes for people who want to become software developers, such as:",
    "Lập trình C, Java, JavaScript": "C, Java, JavaScript programming",
    "Lập trình di động": "Mobile programming",
    "Phát triển ứng dụng web": "Web application development",
    "Kiến trúc và thiết kế phần mềm": "Software architecture and design"
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we learn the last lesson of our book: Lesson 34, software development as a career.", "Hôm nay chúng ta học bài cuối cùng của sách: Bài 34, nghề phát triển phần mềm."],
        ["You have written many Python programs this year. Is that all a software developer does? Let's find out.", "Năm nay các em đã viết nhiều chương trình Python. Người phát triển phần mềm chỉ làm vậy thôi sao? Cùng tìm hiểu nhé."]
      ],
      lenh: [
        ["Open your textbooks to page 160, please.", "Các em mở sách trang 160."],
        ["Listen carefully.", "Các em chú ý lắng nghe."]
      ],
      tu: [["software", "/ˈsɒftweə(r)/", "phần mềm"], ["software development", "/ˈsɒftweə(r) dɪˈveləpmənt/", "phát triển phần mềm"], ["developer", "/dɪˈveləpə(r)/", "người phát triển"]]
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, you will understand what software development is and what knowledge and skills a developer needs.", "Thứ nhất, các em hiểu phát triển phần mềm là gì và người làm nghề cần kiến thức, kĩ năng gì."],
        ["Second, you will know the study programmes and career opportunities in software development.", "Thứ hai, các em biết các ngành học và cơ hội nghề nghiệp liên quan đến phát triển phần mềm."]
      ],
      hoiGV: [
        ["Who can read the second objective aloud?", "Em nào đọc to mục tiêu thứ hai?", "Know the study programmes and career opportunities in software development."],
        ["What software do you use every day?", "Hằng ngày em dùng phần mềm nào?", "Zalo, YouTube, Word, … (tự do)."]
      ],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["opportunity", "/ˌɒpəˈtjuːnəti/", "cơ hội"], ["skill", "/skɪl/", "kĩ năng"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "SOFTWARE",
          hang: [
            { dap: "STRING", vt: 0, goiY: { vi: "Kiểu dữ liệu xâu kí tự trong Python (Bài 24) có tên là …", en: "The Python data type for text (Lesson 24) is called …" } },
            { dap: "LOOP", vt: 1, goiY: { vi: "for và while là các lệnh … (vòng lặp).", en: "for and while make a … (a block that repeats)." } },
            { dap: "FUNCTION", vt: 0, goiY: { vi: "print(), len(), input() là các … có sẵn của Python (hàm).", en: "print(), len() and input() are built-in …s of Python." } },
            { dap: "LIST", vt: 3, goiY: { vi: "Kiểu dữ liệu danh sách, ví dụ [1, 2, 3] (Bài 22).", en: "The data type like [1, 2, 3] (Lesson 22)." } },
            { dap: "WHILE", vt: 0, goiY: { vi: "Lệnh lặp với số lần không biết trước.", en: "The loop with an unknown number of repetitions." } },
            { dap: "RANGE", vt: 1, goiY: { vi: "Lệnh tạo vùng giá trị cho vòng lặp for, ví dụ …(10).", en: "The command that makes a range of values for a for loop, for example …(10)." } },
            { dap: "ERROR", vt: 1, goiY: { vi: "Lỗi trong chương trình (Bài 29), ví dụ SyntaxError.", en: "A mistake in a program (Lesson 29), for example a SyntaxError." } },
            { dap: "DEBUG", vt: 1, goiY: { vi: "Tìm và sửa lỗi trong chương trình (gỡ lỗi, Bài 30).", en: "To find and fix mistakes in a program (Lesson 30)." } }
          ],
          loiKet: { vi: "SOFTWARE – phần mềm! Hôm nay ta tìm hiểu nghề phát triển phần mềm.", en: "SOFTWARE! Today we learn about software development as a career." }
        } }
      ],
      giang: [
        ["Let's play a game! There are eight rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có tám hàng ngang và một từ khóa bí mật."],
        ["The rows are Python words from this year.", "Các hàng ngang là các từ Python đã học trong năm."],
        ["Answer in English to get two points, in Vietnamese to get one point. The keyword is worth three points.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm. Từ khóa được ba điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["Can you spell it, please?", "Em đánh vần từ đó được không?", "D-E-B-U-G…"],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "SOFTWARE – programs for computers (phần mềm)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Team one, it's your turn.", "Đến lượt đội một."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"], ["spell", "/spel/", "đánh vần"]],
      meo: "Ôn lại từ khóa lập trình cả năm (xâu, vòng lặp, hàm, danh sách, while, range, lỗi, gỡ lỗi) và dẫn vào bài: từ khóa SOFTWARE. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội trả lời đúng thì bấm “✓ Mở hàng” rồi cộng điểm ở bảng điểm phía trên (+1 trả lời tiếng Việt, +2 tiếng Anh). Từ khóa đúng: bấm +2 và +1. Bảng điểm dùng chung cho cả bài."
    },

    /* ===== 3. Phần mềm quản lí cửa hàng ===== */
    {
      ppt: 3, tieu: { vi: "Làm mẫu: phần mềm quản lí cửa hàng", en: "Demo: shop management software" },
      giang: [
        ["Watch me on the computer about shop management software.", "Các em xem thầy/cô làm mẫu trên máy về phần mềm quản lí cửa hàng."],
        ["The software keeps a list of goods, sells goods, prints bills and makes reports.", "Phần mềm lưu danh sách hàng, bán hàng, in hoá đơn và làm báo cáo."],
        ["In this lesson, we follow the steps to make software like this.", "Trong bài, ta đi theo các bước để làm ra một phần mềm như vậy."]
      ],
      hoiGV: [
        ["What can this software do?", "Phần mềm này làm được những gì?", "Manage goods, sales, staff and reports (quản lí hàng hoá, bán hàng, nhân viên, báo cáo)."],
        ["Who will use this software?", "Ai sẽ dùng phần mềm này?", "The shop owner and the staff (chủ cửa hàng, nhân viên)."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["shop management", "/ʃɒp ˈmænɪdʒmənt/", "quản lí cửa hàng"], ["goods", "/ɡʊdz/", "hàng hoá"], ["bill", "/bɪl/", "hoá đơn"], ["report", "/rɪˈpɔːt/", "báo cáo"]],
      meo: "Slide có video media1.mp4. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Ví dụ phần mềm quản lí cửa hàng được dùng xuyên suốt các slide 5–12."
    },

    /* ---- Thêm: khởi động SGK ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Khởi động SGK: phát triển phần mềm chỉ là viết code?", en: "Textbook warm-up: is software development only writing code?" },
      khoi: [
        { p: { vi: "Theo em, phát triển phần mềm có phải chỉ là việc viết các đoạn mã lệnh bằng một ngôn ngữ lập trình để máy tính hiểu và giải quyết một bài toán thực tế?", en: "Is software development only writing code in a programming language so that a computer can solve a real problem?" } },
        { hoi: {
          cau: { vi: "Em chọn ý nào?", en: "What do you think?" },
          chon: [{ vi: "Đúng, chỉ cần viết code", en: "Yes, it is only writing code" }, { vi: "Không, lập trình chỉ là một phần của phát triển phần mềm", en: "No, programming is only one part of software development" }],
          dung: 1,
          giai: { vi: "Phát triển phần mềm gồm nhiều công việc: điều tra khảo sát, phân tích, thiết kế, lập trình, kiểm thử, chuyển giao, bảo trì và quản trị dự án.", en: "Software development has many tasks: survey, analysis, design, programming, testing, delivery, maintenance and project management." }
        } }
      ],
      giang: [
        ["A homework program has a few dozen lines and one person writes it. Real software can have millions of lines, and many people make it.", "Bài tập lập trình chỉ vài chục dòng, một người viết. Phần mềm thật có thể hàng triệu dòng lệnh, do nhiều người làm."],
        ["So software development is much more than writing code.", "Vì vậy phát triển phần mềm không chỉ là viết code."]
      ],
      hoiGV: [["Before writing code, what must developers know?", "Trước khi viết code, người phát triển phải biết điều gì?", "What the customer needs (khách hàng cần gì)."]],
      lenh: [["Raise your hand: yes or no?", "Giơ tay: đúng hay không?"]],
      tu: [["code", "/kəʊd/", "mã lệnh"], ["million", "/ˈmɪljən/", "triệu"], ["customer", "/ˈkʌstəmə(r)/", "khách hàng"]],
      meo: "Khởi động và Hoạt động 1 SGK tr. 160. Đáp án: Không."
    },

    /* ===== 4. Ba nội dung ===== */
    {
      ppt: 4, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: what is software development? Part two: knowledge and skills of a software developer. Part three: jobs in software development.", "Phần 1: phát triển phần mềm là gì? Phần 2: kiến thức, kĩ năng của người phát triển phần mềm. Phần 3: công việc phát triển phần mềm."]
      ],
      tu: [["knowledge", "/ˈnɒlɪdʒ/", "kiến thức"], ["job", "/dʒɒb/", "công việc"]]
    },

    /* ===== 5. Điều tra khảo sát ===== */
    {
      ppt: 5, tieu: { vi: "1. Điều tra khảo sát", en: "1. Survey" },
      giang: [
        ["Step one: survey. Developers meet the customer and find out what the customer needs.", "Bước 1: điều tra khảo sát. Người phát triển gặp khách hàng, tìm hiểu khách hàng cần gì."],
        ["Here, the shop manager wants to know which goods sell well, whether the staff are working, and the sales and profit.", "Ở đây, chủ cửa hàng muốn biết hàng nào bán chạy, nhân viên có làm việc không, doanh số và lợi nhuận."],
        ["Then they write a requirements document.", "Sau đó họ lập hồ sơ yêu cầu của hệ thống."]
      ],
      hoiGV: [
        ["What does the shop manager want to know?", "Chủ cửa hàng muốn biết những gì?", "Best-selling goods, stock, staff, sales and profit."],
        ["Why must developers talk with the customer first?", "Vì sao người phát triển phải nói chuyện với khách hàng trước?", "To know the requirements (để biết yêu cầu)."]
      ],
      tu: [["survey", "/ˈsɜːveɪ/", "điều tra khảo sát"], ["requirement", "/rɪˈkwaɪəmənt/", "yêu cầu"], ["stock", "/stɒk/", "hàng tồn kho"], ["profit", "/ˈprɒfɪt/", "lợi nhuận"]]
    },

    /* ===== 6. Phân tích hệ thống ===== */
    {
      ppt: 6, tieu: { vi: "2. Phân tích hệ thống", en: "2. System analysis" },
      giang: [
        ["Step two: system analysis. Analysts use the survey documents to describe all the requirements of the software.", "Bước 2: phân tích hệ thống. Chuyên viên phân tích dựa vào tài liệu khảo sát để mô tả đầy đủ yêu cầu của phần mềm."],
        ["The shop software needs three parts: sales management, staff management, and profit calculation with reports.", "Phần mềm cửa hàng cần ba phần: quản lí bán hàng, quản lí nhân viên, tính lợi nhuận và báo cáo."]
      ],
      hoiGV: [["Which part shows the sales of each staff member?", "Phần nào cho biết doanh số của từng nhân viên?", "Staff management (quản lí nhân viên)."]],
      tu: [["analysis", "/əˈnæləsɪs/", "phân tích"], ["analyst", "/ˈænəlɪst/", "chuyên viên phân tích"], ["revenue", "/ˈrevənjuː/", "doanh thu"]],
      meo: "Đã sửa trên trang web: “trong tháng trong năm” thiếu dấu phẩy → “trong tháng, trong năm” (chữ nằm trong SmartArt ở slide 6, 7, 8: sửa diagrams/data2–4.xml và drawing2–4.xml). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 7. Thiết kế hệ thống (bảng) ===== */
    {
      ppt: 7, tieu: { vi: "3. Thiết kế hệ thống: dữ liệu", en: "3. System design: data" },
      giang: [
        ["Step three: system design. Designers use the analysis to design the data, the functions and the interface.", "Bước 3: thiết kế hệ thống. Chuyên viên thiết kế dựa vào tài liệu phân tích để thiết kế dữ liệu, chức năng, giao diện."],
        ["Here are two data tables: a table of goods with code, name, unit, price and quantity, and a table of daily sales.", "Đây là hai bảng dữ liệu: bảng hàng hoá có mã, tên, đơn vị tính, đơn giá, số lượng; và bảng bán hàng theo ngày."]
      ],
      hoiGV: [
        ["What is the code of the fridge?", "Mã hàng của tủ lạnh là gì?", "N0004."],
        ["Why does each item need a code?", "Vì sao mỗi mặt hàng cần một mã hàng?", "So that each item is different and easy to find (để phân biệt, dễ tìm)."]
      ],
      tu: [["design", "/dɪˈzaɪn/", "thiết kế"], ["data", "/ˈdeɪtə/", "dữ liệu"], ["table", "/ˈteɪbl/", "bảng"], ["unit price", "/ˈjuːnɪt praɪs/", "đơn giá"]],
      meo: "Đã sửa trên trang web: “Máy gặt” → “Máy giặt” (bảng hàng hoá). Thầy nên sửa cả trong tệp PowerPoint gốc. Bảng chỉ là dữ liệu minh hoạ: dòng Tivi và một số ô ĐVT để trống, cột Thành tiền không khớp SL bán × đơn giá – không cho học sinh tính từ bảng này."
    },

    /* ===== 8. Thiết kế hệ thống (chức năng) ===== */
    {
      ppt: 8, tieu: { vi: "3. Thiết kế hệ thống: chức năng, giao diện", en: "3. System design: functions and interface" },
      giang: [
        ["Designers also decide the functions, what the software does, and the screens the users see.", "Chuyên viên thiết kế còn định ra các chức năng (phần mềm làm gì) và các màn hình người dùng nhìn thấy."],
        ["The result is a design document for the programmers.", "Kết quả là tài liệu thiết kế cho lập trình viên."]
      ],
      hoiGV: [["Name one function of the shop software.", "Kể một chức năng của phần mềm cửa hàng.", "Calculate the profit / make a revenue report (tính lợi nhuận, báo cáo doanh thu)."]],
      tu: [["function", "/ˈfʌŋkʃn/", "chức năng"], ["interface", "/ˈɪntəfeɪs/", "giao diện"], ["user", "/ˈjuːzə(r)/", "người dùng"]]
    },

    /* ===== 9. Lập trình ===== */
    {
      ppt: 9, tieu: { vi: "4. Lập trình", en: "4. Programming" },
      giang: [
        ["Step four: programming. Programmers use the design documents to create the database and write the code.", "Bước 4: lập trình. Lập trình viên dựa vào tài liệu thiết kế để tạo cơ sở dữ liệu và viết mã lệnh."],
        ["This Python code makes a shopping basket: we can add items, delete items and print the total.", "Đoạn mã Python này tạo giỏ hàng: thêm hàng, xoá hàng và in tổng tiền."]
      ],
      hoiGV: [
        ["What does the add function do?", "Hàm add làm gì?", "It adds an item, its price and quantity, and updates the total (thêm hàng, cập nhật tổng tiền)."],
        ["Is this code longer or shorter than our homework programs?", "Đoạn mã này dài hơn hay ngắn hơn bài tập của em?", "Longer – real software is much longer still (dài hơn, phần mềm thật còn dài hơn rất nhiều)."]
      ],
      tu: [["programmer", "/ˈprəʊɡræmə(r)/", "lập trình viên"], ["database", "/ˈdeɪtəbeɪs/", "cơ sở dữ liệu"], ["shopping basket", "/ˈʃɒpɪŋ ˈbɑːskɪt/", "giỏ hàng"], ["total", "/ˈtəʊtl/", "tổng"]],
      meo: "Đã sửa trên trang web (slide này và slide 10): “def__init__(self,id):” thiếu dấu cách → “def __init__(self,id):” (viết liền sẽ báo SyntaxError). Thầy nên sửa cả trong tệp PowerPoint gốc. Lỗi còn lại KHÔNG sửa được (phải thêm dòng): trong hàm printitems, lệnh print(self.items[i],…) thiếu dòng “for i in range(self.noitems):” ở trên nên chạy sẽ báo NameError (i chưa có). Mã dùng class (lớp) – kiến thức ngoài chương trình Tin 10, chỉ cần học sinh nhìn ra “code thật dài và có nhiều hàm”. Ô Python ở phần thêm sau slide 10 là bản đơn giản dùng danh sách và hàm."
    },

    /* ===== 10. Kiểm thử ===== */
    {
      ppt: 10, tieu: { vi: "5. Kiểm thử", en: "5. Testing" },
      giang: [
        ["Step five: testing. Testers run the program to find and remove errors, and check that every function works as designed.", "Bước 5: kiểm thử. Người kiểm thử chạy chương trình để phát hiện và loại bỏ lỗi, kiểm tra từng chức năng có đúng thiết kế không."],
        ["Look: the program tries to delete “Coffee Mix”, but the basket only has “Coffee”. What should the software do?", "Nhìn xem: chương trình xoá “Coffee Mix” nhưng giỏ chỉ có “Coffee”. Phần mềm nên làm gì?"],
        ["Watch me on the computer of the test run.", "Các em xem thầy/cô làm mẫu trên máy chạy thử."]
      ],
      hoiGV: [
        ["Why do we test with an item that is not in the basket?", "Vì sao lại kiểm thử với mặt hàng không có trong giỏ?", "To see that the program does not crash with unusual input (để chắc chương trình không lỗi với dữ liệu bất thường)."],
        ["Which lessons this year were about errors and testing?", "Bài nào trong năm học về lỗi và kiểm thử?", "Lessons 29 and 30."]
      ],
      lenh: [["Watch carefully. I will show you on my computer.", "Các em quan sát kĩ, thầy/cô làm mẫu trên máy."]],
      tu: [["testing", "/ˈtestɪŋ/", "kiểm thử"], ["tester", "/ˈtestə(r)/", "người kiểm thử"], ["bug", "/bʌɡ/", "lỗi phần mềm"], ["crash", "/kræʃ/", "bị lỗi, dừng đột ngột"]],
      meo: "Slide có video media2.mp4. Video gốc đã bỏ cho trang nhẹ (ảnh trên slide là khung hình của video); GV làm mẫu trực tiếp trên máy hoặc mở video trong tệp PowerPoint gốc. Dòng def __init__ đã sửa như slide 9; lỗi thiếu vòng for trong printitems – xem ghi chú slide 9 (có thể dùng chính lỗi này làm ví dụ “kiểm thử phát hiện lỗi”)."
    },

    /* ---- Thêm: thử ngay – giỏ hàng ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Thử làm lập trình viên và người kiểm thử", en: "Try it: be a programmer and a tester" },
      khoi: [
        { p: { vi: "Ô trái: giỏ hàng đơn giản viết bằng danh sách và hàm (Bài 22, 25–27). Ô phải: kiểm thử hàm tính thành tiền có khuyến mãi – so sánh kết quả với giá trị mong đợi.", en: "Left cell: a simple shopping basket with lists and functions. Right cell: test a function that calculates the amount with a discount – compare the results with the expected values." } },
        { cot: [
          [{ py: "ten_hang = []\ngia = []\nso_luong = []\n\ndef them(ten, g, sl):\n    ten_hang.append(ten)\n    gia.append(g)\n    so_luong.append(sl)\n\ndef tong_tien():\n    tong = 0\n    for i in range(len(ten_hang)):\n        tong = tong + gia[i] * so_luong[i]\n    return tong\n\nthem(\"Chuối\", 5000, 2)\nthem(\"Sữa\", 3000, 1)\nthem(\"Cà phê\", 10000, 2)\nfor i in range(len(ten_hang)):\n    print(ten_hang[i], gia[i], so_luong[i])\nprint(\"Tổng tiền:\", tong_tien())" }],
          [{ py: "def thanh_tien(gia, sl, giam):\n    # giam: phần trăm khuyến mãi (0 đến 100)\n    return gia * sl * (100 - giam) // 100\n\n# Kiểm thử: kết quả chạy phải bằng giá trị mong đợi\nprint(thanh_tien(10000, 2, 0), \"- mong đợi 20000\")\nprint(thanh_tien(10000, 2, 10), \"- mong đợi 18000\")\nprint(thanh_tien(5000, 3, 50), \"- mong đợi 7500\")\nprint(thanh_tien(5000, 3, 100), \"- mong đợi 0\")" }]
        ] }
      ],
      giang: [
        ["Run the left cell. The basket has three items and the total is 33,000 dong.", "Chạy ô trái. Giỏ có ba mặt hàng, tổng tiền 33 000 đồng."],
        ["In the right cell, we are testers. We run the function with test data and compare with the expected results.", "Ở ô phải, ta là người kiểm thử. Chạy hàm với dữ liệu thử và so sánh với kết quả mong đợi."]
      ],
      hoiGV: [
        ["Add “Bánh mì”, 15000, 1 to the basket. What is the new total?", "Thêm “Bánh mì”, 15000, 1 vào giỏ. Tổng tiền mới là bao nhiêu?", "48000."],
        ["If a programmer writes gia * sl * giam // 100, which test fails?", "Nếu lập trình viên viết gia * sl * giam // 100 thì phép thử nào sai?", "All of them except 50% (chỉ phép thử 50% còn đúng) – that is why we need many test cases."]
      ],
      lenh: [["Change the code and click Run.", "Sửa mã rồi bấm Chạy."]],
      tu: [["test case", "/test keɪs/", "phép thử, bộ dữ liệu thử"], ["expected", "/ɪkˈspektɪd/", "mong đợi"], ["discount", "/ˈdɪskaʊnt/", "khuyến mãi, giảm giá"]],
      meo: "Lần chạy đầu máy tải Python khoảng 10–30 giây, thầy/cô nên bấm Chạy trước khi vào tiết. Kết quả ô trái: 3 dòng hàng và Tổng tiền: 33000. Ô phải: 20000, 18000, 7500, 0 – khớp giá trị mong đợi."
    },

    /* ===== 11. Chuyển giao ===== */
    {
      ppt: 11, tieu: { vi: "6. Chuyển giao", en: "6. Delivery" },
      giang: [
        ["Step six: delivery. Developers install the software, set up the first data, and show the customer how to use it.", "Bước 6: chuyển giao. Cài đặt phần mềm, khởi tạo dữ liệu, hướng dẫn khách hàng sử dụng."]
      ],
      hoiGV: [["What does the shop need before using the software?", "Cửa hàng cần gì trước khi dùng phần mềm?", "The software installed, the data of goods and staff entered, and training (cài đặt, nhập dữ liệu, hướng dẫn)."]],
      tu: [["delivery", "/dɪˈlɪvəri/", "chuyển giao"], ["install", "/ɪnˈstɔːl/", "cài đặt"], ["user guide", "/ˈjuːzə(r) ɡaɪd/", "hướng dẫn sử dụng"]]
    },

    /* ===== 12. Bảo trì ===== */
    {
      ppt: 12, tieu: { vi: "7. Bảo trì", en: "7. Maintenance" },
      giang: [
        ["Step seven: maintenance. New software can still have bugs or miss some needs of the users.", "Bước 7: bảo trì. Phần mềm mới đưa vào dùng vẫn có thể còn lỗi hoặc chưa đáp ứng đủ yêu cầu."],
        ["Maintenance fixes errors completely and upgrades the features and the interface. It can be a new round of development.", "Bảo trì khắc phục triệt để lỗi, nâng cấp tính năng và giao diện. Đây có thể là một vòng phát triển mới."]
      ],
      hoiGV: [["Why do apps on your phone often ask you to update?", "Vì sao ứng dụng trên điện thoại hay đòi cập nhật?", "To fix bugs and add new features – that is maintenance (sửa lỗi, thêm tính năng: bảo trì)."]],
      tu: [["maintenance", "/ˈmeɪntənəns/", "bảo trì"], ["upgrade", "/ˌʌpˈɡreɪd/", "nâng cấp"], ["feature", "/ˈfiːtʃə(r)/", "tính năng"], ["update", "/ˌʌpˈdeɪt/", "cập nhật"]]
    },

    /* ===== 13. Vòng 7 công đoạn ===== */
    {
      ppt: 13, tieu: { vi: "Các công đoạn phát triển phần mềm", en: "The stages of software development" },
      giang: [
        ["Let's put the seven stages together: survey, analysis, design, programming, testing, delivery and maintenance.", "Ghép bảy công đoạn lại: điều tra khảo sát, phân tích, thiết kế, lập trình, kiểm thử, chuyển giao, bảo trì."],
        ["They make a cycle: after maintenance, a new round can start again.", "Chúng tạo thành một vòng: sau bảo trì, có thể bắt đầu một vòng mới."]
      ],
      hoiGV: [
        ["Which stage comes after design?", "Công đoạn nào đứng sau thiết kế?", "Programming (lập trình)."],
        ["Why is it drawn as a circle?", "Vì sao lại vẽ thành vòng tròn?", "Because maintenance can start a new round (bảo trì có thể mở ra vòng phát triển mới)."]
      ],
      tu: [["stage", "/steɪdʒ/", "công đoạn"], ["cycle", "/ˈsaɪkl/", "vòng, chu trình"]],
      meo: "Ứng với hình 7 công đoạn SGK tr. 160 (SGK không đánh số hình)."
    },

    /* ===== 14. Quản trị dự án ===== */
    {
      ppt: 14, tieu: { vi: "Quản trị dự án", en: "Project management" },
      giang: [
        ["Over all seven stages, there is project management.", "Bao trùm lên cả bảy công đoạn là quản trị dự án phần mềm."],
        ["It includes planning, coordinating people, money and equipment, and quality control, to make sure the project succeeds.", "Gồm lập kế hoạch, điều phối nhân sự, tài chính, phương tiện, kiểm soát chất lượng, để đảm bảo dự án thành công."]
      ],
      hoiGV: [["Who decides how many programmers work on the project?", "Ai quyết định có bao nhiêu lập trình viên làm dự án?", "The project manager (người quản trị dự án)."]],
      tu: [["project", "/ˈprɒdʒekt/", "dự án"], ["plan", "/plæn/", "lập kế hoạch"], ["coordinate", "/kəʊˈɔːdɪneɪt/", "điều phối"], ["quality control", "/ˈkwɒləti kənˈtrəʊl/", "kiểm soát chất lượng"]],
      meo: "SGK tr. 161 còn nêu “phương tiện” trong các việc điều phối (nhân sự, tài chính, phương tiện)."
    },

    /* ===== 15. Ghi nhớ ===== */
    {
      ppt: 15, tieu: { vi: "Ghi nhớ: phát triển phần mềm", en: "Remember: software development" },
      giang: [
        ["Remember: software development includes survey, system analysis and design, programming, testing, delivery, maintenance and project management.", "Ghi nhớ: phát triển phần mềm gồm điều tra khảo sát, phân tích và thiết kế hệ thống, lập trình, kiểm thử, chuyển giao, bảo trì và quản trị dự án."],
        ["Programming is only one of these activities. Everyone who takes part is called a software developer.", "Lập trình chỉ là một hoạt động trong đó. Những người tham gia đều gọi là người phát triển phần mềm."]
      ],
      hoiGV: [["Is a tester a software developer?", "Người kiểm thử có phải là người phát triển phần mềm không?", "Yes – everyone in the process is a software developer (có)."]],
      lenh: [["Copy this into your notebook.", "Các em chép phần này vào vở."]],
      tu: [["activity", "/ækˈtɪvəti/", "hoạt động"], ["include", "/ɪnˈkluːd/", "bao gồm"]]
    },

    /* ---- Thêm: từ vựng 7 công đoạn ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Từ vựng: các công đoạn phát triển phần mềm", en: "Vocabulary: the stages of software development" },
      khoi: [
        { bang: {
          dau: [{ vi: "Công đoạn", en: "Stage" }, { vi: "Việc chính", en: "Main work" }],
          hang: [
            [{ vi: "1. Điều tra khảo sát – survey", en: "1. Survey" }, { vi: "Gặp khách hàng, tìm hiểu yêu cầu, lập hồ sơ yêu cầu.", en: "Meet the customer, find out the requirements, write them down." }],
            [{ vi: "2. Phân tích hệ thống – system analysis", en: "2. System analysis" }, { vi: "Mô tả đầy đủ yêu cầu của phần mềm.", en: "Describe all the requirements of the software." }],
            [{ vi: "3. Thiết kế hệ thống – system design", en: "3. System design" }, { vi: "Thiết kế tổng thể, dữ liệu, chức năng, giao diện.", en: "Design the whole system, the data, the functions and the interface." }],
            [{ vi: "4. Lập trình – programming", en: "4. Programming" }, { vi: "Tạo cơ sở dữ liệu, viết mã lệnh.", en: "Create the database and write the code." }],
            [{ vi: "5. Kiểm thử – testing", en: "5. Testing" }, { vi: "Phát hiện và loại bỏ lỗi, kiểm tra chức năng.", en: "Find and remove errors, check the functions." }],
            [{ vi: "6. Chuyển giao – delivery", en: "6. Delivery" }, { vi: "Cài đặt, khởi tạo dữ liệu, hướng dẫn sử dụng.", en: "Install, set up the data, train the users." }],
            [{ vi: "7. Bảo trì – maintenance", en: "7. Maintenance" }, { vi: "Khắc phục lỗi, nâng cấp tính năng, giao diện.", en: "Fix errors, upgrade features and the interface." }]
          ]
        } }
      ],
      giang: [
        ["Repeat after me: survey, analysis, design, programming, testing, delivery, maintenance.", "Đọc theo thầy/cô: survey, analysis, design, programming, testing, delivery, maintenance."],
        ["Now close your eyes. Can you say the seven stages in order?", "Bây giờ nhắm mắt lại. Em có nói được bảy công đoạn theo thứ tự không?"]
      ],
      hoiGV: [["Say the seven stages in order, in English.", "Nói bảy công đoạn theo thứ tự bằng tiếng Anh.", "Survey, analysis, design, programming, testing, delivery, maintenance."]],
      lenh: [["Repeat after me.", "Các em đọc theo thầy/cô."], ["Close your eyes.", "Các em nhắm mắt lại."]],
      tu: [["in order", "/ɪn ˈɔːdə(r)/", "theo thứ tự"]]
    },

    /* ===== 16. Câu hỏi SGK ===== */
    {
      ppt: 16, tieu: { vi: "Câu hỏi: điều nào đúng nhất?", en: "Question: which is the most correct?" },
      giang: [
        ["Which statement about software development is the most correct?", "Điều nào đúng nhất khi nói về phát triển phần mềm?"],
        ["The answer is C: software development is a process with many tasks and activities, and it can be repeated.", "Đáp án C: phát triển phần mềm là quá trình gồm nhiều công việc và hoạt động, có thể lặp đi lặp lại."]
      ],
      hoiGV: [
        ["Why is A not correct?", "Vì sao A chưa đúng?", "Programming is only one activity (lập trình chỉ là một hoạt động)."],
        ["Why is C better than B?", "Vì sao C tốt hơn B?", "Because maintenance can start a new round – the process can repeat (có thể lặp lại)."]
      ],
      tu: [["process", "/ˈprəʊses/", "quá trình, quy trình"], ["repeat", "/rɪˈpiːt/", "lặp lại"]],
      meo: "Câu hỏi SGK tr. 161: A. là lập trình; B. quá trình gồm nhiều công việc và hoạt động; C. … có thể lặp đi lặp lại; D. là quản trị dự án. Đáp án C."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Công đoạn nào dựa vào tài liệu thiết kế để tạo cơ sở dữ liệu và viết mã lệnh?", en: "Which stage uses the design documents to create the database and write the code?" },
          chon: [{ vi: "Phân tích hệ thống", en: "System analysis" }, { vi: "Lập trình", en: "Programming" }, { vi: "Chuyển giao", en: "Delivery" }, { vi: "Bảo trì", en: "Maintenance" }],
          dung: 1,
          giai: { vi: "Lập trình: dựa vào tài liệu thiết kế, lập trình viên tạo cơ sở dữ liệu nếu cần và viết mã.", en: "Programming: programmers use the design documents to create the database and write the code." }
        } },
        { hoi: {
          cau: { vi: "Cài đặt, khởi tạo dữ liệu và hướng dẫn sử dụng thuộc công đoạn nào?", en: "Installing, setting up the data and training the users belong to which stage?" },
          chon: [{ vi: "Kiểm thử", en: "Testing" }, { vi: "Thiết kế hệ thống", en: "System design" }, { vi: "Chuyển giao", en: "Delivery" }, { vi: "Điều tra khảo sát", en: "Survey" }],
          dung: 2,
          giai: { vi: "Chuyển giao: cài đặt, khởi tạo dữ liệu, hướng dẫn sử dụng và chuyển giao.", en: "Delivery: installing, setting up data, training and handing over." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 17. Chuyển sang phần 2 ===== */
    {
      ppt: 17, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: the knowledge and skills of a software developer.", "Bây giờ chúng ta chuyển sang phần 2: kiến thức, kĩ năng của người phát triển phần mềm."]],
      hoiGV: [["True or false: all software developers have the same role.", "Đúng hay sai: tất cả người phát triển phần mềm đều có vai trò như nhau.", "False – there are programmers, software engineers and project managers (sai)."]],
      meo: "Hoạt động 2 SGK tr. 161. Đáp án: Sai."
    },

    /* ===== 18. Ba vị trí ===== */
    {
      ppt: 18, tieu: { vi: "Ba vị trí chính", en: "Three main roles" },
      giang: [
        ["There are three main roles. Programmers write code; they can also test, deliver and maintain software.", "Có ba vị trí chính. Lập trình viên viết code; họ cũng có thể kiểm thử, chuyển giao, bảo trì."],
        ["Software engineers organise the work: they do analysis and design, and they may manage the project.", "Kĩ sư phần mềm tổ chức làm phần mềm: phân tích, thiết kế, có thể quản trị dự án."],
        ["The project manager runs the whole project from the start to the end.", "Người quản trị dự án điều hành toàn bộ dự án từ đầu đến cuối."]
      ],
      hoiGV: [["Which role is like an architect? Which role is like a builder?", "Vị trí nào giống kiến trúc sư? Vị trí nào giống thợ xây?", "Software engineer – architect; programmer – builder (kĩ sư phần mềm – kiến trúc sư; lập trình viên – thợ xây)."]],
      tu: [["role", "/rəʊl/", "vai trò, vị trí"], ["software engineer", "/ˈsɒftweə(r) ˌendʒɪˈnɪə(r)/", "kĩ sư phần mềm"], ["project manager", "/ˈprɒdʒekt ˈmænɪdʒə(r)/", "người quản trị dự án"], ["builder", "/ˈbɪldə(r)/", "thợ xây"]],
      meo: "SGK tr. 162: sự khác biệt giữa kĩ sư phần mềm và lập trình viên tương tự như giữa kiến trúc sư và thợ xây."
    },

    /* ===== 19. Yêu cầu từng vị trí ===== */
    {
      ppt: 19, tieu: { vi: "Kiến thức, kĩ năng của từng vị trí", en: "Knowledge and skills for each role" },
      giang: [
        ["Programmers must know and use programming languages well, and know algorithms, data structures, computer science and AI.", "Lập trình viên cần thành thạo ngôn ngữ lập trình, có kiến thức thuật toán, cấu trúc dữ liệu, khoa học máy tính, trí tuệ nhân tạo."],
        ["Software engineers need technology, logic, analysis and design, and they must understand the work in the application field. For example, to write accounting software, you must understand accounting.", "Kĩ sư phần mềm cần hiểu công nghệ, logic, phân tích, thiết kế và hiểu công việc trong lĩnh vực ứng dụng. Ví dụ viết phần mềm kế toán thì phải hiểu nghề kế toán."],
        ["Project managers need vision, they know the process and technology trends, and they can organise, plan and coordinate resources.", "Người quản trị dự án cần tầm nhìn, hiểu quy trình làm phần mềm, xu hướng công nghệ, biết tổ chức, lập kế hoạch, điều phối nguồn lực."]
      ],
      hoiGV: [
        ["Which role needs to plan and coordinate resources?", "Vị trí nào cần lập kế hoạch, điều phối nguồn lực?", "The project manager."],
        ["What personal qualities does a programmer need?", "Lập trình viên cần đức tính gì?", "Being careful and paying attention to details (cẩn thận, tỉ mỉ)."]
      ],
      tu: [["algorithm", "/ˈælɡərɪðəm/", "thuật toán"], ["data structure", "/ˈdeɪtə ˈstrʌktʃə(r)/", "cấu trúc dữ liệu"], ["trend", "/trend/", "xu hướng"], ["resource", "/rɪˈsɔːs/", "nguồn lực"], ["careful", "/ˈkeəfl/", "cẩn thận"]],
      meo: "SGK tr. 162 nhấn mạnh thêm đức tính cẩn thận, tỉ mỉ và làm chủ môi trường lập trình của lập trình viên – slide chưa ghi, thầy nói thêm."
    },

    /* ===== 20. Đáp án ghép ===== */
    {
      ppt: 20, tieu: { vi: "Câu hỏi: ghép hoạt động với tố chất", en: "Question: match activities with qualities" },
      giang: [
        ["Match each activity with the right qualities: a) careful, b) able to learn the application field, c) good at maths and algorithms, d) masters the programming language, e) knows technology, g) has vision and can organise resources.", "Ghép mỗi hoạt động với tố chất: a) cẩn thận, tỉ mỉ; b) khả năng học hỏi nghiệp vụ; c) giỏi toán, thuật toán; d) làm chủ ngôn ngữ lập trình; e) hiểu biết công nghệ; g) tầm nhìn, tổ chức, điều phối nguồn lực."],
        ["Look at the answers on the slide. Do you agree?", "Xem đáp án trên slide. Các em có đồng ý không?"]
      ],
      hoiGV: [
        ["Which quality is the most important for a programmer?", "Tố chất nào quan trọng nhất với lập trình viên?", "d) masters the programming language (làm chủ ngôn ngữ lập trình)."],
        ["Which quality belongs only to project management?", "Tố chất nào chỉ dành cho quản trị dự án?", "g) vision, organising and coordinating resources."]
      ],
      tu: [["match", "/mætʃ/", "ghép nối"], ["vision", "/ˈvɪʒn/", "tầm nhìn"], ["master", "/ˈmɑːstə(r)/", "làm chủ, thành thạo"]],
      meo: "Câu hỏi SGK tr. 163 (SGK đánh a, b, c, d, e, g – không có f). SGK không cho đáp án; đáp án trên slide: 1) a, b, c, d; 2) a, b, c, e; 3) a, b, g – rộng hơn cách hiểu sát SGK (1) a, c, d; 2) b, c; 3) e, g). Tố chất e “hiểu biết công nghệ” khớp với yêu cầu người quản trị dự án trong SGK (“hiểu biết xu hướng công nghệ”) – thầy có thể cho học sinh thảo luận, chấp nhận nhiều cách ghép hợp lí. Cặp chắc chắn: d – lập trình, b – phân tích thiết kế, g – quản trị dự án."
    },

    /* ---- Thêm: từ vựng nghề + What job do you want? ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Từ vựng nghề nghiệp: What job do you want?", en: "Job words: What job do you want?" },
      khoi: [
        { bang: {
          dau: [{ vi: "Nghề (tiếng Anh)", en: "Job" }, { vi: "Làm gì?", en: "What does he/she do?" }],
          hang: [
            [{ vi: "programmer – lập trình viên", en: "programmer" }, { vi: "Viết mã lệnh theo thiết kế.", en: "writes code from the design." }],
            [{ vi: "software engineer – kĩ sư phần mềm", en: "software engineer" }, { vi: "Phân tích, thiết kế, tổ chức làm phần mềm.", en: "analyses, designs and organises software projects." }],
            [{ vi: "tester – người kiểm thử", en: "tester" }, { vi: "Tìm lỗi trong phần mềm.", en: "finds bugs in software." }],
            [{ vi: "project manager – người quản trị dự án", en: "project manager" }, { vi: "Lập kế hoạch, điều phối người và tiền.", en: "plans and coordinates people and money." }],
            [{ vi: "web developer – lập trình viên web", en: "web developer" }, { vi: "Làm trang web, ứng dụng web.", en: "makes websites and web apps." }],
            [{ vi: "game developer – lập trình viên trò chơi", en: "game developer" }, { vi: "Làm trò chơi trên máy tính, điện thoại.", en: "makes computer and mobile games." }]
          ]
        } },
        { p: { vi: "Thảo luận theo cặp:", en: "Pair work:" } },
        { ds: [
          { vi: "A: What job do you want to do in the future? – B: I want to be a/an … .", en: "A: What job do you want to do in the future? – B: I want to be a/an … ." },
          { vi: "A: Why? – B: Because I like … / I am good at … .", en: "A: Why? – B: Because I like … / I am good at … ." },
          { vi: "A: What do you need to learn? – B: I need to learn … (maths, English, Python…).", en: "A: What do you need to learn? – B: I need to learn … (maths, English, Python…)." }
        ] }
      ],
      giang: [
        ["Let's learn some job words. Repeat after me: programmer, software engineer, tester, project manager.", "Cùng học từ chỉ nghề. Đọc theo thầy/cô: programmer, software engineer, tester, project manager."],
        ["Now ask your partner: What job do you want to do in the future?", "Bây giờ hỏi bạn bên cạnh: Sau này bạn muốn làm nghề gì?"]
      ],
      hoiGV: [
        ["What job do you want to do in the future?", "Sau này em muốn làm nghề gì?", "I want to be a programmer / a teacher / a doctor… (tự do)."],
        ["What does a tester do?", "Tester làm gì?", "He or she finds bugs in software (tìm lỗi phần mềm)."]
      ],
      lenh: [["Repeat after me.", "Các em đọc theo thầy/cô."], ["Ask and answer in pairs.", "Hỏi và trả lời theo cặp."], ["Speak loudly, please.", "Em nói to lên nhé."]],
      tu: [["web developer", "/web dɪˈveləpə(r)/", "lập trình viên web"], ["game developer", "/ɡeɪm dɪˈveləpə(r)/", "lập trình viên trò chơi"], ["future", "/ˈfjuːtʃə(r)/", "tương lai"]],
      meo: "Gọi 3–4 cặp nói trước lớp; khuyến khích học sinh nói cả nghề không thuộc tin học. Có thể nối với Bài 33 (graphic designer, UI designer)."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2: các vị trí", en: "Quick check 2: the roles" },
      khoi: [
        { hoi: {
          cau: { vi: "Sự khác biệt giữa kĩ sư phần mềm và lập trình viên giống như giữa …", en: "The difference between a software engineer and a programmer is like the difference between …" },
          chon: [{ vi: "bác sĩ và y tá", en: "a doctor and a nurse" }, { vi: "kiến trúc sư và thợ xây", en: "an architect and a builder" }, { vi: "giáo viên và học sinh", en: "a teacher and a student" }, { vi: "người bán và người mua", en: "a seller and a buyer" }],
          dung: 1,
          giai: { vi: "SGK tr. 162: tương tự như giữa kiến trúc sư và thợ xây trong xây dựng công trình.", en: "Textbook, page 162: like an architect and a builder in construction." }
        } },
        { hoi: {
          cau: { vi: "Hoạt động nào xuyên suốt quá trình sản xuất phần mềm, có vai trò cốt yếu với dự án lớn?", en: "Which activity runs through the whole process and is key for big projects?" },
          chon: [{ vi: "Kiểm thử", en: "Testing" }, { vi: "Lập trình", en: "Programming" }, { vi: "Quản trị dự án", en: "Project management" }, { vi: "Chuyển giao", en: "Delivery" }],
          dung: 2,
          giai: { vi: "Quản trị dự án xuyên suốt quá trình hình thành, triển khai và kết thúc dự án.", en: "Project management runs from the start to the end of the project." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]]
    },

    /* ===== 21. Chuyển sang phần 3 ===== */
    {
      ppt: 21, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now let's move on to part three: jobs in software development.", "Bây giờ chúng ta chuyển sang phần 3: công việc phát triển phần mềm."]],
      hoiGV: [["How can you become a software developer?", "Làm thế nào để trở thành người phát triển phần mềm?", "Take programming courses, study IT at university, and get experience (học khoá lập trình, học đại học CNTT, tích luỹ kinh nghiệm)."]],
      meo: "Hoạt động 3 SGK tr. 163."
    },

    /* ===== 22. Ngành học ===== */
    {
      ppt: 22, tieu: { vi: "Học ở đâu, học ngành gì?", en: "Where and what to study" },
      giang: [
        ["You can start with programming courses at training centres, vocational schools, or companies.", "Các em có thể bắt đầu với các khoá học lập trình ở trung tâm, trường nghề hoặc công ty."],
        ["To be a software engineer, study at university: informatics, software engineering, computer engineering, computer science or information technology.", "Muốn làm kĩ sư phần mềm, hãy học đại học các ngành: tin học, kĩ thuật phần mềm, kĩ thuật máy tính, khoa học máy tính, công nghệ thông tin."]
      ],
      hoiGV: [["Which programme do you like? Why?", "Em thích ngành nào? Vì sao?", "Computer science, because I like algorithms… (tự do)."]],
      tu: [["course", "/kɔːs/", "khoá học"], ["computer science", "/kəmˈpjuːtə(r) ˈsaɪəns/", "khoa học máy tính"], ["information technology (IT)", "/ˌɪnfəˈmeɪʃn tekˈnɒlədʒi/", "công nghệ thông tin"], ["software engineering", "/ˈsɒftweə(r) ˌendʒɪˈnɪərɪŋ/", "kĩ thuật phần mềm"]]
    },

    /* ===== 23. Công việc ===== */
    {
      ppt: 23, tieu: { vi: "Các lĩnh vực công việc", en: "Kinds of software jobs" },
      giang: [
        ["After graduating, you can work in many fields: application programming, user interface development, web development.", "Tốt nghiệp xong, em có thể làm nhiều lĩnh vực: lập trình ứng dụng, phát triển giao diện người dùng, phát triển ứng dụng web."],
        ["AI and machine learning programming: programs that copy human actions and can learn and improve.", "Lập trình trí tuệ nhân tạo, máy học: chương trình bắt chước hành động con người, có khả năng học và cải thiện kết quả."],
        ["Game development and mobile app development.", "Phát triển trò chơi và phát triển ứng dụng di động."]
      ],
      hoiGV: [
        ["Which field makes apps like Zalo on your phone?", "Lĩnh vực nào làm ra ứng dụng như Zalo trên điện thoại?", "Mobile app development (phát triển ứng dụng di động)."],
        ["Which field do you find the most interesting?", "Em thấy lĩnh vực nào thú vị nhất?", "Game development… (tự do)."]
      ],
      tu: [["application", "/ˌæplɪˈkeɪʃn/", "ứng dụng"], ["mobile app", "/ˈməʊbaɪl æp/", "ứng dụng di động"], ["machine learning", "/məˈʃiːn ˈlɜːnɪŋ/", "máy học"], ["game", "/ɡeɪm/", "trò chơi"]],
      meo: "SGK tr. 163 còn có: phần mềm hệ thống, quản trị hệ thống thông tin, kho dữ liệu; “Lập trình trí tuệ nhân tạo/máy học”."
    },

    /* ===== 24. Nhu cầu ===== */
    {
      ppt: 24, tieu: { vi: "Nhu cầu và cơ hội việc làm", en: "Demand and job opportunities" },
      giang: [
        ["The demand for software developers is very high and keeps growing, because every job uses computing.", "Nhu cầu nghề phát triển phần mềm rất lớn và ngày càng tăng vì mọi ngành nghề đều ứng dụng tin học."],
        ["In Viet Nam, software developers are the biggest group in IT recruitment. AI, IoT, cloud computing and blockchain open many new jobs.", "Ở Việt Nam, nhu cầu nhân lực phát triển phần mềm chiếm tỉ lệ cao nhất trong tuyển dụng CNTT. AI, IoT, điện toán đám mây, chuỗi khối mở ra nhiều cơ hội."],
        ["IT graduates can be software engineers, hardware engineers or network administrators.", "Người tốt nghiệp CNTT có thể làm kĩ sư phần mềm, kĩ sư phần cứng hoặc quản trị mạng."]
      ],
      hoiGV: [
        ["What do you think about job opportunities for software developers?", "Em đánh giá thế nào về cơ hội việc làm của nghề phát triển phần mềm?", "Very good – the demand is high and growing (rất rộng mở)."],
        ["Where can you look for software jobs?", "Em có thể tìm việc phát triển phần mềm ở đâu?", "Job fairs (FPT, Viettel, VNPT, universities) and websites like TopDev, Vietnamworks, LinkedIn."]
      ],
      tu: [["demand", "/dɪˈmɑːnd/", "nhu cầu"], ["recruitment", "/rɪˈkruːtmənt/", "tuyển dụng"], ["hardware engineer", "/ˈhɑːdweə(r) ˌendʒɪˈnɪə(r)/", "kĩ sư phần cứng"], ["network administrator", "/ˈnetwɜːk ədˈmɪnɪstreɪtə(r)/", "quản trị mạng"], ["job fair", "/dʒɒb feə(r)/", "hội chợ việc làm"]],
      meo: "Đã sửa trên trang web: “sản suất” → “sản xuất”; “(công ty viễn thông, ngân hàng, cơ quan, cơ quan)” lặp từ → “(công ty viễn thông, ngân hàng, cơ quan)”. Thầy nên sửa cả trong tệp PowerPoint gốc. Đây là Câu hỏi 1, 2 SGK tr. 164; SGK nêu nơi tìm việc: hội chợ việc làm (tỉnh, thành phố, FPT, Viettel, VNPT, các trường đại học), trang TopDev, Vietnamworks, LinkedIn."
    },

    /* ---- Thêm: kiểm tra nhanh 3 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 3: học tập và việc làm", en: "Quick check 3: study and jobs" },
      khoi: [
        { hoi: {
          cau: { vi: "Muốn làm kĩ sư phần mềm, em cần theo học …", en: "To become a software engineer, you need to study …" },
          chon: [{ vi: "đại học về tin học hay công nghệ thông tin", en: "informatics or IT at university" }, { vi: "chỉ một khoá học 1 tuần", en: "only a one-week course" }, { vi: "trường mĩ thuật", en: "an art school" }, { vi: "không cần học gì", en: "nothing" }],
          dung: 0,
          giai: { vi: "SGK tr. 163: muốn ở vị trí kĩ sư phần mềm, cần theo học bậc đại học về tin học hay công nghệ thông tin.", en: "Textbook, page 163: a software engineer needs a university degree in informatics or IT." }
        } },
        { hoi: {
          cau: { vi: "Trang nào chuyên về tuyển dụng (theo SGK)?", en: "Which one is a recruitment website (textbook)?" },
          chon: [{ vi: "TopDev", en: "TopDev" }, { vi: "Python IDLE", en: "Python IDLE" }, { vi: "Inkscape", en: "Inkscape" }, { vi: "Excel", en: "Excel" }],
          dung: 0,
          giai: { vi: "TopDev, Vietnamworks, LinkedIn là trang tuyển dụng.", en: "TopDev, Vietnamworks and LinkedIn are recruitment websites." }
        } }
      ],
      lenh: [["Choose the correct answer.", "Các em chọn đáp án đúng."]],
      meo: "Nhắc an toàn khi tìm việc trên mạng (Bài 9): không gửi thông tin cá nhân, không nộp tiền cho trang tuyển dụng lạ."
    },

    /* ===== 25. Luyện tập ===== */
    {
      ppt: 25, tieu: { vi: "Luyện tập", en: "Exercises" },
      giang: [
        ["Exercise 1: describe the software development process: survey, analysis, design, programming, testing, delivery and maintenance. Project management covers all of them.", "Bài 1: mô tả quy trình phát triển phần mềm: điều tra khảo sát → phân tích → thiết kế → lập trình → kiểm thử → chuyển giao → bảo trì; quản trị dự án bao trùm toàn bộ."],
        ["Exercise 2: to study software development, prepare well in maths and computer science, and also English.", "Bài 2: để học ngành phát triển phần mềm, cần chuẩn bị tốt toán, tin học, và cả tiếng Anh."],
        ["Exercise 3: name some application software you know: Word, Excel, PowerPoint, Zalo, Zoom…", "Bài 3: kể một vài phần mềm ứng dụng em biết: Word, Excel, PowerPoint, Zalo, Zoom…"]
      ],
      hoiGV: [
        ["Why is English useful for programmers?", "Vì sao tiếng Anh có ích cho lập trình viên?", "Keywords, documents and tools are in English (từ khóa, tài liệu, công cụ đều bằng tiếng Anh)."],
        ["Name two application software you use at school.", "Kể hai phần mềm ứng dụng em dùng ở trường.", "Word, PowerPoint, Python IDLE…"]
      ],
      tu: [["application software", "/ˌæplɪˈkeɪʃn ˈsɒftweə(r)/", "phần mềm ứng dụng"], ["describe", "/dɪˈskraɪb/", "mô tả"]],
      meo: "Đã sửa trên trang web: “Để hoc ngành” → “Để học ngành”. Thầy nên sửa cả trong tệp PowerPoint gốc. Bài 1 trên slide chưa nhắc quản trị dự án (bao trùm toàn bộ); Bài 2 nên thêm Tiếng Anh, Vật lí (các tổ hợp xét tuyển thường có Toán, Lí, Anh)."
    },

    /* ===== 26. Vận dụng 1 ===== */
    {
      ppt: 26, tieu: { vi: "Vận dụng 1: trường đại học, khối thi", en: "Application 1: universities and exam groups" },
      giang: [
        ["Application 1: which universities near you teach software development? What subject groups do they use?", "Vận dụng 1: trường đại học nào gần nơi em ở đào tạo phát triển phần mềm? Khối thi là gì?"],
        ["Here are some universities in Ha Noi. They often use group A (maths, physics, chemistry) and A1 (maths, physics, English).", "Đây là một số trường ở Hà Nội. Thường xét khối A (Toán, Lí, Hoá) và A1 (Toán, Lí, Anh)."]
      ],
      hoiGV: [["Which universities near An Giang teach IT or software engineering?", "Gần An Giang có trường nào đào tạo CNTT, kĩ thuật phần mềm?", "An Giang University, Can Tho University… (học sinh tự tra cứu đề án tuyển sinh)."]],
      lenh: [["Find the information at home and share it with the class.", "Các em tìm thông tin ở nhà và chia sẻ với lớp."]],
      tu: [["subject group", "/ˈsʌbdʒɪkt ɡruːp/", "khối thi, tổ hợp môn"], ["admission", "/ədˈmɪʃn/", "tuyển sinh"]],
      meo: "Các trường trên slide đều ở Hà Nội, trong khi SGK hỏi trường ở khu vực em sinh sống: gợi ý cho học sinh An Giang tìm hiểu Trường Đại học An Giang (ĐHQG TP.HCM), Trường Đại học Cần Thơ (Trường CNTT&TT) và các trường ở TP.HCM; tổ hợp thường gặp A00, A01, D01, D07. Học sinh tự kiểm tra đề án tuyển sinh năm hiện hành (tổ hợp thay đổi theo năm)."
    },

    /* ===== 27. Vận dụng 2 ===== */
    {
      ppt: 27, tieu: { vi: "Vận dụng 2: trung tâm dạy nghề", en: "Application 2: training centres" },
      giang: [
        ["Application 2: are there software training centres in your province? What courses do they offer?", "Vận dụng 2: tỉnh em có trung tâm dạy nghề phát triển phần mềm không? Họ có những khoá học nào?"],
        ["For example, FPT-Aptech teaches web design, object-oriented programming, software analysis and design, and mobile app programming.", "Ví dụ FPT-Aptech dạy thiết kế web, lập trình hướng đối tượng, phân tích thiết kế phần mềm, lập trình ứng dụng di động."]
      ],
      hoiGV: [["Would you like to take a programming course? Which one?", "Em có muốn học một khoá lập trình không? Khoá nào?", "Yes, mobile app programming… (tự do)."]],
      tu: [["training centre", "/ˈtreɪnɪŋ ˈsentə(r)/", "trung tâm đào tạo"], ["object-oriented programming", "/ˈɒbdʒɪkt ˈɔːrientɪd ˈprəʊɡræmɪŋ/", "lập trình hướng đối tượng"]],
      meo: "Đã sửa trên trang web: “Bách khoa Aptechs” → “Bách khoa Aptech”. Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 28. Vận dụng 3 ===== */
    {
      ppt: 28, tieu: { vi: "Vận dụng 3: doanh nghiệp phần mềm", en: "Application 3: software companies" },
      giang: [
        ["Application 3: is there a software company in your province? Do they train new developers?", "Vận dụng 3: tỉnh em có doanh nghiệp phát triển phần mềm không? Họ có đào tạo người mới không?"],
        ["For example, FPT trains C, Java and JavaScript programming, mobile programming, web development, and software architecture and design.", "Ví dụ FPT đào tạo lập trình C, Java, JavaScript, lập trình di động, phát triển ứng dụng web, kiến trúc và thiết kế phần mềm."]
      ],
      hoiGV: [["Which programming language did we learn this year?", "Năm nay chúng ta học ngôn ngữ lập trình nào?", "Python."]],
      lenh: [["Share what you find in our class group.", "Chia sẻ thông tin tìm được vào nhóm lớp."]],
      tu: [["company", "/ˈkʌmpəni/", "công ty, doanh nghiệp"], ["software architecture", "/ˈsɒftweə(r) ˈɑːkɪtektʃə(r)/", "kiến trúc phần mềm"]]
    },

    /* ---- Thêm: AI hỗ trợ lập trình ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "AI hỗ trợ lập trình – dùng có trách nhiệm", en: "AI coding assistants – use them responsibly" },
      khoi: [
        { p: { vi: "Nhiều lập trình viên dùng trợ lí AI để giải thích mã, gợi ý cách sửa lỗi, viết phép thử. Ví dụ câu hỏi (prompt) tốt:", en: "Many programmers use AI assistants to explain code, suggest fixes and write tests. Example of a good prompt:" } },
        { ma: "I am a Grade 10 student. This Python function should give\n18000 for thanh_tien(10000, 2, 10), but it gives 2000:\n\ndef thanh_tien(gia, sl, giam):\n    return gia * sl * giam // 100\n\nGive me a hint about the bug. Do not write the code for me." },
        { ds: [
          { vi: "Nhờ AI gợi ý, giải thích; tự mình sửa và hiểu mã (ở đây: phải dùng (100 - giam) chứ không phải giam).", en: "Ask AI for hints and explanations; fix and understand the code yourself (here: use (100 - giam), not giam)." },
          { vi: "Luôn chạy lại và kiểm thử: AI có thể viết mã sai.", en: "Always run and test the code again: AI can write wrong code." },
          { vi: "Không đưa mật khẩu, dữ liệu khách hàng, thông tin cá nhân vào prompt.", en: "Never put passwords, customer data or personal information in a prompt." },
          { vi: "Trung thực: bài tập phải là của em; ghi rõ khi có dùng AI.", en: "Be honest: your homework must be your own work; say when you used AI." }
        ] }
      ],
      giang: [
        ["AI tools help developers work faster, but developers must understand, test and take responsibility for their code.", "Công cụ AI giúp lập trình viên làm nhanh hơn, nhưng họ vẫn phải hiểu, kiểm thử và chịu trách nhiệm về mã của mình."],
        ["Ask AI for a hint, not for the full answer.", "Nhờ AI gợi ý, không nhờ AI làm thay."]
      ],
      hoiGV: [
        ["Will AI replace programmers? What do you think?", "AI có thay thế lập trình viên không? Em nghĩ sao?", "AI is a tool; people still analyse, design, test and decide (AI là công cụ, con người vẫn phân tích, thiết kế, kiểm thử, quyết định)."],
        ["Why must we test code written by AI?", "Vì sao phải kiểm thử mã do AI viết?", "Because AI can make mistakes (AI có thể sai)."]
      ],
      tu: [["artificial intelligence (AI)", "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo"], ["prompt", "/prɒmpt/", "câu lệnh/câu hỏi gửi AI"], ["assistant", "/əˈsɪstənt/", "trợ lí"], ["responsibility", "/rɪˌspɒnsəˈbɪləti/", "trách nhiệm"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT của trường. Đoạn mã trong prompt là bản lỗi của hàm thanh_tien ở ô Python sau slide 10 (10000*2*10//100 = 2000). Nếu phòng máy không có Internet, chỉ cần trình chiếu và thảo luận."
    },

    /* ---- Thêm: ôn tập 1 – ghép thẻ ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Ôn tập: Ghép thuật ngữ", en: "Review: Match the words" },
      khoi: [
        { p: { vi: "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.", en: "Choose an English word, then choose its Vietnamese meaning." } },
        { troChoi: {
          loai: "ghepThe",
          cap: [
            ["survey", "điều tra khảo sát"],
            ["system analysis", "phân tích hệ thống"],
            ["testing", "kiểm thử"],
            ["delivery", "chuyển giao"],
            ["maintenance", "bảo trì"],
            ["project management", "quản trị dự án"],
            ["software engineer", "kĩ sư phần mềm"],
            ["mobile app", "ứng dụng di động"]
          ]
        } }
      ],
      giang: [
        ["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."],
        ["Read the English word aloud before you match it.", "Đọc to từ tiếng Anh trước khi ghép."]
      ],
      hoiGV: [["What does “maintenance” mean?", "“Maintenance” nghĩa là gì?", "Bảo trì – fixing errors and upgrading software after delivery."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Có thể gọi mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: ôn tập 2 – hộp quà bí mật ---- */
    {
      them: true, phut: 7,
      tieu: { vi: "Ôn tập: Hộp quà bí mật", en: "Review: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Công đoạn đầu tiên của phát triển phần mềm là gì?", en: "What is the first stage of software development?" },
              chon: ["Lập trình / programming", "Điều tra khảo sát / survey", "Kiểm thử / testing", "Bảo trì / maintenance"], dung: 1,
              dap: { vi: "Điều tra khảo sát.", en: "Survey." } },
            { cau: { vi: "Kể đủ bảy công đoạn theo thứ tự.", en: "Name the seven stages in order." },
              dap: { vi: "Điều tra khảo sát → phân tích → thiết kế → lập trình → kiểm thử → chuyển giao → bảo trì.", en: "Survey → analysis → design → programming → testing → delivery → maintenance." } },
            { cau: { vi: "Công đoạn nào phát hiện và loại bỏ lỗi?", en: "Which stage finds and removes errors?" },
              chon: ["Kiểm thử / testing", "Chuyển giao / delivery", "Khảo sát / survey", "Thiết kế / design"], dung: 0,
              dap: { vi: "Kiểm thử.", en: "Testing." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Kĩ sư phần mềm giống kiến trúc sư; lập trình viên giống … ?", en: "A software engineer is like an architect; a programmer is like a … ?" },
              dap: { vi: "Thợ xây.", en: "Builder." } },
            { cau: { vi: "Nói bằng tiếng Anh: Em muốn làm nghề gì sau này?", en: "Say in English: What job do you want to do in the future?" },
              dap: { vi: "I want to be a/an … because … .", en: "I want to be a/an … because … ." } },
            { cau: { vi: "Lập trình viên cần đức tính nào?", en: "What quality does a programmer need?" },
              chon: ["Cẩn thận, tỉ mỉ / careful", "Vội vàng / hasty", "Hay quên / forgetful", "Lười biếng / lazy"], dung: 0,
              dap: { vi: "Cẩn thận, tỉ mỉ.", en: "Careful and attentive to details." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Kể tên hai lĩnh vực công việc của người phát triển phần mềm.", en: "Name two fields of software jobs." },
              dap: { vi: "Lập trình ứng dụng, giao diện người dùng, ứng dụng web, trí tuệ nhân tạo, trò chơi, ứng dụng di động…", en: "Application programming, user interfaces, web apps, AI, games, mobile apps…" } },
            { cau: { vi: "Ai lập kế hoạch, điều phối nhân sự, tài chính cho dự án?", en: "Who plans and coordinates people and money for a project?" },
              chon: ["Lập trình viên / programmer", "Người kiểm thử / tester", "Người quản trị dự án / project manager", "Khách hàng / customer"], dung: 2,
              dap: { vi: "Người quản trị dự án.", en: "The project manager." } },
            { cau: { vi: "Kể tên hai trang hoặc nơi tìm việc làm phát triển phần mềm.", en: "Name two places or websites to find software jobs." },
              dap: { vi: "Hội chợ việc làm (FPT, Viettel, VNPT, các trường ĐH), TopDev, Vietnamworks, LinkedIn.", en: "Job fairs (FPT, Viettel, VNPT, universities), TopDev, Vietnamworks, LinkedIn." } },
            { cau: { vi: "Vì sao ứng dụng trên điện thoại hay có bản cập nhật?", en: "Why do phone apps often have updates?" },
              dap: { vi: "Vì bảo trì: sửa lỗi, nâng cấp tính năng và giao diện.", en: "Because of maintenance: fixing bugs and upgrading features and the interface." } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Bây giờ là trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points. Answer in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."],
        ["Some boxes are lucky boxes. Good luck!", "Có vài hộp may mắn. Chúc các em may mắn!"]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [
        ["You have ten seconds to discuss with your team.", "Các em có mười giây để bàn với đội."],
        ["Who will answer for your team?", "Ai trả lời thay cho đội?"],
        ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]
      ],
      tu: [["box", "/bɒks/", "hộp"], ["lucky", "/ˈlʌki/", "may mắn"], ["point", "/pɔɪnt/", "điểm"]],
      meo: "Các đội lần lượt chọn hộp. Câu trắc nghiệm: bấm phương án học sinh chọn, máy báo đúng/sai. Câu tự luận: nghe học sinh trả lời rồi bấm “💡 Đáp án”. Cộng điểm ở bảng điểm phía trên. Hết giờ thì dừng, không cần mở hết 12 hộp."
    },

    /* ---- Thêm: ôn tập 3 – đúng hay sai ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Ôn tập: Đúng hay sai?", en: "Review: True or false?" },
      khoi: [
        { p: { vi: "Cả lớp giơ tay: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.", en: "Everyone shows your answer: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement." } },
        { troChoi: {
          loai: "dungSai", giay: 15,
          cau: [
            { vi: "Phát triển phần mềm chỉ là lập trình.", en: "Software development is only programming.", dung: false,
              giai: { vi: "Sai. Lập trình chỉ là một hoạt động trong phát triển phần mềm.", en: "False. Programming is only one activity of software development." } },
            { vi: "Phần mềm ứng dụng có thể lên tới hàng triệu dòng lệnh và do nhiều người làm.", en: "Application software can have millions of lines of code and is made by many people.", dung: true,
              giai: { vi: "Đúng (SGK tr. 160).", en: "True (textbook, page 160)." } },
            { vi: "Bảo trì có thể là một vòng phát triển mới.", en: "Maintenance can be a new round of development.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Tất cả người phát triển phần mềm đều có vai trò như nhau.", en: "All software developers have the same role.", dung: false,
              giai: { vi: "Sai. Có lập trình viên, kĩ sư phần mềm, người quản trị dự án… với vai trò khác nhau.", en: "False. Programmers, software engineers and project managers have different roles." } },
            { vi: "Kĩ sư phần mềm không bao giờ cần biết lập trình.", en: "Software engineers never need to know programming.", dung: false,
              giai: { vi: "Sai. Không nhất thiết phải lập trình, nhưng hiểu biết về lập trình rất quan trọng để có giải pháp thiết kế tốt.", en: "False. They may not write code, but knowing programming is very important for good designs." } },
            { vi: "Quản trị dự án xuyên suốt quá trình làm phần mềm.", en: "Project management runs through the whole software process.", dung: true,
              giai: { vi: "Đúng.", en: "True." } },
            { vi: "Nhu cầu nhân lực phát triển phần mềm chiếm tỉ lệ cao nhất trong tuyển dụng ngành CNTT ở Việt Nam.", en: "Software developers are the biggest share of IT recruitment in Viet Nam.", dung: true,
              giai: { vi: "Đúng (SGK tr. 163).", en: "True (textbook, page 163)." } },
            { vi: "Mã do AI viết thì luôn đúng, không cần kiểm thử.", en: "Code written by AI is always correct, so we do not need to test it.", dung: false,
              giai: { vi: "Sai. AI có thể sai, luôn phải chạy lại và kiểm thử.", en: "False. AI can be wrong; always run and test the code." } }
          ]
        } }
      ],
      giang: [
        ["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"],
        ["Thumbs up for true, thumbs down for false.", "Giơ ngón cái lên là đúng, chúc xuống là sai."]
      ],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", ""]],
      lenh: [["Thumbs up or thumbs down?", "Giơ ngón cái lên hay xuống?"], ["Ready? Show me!", "Sẵn sàng chưa? Giơ tay!"]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Cả lớp cùng chơi: đếm số bạn chọn đúng/sai, bấm theo ý kiến số đông. Với câu sai, hỏi học sinh sửa lại cho đúng. Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Phát triển phần mềm gồm: điều tra, khảo sát, phân tích và thiết kế hệ thống; lập trình, kiểm thử, chuyển giao; bảo trì và quản trị dự án. Lập trình chỉ là một hoạt động trong đó.", en: "Software development includes survey, system analysis and design; programming, testing, delivery; maintenance and project management. Programming is only one of these activities." },
          { vi: "Lập trình viên, kĩ sư phần mềm, người quản trị dự án đảm nhận các công việc quan trọng nhất; cần kiến thức toán, cấu trúc dữ liệu và giải thuật, khoa học máy tính; người quản trị dự án cần tầm nhìn, khả năng tổ chức, lập kế hoạch, điều phối nguồn lực.", en: "Programmers, software engineers and project managers do the most important work; they need maths, data structures and algorithms, and computer science; project managers need vision and must organise, plan and coordinate resources." },
          { vi: "Có thể học ở trung tâm, trường nghề, công ty, nhà trường…; cơ hội nghề nghiệp rất đa dạng, nhu cầu nhân lực không ngừng tăng.", en: "You can study at training centres, vocational schools, companies and universities; there are many career opportunities and the demand keeps growing." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Sắp xếp đúng thứ tự: Kiểm thử – Lập trình – Thiết kế – Chuyển giao", en: "Exit ticket: put in the right order: Testing – Programming – Design – Delivery" },
          chon: [{ vi: "Lập trình → Thiết kế → Kiểm thử → Chuyển giao", en: "Programming → Design → Testing → Delivery" }, { vi: "Thiết kế → Lập trình → Kiểm thử → Chuyển giao", en: "Design → Programming → Testing → Delivery" }, { vi: "Thiết kế → Kiểm thử → Lập trình → Chuyển giao", en: "Design → Testing → Programming → Delivery" }, { vi: "Chuyển giao → Thiết kế → Lập trình → Kiểm thử", en: "Delivery → Design → Programming → Testing" }],
          dung: 1,
          giai: { vi: "Thiết kế → Lập trình → Kiểm thử → Chuyển giao.", en: "Design → Programming → Testing → Delivery." }
        } },
        { p: { vi: "Về nhà: làm Vận dụng 1–3 (tìm trường, trung tâm, doanh nghiệp phần mềm gần nơi em ở) và chia sẻ với các bạn. Chúc mừng các em đã học xong Tin học 10!", en: "Homework: do Applications 1–3 (find universities, training centres and software companies near you) and share them with your friends. Congratulations on finishing Computer Science 10!" } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [
        ["What did you learn today? Tell me one thing.", "Hôm nay em học được gì? Nói một điều.", "Free answer (tự do)."],
        ["Would you like to be a software developer? Why?", "Em có muốn làm người phát triển phần mềm không? Vì sao?", "Free answer (tự do)."]
      ],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 29. Cảm ơn ===== */
    {
      ppt: 29, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks.", "Các em sắp xếp bàn ghế gọn gàng."]]
    }
  ]
};
/* Trên slide, mũi tên (phông Symbol) là kí tự U+F0E0 nằm giữa hai dấu cách: khóa viết "  " (hai dấu cách) được đổi thành " \uF0E0 ". */
(function (d) {
  Object.keys(d).forEach(function (k) { if (k.indexOf("  ") >= 0) d[k.replace(/  /g, " \uF0E0 ")] = d[k]; });
})(window.BAI_GIANG.dich);

/* ===== Phần thêm (16/12/2026): slide Từ vựng và kế hoạch bài dạy (KHBD) =====
   Slide Từ vựng chèn sau slide 2; số slide trong khbd.hoatDong là số SAU khi chèn. */
(function (B) {
  B.slides.splice(2, 0, {
    "phut": 3,
    "hd": {
      "vi": "Từ vựng · Vocabulary",
      "en": "Vocabulary"
    },
    "tieu": {
      "vi": "Từ vựng của bài",
      "en": "Key words of the lesson"
    },
    "khoi": [
      {
        "bang": {
          "dau": [
            {
              "vi": "Từ",
              "en": "Word"
            },
            {
              "vi": "Phát âm",
              "en": "Pronunciation"
            },
            {
              "vi": "Nghĩa",
              "en": "Meaning"
            }
          ],
          "hang": [
            [
              "software development",
              "/ˈsɒftweə(r) dɪˈveləpmənt/",
              "phát triển phần mềm"
            ],
            [
              "developer",
              "/dɪˈveləpə(r)/",
              "người phát triển, lập trình viên"
            ],
            [
              "survey",
              "/ˈsɜːveɪ/",
              "khảo sát"
            ],
            [
              "system analysis",
              "/ˈsɪstəm əˈnæləsɪs/",
              "phân tích hệ thống"
            ],
            [
              "design",
              "/dɪˈzaɪn/",
              "thiết kế"
            ],
            [
              "testing",
              "/ˈtestɪŋ/",
              "kiểm thử"
            ],
            [
              "maintenance",
              "/ˈmeɪntənəns/",
              "bảo trì"
            ],
            [
              "project manager",
              "/ˈprɒdʒekt ˈmænɪdʒə(r)/",
              "người quản lí dự án"
            ],
            [
              "requirement",
              "/rɪˈkwaɪəmənt/",
              "yêu cầu"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "software development",
        "/ˈsɒftweə(r) dɪˈveləpmənt/",
        "phát triển phần mềm"
      ],
      [
        "developer",
        "/dɪˈveləpə(r)/",
        "người phát triển, lập trình viên"
      ],
      [
        "survey",
        "/ˈsɜːveɪ/",
        "khảo sát"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: software development.",
        "Các em nghe và nhắc lại: software development."
      ]
    ],
    "lenh": [
      [
        "Read the words silently for one minute.",
        "Các em đọc thầm các từ trong một phút."
      ],
      [
        "Repeat after me.",
        "Nhắc lại theo thầy/cô."
      ]
    ],
    "meo": "Slide thêm ngày 16/12/2026 (không có trong PowerPoint gốc): bảng từ vựng của bài, cùng nội dung với phiếu từ vựng trong KHBD."
  });
  B.khbd = {
    "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
    "thietBi": {
      "gv": [
        {
          "vi": "Máy tính kết nối Internet, ti vi (hoặc máy chiếu); bài giảng song ngữ này (có ô chạy Python trên web).",
          "en": "A computer with Internet, TV (or projector); this bilingual slideshow (with in-browser Python cells)."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 34 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 34 (Appendices 2 and 3)."
        }
      ],
      "hs": [
        {
          "vi": "SGK Tin học 10 (Kết nối tri thức), vở ghi.",
          "en": "Informatics 10 textbook, notebook."
        }
      ]
    },
    "clil": {
      "mucDo": {
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả các giai đoạn phát triển phần mềm và nói về nghề bằng tiếng Anh, Worksheet 34. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “First, … Then, …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing the stages of software development and talking about jobs in English, Worksheet 34. Beginner classes: Level 1 – only the word list and the frame “First, … Then, …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "software development",
          "am": "/ˈsɒftweə(r) dɪˈveləpmənt/",
          "nghia": "phát triển phần mềm",
          "cau": "Software development has seven stages."
        },
        {
          "tu": "developer",
          "am": "/dɪˈveləpə(r)/",
          "nghia": "người phát triển, lập trình viên",
          "cau": "A software developer writes and tests programs."
        },
        {
          "tu": "survey",
          "am": "/ˈsɜːveɪ/",
          "nghia": "khảo sát",
          "cau": "First, we survey what the shop needs."
        },
        {
          "tu": "system analysis",
          "am": "/ˈsɪstəm əˈnæləsɪs/",
          "nghia": "phân tích hệ thống",
          "cau": "System analysis finds the main requirements."
        },
        {
          "tu": "design",
          "am": "/dɪˈzaɪn/",
          "nghia": "thiết kế",
          "cau": "We design the data, functions and interface."
        },
        {
          "tu": "testing",
          "am": "/ˈtestɪŋ/",
          "nghia": "kiểm thử",
          "cau": "Testers look for bugs during testing."
        },
        {
          "tu": "maintenance",
          "am": "/ˈmeɪntənəns/",
          "nghia": "bảo trì",
          "cau": "Maintenance fixes bugs and adds new features."
        },
        {
          "tu": "project manager",
          "am": "/ˈprɒdʒekt ˈmænɪdʒə(r)/",
          "nghia": "người quản lí dự án",
          "cau": "The project manager plans and coordinates the team."
        },
        {
          "tu": "requirement",
          "am": "/rɪˈkwaɪəmənt/",
          "nghia": "yêu cầu",
          "cau": "The shop owner's requirements come first."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Mô tả quy trình",
              "en": "Describing a process"
            },
            "mau": [
              "First, we survey the requirements. Then we analyse the system.",
              "After testing, we deliver the software to the user."
            ]
          },
          {
            "chucNang": {
              "vi": "Mô tả vai trò",
              "en": "Describing roles"
            },
            "mau": [
              "A tester finds bugs before the software is delivered.",
              "A project manager plans the work and checks the quality."
            ]
          },
          {
            "chucNang": {
              "vi": "Nêu kĩ năng",
              "en": "Naming skills"
            },
            "mau": [
              "Developers need good knowledge of algorithms and data structures.",
              "Teamwork and English are important for software jobs."
            ]
          },
          {
            "chucNang": {
              "vi": "Nói về nghề nghiệp",
              "en": "Talking about careers"
            },
            "mau": [
              "I want to be a game developer because I love games.",
              "Software jobs are in high demand in Vietnam."
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi mô tả các giai đoạn phát triển phần mềm, vai trò trong nhóm và nghề mình muốn làm.",
          "en": "Students use English when they describe the stages of software development, team roles and the job they want."
        }
      },
      "c4": {
        "content": {
          "vi": "Bảy giai đoạn phát triển phần mềm (khảo sát, phân tích, thiết kế, lập trình, kiểm thử, bàn giao, bảo trì); quản lí dự án; ba vai trò chính; kiến thức, kĩ năng; nơi học; các loại công việc; nhu cầu tuyển dụng.",
          "en": "Seven stages of software development (survey, analysis, design, programming, testing, delivery, maintenance); project management; three main roles; knowledge and skills; where to study; kinds of jobs; job demand."
        },
        "communication": {
          "vi": "Mô tả quy trình, mô tả vai trò, nêu kĩ năng, nói về nghề nghiệp.",
          "en": "Describe processes, describe roles, name skills, talk about careers."
        },
        "cognition": {
          "vi": "Sắp xếp các giai đoạn đúng thứ tự; ghép hoạt động với phẩm chất.",
          "en": "Put the stages in order; match activities with qualities."
        },
        "culture": {
          "vi": "Làm việc nhóm như một nhóm phần mềm; dùng trợ lí lập trình AI có trách nhiệm.",
          "en": "Work like a software team; use AI coding assistants responsibly."
        }
      },
      "phieu": {
        "tomTat": [
          "Software development has seven stages: survey, system analysis, design, programming, testing, delivery and maintenance.",
          "Project management plans the work, coordinates the team and controls quality.",
          "Three main roles: software engineers (developers), project managers and business analysts.",
          "Software developers need algorithms, data structures, programming, teamwork and English.",
          "Software jobs (web, mobile, games, AI) are in high demand; AI coding assistants help, but developers must check their code."
        ],
        "viDu": {
          "de": "Put the stages in order for a shop management app: testing, survey, programming, design, delivery.",
          "buoc": [
            "Step 1 – Survey: ask the shop owner what they need.",
            "Step 2 – Design, then programming.",
            "Step 3 – Testing, then delivery (and later maintenance)."
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which stage finds and fixes bugs before delivery?",
            "chon": [
              "Survey",
              "Design",
              "Testing",
              "Maintenance"
            ],
            "dung": 2,
            "dap": "C. Testing."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "survey",
                "khảo sát"
              ],
              [
                "requirement",
                "yêu cầu"
              ],
              [
                "maintenance",
                "bảo trì"
              ],
              [
                "project manager",
                "người quản lí dự án"
              ]
            ],
            "dap": "1 – khảo sát; 2 – yêu cầu; 3 – bảo trì; 4 – người quản lí dự án."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Software development is only writing code.",
                "dung": false
              },
              {
                "en": "Maintenance happens after delivery.",
                "dung": true
              },
              {
                "en": "Developers do not need to work in teams.",
                "dung": false
              },
              {
                "en": "We should check the code that AI suggests.",
                "dung": true
              }
            ],
            "dap": "F – T – F – T."
          },
          {
            "loai": "dien",
            "de": "The person who plans the work and coordinates the team is the project ______.",
            "dap": "manager."
          },
          {
            "loai": "giaiThich",
            "de": "Name three stages of software development in order. Write in English.",
            "dap": "Example: First, survey. Then, design. Finally, testing."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 34 (Nghề phát triển phần mềm)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nêu đúng thứ tự các giai đoạn phát triển phần mềm.",
            "en": "Names the stages of software development in order."
          },
          {
            "vi": "Nêu được vai trò, kiến thức, kĩ năng, nơi học, cơ hội việc làm.",
            "en": "Names the roles, knowledge, skills, places to study and job opportunities."
          },
          {
            "vi": "Đóng vai lập trình viên và người kiểm thử.",
            "en": "Role-plays a programmer and a tester."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: survey, analysis, design, testing, maintenance, developer, project manager.",
            "en": "Uses the key words correctly: survey, analysis, design, testing, maintenance, developer, project manager."
          },
          {
            "vi": "Mô tả quy trình bằng First … Then … After that … Finally …",
            "en": "Describes a process with First … Then … After that … Finally …"
          }
        ],
        "exit": [
          {
            "vi": "Viết bảy giai đoạn phát triển phần mềm bằng tiếng Anh theo thứ tự.",
            "en": "Write the seven stages of software development in English in order."
          },
          {
            "vi": "Viết “I want to be a … because …”.",
            "en": "Write “I want to be a … because …”."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ, phần mềm quản lí cửa hàng",
          "en": "Warm-up: objectives, key words, crossword, shop management software"
        },
        "slide": [
          1,
          7
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng; đặt vấn đề phát triển phần mềm không chỉ là viết mã.",
          "en": "Know the objectives; meet the key words; see that software development is more than coding."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; xem phần mềm quản lí cửa hàng; khởi động SGK; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; a shop management app; textbook warm-up; outline."
        },
        "sanPham": {
          "vi": "HS nêu ý kiến câu hỏi khởi động.",
          "en": "Ss give their views on the warm-up question."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giới thiệu mục tiêu, đọc mẫu từ (slide 1–3), ô chữ (slide 4).",
            "en": "T introduces the objectives, models the words (slides 1–3) and runs the crossword (slide 4).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS xem phần mềm mẫu (slide 5), thảo luận (slide 6).",
            "en": "Ss look at the sample app (slide 5) and discuss (slide 6).",
            "noi": [
              [
                "Is software development only writing code?",
                "Phát triển phần mềm có phải chỉ là viết mã?"
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời.",
            "en": "Ss answer.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV giới thiệu nội dung (slide 7).",
            "en": "T shows the outline (slide 7).",
            "noi": [
              [
                "Well done. Let's note the key point.",
                "Tốt lắm. Cùng ghi ý chính nhé."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 1: các giai đoạn phát triển phần mềm",
          "en": "New knowledge 1: the stages of software development"
        },
        "slide": [
          8,
          22
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu bảy giai đoạn và quản lí dự án.",
          "en": "Name the seven stages and project management."
        },
        "noiDung": {
          "vi": "Khảo sát; phân tích; thiết kế dữ liệu, chức năng, giao diện; lập trình; kiểm thử; đóng vai lập trình viên, người kiểm thử; bàn giao; bảo trì; quản lí dự án; ghi nhớ; từ vựng các giai đoạn; câu hỏi SGK; câu hỏi nhanh 1.",
          "en": "Survey; analysis; design of data, functions and interface; programming; testing; role-play as programmer and tester; delivery; maintenance; project management; key points; stage vocabulary; textbook question; Quick check 1."
        },
        "sanPham": {
          "vi": "Sơ đồ bảy giai đoạn; bộ kiểm thử khi đóng vai.",
          "en": "A diagram of the seven stages; test cases from the role-play."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng theo ví dụ phần mềm cửa hàng (slide 8–13, 15–18).",
            "en": "T presents with the shop app example (slides 8–13 and 15–18).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS đóng vai lập trình viên và người kiểm thử (slide 14); sắp xếp giai đoạn (slide 20).",
            "en": "Ss role-play programmer and tester (slide 14) and order the stages (slide 20).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS trả lời câu hỏi (slide 21), câu hỏi nhanh 1 (slide 22).",
            "en": "Ss answer the question (slide 21) and Quick check 1 (slide 22).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt bảy giai đoạn.",
            "en": "T sums up the seven stages.",
            "noi": [
              [
                "First, survey. Then, analysis and design …",
                "Trước hết là khảo sát. Sau đó là phân tích và thiết kế …"
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 2: vai trò, kiến thức, kĩ năng",
          "en": "New knowledge 2: roles, knowledge and skills"
        },
        "slide": [
          23,
          28
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nêu ba vai trò chính và kiến thức, kĩ năng cần có.",
          "en": "Name the three main roles and the knowledge and skills needed."
        },
        "noiDung": {
          "vi": "Ba vai trò; kiến thức, kĩ năng; ghép hoạt động với phẩm chất; từ chỉ nghề; câu hỏi nhanh 2.",
          "en": "Three roles; knowledge and skills; matching activities with qualities; job words; Quick check 2."
        },
        "sanPham": {
          "vi": "Bảng ghép hoạt động – phẩm chất.",
          "en": "A table matching activities and qualities."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 24–25.",
            "en": "T presents slides 24–25.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS ghép (slide 26), chơi từ chỉ nghề (slide 27).",
            "en": "Ss match (slide 26) and play the job-word game (slide 27).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS câu hỏi nhanh 2 (slide 28).",
            "en": "Ss do Quick check 2 (slide 28).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt vai trò và kĩ năng.",
            "en": "T sums up the roles and skills.",
            "noi": [
              [
                "Well done. Let's note the key point.",
                "Tốt lắm. Cùng ghi ý chính nhé."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 3: nơi học và cơ hội việc làm",
          "en": "New knowledge 3: where to study and job opportunities"
        },
        "slide": [
          29,
          33
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Nêu nơi học, các loại công việc, nhu cầu tuyển dụng.",
          "en": "Name places to study, kinds of jobs and job demand."
        },
        "noiDung": {
          "vi": "Nơi học; các loại công việc phần mềm; nhu cầu và cơ hội; câu hỏi nhanh 3.",
          "en": "Where to study; kinds of software jobs; demand and opportunities; Quick check 3."
        },
        "sanPham": {
          "vi": "HS nói nghề mình quan tâm.",
          "en": "Ss say which job interests them."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 30–32.",
            "en": "T presents slides 30–32.",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thảo luận cặp: “I want to be a … because …”.",
            "en": "Ss discuss in pairs: “I want to be a … because …”.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS câu hỏi nhanh 3 (slide 33).",
            "en": "Ss do Quick check 3 (slide 33).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt cơ hội việc làm.",
            "en": "T sums up job opportunities.",
            "noi": [
              [
                "Well done. Let's note the key point.",
                "Tốt lắm. Cùng ghi ý chính nhé."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Luyện tập và vận dụng",
          "en": "Practice and application"
        },
        "slide": [
          34,
          38
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Trả lời bài tập; tìm trường, khối thi, trung tâm, công ty; dùng trợ lí AI có trách nhiệm.",
          "en": "Answer the exercises; find universities, exam groups, training centres and companies; use AI assistants responsibly."
        },
        "noiDung": {
          "vi": "Bài tập; vận dụng 1–3; trợ lí lập trình AI.",
          "en": "Exercises; Applications 1–3; AI coding assistants."
        },
        "sanPham": {
          "vi": "Bảng thông tin trường, trung tâm, công ty.",
          "en": "A table of universities, centres and companies."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài (slide 34–37).",
            "en": "T sets the tasks (slides 34–37).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm tìm thông tin trên Internet; thảo luận dùng AI (slide 38).",
            "en": "Groups search online and discuss AI use (slide 38).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày.",
            "en": "Groups present.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: AI hỗ trợ, lập trình viên vẫn phải hiểu và kiểm tra mã.",
            "en": "T concludes: AI helps, but developers must understand and check the code.",
            "noi": [
              [
                "Well done. Let's note the key point.",
                "Tốt lắm. Cùng ghi ý chính nhé."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Củng cố, tổng kết và giao nhiệm vụ",
          "en": "Review, summary and homework"
        },
        "slide": [
          39,
          43
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 34.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 34."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 39–41), chiếu tổng kết (slide 42).",
            "en": "T runs the games (slides 39–41) and shows the summary (slide 42).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Các đội chơi; HS làm phiếu ra lớp.",
            "en": "Teams play; Ss do the exit ticket.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đội trả lời; hai HS đọc phiếu.",
            "en": "Teams answer; two Ss read their tickets.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV nhận xét, giao Worksheet 34, tổng kết chương trình Tin học 10 (slide 43).",
            "en": "T comments, sets Worksheet 34 and closes the Grade 10 course (slide 43).",
            "noi": [
              [
                "Thank you, everyone. Well done this year!",
                "Cảm ơn các em. Các em đã làm rất tốt!"
              ]
            ]
          }
        }
      }
    ]
  };
})(window.BAI_GIANG);
