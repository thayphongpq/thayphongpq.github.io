/* Bài giảng song ngữ – Tin học 10 – Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền
   Slide có `ppt: N` = slide N trong PowerPoint gốc của thầy Lâm Thế Phong (giữ nguyên hình, hiệu ứng, thứ tự).
   Slide có `them: true` = phần thêm cho tiết dạy (có nhãn "➕ Phần thêm", thầy/cô có thể bỏ qua).
   dich: chữ tiếng Việt trên slide PowerPoint -> bản tiếng Anh hiện bên dưới (chế độ VI+EN) hoặc thay thế (EN).
   giang: [câu tiếng Anh, nghĩa tiếng Việt]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời];
   lenh: câu lệnh lớp học; tu: [thuật ngữ, IPA, nghĩa]; meo: gợi ý dạy học.
   Bài lí thuyết, không có mã Python nên không có ô chạy. */
window.BAI_GIANG = {
  ma: "tin10-bai11",
  pptx: "tin10-bai11/",
  tieuDe: { vi: "Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền", en: "Lesson 11. Behaviour in the digital environment. Respecting copyright" },

  dich: {
    "BÀI 11:": "LESSON 11:",
    "ỨNG XỬ TRÊN MÔI TRƯỜNG SỐ - NGHĨA VỤ TÔN TRỌNG BẢN QUYỀN": "BEHAVIOUR IN THE DIGITAL ENVIRONMENT - THE DUTY TO RESPECT COPYRIGHT",
    "MỤC TIÊU": "OBJECTIVES",
    "Tìm hiểu những vấn đề về đạo đức, pháp luật và văn hóa khi giao tiếp qua mạng": "Learn about ethical, legal and cultural issues when communicating online",
    "Tìm hiểu các nội dung pháp lí liên quan đến việc đưa tin lên mạng và tôn trọng bản quyền": "Learn about the legal rules on posting information online and respecting copyright",
    "NHỮNG VẤN ĐỀ ĐẠO ĐỨC, PHÁP LUẬT VÀ VĂN HÓA 1": "ETHICAL, LEGAL AND CULTURAL ISSUES 1",
    "MỘT SỐ QUI ĐỊNH PHÁP LÍ ĐỐI VỚI NGƯỜI DÙNG TRÊN MẠNG 2": "SOME LEGAL RULES FOR INTERNET USERS 2",
    "QUYỀN TÁC GIẢ VÀ BẢN QUYỀN 3": "AUTHOR'S RIGHTS AND COPYRIGHT 3",

    "Những hành vi vi phạm đạo đức, pháp luật và văn hóa khi sử dụng mạng": "Unethical, illegal and uncultured behaviour when using the Internet",
    "Đưa tin không phù hợp lên mạng": "Posting inappropriate information online",
    "Công bố thông tin cá nhân, tổ chức mà không được phép": "Publishing information about people or organisations without permission",
    "Phát tán thư rác, tin nhắn rác": "Spreading spam emails and spam messages",
    "Vi phạm bản quyền": "Copyright infringement",
    "Bắt nạt, lừa đảo qua mạng": "Cyberbullying and online scams",
    "Ứng xử thiếu văn hóa": "Uncultured (rude) behaviour",

    "1. Hành vi vi phạm đạo đức: đánh bạn, đưa video lên mạng gián tiếp cổ vũ bạo lực học đường, bình luận thiếu thiện ý. Hành vi vi phạm pháp luật: đánh bạn nếu đủ tuổi chịu trách nhiệm hình sự (16 tuổi trở lên) và gây thương tích nặng.": "1. Unethical acts: hitting a classmate, posting the video online (which indirectly encourages school violence), unkind comments. Illegal act: hitting a classmate, if the person is old enough to be criminally responsible (16 or older) and causes serious injury.",
    "2. Yếu tố của Internet khiến sự việc trầm trọng: đưa video lên mạng và những lời bình luận thiếu thiện ý.": "2. What the Internet made worse: the video was posted online and there were many unkind comments.",
    "a) Tranh luận trên facebook: tranh luận thiếu văn hoá, không tôn trọng người đối thoại, chửi tục, công kích, sỉ nhục lẫn nhau.": "a) Arguing on Facebook: rude arguments, no respect for the other person, swearing, attacking and insulting each other.",
    "b) Gửi thư điện tử: những thư nhằm mục đích quảng cáo hoặc sai sự thật mà người nhận không muốn nhận gây phiền nhiễu cho người nhận.": "b) Sending emails: advertising or false emails that the receiver does not want, which annoy the receiver.",

    "a) Các văn bản quy phạm pháp luật": "a) Legal documents",
    "Luật giao dịch điện tử 2005": "Law on E-Transactions 2005",
    "Luật công nghệ thông tin 2006": "Law on Information Technology 2006",
    "Luật an ninh mạng 2018": "Law on Cybersecurity 2018",
    "Nghị định 90/2008/NĐ-CP về chống thư rác": "Decree 90/2008/ND-CP on fighting spam",
    "Nghị định 72/2013/NĐ-CP về sử dụng Internet": "Decree 72/2013/ND-CP on Internet use",
    "Nghị định 15/2020/NĐ-CP xử phạt vi phạm trong CNTT": "Decree 15/2020/ND-CP on penalties for violations in IT",
    "Bộ qui tắc về ứng xử trên mạng 2021": "Code of Conduct on social networks 2021",

    "b) Các qui định của pháp luật đối với người dùng trên không gian mạng": "b) Legal rules for users in cyberspace",
    "Cấm cung cấp, trao đổi, truyền đưa, lưu trữ, sử dụng thông tin số nhằm các mục đích sau:": "It is forbidden to provide, exchange, transmit, store or use digital information for these purposes:",
    "a) Chống phá nhà nước": "a) Opposing the State",
    "b) Kích động bạo lực, tệ nạn xã hội, mê tín dị đoan": "b) Inciting violence, social evils, superstition",
    "c) Tiết lộ bí mật của nhà nước": "c) Revealing state secrets",
    "d) Xuyên tạc, vu khống tổ chức cá nhân": "d) Distorting the truth about or slandering organisations and individuals",
    "e) Quảng cáo hàng hóa thuộc danh mục cấm": "e) Advertising banned goods",
    "Điều 12 khoản 2": "Article 12, clause 2",

    "Điều 8 khoản 1": "Article 8, clause 1",
    "Cấm sử dụng không gian mạng để thực hiện hành vi sau:": "It is forbidden to use cyberspace to do the following:",
    "a) Hành vi qui định tại khoản 1 điều 18 của Luật này": "a) Acts stated in clause 1, Article 18 of this Law",
    "b) Chống phá nhà nước": "b) Opposing the State",
    "c) Xuyên tạc lịch sử, xúc phạm tôn giáo, phân biệt chủng tộc": "c) Distorting history, insulting religions, racial discrimination",
    "d) Thông tin sai sự thật": "d) False information",
    "e) Hoạt động mại dâm, tệ nạn xã hội, phá hoại đạo đức, thuần phong mĩ tục": "e) Prostitution, social evils, damaging morality and good customs",
    "f) Xúi giục, kích động, lôi kéo người khác phạm tội": "f) Encouraging, inciting or luring other people to commit crimes",

    "Hành vi vi phạm pháp luật về đưa tin trên mạng xã hội:": "Illegal acts when posting on social networks:",
    "a) Cung cấp chia sẻ thông tin giả mạo, thông tin sai sự thật": "a) Providing or sharing fake or false information",
    "b) Cung cấp chia sẻ thông tin mê tín dị đoan, dâm ô đồi trụy": "b) Providing or sharing superstitious or obscene information",
    "c) Cung cấp chia sẻ thông tin chém giết, kinh dị, rùng rợn": "c) Providing or sharing information showing killing, horror or gruesome scenes",
    "d) Cung cấp chia sẻ thông tin bịa đặt, kích động bạo lực": "d) Providing or sharing made-up information or information inciting violence",
    "e) Cung cấp chia sẻ các tác phẩm báo chí, văn học, nghệ thuật khi chưa được cho phép": "e) Providing or sharing press, literary or artistic works without permission",
    "f) Quảng cáo, tuyên truyền các hàng hóa dịch vụ bị cấm": "f) Advertising or promoting banned goods and services",
    "g) Cung cấp, chia sẻ bản đồ Việt Nam thể hiện sai hoặc không đúng chủ quyền quốc gia": "g) Providing or sharing maps of Viet Nam that show national sovereignty wrongly",
    "h) Cung cấp, chia sẻ đường dẫn đến thông tin trên mạng có nội dung bị cấm": "h) Providing or sharing links to banned content online",
    "Điều 101 khoản 1": "Article 101, clause 1",

    "Yêu cầu mọi người tuân thủ qui định về đưa thông tin lên mạng": "Everyone must follow the rules on posting information online",
    "Khuyến khích dùng tên thật": "Using your real name is encouraged",
    "Khuyến khích đăng tin quảng bá hình ảnh đất nước, con người Việt Nam": "Posting to promote the image of Viet Nam and its people is encouraged",
    "Chia sẻ thông tin tích cực, tấm gương người tốt việc tốt": "Share positive information and examples of good people and good deeds",

    "Nguyên tắc nâng cao tính an toàn khi chia sẻ thông tin": "Rules for sharing information more safely",
    "Trước khi đăng tin, kiểm tra tin bài có vi phạm pháp luật hay không": "Before posting, check whether the post breaks the law",
    "Không chia sẻ tin bài vi phạm pháp luật.": "Do not share posts that break the law.",
    "Không chia sẻ tin bài vi phạm các chuẩn mực đạo đức": "Do not share posts that go against ethical standards",

    "1. Một số ví dụ đưa tin lên mạng không đúng đắn:": "1. Some examples of posting wrong information online:",
    "- Đưa thông tin sai sự thật về dịch bệnh covid-19, chủ trương, đường lối, chính sách của nhà nước, …": "- Posting false information about the Covid-19 pandemic or about the State's policies, …",
    "- Phát tán, like, share văn hoá phẩm đồi truỵ, chống lại nhà nước, …": "- Spreading, liking or sharing obscene materials or materials against the State, …",
    "2. Theo em, hành vi chia sẻ lại một tin không phù hợp với pháp luật là sai vì đây là hành vi tiếp tay cho tung tin không phù hợp.": "2. Sharing a post that breaks the law is wrong, because it helps to spread that post.",

    "1. Cá nhân trên đã vi phạm Điều 8 khoản 1, mục d) của Luật An ninh mạng: Thông tin sai sự thật gây hoang mang trong Nhân dân.": "1. This person broke Article 8, clause 1, point d) of the Law on Cybersecurity: false information that causes panic among the people.",
    "2. Quảng cáo sai về tác dụng của một loại thuốc sẽ bị phạt theo mục a) của Điều 101 khoản 1 Nghị định 15/2020/NĐ-CP: Cung cấp, chia sẻ thông tin giả mạo, thông tin sai sự thật.": "2. False advertising about the effects of a medicine is punished under point a), Article 101, clause 1 of Decree 15/2020/ND-CP: providing or sharing fake or false information.",

    "Quyền của tổ chức cá nhân đối với tác phẩm do mình sáng tạo ra hoặc sở hữu": "The rights of an organisation or a person over a work that they created or own",
    "Quyền tác giả là gì?": "What is author's right?",
    "- Đặt tên cho tác phẩm": "- Naming the work",
    "- Đứng tên trên tác phẩm": "- Putting their name on the work",
    "- Công bố tác phẩm": "- Publishing the work",
    "- Bảo vệ tính toàn vẹn của tác phẩm": "- Protecting the integrity of the work",
    "Quyền nhân thân": "Moral rights",
    "- Làm tác phẩm phái sinh": "- Making derivative works",
    "- Sao chép tác phẩm": "- Copying the work",
    "- Truyền đạt tác phẩm đến công chúng": "- Communicating the work to the public",
    "- Cho thuê bản gốc hoặc bản sao": "- Renting out the original or copies",
    "Quyền tài sản": "Economic rights",
    "a) Quyền tác giả": "a) Author's rights",
    "Bảo vệ các quyền của chính tác giả": "Protects the rights of the author",
    "Quyền tác giả": "Author's right",
    "Bảo vệ quyền lợi kinh tế của người sở hữu quyền tác giả": "Protects the economic interests of the owner of the rights",
    "Bản quyền": "Copyright",

    "b) Vi phạm bản quyền đối với các sản phẩm tin học": "b) Copyright infringement of IT products",
    "Các hành vi vi phạm bản quyền đối với sản phẩm số": "Copyright infringement of digital products",
    "Mạo danh tác giả": "Pretending to be the author",
    "Công bố mà không được phép": "Publishing without permission",
    "Sửa chữa phần mềm mà không được phép của tác giả": "Changing software without the author's permission",
    "Sử dụng phần mềm lậu": "Using pirated software",
    "Phá khóa phần mềm": "Cracking software",
    "Làm bản phái sinh": "Making derivative versions",
    "Chiếm đoạt mã phần mềm": "Stealing software code",
    "Đăng tải tác phẩm mà không được phép của chủ sở hữu": "Uploading works without the owner's permission",
    "c) Tôn trọng bản quyền trong tin học": "c) Respecting copyright in IT",

    "Cả hai vi phạm bản quyền:": "Both are copyright infringements:",
    "- Hoàng: sử dụng các video âm nhạc mà không có thoả thuận gì với tác giả hay ca sĩ biểu diễn.": "- Hoàng: uses music videos with no agreement with the composers or the singers.",
    "- Lan: sao chép phần mềm cho bạn mà không hỏi ý kiến tác giả.": "- Lan: copies the software for a friend without asking the author.",
    "2. Ví dụ về hành vi vi phạm bản quyền đối với sản phẩm tin học:": "2. Examples of copyright infringement of IT products:",
    "- Sao chép, cài đặt phần mềm lậu": "- Copying and installing pirated software",
    "- Phá khoá phần mềm trái phép": "- Cracking software illegally",
    "- Reup các tin bài, các video trên mạng khi chưa được cho phép": "- Re-uploading posts and videos without permission",

    "LUYỆN TẬP": "EXERCISES",
    "1. Đồng ý một phần với cả 3 ý kiến trên:": "1. Partly agree with all three opinions:",
    "Chúng ta có thể đưa lên mạng xã hội các tin không phải là tin giả, tin không có hại đến ai và tin không vi phạm pháp luật. Tuy nhiên, đưa tin liên quan đến cá nhân hay tổ chức nào thì nên có sự đồng ý của cá nhân và tổ chức đó.": "We may post information that is not fake, does not harm anyone and does not break the law. However, if a post is about a person or an organisation, we should get their permission.",
    "2. Người này sai vì chia sẻ thông tin sai sự thật, tiếp tay cho hành vi đưa tin giả.": "2. This person was wrong because he shared false information and helped to spread fake news.",
    "VẬN DỤNG": "APPLICATION",
    "2. Quan niệm của Bình là không đúng. Hành vi của Bình vẫn có thể bị xử lí về mặt pháp luật nếu gây ra hậu quả nghiêm trọng theo quy định, tuy nhiên nếu không biết có thể được xem xét giảm nhẹ hình phạt.": "2. Bình's idea is wrong. Bình can still be punished by law if the act has serious consequences; however, not knowing the law may be considered to reduce the penalty."
  },

  slides: [
    /* ===== 1. Tiêu đề ===== */
    {
      ppt: 1, tieu: { vi: "Tiêu đề bài", en: "Title" },
      giang: [
        ["Good morning, class. Please sit down.", "Chào cả lớp. Các em ngồi xuống."],
        ["Today we start Topic 3: ethics, law and culture in the digital environment.", "Hôm nay chúng ta bắt đầu Chủ đề 3: đạo đức, pháp luật và văn hoá trong môi trường số."],
        ["Lesson 11 is about how to behave online and why we must respect copyright.", "Bài 11 nói về cách ứng xử trên mạng và vì sao phải tôn trọng bản quyền."]
      ],
      hoiGV: [
        ["What is the difference between breaking the law and being unethical?", "Vi phạm pháp luật khác vi phạm đạo đức thế nào?", "Breaking the law is punished by the State; unethical acts are judged by public opinion and education (pháp luật do Nhà nước cưỡng chế; đạo đức do dư luận, giáo dục điều chỉnh)."],
        ["What ethical and legal problems can happen when people communicate online?", "Khi giao tiếp trên mạng có thể nảy sinh những vấn đề đạo đức, pháp luật nào?", "Fake news, publishing personal information, spam, copyright infringement, cyberbullying, scams, rude behaviour."]
      ],
      lenh: [["Open your textbooks to page 55, please.", "Các em mở sách trang 55."]],
      tu: [["behaviour", "/bɪˈheɪvjə(r)/", "hành vi, cách ứng xử"], ["digital environment", "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/", "môi trường số"], ["copyright", "/ˈkɒpiraɪt/", "bản quyền"], ["ethics", "/ˈeθɪks/", "đạo đức"]],
      meo: "Khởi động SGK (tr. 55): đạo đức là hệ thống quy tắc, chuẩn mực xã hội con người tự giác thực hiện; dư luận xã hội và giáo dục là biện pháp điều chỉnh đạo đức; pháp luật thì Nhà nước cưỡng chế."
    },

    /* ===== 2. Mục tiêu ===== */
    {
      ppt: 2, tieu: { vi: "Mục tiêu", en: "Objectives" },
      giang: [
        ["Let's look at the objectives of today's lesson.", "Chúng ta cùng xem mục tiêu của bài hôm nay."],
        ["First, ethical, legal and cultural issues when we communicate online.", "Thứ nhất, những vấn đề đạo đức, pháp luật và văn hoá khi giao tiếp qua mạng."],
        ["Second, the legal rules on posting information online and respecting copyright.", "Thứ hai, các nội dung pháp lí về đưa tin lên mạng và tôn trọng bản quyền."]
      ],
      hoiGV: [["Who can read the second objective aloud?", "Em nào đọc to mục tiêu thứ hai?", "Learn about the legal rules on posting information online and respecting copyright."]],
      tu: [["objective", "/əbˈdʒektɪv/", "mục tiêu"], ["legal", "/ˈliːɡl/", "thuộc pháp luật, pháp lí"], ["culture", "/ˈkʌltʃə(r)/", "văn hoá"], ["communicate", "/kəˈmjuːnɪkeɪt/", "giao tiếp"]]
    },

    /* ---- Thêm: trò chơi khởi động – ô chữ ---- */
    {
      them: true, phut: 6,
      tieu: { vi: "Trò chơi khởi động: Ô chữ bí mật", en: "Warm-up game: Secret crossword" },
      khoi: [
        { troChoi: {
          loai: "oChu",
          tuKhoa: "COPYRIGHT",
          hang: [
            { dap: "CRACK", vt: 0, goiY: { vi: "Phá khoá một phần mềm để dùng không trả tiền.", en: "To break the protection of software so you can use it without paying." } },
            { dap: "ONLINE", vt: 0, goiY: { vi: "Trực tuyến, trên mạng.", en: "Connected to the Internet; on the Internet." } },
            { dap: "PIRATED", vt: 0, goiY: { vi: "Phần mềm … là phần mềm lậu, sao chép trái phép.", en: "… software is copied illegally." } },
            { dap: "PRIVACY", vt: 6, goiY: { vi: "Quyền riêng tư – không công bố thông tin cá nhân của người khác.", en: "The right to keep your personal life and information secret." } },
            { dap: "RESPECT", vt: 0, goiY: { vi: "Tôn trọng (người khác, bản quyền…).", en: "To treat someone or something as important." } },
            { dap: "LICENCE", vt: 1, goiY: { vi: "Quyền sử dụng phần mềm mà ta mua (SGK viết “licence”).", en: "The right to use software that you buy." } },
            { dap: "DIGITAL", vt: 2, goiY: { vi: "Môi trường … – môi trường số.", en: "Using computers and the Internet: the … environment." } },
            { dap: "ETHICS", vt: 2, goiY: { vi: "Đạo đức – các chuẩn mực con người tự giác thực hiện.", en: "Rules about right and wrong that people follow by themselves." } },
            { dap: "AUTHOR", vt: 2, goiY: { vi: "Tác giả – người sáng tạo ra tác phẩm.", en: "The person who creates a work." } }
          ],
          loiKet: { vi: "COPYRIGHT – bản quyền! Hôm nay ta học cách ứng xử trên mạng và nghĩa vụ tôn trọng bản quyền.", en: "COPYRIGHT! Today we learn how to behave online and why we must respect copyright." }
        } }
      ],
      giang: [
        ["Let's play a game! There are nine rows and one secret keyword.", "Chúng ta chơi một trò chơi! Có chín hàng ngang và một từ khóa bí mật."],
        ["Answer in English to get two points, in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [
        ["Which row do you choose?", "Đội em chọn hàng số mấy?", ""],
        ["What do you think the keyword is?", "Em đoán từ khóa là gì?", "COPYRIGHT (bản quyền)."]
      ],
      lenh: [
        ["Let's divide the class into four teams.", "Cả lớp chia thành bốn đội."],
        ["Spell the word, please.", "Em đánh vần từ đó nhé."]
      ],
      tu: [["keyword", "/ˈkiːwɜːd/", "từ khóa"], ["row", "/rəʊ/", "hàng ngang"], ["team", "/tiːm/", "đội"]],
      meo: "Dẫn vào bài: từ khóa COPYRIGHT. Các hàng ngang là từ mới của bài (crack, pirated, licence, author…) – vừa chơi vừa làm quen từ vựng. Bấm số hàng → máy đọc gợi ý tiếng Anh; đúng thì bấm “✓ Mở hàng” và cộng điểm (+1 tiếng Việt, +2 tiếng Anh). Thiếu thời gian thì mở 5–6 hàng rồi cho đoán từ khóa."
    },

    /* ===== 3. Ba nội dung ===== */
    {
      ppt: 3, tieu: { vi: "Ba nội dung của bài", en: "Lesson outline" },
      giang: [
        ["Our lesson has three parts.", "Bài học gồm ba phần."],
        ["Part one: ethical, legal and cultural issues. Part two: some legal rules for Internet users. Part three: author's rights and copyright.", "Phần 1: những vấn đề đạo đức, pháp luật và văn hoá. Phần 2: một số quy định pháp lí đối với người dùng trên mạng. Phần 3: quyền tác giả và bản quyền."]
      ],
      tu: [["issue", "/ˈɪʃuː/", "vấn đề"], ["rule", "/ruːl/", "quy định, quy tắc"], ["user", "/ˈjuːzə(r)/", "người dùng"]],
      meo: "Slide viết “QUI ĐỊNH”, SGK viết “QUY ĐỊNH” – cả hai cách viết đều được chấp nhận nên không sửa."
    },

    /* ===== 4. Các hành vi vi phạm ===== */
    {
      ppt: 4, tieu: { vi: "Những hành vi vi phạm khi sử dụng mạng", en: "Bad behaviour on the Internet" },
      giang: [
        ["Here are some kinds of bad behaviour on the Internet.", "Đây là một số loại hành vi xấu khi sử dụng mạng."],
        ["Posting inappropriate information, publishing personal information without permission, spreading spam, copyright infringement, cyberbullying, online scams and rude behaviour.", "Đưa tin không phù hợp, công bố thông tin cá nhân không được phép, phát tán thư rác, vi phạm bản quyền, bắt nạt, lừa đảo qua mạng và ứng xử thiếu văn hoá."],
        ["Online, people can hide their names, and news spreads fast, widely and stays for a long time. So bad behaviour online is often more serious.", "Trên mạng, người ta có thể ẩn danh, tin tức phát tán nhanh, rộng và lưu lâu. Vì thế ảnh hưởng của hành vi xấu trên mạng thường trầm trọng hơn."]
      ],
      hoiGV: [
        ["What is spam?", "Thư rác là gì?", "Advertising emails or messages that the receiver does not want (thư, tin nhắn quảng cáo người nhận không muốn nhận)."],
        ["Why is bad behaviour online harder to control?", "Vì sao hành vi xấu trên mạng khó kiểm soát hơn?", "People can be anonymous; news spreads fast and widely and is stored for a long time (ẩn danh, phát tán nhanh, rộng, lưu lâu)."]
      ],
      tu: [["spam", "/spæm/", "thư rác, tin nhắn rác"], ["cyberbullying", "/ˈsaɪbəbʊliɪŋ/", "bắt nạt qua mạng"], ["scam", "/skæm/", "lừa đảo"], ["anonymous", "/əˈnɒnɪməs/", "ẩn danh"], ["permission", "/pəˈmɪʃn/", "sự cho phép"]],
      meo: "Khung ghi nhớ SGK (tr. 56) liệt kê 6 hành vi (không có lừa đảo), còn đoạn văn SGK kể 7 loại (có lừa đảo qua mạng); slide gộp “Bắt nạt, lừa đảo qua mạng” – đúng. Hoạt động 1 (tình huống nữ sinh bị đánh, video đưa lên mạng) nên kể trước slide 5."
    },

    /* ===== 5. Hoạt động 1 – đáp án ===== */
    {
      ppt: 5, tieu: { vi: "Hoạt động 1: Vi phạm pháp luật hay đạo đức?", en: "Activity 1: Illegal or unethical?" },
      giang: [
        ["Activity 1: a group of girls hit another girl. People around filmed it and posted the video on social media. After many unkind comments, the victim ran away from home.", "Hoạt động 1: một nhóm nữ sinh đánh một bạn nữ. Các bạn xung quanh quay phim rồi đưa lên mạng xã hội. Do nhiều bình luận thiếu thiện ý, nạn nhân đã bỏ nhà ra đi."],
        ["Hitting a classmate is at least unethical. If the person is 16 or older and causes serious injury, it is a crime.", "Đánh bạn ít nhất là vi phạm đạo đức. Nếu người đánh đủ 16 tuổi và gây thương tích nặng thì là vi phạm pháp luật (xử lí hình sự)."],
        ["Posting the video online indirectly encourages school violence. That is unethical.", "Đưa video lên mạng gián tiếp cổ vũ bạo lực học đường – vi phạm đạo đức."]
      ],
      hoiGV: [
        ["Which acts are unethical? Which act is illegal?", "Hành vi nào vi phạm đạo đức? Hành vi nào vi phạm pháp luật?", "See the slide (xem slide)."],
        ["What should the students around have done?", "Các bạn xung quanh lẽ ra nên làm gì?", "Stop the fight, call a teacher, not film or post it (can ngăn, báo thầy cô, không quay, không đăng)."]
      ],
      lenh: [["Discuss in groups of four for two minutes.", "Thảo luận nhóm bốn bạn trong hai phút."]],
      tu: [["victim", "/ˈvɪktɪm/", "nạn nhân"], ["school violence", "/skuːl ˈvaɪələns/", "bạo lực học đường"], ["comment", "/ˈkɒment/", "bình luận"], ["injury", "/ˈɪndʒəri/", "thương tích"]],
      meo: "Đã sửa trên trang web: “16 tuổi trở nên” → “16 tuổi trở lên” (lỗi chính tả). Thầy nên sửa cả trong tệp PowerPoint gốc. Câu 2 SGK hỏi “yếu tố nào của Internet” – nên nói rõ hơn đáp án trên slide: tin đưa lên mạng phát tán nhanh, rộng, lưu lâu, ai cũng xem được; có thể ẩn danh nên nhiều người bình luận ác ý."
    },

    /* ===== 6. Câu hỏi tr. 57 ===== */
    {
      ppt: 6, tieu: { vi: "Câu hỏi: tranh luận trên Facebook, gửi thư điện tử", en: "Questions: arguing on Facebook, sending emails" },
      giang: [
        ["When we argue on Facebook, some people are rude: they swear, attack and insult each other.", "Khi tranh luận trên Facebook, có người thiếu văn hoá: chửi tục, công kích, sỉ nhục nhau."],
        ["When we send emails, problems include spam, false information and scam emails.", "Khi gửi thư điện tử, có thể gặp thư rác, thư sai sự thật, thư lừa đảo."]
      ],
      hoiGV: [
        ["How should you disagree politely online?", "Không đồng ý với ai trên mạng thì nói thế nào cho lịch sự?", "“I see your point, but I think…” – talk about the idea, not the person (nói về ý kiến, không công kích người)."],
        ["Have you ever received a scam email? What did it say?", "Em đã từng nhận thư lừa đảo chưa? Nội dung thế nào?", "Free answer: “You won a prize, click here…” (tự do)."]
      ],
      tu: [["argue", "/ˈɑːɡjuː/", "tranh luận"], ["insult", "/ɪnˈsʌlt/", "xúc phạm, sỉ nhục"], ["swear", "/sweə(r)/", "chửi tục"], ["polite", "/pəˈlaɪt/", "lịch sự"]],
      meo: "Có thể bổ sung (đáp án SGK gợi ý): thư chứa liên kết/tệp độc hại, chuyển tiếp thư có thông tin cá nhân người khác khi chưa được phép; trên Facebook: bịa đặt, tung thông tin cá nhân, hùa nhau bắt nạt."
    },

    /* ---- Thêm: kiểm tra nhanh 1 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 1", en: "Quick check 1" },
      khoi: [
        { hoi: {
          cau: { vi: "Thư hoặc tin nhắn quảng cáo mà người nhận không muốn nhận gọi là:", en: "Advertising emails or messages that the receiver does not want are called:" },
          chon: [{ vi: "Thư rác", en: "Spam" }, { vi: "Thư điện tử", en: "Email" }, { vi: "Bản quyền", en: "Copyright" }, { vi: "Học liệu mở", en: "Open resources" }],
          dung: 0,
          giai: { vi: "Thư rác, tin nhắn rác (spam).", en: "Spam." }
        } },
        { hoi: {
          cau: { vi: "Vì sao ảnh hưởng của hành vi xấu trên mạng thường trầm trọng hơn ngoài đời?", en: "Why is bad behaviour online often more serious than offline?" },
          chon: [{ vi: "Vì mạng chậm", en: "Because the Internet is slow" }, { vi: "Vì tin phát tán nhanh, rộng, lưu lâu và có thể ẩn danh", en: "Because news spreads fast and widely, stays for a long time, and people can be anonymous" }, { vi: "Vì ai cũng dùng tên thật", en: "Because everyone uses their real name" }, { vi: "Vì không có luật", en: "Because there are no laws" }],
          dung: 1,
          giai: { vi: "SGK tr. 56: giao tiếp gián tiếp, có thể ẩn danh; tin phát tán nhanh, rộng, lưu trữ lâu dài.", en: "Textbook p. 56: communication is indirect and can be anonymous; news spreads fast and widely and is stored for a long time." }
        } }
      ],
      giang: [["Let's check what you have learned. Choose the correct answer.", "Cùng kiểm tra lại kiến thức. Các em chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 7. Chuyển sang phần 2 ===== */
    {
      ppt: 7, tieu: { vi: "Chuyển sang phần 2", en: "Part 2" },
      giang: [["Now let's move on to part two: some legal rules for Internet users.", "Bây giờ chuyển sang phần 2: một số quy định pháp lí đối với người dùng trên mạng."]],
      tu: [["law", "/lɔː/", "luật, pháp luật"], ["decree", "/dɪˈkriː/", "nghị định"]]
    },

    /* ===== 8. Văn bản pháp luật ===== */
    {
      ppt: 8, tieu: { vi: "Các văn bản quy phạm pháp luật", en: "Legal documents" },
      giang: [
        ["Laws are passed by the National Assembly. Decrees are issued by the Government to give details of the laws.", "Luật do Quốc hội ban hành. Nghị định do Chính phủ ban hành để cụ thể hoá luật."],
        ["Laws about IT: the Law on E-Transactions 2005, the Law on Information Technology 2006, the Law on Cybersecurity 2018 and the Criminal Code.", "Các luật liên quan đến CNTT: Luật Giao dịch điện tử 2005, Luật Công nghệ thông tin 2006, Luật An ninh mạng 2018 và Luật Hình sự."],
        ["In 2021, the Ministry of Information and Communications issued the Code of Conduct on social networks.", "Năm 2021, Bộ Thông tin và Truyền thông ban hành Bộ Quy tắc ứng xử trên mạng xã hội."]
      ],
      hoiGV: [
        ["Who passes laws? Who issues decrees?", "Ai ban hành luật? Ai ban hành nghị định?", "The National Assembly passes laws; the Government issues decrees (Quốc hội – luật; Chính phủ – nghị định)."],
        ["Which decree is about fighting spam?", "Nghị định nào về chống thư rác?", "Decree 90/2008/ND-CP."]
      ],
      tu: [["National Assembly", "/ˈnæʃnəl əˈsembli/", "Quốc hội"], ["Government", "/ˈɡʌvənmənt/", "Chính phủ"], ["cybersecurity", "/ˌsaɪbəsɪˈkjʊərəti/", "an ninh mạng"], ["code of conduct", "/kəʊd əv ˈkɒndʌkt/", "bộ quy tắc ứng xử"], ["issue", "/ˈɪʃuː/", "ban hành"]],
      meo: "Đã sửa trên trang web: “90/2008NĐ-CP”, “72/2013NĐ-CP”, “15/2020NĐ-CP” → thêm dấu “/” trước NĐ-CP (đúng kí hiệu văn bản; sửa ở ppt/diagrams/data3.xml và drawing3.xml). Thầy nên sửa cả trong tệp PowerPoint gốc. Slide thiếu “Luật Hình sự (2017)” mà SGK có nêu – nói thêm bằng lời. Bộ Quy tắc ứng xử trên mạng xã hội: Quyết định 874/QĐ-BTTTT ngày 17/6/2021."
    },

    /* ===== 9. Luật CNTT Điều 12 ===== */
    {
      ppt: 9, tieu: { vi: "Luật Công nghệ thông tin – Điều 12 khoản 2", en: "Law on IT – Article 12, clause 2" },
      giang: [
        ["One of the most important duties of a person posting on the Internet is to make sure the information is correct.", "Một trong những trách nhiệm quan trọng nhất của người đưa tin lên Internet là đảm bảo tính đúng đắn của thông tin."],
        ["Article 12, clause 2 of the Law on Information Technology forbids providing, exchanging, transmitting, storing or using digital information for these five purposes.", "Điều 12 khoản 2 Luật Công nghệ thông tin cấm cung cấp, trao đổi, truyền đưa, lưu trữ, sử dụng thông tin số nhằm năm mục đích này."]
      ],
      hoiGV: [
        ["Is it legal to post an advertisement for banned goods?", "Đăng quảng cáo hàng hoá thuộc danh mục cấm có hợp pháp không?", "No – point e) (không, vi phạm mục e)."],
        ["Give an example of revealing a secret that is forbidden.", "Cho ví dụ về việc tiết lộ bí mật bị cấm.", "Posting military or state secrets (đăng bí mật quân sự, bí mật nhà nước)."]
      ],
      tu: [["forbid", "/fəˈbɪd/", "cấm"], ["slander", "/ˈslɑːndə(r)/", "vu khống"], ["superstition", "/ˌsuːpəˈstɪʃn/", "mê tín dị đoan"], ["secret", "/ˈsiːkrət/", "bí mật"], ["article", "/ˈɑːtɪkl/", "điều (luật)"], ["clause", "/klɔːz/", "khoản"]],
      meo: "Slide tóm tắt ngắn các mục a–e; nội dung đầy đủ ở SGK tr. 57 (a: chống Nhà nước, phá hoại khối đoàn kết toàn dân; c: tiết lộ bí mật nhà nước, quân sự, an ninh, kinh tế, đối ngoại…)."
    },

    /* ===== 10. Luật An ninh mạng Điều 8 ===== */
    {
      ppt: 10, tieu: { vi: "Luật An ninh mạng – Điều 8 khoản 1", en: "Law on Cybersecurity – Article 8, clause 1" },
      giang: [
        ["Article 8, clause 1 of the Law on Cybersecurity forbids using cyberspace for these acts.", "Điều 8 khoản 1 Luật An ninh mạng cấm sử dụng không gian mạng để thực hiện các hành vi này."],
        ["Point d) is very important for you: false information that causes panic among the people.", "Mục d) rất quan trọng với các em: thông tin sai sự thật gây hoang mang trong Nhân dân."]
      ],
      hoiGV: [
        ["Which point is about false information?", "Mục nào nói về thông tin sai sự thật?", "Point d) (mục d)."],
        ["What does “cyberspace” mean?", "“Cyberspace” nghĩa là gì?", "The space of computer networks and the Internet (không gian mạng)."]
      ],
      tu: [["cyberspace", "/ˈsaɪbəspeɪs/", "không gian mạng"], ["false information", "/fɔːls ˌɪnfəˈmeɪʃn/", "thông tin sai sự thật"], ["panic", "/ˈpænɪk/", "hoang mang"], ["incite", "/ɪnˈsaɪt/", "kích động, xúi giục"], ["discrimination", "/dɪˌskrɪmɪˈneɪʃn/", "phân biệt đối xử"]],
      meo: "Đã sửa trên trang web: mục c) “chống phá tôn giáo” → “xúc phạm tôn giáo” (đúng theo Luật An ninh mạng và SGK tr. 58: “xúc phạm tôn giáo”). Thầy nên sửa cả trong tệp PowerPoint gốc. Mục d) đầy đủ: thông tin sai sự thật gây hoang mang trong Nhân dân, gây thiệt hại cho hoạt động kinh tế – xã hội…"
    },

    /* ===== 11. Nghị định 15/2020 Điều 101 ===== */
    {
      ppt: 11, tieu: { vi: "Nghị định 15/2020/NĐ-CP – Điều 101 khoản 1", en: "Decree 15/2020/ND-CP – Article 101, clause 1" },
      giang: [
        ["Decree 15/2020 lists illegal acts when posting on social networks, with fines.", "Nghị định 15/2020 nêu các hành vi vi phạm pháp luật về đưa tin trên mạng xã hội, kèm mức phạt."],
        ["Look: each point says “providing OR SHARING”. So sharing a bad post is also illegal.", "Chú ý: mỗi mục đều ghi “cung cấp, CHIA SẺ”. Vậy chia sẻ một tin vi phạm cũng là vi phạm."]
      ],
      hoiGV: [
        ["You share a map of Viet Nam without the Hoàng Sa and Trường Sa islands. Which point do you break?", "Em chia sẻ bản đồ Việt Nam thiếu quần đảo Hoàng Sa, Trường Sa. Em vi phạm mục nào?", "Point g) (mục g)."],
        ["You share a link to a website with banned content. Is it a violation?", "Em chia sẻ đường dẫn đến trang có nội dung bị cấm. Có vi phạm không?", "Yes – point h) (có, mục h)."]
      ],
      tu: [["share", "/ʃeə(r)/", "chia sẻ"], ["fine", "/faɪn/", "tiền phạt; phạt tiền"], ["fake", "/feɪk/", "giả mạo"], ["sovereignty", "/ˈsɒvrənti/", "chủ quyền"], ["link", "/lɪŋk/", "đường dẫn"]],
      meo: "Đã sửa trên trang web: “chia sẽ” → “chia sẻ” (7 chỗ) và “15/2020NĐ-CP” → “15/2020/NĐ-CP”. Thầy nên sửa cả trong tệp PowerPoint gốc. SGK không nêu số tiền phạt cụ thể."
    },

    /* ===== 12. Bộ quy tắc ứng xử 2021 ===== */
    {
      ppt: 12, tieu: { vi: "Bộ Quy tắc ứng xử trên mạng xã hội 2021", en: "Code of Conduct on social networks 2021" },
      giang: [
        ["The Code of Conduct on social networks was issued in 2021 by Decision 874.", "Bộ Quy tắc ứng xử trên mạng xã hội được ban hành năm 2021 theo Quyết định 874."],
        ["It encourages us to use our real names, to promote the image of Viet Nam, and to share positive information and good examples.", "Bộ quy tắc khuyến khích dùng tên thật, quảng bá hình ảnh đất nước, chia sẻ thông tin tích cực, gương người tốt việc tốt."]
      ],
      hoiGV: [
        ["Give an example of positive information you can share.", "Cho ví dụ một thông tin tích cực em có thể chia sẻ.", "A classmate helps an old person; a school charity event… (tự do)."],
        ["Why does the Code encourage real names?", "Vì sao bộ quy tắc khuyến khích dùng tên thật?", "People are more responsible for what they post (người dùng có trách nhiệm hơn với bài đăng)."]
      ],
      tu: [["encourage", "/ɪnˈkʌrɪdʒ/", "khuyến khích"], ["real name", "/rɪəl neɪm/", "tên thật"], ["positive", "/ˈpɒzətɪv/", "tích cực"], ["promote", "/prəˈməʊt/", "quảng bá"]],
      meo: "Đã sửa trên trang web: “Chia sẽ thông tin tích cực” → “Chia sẻ …”. Thầy nên sửa cả trong tệp PowerPoint gốc. SGK: Quyết định 874/QĐ-BTTTT ngày 17/6/2021; còn khuyến cáo tuân thủ quy định của nhà cung cấp dịch vụ mạng xã hội."
    },

    /* ===== 13. Nguyên tắc an toàn khi chia sẻ ===== */
    {
      ppt: 13, tieu: { vi: "Nguyên tắc an toàn khi chia sẻ thông tin", en: "Rules for sharing information safely" },
      giang: [
        ["Before you post, check whether the post breaks the law.", "Trước khi đăng tin, kiểm tra tin bài có vi phạm pháp luật không."],
        ["Do not share posts that break the law. Check whether the news is true: sharing fake news helps to spread it.", "Không chia sẻ tin vi phạm pháp luật. Kiểm tra tin có chính xác không: chia sẻ tin giả là tiếp tay cho tung tin giả."],
        ["Even when a post is legal, think about the consequences. Harmless news for one person can be a disaster for another.", "Ngay cả khi tin không vi phạm pháp luật, vẫn phải cân nhắc hậu quả. Một tin vô hại với người này có thể là tai hoạ cho người khác."]
      ],
      hoiGV: [
        ["Is sharing a law-breaking post also breaking the law?", "Chia sẻ một tin vi phạm luật có phải là vi phạm luật không?", "Yes (có) – textbook p. 59."],
        ["How can you check whether news is true?", "Làm sao kiểm tra một tin có thật không?", "Check official sources, compare several news sites, look at the date (xem nguồn chính thống, so nhiều trang, xem ngày đăng)."]
      ],
      tu: [["consequence", "/ˈkɒnsɪkwəns/", "hậu quả"], ["fake news", "/feɪk njuːz/", "tin giả"], ["check", "/tʃek/", "kiểm tra"], ["harmless", "/ˈhɑːmləs/", "vô hại"]],
      meo: "Đã sửa trên trang web: “chia sẽ” → “chia sẻ” (3 chỗ, SmartArt ppt/diagrams/data4.xml và drawing4.xml). Thầy nên sửa cả trong tệp PowerPoint gốc. Đây là khung xanh SGK tr. 58 và khung ghi nhớ tr. 59."
    },

    /* ---- Thêm: luyện nói – ứng xử văn minh ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Luyện nói: Ứng xử văn minh trên mạng", en: "Speaking practice: Good netiquette" },
      khoi: [
        { p: { vi: "Làm theo cặp: đọc tình huống, chọn câu trả lời lịch sự bằng tiếng Anh, rồi nói to.", en: "Work in pairs: read the situation, choose a polite English reply, then say it aloud." } },
        { ds: [
          { vi: "Bạn bình luận sai về bài của em → “Cảm ơn bạn. Mình nghĩ khác một chút, vì…”", en: "A friend writes a wrong comment on your post → “Thanks for your comment. I see it a bit differently, because…”" },
          { vi: "Ai đó gửi tin chưa rõ nguồn → “Tin này lấy từ đâu vậy? Mình kiểm tra trước khi chia sẻ nhé.”", en: "Someone sends news with no source → “Where is this news from? Let's check it before we share it.”" },
          { vi: "Muốn đăng ảnh có bạn → “Mình đăng ảnh này được không?”", en: "You want to post a photo of a friend → “Is it OK if I post this photo?”" },
          { vi: "Thấy bạn bị bắt nạt trên mạng → “Đừng nói thế. Như vậy là không tốt.” và báo thầy cô.", en: "You see cyberbullying → “Please stop. That's not kind.” and tell a teacher." }
        ] }
      ],
      giang: [
        ["Netiquette means good manners on the Internet.", "Netiquette là phép lịch sự trên mạng."],
        ["Always ask before you post a photo of someone.", "Luôn hỏi trước khi đăng ảnh của người khác."]
      ],
      hoiGV: [
        ["How do you ask a friend if you can post their photo?", "Hỏi bạn xin phép đăng ảnh thế nào?", "Is it OK if I post this photo?"],
        ["What do you say when you see unchecked news?", "Thấy tin chưa kiểm chứng thì nói gì?", "Where is this news from? Let's check it before we share it."]
      ],
      lenh: [["Work in pairs. Take turns.", "Làm theo cặp, lần lượt đổi vai."], ["Say it louder, please.", "Em nói to hơn nhé."]],
      tu: [["netiquette", "/ˈnetɪket/", "phép lịch sự trên mạng"], ["manners", "/ˈmænəz/", "cách cư xử, phép lịch sự"], ["source", "/sɔːs/", "nguồn"], ["kind", "/kaɪnd/", "tử tế"]],
      meo: "Phần mở rộng, gắn với khung xanh SGK tr. 58 và Bộ Quy tắc ứng xử. Có thể dùng nút 🎤 “nói thử” để học sinh luyện phát âm."
    },

    /* ===== 14. Hoạt động 2 – đáp án ===== */
    {
      ppt: 14, tieu: { vi: "Hoạt động 2: Hành vi đưa tin lên mạng", en: "Activity 2: Posting information online" },
      giang: [
        ["Examples of posting wrong information: false news about Covid-19 or about the State's policies; spreading, liking or sharing obscene or anti-State materials.", "Ví dụ đưa tin sai: tin sai sự thật về dịch Covid-19, về chủ trương, chính sách của Nhà nước; phát tán, like, share văn hoá phẩm đồi truỵ, chống Nhà nước."],
        ["Sharing a made-up post about a disease that worries many people is a violation, because sharing a law-breaking post is also breaking the law.", "Chia sẻ lại tin bịa đặt về bệnh dịch làm nhiều người lo lắng là vi phạm pháp luật, vì chia sẻ một tin vi phạm luật cũng là vi phạm luật."]
      ],
      hoiGV: [
        ["Is clicking “Like” or “Share” on fake news harmless?", "Bấm “Thích” hay “Chia sẻ” tin giả có vô hại không?", "No – it helps fake news spread (không, tiếp tay cho tin giả lan rộng)."]
      ],
      tu: [["share", "/ʃeə(r)/", "chia sẻ"], ["made-up", "/ˌmeɪd ˈʌp/", "bịa đặt"], ["spread", "/spred/", "lan truyền, phát tán"]],
      meo: "Có thể nêu căn cứ cho câu 2: Điều 101 khoản 1 mục d) NĐ 15/2020 (“cung cấp, chia sẻ thông tin bịa đặt, gây hoang mang trong Nhân dân”) và Điều 8 khoản 1 mục d) Luật An ninh mạng."
    },

    /* ===== 15. Câu hỏi tr. 59 – đáp án ===== */
    {
      ppt: 15, tieu: { vi: "Câu hỏi: tin sai về Covid-19, quảng cáo thuốc", en: "Questions: false Covid-19 news, medicine ads" },
      giang: [
        ["Question 1: a person posted false information about the travel of a Covid-19 patient. This broke Article 8, clause 1, point d) of the Law on Cybersecurity: false information that causes panic.", "Câu 1: một người đăng tin sai về hành trình của bệnh nhân Covid-19. Người này vi phạm Điều 8 khoản 1 mục d) Luật An ninh mạng: thông tin sai sự thật gây hoang mang."],
        ["Question 2: false advertising about a medicine is false information, so it is punished under point a) of Article 101, clause 1, Decree 15/2020.", "Câu 2: quảng cáo sai về tác dụng của thuốc là thông tin sai sự thật, bị phạt theo mục a) Điều 101 khoản 1 NĐ 15/2020."]
      ],
      hoiGV: [
        ["Why is point f) not the best answer for question 2?", "Vì sao mục f) không phải đáp án phù hợp nhất cho câu 2?", "Point f) is about banned goods; this medicine is not banned, the problem is the false information (mục f là hàng cấm; ở đây vấn đề là thông tin sai sự thật)."]
      ],
      tu: [["patient", "/ˈpeɪʃnt/", "bệnh nhân"], ["advertisement", "/ədˈvɜːtɪsmənt/", "quảng cáo"], ["medicine", "/ˈmedsn/", "thuốc"]],
      meo: "Đã sửa trên trang web (sai kiến thức): câu 1 slide gốc ghi “vi phạm Điều 12 khoản 2, mục a) Luật Công nghệ thông tin: truyền đưa thông tin chống phá nhà nước…” → sửa thành “Điều 8 khoản 1, mục d) của Luật An ninh mạng: Thông tin sai sự thật gây hoang mang trong Nhân dân” (đăng tin sai về hành trình bệnh nhân không phải chống phá Nhà nước). Câu 2 slide gốc ghi “mục f) … hàng hoá, dịch vụ bị cấm” → sửa thành “mục a) … Cung cấp, chia sẻ thông tin giả mạo, thông tin sai sự thật” (quảng cáo sai sự thật; mục f chỉ áp dụng nếu thuốc thuộc danh mục cấm). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ---- Thêm: kiểm tra nhanh 2 ---- */
    {
      them: true, phut: 2,
      tieu: { vi: "Kiểm tra nhanh 2", en: "Quick check 2" },
      khoi: [
        { hoi: {
          cau: { vi: "Luật An ninh mạng được ban hành năm nào?", en: "When was the Law on Cybersecurity passed?" },
          chon: [{ vi: "2005", en: "2005" }, { vi: "2006", en: "2006" }, { vi: "2018", en: "2018" }, { vi: "2021", en: "2021" }],
          dung: 2,
          giai: { vi: "2018. (Luật Giao dịch điện tử 2005, Luật CNTT 2006.)", en: "2018. (Law on E-Transactions 2005, Law on IT 2006.)" }
        } },
        { hoi: {
          cau: { vi: "Em chia sẻ lại một tin bịa đặt gây hoang mang (không phải em viết). Em có vi phạm pháp luật không?", en: "You share a made-up post that causes panic (you did not write it). Do you break the law?" },
          chon: [{ vi: "Không, vì em không viết", en: "No, because I did not write it" }, { vi: "Có, chia sẻ tin vi phạm luật cũng là vi phạm luật", en: "Yes, sharing a law-breaking post is also breaking the law" }, { vi: "Chỉ vi phạm nếu có trên 100 lượt thích", en: "Only if it has more than 100 likes" }, { vi: "Chỉ vi phạm đạo đức", en: "It is only unethical" }],
          dung: 1,
          giai: { vi: "NĐ 15/2020 Điều 101 khoản 1 phạt cả hành vi “chia sẻ”.", en: "Decree 15/2020, Article 101, clause 1 also punishes “sharing”." }
        } },
        { hoi: {
          cau: { vi: "Bộ Quy tắc ứng xử trên mạng xã hội (2021) KHUYẾN KHÍCH điều gì?", en: "What does the Code of Conduct on social networks (2021) ENCOURAGE?" },
          chon: [{ vi: "Dùng tên giả", en: "Using fake names" }, { vi: "Dùng tên thật", en: "Using real names" }, { vi: "Đăng thông tin cá nhân của bạn bè", en: "Posting friends' personal information" }, { vi: "Chia sẻ mọi tin nóng", en: "Sharing all hot news" }],
          dung: 1,
          giai: { vi: "Khuyến khích dùng tên thật, chia sẻ thông tin tích cực.", en: "It encourages real names and sharing positive information." }
        } }
      ],
      giang: [["Choose the correct answer.", "Chọn đáp án đúng."]],
      lenh: [["Work in pairs. You have one minute.", "Làm theo cặp. Các em có một phút."]]
    },

    /* ===== 16. Chuyển sang phần 3 ===== */
    {
      ppt: 16, tieu: { vi: "Chuyển sang phần 3", en: "Part 3" },
      giang: [["Now let's move on to part three: author's rights and copyright.", "Bây giờ chuyển sang phần 3: quyền tác giả và bản quyền."]],
      hoiGV: [["Activity 3: what do you think author's right is? What rights does a painter or a programmer have over their work?", "Hoạt động 3: em hiểu quyền tác giả là gì? Tác giả bức tranh, chương trình máy tính có những quyền gì với tác phẩm của mình?", "Free answer, then see the next slide (tự do, xem slide sau)."]],
      tu: [["work", "/wɜːk/", "tác phẩm"], ["create", "/kriˈeɪt/", "sáng tạo"]]
    },

    /* ===== 17. Quyền tác giả ===== */
    {
      ppt: 17, tieu: { vi: "Quyền tác giả: quyền nhân thân và quyền tài sản", en: "Author's rights: moral rights and economic rights" },
      giang: [
        ["Author's right is the right of an organisation or a person over a work that they created or own.", "Quyền tác giả là quyền của tổ chức, cá nhân đối với tác phẩm do mình sáng tạo ra hoặc sở hữu."],
        ["It has two parts. Moral rights: naming the work, putting your name on it, publishing it, and protecting its integrity.", "Gồm hai phần. Quyền nhân thân: đặt tên tác phẩm, đứng tên trên tác phẩm, công bố tác phẩm, bảo vệ sự toàn vẹn của tác phẩm."],
        ["Economic rights: making derivative works, copying, communicating the work to the public, and renting out the original or copies.", "Quyền tài sản: làm tác phẩm phái sinh, sao chép, truyền đạt tác phẩm đến công chúng, cho thuê bản gốc hoặc bản sao."]
      ],
      hoiGV: [
        ["Translating a book into another language is making a … work?", "Dịch một cuốn sách sang ngôn ngữ khác là làm tác phẩm …?", "A derivative work (tác phẩm phái sinh)."],
        ["Is “copying the work” a moral right or an economic right?", "“Sao chép tác phẩm” là quyền nhân thân hay quyền tài sản?", "An economic right (quyền tài sản)."]
      ],
      tu: [["author's right", "/ˈɔːθəz raɪt/", "quyền tác giả"], ["moral rights", "/ˈmɒrəl raɪts/", "quyền nhân thân"], ["economic rights", "/ˌiːkəˈnɒmɪk raɪts/", "quyền tài sản"], ["derivative work", "/dɪˈrɪvətɪv wɜːk/", "tác phẩm phái sinh"], ["integrity", "/ɪnˈteɡrəti/", "sự toàn vẹn"]],
      meo: "SGK tr. 59: Luật Sở hữu trí tuệ (SGK ghi “ban hành ngày 25/6/2019” – thực ra 2019 là luật sửa đổi; luật gốc năm 2005). Tác phẩm gồm bài thơ, bài báo, bức tranh, hình vẽ, chương trình máy tính, sưu tập dữ liệu…"
    },

    /* ===== 18. Quyền tác giả và bản quyền ===== */
    {
      ppt: 18, tieu: { vi: "Quyền tác giả khác bản quyền thế nào?", en: "Author's right vs. copyright" },
      giang: [
        ["In daily life, people use “author's right” and “copyright” as the same thing. But they are not exactly the same.", "Trong thực tế, quyền tác giả và bản quyền thường dùng chung. Nhưng hai khái niệm không hoàn toàn giống nhau."],
        ["Author's right puts the author at the centre. Copyright mainly protects the economic investment of the owner.", "Quyền tác giả coi tác giả là trung tâm. Bản quyền ưu tiên bảo vệ quyền lợi đầu tư kinh tế của người sở hữu."],
        ["Vietnamese law officially uses the term “quyền tác giả”, author's right.", "Văn bản pháp luật Việt Nam dùng thuật ngữ chính thức là quyền tác giả."]
      ],
      hoiGV: [["Which term is used officially in Vietnamese law?", "Văn bản pháp luật Việt Nam dùng thuật ngữ chính thức nào?", "Quyền tác giả (author's right)."]],
      tu: [["owner", "/ˈəʊnə(r)/", "chủ sở hữu"], ["investment", "/ɪnˈvestmənt/", "sự đầu tư"], ["term", "/tɜːm/", "thuật ngữ"]]
    },

    /* ===== 19. Vi phạm bản quyền ===== */
    {
      ppt: 19, tieu: { vi: "Các hành vi vi phạm bản quyền đối với sản phẩm số", en: "Copyright infringement of digital products" },
      giang: [
        ["Breaking moral rights or economic rights are both copyright infringement.", "Vi phạm quyền nhân thân hay quyền tài sản đều là vi phạm bản quyền."],
        ["For example: pretending to be the author, publishing without permission, changing software without permission, using pirated software, cracking software, making derivative versions, stealing software code, and uploading works without permission.", "Ví dụ: mạo danh tác giả, công bố không được phép, sửa chữa phần mềm không được phép, dùng phần mềm lậu, phá khoá, làm bản phái sinh, chiếm đoạt mã phần mềm, đăng tải tác phẩm không được phép."]
      ],
      hoiGV: [
        ["A programmer leaves a company and uses the code he wrote there to make a competing app. Is it OK?", "Một lập trình viên nghỉ việc và dùng mã đã viết ở công ty để làm phần mềm cạnh tranh. Có được không?", "No – stealing software code; the company owns it (không, chiếm đoạt mã phần mềm; công ty là chủ sở hữu)."],
        ["Why does cracking software break economic rights?", "Vì sao phá khoá phần mềm vi phạm quyền tài sản?", "People use it without paying (dùng mà không trả tiền)."]
      ],
      tu: [["infringement", "/ɪnˈfrɪndʒmənt/", "sự vi phạm (quyền)"], ["pirated software", "/ˈpaɪrətɪd ˈsɒftweə(r)/", "phần mềm lậu"], ["crack", "/kræk/", "phá khoá (bẻ khoá)"], ["source code", "/sɔːs kəʊd/", "mã nguồn"], ["upload", "/ˌʌpˈləʊd/", "đăng tải"]],
      meo: "Đã sửa trên trang web: “Sửa chửa phần mềm” → “Sửa chữa phần mềm” (SmartArt ppt/diagrams/data7.xml và drawing7.xml). Thầy nên sửa cả trong tệp PowerPoint gốc."
    },

    /* ===== 20. Tôn trọng bản quyền ===== */
    {
      ppt: 20, tieu: { vi: "Tôn trọng bản quyền trong tin học", en: "Respecting copyright in IT" },
      giang: [
        ["When we buy software, we must know the difference between buying the copyright and buying a licence.", "Khi mua phần mềm, phải phân biệt mua bản quyền với mua quyền sử dụng (licence)."],
        ["Buying the copyright lets you do business with the work, like when Google bought YouTube. Buying a licence only lets you use it.", "Mua bản quyền thì được kinh doanh tác phẩm, như Google mua YouTube. Mua quyền sử dụng thì chỉ được sử dụng."],
        ["When we buy Windows or Office, we only buy a licence. A licence is counted by the number of computers: a licence for one computer cannot be installed on a second one.", "Mua Windows, Office chỉ là mua quyền sử dụng. Quyền sử dụng tính theo số máy cài đặt: mua cho một máy mà cài máy thứ hai là vi phạm."],
        ["Digital products are easy to copy at a very low cost and easy to spread on a large scale. So piracy causes big losses.", "Sản phẩm số dễ sao chép với chi phí rất thấp và dễ phát tán trên quy mô lớn, nên vi phạm bản quyền gây thiệt hại rất lớn."]
      ],
      hoiGV: [
        ["When you buy Microsoft Word, who owns the copyright?", "Khi em mua Microsoft Word, ai sở hữu bản quyền?", "Microsoft – we only buy a licence (Microsoft; ta chỉ mua quyền sử dụng)."],
        ["Name two features of digital products that make piracy easy.", "Nêu hai đặc tính của sản phẩm số khiến dễ bị vi phạm bản quyền.", "Easy to copy at low cost; easy to spread widely (dễ sao chép, dễ phát tán)."]
      ],
      tu: [["licence", "/ˈlaɪsns/", "giấy phép, quyền sử dụng"], ["install", "/ɪnˈstɔːl/", "cài đặt"], ["piracy", "/ˈpaɪrəsi/", "vi phạm bản quyền, sao chép lậu"], ["loss", "/lɒs/", "thiệt hại"]],
      meo: "Slide chỉ có tiêu đề và ảnh – nội dung giảng theo SGK tr. 61. Nghị định 131/2013/NĐ-CP xử phạt: truyền đạt tác phẩm đến công chúng không được phép; sao chép không được phép; cố ý vô hiệu hoá biện pháp kĩ thuật bảo vệ (bẻ khoá – crack)."
    },

    /* ===== 21. Hoạt động 4 – đáp án ===== */
    {
      ppt: 21, tieu: { vi: "Hoạt động 4: Ai vi phạm bản quyền?", en: "Activity 4: Who infringes copyright?" },
      giang: [
        ["Situation 1: Hoàng buys a cheap USB with music videos that the seller collected from the Internet with no agreement with the authors or singers. The seller copies and distributes the works without permission. Buying pirated copies also helps piracy.", "Tình huống 1: Hoàng mua rẻ USB chứa video ca nhạc người bán sưu tầm trên mạng, không có thoả thuận với tác giả, ca sĩ. Người bán sao chép, phân phối tác phẩm không được phép; mua hàng lậu là tiếp tay cho vi phạm."],
        ["Situation 2: Lan buys one licence and installs the software on her friend's computer too. That is copyright infringement, because a licence is counted by the number of computers.", "Tình huống 2: Lan mua quyền sử dụng cho một máy nhưng cài thêm cho bạn. Đó là vi phạm bản quyền vì quyền sử dụng tính theo số máy cài đặt."]
      ],
      hoiGV: [
        ["In situation 1, who copied the videos illegally?", "Ở tình huống 1, ai sao chép video trái phép?", "The seller (người bán)."],
        ["What should Lan do if her friend needs the software?", "Bạn Lan cần phần mềm thì nên làm gì?", "Buy another licence or use free / open-source software (mua thêm quyền sử dụng hoặc dùng phần mềm miễn phí, mã nguồn mở)."]
      ],
      tu: [["seller", "/ˈselə(r)/", "người bán"], ["agreement", "/əˈɡriːmənt/", "thoả thuận"], ["distribute", "/dɪˈstrɪbjuːt/", "phân phối, phát tán"]],
      meo: "Góp ý (không sửa chữ trên slide vì là cách diễn đạt của thầy): ở tình huống 1, người vi phạm trực tiếp là NGƯỜI BÁN (sao chép, phân phối không được phép); Hoàng mua hàng lậu là tiếp tay, không nên làm. Ở tình huống 2, Lan vi phạm vì quyền sử dụng tính theo số máy (mua cho một máy, cài thêm máy thứ hai) – không phải vì “không hỏi ý kiến tác giả”; quyền thuộc chủ sở hữu (công ty phần mềm)."
    },

    /* ===== 22. Câu hỏi tr. 62 – đáp án ===== */
    {
      ppt: 22, tieu: { vi: "Câu hỏi: hành vi nào vi phạm bản quyền?", en: "Questions: which acts infringe copyright?" },
      giang: [
        ["Question 1: A, B and C are copyright infringement. D is not, because the software is legally installed on your friend's computer.", "Câu 1: A, B, C là vi phạm bản quyền. D không vi phạm vì phần mềm đã cài hợp lệ trên máy của bạn."],
        ["Even cracking software “just to try” is a violation: it disables the technical protection of the owner.", "Phá khoá phần mềm “chỉ để thử” vẫn là vi phạm: vô hiệu hoá biện pháp kĩ thuật bảo vệ của chủ sở hữu."],
        ["Question 2: examples are copying and installing pirated software, cracking software, and re-uploading posts and videos without permission.", "Câu 2: ví dụ sao chép, cài phần mềm lậu; phá khoá phần mềm; reup tin bài, video khi chưa được phép."]
      ],
      hoiGV: [
        ["Your friend buys an online English course account. You borrow it to study. Is it OK?", "Bạn em mua tài khoản khoá học tiếng Anh trực tuyến, em mượn để cùng học. Có được không?", "No – the account is bought for one person (không, tài khoản mua cho một người)."],
        ["What does “re-upload” mean?", "“Reup” nghĩa là gì?", "Uploading someone else's video or post again as your own (đăng lại video, bài của người khác)."]
      ],
      tu: [["re-upload", "/ˌriː ʌpˈləʊd/", "đăng lại (reup)"], ["account", "/əˈkaʊnt/", "tài khoản"], ["borrow", "/ˈbɒrəʊ/", "mượn"]],
      meo: "Slide chỉ có đáp án câu 2; đáp án câu 1 (A, B, C vi phạm; D không) nói bằng lời. Ý B phụ thuộc điều khoản của nhà cung cấp, theo tinh thần SGK là vi phạm."
    },

    /* ---- Thêm: trích dẫn nguồn và Creative Commons ---- */
    {
      them: true, phut: 5,
      tieu: { vi: "Dùng tài liệu của người khác đúng cách: trích dẫn nguồn, giấy phép Creative Commons", en: "Using other people's work properly: citing sources and Creative Commons licences" },
      khoi: [
        { p: { vi: "Khi dùng ảnh, bài viết, video của người khác cho bài thuyết trình: ghi rõ tác giả, nguồn, đường dẫn. Nhiều tác giả cho phép dùng tác phẩm theo giấy phép Creative Commons (CC):", en: "When you use other people's pictures, texts or videos in a presentation: write the author, the source and the link. Many authors let people use their work under Creative Commons (CC) licences:" } },
        { ds: [
          { vi: "CC BY: được dùng, sửa, chia sẻ nhưng phải ghi tên tác giả.", en: "CC BY: you may use, change and share it, but you must give credit to the author." },
          { vi: "CC BY-SA: như trên, và bản em làm ra phải chia sẻ với cùng giấy phép.", en: "CC BY-SA: the same, and your new work must be shared under the same licence." },
          { vi: "CC BY-NC: không được dùng vào mục đích thương mại (kiếm tiền).", en: "CC BY-NC: no commercial use (you must not make money from it)." },
          { vi: "CC BY-ND: không được sửa đổi, làm tác phẩm phái sinh.", en: "CC BY-ND: no changes, no derivative works." },
          { vi: "CC0: tác giả từ bỏ quyền, ai cũng dùng tự do.", en: "CC0: the author gives up the rights; anyone can use it freely." }
        ] },
        { ma: "Ảnh: \"Hoàng hôn ở Phú Quốc\" – tác giả Nguyễn Văn A\nNguồn: https://... – Giấy phép CC BY 4.0" }
      ],
      giang: [
        ["Using other people's work is fine if you follow the licence and give credit.", "Dùng tác phẩm của người khác là được nếu em làm đúng giấy phép và ghi nguồn."],
        ["“Found on Google” is not a source. Write the author and the real link.", "“Lấy trên Google” không phải là nguồn. Hãy ghi tác giả và đường dẫn thật."]
      ],
      hoiGV: [
        ["A photo has the licence CC BY-NC. Can you use it in a class presentation?", "Ảnh có giấy phép CC BY-NC. Em dùng trong bài thuyết trình ở lớp được không?", "Yes, if you give credit – it is not commercial (được, ghi tên tác giả – không kiếm tiền)."],
        ["Can you sell T-shirts with that photo?", "Em in ảnh đó lên áo để bán được không?", "No – NC means no commercial use (không, NC cấm thương mại)."]
      ],
      lenh: [["Find a CC picture and write its source on your slide.", "Tìm một ảnh có giấy phép CC và ghi nguồn lên slide của em."]],
      tu: [["cite", "/saɪt/", "trích dẫn"], ["give credit", "/ɡɪv ˈkredɪt/", "ghi công, ghi tên tác giả"], ["commercial", "/kəˈmɜːʃl/", "thương mại"], ["Creative Commons", "/kriˈeɪtɪv ˈkɒmənz/", "giấy phép Creative Commons"]],
      meo: "Phần mở rộng (không có trong SGK, không đưa vào kiểm tra). Có thể cho học sinh tìm ảnh bằng bộ lọc “Quyền sử dụng: giấy phép Creative Commons” của Google Hình ảnh hoặc trang Wikimedia Commons."
    },

    /* ===== 23. Luyện tập 1 ===== */
    {
      ppt: 23, tieu: { vi: "Luyện tập 1: Ba ý kiến về đưa tin lên mạng", en: "Exercise 1: Three opinions about posting" },
      giang: [
        ["Opinion a: we may post anything that is not fake news. Opinion b: anything that does not harm any person. Opinion c: anything that does not break the law.", "Ý a: được đăng mọi tin không phải tin giả. Ý b: mọi tin không hại đến cá nhân nào. Ý c: mọi tin không vi phạm pháp luật."],
        ["True news can still be forbidden, for example state secrets or someone's personal information.", "Tin thật vẫn có thể bị cấm, ví dụ bí mật nhà nước hay thông tin cá nhân của người khác."],
        ["Even a legal post must respect ethics: harmless news for one person can be a disaster for another.", "Tin hợp pháp vẫn phải tính đến đạo đức: tin vô hại với người này có thể là tai hoạ với người khác."]
      ],
      hoiGV: [
        ["Give an example of true information that we must not post.", "Cho ví dụ một tin thật nhưng không được đăng.", "A classmate's address and phone number; military secrets (địa chỉ, số điện thoại của bạn; bí mật quân sự)."],
        ["Do you agree, disagree or partly agree with opinion c? Why?", "Em đồng ý, không đồng ý hay đồng ý một phần với ý c? Vì sao?", "Partly agree – legal is necessary, but we must also think about ethics (đồng ý một phần)."]
      ],
      lenh: [["Discuss in groups, then present your answer in English if you can.", "Thảo luận nhóm rồi trình bày, bằng tiếng Anh nếu được."]],
      tu: [["agree", "/əˈɡriː/", "đồng ý"], ["disagree", "/ˌdɪsəˈɡriː/", "không đồng ý"], ["partly", "/ˈpɑːtli/", "một phần"], ["opinion", "/əˈpɪnjən/", "ý kiến"]],
      meo: "Góp ý: đáp án trên slide “đồng ý một phần với cả 3 ý kiến” chấp nhận được với câu hỏi mở, nhưng nên phân tích kĩ hơn: a) và b) nên KHÔNG đồng ý (tin thật vẫn có thể vi phạm: bí mật nhà nước, thông tin cá nhân, cảnh chém giết, tác phẩm chưa được phép; tin không hại cá nhân vẫn có thể hại tổ chức, cộng đồng); c) đồng ý một phần (còn phải cân nhắc khía cạnh đạo đức – SGK tr. 59)."
    },

    /* ===== 24. Luyện tập 2 ===== */
    {
      ppt: 24, tieu: { vi: "Luyện tập 2: “Tôi chỉ đưa lại tin”", en: "Exercise 2: “I only shared it”" },
      giang: [
        ["During Covid-19, a Facebook user shared the news “From 28 March 2020, Ho Chi Minh City will be locked down for 14 days”. He said he only shared it, he did not make it up.", "Trong dịch Covid-19, một người dùng Facebook chia sẻ tin “Từ 28/3/2020, TP Hồ Chí Minh sẽ bị phong toả 14 ngày”. Anh ta nói chỉ đưa lại tin, không bịa."],
        ["He was wrong: he shared false information without checking it, and that helps fake news spread. The law punishes sharing, too.", "Người này sai: chia sẻ tin sai sự thật mà không kiểm tra, tiếp tay cho tin giả. Pháp luật phạt cả hành vi chia sẻ."]
      ],
      hoiGV: [["What should he have done before sharing?", "Lẽ ra anh ta phải làm gì trước khi chia sẻ?", "Check official sources, such as government websites (kiểm tra nguồn chính thống)."]],
      tu: [["lock down", "/lɒk daʊn/", "phong toả"], ["official source", "/əˈfɪʃl sɔːs/", "nguồn chính thống"]]
    },

    /* ===== 25. Vận dụng ===== */
    {
      ppt: 25, tieu: { vi: "Vận dụng", en: "Application" },
      giang: [
        ["Application 1: posting an insulting comment about another person is C: depending on how serious it is, it can be unethical or illegal.", "Vận dụng 1: đăng nhận xét xúc phạm người khác – đáp án C: tuỳ mức độ, có thể vi phạm đạo đức hay pháp luật."],
        ["Application 2: Bình says “I didn't know, so it's not my fault.” That is wrong. Not knowing the law is not an excuse; now that Bình knows, he must stop using pirated software.", "Vận dụng 2: Bình nói “không biết là không có lỗi” – sai. Không biết luật không phải là lí do để vi phạm; nay đã biết thì phải ngừng dùng phần mềm lậu."]
      ],
      hoiGV: [
        ["What should Bình do now?", "Bây giờ Bình nên làm gì?", "Uninstall the pirated software, buy a licence or use free / open-source software (gỡ phần mềm lậu, mua quyền sử dụng hoặc dùng phần mềm miễn phí, mã nguồn mở)."],
        ["Name a free office suite you can use instead of pirated Office.", "Kể tên một bộ phần mềm văn phòng miễn phí dùng thay Office lậu.", "LibreOffice, Google Docs (free answer)."]
      ],
      tu: [["excuse", "/ɪkˈskjuːs/", "lí do bào chữa"], ["fault", "/fɔːlt/", "lỗi"], ["open-source software", "/ˌəʊpən ˈsɔːs ˈsɒftweə(r)/", "phần mềm mã nguồn mở"], ["uninstall", "/ˌʌnɪnˈstɔːl/", "gỡ cài đặt"]],
      meo: "Slide chỉ có đáp án Vận dụng 2; đáp án Vận dụng 1 là C (SGK tr. 56). Góp ý về đáp án Vận dụng 2 trên slide: ý “nếu không biết có thể được xem xét giảm nhẹ hình phạt” không có trong SGK và dễ làm học sinh hiểu “không biết thì nhẹ tội” – nên nhấn mạnh: mỗi người có trách nhiệm tìm hiểu, tuân thủ pháp luật; dùng phần mềm lậu vẫn là vi phạm dù có biết hay không, và đã biết thì phải dừng ngay."
    },

    /* ---- Thêm: AI và bản quyền ---- */
    {
      them: true, phut: 4,
      tieu: { vi: "AI và bản quyền: dùng AI có trách nhiệm", en: "AI and copyright: using AI responsibly" },
      khoi: [
        { ds: [
          { vi: "Nội dung do AI tạo ra (bài viết, hình ảnh) có thể giống tác phẩm của người khác – kiểm tra trước khi dùng, nhất là khi đăng công khai.", en: "AI-generated content (texts, pictures) may be similar to other people's work – check it before you use it, especially before posting publicly." },
          { vi: "Khi dùng AI để làm bài, hãy ghi rõ: “Có sử dụng trợ lí AI để … (gợi ý dàn ý, sửa lỗi chính tả…)”. Không nộp bài AI viết như bài của mình.", en: "When you use AI for homework, say so: “I used an AI assistant to … (suggest an outline, check spelling…)”. Never hand in AI's work as your own." },
          { vi: "Không dùng AI để làm ảnh, video giả mạo người khác (deepfake) hay viết tin giả – đó là vi phạm pháp luật và đạo đức.", en: "Never use AI to make fake pictures or videos of real people (deepfakes) or to write fake news – it is illegal and unethical." },
          { vi: "Không đưa tác phẩm có bản quyền hay thông tin cá nhân của người khác vào câu lệnh khi chưa được phép.", en: "Do not put copyrighted works or other people's personal information into a prompt without permission." }
        ] },
        { ma: "Ghi chú cuối bài thuyết trình:\nPhần dàn ý có tham khảo gợi ý của trợ lí AI (ChatGPT/Gemini…),\nnội dung đã được nhóm kiểm tra lại với SGK." }
      ],
      giang: [
        ["AI is a useful tool, but you are responsible for what you post and hand in.", "AI là công cụ hữu ích, nhưng em chịu trách nhiệm về những gì em đăng và nộp."],
        ["Be honest: tell your teacher when you use AI.", "Hãy trung thực: cho thầy cô biết khi em dùng AI."]
      ],
      hoiGV: [
        ["Is it OK to hand in an essay written completely by AI as your own work?", "Nộp bài luận do AI viết hoàn toàn như bài của mình có được không?", "No – it is dishonest (không, như vậy là không trung thực)."],
        ["What is a deepfake? Why is it dangerous?", "Deepfake là gì? Vì sao nguy hiểm?", "A fake video or picture of a real person made by AI; it can spread lies and hurt people (ảnh/video giả mạo người thật do AI tạo, dùng để lừa đảo, bôi nhọ)."]
      ],
      tu: [["AI-generated", "/ˌeɪ ˈaɪ ˈdʒenəreɪtɪd/", "do AI tạo ra"], ["deepfake", "/ˈdiːpfeɪk/", "ảnh/video giả mạo bằng AI"], ["honest", "/ˈɒnɪst/", "trung thực"], ["responsible", "/rɪˈspɒnsəbl/", "có trách nhiệm"]],
      meo: "Gắn với yêu cầu tích hợp AI trong PPCT. Vấn đề bản quyền của nội dung do AI tạo ra còn đang được các nước tranh luận – chỉ nêu nguyên tắc: trung thực, ghi rõ khi dùng AI, kiểm tra trước khi đăng, không dùng AI làm tin giả/deepfake."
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
            ["copyright", "bản quyền"],
            ["author's right", "quyền tác giả"],
            ["moral rights", "quyền nhân thân"],
            ["economic rights", "quyền tài sản"],
            ["pirated software", "phần mềm lậu"],
            ["licence", "quyền sử dụng"],
            ["spam", "thư rác"],
            ["fake news", "tin giả"]
          ]
        } }
      ],
      giang: [["Let's review the new words. Come to the board and match the cards.", "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."]],
      hoiGV: [["What does “licence” mean?", "“Licence” nghĩa là gì?", "The right to use software (quyền sử dụng)."]],
      lenh: [["Who wants to come to the board?", "Em nào xung phong lên bảng?"], ["Read it aloud, please.", "Em đọc to nhé."]],
      meo: "Mỗi đội cử 1 bạn lên ghép lần lượt, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
    },

    /* ---- Thêm: ôn tập 2 – hộp quà bí mật ---- */
    {
      them: true, phut: 6,
      tieu: { vi: "Ôn tập: Hộp quà bí mật", en: "Review: Mystery boxes" },
      khoi: [
        { troChoi: {
          loai: "hopQua",
          o: [
            { cau: { vi: "Quyền tác giả gồm hai nhóm quyền nào?", en: "Author's rights have two groups. What are they?" },
              chon: ["Nhân thân và tài sản / moral and economic", "Sử dụng và kinh doanh / use and business", "Sao chép và chia sẻ / copy and share", "Mua và bán / buy and sell"], dung: 0,
              dap: { vi: "Quyền nhân thân và quyền tài sản.", en: "Moral rights and economic rights." } },
            { cau: { vi: "“Làm tác phẩm phái sinh” thuộc quyền nào?", en: "“Making derivative works” belongs to which rights?" },
              chon: ["Quyền nhân thân / moral rights", "Quyền tài sản / economic rights"], dung: 1,
              dap: { vi: "Quyền tài sản.", en: "Economic rights." } },
            { cau: { vi: "Nghị định nào về chống thư rác?", en: "Which decree is about fighting spam?" },
              chon: ["90/2008/NĐ-CP", "72/2013/NĐ-CP", "15/2020/NĐ-CP", "131/2013/NĐ-CP"], dung: 0,
              dap: { vi: "Nghị định 90/2008/NĐ-CP.", en: "Decree 90/2008/ND-CP." } },
            { qua: { vi: "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.", en: "Lucky box! Your team gets two points without answering." } },
            { cau: { vi: "Mua Windows là mua bản quyền hay mua quyền sử dụng?", en: "When you buy Windows, do you buy the copyright or a licence?" },
              chon: ["Bản quyền / copyright", "Quyền sử dụng / licence"], dung: 1,
              dap: { vi: "Quyền sử dụng; bản quyền vẫn thuộc Microsoft.", en: "A licence; Microsoft still owns the copyright." } },
            { cau: { vi: "Nói bằng tiếng Anh: “Chia sẻ tin giả cũng là vi phạm pháp luật.”", en: "Say it in English: “Chia sẻ tin giả cũng là vi phạm pháp luật.”" },
              dap: { vi: "“Sharing fake news is also breaking the law.”", en: "“Sharing fake news is also breaking the law.”" } },
            { cau: { vi: "Nêu hai đặc tính của sản phẩm số khiến vi phạm bản quyền gây thiệt hại lớn.", en: "Name two features of digital products that make piracy so harmful." },
              dap: { vi: "Dễ sao chép với chi phí rất thấp; dễ phát tán trên quy mô lớn.", en: "Easy to copy at a very low cost; easy to spread on a large scale." } },
            { qua: { vi: "Hộp may mắn! Đội em được mở thêm một hộp nữa.", en: "Lucky box! Your team can open one more box." } },
            { cau: { vi: "Đăng nhận xét xúc phạm người khác trên mạng là:", en: "Posting an insulting comment about someone online is:" },
              chon: ["Không vi phạm gì / no violation", "Tuỳ mức độ: vi phạm đạo đức hay pháp luật / depending on how serious: unethical or illegal", "Chỉ vi phạm pháp luật / only illegal"], dung: 1,
              dap: { vi: "Tuỳ theo mức độ, có thể vi phạm đạo đức hay pháp luật (Vận dụng 1).", en: "Depending on how serious it is, it can be unethical or illegal (Application 1)." } },
            { cau: { vi: "Theo Luật An ninh mạng, “thông tin sai sự thật gây hoang mang trong Nhân dân” nằm ở điều, khoản nào?", en: "In the Law on Cybersecurity, where is “false information that causes panic among the people”?" },
              chon: ["Điều 8 khoản 1 / Article 8, clause 1", "Điều 12 khoản 2 / Article 12, clause 2", "Điều 101 khoản 1 / Article 101, clause 1"], dung: 0,
              dap: { vi: "Điều 8 khoản 1, mục d).", en: "Article 8, clause 1, point d)." } }
          ]
        } }
      ],
      giang: [
        ["Now it's time for the mystery boxes! Each team chooses a box.", "Bây giờ là trò hộp quà bí mật! Mỗi đội chọn một hộp."],
        ["Answer in English to get two points. Answer in Vietnamese to get one point.", "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."]
      ],
      hoiGV: [["Which box do you choose?", "Đội em chọn hộp số mấy?", ""]],
      lenh: [["You have ten seconds to discuss with your team.", "Các em có mười giây để bàn với đội."], ["Can you say it in English?", "Em nói bằng tiếng Anh được không?"]],
      tu: [["box", "/bɒks/", "hộp"], ["lucky", "/ˈlʌki/", "may mắn"], ["point", "/pɔɪnt/", "điểm"]],
      meo: "Câu trắc nghiệm: bấm phương án học sinh chọn. Câu tự luận: nghe học sinh trả lời rồi bấm “💡 Đáp án”. Hết giờ thì dừng, không cần mở hết."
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
            { vi: "Chỉ người viết tin giả mới vi phạm; người chia sẻ thì không.", en: "Only the person who writes fake news breaks the law; people who share it do not.", dung: false,
              giai: { vi: "Sai. Chia sẻ một tin vi phạm luật cũng là vi phạm luật.", en: "False. Sharing a law-breaking post is also breaking the law." } },
            { vi: "Mua quyền sử dụng phần mềm cho một máy rồi cài cho máy thứ hai là vi phạm bản quyền.", en: "Buying a licence for one computer and installing it on a second computer is copyright infringement.", dung: true,
              giai: { vi: "Đúng. Quyền sử dụng tính theo số máy được cài đặt.", en: "True. A licence is counted by the number of computers." } },
            { vi: "Phá khoá phần mềm chỉ để thử, không dùng, thì không vi phạm.", en: "Cracking software just to try, not to use it, is not a violation.", dung: false,
              giai: { vi: "Sai. Đó vẫn là cố ý vô hiệu hoá biện pháp kĩ thuật bảo vệ của chủ sở hữu.", en: "False. It still disables the owner's technical protection on purpose." } },
            { vi: "Văn bản pháp luật Việt Nam dùng thuật ngữ chính thức là “quyền tác giả”.", en: "Vietnamese law officially uses the term “quyền tác giả” (author's right).", dung: true,
              giai: { vi: "Đúng (SGK tr. 60).", en: "True (textbook p. 60)." } },
            { vi: "Tin nào là tin thật thì đều được đưa lên mạng xã hội.", en: "We may post any news on social networks as long as it is true.", dung: false,
              giai: { vi: "Sai. Tin thật vẫn có thể bị cấm: bí mật nhà nước, thông tin cá nhân của người khác…", en: "False. True news can still be forbidden: state secrets, other people's personal information…" } },
            { vi: "Không biết quy định thì dùng phần mềm lậu không có lỗi.", en: "If you don't know the rules, using pirated software is not wrong.", dung: false,
              giai: { vi: "Sai. Không biết luật không phải lí do để vi phạm (Vận dụng 2).", en: "False. Not knowing the law is not an excuse (Application 2)." } },
            { vi: "Dùng ảnh có giấy phép CC BY thì phải ghi tên tác giả.", en: "If you use a photo with a CC BY licence, you must give credit to the author.", dung: true,
              giai: { vi: "Đúng. BY = ghi công tác giả.", en: "True. BY = give credit to the author." } }
          ]
        } }
      ],
      giang: [["Listen to the statement. Is it true or false?", "Nghe câu phát biểu. Đúng hay sai?"]],
      hoiGV: [["Why is it false? Can you correct it?", "Vì sao sai? Em sửa lại cho đúng được không?", ""]],
      lenh: [["Thumbs up or thumbs down?", "Giơ ngón cái lên hay xuống?"], ["Ready? Show me!", "Sẵn sàng chưa? Giơ tay!"]],
      tu: [["true", "/truː/", "đúng"], ["false", "/fɔːls/", "sai"], ["statement", "/ˈsteɪtmənt/", "câu phát biểu"]],
      meo: "Tùy thời gian, thầy/cô chọn 1–2 trong 3 trò ôn tập."
    },

    /* ---- Thêm: tổng kết + phiếu ra về ---- */
    {
      them: true, phut: 3,
      tieu: { vi: "Tổng kết và phiếu ra về", en: "Summary and exit ticket" },
      khoi: [
        { ghiNho: [
          { vi: "Hành vi vi phạm khi dùng mạng: đưa tin không phù hợp, công bố thông tin cá nhân không được phép, phát tán thư rác, vi phạm bản quyền, bắt nạt, lừa đảo qua mạng, ứng xử thiếu văn hoá.", en: "Bad behaviour online: posting inappropriate information, publishing personal information without permission, spam, copyright infringement, cyberbullying, scams, rude behaviour." },
          { vi: "Khi đưa tin lên mạng, xem xét tin có vi phạm pháp luật không. Chia sẻ một tin vi phạm luật cũng là vi phạm luật. Tin không phạm luật vẫn phải tính đến chuẩn mực đạo đức.", en: "Before posting, check whether it breaks the law. Sharing a law-breaking post is also breaking the law. Even legal posts must respect ethical standards." },
          { vi: "Quyền tác giả gồm quyền nhân thân và quyền tài sản. Phần mềm, dữ liệu số dễ bị xâm phạm bản quyền do dễ sao chép, dễ phát tán. Hãy tôn trọng bản quyền.", en: "Author's rights include moral rights and economic rights. Software and digital data are easy to copy and spread, so they are easily pirated. Respect copyright." }
        ] },
        { hoi: {
          cau: { vi: "Phiếu ra về: Hành vi nào KHÔNG vi phạm bản quyền?", en: "Exit ticket: Which act does NOT infringe copyright?" },
          chon: [{ vi: "Sao chép đĩa cài đặt phần mềm", en: "Copying software installation discs" }, { vi: "Phá khoá phần mềm để thử", en: "Cracking software just to try" }, { vi: "Dùng nhờ phần mềm đã cài hợp lệ trên máy của bạn", en: "Using software legally installed on a friend's computer" }, { vi: "Reup video của người khác", en: "Re-uploading someone else's video" }],
          dung: 2,
          giai: { vi: "Phần mềm đã cài hợp lệ trên máy bạn, quyền sử dụng tính theo máy (SGK tr. 62, ý D).", en: "The software is legally installed on that computer; a licence is counted by computer (textbook p. 62, option D)." }
        } },
        { p: { vi: "Về nhà: hoàn thành Luyện tập, Vận dụng và đọc trước bài tiếp theo.", en: "Homework: finish the exercises and applications, and read the next lesson." } }
      ],
      giang: [
        ["Let's sum up what we have learned today.", "Chúng ta cùng tổng kết bài hôm nay."],
        ["Before you leave, answer the exit ticket question.", "Trước khi ra về, các em trả lời câu hỏi phiếu ra về."]
      ],
      hoiGV: [["What will you do differently online from today?", "Từ hôm nay em sẽ ứng xử trên mạng khác đi thế nào?", "Free answer: check before sharing, respect copyright… (tự do)."]],
      lenh: [["Write your answer on a piece of paper.", "Các em ghi đáp án ra giấy."], ["See you next time!", "Hẹn gặp lại các em!"]]
    },

    /* ===== 26. Cảm ơn ===== */
    {
      ppt: 26, tieu: { vi: "Cảm ơn", en: "Thank you" },
      giang: [["Thank you for your attention. Goodbye, class!", "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"]],
      lenh: [["Please tidy up your desks before you leave.", "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."]]
    }
  ]
};
/* Trên slide, mũi tên (phông Wingdings/Symbol) là kí tự U+F0E0 nằm giữa hai dấu cách: khóa viết "  " (hai dấu cách) được đổi thành "  ". */
(function (d) {
  Object.keys(d).forEach(function (k) { if (k.indexOf("  ") >= 0) d[k.replace(/  /g, "  ")] = d[k]; });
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
              "digital environment",
              "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/",
              "môi trường số"
            ],
            [
              "behaviour",
              "/bɪˈheɪvjə(r)/",
              "cách ứng xử"
            ],
            [
              "illegal",
              "/ɪˈliːɡl/",
              "vi phạm pháp luật"
            ],
            [
              "unethical",
              "/ʌnˈeθɪkl/",
              "trái đạo đức"
            ],
            [
              "fake news",
              "/feɪk njuːz/",
              "tin giả"
            ],
            [
              "netiquette",
              "/ˈnetɪket/",
              "phép lịch sự trên mạng"
            ],
            [
              "copyright",
              "/ˈkɒpiraɪt/",
              "quyền tác giả, bản quyền"
            ],
            [
              "infringement",
              "/ɪnˈfrɪndʒmənt/",
              "sự vi phạm"
            ],
            [
              "licence",
              "/ˈlaɪsns/",
              "giấy phép"
            ]
          ]
        }
      }
    ],
    "tu": [
      [
        "digital environment",
        "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/",
        "môi trường số"
      ],
      [
        "behaviour",
        "/bɪˈheɪvjə(r)/",
        "cách ứng xử"
      ],
      [
        "illegal",
        "/ɪˈliːɡl/",
        "vi phạm pháp luật"
      ]
    ],
    "giang": [
      [
        "These are the key words of today's lesson.",
        "Đây là các từ khoá của bài hôm nay."
      ],
      [
        "Listen and repeat after me: digital environment.",
        "Các em nghe và nhắc lại: digital environment."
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
          "vi": "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này.",
          "en": "A computer, TV (or projector); this bilingual slideshow."
        },
        {
          "vi": "Trích Luật Công nghệ thông tin, Luật An ninh mạng, Nghị định 15/2020, Bộ quy tắc ứng xử trên mạng xã hội.",
          "en": "Extracts from the IT Law, the Cybersecurity Law, Decree 15/2020 and the Code of Conduct on social networks."
        },
        {
          "vi": "Phiếu từ vựng và Worksheet 11 (Phụ lục 2, 3).",
          "en": "The vocabulary handout and Worksheet 11 (Appendices 2 and 3)."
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
        "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, thảo luận “legal or not?” bằng tiếng Anh và Worksheet 11. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “It is (not) allowed …”.",
        "en": "Level 2: the word list (slide 3), bilingual teacher talk, English “legal or not?” discussions and Worksheet 11. Beginner classes: Level 1 – only the word list and the frame “It is (not) allowed …”."
      },
      "nguonTu": "Từ vựng chọn theo SGK Tin học 10 Kết nối tri thức (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      "tuVung": [
        {
          "tu": "digital environment",
          "am": "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/",
          "nghia": "môi trường số",
          "cau": "We should behave politely in the digital environment."
        },
        {
          "tu": "behaviour",
          "am": "/bɪˈheɪvjə(r)/",
          "nghia": "cách ứng xử",
          "cau": "Bad behaviour online can hurt other people."
        },
        {
          "tu": "illegal",
          "am": "/ɪˈliːɡl/",
          "nghia": "vi phạm pháp luật",
          "cau": "Spreading false information is illegal."
        },
        {
          "tu": "unethical",
          "am": "/ʌnˈeθɪkl/",
          "nghia": "trái đạo đức",
          "cau": "Laughing at someone online is unethical."
        },
        {
          "tu": "fake news",
          "am": "/feɪk njuːz/",
          "nghia": "tin giả",
          "cau": "Check the source before you share – it may be fake news."
        },
        {
          "tu": "netiquette",
          "am": "/ˈnetɪket/",
          "nghia": "phép lịch sự trên mạng",
          "cau": "Good netiquette means being kind and polite online."
        },
        {
          "tu": "copyright",
          "am": "/ˈkɒpiraɪt/",
          "nghia": "quyền tác giả, bản quyền",
          "cau": "This song is protected by copyright."
        },
        {
          "tu": "infringement",
          "am": "/ɪnˈfrɪndʒmənt/",
          "nghia": "sự vi phạm",
          "cau": "Using cracked software is copyright infringement."
        },
        {
          "tu": "licence",
          "am": "/ˈlaɪsns/",
          "nghia": "giấy phép",
          "cau": "Read the licence before you use a picture."
        }
      ],
      "ngonNgu": {
        "for": [
          {
            "chucNang": {
              "vi": "Nêu điều được/không được làm",
              "en": "Saying what is allowed"
            },
            "mau": [
              "It is illegal to post false information.",
              "You are not allowed to share other people's secrets."
            ]
          },
          {
            "chucNang": {
              "vi": "Bày tỏ ý kiến",
              "en": "Giving opinions"
            },
            "mau": [
              "I agree / disagree because …",
              "In my opinion, this is unethical."
            ]
          },
          {
            "chucNang": {
              "vi": "Khuyên bảo",
              "en": "Giving advice"
            },
            "mau": [
              "You should check the source before sharing.",
              "You should give credit to the author."
            ]
          },
          {
            "chucNang": {
              "vi": "Trích dẫn luật",
              "en": "Quoting a law"
            },
            "mau": [
              "According to Article 8 of the Cybersecurity Law, …",
              "Decree 15 says the fine is …"
            ]
          }
        ],
        "through": {
          "vi": "Học sinh dùng tiếng Anh khi xếp hành vi vào nhóm “illegal / unethical”, khi tranh luận ba ý kiến về đăng bài và khi luyện nói về phép lịch sự trên mạng.",
          "en": "Students use English when they sort behaviours into “illegal / unethical”, debate three opinions about posting and practise talking about netiquette."
        }
      },
      "c4": {
        "content": {
          "vi": "Hành vi xấu trên mạng; văn bản pháp luật về môi trường số; chia sẻ thông tin an toàn; quyền tác giả, bản quyền và vi phạm bản quyền; AI và bản quyền.",
          "en": "Bad behaviour online; laws on the digital environment; sharing information safely; authors' rights, copyright and infringement; AI and copyright."
        },
        "communication": {
          "vi": "Nêu điều được/không được làm, bày tỏ ý kiến, khuyên bảo, trích dẫn luật.",
          "en": "Say what is allowed, give opinions, give advice, quote laws."
        },
        "cognition": {
          "vi": "Phân loại hành vi phạm luật/trái đạo đức; đánh giá hậu quả của chia sẻ thông tin.",
          "en": "Classify illegal and unethical acts; judge the consequences of sharing."
        },
        "culture": {
          "vi": "Ứng xử văn minh, tôn trọng bản quyền; ghi nguồn; dùng phần mềm có giấy phép hoặc mã nguồn mở.",
          "en": "Behave politely, respect copyright, cite sources, use licensed or open-source software."
        }
      },
      "phieu": {
        "tomTat": [
          "Bad behaviour online includes spam, cyberbullying, scams, insulting others and posting other people's information without permission. Some acts are illegal, others are unethical.",
          "Vietnam has laws for the digital environment: the IT Law, the Cybersecurity Law, Decree 15/2020/ND-CP (fines) and the Code of Conduct on social networks (2021).",
          "Before sharing: check the source, think about the consequences, do not spread fake news.",
          "Authors have moral rights and economic rights. Using cracked software or re-uploading others' work without permission is copyright infringement.",
          "Cite your sources, follow licences (e.g. Creative Commons) and use AI honestly and responsibly."
        ],
        "viDu": {
          "de": "A friend shares a shocking post: “A new disease is spreading in our town!” with no source. What should you do?",
          "buoc": [
            "Step 1 – Check: Who posted it? Is there an official source (Ministry of Health, government websites)?",
            "Step 2 – If there is no official source, do not share it – it may be fake news and sharing it can be illegal.",
            "Step 3 – Tell your friend politely: “Let's wait for official news before sharing.”"
          ]
        },
        "cau": [
          {
            "loai": "chon",
            "de": "Which act is copyright infringement?",
            "chon": [
              "Using open-source software",
              "Citing the author of a picture",
              "Selling copies of a pirated game",
              "Reading a free e-book"
            ],
            "dung": 2,
            "dap": "C. Selling copies of a pirated game."
          },
          {
            "loai": "ghep",
            "de": "Match each word with its meaning.",
            "cap": [
              [
                "illegal",
                "vi phạm pháp luật"
              ],
              [
                "unethical",
                "trái đạo đức"
              ],
              [
                "fake news",
                "tin giả"
              ],
              [
                "licence",
                "giấy phép"
              ]
            ],
            "dap": "1 – vi phạm pháp luật; 2 – trái đạo đức; 3 – tin giả; 4 – giấy phép."
          },
          {
            "loai": "dungSai",
            "de": "Decide whether each statement is true or false.",
            "y": [
              {
                "en": "Posting false information can be fined under Decree 15/2020.",
                "dung": true
              },
              {
                "en": "Sharing a post is never your fault – only the writer is responsible.",
                "dung": false
              },
              {
                "en": "Moral rights include the right to have your name on your work.",
                "dung": true
              },
              {
                "en": "Any picture on the Internet is free to use.",
                "dung": false
              }
            ],
            "dap": "T – F – T – F."
          },
          {
            "loai": "dien",
            "de": "Fill in the blanks: You should ______ the source before sharing, and give ______ to the author.",
            "dap": "check; credit."
          },
          {
            "loai": "giaiThich",
            "de": "Your classmate uses cracked Office software. What would you tell him or her? Write two English sentences.",
            "dap": "Example: Using cracked software is copyright infringement and it may contain malware. You should use licensed software or free open-source software like LibreOffice."
          }
        ],
        "nguon": "SGK Tin học 10, Kết nối tri thức với cuộc sống, Bài 11 (Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền)."
      },
      "danhGia": {
        "vatLi": [
          {
            "vi": "Nhận biết được hành vi vi phạm pháp luật, trái đạo đức trên mạng.",
            "en": "Recognises illegal and unethical behaviour online."
          },
          {
            "vi": "Nêu được một số quy định pháp luật về môi trường số và chia sẻ thông tin.",
            "en": "Names some legal rules about the digital environment and sharing information."
          },
          {
            "vi": "Phân biệt quyền nhân thân, quyền tài sản; nhận biết vi phạm bản quyền.",
            "en": "Tells moral and economic rights apart; recognises copyright infringement."
          }
        ],
        "ngonNgu": [
          {
            "vi": "Dùng đúng từ khoá: illegal, unethical, fake news, copyright, infringement.",
            "en": "Uses the key words correctly: illegal, unethical, fake news, copyright, infringement."
          },
          {
            "vi": "Nói được ý kiến với “I agree / disagree because …” và lời khuyên với should.",
            "en": "Gives opinions with “I agree / disagree because …” and advice with should."
          }
        ],
        "exit": [
          {
            "vi": "Viết một quy tắc ứng xử trên mạng bằng tiếng Anh.",
            "en": "Write one rule for online behaviour in English."
          },
          {
            "vi": "Nêu một ví dụ vi phạm bản quyền.",
            "en": "Give one example of copyright infringement."
          }
        ]
      }
    },
    "hoatDong": [
      {
        "ten": {
          "vi": "Mở đầu: mục tiêu, từ vựng, ô chữ bí mật",
          "en": "Warm-up: objectives, key words, secret crossword"
        },
        "slide": [
          1,
          5
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nắm mục tiêu; làm quen từ vựng.",
          "en": "Know the objectives; meet the key words."
        },
        "noiDung": {
          "vi": "Mục tiêu; bảng 9 từ; ô chữ; nội dung bài.",
          "en": "Objectives; the 9-word list; the crossword; the outline."
        },
        "sanPham": {
          "vi": "HS đọc đúng từ; giải được từ khoá.",
          "en": "Ss read the words and find the keyword."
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
            "vi": "HS nhắc lại từ; các đội giải ô chữ.",
            "en": "Ss repeat the words; teams solve the crossword.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Đội đoán từ khoá báo đáp án.",
            "en": "The team that guesses the keyword answers.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt, giới thiệu nội dung (slide 5).",
            "en": "T sums up and shows the outline (slide 5).",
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
          "vi": "Hình thành kiến thức 1: hành vi xấu trên mạng",
          "en": "New knowledge 1: bad behaviour online"
        },
        "slide": [
          6,
          9
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nhận biết và phân loại hành vi xấu trên mạng.",
          "en": "Recognise and classify bad behaviour online."
        },
        "noiDung": {
          "vi": "Các hành vi xấu; Hoạt động 1: phạm luật hay trái đạo đức; câu hỏi tranh cãi trên Facebook, gửi email; câu hỏi nhanh 1.",
          "en": "Bad behaviours; Activity 1: illegal or unethical; questions on arguing on Facebook and sending emails; Quick check 1."
        },
        "sanPham": {
          "vi": "Bảng phân loại hành vi.",
          "en": "A table classifying behaviours."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 6, giao Hoạt động 1 (slide 7).",
            "en": "T presents slide 6 and sets Activity 1 (slide 7).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "Nhóm phân loại; trả lời câu hỏi (slide 8).",
            "en": "Groups classify and answer the questions (slide 8).",
            "noi": [
              [
                "Is it illegal or unethical?",
                "Hành vi này phạm luật hay trái đạo đức?"
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày; làm câu hỏi nhanh 1 (slide 9).",
            "en": "Groups present; the class does Quick check 1 (slide 9).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: ứng xử lịch sự, không xúc phạm người khác.",
            "en": "T concludes: be polite and never insult others.",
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
          "vi": "Hình thành kiến thức 2: pháp luật và chia sẻ thông tin",
          "en": "New knowledge 2: laws and sharing information"
        },
        "slide": [
          10,
          20
        ],
        "tiet": 1,
        "mucTieu": {
          "vi": "Nêu quy định pháp luật; biết quy tắc chia sẻ thông tin an toàn.",
          "en": "Name legal rules; know the rules for sharing information safely."
        },
        "noiDung": {
          "vi": "Văn bản pháp luật; Luật CNTT Điều 12; Luật An ninh mạng Điều 8; Nghị định 15 Điều 101; Bộ quy tắc ứng xử; quy tắc chia sẻ; luyện nói netiquette; Hoạt động 2; câu hỏi tin giả Covid-19, quảng cáo thuốc; câu hỏi nhanh 2.",
          "en": "Legal documents; IT Law Article 12; Cybersecurity Law Article 8; Decree 15 Article 101; the Code of Conduct; sharing rules; netiquette speaking practice; Activity 2; questions on false Covid-19 news and medicine ads; Quick check 2."
        },
        "sanPham": {
          "vi": "Câu trả lời cho tình huống chia sẻ thông tin.",
          "en": "Answers to the sharing situations."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 11–16, tổ chức luyện nói (slide 17).",
            "en": "T presents slides 11–16 and runs the speaking practice (slide 17).",
            "noi": [
              [
                "According to the law, it is illegal to …",
                "Theo luật, … là vi phạm pháp luật."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS làm Hoạt động 2 và câu hỏi (slide 18–19) theo nhóm.",
            "en": "Ss do Activity 2 and the questions (slides 18–19) in groups.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Nhóm trình bày; làm câu hỏi nhanh 2 (slide 20).",
            "en": "Groups present; the class does Quick check 2 (slide 20).",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: kiểm tra nguồn trước khi chia sẻ.",
            "en": "T concludes: check the source before sharing.",
            "noi": [
              [
                "Check before you share.",
                "Kiểm tra trước khi chia sẻ."
              ]
            ]
          }
        }
      },
      {
        "ten": {
          "vi": "Hình thành kiến thức 3: quyền tác giả và bản quyền",
          "en": "New knowledge 3: authors' rights and copyright"
        },
        "slide": [
          21,
          28
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Phân biệt quyền nhân thân, quyền tài sản; nhận biết vi phạm bản quyền; biết ghi nguồn.",
          "en": "Tell moral and economic rights apart; recognise infringement; cite sources."
        },
        "noiDung": {
          "vi": "Quyền tác giả; quyền tác giả và quyền sở hữu; vi phạm bản quyền sản phẩm số; tôn trọng bản quyền; Hoạt động 4; câu hỏi; ghi nguồn và Creative Commons.",
          "en": "Authors' rights; author's right vs. copyright; infringement of digital products; respecting copyright; Activity 4; questions; citing sources and Creative Commons."
        },
        "sanPham": {
          "vi": "Danh sách hành vi vi phạm bản quyền.",
          "en": "A list of infringing acts."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giảng slide 22–25, giao Hoạt động 4 (slide 26).",
            "en": "T presents slides 22–25 and sets Activity 4 (slide 26).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS trả lời câu hỏi (slide 27); đọc phần ghi nguồn (slide 28).",
            "en": "Ss answer the questions (slide 27) and read about citing sources (slide 28).",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "HS nêu ai vi phạm và vì sao.",
            "en": "Ss say who infringes copyright and why.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: ghi nguồn, dùng phần mềm có giấy phép.",
            "en": "T concludes: cite sources and use licensed software.",
            "noi": [
              [
                "Give credit to the author.",
                "Ghi tên tác giả."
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
          29,
          32
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Bày tỏ ý kiến; vận dụng vào tình huống; dùng AI có trách nhiệm.",
          "en": "Give opinions; apply to situations; use AI responsibly."
        },
        "noiDung": {
          "vi": "Bài tập 1: ba ý kiến về đăng bài; bài tập 2: “tôi chỉ chia sẻ”; vận dụng; AI và bản quyền.",
          "en": "Exercise 1: three opinions about posting; Exercise 2: “I only shared it”; application; AI and copyright."
        },
        "sanPham": {
          "vi": "Ý kiến của HS; lời giải vận dụng.",
          "en": "Ss' opinions; application answers."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV giao bài tập (slide 29–31), giới thiệu AI và bản quyền (slide 32).",
            "en": "T sets the exercises (slides 29–31) and presents AI and copyright (slide 32).",
            "noi": [
              [
                "Look at the slide and listen carefully.",
                "Các em nhìn slide và nghe kĩ."
              ]
            ]
          },
          "thucHien": {
            "vi": "HS thảo luận cặp, dùng “I agree / disagree because …”.",
            "en": "Ss discuss in pairs using “I agree / disagree because …”.",
            "noi": [
              [
                "Work in pairs. You have three minutes.",
                "Làm theo cặp. Các em có ba phút."
              ]
            ]
          },
          "baoCao": {
            "vi": "Một số cặp trình bày.",
            "en": "Some pairs present.",
            "noi": [
              [
                "Who can tell us the answer?",
                "Ai có thể cho cả lớp biết đáp án?"
              ]
            ]
          },
          "ketLuan": {
            "vi": "GV chốt: “chỉ chia sẻ” vẫn có trách nhiệm.",
            "en": "T concludes: “only sharing” still makes you responsible.",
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
          33,
          37
        ],
        "tiet": 2,
        "mucTieu": {
          "vi": "Củng cố bằng trò chơi; phiếu ra lớp.",
          "en": "Consolidate with games; exit ticket."
        },
        "noiDung": {
          "vi": "Ghép thẻ, Hộp quà, Đúng/Sai; tổng kết; Worksheet 11; chuẩn bị Bài 12.",
          "en": "Matching, mystery boxes, true/false; summary; Worksheet 11; preparing Lesson 12."
        },
        "sanPham": {
          "vi": "Kết quả trò chơi; phiếu ra lớp.",
          "en": "Game results; exit tickets."
        },
        "toChuc": {
          "chuyenGiao": {
            "vi": "GV tổ chức trò chơi (slide 33–35), chiếu tổng kết (slide 36).",
            "en": "T runs the games (slides 33–35) and shows the summary (slide 36).",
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
            "vi": "GV nhận xét, giao Worksheet 11, dặn chuẩn bị Bài 12 (slide 37).",
            "en": "T comments, sets Worksheet 11 and asks Ss to prepare Lesson 12 (slide 37).",
            "noi": [
              [
                "See you next lesson.",
                "Hẹn gặp lại bài sau."
              ]
            ]
          }
        }
      }
    ]
  };
})(window.BAI_GIANG);
