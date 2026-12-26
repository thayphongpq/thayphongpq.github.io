/* Bài giảng song ngữ – Vật lí 12 – Chương I. Vật lí nhiệt – Bài 1. Cấu trúc của chất. Sự chuyển thể
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 1; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 3.1.NC1b, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "kenhgiaovien_b1_cau_truc_cua_chat_su_chuyen_the.pptx" (khởi động 3 thể của nước, các hoạt động SGK
     tr.6–9, trò chơi Domino, trò chơi "Về đích", trắc nghiệm đúng/sai, "Em có thể").
   - PowerPoint bộ PPTVL 12 (thư mục "PPTVL 12"): bài này được tách thành HAI tệp – "Bài 1 CẤU TRÚC CỦA CHẤT.pptx"
     (lực tương tác phân tử, bảng so sánh ba thể, phần mở rộng mol – số Avogadro, câu hỏi trắc nghiệm) và
     "BÀI 2 SỰ CHUYỂN THỂ.pptx" (chất rắn kết tinh – vô định hình, bay hơi – sôi và các yếu tố ảnh hưởng, ứng dụng, 10 câu trắc nghiệm).
   - Trang bài học bai/vl12-b01-cau-truc-chat.json (tên tiếng Anh, thuật ngữ); sơ đồ chuyển thể vẽ lại thành vl12-bai01/chuyen-the.svg (bản cũ ../bai/hinh/vl12-b01-chuyen-the.svg bị chồng chữ).
   Công cụ đọc PowerPoint chỉ trả chữ: hình SGK (1.1–1.7) được vẽ lại thành sơ đồ SVG trong thư mục vl12-bai01/.
   ĐÃ BỎ / ĐÃ SỬA so với PowerPoint (thầy xem lại):
   - Bộ PPTVL 12 có công thức Q = λm, Q = Lm: thuộc Bài 5, Bài 6 → không đưa vào bài này.
   - Phần "Lượng chất, mol" (PPTVL 12, ghi "mở rộng") → để thành slide phần thêm (them: true); không thuộc yêu cầu cần đạt Bài 1.
   - KGV, câu đúng/sai về bình oxygen ghi "nhiệt độ sôi của oxygen khoảng 183 °C" → đúng là khoảng −183 °C (phát biểu SAI).
   - KGV, Hoạt động 2 tr.8 trả lời "CÓ" (năng lượng chuyển thành động năng phân tử khi đang sôi) → bài giảng trả lời theo đúng
     bản chất: nhiệt độ không đổi nên động năng trung bình của phân tử không tăng; năng lượng dùng để thắng lực liên kết
     (tăng thế năng tương tác) – khớp với thẻ Domino (10) của chính bộ KGV. Thầy kiểm tra lại với SGV.
   - PPTVL 12: bảng chuyển thể ghi "Hoá hơi: nhiệt độ thấp hơn nhiệt độ sôi" (đúng ra là sự bay hơi); "Ví dụ về chất rắn kết tinh:
     thuỷ tinh, nhựa đường…" (đúng ra là chất rắn vô định hình); số Avogadro bị lỗi chữ → dùng 6,02·10²³ mol⁻¹. Các nhãn lạc
     ("SỰ RƠI TỰ DO", "ĐIỆN TỪ TRƯỜNG") là lỗi bố cục trong tệp gốc, đã bỏ.
   - Trò chơi Domino của KGV được chuyển thành các câu đúng/sai và ghi nhớ (không có khung trò chơi Domino trong bộ dựng slide).
   QUY ƯỚC DỮ LIỆU (như mẫu tin10-bai12.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (6,02), tiếng Anh dùng dấu chấm (6.02).
   Rà soát 13/12/2026: đã tính lại mọi phép tính (150 lần; 6,69·10²²; 6,69·10²⁴; 3,32·10⁻²⁴ g; 1,20·10²⁴; 2,09·10²⁵) – đúng;
   vẽ lại sơ đồ chuyển thể (Hình 1.4) vì bản dùng chung bị chồng nhãn “Ngưng tụ”, “Thăng hoa” lên mũi tên Đông đặc;
   bỏ ví dụ sô-cô-la ở bảng chất rắn vô định hình (không chính xác), đổi câu hỏi GV sang thuỷ tinh, nhựa đường;
   thêm slide 12 thí nghiệm (PhET “States of Matter: Basics” + video YouTube 2Lthk5K3z7A “Observing Brownian Motion with a Smoke Cell”);
   đánh số lại slide 13–30 và các chỗ nhắc “slide N”; bổ sung đáp án mẫu câu hỏi GV ở trò chơi; thêm khbd (kế hoạch bài dạy).
   Thầy xem lại: video buồng khói là chuyển động Brown trong chất khí (SGK dùng hạt phấn hoa trong nước).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Thời lượng: tiết 1 39 → 43 phút; tiết 2 50 → 45 phút (hộp quà thành phần thêm, ghép thẻ vào đường chính – xem meo slide 5). */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (5'), HĐ2.1. (7'), HĐ2.2. (9'), HĐ2.3. (12'), HĐ3. (8'), HĐ4. (4'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai01",
 "tomTat": "../#/bai/bai-1-cau-truc-cua-chat-su-chuyen-the",
 "tieuDe": {
  "vi": "Bài 1. Cấu trúc của chất. Sự chuyển thể",
  "en": "Lesson 1. The structure of matter. Changes of state"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 1 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Phiếu học tập: bảng 5 cột so sánh cấu trúc chất rắn, lỏng, khí (slide 10) để trống cho các nhóm điền.",
     "en": "Worksheet: a blank 5-column table comparing solids, liquids and gases (slide 10) for the groups."
    },
    {
     "vi": "Cốc nước đá; bơm tiêm nhựa không kim (bịt đầu để nén khí); lọ nhỏ nước hoặc cồn để nhỏ lên mu bàn tay.",
     "en": "A glass of ice; a plastic syringe without a needle (block the end to compress air); a dropper with water or alcohol."
    },
    {
     "vi": "Thẻ ✔ Đúng / ✘ Sai cho mỗi học sinh (slide 24); bảng điểm 4 đội cho trò chơi.",
     "en": "TRUE / FALSE cards for every student (slide 24); a score board for 4 teams."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay.",
     "en": "Physics 12 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn kiến thức KHTN về nguyên tử, phân tử và áp suất (Vật lí 10); mỗi nhóm một điện thoại hoặc máy tính có mạng (nếu có) để tìm và dùng mô phỏng.",
     "en": "Review atoms, molecules and pressure; one phone or computer with Internet per group (if possible) to find and use a simulation."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit” của tài liệu, ôn chương Vật lí nhiệt; báo cáo bằng tiếng Anh). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit”, reviewing the thermal physics chapter, presented in English). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.1, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "kinetic molecular model",
     "am": "/kɪˈnetɪk məˈlekjələ ˈmɒdl/",
     "nghia": "mô hình động học phân tử",
     "cau": "The kinetic molecular model explains the macroscopic properties of matter based on the motion of its particles."
    },
    {
     "tu": "intermolecular force",
     "am": "/ˌɪntəməˈlekjələ fɔːs/",
     "nghia": "lực liên kết phân tử",
     "cau": "Intermolecular forces are strongest in solids, keeping the particles closely packed."
    },
    {
     "tu": "Brownian motion",
     "am": "/ˈbraʊniən ˈməʊʃn/",
     "nghia": "chuyển động Brown",
     "cau": "The continuous, random motion of pollen grains in water is an example of Brownian motion."
    },
    {
     "tu": "melting",
     "am": "/ˈmeltɪŋ/",
     "nghia": "sự nóng chảy",
     "cau": "The transition from a solid to a liquid is called melting."
    },
    {
     "tu": "freezing",
     "am": "/ˈfriːzɪŋ/",
     "nghia": "sự đông đặc",
     "cau": "Freezing is the reverse process of melting, where a liquid turns into a solid."
    },
    {
     "tu": "boiling",
     "am": "/ˈbɔɪlɪŋ/",
     "nghia": "sự sôi",
     "cau": "Boiling is a type of vaporization that occurs simultaneously inside and on the surface of a liquid."
    },
    {
     "tu": "evaporation",
     "am": "/ɪˌvæpəˈreɪʃn/",
     "nghia": "sự bay hơi",
     "cau": "Evaporation is a type of vaporization that occurs only at the surface of a liquid."
    },
    {
     "tu": "sublimation",
     "am": "/ˌsʌblɪˈmeɪʃn/",
     "nghia": "sự thăng hoa",
     "cau": "Sublimation is the direct change of state from a solid to a gas."
    },
    {
     "tu": "crystalline solid",
     "am": "/ˈkrɪstəlaɪn ˈsɒlɪd/",
     "nghia": "chất rắn kết tinh",
     "cau": "Salt and metals are examples of crystalline solids with a highly ordered atomic structure."
    },
    {
     "tu": "amorphous solid",
     "am": "/əˈmɔːfəs ˈsɒlɪd/",
     "nghia": "chất rắn vô định hình",
     "cau": "Glass is an amorphous solid because its particles are not arranged in a regular, repeating pattern."
    },
    {
     "tu": "internal energy",
     "am": "/ɪnˈtɜːnl ˈenədʒi/",
     "nghia": "nội năng",
     "cau": "An object's internal energy increases when it is heated."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả sự sắp xếp và chuyển động của phân tử",
       "en": "Describing the arrangement and motion of particles"
      },
      "mau": [
       "In a solid, the particles are closely packed and vibrate about fixed positions.",
       "In a gas, the particles are far apart and move randomly in all directions."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng mô hình động học phân tử",
       "en": "Explaining with the kinetic molecular model"
      },
      "mau": [
       "Gases are easy to compress because the spaces between the particles are large.",
       "The temperature stays constant during melting because the energy is used to overcome the intermolecular forces."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh hai quá trình",
       "en": "Comparing two processes"
      },
      "mau": [
       "Evaporation occurs only at the surface, whereas boiling occurs both inside and on the surface of the liquid.",
       "Evaporation happens at any temperature, but boiling happens only at the boiling point."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại",
       "en": "Classifying"
      },
      "mau": [
       "Salt is a crystalline solid because it has a definite melting point.",
       "Glass is an amorphous solid because it softens gradually when it is heated."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi điền bảng so sánh ba thể, mô tả đồ thị đun sôi và nóng chảy (“Describe the graph in two sentences.”), so sánh bay hơi – sôi, trình bày ví dụ vận dụng, đọc to từ khi ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they complete the table comparing the three states, describe the boiling and melting graphs (“Describe the graph in two sentences.”), compare evaporation and boiling, present an application, read the words aloud in the card-matching game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Mô hình động học phân tử (phân tử, chuyển động hỗn loạn không ngừng, lực hút – đẩy); chuyển động Brown; cấu trúc chất rắn, lỏng, khí; sáu hình thức chuyển thể; bay hơi – sôi; nhiệt độ không đổi khi sôi và khi chất rắn kết tinh nóng chảy; chất rắn kết tinh – vô định hình.",
     "en": "The kinetic molecular model (particles, continuous random motion, attraction and repulsion); Brownian motion; the structure of solids, liquids and gases; the six changes of state; evaporation and boiling; constant temperature during boiling and during the melting of a crystalline solid; crystalline and amorphous solids."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, giải thích bằng mô hình phân tử, so sánh bay hơi – sôi và phân loại chất rắn.",
     "en": "Use the key words and the sentence frames in b) to describe, explain with the molecular model, compare evaporation and boiling and classify solids."
    },
    "cognition": {
     "vi": "Dự đoán rồi kiểm chứng bằng mô phỏng; đọc đồ thị nhiệt độ – thời gian; lập luận từ khoảng cách và lực liên kết để giải thích hình dạng, thể tích, tính nén được; đánh giá độ tin cậy của mô phỏng và câu trả lời của AI.",
     "en": "Predict, then check with a simulation; read temperature–time graphs; reason from particle spacing and intermolecular forces to explain shape, volume and compressibility; judge how reliable a simulation and an AI answer are."
    },
    "culture": {
     "vi": "Vòng tuần hoàn của nước và khí hậu Việt Nam; làm muối từ nước biển; chum vại giữ nước mát; đúc kim loại, ép nhựa; bình oxygen y tế.",
     "en": "The water cycle and Viet Nam's climate; making salt from sea water; clay jars that keep water cool; metal casting and plastic moulding; medical oxygen cylinders."
    }
   },
   "phieu": {
    "tomTat": [
     "The kinetic molecular model states that all substances are made of particles (molecules, atoms or ions) that are in continuous, random motion. The higher the temperature, the greater the average speed of the particles.",
     "The state of a substance (solid, liquid or gas) depends on the spacing between its particles and the strength of the intermolecular forces between them.",
     "A change of state involves a change in the internal energy of the substance. While a pure substance melts or boils, its temperature stays constant because the energy supplied is used to overcome the intermolecular forces, not to increase the kinetic energy of the particles."
    ],
    "viDu": {
     "de": "A block of a crystalline solid is heated at a constant rate until it has completely melted. Its temperature rises at first, but stays constant while it is melting. Use the kinetic molecular model to explain why the temperature does not rise during melting.",
     "buoc": [
      "Step 1 – Relate temperature to the model: temperature is a measure of the average kinetic energy of the particles of the substance.",
      "Step 2 – Say where the energy goes: at the melting point, the energy absorbed is used to do work against the strong intermolecular forces that hold the particles in their ordered crystal lattice.",
      "Step 3 – Conclude: this energy increases the potential energy of the particles (the internal energy increases), so they can leave their fixed positions. The average kinetic energy does not increase, so the temperature stays constant until all the solid has melted."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which statement describes the particles of a gas?",
      "chon": [
       "They vibrate about fixed positions.",
       "They are far apart and move randomly in all directions.",
       "They are closely packed and do not move.",
       "They attract each other strongly, so a gas has a fixed shape."
      ],
      "dung": 1,
      "dap": "B. In a gas, the particles are far apart, the intermolecular forces are very weak and the particles move randomly in all directions."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "crystalline solid",
        "chất rắn kết tinh"
       ],
       [
        "amorphous solid",
        "chất rắn vô định hình"
       ],
       [
        "sublimation",
        "sự thăng hoa"
       ],
       [
        "intermolecular force",
        "lực liên kết phân tử"
       ]
      ],
      "dap": "1 – chất rắn kết tinh; 2 – chất rắn vô định hình; 3 – sự thăng hoa; 4 – lực liên kết phân tử."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The direct change of state from a solid to a gas is called ______. Freezing is the reverse process of ______, where a liquid turns into a solid.",
      "dap": "sublimation; melting."
     },
     {
      "loai": "dungSai",
      "de": "A block of ice at −10 °C is heated at a constant rate until it has completely melted.",
      "y": [
       {
        "en": "The temperature of the ice stays at 0 °C while it is melting.",
        "dung": true
       },
       {
        "en": "During melting, the average kinetic energy of the water molecules increases.",
        "dung": false
       },
       {
        "en": "During melting, the internal energy of the ice–water mixture increases.",
        "dung": true
       },
       {
        "en": "Glass also melts at one definite temperature, like ice.",
        "dung": false
       }
      ],
      "dap": "a True: ice is a crystalline solid with a definite melting point (0 °C at normal pressure). b False: the temperature is constant, so the average kinetic energy does not change. c True: the energy supplied increases the potential energy of the molecules, so the internal energy increases. d False: glass is an amorphous solid; it softens gradually and has no definite melting point."
     },
     {
      "loai": "tinh",
      "de": "A steel cylinder with a volume of 40 litres holds an amount of oxygen that would occupy 6 m³ at normal conditions. By what factor has the volume of the oxygen been reduced? Use the kinetic molecular model to explain why this is possible for a gas but not for a liquid.",
      "dap": "6 m³ = 6000 L; 6000/40 = 150, so the volume is reduced 150 times. In a gas the particles are very far apart compared with their size, so they can be pushed much closer together; in a liquid the particles are already close together and strong repulsive forces act when we try to push them closer."
     },
     {
      "loai": "giaiThich",
      "de": "In 1827, Robert Brown observed the random motion of tiny particles released from pollen grains suspended in water. Explain how the kinetic molecular model accounts for this Brownian motion.",
      "dap": "Water molecules move randomly and continuously and hit the tiny particle from all sides. At each instant the collisions on different sides do not balance, so the particle is pushed in a changing direction and moves randomly. Brownian motion is indirect evidence that molecules are in continuous, random motion."
     },
     {
      "loai": "giaiThich",
      "de": "Both evaporation and boiling involve a liquid changing into a gas. State two differences between evaporation and boiling.",
      "dap": "(1) Evaporation occurs only at the surface of the liquid; boiling occurs both inside and on the surface (bubbles form inside the liquid). (2) Evaporation happens at any temperature; boiling happens only at the boiling point, and the temperature stays constant while the liquid boils."
     },
     {
      "loai": "giaiThich",
      "de": "When a gas in a closed container is compressed, its volume decreases a lot, but a liquid in the same container is nearly incompressible. Use the kinetic molecular model to explain this.",
      "dap": "In a gas, the spaces between the particles are much larger than the particles and the intermolecular forces are very weak, so the particles can easily be pushed closer together. In a liquid, the particles are already very close together; pushing them closer produces strong repulsive forces, so the volume hardly changes."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 1, Lesson 12.1, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ phần tóm tắt, ví dụ mẫu và 3 câu hỏi giải thích; thêm câu trắc nghiệm, nối cột, điền khuyết, đúng/sai và câu tính bình oxygen (số liệu của bài giảng, slide 13). Tóm tắt nói rõ nhiệt độ không đổi khi chất tinh khiết nóng chảy hoặc sôi (chất rắn vô định hình không có nhiệt độ nóng chảy xác định)."
   },
   "docCongThuc": [
    [
     "0 °C, 100 °C",
     "zero degrees Celsius, one hundred degrees Celsius",
     "The melting point of ice and the boiling point of water at standard pressure."
    ],
    [
     "−183 °C",
     "minus one hundred and eighty-three degrees Celsius",
     "The boiling point of oxygen at normal pressure (very cold)."
    ],
    [
     "6 m³ → 40 L",
     "six cubic metres to forty litres",
     "The oxygen is compressed to a volume 150 times smaller."
    ],
    [
     "solid → liquid → gas",
     "solid to liquid to gas",
     "Melting, then vaporization (evaporation or boiling); the reverse changes are condensation and freezing."
    ],
    [
     "solid → gas",
     "solid to gas",
     "Sublimation: the direct change from a solid to a gas (the reverse is deposition)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng ba nội dung của mô hình động học phân tử và giải thích được chuyển động Brown.",
      "en": "States the three ideas of the kinetic molecular model correctly and explains Brownian motion."
     },
     {
      "vi": "Dùng khoảng cách và lực liên kết phân tử giải thích hình dạng, thể tích, tính nén được của chất rắn, lỏng, khí.",
      "en": "Uses particle spacing and intermolecular forces to explain the shape, volume and compressibility of solids, liquids and gases."
     },
     {
      "vi": "Phân biệt bay hơi – sôi; giải thích vì sao nhiệt độ không đổi khi sôi và khi chất rắn kết tinh nóng chảy.",
      "en": "Tells evaporation from boiling; explains why the temperature stays constant during boiling and while a crystalline solid melts."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: intermolecular force, evaporation, boiling, crystalline solid, amorphous solid.",
      "en": "Uses the key words correctly: intermolecular force, evaporation, boiling, crystalline solid, amorphous solid."
     },
     {
      "vi": "Đọc đúng nhiệt độ (“one hundred degrees Celsius”), nói được câu so sánh theo mẫu “…, whereas …”.",
      "en": "Reads temperatures correctly (“one hundred degrees Celsius”) and makes a comparison with the frame “…, whereas …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai điểm khác nhau giữa sự bay hơi và sự sôi.",
      "en": "State two differences between evaporation and boiling."
     },
     {
      "vi": "Vì sao khí dễ nén còn chất lỏng thì gần như không nén được?",
      "en": "Why are gases easy to compress, while liquids are nearly incompressible?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: sublimation, amorphous solid, intermolecular force; đặt một câu tiếng Anh với một từ.",
      "en": "Write the Vietnamese meaning of 3 words: sublimation, amorphous solid, intermolecular force; write one English sentence with one of them."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Nén nước và nén không khí (5 phút)",
     "en": "Activity 1. Warm-up: compressing water and compressing air (5 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Tạo hứng thú; nêu vấn đề “vì sao cùng một chất (nước) có thể ở các thể khác nhau”; làm quen từ matter, molecule, state.",
     "en": "Get interested; raise the question of why one substance (water) can exist in different states; meet the words matter, molecule, state."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; quan sát ba thể của nước; trò chơi ô chữ 6 hàng, từ khoá MATTER.",
     "en": "Objectives, digital skills and AI; the three states of water; a 6-row crossword with the keyword MATTER."
    },
    "sanPham": {
     "vi": "Dự đoán của các nhóm (ghi lên bảng); từ khoá MATTER; học sinh biết “khói” trắng trên nồi nước sôi là các giọt nước nhỏ.",
     "en": "Each group's guess on the board; the keyword MATTER; students know the white cloud above boiling water is tiny drops."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu chương I và mục tiêu bài (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4, 4 phút). Chiếu slide 5, hỏi: “Why can the same substance (water) exist in different states?” – giao nhóm 4–5 bạn thảo luận 1 phút. Slide 6 (phần thêm, nếu còn giờ): chia 4 đội chơi ô chữ (tiếng Anh 2 điểm, tiếng Việt 1 điểm).",
      "en": "T greets the class and introduces Chapter I and the lesson objectives (slides 1–3, 4 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). T shows slide 5 and asks: “Why can the same substance (water) exist in different states?” – Ss discuss in groups of 4–5 for 1 minute. Slide 6 (optional, if there is time): T divides the class into 4 teams for the crossword (an answer in English scores 2 points, in Vietnamese 1 point).",
      "noi": [
       [
        "Good morning, class. Today we start Chapter I, thermal physics, with Lesson 1.",
        "Chào cả lớp. Hôm nay chúng ta bắt đầu Chương I, Vật lí nhiệt, với Bài 1."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Why can water be ice, liquid water and vapour? Discuss in your group for one minute.",
        "Vì sao nước có thể là nước đá, nước lỏng và hơi nước? Thảo luận nhóm một phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; nhóm thảo luận, ghi dự đoán; (nếu chơi ô chữ) các đội chọn hàng, nghe gợi ý tiếng Anh, trả lời và đánh vần từ trong 15 giây.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; the groups discuss and write down their guesses; (if the crossword is played) the teams choose a row, listen to the English clue, answer and spell the word within 15 seconds.",
      "noi": [
       [
        "Listen and repeat: intermolecular force, sublimation, amorphous solid.",
        "Nghe và nhắc lại: intermolecular force, sublimation, amorphous solid."
       ],
       [
        "Write your group's guess on a piece of paper.",
        "Ghi dự đoán của nhóm vào giấy."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm ghi dự đoán lên góc bảng; đội trả lời đúng đánh vần từ; đội đoán được từ khoá MATTER được thưởng điểm.",
      "en": "A representative of each group writes the group's guess in a corner of the board; a team with a correct answer spells the word; the team that guesses the keyword MATTER gets bonus points.",
      "noi": [
       [
        "Please write your guess in the corner of the board.",
        "Em ghi dự đoán lên góc bảng nhé."
       ],
       [
        "Can you spell the word?",
        "Em đánh vần từ đó được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV giữ lại các dự đoán trên bảng để đối chiếu cuối bài (nếu chơi ô chữ thì chốt từ khoá MATTER – chất); dẫn vào mục I: “Chất được cấu tạo thế nào?”.",
      "en": "T keeps the guesses on the board to compare at the end of the lesson (if the crossword is played, T confirms the keyword MATTER); T leads into Part I: “What is matter made of?”.",
      "noi": [
       [
        "We will come back to your guesses at the end of the lesson.",
        "Cuối bài chúng ta sẽ quay lại các dự đoán này."
       ],
       [
        "So what is matter made of? Let's find out.",
        "Vậy chất được cấu tạo từ gì? Cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tìm hiểu mô hình động học phân tử (7 phút)",
     "en": "Activity 2.1. The kinetic molecular model (7 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Nêu được ba nội dung của mô hình động học phân tử; giải thích thí nghiệm Brown; nêu được đặc điểm lực hút, lực đẩy giữa các phân tử.",
     "en": "State the three ideas of the kinetic molecular model; explain Brown's experiment; describe attraction and repulsion between molecules."
    },
    "noiDung": {
     "vi": "Hoạt động SGK tr.6 câu 1–3: quan điểm liên tục – gián đoạn; ba nội dung của mô hình; chuyển động Brown; lực liên kết phân tử (hai giọt nước, nén khí trong xilanh).",
     "en": "Textbook p.6 questions 1–3: continuous or discrete; the three ideas; Brownian motion; intermolecular forces (two water drops, a syringe)."
    },
    "sanPham": {
     "vi": "Câu trả lời câu 1–3 SGK tr.6; giải thích a, b thí nghiệm Brown; ví dụ về lực hút, lực đẩy; đáp án các câu hỏi nhanh (A, C).",
     "en": "Answers to questions 1–3 on p.6; explanations a and b of Brown's experiment; examples of attraction and repulsion; quick-question answers (A, C)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao cặp đôi đọc SGK tr.6 và trả lời câu 1 (slide 7, 3 phút); chiếu sơ đồ Brown, giao câu a, b (slide 8, 4 phút); cho học sinh bịt đầu bơm tiêm và nén khí, nêu ví dụ hai giọt nước (slide 9, 3 phút). Câu lệnh: “Work in pairs. Read page 6 and answer question 1.”",
      "en": "T asks Ss to work in pairs, read page 6 of the textbook and answer question 1 (slide 7, 3 minutes); T shows the diagram of Brown's experiment and gives questions a and b (slide 8, 4 minutes); Ss block the end of a syringe and compress the air, and T gives the example of two water drops (slide 9, 3 minutes). Instruction: “Work in pairs. Read page 6 and answer question 1.”",
      "noi": [
       [
        "Work in pairs. Read page 6 and answer question 1.",
        "Làm việc theo cặp. Đọc trang 6 và trả lời câu 1."
       ],
       [
        "Look at the path of the pollen grain. What do you notice?",
        "Quan sát đường đi của hạt phấn hoa. Em nhận thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK, thảo luận cặp; quan sát sơ đồ, mô tả quỹ đạo hạt phấn hoa; thử nén khí trong bơm tiêm, cảm nhận lực cản.",
      "en": "Ss read the textbook and discuss in pairs; they look at the diagram and describe the path of the pollen grain; they try to compress the air in the syringe and feel the resistance.",
      "noi": [
       [
        "Block the end of the syringe and push the plunger. What do you feel?",
        "Bịt đầu bơm tiêm và đẩy pit-tông. Em cảm thấy gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số cặp trả lời (khuyến khích câu tiếng Anh ngắn: “Matter is made of molecules.”); cả lớp chọn đáp án câu hỏi nhanh trên slide.",
      "en": "Some pairs answer (short English sentences are encouraged: “Matter is made of molecules.”); the whole class chooses the answers to the quick questions on the slides.",
      "noi": [
       [
        "Can you say it in English? “Matter is made of …”",
        "Em nói bằng tiếng Anh được không? “Matter is made of …”"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt ba nội dung của mô hình động học phân tử; nhấn mạnh: thí nghiệm Brown chứng tỏ gián tiếp phân tử chuyển động hỗn loạn, không ngừng; khoảng cách nhỏ – lực đẩy mạnh hơn, khoảng cách lớn – lực hút mạnh hơn. Học sinh ghi vở.",
      "en": "T finalises the three ideas of the kinetic molecular model and stresses that Brown's experiment is indirect evidence that molecules move randomly and continuously; at small distances repulsion is stronger, at larger distances attraction is stronger. Ss take notes.",
      "noi": [
       [
        "Brownian motion shows that molecules move randomly and never stop.",
        "Chuyển động Brown cho thấy phân tử chuyển động hỗn loạn, không ngừng."
       ],
       [
        "When molecules are very close, the repulsive force is stronger.",
        "Khi các phân tử ở rất gần nhau, lực đẩy mạnh hơn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. So sánh cấu trúc của chất rắn, chất lỏng, chất khí (9 phút)",
     "en": "Activity 2.2. Comparing the structure of solids, liquids and gases (9 min)"
    },
    "slide": [
     10,
     14
    ],
    "tiet": 1,
    "phut": 9,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Dùng mô hình động học phân tử nêu sơ lược cấu trúc chất rắn, lỏng, khí; giải thích đặc điểm hình dạng, thể tích, tính nén được; dùng phần mềm mô phỏng để hình dung (5.2.NC1b).",
     "en": "Use the kinetic molecular model to describe solids, liquids and gases; explain shape, volume and compressibility; use a simulation to picture the model (5.2.NC1b)."
    },
    "noiDung": {
     "vi": "Hoạt động 1, 2 SGK tr.7 (bảng 5 cột, Hình 1.3); mô phỏng PhET “States of Matter: Basics” và video chuyển động Brown trong buồng khói; ví dụ bình oxygen 40 lít; (mở rộng) mol, số Avogadro.",
     "en": "Textbook p.7 activities 1 and 2 (5-column table, Figure 1.3); the PhET simulation and the smoke-cell video; the 40-litre oxygen cylinder; (extension) the mole and the Avogadro constant."
    },
    "sanPham": {
     "vi": "Phiếu học tập bảng 5 cột hoàn chỉnh; dự đoán và kết quả quan sát mô phỏng, video; lời giải “thể tích giảm 150 lần”; (nếu dạy) N = 1,20·10²⁴ phân tử trong 36 g nước.",
     "en": "The completed 5-column table; predictions and observations; the answer “150 times smaller”; (if taught) N = 1.20 × 10²⁴ molecules in 36 g of water."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát phiếu bảng trống, giao nhóm 4–5 bạn hoàn thành trong 4 phút dựa vào Hình 1.3 (slide 10); giao câu a, b, c Hoạt động 2 (slide 11); slide 12 (phần thêm): yêu cầu ghi dự đoán trước khi chạy mô phỏng và xem video (6 phút); slide 13: học sinh tự tính 6 m³ : 40 L. Slide 14 (mở rộng) chỉ dạy nếu còn thời gian.",
      "en": "T hands out the blank table and asks groups of 4–5 to complete it in 4 minutes using Figure 1.3 (slide 10); T gives questions a, b and c of Activity 2 (slide 11); slide 12 (optional): Ss write down a prediction before T runs the simulation and plays the video (6 minutes); slide 13: Ss work out 6 m³ divided by 40 L. Slide 14 (extension) is taught only if there is time.",
      "noi": [
       [
        "Work in groups. Complete the table using Figure 1.3. You have four minutes.",
        "Làm việc nhóm. Hoàn thành bảng dựa vào Hình 1.3. Các em có bốn phút."
       ],
       [
        "Before we run the simulation, write down your prediction.",
        "Trước khi chạy mô phỏng, các em ghi dự đoán."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm điền bảng; quan sát mô phỏng (bấm Solid – Liquid – Gas, kéo cần Heat/Cool) và video hạt khói; cá nhân tính bằng máy tính cầm tay.",
      "en": "Groups complete the table; Ss watch the simulation (click Solid – Liquid – Gas, move the Heat/Cool slider) and the video of the smoke particles; Ss calculate individually with a calculator.",
      "noi": [
       [
        "Click “Solid”, then “Liquid”, then “Gas”. How do the particles move?",
        "Bấm “Solid”, rồi “Liquid”, rồi “Gas”. Các hạt chuyển động thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm trình bày bảng, các nhóm khác nhận xét bổ sung; học sinh so sánh dự đoán với mô phỏng, giải thích vì sao hạt khói chuyển động hỗn loạn; một học sinh lên bảng trình bày ví dụ bình oxygen.",
      "en": "One group presents its table and the other groups comment and add; Ss compare their predictions with the simulation and explain why the smoke particles move randomly; one student presents the oxygen-cylinder example on the board.",
      "noi": [
       [
        "Which group would like to present the table?",
        "Nhóm nào muốn trình bày bảng?"
       ],
       [
        "Was your prediction correct?",
        "Dự đoán của em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chiếu bảng đáp án, chốt: khoảng cách giữa các phân tử càng lớn thì lực liên kết càng yếu; rắn – dao động quanh vị trí cố định, lỏng – vị trí cân bằng di chuyển được, khí – hỗn loạn. Phần mol, số Avogadro giao tự học nếu thiếu giờ.",
      "en": "T shows the answer table and concludes: the larger the distance between molecules, the weaker the intermolecular forces; in a solid, molecules vibrate about fixed positions; in a liquid, the equilibrium positions can move; in a gas, molecules move randomly. The mole and the Avogadro constant are for self-study if there is not enough time.",
      "noi": [
       [
        "The further apart the molecules are, the weaker the intermolecular forces.",
        "Các phân tử càng xa nhau thì lực liên kết càng yếu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Giải thích sự nóng chảy và sự hoá hơi (12 phút)",
     "en": "Activity 2.3. Explaining melting and evaporation (12 min)"
    },
    "slide": [
     15,
     22
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, modelling (graphs), cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu được sáu hình thức chuyển thể; giải thích sơ lược sự bay hơi, sự sôi, sự nóng chảy bằng mô hình động học phân tử; phân biệt chất rắn kết tinh và vô định hình. Tìm kiếm, lọc mô phỏng đáng tin cậy (1.1.NC1b); dùng phần mềm mô phỏng (5.2.NC1b); trình bày cách mô phỏng dùng vị trí, vận tốc phân tử và đánh giá hình ảnh so với mô hình (NLc); mô tả cấu trúc hệ thống mô phỏng (NLd).",
     "en": "Name the six changes of state; explain evaporation, boiling and melting with the kinetic molecular model; tell crystalline from amorphous solids. Search for and filter reliable simulations; use one; explain how it uses positions and velocities and judge it against the model; describe a simulation system."
    },
    "noiDung": {
     "vi": "Hình 1.4; bảng so sánh bay hơi – sôi; bay hơi làm lạnh; đồ thị đun sôi nước (Hình 1.5, Hoạt động 1, 2 tr.8); đồ thị nóng chảy (Hình 1.7, Hoạt động 1, 2 tr.9); bảng chất rắn kết tinh – vô định hình. Ba bước: tìm bằng từ khoá tiếng Anh – dùng mô phỏng (đun nóng chất rắn đến thể khí) – đánh giá mô hình; sơ đồ đầu vào → thuật toán → đầu ra; câu hỏi đánh giá câu trả lời của chatbot AI.",
     "en": "Figure 1.4; evaporation vs boiling; evaporation cools; the boiling graph (Figure 1.5, p.8); the melting graph (Figure 1.7, p.9); crystalline vs amorphous solids. Three steps: search with English keywords, use the simulation, judge the model; input → algorithm → output; judging a chatbot answer."
    },
    "sanPham": {
     "vi": "Bảng 6 quá trình trong vở; bảng so sánh bay hơi – sôi; mô tả các đoạn AB, BC, CD; đáp án câu hỏi nhanh (thăng hoa; D; không thay đổi; muối ăn, thạch anh, kim cương). Danh sách nguồn tìm được (ghi tác giả); ảnh chụp màn hình ba thể; một điểm mô phỏng chưa giống thực tế; kể tên ba phần của hệ thống; đáp án B (chatbot sai).",
     "en": "The six processes in notebooks; the evaporation–boiling table; descriptions of AB, BC, CD; quick-question answers (sublimation; D; does not change; salt, quartz, diamond). A list of sources with authors; screenshots of the three states; one way the simulation differs from reality; the three parts of the system; answer B (the chatbot is wrong)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 1.4, giao học sinh đọc to sáu quá trình và phân loại nhận nhiệt / toả nhiệt (slide 15); giao cặp đôi so sánh bay hơi – sôi (slide 16); cho học sinh nhỏ nước lên mu bàn tay rồi thổi (slide 17); giao nhóm mô tả đồ thị đun sôi và đồ thị nóng chảy (slide 18–19); giao xếp các vật thành hai nhóm kết tinh / vô định hình (slide 20). Câu lệnh: “Describe the graph in two sentences.” GV giao cặp đôi: một bạn tìm, một bạn ghi nguồn (slide 21, 4 phút); chiếu sơ đồ hệ thống mô phỏng, hỏi “Who should check the output of an AI tool?” (slide 22, 3 phút). Lớp không có mạng: đóng vai “phân tử” hoặc dùng sơ đồ trong bài.",
      "en": "T shows Figure 1.4 and asks Ss to read the six processes aloud and classify them as taking in or giving out heat (slide 15); T asks pairs to compare evaporation and boiling (slide 16); Ss put a drop of water on the back of their hand and blow on it (slide 17); T asks groups to describe the boiling graph and the melting graph (slides 18–19); Ss sort objects into crystalline and amorphous solids (slide 20). Instruction: “Describe the graph in two sentences.” T asks Ss to work in pairs: one searches and the other records the sources (slide 21, 4 minutes); T shows the diagram of a simulation system and asks “Who should check the output of an AI tool?” (slide 22, 3 minutes). Classes without Internet: Ss role-play “molecules” or use the diagrams in the slideshow.",
      "noi": [
       [
        "Read the six changes of state aloud. Which ones take in heat?",
        "Đọc to sáu quá trình chuyển thể. Quá trình nào nhận nhiệt?"
       ],
       [
        "Describe the graph in two sentences.",
        "Mô tả đồ thị bằng hai câu."
       ],
       [
        "Work in pairs. One of you searches, the other writes down the sources.",
        "Làm việc theo cặp. Một bạn tìm, một bạn ghi nguồn."
       ],
       [
        "Use English keywords, for example “states of matter simulation”.",
        "Dùng từ khoá tiếng Anh, ví dụ “states of matter simulation”."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK tr.8–9, thảo luận cặp/nhóm, làm thí nghiệm nhanh trên mu bàn tay, mô tả đồ thị bằng tiếng Việt và câu tiếng Anh ngắn. Học sinh tìm trên điện thoại/máy tính, dùng thẻ “Phase Changes” của PhET đun nóng nước đá đến thể khí; ghi nhận xét; trả lời câu hỏi về chatbot.",
      "en": "Ss read pages 8–9 of the textbook, discuss in pairs or groups, do the quick experiment on the back of their hand and describe the graphs in Vietnamese and in short English sentences. Ss search on a phone or computer and use the “Phase Changes” tab of PhET to heat ice until it becomes a gas; they write down their comments and answer the question about the chatbot.",
      "noi": [
       [
        "Put a drop of water on your hand and blow on it. How does it feel?",
        "Nhỏ một giọt nước lên tay rồi thổi. Em cảm thấy thế nào?"
       ],
       [
        "Heat the ice slowly. Watch the particles and the thermometer.",
        "Đun nóng nước đá từ từ. Quan sát các hạt và nhiệt kế."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp/nhóm trình bày; lớp chọn đáp án câu hỏi nhanh; GV gọi học sinh gọi tên từng đoạn đồ thị (AB, BC, CD). Hai cặp báo cáo nguồn tìm được và lí do tin cậy; cả lớp chọn đáp án câu hỏi chatbot; một học sinh kể ba phần của hệ thống.",
      "en": "Representatives of the pairs or groups present; the class chooses the answers to the quick questions; T asks Ss to name each section of the graph (AB, BC, CD). Two pairs report the sources they found and why they are reliable; the whole class chooses the answer to the chatbot question; one student names the three parts of the system.",
      "noi": [
       [
        "What happens in section BC? Is the temperature changing?",
        "Đoạn BC xảy ra gì? Nhiệt độ có thay đổi không?"
       ],
       [
        "Why do you think this source is reliable?",
        "Vì sao em cho rằng nguồn này đáng tin cậy?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: bay hơi ở mặt thoáng, mọi nhiệt độ; sôi cả trong lòng chất lỏng, ở nhiệt độ sôi; khi đang sôi hoặc chất rắn kết tinh đang nóng chảy nhiệt độ không đổi vì năng lượng nhận được dùng để thắng lực liên kết; chất rắn vô định hình không có nhiệt độ nóng chảy xác định. GV phân biệt: mô phỏng động lực học phân tử là thuật toán vật lí; AI học từ dữ liệu để dự báo nhanh; kết quả của AI luôn phải kiểm chứng bằng kiến thức vật lí và nguồn tin cậy. Nếu thiếu giờ, giao bước 1–2 về nhà.",
      "en": "T concludes: evaporation occurs at the surface at any temperature; boiling occurs inside the liquid too, at the boiling point; while a liquid boils or a crystalline solid melts, the temperature stays constant because the energy absorbed is used to overcome the intermolecular forces; an amorphous solid has no definite melting point. T makes the distinction: a molecular dynamics simulation is a physics algorithm; AI learns from data to make fast predictions; the output of AI must always be checked with physics knowledge and reliable sources. If time is short, steps 1–2 are given as homework.",
      "noi": [
       [
        "Evaporation occurs only at the surface, whereas boiling occurs inside the liquid too.",
        "Bay hơi chỉ xảy ra ở mặt thoáng, còn sôi xảy ra cả trong lòng chất lỏng."
       ],
       [
        "During melting, the temperature stays constant.",
        "Trong khi nóng chảy, nhiệt độ không đổi."
       ],
       [
        "We must always check the output of an AI tool with physics and reliable sources.",
        "Luôn phải kiểm tra kết quả của AI bằng kiến thức vật lí và nguồn tin cậy."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (8 phút)",
     "en": "Activity 3. Practice (8 min)"
    },
    "slide": [
     23,
     25
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Củng cố kiến thức về cấu trúc chất và sự chuyển thể qua câu hỏi trắc nghiệm, đúng/sai và trò chơi; luyện từ vựng tiếng Anh.",
     "en": "Practise the structure of matter and changes of state with multiple-choice, true/false questions and a game; practise English words."
    },
    "noiDung": {
     "vi": "Ba câu trắc nghiệm nhiều lựa chọn; tám câu đúng/sai (có câu bình oxygen); trò chơi hộp quà bí mật (phần thêm).",
     "en": "Three multiple-choice questions; eight true/false statements (including the oxygen cylinder); the mystery-box game (optional)."
    },
    "sanPham": {
     "vi": "Đáp án D, A, C; kết quả thẻ đúng/sai và câu sửa lại cho đúng; điểm của các đội.",
     "en": "Answers D, A, C; true/false results with corrected statements; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu từng câu trắc nghiệm, mỗi câu 1 phút, học sinh giơ ngón tay chọn đáp án (slide 23); đọc từng câu đúng/sai, 15 giây mỗi câu (slide 24, 3 phút); nếu còn giờ, tổ chức trò chơi hộp quà theo 4 đội (slide 25, phần thêm).",
      "en": "T shows the multiple-choice questions one by one, 1 minute each, and Ss show their answers with their fingers (slide 23); T reads the true-or-false statements one by one, 15 seconds each (slide 24, 3 minutes); if there is time, T runs the mystery-box game with 4 teams (slide 25, optional).",
      "noi": [
       [
        "Read each question and choose the best answer. Show me with your fingers.",
        "Đọc từng câu và chọn đáp án đúng nhất. Giơ ngón tay cho thầy/cô xem."
       ],
       [
        "Is it true or false? Show me your card.",
        "Đúng hay sai? Giơ thẻ lên nào."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân, giơ đáp án; (nếu chơi hộp quà) các đội chọn hộp, thảo luận 10 giây và cử người trả lời.",
      "en": "Ss work individually and show their answers; (if the mystery-box game is played) the teams choose a box, discuss for 10 seconds and choose a student to answer.",
      "noi": [
       [
        "You have fifteen seconds.",
        "Các em có mười lăm giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ đáp án đồng loạt; học sinh sửa câu sai thành câu đúng; (trò chơi) đội trả lời bằng tiếng Anh được 2 điểm.",
      "en": "Ss show their answers at the same time; Ss correct the false statements; (in the game) a team answering in English gets 2 points.",
      "noi": [
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại cho đúng được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: nhầm ngưng tụ với đông đặc, nhầm bay hơi với sôi, nghĩ rằng nén mạnh là hoá lỏng được oxygen ở nhiệt độ phòng; công bố đội thắng (nếu chơi).",
      "en": "T corrects common mistakes: mixing up condensation and freezing, mixing up evaporation and boiling, thinking that strong compression alone can turn oxygen into a liquid at room temperature; T announces the winning team (if the game is played).",
      "noi": [
       [
        "Remember: condensation is gas to liquid; freezing is liquid to solid.",
        "Nhớ nhé: ngưng tụ là khí sang lỏng; đông đặc là lỏng sang rắn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (4 phút)",
     "en": "Activity 4. Application (4 min)"
    },
    "slide": [
     26,
     30
    ],
    "tiet": 1,
    "phut": 4,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Giải thích vai trò của sự chuyển thể trong đời sống và sản xuất (nhiệm vụ “Em có thể” SGK tr.9). Hệ thống kiến thức và từ vựng; trả lời câu hỏi khởi động; giao sản phẩm số (3.1.NC1b).",
     "en": "Explain the role of changes of state in life and industry (the “You can” task, p.9). Sum up knowledge and vocabulary; answer the warm-up question; give the digital product task (3.1.NC1b)."
    },
    "noiDung": {
     "vi": "Vòng tuần hoàn của nước, đúc kim loại – ép nhựa, làm muối, chum vại giữ nước mát. Trò chơi ghép thẻ Anh – Việt (kiểm tra nhanh từ khoá của bài); phần Em đã học; nhiệm vụ về nhà (sơ đồ tư duy về sự chuyển thể, ghi nguồn, ghi rõ phần AI hỗ trợ).",
     "en": "The water cycle, metal casting and plastic moulding, making salt, clay jars. Match the cards; What we have learnt; homework (a mind map about changes of state, with sources and AI use stated)."
    },
    "sanPham": {
     "vi": "Bài trình bày 1 phút của nhóm, giải thích bằng mô hình động học phân tử. Kết quả ghép thẻ; câu trả lời cho câu hỏi khởi động; học sinh ghi nhiệm vụ về nhà và tiêu chí chấm sơ đồ tư duy.",
     "en": "Each group's one-minute talk using the kinetic molecular model. Matching results; the answer to the warm-up question; homework and mind-map criteria written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao mỗi nhóm chọn một ví dụ trong bảng, giải thích bằng mô hình phân tử và trình bày 1 phút (slide 26, 2 phút). Câu lệnh: “Present your example in one minute.” GV tổ chức trò chơi ghép thẻ để kiểm tra nhanh từ vựng (slide 27, 2 phút, mỗi đội cử 1 bạn; các cặp đầu là từ khoá của bảng từ vựng slide 4); chiếu phần tổng kết, gọi lại dự đoán khởi động (slide 28); giao nhiệm vụ về nhà (slide 29).",
      "en": "T asks each group to choose one example from the table, explain it with the molecular model and present it in 1 minute (slide 26, 2 minutes). Instruction: “Present your example in one minute.” T runs the card-matching game as a quick vocabulary check (slide 27, 2 minutes, one student from each team; the first pairs are key words from the vocabulary list on slide 4); T shows the summary and returns to the warm-up guesses (slide 28); T gives the homework (slide 29).",
      "noi": [
       [
        "Choose one example and explain it with the molecular model.",
        "Chọn một ví dụ và giải thích bằng mô hình phân tử."
       ],
       [
        "Present your example in one minute.",
        "Trình bày ví dụ trong một phút."
       ],
       [
        "Let's check the new words. Come to the board and match the cards.",
        "Cùng kiểm tra từ mới. Em lên bảng ghép các thẻ."
       ],
       [
        "Read the word aloud, please.",
        "Em đọc to từ đó nhé."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận nhanh, phân công người trình bày. Học sinh ghép thẻ, đọc to từ tiếng Anh; so sánh dự đoán đầu giờ với kiến thức vừa học.",
      "en": "Groups discuss quickly and choose a presenter. Ss match the cards and read the English words aloud; they compare their warm-up guesses with what they have learnt.",
      "noi": [
       [
        "Now can you answer our first question?",
        "Bây giờ em trả lời được câu hỏi đầu giờ chưa?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm trình bày; nhóm khác đặt câu hỏi. Đội ghép nhanh, đúng được cộng điểm; 1–2 học sinh trả lời câu hỏi “vì sao nước có ba thể”.",
      "en": "One group presents; the other groups ask questions. The team that matches quickly and correctly gets points; 1–2 Ss answer the question “Why does water have three states?”.",
      "noi": [
       [
        "Does any group have a question?",
        "Nhóm nào có câu hỏi không?"
       ],
       [
        "Why can water be ice, liquid water and vapour?",
        "Vì sao nước có thể là nước đá, nước lỏng và hơi nước?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, chốt vai trò của sự chuyển thể; phần trình bày của các nhóm còn lại giao về nhà cùng sơ đồ tư duy. GV tổng kết bài, nêu tiêu chí chấm sơ đồ tư duy (đủ 6 quá trình 4 điểm, giải thích 3 điểm, ví dụ 2 điểm, ghi nguồn 1 điểm); dặn chuẩn bị Bài 2; chào lớp (slide 30).",
      "en": "T gives feedback and sums up the role of changes of state; the other groups' presentations are given as homework together with the mind map. T sums up the lesson and gives the criteria for the mind map (all 6 processes 4 points, explanations 3 points, examples 2 points, sources 1 point); T asks Ss to prepare Lesson 2; T says goodbye (slide 30).",
      "noi": [
       [
        "Changes of state are everywhere in our lives.",
        "Sự chuyển thể có ở khắp nơi trong cuộc sống."
       ],
       [
        "For homework, make a mind map about changes of state.",
        "Bài về nhà: làm sơ đồ tư duy về sự chuyển thể."
       ],
       [
        "Thank you, class. See you next time!",
        "Cảm ơn cả lớp. Hẹn gặp lại!"
       ]
      ]
     }
    }
   }
  ]
 },
 "slides": [
  {
   "bia": true,
   "hd": {
    "vi": "Chương I. Vật lí nhiệt",
    "en": "Chapter I. Thermal physics"
   },
   "tieu": {
    "vi": "Bài 1. Cấu trúc của chất. Sự chuyển thể",
    "en": "Lesson 1. The structure of matter. Changes of state"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12",
      "en": "Physics 12"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 1 tiết · Tuần 1 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 1 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Welcome to Physics 12.",
     "Chào cả lớp. Chào mừng các em đến với Vật lí 12."
    ],
    [
     "Chapter one is thermal physics. Today we start with Lesson 1: the structure of matter and changes of state.",
     "Chương I là Vật lí nhiệt. Hôm nay chúng ta học Bài 1: Cấu trúc của chất. Sự chuyển thể."
    ],
    [
     "We will use a simple model of molecules to explain why matter can be solid, liquid or gas.",
     "Chúng ta dùng một mô hình đơn giản về phân tử để giải thích vì sao chất có thể ở thể rắn, lỏng hoặc khí."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 6, please.",
     "Các em mở sách trang 6."
    ],
    [
     "Work in the same groups of four or five today.",
     "Hôm nay các em làm việc theo nhóm 4–5 bạn như cũ."
    ]
   ],
   "tu": [
    [
     "thermal physics",
     "/ˈθɜːml ˈfɪzɪks/",
     "vật lí nhiệt"
    ],
    [
     "matter",
     "/ˈmætə(r)/",
     "chất, vật chất"
    ],
    [
     "change of state",
     "/tʃeɪndʒ əv steɪt/",
     "sự chuyển thể"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 2 tiết (Phụ lục III: tuần 1, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Mô hình động học phân tử, II. Cấu trúc chất rắn, lỏng, khí (slide 4–14, gồm slide Từ vựng 4 và slide thí nghiệm 12). Tiết 2: III. Sự chuyển thể, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 15–29). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, trò chơi) và PPTVL 12 (bảng so sánh, chất rắn kết tinh – vô định hình, câu hỏi trắc nghiệm)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Sau bài học này, em sẽ…",
    "en": "After this lesson, you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Kiến thức:** Sử dụng mô hình động học phân tử, nêu được sơ lược cấu trúc của chất rắn, chất lỏng, chất khí.",
       "en": "**Knowledge:** Use the kinetic molecular model to briefly describe the structure of solids, liquids and gases."
      },
      {
       "vi": "**Kiến thức:** Giải thích được sơ lược một số hiện tượng liên quan đến sự chuyển thể: sự nóng chảy, sự hoá hơi.",
       "en": "**Knowledge:** Briefly explain some phenomena of changes of state: melting and vaporization."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức để làm bài tập và giải thích một số vấn đề trong thực tế.",
       "en": "**Skills:** Use this knowledge to solve exercises and explain some everyday problems."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chịu khó tìm tòi tài liệu; có trách nhiệm trong hoạt động nhóm; trung thực khi ghi kết quả thảo luận.",
       "en": "**Attitudes:** Study hard and look for information; be responsible in group work; record discussion results honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Mô hình động học phân tử về cấu tạo chất · II. Cấu trúc của chất rắn, chất lỏng, chất khí · III. Sự chuyển thể",
      "en": "Outline: I. The kinetic molecular model of matter · II. The structure of solids, liquids and gases · III. Changes of state"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "First, we describe the structure of solids, liquids and gases with the kinetic molecular model.",
     "Thứ nhất, ta mô tả cấu trúc chất rắn, lỏng, khí bằng mô hình động học phân tử."
    ],
    [
     "Second, we explain melting and vaporization. Third, we use the ideas in real life.",
     "Thứ hai, ta giải thích sự nóng chảy và sự hoá hơi. Thứ ba, ta vận dụng vào thực tế."
    ]
   ],
   "hoiGV": [
    [
     "What are the three states of matter in this lesson?",
     "Bài này nói về ba thể nào của chất?",
     "Solid, liquid and gas (rắn, lỏng, khí)."
    ]
   ],
   "lenh": [
    [
     "Read after me, please.",
     "Các em đọc theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "kinetic molecular model",
     "/kɪˈnetɪk məˈlekjələ ˈmɒdl/",
     "mô hình động học phân tử"
    ],
    [
     "structure",
     "/ˈstrʌktʃə(r)/",
     "cấu trúc"
    ],
    [
     "vaporization",
     "/ˌveɪpəraɪˈzeɪʃn/",
     "sự hoá hơi"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số & AI trong bài",
    "en": "Digital skills & AI in this lesson"
   },
   "tieu": {
    "vi": "Năng lực số và trí tuệ nhân tạo (AI)",
    "en": "Digital competence and artificial intelligence (AI)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mã",
        "en": "Code"
       },
       {
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm, lọc hình ảnh, video mô phỏng về chuyển động nhiệt và cấu trúc chất rắn, lỏng, khí.",
         "en": "Search for and filter pictures and simulations of thermal motion and of the structure of solids, liquids and gases."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo sản phẩm số (sơ đồ tư duy, bài trình chiếu) hệ thống hoá sự chuyển thể.",
         "en": "Make a digital product (a mind map or slides) that sums up changes of state."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng để hình dung các giả thuyết của mô hình động học phân tử.",
         "en": "Use simulation software to picture the ideas of the kinetic molecular model."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày cách mô phỏng dùng dữ liệu vị trí, vận tốc phân tử để tạo chuyển động hỗn loạn; đánh giá hình 3D so với mô hình động học phân tử.",
         "en": "Explain how a simulation uses the positions and velocities of molecules to show random motion; judge 3D pictures against the kinetic molecular model."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống mô phỏng: đầu vào (nhiệt độ, áp suất) → thuật toán va chạm phân tử → đầu ra (hình ảnh chuyển thể).",
         "en": "Describe a simulation system: input (temperature, pressure) → collision algorithm → output (pictures of changes of state)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận thức được khả năng của AI trong mô phỏng 3D các đối tượng vi mô (phân tử) và dự báo trạng thái của chất theo điều kiện môi trường.",
      "en": "AI goal: understand how AI can help make 3D simulations of tiny objects (molecules) and predict the state of a substance from its conditions."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này, chúng ta cũng rèn năng lực số."
    ],
    [
     "You will search for simulations, use one, and make a mind map.",
     "Các em sẽ tìm kiếm mô phỏng, sử dụng mô phỏng và làm sơ đồ tư duy."
    ],
    [
     "We will also see how a computer simulates molecules, and we will check whether the pictures are correct.",
     "Ta cũng tìm hiểu máy tính mô phỏng phân tử thế nào và kiểm tra hình ảnh có đúng không."
    ]
   ],
   "hoiGV": [
    [
     "Can a computer show us a real molecule?",
     "Máy tính có cho ta thấy phân tử thật không?",
     "No. It shows a model; we must check it (không, đó là mô hình, cần kiểm chứng)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "digital competence",
     "/ˈdɪdʒɪtl ˈkɒmpɪtəns/",
     "năng lực số"
    ],
    [
     "mind map",
     "/ˈmaɪnd mæp/",
     "sơ đồ tư duy"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Chỉ giới thiệu nhanh; hoạt động cụ thể ở slide 12 (mô phỏng), 21–22 và nhiệm vụ về nhà (slide 29)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ vựng của bài – đọc thầm cột “Dùng trong câu”",
    "en": "Key words of the lesson – read the “Word in context” column"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word(s)"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       },
       {
        "vi": "Dùng trong câu",
        "en": "Word in context"
       }
      ],
      "hang": [
       [
        "kinetic molecular model",
        "mô hình động học phân tử",
        "The kinetic molecular model explains the macroscopic properties of matter based on the motion of its particles."
       ],
       [
        "intermolecular force",
        "lực liên kết phân tử",
        "Intermolecular forces are strongest in solids, keeping the particles closely packed."
       ],
       [
        "Brownian motion",
        "chuyển động Brown",
        "The continuous, random motion of pollen grains in water is an example of Brownian motion."
       ],
       [
        "melting",
        "sự nóng chảy",
        "The transition from a solid to a liquid is called melting."
       ],
       [
        "freezing",
        "sự đông đặc",
        "Freezing is the reverse process of melting, where a liquid turns into a solid."
       ],
       [
        "boiling",
        "sự sôi",
        "Boiling is a type of vaporization that occurs simultaneously inside and on the surface of a liquid."
       ],
       [
        "evaporation",
        "sự bay hơi",
        "Evaporation is a type of vaporization that occurs only at the surface of a liquid."
       ],
       [
        "sublimation",
        "sự thăng hoa",
        "Sublimation is the direct change of state from a solid to a gas."
       ],
       [
        "crystalline solid",
        "chất rắn kết tinh",
        "Salt and metals are examples of crystalline solids with a highly ordered atomic structure."
       ],
       [
        "amorphous solid",
        "chất rắn vô định hình",
        "Glass is an amorphous solid because its particles are not arranged in a regular, repeating pattern."
       ],
       [
        "internal energy",
        "nội năng",
        "An object's internal energy increases when it is heated."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Trong chất rắn, các phân tử dao động quanh vị trí cố định vì lực liên kết phân tử rất mạnh.”",
       "en": "Useful language: “In a solid, the particles vibrate about fixed positions because the intermolecular forces are very strong.”"
      },
      {
       "vi": "Mẫu câu: “Sự bay hơi chỉ xảy ra ở mặt thoáng, còn sự sôi xảy ra cả trong lòng và trên mặt thoáng chất lỏng.”",
       "en": "Useful language: “Evaporation occurs only at the surface, whereas boiling occurs both inside and on the surface of the liquid.”"
      },
      {
       "vi": "Mẫu câu: “Khi nóng chảy, nhiệt độ không đổi vì năng lượng được dùng để thắng lực liên kết phân tử.”",
       "en": "Useful language: “During melting, the temperature stays constant because the energy is used to overcome the intermolecular forces.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: intermolecular force, sublimation, amorphous solid.",
     "Nghe và nhắc lại: intermolecular force, sublimation, amorphous solid."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “sự thăng hoa”?",
     "Từ nào có nghĩa là “sự thăng hoa”?",
     "Sublimation."
    ],
    [
     "Is glass a crystalline solid or an amorphous solid?",
     "Thuỷ tinh là chất rắn kết tinh hay chất rắn vô định hình?",
     "An amorphous solid (chất rắn vô định hình) – its particles are not arranged in a regular pattern."
    ]
   ],
   "lenh": [
    [
     "Read the third column silently.",
     "Đọc thầm cột thứ ba."
    ],
    [
     "Listen and repeat after me.",
     "Nghe và nhắc lại theo thầy/cô."
    ],
    [
     "Keep this list on your desk.",
     "Để bảng từ này trên bàn."
    ]
   ],
   "tu": [
    [
     "intermolecular",
     "/ˌɪntəməˈlekjələ(r)/",
     "giữa các phân tử"
    ],
    [
     "sublimation",
     "/ˌsʌblɪˈmeɪʃn/",
     "sự thăng hoa"
    ],
    [
     "amorphous",
     "/əˈmɔːfəs/",
     "vô định hình"
    ],
    [
     "crystalline",
     "/ˈkrɪstəlaɪn/",
     "kết tinh"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (intermolecular, sublimation, amorphous); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết (cả tiết 2); cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 27). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.1 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý: tài liệu dịch “intermolecular force” là “lực liên kết phân tử” (bộ PowerPoint PPTVL 12 gọi là lực tương tác phân tử) – hai cách gọi đều dùng được; “internal energy” (nội năng) sẽ học kĩ ở Bài 2, ở đây chỉ cần biết khi đun nóng thì nội năng tăng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Nén nước và nén không khí",
    "en": "Period 1 · Activity 1. Warm-up: compressing water and compressing air"
   },
   "tieu": {
    "vi": "Ba thể của nước",
    "en": "Three states of water"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thể rắn",
        "en": "Solid"
       },
       {
        "vi": "Thể lỏng",
        "en": "Liquid"
       },
       {
        "vi": "Thể khí",
        "en": "Gas"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nước đá, băng",
         "en": "Ice"
        },
        {
         "vi": "Nước trong cốc, sông, biển",
         "en": "Water in a glass, a river, the sea"
        },
        {
         "vi": "Hơi nước (không nhìn thấy)",
         "en": "Water vapour (invisible)"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Tại sao cùng một chất (nước) lại có thể tồn tại ở các thể khác nhau?",
      "en": "**Question:** Why can the same substance (water) exist in different states?"
     }
    },
    {
     "p": {
      "vi": "Ghi nhanh dự đoán của nhóm em. Cuối bài, chúng ta sẽ quay lại câu hỏi này.",
      "en": "Write down your group's guess. We will come back to this question at the end of the lesson."
     }
    }
   ],
   "giang": [
    [
     "Look at water around us. Ice is solid, water is liquid, and water vapour is gas.",
     "Quan sát nước quanh ta. Nước đá ở thể rắn, nước ở thể lỏng, hơi nước ở thể khí."
    ],
    [
     "It is the same substance, H two O. So why is it so different?",
     "Đều là một chất, H₂O. Vậy vì sao lại khác nhau như vậy?"
    ],
    [
     "Talk in your group for one minute and write down your guess.",
     "Thảo luận nhóm một phút và ghi lại dự đoán."
    ]
   ],
   "hoiGV": [
    [
     "Is the white cloud above a boiling pot water vapour?",
     "Làn “khói” trắng trên nồi nước sôi có phải hơi nước không?",
     "No. Water vapour is invisible; the white cloud is tiny liquid drops (không, đó là các giọt nước nhỏ đã ngưng tụ)."
    ],
    [
     "What is different between ice and liquid water?",
     "Nước đá và nước lỏng khác nhau ở điểm nào?",
     "Ice has its own shape; liquid water takes the shape of its container (nước đá có hình dạng riêng)."
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm trong một phút."
    ],
    [
     "Write your guess on the board.",
     "Ghi dự đoán lên bảng."
    ]
   ],
   "tu": [
    [
     "ice",
     "/aɪs/",
     "nước đá"
    ],
    [
     "water vapour",
     "/ˈwɔːtə ˈveɪpə(r)/",
     "hơi nước"
    ],
    [
     "substance",
     "/ˈsʌbstəns/",
     "chất"
    ],
    [
     "state",
     "/steɪt/",
     "thể (của chất)"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide khởi động “Quan sát 3 thể của nước”. Không dùng video: có thể mang cốc nước đá vào lớp hoặc cho học sinh nhìn ảnh trong SGK. Chú ý: “khói” trắng là các giọt nước nhỏ (đã ngưng tụ), hơi nước thật thì không nhìn thấy. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) – tiết 1 thành 43 phút, không phải cắt; tiết 2 trước đây 50 phút nay còn 45: trò chơi hộp quà (slide 25) chuyển thành phần thêm, đúng/sai (slide 24) 4 → 3 phút, vận dụng (slide 26) 3 → 2 phút, trò ghép thẻ (slide 27) đưa vào đường chính 2 phút để kiểm tra từ vựng cuối bài."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Nén nước và nén không khí",
    "en": "Period 1 · Activity 1. Warm-up: compressing water and compressing air"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "MATTER",
      "hang": [
       {
        "dap": "STEAM",
        "vt": 4,
        "goiY": {
         "vi": "Hơi nước bốc lên từ nồi nước đang sôi (5 chữ cái).",
         "en": "The water vapour that rises from boiling water (5 letters)."
        }
       },
       {
        "dap": "WATER",
        "vt": 1,
        "goiY": {
         "vi": "Chất lỏng có công thức H₂O.",
         "en": "The liquid with the formula H₂O."
        }
       },
       {
        "dap": "THERMOMETER",
        "vt": 0,
        "goiY": {
         "vi": "Dụng cụ dùng để đo nhiệt độ.",
         "en": "The instrument we use to measure temperature."
        }
       },
       {
        "dap": "ATOM",
        "vt": 1,
        "goiY": {
         "vi": "Hạt nhỏ nhất của một nguyên tố hoá học (4 chữ cái).",
         "en": "The smallest particle of a chemical element (4 letters)."
        }
       },
       {
        "dap": "ICE",
        "vt": 2,
        "goiY": {
         "vi": "Nước ở thể rắn.",
         "en": "Water in the solid state."
        }
       },
       {
        "dap": "PRESSURE",
        "vt": 1,
        "goiY": {
         "vi": "Đại lượng bằng lực ép chia cho diện tích bị ép (Vật lí 10).",
         "en": "Force divided by the area it acts on (Physics 10)."
        }
       }
      ],
      "loiKet": {
       "vi": "MATTER – chất, vật chất: hôm nay ta tìm hiểu chất được cấu tạo như thế nào!",
       "en": "MATTER – today we learn what matter is made of!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword game. There are six rows and one secret keyword.",
     "Chơi ô chữ nhé. Có sáu hàng ngang và một từ khoá bí mật."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ],
    [
     "The keyword is the topic of today's lesson.",
     "Từ khoá chính là chủ đề của bài hôm nay."
    ]
   ],
   "hoiGV": [
    [
     "Which row do you choose?",
     "Đội em chọn hàng số mấy?",
     "Any row, e.g. “Row two, please.” → WATER (bất kì hàng nào, nói bằng tiếng Anh)."
    ],
    [
     "What do you think the keyword is?",
     "Em đoán từ khoá là gì?",
     "MATTER (chất, vật chất)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "atom",
     "/ˈætəm/",
     "nguyên tử"
    ],
    [
     "pressure",
     "/ˈpreʃə(r)/",
     "áp suất"
    ]
   ],
   "meo": "Phần thêm (không có trong PowerPoint), có thể bỏ qua nếu thiếu thời gian. Ôn kiến thức KHTN và Vật lí 10 (áp suất p = F/S)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu mô hình động học phân tử",
    "en": "Period 1 · Activity 2.1. The kinetic molecular model"
   },
   "tieu": {
    "vi": "I. Mô hình động học phân tử về cấu tạo chất",
    "en": "I. The kinetic molecular model of matter"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trong lịch sử có hai quan điểm: chất có cấu tạo **liên tục** và chất có cấu tạo **gián đoạn** (gồm các hạt riêng biệt). Mô hình động học phân tử xây dựng trên quan điểm **gián đoạn**.",
      "en": "In history there were two ideas: matter is **continuous**, or matter is **discrete** (made of separate particles). The kinetic molecular model is based on the **discrete** idea."
     }
    },
    {
     "ds": [
      {
       "vi": "Các chất được cấu tạo từ các hạt riêng biệt là **phân tử** (ở đây “phân tử” chỉ chung phân tử, nguyên tử, ion).",
       "en": "Matter is made of separate particles called **molecules** (here “molecule” means any particle: molecule, atom or ion)."
      },
      {
       "vi": "Các phân tử **chuyển động không ngừng**. Nhiệt độ của vật càng cao thì tốc độ chuyển động của các phân tử càng lớn.",
       "en": "Molecules **move all the time**. The higher the temperature of an object, the faster its molecules move."
      },
      {
       "vi": "Giữa các phân tử có **lực hút và lực đẩy**, gọi chung là **lực liên kết phân tử**.",
       "en": "Molecules **attract and repel** each other. These forces are called **intermolecular forces**."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo mô hình động học phân tử, khi nhiệt độ của vật tăng thì",
       "en": "According to the kinetic molecular model, when the temperature of an object rises,"
      },
      "chon": [
       {
        "vi": "các phân tử chuyển động nhanh hơn.",
        "en": "its molecules move faster."
       },
       {
        "vi": "các phân tử to ra.",
        "en": "its molecules get bigger."
       },
       {
        "vi": "số phân tử tăng lên.",
        "en": "the number of molecules increases."
       },
       {
        "vi": "các phân tử dừng lại.",
        "en": "its molecules stop."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhiệt độ càng cao, phân tử chuyển động càng nhanh; kích thước và số phân tử không đổi.",
       "en": "Higher temperature means faster molecules; their size and number do not change."
      }
     }
    }
   ],
   "giang": [
    [
     "Long ago, some people thought matter was continuous. Others thought it was made of tiny particles.",
     "Ngày xưa, có người cho rằng chất liên tục; có người cho rằng chất gồm các hạt rất nhỏ."
    ],
    [
     "The kinetic molecular model says matter is made of molecules. Kinetic means moving.",
     "Mô hình động học phân tử nói chất được cấu tạo từ phân tử. “Kinetic” nghĩa là chuyển động."
    ],
    [
     "There are three ideas: matter is made of molecules, molecules move all the time, and there are forces between them.",
     "Có ba nội dung: chất gồm các phân tử, phân tử chuyển động không ngừng, giữa chúng có lực liên kết."
    ]
   ],
   "hoiGV": [
    [
     "Which idea is the kinetic molecular model based on: continuous or discrete?",
     "Mô hình động học phân tử dựa trên quan điểm nào: liên tục hay gián đoạn?",
     "Discrete – matter is made of separate particles (gián đoạn)."
    ],
    [
     "What does the word “kinetic” mean?",
     "Từ “kinetic” nghĩa là gì?",
     "Moving / related to motion (động – chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Read page 6 and answer question 1.",
     "Làm việc theo cặp. Đọc trang 6 và trả lời câu 1."
    ]
   ],
   "tu": [
    [
     "molecule",
     "/ˈmɒlɪkjuːl/",
     "phân tử"
    ],
    [
     "particle",
     "/ˈpɑːtɪkl/",
     "hạt"
    ],
    [
     "continuous",
     "/kənˈtɪnjuəs/",
     "liên tục"
    ],
    [
     "discrete",
     "/dɪˈskriːt/",
     "gián đoạn, rời rạc"
    ],
    [
     "intermolecular force",
     "/ˌɪntəməˈlekjələ fɔːs/",
     "lực liên kết phân tử"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: đặt câu hỏi. — Theo PowerPoint KGV, slide “Thảo luận cặp đôi – Hoạt động (SGK tr.6), câu 1” và slide “Ghi nhớ”; bộ PPTVL 12 trình bày cùng ba nội dung. Nhấn mạnh: chữ “phân tử” trong bài dùng chung cho phân tử, nguyên tử, ion."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu mô hình động học phân tử",
    "en": "Period 1 · Activity 2.1. The kinetic molecular model"
   },
   "tieu": {
    "vi": "Chuyển động Brown",
    "en": "Brownian motion"
   },
   "khoi": [
    {
     "hinh": "vl12-bai01/brown.svg",
     "w": 800,
     "h": 340,
     "alt": "Trái: đường gấp khúc nối các vị trí của một hạt phấn hoa. Phải: hạt phấn hoa bị các phân tử nước va chạm từ mọi phía.",
     "chu": {
      "vi": "Năm 1827, Brown quan sát qua kính hiển vi thấy các hạt phấn hoa rất nhỏ trong nước chuyển động hỗn loạn, không ngừng (sơ đồ minh hoạ, tương tự Hình 1.1, 1.2 SGK).",
      "en": "In 1827, Brown looked through a microscope and saw tiny pollen grains in water moving randomly and non-stop (diagram, like Figures 1.1 and 1.2 in the textbook)."
     }
    },
    {
     "ds": [
      {
       "vi": "**a)** Các phân tử nước chuyển động hỗn loạn, va chạm vào hạt phấn hoa từ mọi phía, không cân bằng nhau → hạt chuyển động hỗn loạn. Thí nghiệm chứng tỏ **gián tiếp** phân tử chuyển động hỗn loạn, không ngừng.",
       "en": "**a)** Randomly moving water molecules hit the grain from all sides, and the hits do not balance → the grain moves randomly. The experiment shows **indirectly** that molecules move randomly and non-stop."
      },
      {
       "vi": "**b)** Làm thí nghiệm với nước nóng hơn: hạt phấn hoa chuyển động nhanh hơn → các phân tử nước va chạm mạnh hơn, tức là chuyển động nhanh hơn.",
       "en": "**b)** Repeat with hotter water: the grains move faster → the water molecules hit harder, so they move faster."
      }
     ]
    }
   ],
   "giang": [
    [
     "In 1827, Brown looked at tiny pollen grains in water through a microscope.",
     "Năm 1827, Brown quan sát các hạt phấn hoa rất nhỏ trong nước qua kính hiển vi."
    ],
    [
     "The grains moved randomly and never stopped. We call this Brownian motion.",
     "Các hạt chuyển động hỗn loạn và không bao giờ dừng. Ta gọi đó là chuyển động Brown."
    ],
    [
     "We cannot see water molecules, but we can see their effect: they hit the grain from all sides.",
     "Ta không thấy được phân tử nước, nhưng thấy được tác dụng của chúng: chúng va vào hạt phấn hoa từ mọi phía."
    ],
    [
     "In hotter water, the grains move faster, so the water molecules move faster.",
     "Trong nước nóng hơn, hạt phấn hoa chuyển động nhanh hơn, nên phân tử nước chuyển động nhanh hơn."
    ]
   ],
   "hoiGV": [
    [
     "Do we see the water molecules in the microscope?",
     "Qua kính hiển vi ta có thấy phân tử nước không?",
     "No, only the pollen grains (không, chỉ thấy hạt phấn hoa)."
    ],
    [
     "Why is the path of the grain a zigzag line?",
     "Vì sao quỹ đạo của hạt là đường gấp khúc?",
     "The hits from different sides change all the time (các va chạm từ các phía luôn thay đổi)."
    ],
    [
     "How can we show that hotter water molecules move faster?",
     "Làm sao chứng tỏ phân tử nước nóng chuyển động nhanh hơn?",
     "Use hotter water and see the grains move faster (dùng nước nóng hơn, hạt chuyển động nhanh hơn)."
    ]
   ],
   "lenh": [
    [
     "Look at the diagram and describe the path.",
     "Nhìn sơ đồ và mô tả quỹ đạo."
    ],
    [
     "Discuss questions a and b with your partner.",
     "Thảo luận câu a và b với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "Brownian motion",
     "/ˈbraʊniən ˈməʊʃn/",
     "chuyển động Brown"
    ],
    [
     "pollen grain",
     "/ˈpɒlən ɡreɪn/",
     "hạt phấn hoa"
    ],
    [
     "microscope",
     "/ˈmaɪkrəskəʊp/",
     "kính hiển vi"
    ],
    [
     "random",
     "/ˈrændəm/",
     "hỗn loạn, ngẫu nhiên"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Thí nghiệm Brown” và Hoạt động SGK tr.6 câu 2 (a, b) kèm phần “Giải thích”. KGV dùng video thí nghiệm Brown → thay bằng sơ đồ: đường gấp khúc là nối các vị trí ghi sau những khoảng thời gian bằng nhau, KHÔNG phải đường đi thật của hạt."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu mô hình động học phân tử",
    "en": "Period 1 · Activity 2.1. The kinetic molecular model"
   },
   "tieu": {
    "vi": "Lực liên kết phân tử: lực hút và lực đẩy",
    "en": "Intermolecular forces: attraction and repulsion"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Giữa các phân tử có đồng thời lực hút và lực đẩy.",
       "en": "Molecules attract and repel each other at the same time."
      },
      {
       "vi": "Khoảng cách **nhỏ**: lực đẩy mạnh hơn lực hút. Khoảng cách **lớn**: lực hút mạnh hơn lực đẩy.",
       "en": "At a **small** distance, repulsion is stronger than attraction. At a **larger** distance, attraction is stronger than repulsion."
      },
      {
       "vi": "Khoảng cách **rất lớn** (so với kích thước phân tử): lực liên kết không đáng kể.",
       "en": "At a **very large** distance (compared with the size of molecules), the forces are negligible."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Hiện tượng (SGK tr.6, câu 3)",
        "en": "Everyday example"
       },
       {
        "vi": "Chứng tỏ",
        "en": "It shows"
       }
      ],
      "hang": [
       [
        {
         "vi": "Hai giọt nước chạm nhau thì nhập thành một giọt.",
         "en": "Two water drops touch and join into one drop."
        },
        {
         "vi": "Có lực hút",
         "en": "Attraction"
        }
       ],
       [
        {
         "vi": "Đẩy pit-tông nén khí trong xilanh: chỉ nén được đến một mức nhất định.",
         "en": "Push a piston to compress the gas in a syringe: you can only compress it so far."
        },
        {
         "vi": "Có lực đẩy",
         "en": "Repulsion"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi khoảng cách giữa các phân tử rất nhỏ thì giữa các phân tử",
       "en": "When the distance between molecules is very small, there is"
      },
      "chon": [
       {
        "vi": "chỉ có lực hút.",
        "en": "only attraction."
       },
       {
        "vi": "chỉ có lực đẩy.",
        "en": "only repulsion."
       },
       {
        "vi": "có cả lực hút và lực đẩy, nhưng lực đẩy lớn hơn.",
        "en": "both attraction and repulsion, but repulsion is stronger."
       },
       {
        "vi": "có cả lực hút và lực đẩy, nhưng lực đẩy nhỏ hơn.",
        "en": "both attraction and repulsion, but repulsion is weaker."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Hai lực luôn cùng tồn tại; ở khoảng cách rất nhỏ, lực đẩy chiếm ưu thế.",
       "en": "Both forces always exist; at a very small distance, repulsion wins."
      }
     }
    }
   ],
   "giang": [
    [
     "Molecules pull each other and push each other at the same time.",
     "Các phân tử vừa hút nhau vừa đẩy nhau."
    ],
    [
     "When they are very close, the push is stronger. When they are further apart, the pull is stronger.",
     "Khi rất gần nhau, lực đẩy mạnh hơn. Khi xa nhau hơn, lực hút mạnh hơn."
    ],
    [
     "Two drops of water join together: that is attraction. A gas resists strong compression: that is repulsion.",
     "Hai giọt nước nhập lại: đó là lực hút. Chất khí chống lại khi bị nén mạnh: đó là lực đẩy."
    ]
   ],
   "hoiGV": [
    [
     "Can you give another example of attraction between molecules?",
     "Em nêu thêm một ví dụ về lực hút giữa các phân tử?",
     "Water sticks to a glass; two clean, flat glass plates with water between them are hard to pull apart (nước dính vào cốc…)."
    ],
    [
     "Why can't we compress a gas to zero volume?",
     "Vì sao không nén chất khí đến thể tích bằng không được?",
     "When molecules are very close, repulsion is very strong (lực đẩy rất lớn khi phân tử rất gần nhau)."
    ]
   ],
   "lenh": [
    [
     "Give one example from your daily life.",
     "Nêu một ví dụ trong đời sống."
    ]
   ],
   "tu": [
    [
     "attraction",
     "/əˈtrækʃn/",
     "lực hút"
    ],
    [
     "repulsion",
     "/rɪˈpʌlʃn/",
     "lực đẩy"
    ],
    [
     "negligible",
     "/ˈneɡlɪdʒəbl/",
     "không đáng kể"
    ],
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ]
   ],
   "meo": "Ghép từ PowerPoint KGV (Hoạt động SGK tr.6, câu 3 – ví dụ hai giọt nước và pit-tông) và PowerPoint PPTVL 12 (slide “Lực tương tác phân tử”, câu trắc nghiệm 1). Có thể cho học sinh bịt đầu xilanh (bơm tiêm không kim) và nén để cảm nhận."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. So sánh cấu trúc của chất rắn, chất lỏng, chất khí",
    "en": "Period 1 · Activity 2.2. Comparing the structure of solids, liquids and gases"
   },
   "tieu": {
    "vi": "II. Cấu trúc của chất rắn, chất lỏng và chất khí",
    "en": "II. The structure of solids, liquids and gases"
   },
   "khoi": [
    {
     "hinh": "vl12-bai01/cau-truc-ba-the.svg",
     "w": 900,
     "h": 360,
     "alt": "Ba bình: thể rắn với các phân tử xếp đều sát nhau; thể lỏng với phân tử sát nhau nhưng lộn xộn; thể khí với vài phân tử ở xa nhau, có mũi tên vận tốc",
     "chu": {
      "vi": "Mô hình sắp xếp phân tử ở ba thể (sơ đồ, tương tự Hình 1.3 SGK).",
      "en": "How molecules are arranged in the three states (diagram, like Figure 1.3 in the textbook)."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thể",
        "en": "State"
       },
       {
        "vi": "Khoảng cách phân tử",
        "en": "Distance between molecules"
       },
       {
        "vi": "Lực liên kết",
        "en": "Forces"
       },
       {
        "vi": "Chuyển động phân tử",
        "en": "Motion of molecules"
       },
       {
        "vi": "Hình dạng, thể tích",
        "en": "Shape and volume"
       }
      ],
      "hang": [
       [
        {
         "vi": "Rắn",
         "en": "Solid"
        },
        {
         "vi": "Rất nhỏ",
         "en": "Very small"
        },
        {
         "vi": "Rất mạnh",
         "en": "Very strong"
        },
        {
         "vi": "Dao động quanh vị trí cân bằng cố định",
         "en": "Vibrate about fixed positions"
        },
        {
         "vi": "Có hình dạng và thể tích riêng",
         "en": "Fixed shape and volume"
        }
       ],
       [
        {
         "vi": "Lỏng",
         "en": "Liquid"
        },
        {
         "vi": "Nhỏ (lớn hơn ở thể rắn một chút)",
         "en": "Small (a little larger than in solids)"
        },
        {
         "vi": "Yếu hơn ở thể rắn",
         "en": "Weaker than in solids"
        },
        {
         "vi": "Dao động quanh vị trí cân bằng không cố định",
         "en": "Vibrate about positions that can move"
        },
        {
         "vi": "Có thể tích riêng, không có hình dạng riêng",
         "en": "Fixed volume, no fixed shape"
        }
       ],
       [
        {
         "vi": "Khí",
         "en": "Gas"
        },
        {
         "vi": "Rất lớn",
         "en": "Very large"
        },
        {
         "vi": "Rất yếu",
         "en": "Very weak"
        },
        {
         "vi": "Hỗn loạn về mọi phía",
         "en": "Random, in all directions"
        },
        {
         "vi": "Không có hình dạng và thể tích riêng",
         "en": "No fixed shape or volume"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Work in groups. Look at the diagram and complete the table.",
     "Làm việc nhóm. Nhìn sơ đồ và hoàn thành bảng."
    ],
    [
     "In a solid, molecules are very close and only vibrate about fixed positions.",
     "Ở thể rắn, phân tử rất gần nhau và chỉ dao động quanh vị trí cố định."
    ],
    [
     "In a liquid, molecules are close, but their positions can move.",
     "Ở thể lỏng, phân tử gần nhau nhưng vị trí của chúng có thể di chuyển."
    ],
    [
     "In a gas, molecules are far apart and move randomly in all directions.",
     "Ở thể khí, phân tử ở rất xa nhau và chuyển động hỗn loạn về mọi phía."
    ]
   ],
   "hoiGV": [
    [
     "In which state are the forces between molecules the strongest?",
     "Ở thể nào lực liên kết phân tử mạnh nhất?",
     "Solid (thể rắn)."
    ],
    [
     "In which state do molecules move freely in all directions?",
     "Ở thể nào phân tử chuyển động tự do về mọi phía?",
     "Gas (thể khí)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four or five. You have four minutes.",
     "Làm việc nhóm 4–5 bạn trong bốn phút."
    ],
    [
     "One group presents, the others comment.",
     "Một nhóm trình bày, các nhóm khác nhận xét."
    ]
   ],
   "tu": [
    [
     "solid",
     "/ˈsɒlɪd/",
     "chất rắn, thể rắn"
    ],
    [
     "liquid",
     "/ˈlɪkwɪd/",
     "chất lỏng, thể lỏng"
    ],
    [
     "gas",
     "/ɡæs/",
     "chất khí, thể khí"
    ],
    [
     "vibrate",
     "/vaɪˈbreɪt/",
     "dao động"
    ],
    [
     "equilibrium position",
     "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "vị trí cân bằng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, Hoạt động 1 (SGK tr.7) – bảng 5 cột có đáp án; bộ PPTVL 12 có bảng so sánh tương tự (lực tương tác, chuyển động, hình dạng – thể tích). Nên phát phiếu bảng trống cho các nhóm, xong mới chiếu bảng đáp án."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. So sánh cấu trúc của chất rắn, chất lỏng, chất khí",
    "en": "Period 1 · Activity 2.2. Comparing the structure of solids, liquids and gases"
   },
   "tieu": {
    "vi": "Giải thích đặc điểm của ba thể",
    "en": "Explaining the properties of the three states"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Khí:** phân tử ở rất xa nhau, lực liên kết rất yếu → chuyển động hỗn loạn, tràn khắp bình → không có hình dạng và thể tích riêng, dễ nén.",
       "en": "**Gas:** molecules are very far apart and the forces are very weak → they move randomly and spread through the container → no fixed shape or volume; easy to compress."
      },
      {
       "vi": "**Rắn:** phân tử ở gần nhau, lực liên kết rất mạnh giữ chúng ở vị trí xác định, chỉ dao động quanh đó → có hình dạng, thể tích riêng, rất khó nén.",
       "en": "**Solid:** molecules are close together and strong forces hold them in fixed positions; they only vibrate → fixed shape and volume; very hard to compress."
      },
      {
       "vi": "**Lỏng:** lực liên kết đủ giữ các phân tử không tản ra xa (→ có thể tích riêng) nhưng không giữ ở vị trí cố định; vị trí cân bằng di chuyển được → không có hình dạng riêng, có hình dạng của phần bình chứa nó.",
       "en": "**Liquid:** the forces keep molecules from spreading out (→ fixed volume), but not in fixed positions; their equilibrium positions can move → no fixed shape; it takes the shape of the part of the container it fills."
      }
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "Khoảng cách giữa các phân tử càng lớn thì lực liên kết giữa chúng càng yếu.",
       "en": "The greater the distance between molecules, the weaker the forces between them."
      },
      {
       "vi": "Các phân tử sắp xếp có trật tự thì lực liên kết giữa chúng mạnh.",
       "en": "When molecules are arranged in order, the forces between them are strong."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào sau đây là **đúng**?",
       "en": "Which statement is **correct**?"
      },
      "chon": [
       {
        "vi": "Chất khí không có hình dạng và thể tích riêng.",
        "en": "A gas has no fixed shape or volume."
       },
       {
        "vi": "Chất lỏng không có thể tích riêng.",
        "en": "A liquid has no fixed volume."
       },
       {
        "vi": "Lực liên kết giữa các phân tử chất rắn rất yếu.",
        "en": "The forces between the molecules of a solid are very weak."
       },
       {
        "vi": "Phân tử chất lỏng dao động quanh vị trí cân bằng cố định.",
        "en": "Liquid molecules vibrate about fixed equilibrium positions."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "B sai (chất lỏng có thể tích riêng), C sai (lực rất mạnh), D sai (vị trí cân bằng di chuyển được).",
       "en": "B is wrong (a liquid has a fixed volume), C is wrong (the forces are very strong), D is wrong (the positions can move)."
      }
     }
    }
   ],
   "giang": [
    [
     "Now let's explain. Why does a gas fill the whole container?",
     "Bây giờ cùng giải thích. Vì sao chất khí chiếm toàn bộ bình chứa?"
    ],
    [
     "Because the forces are very weak, so the molecules move freely everywhere.",
     "Vì lực liên kết rất yếu nên phân tử chuyển động tự do khắp nơi."
    ],
    [
     "A liquid keeps its volume, but it takes the shape of its container.",
     "Chất lỏng giữ thể tích, nhưng có hình dạng của bình chứa."
    ]
   ],
   "hoiGV": [
    [
     "Pour water from a glass into a bowl. What changes and what does not?",
     "Rót nước từ cốc sang bát: cái gì thay đổi, cái gì không?",
     "The shape changes; the volume stays the same (hình dạng đổi, thể tích không đổi)."
    ],
    [
     "Why is a solid very hard to compress?",
     "Vì sao chất rắn rất khó nén?",
     "Molecules are already very close; repulsion is very strong (phân tử đã rất gần, lực đẩy rất lớn)."
    ]
   ],
   "lenh": [
    [
     "Explain in one sentence, please.",
     "Em giải thích bằng một câu nhé."
    ]
   ],
   "tu": [
    [
     "shape",
     "/ʃeɪp/",
     "hình dạng"
    ],
    [
     "volume",
     "/ˈvɒljuːm/",
     "thể tích"
    ],
    [
     "container",
     "/kənˈteɪnə(r)/",
     "bình chứa"
    ],
    [
     "compress",
     "/kəmˈpres/",
     "nén"
    ]
   ],
   "meo": "Theo PowerPoint KGV, Hoạt động 2 (SGK tr.7) câu a, b, c và slide “Ghi nhớ” (hai đặc điểm của phân tử). Câu trắc nghiệm lấy từ PowerPoint PPTVL 12 (câu 5)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. So sánh cấu trúc của chất rắn, chất lỏng, chất khí",
    "en": "Period 1 · Activity 2.2. Comparing the structure of solids, liquids and gases"
   },
   "tieu": {
    "vi": "Quan sát mô hình phân tử ở ba thể và chuyển động Brown thật",
    "en": "Watch molecules in three states and real Brownian motion"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Cấu trúc của chất và sự chuyển thể (mô phỏng của Góc Lý Tin)",
          "en": "Structure of matter and changes of state (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl12-cau-truc-chat.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; m = 100 g, P = 200 W: nước đá tan hết ở khoảng giây 188",
         "ds": [
          {
           "vi": "Đặt m = 100 g, P = 200 W, tốc độ ×20. Bật bếp, ghi nhiệt độ và thời gian ở đầu và cuối mỗi giai đoạn.",
           "en": "Set m = 100 g, P = 200 W, speed ×20. Switch on and record time and temperature at the start and end of each stage."
          },
          {
           "vi": "Quan sát mô hình phân tử ở thể rắn, lỏng, khí: khoảng cách và chuyển động khác nhau thế nào?",
           "en": "Watch the particle model in solid, liquid and gas: how do spacing and motion differ?"
          },
          {
           "vi": "Đoạn nào nhiệt độ không đổi?",
           "en": "When does the temperature stay the same?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Chuyển động Brown của hạt khói trong không khí (buồng khói)",
          "en": "Brownian motion of smoke particles in a smoke cell"
         },
         "yt": "2Lthk5K3z7A",
         "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Observing Brownian Motion with a Smoke Cell”, tác giả Physics with Simon Poliakoff",
         "ds": [
          {
           "vi": "Các chấm sáng là hạt khói (ánh sáng tán xạ qua kính hiển vi), không phải phân tử không khí.",
           "en": "The bright dots are smoke particles seen through a microscope, not air molecules."
          },
          {
           "vi": "Hỏi trước khi xem: hạt khói sẽ đứng yên, rơi thẳng xuống hay chuyển động hỗn loạn? Vì sao?",
           "en": "Ask before watching: will the smoke particles stay still, fall straight down or move randomly? Why?"
          },
          {
           "vi": "Kết luận: phân tử không khí (không nhìn thấy) va chạm không đều vào hạt khói → giống thí nghiệm Brown với hạt phấn hoa (slide 8).",
           "en": "Conclude: invisible air molecules hit the smoke particles unevenly, just like Brown's pollen grains (slide 8)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Chuyển động Brown của hạt khói trong không khí (buồng khói)",
          "en": "Góc Lý Tin Real experiments: Brownian motion of smoke particles in a smoke cell"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/2Lthk5K3z7A",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video 2Lthk5K3z7A có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check our model with a simulation and a real experiment.",
     "Cùng kiểm chứng mô hình bằng một mô phỏng và một thí nghiệm thật."
    ],
    [
     "In the simulation, click solid, liquid and gas. Watch how far apart the molecules are and how they move.",
     "Trong mô phỏng, bấm rắn, lỏng, khí. Quan sát các phân tử cách nhau bao xa và chuyển động thế nào."
    ],
    [
     "Now heat the water. The molecules move faster, and the temperature goes up.",
     "Bây giờ đun nóng nước. Các phân tử chuyển động nhanh hơn và nhiệt độ tăng."
    ],
    [
     "In the video, the bright dots are smoke particles. Air molecules are too small to see, but they push the smoke particles around.",
     "Trong video, các chấm sáng là hạt khói. Phân tử không khí quá nhỏ để nhìn thấy, nhưng chúng đẩy hạt khói đi khắp nơi."
    ]
   ],
   "hoiGV": [
    [
     "In the simulation, in which state do the molecules only vibrate in place?",
     "Trong mô phỏng, ở thể nào phân tử chỉ dao động tại chỗ?",
     "In the solid state (thể rắn)."
    ],
    [
     "What happens to the molecules when we heat the substance?",
     "Khi đun nóng chất, các phân tử thay đổi thế nào?",
     "They move faster, and the solid can melt or the liquid can boil (chuyển động nhanh hơn, có thể chuyển thể)."
    ],
    [
     "Why do the smoke particles move randomly?",
     "Vì sao hạt khói chuyển động hỗn loạn?",
     "Moving air molecules hit them unevenly from all sides (phân tử khí va chạm không đều từ mọi phía)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the bright dots carefully.",
     "Quan sát kĩ các chấm sáng."
    ]
   ],
   "tu": [
    [
     "smoke cell",
     "/ˈsməʊk sel/",
     "buồng khói"
    ],
    [
     "smoke particle",
     "/sməʊk ˈpɑːtɪkl/",
     "hạt khói"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "thermometer",
     "/θəˈmɒmɪtə(r)/",
     "nhiệt kế"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) để kiểm chứng mô hình động học phân tử (Phụ lục I: dùng mô hình động học phân tử nêu cấu trúc ba thể; năng lực số 5.2.NC1b – phần mềm mô phỏng). Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Video buồng khói là thí nghiệm chuyển động Brown trong chất khí (SGK Hình 1.1–1.2 là hạt phấn hoa trong nước) – cùng bản chất. Không có mạng: dùng sơ đồ slide 8 và slide 10. Thẻ “Phase Changes” của cùng mô phỏng dùng lại ở slide 21. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. So sánh cấu trúc của chất rắn, chất lỏng, chất khí",
    "en": "Period 1 · Activity 2.2. Comparing the structure of solids, liquids and gases"
   },
   "tieu": {
    "vi": "Ví dụ: vì sao bình nhỏ chứa được nhiều oxygen?",
    "en": "Example: how can a small cylinder hold so much oxygen?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Người ta nén 6 m³ khí oxygen (ở điều kiện bình thường) vào một bình thép có dung tích chỉ 40 lít để dùng trong y tế, công nghiệp.",
      "en": "6 m³ of oxygen (at normal conditions) is compressed into a steel cylinder of only 40 litres for use in hospitals and industry."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi đơn vị: 6 m³ = 6 000 lít.",
       "en": "Convert: 6 m³ = 6000 litres."
      },
      {
       "vi": "Thể tích giảm: 6 000 : 40 = **150 lần**.",
       "en": "The volume becomes 6000 ÷ 40 = **150 times** smaller."
      },
      {
       "vi": "Giải thích: ở thể khí, khoảng cách giữa các phân tử rất lớn so với kích thước phân tử, nên có thể ép chúng lại gần nhau. Oxygen trong bình vẫn ở **thể khí**.",
       "en": "Explanation: in a gas, the distance between molecules is very large compared with their size, so we can push them closer together. The oxygen in the cylinder is still a **gas**."
      },
      {
       "vi": "Không thể nén vật rắn như vậy: các phân tử đã ở rất gần nhau, muốn nén thêm phải thắng lực đẩy rất lớn.",
       "en": "We cannot compress a solid like this: its molecules are already very close, and we would have to overcome very strong repulsion."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao chất khí dễ nén còn chất rắn rất khó nén?",
       "en": "Why is a gas easy to compress, but a solid very hard to compress?"
      },
      "chon": [
       {
        "vi": "Vì phân tử khí nhỏ hơn phân tử chất rắn.",
        "en": "Because gas molecules are smaller than solid molecules."
       },
       {
        "vi": "Vì khoảng cách giữa các phân tử khí rất lớn, còn phân tử chất rắn đã ở rất gần nhau.",
        "en": "Because gas molecules are very far apart, while solid molecules are already very close."
       },
       {
        "vi": "Vì phân tử khí đứng yên.",
        "en": "Because gas molecules do not move."
       },
       {
        "vi": "Vì chất rắn không có lực liên kết phân tử.",
        "en": "Because there are no intermolecular forces in a solid."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Khả năng nén phụ thuộc khoảng cách giữa các phân tử, không phụ thuộc kích thước phân tử.",
       "en": "How easily matter is compressed depends on the distance between molecules, not on their size."
      }
     }
    }
   ],
   "giang": [
    [
     "Six cubic metres of oxygen go into a forty-litre cylinder. That is one hundred and fifty times smaller.",
     "Sáu mét khối oxygen được nén vào bình bốn mươi lít, tức nhỏ đi một trăm năm mươi lần."
    ],
    [
     "This is possible because gas molecules are very far apart.",
     "Điều này làm được vì các phân tử khí ở rất xa nhau."
    ]
   ],
   "hoiGV": [
    [
     "How many litres are there in one cubic metre?",
     "Một mét khối bằng bao nhiêu lít?",
     "1000 litres (1 m³ = 1000 L)."
    ],
    [
     "Is the oxygen in a hospital cylinder a liquid or a gas?",
     "Oxygen trong bình ở bệnh viện ở thể lỏng hay khí?",
     "A gas, compressed at high pressure (thể khí, bị nén ở áp suất cao)."
    ]
   ],
   "lenh": [
    [
     "Calculate it on your own first.",
     "Các em tự tính trước."
    ]
   ],
   "tu": [
    [
     "cylinder",
     "/ˈsɪlɪndə(r)/",
     "bình (hình trụ) chứa khí"
    ],
    [
     "litre",
     "/ˈliːtə(r)/",
     "lít"
    ],
    [
     "cubic metre",
     "/ˈkjuːbɪk ˈmiːtə(r)/",
     "mét khối"
    ]
   ],
   "meo": "Số liệu lấy từ câu đúng/sai 2 trong PowerPoint KGV. Chỉ dừng ở so sánh thể tích (150 lần) – quan hệ áp suất – thể tích sẽ học ở Bài 9 (định luật Boyle). Ở nhiệt độ phòng, oxygen không thể hoá lỏng chỉ bằng cách nén (phải làm lạnh dưới khoảng −118 °C), nên bình oxygen y tế chứa khí nén."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. So sánh cấu trúc của chất rắn, chất lỏng, chất khí",
    "en": "Period 1 · Activity 2.2. Comparing the structure of solids, liquids and gases"
   },
   "tieu": {
    "vi": "Mở rộng: lượng chất, mol, số Avogadro",
    "en": "Extension: amount of substance, the mole, the Avogadro constant"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**1 mol** là lượng chất chứa số phân tử (nguyên tử) bằng số nguyên tử có trong 12 g carbon 12.",
       "en": "**1 mole** is the amount of substance that contains as many molecules (atoms) as there are atoms in 12 g of carbon-12."
      },
      {
       "vi": "Số phân tử trong 1 mol: **N_A ≈ 6,02·10²³ mol⁻¹** (số Avogadro).",
       "en": "The number of molecules in 1 mole: **N_A ≈ 6.02 × 10²³ mol⁻¹** (the Avogadro constant)."
      },
      {
       "vi": "Số mol: **n = m / M**; số phân tử: **N = n·N_A**; khối lượng một phân tử: **m₀ = M / N_A** (M là khối lượng mol).",
       "en": "Amount: **n = m / M**; number of molecules: **N = n × N_A**; mass of one molecule: **m₀ = M / N_A** (M is the molar mass)."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Ví dụ",
        "en": "Example"
       },
       {
        "vi": "Lời giải",
        "en": "Solution"
       }
      ],
      "hang": [
       [
        {
         "vi": "Số phân tử H₂O trong 2 g nước (M = 18 g/mol)",
         "en": "Number of H₂O molecules in 2 g of water (M = 18 g/mol)"
        },
        {
         "vi": "n = 2/18 ≈ 0,111 mol → N = 0,111 · 6,02·10²³ ≈ **6,69·10²²** phân tử",
         "en": "n = 2/18 ≈ 0.111 mol → N = 0.111 × 6.02 × 10²³ ≈ **6.69 × 10²²** molecules"
        }
       ],
       [
        {
         "vi": "Số phân tử trong 0,2 kg nước",
         "en": "Number of molecules in 0.2 kg of water"
        },
        {
         "vi": "n = 200/18 ≈ 11,1 mol → N ≈ **6,69·10²⁴** phân tử",
         "en": "n = 200/18 ≈ 11.1 mol → N ≈ **6.69 × 10²⁴** molecules"
        }
       ],
       [
        {
         "vi": "Khối lượng một phân tử H₂ (M = 2 g/mol)",
         "en": "Mass of one H₂ molecule (M = 2 g/mol)"
        },
        {
         "vi": "m₀ = 2 / (6,02·10²³) ≈ **3,32·10⁻²⁴ g**",
         "en": "m₀ = 2 ÷ (6.02 × 10²³) ≈ **3.32 × 10⁻²⁴ g**"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Có bao nhiêu phân tử nước trong 36 g nước? (M = 18 g/mol, N_A = 6,02·10²³ mol⁻¹)",
       "en": "How many water molecules are there in 36 g of water? (M = 18 g/mol, N_A = 6.02 × 10²³ mol⁻¹)"
      },
      "chon": [
       {
        "vi": "6,02·10²³",
        "en": "6.02 × 10²³"
       },
       {
        "vi": "1,20·10²⁴",
        "en": "1.20 × 10²⁴"
       },
       {
        "vi": "3,01·10²³",
        "en": "3.01 × 10²³"
       },
       {
        "vi": "2,17·10²⁵",
        "en": "2.17 × 10²⁵"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "n = 36/18 = 2 mol → N = 2 · 6,02·10²³ = 1,204·10²⁴ ≈ 1,20·10²⁴.",
       "en": "n = 36/18 = 2 mol → N = 2 × 6.02 × 10²³ = 1.204 × 10²⁴ ≈ 1.20 × 10²⁴."
      }
     }
    }
   ],
   "giang": [
    [
     "This is an extension. One mole contains about six point oh two times ten to the twenty-three particles.",
     "Đây là phần mở rộng. Một mol chứa khoảng 6,02 nhân 10 mũ 23 hạt."
    ],
    [
     "To find the number of molecules, divide the mass by the molar mass, then multiply by the Avogadro constant.",
     "Muốn tìm số phân tử, lấy khối lượng chia khối lượng mol, rồi nhân với số Avogadro."
    ]
   ],
   "hoiGV": [
    [
     "What is the molar mass of water?",
     "Khối lượng mol của nước là bao nhiêu?",
     "18 g/mol (2·1 + 16)."
    ],
    [
     "Is a molecule heavy or light? Look at the mass of one H₂ molecule.",
     "Phân tử nặng hay nhẹ? Nhìn khối lượng một phân tử H₂.",
     "Extremely light: about 3.32 × 10⁻²⁴ g (cực kì nhẹ)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator.",
     "Dùng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "mole",
     "/məʊl/",
     "mol"
    ],
    [
     "Avogadro constant",
     "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/",
     "số Avogadro"
    ],
    [
     "molar mass",
     "/ˈməʊlə mæs/",
     "khối lượng mol"
    ]
   ],
   "meo": "Phần thêm theo PowerPoint PPTVL 12 (mục III “Lượng chất, mol của chất – mở rộng” và các câu đúng/sai, trả lời ngắn). Không thuộc yêu cầu cần đạt Bài 1 trong Phụ lục I; đề luyện tập Bài 1 trên trang (de/vl12-bai01) có 2 câu trả lời ngắn dùng N_A nên có thể dạy nhanh hoặc giao tự học. Các số đã tính lại; tệp PPTVL ghi N_A bị lỗi chữ (“6,022.2023”). Không khí (22 % O₂, 78 % N₂ theo khối lượng), 1 kg: n = 220/32 + 780/28 ≈ 34,7 mol → N ≈ 2,09·10²⁵ phân tử."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "III. Sự chuyển thể",
    "en": "III. Changes of state"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai01/chuyen-the.svg",
        "w": 640,
        "h": 400,
        "alt": "Sơ đồ ba thể rắn, lỏng, khí với sáu mũi tên chuyển thể; mũi tên đỏ: nhận nhiệt, mũi tên xanh: toả nhiệt",
        "chu": {
         "vi": "Sơ đồ các hình thức chuyển thể (Hình 1.4 SGK).",
         "en": "The changes of state (Figure 1.4 in the textbook)."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Quá trình",
           "en": "Process"
          },
          {
           "vi": "Từ → sang",
           "en": "From → to"
          }
         ],
         "hang": [
          [
           {
            "vi": "Nóng chảy",
            "en": "Melting"
           },
           {
            "vi": "rắn → lỏng",
            "en": "solid → liquid"
           }
          ],
          [
           {
            "vi": "Đông đặc",
            "en": "Freezing (solidification)"
           },
           {
            "vi": "lỏng → rắn",
            "en": "liquid → solid"
           }
          ],
          [
           {
            "vi": "Hoá hơi",
            "en": "Vaporization"
           },
           {
            "vi": "lỏng → khí",
            "en": "liquid → gas"
           }
          ],
          [
           {
            "vi": "Ngưng tụ",
            "en": "Condensation"
           },
           {
            "vi": "khí → lỏng",
            "en": "gas → liquid"
           }
          ],
          [
           {
            "vi": "Thăng hoa",
            "en": "Sublimation"
           },
           {
            "vi": "rắn → khí",
            "en": "solid → gas"
           }
          ],
          [
           {
            "vi": "Ngưng kết",
            "en": "Deposition"
           },
           {
            "vi": "khí → rắn",
            "en": "gas → solid"
           }
          ]
         ]
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Băng phiến (long não) để trong tủ quần áo nhỏ dần mà không thấy chảy lỏng. Đó là sự",
       "en": "Mothballs in a wardrobe slowly get smaller without becoming liquid. This is"
      },
      "chon": [
       {
        "vi": "nóng chảy.",
        "en": "melting."
       },
       {
        "vi": "bay hơi.",
        "en": "evaporation."
       },
       {
        "vi": "thăng hoa.",
        "en": "sublimation."
       },
       {
        "vi": "ngưng kết.",
        "en": "deposition."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Chất chuyển thẳng từ thể rắn sang thể khí: sự thăng hoa.",
       "en": "The substance changes directly from solid to gas: sublimation."
      }
     }
    }
   ],
   "giang": [
    [
     "Substances can change from one state to another. There are six changes of state.",
     "Các chất có thể chuyển từ thể này sang thể khác. Có sáu hình thức chuyển thể."
    ],
    [
     "Red arrows need heat: melting, vaporization and sublimation.",
     "Mũi tên đỏ cần nhận nhiệt: nóng chảy, hoá hơi, thăng hoa."
    ],
    [
     "Blue arrows give out heat: freezing, condensation and deposition.",
     "Mũi tên xanh toả nhiệt: đông đặc, ngưng tụ, ngưng kết."
    ]
   ],
   "hoiGV": [
    [
     "Dew forms on leaves in the early morning. Which change of state is it?",
     "Sương đọng trên lá buổi sáng sớm là hình thức chuyển thể nào?",
     "Condensation (sự ngưng tụ)."
    ],
    [
     "Frost on the window of a freezer: which change of state?",
     "Tuyết bám thành lớp trong ngăn đá tủ lạnh?",
     "Deposition, gas → solid (sự ngưng kết)."
    ]
   ],
   "lenh": [
    [
     "Read the six processes aloud, please.",
     "Các em đọc to sáu quá trình."
    ]
   ],
   "tu": [
    [
     "melting",
     "/ˈmeltɪŋ/",
     "sự nóng chảy"
    ],
    [
     "freezing",
     "/ˈfriːzɪŋ/",
     "sự đông đặc"
    ],
    [
     "condensation",
     "/ˌkɒndenˈseɪʃn/",
     "sự ngưng tụ"
    ],
    [
     "sublimation",
     "/ˌsʌblɪˈmeɪʃn/",
     "sự thăng hoa"
    ],
    [
     "deposition",
     "/ˌdepəˈzɪʃn/",
     "sự ngưng kết"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, mục III.1 và Hình 1.4; bộ PPTVL 12 có bảng các quá trình kèm điều kiện nhiệt độ (bảng đó ghi “Hoá hơi: nhiệt độ thấp hơn nhiệt độ sôi” – thực ra là sự bay hơi, nên không chép). Hình dùng lại từ trang bài học (bai/hinh)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "Dùng mô hình động học phân tử giải thích sự hoá hơi",
    "en": "Using the kinetic molecular model to explain vaporization"
   },
   "khoi": [
    {
     "p": {
      "vi": "Phân tử va chạm, truyền năng lượng cho nhau. Càng nhận nhiều năng lượng, phân tử chuyển động càng nhanh, khoảng cách trung bình càng tăng, lực liên kết càng yếu.",
      "en": "Molecules collide and pass energy to each other. The more energy they get, the faster they move, the larger the average distance between them, and the weaker the forces."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiêu chí",
        "en": "Feature"
       },
       {
        "vi": "Sự bay hơi",
        "en": "Evaporation"
       },
       {
        "vi": "Sự sôi",
        "en": "Boiling"
       }
      ],
      "hang": [
       [
        {
         "vi": "Xảy ra ở đâu?",
         "en": "Where?"
        },
        {
         "vi": "Ở mặt thoáng chất lỏng",
         "en": "At the surface of the liquid"
        },
        {
         "vi": "Đồng thời ở bên trong và trên mặt thoáng",
         "en": "Inside the liquid and at its surface"
        }
       ],
       [
        {
         "vi": "Nhiệt độ",
         "en": "Temperature"
        },
        {
         "vi": "Ở mọi nhiệt độ",
         "en": "At any temperature"
        },
        {
         "vi": "Ở nhiệt độ sôi; trong khi sôi nhiệt độ không đổi",
         "en": "At the boiling point; it stays constant while boiling"
        }
       ],
       [
        {
         "vi": "Phụ thuộc",
         "en": "Depends on"
        },
        {
         "vi": "Nhiệt độ, diện tích mặt thoáng, gió, độ ẩm không khí, loại chất lỏng",
         "en": "Temperature, surface area, wind, humidity, the kind of liquid"
        },
        {
         "vi": "Áp suất trên mặt thoáng, loại chất lỏng",
         "en": "Pressure above the surface, the kind of liquid"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Bay hơi:** các phân tử gần mặt thoáng có năng lượng đủ lớn thắng được lực liên kết của các phân tử khác và thoát ra ngoài, trở thành phân tử khí (hơi).",
      "en": "**Evaporation:** molecules near the surface with enough energy overcome the attractive forces of the other molecules and escape; they become gas (vapour) molecules."
     }
    }
   ],
   "giang": [
    [
     "Vaporization has two forms: evaporation and boiling.",
     "Sự hoá hơi có hai hình thức: bay hơi và sôi."
    ],
    [
     "Evaporation happens only at the surface, at any temperature.",
     "Bay hơi chỉ xảy ra ở mặt thoáng, ở mọi nhiệt độ."
    ],
    [
     "Boiling happens inside the liquid and at the surface, at the boiling point.",
     "Sự sôi xảy ra cả bên trong và trên mặt thoáng, ở nhiệt độ sôi."
    ],
    [
     "Fast molecules near the surface can escape. That is evaporation.",
     "Các phân tử nhanh ở gần mặt thoáng có thể thoát ra. Đó là sự bay hơi."
    ]
   ],
   "hoiGV": [
    [
     "Why do wet clothes dry faster on a sunny, windy day?",
     "Vì sao quần áo ướt khô nhanh hơn vào ngày nắng, có gió?",
     "Higher temperature and wind make evaporation faster (nhiệt độ cao và có gió làm bay hơi nhanh)."
    ],
    [
     "Why do people spread salt water in wide, shallow fields to make salt?",
     "Vì sao làm muối người ta dẫn nước biển vào ruộng rộng và nông?",
     "A large surface area makes water evaporate faster (diện tích mặt thoáng lớn)."
    ]
   ],
   "lenh": [
    [
     "Compare evaporation and boiling in your notebook.",
     "So sánh bay hơi và sôi vào vở."
    ]
   ],
   "tu": [
    [
     "evaporation",
     "/ɪˌvæpəˈreɪʃn/",
     "sự bay hơi"
    ],
    [
     "boiling",
     "/ˈbɔɪlɪŋ/",
     "sự sôi"
    ],
    [
     "surface",
     "/ˈsɜːfɪs/",
     "mặt thoáng, bề mặt"
    ],
    [
     "humidity",
     "/hjuːˈmɪdəti/",
     "độ ẩm"
    ],
    [
     "escape",
     "/ɪˈskeɪp/",
     "thoát ra"
    ]
   ],
   "meo": "Theo PowerPoint KGV, mục III.2a (sự hoá hơi – hai hình thức) và PowerPoint PPTVL 12 (bảng so sánh bay hơi – sôi, các yếu tố ảnh hưởng, ứng dụng làm muối)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "Vì sao khi bay hơi, nhiệt độ chất lỏng giảm?",
    "en": "Why does a liquid cool down when it evaporates?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Phân tử thoát ra ngoài là những phân tử có năng lượng lớn hơn các phân tử còn lại.",
       "en": "The molecules that escape have more energy than the ones left behind."
      },
      {
       "vi": "→ Động năng trung bình của các phân tử còn lại giảm → nhiệt độ chất lỏng giảm.",
       "en": "→ The average kinetic energy of the remaining molecules falls → the temperature of the liquid falls."
      },
      {
       "vi": "Ví dụ: ra mồ hôi rồi gặp gió thấy mát; nước trong chum, vại đất (thấm ra mặt ngoài và bay hơi) mát hơn.",
       "en": "Examples: sweaty skin feels cool in the wind; water in a clay jar (it seeps out and evaporates) stays cooler."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào sau đây là **sai**?",
       "en": "Which statement is **false**?"
      },
      "chon": [
       {
        "vi": "Sự bay hơi là sự hoá hơi xảy ra ở mặt thoáng của chất lỏng.",
        "en": "Evaporation is vaporization at the surface of a liquid."
       },
       {
        "vi": "Sự sôi là sự hoá hơi xảy ra cả ở mặt thoáng và trong lòng chất lỏng.",
        "en": "Boiling is vaporization both at the surface and inside the liquid."
       },
       {
        "vi": "Sự bay hơi phụ thuộc nhiệt độ, diện tích mặt thoáng, áp suất và bản chất chất lỏng.",
        "en": "Evaporation depends on temperature, surface area, pressure and the kind of liquid."
       },
       {
        "vi": "Nhiệt độ sôi phụ thuộc diện tích mặt thoáng của chất lỏng.",
        "en": "The boiling point depends on the surface area of the liquid."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Nhiệt độ sôi phụ thuộc áp suất trên mặt thoáng và bản chất chất lỏng, không phụ thuộc diện tích mặt thoáng.",
       "en": "The boiling point depends on the pressure above the surface and the kind of liquid, not on the surface area."
      }
     }
    }
   ],
   "giang": [
    [
     "When a liquid evaporates, the fastest molecules leave.",
     "Khi chất lỏng bay hơi, các phân tử nhanh nhất thoát ra."
    ],
    [
     "The molecules that stay are slower on average, so the liquid becomes cooler.",
     "Các phân tử còn lại chậm hơn về trung bình, nên chất lỏng nguội đi."
    ],
    [
     "That is why you feel cool when the wind blows on your wet skin.",
     "Vì thế khi gió thổi vào da ướt mồ hôi, ta thấy mát."
    ]
   ],
   "hoiGV": [
    [
     "Why do we feel cold when we come out of a swimming pool?",
     "Vì sao vừa lên khỏi bể bơi ta thấy lạnh?",
     "Water on the skin evaporates and takes energy from the body (nước trên da bay hơi, lấy nhiệt của cơ thể)."
    ]
   ],
   "lenh": [
    [
     "Put a drop of water on the back of your hand and blow on it.",
     "Nhỏ một giọt nước lên mu bàn tay rồi thổi."
    ]
   ],
   "tu": [
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ],
    [
     "average",
     "/ˈævərɪdʒ/",
     "trung bình"
    ],
    [
     "sweat",
     "/swet/",
     "mồ hôi"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Câu hỏi (SGK tr.8)”; câu trắc nghiệm từ PowerPoint PPTVL 12 (câu 9 phần Sự chuyển thể). Thí nghiệm nhanh: nhỏ cồn hoặc nước lên mu bàn tay rồi thổi – học sinh tự cảm nhận."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "Sự sôi của nước",
    "en": "Boiling water"
   },
   "khoi": [
    {
     "hinh": "vl12-bai01/do-thi-dun-soi.svg",
     "w": 720,
     "h": 390,
     "alt": "Đồ thị nhiệt độ theo thời gian: nhiệt độ nước tăng từ 20 °C lên 100 °C rồi nằm ngang ở 100 °C khi sôi",
     "chu": {
      "vi": "Sự thay đổi nhiệt độ của nước khi được đun sôi (sơ đồ, tương tự Hình 1.5 SGK).",
      "en": "How the temperature of water changes as it is heated to boiling (diagram, like Figure 1.5 in the textbook)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Hoạt động 1:** Nhiệt độ của nước tăng dần từ 20 °C đến 100 °C; sau đó nước sôi và nhiệt độ **không đổi**.",
       "en": "**Activity 1:** The temperature of the water rises from 20 °C to 100 °C; then the water boils and its temperature **stays constant**."
      },
      {
       "vi": "Khi sôi, các bọt chứa hơi nước (và không khí) nổi lên từ trong lòng nước, to dần, vỡ ở mặt thoáng.",
       "en": "While boiling, bubbles of vapour (and air) rise from inside the water, grow bigger and burst at the surface."
      },
      {
       "vi": "**Hoạt động 2:** Khi đang sôi, nhiệt độ không đổi nên động năng trung bình của phân tử **không tăng**. Năng lượng nhận được dùng để phá vỡ liên kết giữa các phân tử (làm tăng thế năng tương tác), chuyển chúng thành phân tử hơi.",
       "en": "**Activity 2:** While water boils, its temperature is constant, so the average kinetic energy of the molecules does **not** increase. The energy is used to break the bonds between molecules (it increases their potential energy) and turn them into vapour molecules."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the graph. The temperature rises from twenty to one hundred degrees Celsius.",
     "Nhìn đồ thị. Nhiệt độ tăng từ hai mươi lên một trăm độ C."
    ],
    [
     "Then the line is flat. The water is boiling, and the temperature does not change.",
     "Sau đó đồ thị nằm ngang. Nước đang sôi và nhiệt độ không đổi."
    ],
    [
     "The heat is still going in. It is used to pull the molecules apart, not to make them faster.",
     "Nhiệt vẫn được cung cấp. Nó dùng để tách các phân tử ra xa nhau, không làm chúng nhanh hơn."
    ]
   ],
   "hoiGV": [
    [
     "What is the temperature of the water while it is boiling?",
     "Khi đang sôi, nhiệt độ của nước là bao nhiêu?",
     "100 °C at standard pressure (100 °C ở áp suất tiêu chuẩn)."
    ],
    [
     "If we turn the heat up while the water is boiling, does its temperature rise?",
     "Đang sôi mà vặn lửa to hơn thì nhiệt độ nước có tăng không?",
     "No; it boils faster, but stays at 100 °C (không, chỉ sôi mạnh hơn)."
    ]
   ],
   "lenh": [
    [
     "Describe the graph in two sentences.",
     "Mô tả đồ thị bằng hai câu."
    ]
   ],
   "tu": [
    [
     "boiling point",
     "/ˈbɔɪlɪŋ pɔɪnt/",
     "nhiệt độ sôi"
    ],
    [
     "bubble",
     "/ˈbʌbl/",
     "bọt, bong bóng"
    ],
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ],
    [
     "constant",
     "/ˈkɒnstənt/",
     "không đổi"
    ]
   ],
   "meo": "Theo PowerPoint KGV, Hoạt động 1 và 2 (SGK tr.8). Lưu ý: KGV trả lời Hoạt động 2 là “CÓ” (năng lượng chuyển hoá thành động năng), nhưng thẻ Domino (10) của chính bộ KGV ghi “chuyển hoá thành thế năng tương tác”; slide theo cách giải thích thứ hai (nhiệt độ không đổi ⇒ động năng trung bình không đổi). Thầy đối chiếu SGV nếu cần. Nội năng (động năng + thế năng phân tử) sẽ học ở Bài 2."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "Giải thích sự nóng chảy của chất rắn kết tinh",
    "en": "Explaining the melting of crystalline solids"
   },
   "khoi": [
    {
     "hinh": "vl12-bai01/do-thi-nong-chay.svg",
     "w": 720,
     "h": 390,
     "alt": "Đồ thị nóng chảy: đoạn AB nhiệt độ chất rắn tăng, đoạn BC nằm ngang ở nhiệt độ nóng chảy t_c, đoạn CD nhiệt độ chất lỏng tăng",
     "chu": {
      "vi": "Quá trình nóng chảy của chất rắn kết tinh (sơ đồ, tương tự Hình 1.7 SGK).",
      "en": "The melting of a crystalline solid (diagram, like Figure 1.7 in the textbook)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Hoạt động 1:** Khi đun nóng, phân tử chất rắn kết tinh dao động mạnh lên, lực liên kết yếu đi, mạng tinh thể bị phá vỡ → chất rắn chuyển thành chất lỏng.",
       "en": "**Activity 1:** When heated, the molecules of a crystalline solid vibrate more strongly, the forces become weaker, the crystal lattice breaks down → the solid becomes a liquid."
      },
      {
       "vi": "**Hoạt động 2a:** AB – nhiệt độ chất rắn tăng dần; BC – đạt nhiệt độ nóng chảy t_c, chất rắn nóng chảy, nhiệt độ **không đổi**; CD – đã thành chất lỏng hoàn toàn, nhiệt độ lại tăng.",
       "en": "**Activity 2a:** AB – the solid warms up; BC – at the melting point t_c the solid melts and the temperature **stays constant**; CD – it is all liquid, and the temperature rises again."
      },
      {
       "vi": "**Hoạt động 2b:** Đang nóng chảy, năng lượng nhận được dùng để phá vỡ mạng tinh thể (thắng lực liên kết), không làm tăng nhiệt độ.",
       "en": "**Activity 2b:** During melting, the energy received is used to break the crystal lattice (to overcome the forces), not to raise the temperature."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đun nóng một miếng kẽm. Trong thời gian kẽm đang nóng chảy, nhiệt độ của nó",
       "en": "A piece of zinc is heated. While the zinc is melting, its temperature"
      },
      "chon": [
       {
        "vi": "giảm dần.",
        "en": "falls."
       },
       {
        "vi": "lúc tăng lúc giảm.",
        "en": "goes up and down."
       },
       {
        "vi": "không thay đổi.",
        "en": "does not change."
       },
       {
        "vi": "tiếp tục tăng.",
        "en": "keeps rising."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Kẽm là chất rắn kết tinh: nóng chảy ở nhiệt độ xác định, nhiệt độ không đổi trong suốt quá trình nóng chảy.",
       "en": "Zinc is a crystalline solid: it melts at a definite temperature, which stays constant during melting."
      }
     }
    }
   ],
   "giang": [
    [
     "When we heat a crystalline solid, its molecules vibrate more and more strongly.",
     "Khi đun nóng chất rắn kết tinh, các phân tử dao động ngày càng mạnh."
    ],
    [
     "At the melting point, the crystal lattice breaks down. The temperature stays the same until all the solid has melted.",
     "Ở nhiệt độ nóng chảy, mạng tinh thể bị phá vỡ. Nhiệt độ giữ nguyên cho đến khi chất rắn tan hết."
    ],
    [
     "Then the liquid warms up again.",
     "Sau đó chất lỏng lại nóng lên."
    ]
   ],
   "hoiGV": [
    [
     "What is the melting point of ice at standard pressure?",
     "Nhiệt độ nóng chảy của nước đá ở áp suất tiêu chuẩn là bao nhiêu?",
     "0 °C."
    ],
    [
     "Along BC, is the substance solid, liquid or both?",
     "Trên đoạn BC, chất ở thể rắn, lỏng hay cả hai?",
     "Both: solid and liquid together (cả rắn và lỏng)."
    ]
   ],
   "lenh": [
    [
     "Name each part of the graph: AB, BC, CD.",
     "Gọi tên từng đoạn đồ thị: AB, BC, CD."
    ]
   ],
   "tu": [
    [
     "crystalline solid",
     "/ˈkrɪstəlaɪn ˈsɒlɪd/",
     "chất rắn kết tinh"
    ],
    [
     "crystal lattice",
     "/ˈkrɪstl ˈlætɪs/",
     "mạng tinh thể"
    ],
    [
     "melting point",
     "/ˈmeltɪŋ pɔɪnt/",
     "nhiệt độ nóng chảy"
    ]
   ],
   "meo": "Theo PowerPoint KGV, mục III.2b – Hoạt động 1, 2 (SGK tr.9); câu trắc nghiệm từ PowerPoint PPTVL 12 (câu 10, đã sửa câu dẫn “mềm ra và nóng chảy dần” cho đúng với chất rắn kết tinh). Kí hiệu t_c (nhiệt độ nóng chảy) theo PowerPoint KGV."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "Chất rắn kết tinh và chất rắn vô định hình",
    "en": "Crystalline solids and amorphous solids"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiêu chí",
        "en": "Feature"
       },
       {
        "vi": "Chất rắn kết tinh",
        "en": "Crystalline solid"
       },
       {
        "vi": "Chất rắn vô định hình",
        "en": "Amorphous solid"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cấu trúc",
         "en": "Structure"
        },
        {
         "vi": "Có mạng tinh thể (sắp xếp tuần hoàn trong không gian)",
         "en": "Has a crystal lattice (a regular, repeating pattern)"
        },
        {
         "vi": "Không có cấu trúc tinh thể",
         "en": "No crystal structure"
        }
       ],
       [
        {
         "vi": "Nhiệt độ nóng chảy",
         "en": "Melting point"
        },
        {
         "vi": "Xác định",
         "en": "Definite"
        },
        {
         "vi": "Không xác định: mềm dần rồi lỏng dần, nhiệt độ tăng liên tục",
         "en": "Not definite: it softens slowly, and the temperature keeps rising"
        }
       ],
       [
        {
         "vi": "Ví dụ",
         "en": "Examples"
        },
        {
         "vi": "Muối ăn, thạch anh, kim cương, kim loại, nước đá",
         "en": "Salt, quartz, diamond, metals, ice"
        },
        {
         "vi": "Thuỷ tinh, nhựa đường, cao su, nhiều loại chất dẻo (nhựa)",
         "en": "Glass, asphalt, rubber, many plastics"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nhóm nào gồm toàn chất rắn kết tinh?",
       "en": "Which group contains only crystalline solids?"
      },
      "chon": [
       {
        "vi": "Muối ăn, thạch anh, kim cương.",
        "en": "Salt, quartz, diamond."
       },
       {
        "vi": "Muối ăn, thạch anh, cao su.",
        "en": "Salt, quartz, rubber."
       },
       {
        "vi": "Kim loại, lưu huỳnh, nhựa đường.",
        "en": "Metal, sulfur, asphalt."
       },
       {
        "vi": "Chì, kim cương, thuỷ tinh.",
        "en": "Lead, diamond, glass."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cao su, nhựa đường, thuỷ tinh là chất rắn vô định hình.",
       "en": "Rubber, asphalt and glass are amorphous solids."
      }
     }
    }
   ],
   "giang": [
    [
     "There are two kinds of solids: crystalline and amorphous.",
     "Có hai loại chất rắn: kết tinh và vô định hình."
    ],
    [
     "A crystalline solid, like salt or ice, melts at a definite temperature.",
     "Chất rắn kết tinh như muối, nước đá nóng chảy ở một nhiệt độ xác định."
    ],
    [
     "An amorphous solid, like glass or asphalt, gets softer and softer when heated. It has no definite melting point.",
     "Chất rắn vô định hình như thuỷ tinh, nhựa đường mềm dần khi bị đun nóng. Nó không có nhiệt độ nóng chảy xác định."
    ]
   ],
   "hoiGV": [
    [
     "Is glass crystalline or amorphous? How do you know?",
     "Thuỷ tinh là chất kết tinh hay vô định hình? Vì sao em biết?",
     "Amorphous: when heated it softens slowly, so glassblowers can shape it; it has no definite melting point (vô định hình: mềm dần khi nung, thợ thổi thuỷ tinh tạo hình được)."
    ],
    [
     "Why does asphalt on the road get soft on a very hot day?",
     "Vì sao ngày nắng gắt nhựa đường mềm ra?",
     "It is amorphous: it softens gradually as its temperature rises, with no definite melting point (vô định hình, mềm dần khi nhiệt độ tăng)."
    ]
   ],
   "lenh": [
    [
     "Sort these things into two groups.",
     "Xếp các vật sau thành hai nhóm."
    ]
   ],
   "tu": [
    [
     "amorphous",
     "/əˈmɔːfəs/",
     "vô định hình"
    ],
    [
     "quartz",
     "/kwɔːts/",
     "thạch anh"
    ],
    [
     "asphalt",
     "/ˈæsfælt/",
     "nhựa đường"
    ],
    [
     "rubber",
     "/ˈrʌbə(r)/",
     "cao su"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12 (mục “Sự nóng chảy của chất rắn kết tinh / vô định hình”, câu trắc nghiệm 2, 3, 5); KGV có video “chất rắn kết tinh và chất rắn vô định hình” → thay bằng bảng. Tệp PPTVL ghi nhầm “Ví dụ về chất rắn kết tinh: thuỷ tinh, nhựa đường…” – đã sửa thành vô định hình. Rà soát 13/12/2026: bỏ ví dụ sô-cô-la (PowerPoint xếp vào vô định hình, nhưng sô-cô-la chứa bơ ca cao kết tinh nên không chính xác); ghi “nhiều loại chất dẻo” vì có chất dẻo bán kết tinh (như PE)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "Hoạt động số: tìm và dùng mô phỏng phân tử",
    "en": "Digital task: find and use a molecule simulation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bước 1 – Tìm kiếm (1.1.NC1b):** gõ từ khoá tiếng Anh “states of matter simulation”, “Brownian motion simulation”. Lọc nguồn: ưu tiên trang của trường đại học, tổ chức giáo dục (ví dụ mô phỏng PhET “States of Matter: Basics” của Đại học Colorado); xem ai làm, có quảng cáo hay đòi cài ứng dụng lạ không.",
       "en": "**Step 1 – Search (1.1.NC1b):** type English keywords: “states of matter simulation”, “Brownian motion simulation”. Filter the results: choose sites of universities or education groups (e.g. the PhET simulation “States of Matter: Basics” from the University of Colorado); check who made it, and avoid ads or strange apps."
      },
      {
       "vi": "**Bước 2 – Dùng mô phỏng (5.2.NC1b):** chọn nước; bắt đầu ở thể rắn, bấm đun nóng từ từ; quan sát khoảng cách, cách chuyển động, độ trật tự của phân tử khi chuyển sang lỏng, khí; rồi làm lạnh.",
       "en": "**Step 2 – Use it (5.2.NC1b):** choose water; start with the solid and heat it slowly; watch the distance, the motion and the order of the molecules as it becomes a liquid and a gas; then cool it."
      },
      {
       "vi": "**Bước 3 – Đánh giá mô hình (NLc):** đối chiếu với ba nội dung của mô hình động học phân tử: phân tử luôn chuyển động? nóng hơn thì nhanh hơn? thể rắn chỉ dao động? thể khí tràn khắp bình? Ghi một điểm hình vẽ **chưa giống thực tế** (ví dụ: phân tử vẽ thành quả bóng, số phân tử rất ít, chuyển động bị làm chậm).",
       "en": "**Step 3 – Judge the model (NLc):** compare it with the three ideas of the kinetic molecular model: do molecules always move? faster when hotter? only vibrate in a solid? spread through the container in a gas? Write one way the picture is **not like reality** (e.g. molecules drawn as balls, very few molecules, slowed-down motion)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Không có mạng: dùng hai sơ đồ của bài (chuyển động Brown, cấu trúc ba thể) hoặc cho học sinh đóng vai “phân tử” trên sân trường: đứng sát, chỉ rung tại chỗ (rắn) → đi chen nhau (lỏng) → chạy tự do (khí).",
      "en": "No internet? Use the two diagrams in this lesson, or let students act as “molecules” in the schoolyard: stand close and only shake in place (solid) → move around each other (liquid) → run freely (gas)."
     }
    }
   ],
   "giang": [
    [
     "Now we practise digital skills. First, search for a simulation with English keywords.",
     "Bây giờ rèn năng lực số. Trước hết, tìm mô phỏng bằng từ khoá tiếng Anh."
    ],
    [
     "Choose a reliable site, for example a university site. Don't install strange apps.",
     "Chọn trang đáng tin cậy, ví dụ trang của trường đại học. Không cài ứng dụng lạ."
    ],
    [
     "Heat the solid slowly and watch the molecules. Then check the picture against our model.",
     "Đun nóng chất rắn từ từ và quan sát phân tử. Sau đó đối chiếu hình ảnh với mô hình của ta."
    ]
   ],
   "hoiGV": [
    [
     "How do you know a website is reliable?",
     "Làm sao biết một trang web đáng tin cậy?",
     "It is made by a university or an education group, shows the author, has no strange ads (do trường đại học/tổ chức giáo dục làm, rõ tác giả…)."
    ],
    [
     "Is the simulation exactly like real molecules? Why not?",
     "Mô phỏng có giống hệt phân tử thật không? Vì sao?",
     "No. It is a simplified model: few molecules, drawn as balls, slowed down (không, đó là mô hình đơn giản hoá)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs: one searches, one writes down the sources.",
     "Làm theo cặp: một bạn tìm, một bạn ghi lại nguồn."
    ],
    [
     "Take a screenshot of each state.",
     "Chụp màn hình mỗi thể."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ],
    [
     "screenshot",
     "/ˈskriːnʃɒt/",
     "ảnh chụp màn hình"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.1.NC1b, 5.2.NC1b và NLc (Phụ lục I/III). Học sinh tự tìm theo từ khoá (đây chính là kĩ năng 1.1); nếu không tìm được, dùng mô phỏng PhET đã giới thiệu ở slide 12 (thẻ “Phase Changes” để đun nóng, làm lạnh). Mô phỏng PhET là phần mềm tính theo định luật vật lí, không phải AI – nên nói rõ để học sinh phân biệt (xem slide sau). Nếu thiếu thời gian: làm bước 1–2 ở nhà, nộp ảnh chụp màn hình kèm nhận xét bước 3."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Giải thích sự nóng chảy và sự hoá hơi",
    "en": "Period 1 · Activity 2.3. Explaining melting and evaporation"
   },
   "tieu": {
    "vi": "Một hệ thống mô phỏng chuyển thể hoạt động thế nào?",
    "en": "How does a change-of-state simulation work?"
   },
   "khoi": [
    {
     "hinh": "vl12-bai01/he-thong-mo-phong.svg",
     "w": 900,
     "h": 340,
     "alt": "Sơ đồ khối: đầu vào (nhiệt độ, áp suất, chất) → thuật toán (lực, va chạm, cập nhật vị trí và vận tốc sau mỗi bước thời gian, lặp lại) → đầu ra (hình 3D, thể rắn lỏng khí); mũi tên kiểm chứng với mô hình động học phân tử",
     "chu": {
      "vi": "Cấu trúc tổng thể của một hệ thống mô phỏng vật lí (NLd).",
      "en": "The overall structure of a physics simulation system (NLd)."
     }
    },
    {
     "ds": [
      {
       "vi": "Máy tính lưu **vị trí** và **vận tốc** của từng phân tử; sau mỗi bước thời gian rất ngắn, tính lực và va chạm rồi cập nhật → hình ảnh chuyển động nhiệt hỗn loạn (NLc).",
       "en": "The computer stores the **position** and **velocity** of every molecule; after each very short time step it works out the forces and collisions and updates them → a picture of random thermal motion (NLc)."
      },
      {
       "vi": "**AI** có thể học từ rất nhiều kết quả mô phỏng như vậy để **dự báo nhanh** chất ở thể nào khi biết nhiệt độ, áp suất; hoặc giúp tạo hình 3D. Kết quả của AI vẫn phải được kiểm chứng bằng vật lí.",
       "en": "**AI** can learn from many results of such simulations to **quickly predict** the state of a substance from its temperature and pressure, or help make 3D pictures. AI results must still be checked with physics."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một chatbot AI trả lời: “Trong chất rắn, các phân tử đứng yên hoàn toàn.” Em đánh giá câu trả lời này thế nào?",
       "en": "An AI chatbot says: “In a solid, the molecules do not move at all.” What do you think of this answer?"
      },
      "chon": [
       {
        "vi": "Đúng, vì chất rắn có hình dạng riêng.",
        "en": "Correct, because a solid has its own shape."
       },
       {
        "vi": "Sai, vì phân tử chất rắn luôn dao động quanh vị trí cân bằng.",
        "en": "Wrong, because the molecules of a solid always vibrate about their equilibrium positions."
       },
       {
        "vi": "Đúng, vì AI luôn chính xác.",
        "en": "Correct, because AI is always right."
       },
       {
        "vi": "Không kiểm tra được.",
        "en": "We cannot check it."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Theo mô hình động học phân tử, phân tử chuyển động không ngừng; ở thể rắn chúng dao động quanh vị trí cân bằng cố định. Luôn kiểm chứng câu trả lời của AI bằng kiến thức và nguồn tin cậy.",
       "en": "In the kinetic molecular model, molecules never stop moving; in a solid they vibrate about fixed positions. Always check AI answers with your knowledge and reliable sources."
      }
     }
    }
   ],
   "giang": [
    [
     "A simulation has three parts: input, algorithm and output.",
     "Một hệ thống mô phỏng có ba phần: đầu vào, thuật toán, đầu ra."
    ],
    [
     "The input is the temperature, the pressure and the substance. The algorithm moves every molecule a tiny step, again and again.",
     "Đầu vào là nhiệt độ, áp suất và chất. Thuật toán dịch chuyển từng phân tử một bước rất nhỏ, lặp đi lặp lại."
    ],
    [
     "The output is a picture: solid, liquid or gas. People must check that the picture fits the model.",
     "Đầu ra là hình ảnh: rắn, lỏng hay khí. Con người phải kiểm tra hình ảnh có khớp với mô hình không."
    ]
   ],
   "hoiGV": [
    [
     "What happens in the simulation if we raise the input temperature?",
     "Nếu tăng nhiệt độ đầu vào, mô phỏng thay đổi thế nào?",
     "Molecules move faster; the solid may melt or the liquid may boil (phân tử nhanh hơn, có thể chuyển thể)."
    ],
    [
     "Who should check the output of an AI tool?",
     "Ai phải kiểm tra kết quả của công cụ AI?",
     "We do – people, using physics and reliable sources (chính chúng ta)."
    ]
   ],
   "lenh": [
    [
     "Name the three parts of the system.",
     "Kể tên ba phần của hệ thống."
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ],
    [
     "time step",
     "/ˈtaɪm step/",
     "bước thời gian"
    ],
    [
     "collision",
     "/kəˈlɪʒn/",
     "va chạm"
    ]
   ],
   "meo": "Đáp ứng NLc, NLd (khung 3439) và mục tiêu tích hợp AI của Phụ lục I/III. Nói đúng mức: mô phỏng động lực học phân tử là thuật toán vật lí; AI (học máy) được dùng để học từ dữ liệu mô phỏng, dự báo nhanh trạng thái hoặc tạo hình ảnh. Câu hỏi về chatbot giúp học sinh tập đánh giá độ tin cậy của AI."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm nhiều lựa chọn",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Tính chất nào **không phải** của phân tử chất ở thể khí?",
       "en": "1. Which is **not** a property of gas molecules?"
      },
      "chon": [
       {
        "vi": "Chuyển động hỗn loạn.",
        "en": "They move randomly."
       },
       {
        "vi": "Chuyển động không ngừng.",
        "en": "They never stop moving."
       },
       {
        "vi": "Chuyển động hỗn loạn và không ngừng.",
        "en": "They move randomly and never stop."
       },
       {
        "vi": "Dao động quanh các vị trí cân bằng cố định.",
        "en": "They vibrate about fixed equilibrium positions."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Dao động quanh vị trí cân bằng cố định là đặc điểm của thể rắn.",
       "en": "Vibrating about fixed positions belongs to solids."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Điều nào sau đây là **sai** khi nói về cấu tạo chất?",
       "en": "2. Which statement about the structure of matter is **false**?"
      },
      "chon": [
       {
        "vi": "Phân tử chuyển động càng nhanh thì nhiệt độ của vật càng thấp.",
        "en": "The faster the molecules move, the lower the temperature."
       },
       {
        "vi": "Các nguyên tử, phân tử chuyển động hỗn loạn không ngừng.",
        "en": "Atoms and molecules move randomly and non-stop."
       },
       {
        "vi": "Các nguyên tử, phân tử đồng thời hút nhau và đẩy nhau.",
        "en": "Atoms and molecules attract and repel each other at the same time."
       },
       {
        "vi": "Các chất được cấu tạo từ các nguyên tử, phân tử.",
        "en": "Matter is made of atoms and molecules."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Phân tử chuyển động càng nhanh thì nhiệt độ càng CAO.",
       "en": "Faster molecules mean a HIGHER temperature."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Phát biểu nào **không đúng**?",
       "en": "3. Which statement is **not correct**?"
      },
      "chon": [
       {
        "vi": "Sự bay hơi là quá trình chuyển từ thể lỏng sang thể khí ở mặt thoáng chất lỏng.",
        "en": "Evaporation is the change from liquid to gas at the surface of a liquid."
       },
       {
        "vi": "Sự nóng chảy là quá trình chuyển từ thể rắn sang thể lỏng.",
        "en": "Melting is the change from solid to liquid."
       },
       {
        "vi": "Sự ngưng tụ là quá trình chuyển từ thể lỏng sang thể rắn.",
        "en": "Condensation is the change from liquid to solid."
       },
       {
        "vi": "Sự sôi là sự hoá hơi xảy ra cả bên trong và trên mặt thoáng chất lỏng.",
        "en": "Boiling is vaporization both inside and at the surface of a liquid."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Ngưng tụ: khí → lỏng. Lỏng → rắn là đông đặc.",
       "en": "Condensation is gas → liquid. Liquid → solid is freezing."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's do some exercises. Read each question and choose the best answer.",
     "Cùng luyện tập. Đọc từng câu và chọn đáp án đúng nhất."
    ],
    [
     "Be careful: questions two and three ask for the false statement.",
     "Cẩn thận: câu 2 và câu 3 hỏi phát biểu sai."
    ]
   ],
   "hoiGV": [
    [
     "Can you correct the false statement?",
     "Em sửa lại phát biểu sai cho đúng được không?",
     "Condensation is the change from gas to liquid (ngưng tụ là khí → lỏng)."
    ]
   ],
   "lenh": [
    [
     "You have one minute for each question.",
     "Mỗi câu có một phút."
    ],
    [
     "Show your answer with your fingers: one for A, two for B…",
     "Giơ ngón tay chọn đáp án: một ngón là A, hai ngón là B…"
    ]
   ],
   "tu": [
    [
     "false",
     "/fɔːls/",
     "sai"
    ],
    [
     "statement",
     "/ˈsteɪtmənt/",
     "phát biểu"
    ],
    [
     "property",
     "/ˈprɒpəti/",
     "tính chất"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Ba câu lấy từ PowerPoint PPTVL 12 (Bài 1: câu 2, câu 4; phần Sự chuyển thể: câu 8), sửa lỗi chính tả. Có thể dùng thêm đề luyện tập Bài 1 trên trang (nút “📝 Trắc nghiệm”)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trắc nghiệm đúng – sai",
    "en": "True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.",
      "en": "Everyone shows a card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Các chất được cấu tạo bởi rất nhiều hạt có kích thước rất nhỏ, gọi chung là phân tử.",
        "en": "Matter is made of a huge number of very small particles, all called molecules.",
        "dung": true,
        "giai": {
         "vi": "Đúng (phân tử, nguyên tử, ion gọi chung là phân tử).",
         "en": "True (molecules, atoms and ions are all called molecules here)."
        }
       },
       {
        "vi": "Các phân tử chuyển động nhiệt càng nhanh thì nhiệt độ của vật càng cao.",
        "en": "The faster the molecules move, the higher the temperature of the object.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Khi các phân tử ở gần nhau thì lực hút chiếm ưu thế, khi ở xa nhau thì lực đẩy chiếm ưu thế.",
        "en": "When molecules are close, attraction is stronger; when they are far apart, repulsion is stronger.",
        "dung": false,
        "giai": {
         "vi": "Sai. Ngược lại: gần nhau thì lực đẩy mạnh hơn, xa nhau thì lực hút mạnh hơn.",
         "en": "False. It is the other way round: close – repulsion is stronger; further apart – attraction is stronger."
        }
       },
       {
        "vi": "Oxygen nén trong bình thép 40 lít (chứa 6 m³ khí ở điều kiện thường) vẫn ở thể khí.",
        "en": "Oxygen compressed in a 40-litre steel cylinder (6 m³ at normal conditions) is still a gas.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Khí dễ nén vì các phân tử ở rất xa nhau.",
         "en": "True. Gases are easy to compress because their molecules are far apart."
        }
       },
       {
        "vi": "Ở nhiệt độ phòng, chỉ cần nén mạnh là oxygen chuyển sang thể lỏng.",
        "en": "At room temperature, strong compression alone turns oxygen into a liquid.",
        "dung": false,
        "giai": {
         "vi": "Sai. Muốn hoá lỏng oxygen phải làm lạnh rất sâu; bình oxygen y tế chứa khí nén.",
         "en": "False. Oxygen must be cooled a lot to become liquid; medical cylinders hold compressed gas."
        }
       },
       {
        "vi": "Ở áp suất bình thường, nhiệt độ sôi của oxygen khoảng 183 °C.",
        "en": "At normal pressure, oxygen boils at about 183 °C.",
        "dung": false,
        "giai": {
         "vi": "Sai. Nhiệt độ sôi của oxygen khoảng −183 °C (rất thấp).",
         "en": "False. Oxygen boils at about −183 °C (very cold)."
        }
       },
       {
        "vi": "Sự bay hơi là sự hoá hơi xảy ra đồng thời ở trong lòng và trên mặt thoáng chất lỏng.",
        "en": "Evaporation is vaporization inside the liquid and at its surface at the same time.",
        "dung": false,
        "giai": {
         "vi": "Sai. Đó là sự sôi; bay hơi chỉ xảy ra ở mặt thoáng.",
         "en": "False. That is boiling; evaporation happens only at the surface."
        }
       },
       {
        "vi": "Khi chất lỏng đang sôi (hoặc chất rắn kết tinh đang nóng chảy), nhiệt độ của nó không thay đổi.",
        "en": "While a liquid is boiling (or a crystalline solid is melting), its temperature does not change.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen to the statement. Is it true or false?",
     "Nghe câu phát biểu. Đúng hay sai?"
    ],
    [
     "Show me your card.",
     "Giơ thẻ lên nào."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Can you correct it?",
     "Vì sao sai? Em sửa lại cho đúng được không?",
     "Students say the correct statement (học sinh nói lại câu đúng)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds.",
     "Các em có mười lăm giây."
    ],
    [
     "Time's up! Show your answers.",
     "Hết giờ! Giơ đáp án lên."
    ]
   ],
   "tu": [
    [
     "true",
     "/truː/",
     "đúng"
    ],
    [
     "false",
     "/fɔːls/",
     "sai"
    ]
   ],
   "meo": "Theo PowerPoint KGV, phần “Trắc nghiệm đúng sai” (câu 1 a–d, câu 2 về bình oxygen) và hai thẻ Domino. Đáp án đã kiểm tra lại: PowerPoint ghi “183oC” – thực tế nhiệt độ sôi của oxygen ở áp suất thường là khoảng −183 °C; ở nhiệt độ phòng oxygen không hoá lỏng được bằng cách chỉ nén (nhiệt độ tới hạn khoảng −118 °C). Thầy đối chiếu với đáp án gốc của bộ KGV nếu có. Rà soát theo tài liệu tập huấn (13/12/2026): 4 → 3 phút (8 câu × 15 giây, chỉ sửa nhanh 2–3 câu sai)."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà bí mật",
    "en": "Game: Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Chuyển động hỗn loạn, không ngừng của các hạt rất nhỏ (như hạt phấn hoa) trong chất lỏng hoặc chất khí gọi là gì?",
         "en": "What do we call the random, non-stop motion of tiny particles (like pollen grains) in a liquid or a gas?"
        },
        "chon": [
         "Chuyển động Brown / Brownian motion",
         "Chuyển động thẳng đều / uniform motion",
         "Chuyển động tinh thể / crystal motion",
         "Chuyển động tròn / circular motion"
        ],
        "dung": 0,
        "dap": {
         "vi": "Chuyển động Brown.",
         "en": "Brownian motion."
        }
       },
       {
        "cau": {
         "vi": "Sự bay hơi xảy ra ở đâu?",
         "en": "Where does evaporation happen?"
        },
        "chon": [
         "Chỉ bên trong chất lỏng / only inside the liquid",
         "Ở mặt thoáng chất lỏng / at the surface",
         "Cả bên trong và mặt thoáng / inside and at the surface",
         "Chỉ ở đáy bình / only at the bottom"
        ],
        "dung": 1,
        "dap": {
         "vi": "Ở mặt thoáng của chất lỏng.",
         "en": "At the surface of the liquid."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.",
         "en": "Lucky box! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Luộc rau, nấu cơm: khi nước đã sôi thì nên vặn nhỏ lửa vì",
         "en": "When cooking, we turn the heat down once the water boils because"
        },
        "chon": [
         "lửa to làm nhiệt độ trong nồi tăng mãi / a big flame keeps raising the temperature",
         "cần làm nước ngừng sôi / the water must stop boiling",
         "lửa nhỏ vẫn giữ nước sôi ổn định ở nhiệt độ sôi / a small flame still keeps the water boiling at its boiling point",
         "món ăn cần nhiệt độ thấp / the food needs a low temperature"
        ],
        "dung": 2,
        "dap": {
         "vi": "Khi sôi, nhiệt độ nước không tăng nữa; lửa nhỏ vẫn giữ nước sôi, lại tiết kiệm nhiên liệu.",
         "en": "Once it boils, the water's temperature does not rise; a small flame keeps it boiling and saves fuel."
        }
       },
       {
        "cau": {
         "vi": "Vì sao có thể hàn nhiệt để gắn chỗ nứt trên miếng nhựa?",
         "en": "Why can we join a crack in a piece of plastic by heat welding?"
        },
        "chon": [
         "Nhựa chỗ nứt nóng chảy rồi dính lại khi nguội / the plastic melts and joins when it cools",
         "Nhựa chỗ nứt cứng hơn / the plastic becomes harder",
         "Chỗ nứt chỉ giãn nở vì nhiệt / the crack only expands",
         "Nhựa thăng hoa / the plastic sublimes"
        ],
        "dung": 0,
        "dap": {
         "vi": "Nhựa ở chỗ nứt nóng chảy, hai mép hoà vào nhau rồi đông đặc lại khi nguội.",
         "en": "The plastic at the crack melts, the two edges mix, then freeze together as it cools."
        }
       },
       {
        "cau": {
         "vi": "Nồi dùng để nấu chảy thép phải làm bằng kim loại có đặc điểm gì?",
         "en": "What must be true about the metal of a pot used to melt steel?"
        },
        "chon": [
         "Nhiệt độ sôi thấp hơn thép / a lower boiling point than steel",
         "Nhiệt độ nóng chảy cao hơn nhiệt độ của thép nóng chảy / a melting point higher than the temperature of molten steel",
         "Nhiệt độ nóng chảy thấp hơn thép / a lower melting point than steel",
         "Dễ thăng hoa / it sublimes easily"
        ],
        "dung": 1,
        "dap": {
         "vi": "Nhiệt độ nóng chảy của nồi phải cao hơn nhiệt độ của thép (gang) nóng chảy, để nồi không bị chảy.",
         "en": "The pot's melting point must be higher than the temperature of the molten steel (iron), so the pot does not melt."
        }
       },
       {
        "cau": {
         "vi": "Quá trình chuyển trực tiếp từ thể rắn sang thể khí gọi là gì?",
         "en": "What is the direct change from solid to gas called?"
        },
        "chon": [
         "Thăng hoa / sublimation",
         "Nóng chảy / melting",
         "Ngưng tụ / condensation",
         "Đông đặc / freezing"
        ],
        "dung": 0,
        "dap": {
         "vi": "Sự thăng hoa (ngược lại là sự ngưng kết).",
         "en": "Sublimation (the reverse is deposition)."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Nước sôi ở 100 °C ở áp suất tiêu chuẩn.”",
         "en": "Read aloud in English: “Water boils at 100 °C at standard pressure.”"
        },
        "dap": {
         "vi": "“Water boils at one hundred degrees Celsius at standard pressure.”",
         "en": "“Water boils at one hundred degrees Celsius at standard pressure.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Any box, e.g. “Box three, please.” (bất kì hộp nào, nói bằng tiếng Anh)."
    ],
    [
     "Can you explain your answer?",
     "Em giải thích được không?",
     "Explain with the kinetic molecular model: distance, forces and motion of molecules (giải thích bằng mô hình động học phân tử)."
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss with your team.",
     "Các em có mười giây để bàn với đội."
    ],
    [
     "Who will answer for your team?",
     "Ai trả lời thay cho đội?"
    ]
   ],
   "tu": [
    [
     "molten",
     "/ˈməʊltən/",
     "nóng chảy (đang ở thể lỏng)"
    ],
    [
     "weld",
     "/weld/",
     "hàn"
    ],
    [
     "flame",
     "/fleɪm/",
     "ngọn lửa"
    ]
   ],
   "meo": "Theo PowerPoint KGV, trò chơi “Về đích” (câu 2, 3, 5, 6, 7) và PowerPoint PPTVL 12 (câu 7 – thăng hoa). Đã bỏ câu “ở nhiệt độ hàng triệu độ chất tồn tại ở thể nào – plasma” vì SGK Bài 1 không dạy thể plasma; sửa phương án nhiễu khó hiểu (“Plasma”, “Gần mặt thoáng”). Câu nồi nấu thép: PowerPoint gốc gọi là chế tạo gang (thêm rơm – cacbon), giữ ý chính là nhiệt độ nóng chảy của nồi phải cao hơn. Rà soát theo tài liệu tập huấn (13/12/2026): chuyển thành phần thêm để tiết 2 không quá 45 phút (dành 2 phút cho trò ghép thẻ kiểm tra từ vựng ở slide 27); còn giờ thì mở 3–4 hộp."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng",
    "en": "Period 1 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: vai trò của sự chuyển thể trong cuộc sống",
    "en": "Application: changes of state in our lives"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ứng dụng / hiện tượng",
        "en": "Use / phenomenon"
       },
       {
        "vi": "Sự chuyển thể",
        "en": "Change of state"
       }
      ],
      "hang": [
       [
        {
         "vi": "Vòng tuần hoàn của nước: nước biển, sông hồ bay hơi → mây → mưa; điều hoà khí hậu",
         "en": "The water cycle: water from seas and rivers evaporates → clouds → rain; it controls the climate"
        },
        {
         "vi": "Bay hơi, ngưng tụ (cả đông đặc: mưa đá, tuyết)",
         "en": "Evaporation, condensation (and freezing: hail, snow)"
        }
       ],
       [
        {
         "vi": "Đúc kim loại, ép nhựa: nấu chảy rồi rót vào khuôn",
         "en": "Metal casting, plastic moulding: melt it, then pour it into a mould"
        },
        {
         "vi": "Nóng chảy → đông đặc",
         "en": "Melting → freezing"
        }
       ],
       [
        {
         "vi": "Làm muối từ nước biển",
         "en": "Making salt from sea water"
        },
        {
         "vi": "Bay hơi",
         "en": "Evaporation"
        }
       ],
       [
        {
         "vi": "Chum, vại đất giữ nước mát; quạt khi ra mồ hôi",
         "en": "Clay jars keep water cool; fanning sweaty skin"
        },
        {
         "vi": "Bay hơi làm lạnh",
         "en": "Evaporation cools"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Nhiệm vụ “Em có thể” (SGK tr.9):** Chọn một ví dụ, giải thích bằng mô hình động học phân tử và trình bày vai trò của nó trong cuộc sống (1 phút).",
      "en": "**“You can” task (textbook p. 9):** Choose one example, explain it with the kinetic molecular model and present its role in our lives (1 minute)."
     }
    }
   ],
   "giang": [
    [
     "Changes of state are everywhere. The water cycle gives us rain and fresh water.",
     "Sự chuyển thể có ở khắp nơi. Vòng tuần hoàn nước cho ta mưa và nước ngọt."
    ],
    [
     "Factories melt metal and plastic, then pour them into moulds.",
     "Nhà máy nấu chảy kim loại, nhựa rồi rót vào khuôn."
    ],
    [
     "Choose one example and explain it with the molecular model.",
     "Chọn một ví dụ và giải thích bằng mô hình phân tử."
    ]
   ],
   "hoiGV": [
    [
     "Which change of state happens when clouds form?",
     "Khi mây hình thành là hình thức chuyển thể nào?",
     "Condensation of water vapour (ngưng tụ hơi nước)."
    ],
    [
     "Why does a metal statue keep the shape of its mould?",
     "Vì sao tượng kim loại có hình dạng của khuôn?",
     "The liquid metal fills the mould, then freezes into a solid with a fixed shape (kim loại lỏng điền đầy khuôn rồi đông đặc)."
    ]
   ],
   "lenh": [
    [
     "Present your example in one minute.",
     "Trình bày ví dụ trong một phút."
    ]
   ],
   "tu": [
    [
     "water cycle",
     "/ˈwɔːtə ˈsaɪkl/",
     "vòng tuần hoàn của nước"
    ],
    [
     "casting",
     "/ˈkɑːstɪŋ/",
     "đúc"
    ],
    [
     "mould",
     "/məʊld/",
     "khuôn"
    ],
    [
     "climate",
     "/ˈklaɪmət/",
     "khí hậu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV, phần “Vận dụng – Em có thể (SGK tr.9)”: vòng tuần hoàn nước, công nghệ đúc; ví dụ làm muối, điều hoà khí hậu, khuôn ép nhựa lấy từ PowerPoint PPTVL 12. Phần trình bày dài hơn có thể giao về nhà cùng sơ đồ tư duy. Rà soát theo tài liệu tập huấn (13/12/2026): 3 → 2 phút – chỉ một nhóm trình bày tại lớp, các nhóm khác nộp cùng sơ đồ tư duy."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng",
    "en": "Period 1 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Ôn tập: Ghép thuật ngữ",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.",
      "en": "Choose an English word, then choose its Vietnamese meaning."
     }
    },
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "Brownian motion",
        "chuyển động Brown"
       ],
       [
        "intermolecular force",
        "lực liên kết phân tử"
       ],
       [
        "evaporation",
        "sự bay hơi"
       ],
       [
        "sublimation",
        "sự thăng hoa"
       ],
       [
        "amorphous solid",
        "chất rắn vô định hình"
       ],
       [
        "crystalline solid",
        "chất rắn kết tinh"
       ],
       [
        "melting",
        "sự nóng chảy"
       ],
       [
        "freezing",
        "sự đông đặc"
       ],
       [
        "boiling",
        "sự sôi"
       ],
       [
        "condensation",
        "sự ngưng tụ"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What is the opposite of melting?",
     "Quá trình ngược với nóng chảy là gì?",
     "Freezing (đông đặc)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ],
    [
     "Read the word aloud, please.",
     "Em đọc to từ đó nhé."
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép, nối"
    ],
    [
     "opposite",
     "/ˈɒpəzɪt/",
     "ngược lại"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đưa vào đường chính (2 phút) làm phần kiểm tra nhanh từ vựng cuối bài theo tài liệu Bộ GD&ĐT – 6 cặp đầu là từ khoá của bảng từ vựng Lesson 12.1 (slide 4), nghĩa ghi đúng như bảng; thiếu giờ thì chỉ ghép 5 cặp đầu. Đổi cặp “molecule” thành “amorphous solid” (từ khoá của tài liệu)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng",
    "en": "Period 1 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Mô hình động học phân tử: chất cấu tạo từ các phân tử; phân tử chuyển động không ngừng (nhiệt độ càng cao, chuyển động càng nhanh); giữa các phân tử có lực hút và lực đẩy.",
       "en": "The kinetic molecular model: matter is made of molecules; molecules move all the time (faster at higher temperature); molecules attract and repel each other."
      },
      {
       "vi": "Rắn: phân tử rất gần, dao động quanh vị trí cố định → có hình dạng, thể tích riêng. Lỏng: vị trí cân bằng di chuyển được → có thể tích riêng. Khí: phân tử rất xa nhau, hỗn loạn → không có hình dạng, thể tích riêng.",
       "en": "Solid: molecules very close, vibrating about fixed positions → fixed shape and volume. Liquid: positions can move → fixed volume. Gas: molecules far apart, moving randomly → no fixed shape or volume."
      },
      {
       "vi": "Sáu hình thức chuyển thể: nóng chảy – đông đặc, hoá hơi – ngưng tụ, thăng hoa – ngưng kết. Hoá hơi gồm bay hơi (ở mặt thoáng, mọi nhiệt độ) và sôi (cả trong lòng chất lỏng, ở nhiệt độ sôi).",
       "en": "Six changes of state: melting – freezing, vaporization – condensation, sublimation – deposition. Vaporization includes evaporation (at the surface, at any temperature) and boiling (inside the liquid too, at the boiling point)."
      },
      {
       "vi": "Khi đang sôi hoặc chất rắn kết tinh đang nóng chảy, nhiệt độ không đổi: năng lượng nhận được dùng để thắng lực liên kết.",
       "en": "While a liquid boils or a crystalline solid melts, the temperature stays constant: the energy is used to overcome the forces between molecules."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại câu hỏi khởi động: nước có ba thể vì khoảng cách, lực liên kết và cách chuyển động của các phân tử nước ở mỗi thể khác nhau.",
      "en": "Back to the warm-up question: water has three states because the distance, the forces and the motion of its molecules are different in each state."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Matter is made of molecules that move all the time.",
     "Cùng tổng kết. Chất được cấu tạo từ các phân tử chuyển động không ngừng."
    ],
    [
     "The distance and forces between molecules decide whether it is solid, liquid or gas.",
     "Khoảng cách và lực liên kết giữa các phân tử quyết định chất ở thể rắn, lỏng hay khí."
    ],
    [
     "Now can you answer our first question: why can water be ice, water and vapour?",
     "Bây giờ em trả lời được câu hỏi đầu giờ chưa: vì sao nước có thể là nước đá, nước lỏng và hơi?"
    ]
   ],
   "hoiGV": [
    [
     "What are the three ideas of the kinetic molecular model?",
     "Ba nội dung của mô hình động học phân tử là gì?",
     "Molecules; non-stop motion; attraction and repulsion."
    ],
    [
     "What is the difference between evaporation and boiling?",
     "Bay hơi khác sôi ở điểm nào?",
     "Surface only, any temperature – vs inside too, at the boiling point."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "key point",
     "/kiː pɔɪnt/",
     "ý chính"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Em đã học” và kết quả trò chơi Domino. Gọi lại câu trả lời của các nhóm ở slide khởi động để so sánh."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng",
    "en": "Period 1 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ghi nhớ kiến thức đã học; làm bài tập trong sách bài tập và đề luyện tập Bài 1 trên trang.",
       "en": "Review the lesson; do the exercises in the workbook and the Lesson 1 practice test on the website."
      },
      {
       "vi": "**Sản phẩm số (3.1.NC1b):** làm một sơ đồ tư duy (bằng phần mềm/ứng dụng vẽ sơ đồ hoặc bài trình chiếu 3–5 trang) hệ thống hoá **sự chuyển thể**: 6 quá trình, nhận nhiệt hay toả nhiệt, giải thích bằng mô hình phân tử, một ví dụ thực tế cho mỗi quá trình. Ghi rõ nguồn hình ảnh; nếu có dùng AI thì ghi rõ AI đã giúp phần nào.",
       "en": "**Digital product (3.1.NC1b):** make a mind map (with a mind-map app or 3–5 slides) about **changes of state**: the 6 processes, whether each takes in or gives out heat, a molecular explanation, and one real example for each. Name the sources of your pictures; if you use AI, say what it helped with."
      },
      {
       "vi": "Hoàn thành hoạt động “Em có thể” (SGK tr.9) và phần mô phỏng (slide 21) nếu chưa làm xong ở lớp.",
       "en": "Finish the “You can” task (textbook p. 9) and the simulation task (slide 21) if you did not finish them in class."
      },
      {
       "vi": "Chuẩn bị Bài 2. Nội năng. Định luật I của nhiệt động lực học.",
       "en": "Prepare Lesson 2. Internal energy. The first law of thermodynamics."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, make a mind map about changes of state.",
     "Bài về nhà: làm sơ đồ tư duy về sự chuyển thể."
    ],
    [
     "Write where your pictures come from. If you use AI, say how it helped.",
     "Ghi nguồn hình ảnh. Nếu dùng AI, ghi rõ AI giúp gì."
    ],
    [
     "Next time we study internal energy. Thank you, class. See you next time!",
     "Buổi sau học nội năng. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What will you put in the centre of your mind map?",
     "Em đặt gì ở giữa sơ đồ tư duy?",
     "“Changes of state” (sự chuyển thể)."
    ]
   ],
   "lenh": [
    [
     "Send your mind map to me before the next lesson.",
     "Gửi sơ đồ tư duy cho thầy/cô trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ],
    [
     "internal energy",
     "/ɪnˈtɜːnl ˈenədʒi/",
     "nội năng"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà”. Sản phẩm sơ đồ tư duy đáp ứng năng lực số 3.1.NC1b (Phụ lục I/III). Tiêu chí gợi ý: đủ 6 quá trình (4 điểm), giải thích đúng bằng mô hình phân tử (3 điểm), ví dụ thực tế (2 điểm), ghi nguồn (1 điểm)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 2. Nội năng. Định luật I của nhiệt động lực học.",
      "en": "See you in Lesson 2. Internal energy. The first law of thermodynamics."
     }
    }
   ],
   "giang": [
    [
     "Thank you for your attention. Goodbye, class!",
     "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"
    ]
   ],
   "lenh": [
    [
     "Please tidy up your desks before you leave.",
     "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
