/* Bài giảng song ngữ – Bài 1. Cấu trúc của chất. Sự chuyển thể – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai01.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: m = 100 g, P = 200 W: nước đá −20 → 0 °C: Q = 4200 J, 21 s; nóng chảy ở 0 °C: Q = 33 400 J, 167 s (đến giây 188); nước 0 → 100 °C: Q = 41 800 J, 209 s (đến giây 397); hoá hơi ở 100 °C: Q = 226 000 J, 1130 s. Nhiệt độ đứng yên trong lúc nóng chảy và sôi. AI sai: khi nước đá đang tan, nhiệt độ tăng dần vì vẫn được đun.
   Bài cũ vl12-bai01 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai01-moi",
 "tomTat": "../#/bai/bai-1-cau-truc-cua-chat-su-chuyen-the",
 "tieuDe": {
  "vi": "Bài 1. Cấu trúc của chất. Sự chuyển thể (khung Góc Lý Tin)",
  "en": "Lesson 1. The structure of matter. Changes of state (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 1 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Cốc nước đá, nhiệt kế, đồng hồ bấm giây (đo nhiệt độ nước đá đang tan trong vài phút).",
     "en": "A cup of ice, a thermometer and a stopwatch (record the temperature of melting ice for a few minutes)."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; mạng Internet để mở video và mô phỏng của trang (có nút Xem 2D cho máy yếu).",
     "en": "Computer, TV or projector, speakers; Internet for the videos and the site's simulation (with a 2D view button for slow machines)."
    }
   ],
   "hs": [
    {
     "vi": "SGK, vở, máy tính cầm tay; mỗi nhóm một điện thoại hoặc máy tính có bảng tính nếu có thể.",
     "en": "Textbook, notebook, calculator; one phone or computer with a spreadsheet per group if possible."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về cấu trúc phân tử; dự đoán.",
     "en": "Spark curiosity about molecular structure; predict."
    },
    "noiDung": {
     "vi": "Video hộp khói; câu dự đoán.",
     "en": "Smoke cell video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video (hoặc làm thí nghiệm), nêu câu hỏi, yêu cầu nhóm dự đoán.",
      "en": "T sets the task (slides 1–6): show the video (or do the demo), ask the question and ask groups to predict.",
      "noi": [
       [
        "Watch carefully. What do you notice?",
        "Quan sát kĩ. Các em thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS quan sát, thảo luận nhóm 1 phút, ghi dự đoán vào phiếu.",
      "en": "Ss observe, discuss in groups for 1 minute and write a prediction.",
      "noi": [
       [
        "Discuss in your group for one minute.",
        "Thảo luận nhóm một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán và lí do.",
      "en": "2–3 groups give their prediction and reason.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên bảng, chưa kết luận đúng sai.",
      "en": "T writes the predictions on the board without judging.",
      "noi": [
       [
        "We will check your predictions with data.",
        "Ta sẽ kiểm tra dự đoán bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Khám phá: thí nghiệm thật và đo trên mô phỏng của trang",
     "en": "Explore: a real experiment and measuring on the site's simulation"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đun nước đá, ghi nhiệt độ, nhiệt lượng ở các mốc; quan sát phân tử.",
     "en": "Heat ice, record temperature and heat at each stage; watch the molecules."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-cau-truc-chat; bảng số liệu.",
     "en": "Simulation vl12-cau-truc-chat; data table."
    },
    "sanPham": {
     "vi": "Bảng thời gian, nhiệt độ, giai đoạn.",
     "en": "A table of time, temperature and stage."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn cách đặt thông số trên mô phỏng, đọc dụng cụ, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to set the simulation, read the instruments and record.",
      "noi": [
       [
        "Change one quantity at a time.",
        "Mỗi lần chỉ đổi một đại lượng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo trên máy hoặc theo màn chiếu, ghi bảng số liệu.",
      "en": "Groups measure on a device or from the screen and fill in the table.",
      "noi": [
       [
        "Record your readings, please.",
        "Các em ghi số đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm khác so sánh.",
      "en": "One group reads its table; the others compare.",
      "noi": [
       [
        "Our reading is…",
        "Số đo của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy luật thấy được từ bảng số liệu.",
      "en": "T points out the pattern in the data.",
      "noi": [
       [
        "What pattern do you see?",
        "Các em thấy quy luật gì?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Xử lí số liệu bằng công cụ số",
     "en": "Analyse the data with digital tools"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Vẽ đồ thị nhiệt độ theo thời gian, nhận ra các đoạn nằm ngang.",
     "en": "Plot temperature against time and spot the flat sections."
    },
    "noiDung": {
     "vi": "Bảng tính, biểu đồ.",
     "en": "Spreadsheet, chart."
    },
    "sanPham": {
     "vi": "Đồ thị và kết luận.",
     "en": "Graph and conclusion."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu nhập số liệu vào bảng tính, tính đại lượng dẫn xuất, vẽ đồ thị; nêu câu hỏi sai số.",
      "en": "T sets the task (slides 9–9): ask Ss to enter data in a spreadsheet, calculate, plot and answer the uncertainty question.",
      "noi": [
       [
        "Enter your data in the spreadsheet.",
        "Nhập số liệu vào bảng tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy (hoặc giấy kẻ ô, máy tính cầm tay).",
      "en": "Groups work on a device (or graph paper and a calculator).",
      "noi": [
       [
        "Add a trendline.",
        "Thêm đường xu hướng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày đồ thị, kết quả và đánh giá sai số.",
      "en": "Groups present the graph, the result and the uncertainty.",
      "noi": [
       [
        "Within the uncertainty, the result is the same.",
        "Trong phạm vi sai số, kết quả như nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kết luận đúng trong phạm vi sai số.",
      "en": "T concludes: the result holds within the uncertainty.",
      "noi": [
       [
        "Real data always scatter a little.",
        "Số liệu thật luôn dao động một chút."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: cấu trúc của chất và sự chuyển thể",
     "en": "Explain: the structure of matter and changes of state"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cấu trúc rắn, lỏng, khí và đặc điểm chuyển thể song ngữ.",
     "en": "State the structure of solids, liquids, gases and the features of changes of state in both languages."
    },
    "noiDung": {
     "vi": "Rắn: phân tử dao động quanh vị trí cố định; lỏng: dao động và di chuyển; khí: chuyển động hỗn loạn tự do. Nóng chảy, sôi ở nhiệt độ không đổi.",
     "en": "Solid: particles vibrate about fixed places; liquid: vibrate and move around; gas: move freely at random. Melting and boiling happen at constant temperature."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–11): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói lại bằng tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say it in English with your partner.",
        "Nói bằng tiếng Anh với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu bằng tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Who can solve this on the board?",
        "Ai lên bảng giải bài này?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức, nhắc lại dự đoán ở bước 1.",
      "en": "T sums up and returns to the step 1 predictions.",
      "noi": [
       [
        "Always check the units.",
        "Luôn kiểm tra đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "AI và phản biện",
     "en": "Evaluate with AI"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời giải AI nói nhiệt độ tăng khi đang nóng chảy.",
     "en": "Question an AI claim that temperature rises during melting."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng đồ thị.",
     "en": "The mistake shown with the graph."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI answer and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Câu trả lời này đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, kiểm chứng bằng mô phỏng hoặc thí nghiệm, viết câu lệnh mới.",
      "en": "Groups find the mistake, check it on the simulation or by experiment and write a new prompt.",
      "noi": [
       [
        "How can we check it?",
        "Ta kiểm chứng bằng cách nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và đọc câu lệnh của mình.",
      "en": "Groups name the mistake and read their prompt.",
      "noi": [
       [
        "The AI made a mistake here.",
        "AI sai ở chỗ này."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI có thể sai, luôn kiểm chứng bằng kiến thức và số liệu.",
      "en": "T concludes: AI can be wrong, so always check it with physics and data.",
      "noi": [
       [
        "We check AI with data.",
        "Ta kiểm tra AI bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Vận dụng, luyện tập, củng cố",
     "en": "Apply, practise and review"
    },
    "slide": [
     13,
     17
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào nấu ăn, thời tiết; củng cố từ vựng.",
     "en": "Practise and apply to cooking and weather; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, examples, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice questions, the application, the card game and the exit ticket.",
      "noi": [
       [
        "Try these questions on your own first.",
        "Tự làm các câu này trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân rồi thảo luận cặp; chơi ghép thẻ theo đội.",
      "en": "Ss work alone, then discuss in pairs; play the matching game in teams.",
      "noi": [
       [
        "Discuss your answer with your partner.",
        "Trao đổi đáp án với bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, đội báo điểm, nộp phiếu ra lớp.",
      "en": "Ss answer, teams report scores and hand in exit tickets.",
      "noi": [
       [
        "Which team has the most points?",
        "Đội nào nhiều điểm nhất?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, giao đề tự luyện trên Góc Lý Tin.",
      "en": "T gives feedback and sets the practice test on Góc Lý Tin.",
      "noi": [
       [
        "Hand in your exit ticket, please.",
        "Nộp phiếu ra lớp nhé."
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
      "vi": "Vật lí 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Hạt khói chuyển động hỗn loạn trong hộp khói → đun nước đá, quan sát phân tử và nhiệt độ qua các giai đoạn trên mô phỏng → tự rút ra nhiệt độ không đổi khi chuyển thể → kiểm chứng, phản biện cùng AI",
      "en": "Smoke particles jiggling in a smoke cell → heat ice and watch the molecules and temperature through each stage on the simulation → find that temperature stays constant during a change of state yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết (90 phút)",
      "en": "Time: 2 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Ice, water and steam are all the same substance. What makes them so different?",
     "Chào cả lớp. Nước đá, nước và hơi nước cùng một chất. Điều gì làm chúng khác nhau như vậy?"
    ]
   ],
   "lenh": [
    [
     "Sit in your groups of four, please.",
     "Các em ngồi theo nhóm bốn người."
    ]
   ],
   "tu": [
    [
     "kinetic molecular model",
     "/kɪˈnetɪk məˈlekjələ ˈmɒdl/",
     "mô hình động học phân tử"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-cau-truc-chat (m 50–200 g nước đá từ −20 °C, bếp 100–500 W; mô hình phân tử ba thể và đồ thị nhiệt độ; c_đá = 2100, c_nước = 4180 J/(kg·K), λ = 3,34·10⁵ J/kg, L = 2,26·10⁶ J/kg). Bài cũ (vl12-bai01) vẫn giữ để so sánh."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Hôm nay em sẽ…",
    "en": "Today you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Nhận biết** cấu trúc phân tử của chất rắn, lỏng, khí và các quá trình chuyển thể.",
       "en": "**Recognise** the molecular structure of solids, liquids and gases and changes of state."
      },
      {
       "vi": "**Đọc nhiệt độ, nhiệt lượng theo thời gian trên mô phỏng**, xử lí đồ thị bằng bảng tính.",
       "en": "**Read temperature and heat against time on the simulation** and analyse the graph in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** mô hình động học phân tử của chất và đặc điểm của sự nóng chảy, sự sôi.",
       "en": "**Describe the kinetic model of matter and the features of melting and boiling in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, kiểm chứng trên mô phỏng.",
       "en": "**Judge an AI solution**: find the mistake and check it on the simulation."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "Em làm gì",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Khởi động",
         "en": "1. Engage"
        },
        {
         "vi": "Xem chuyển động Brown; dự đoán",
         "en": "Watch Brownian motion; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đun nước đá trên mô phỏng",
         "en": "Heat ice on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đồ thị t theo thời gian",
         "en": "Spreadsheet: temperature against time"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Cấu trúc chất, chuyển thể song ngữ",
         "en": "Structure of matter and changes of state in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời giải sai của AI",
         "en": "Correct an AI solution"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, nấu ăn, khí hậu",
         "en": "Practice test with solutions on the site, cooking, weather"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "There are six steps today. Look at the table.",
     "Hôm nay có sáu bước. Các em xem bảng."
    ]
   ],
   "meo": "Cho học sinh chụp bảng 6 bước để tự theo dõi tiến độ nhóm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số · AI · Song ngữ",
    "en": "Digital skills · AI · Bilingual"
   },
   "tieu": {
    "vi": "Năng lực em rèn trong bài",
    "en": "Skills you practise today"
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
      "vi": "Song ngữ: đọc từ khoá, nói mẫu câu, viết kết luận bằng tiếng Anh.",
      "en": "Bilingual: read the key words, say the model sentences, write the conclusion in English."
     }
    }
   ],
   "giang": [
    [
     "You will use digital tools and check AI, not just copy it.",
     "Các em sẽ dùng công cụ số và kiểm tra AI, không chép lại AI."
    ]
   ],
   "meo": "Mã năng lực số, AI giữ theo Phụ lục III của tổ, như bài cũ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ khoá của bài",
    "en": "Key words"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word"
       },
       {
        "vi": "Phiên âm",
        "en": "Pronunciation"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "kinetic molecular model",
         "en": "kinetic molecular model"
        },
        {
         "vi": "/kɪˈnetɪk məˈlekjələ ˈmɒdl/",
         "en": "/kɪˈnetɪk məˈlekjələ ˈmɒdl/"
        },
        {
         "vi": "mô hình động học phân tử",
         "en": "mô hình động học phân tử"
        }
       ],
       [
        {
         "vi": "intermolecular force",
         "en": "intermolecular force"
        },
        {
         "vi": "/ˌɪntəməˈlekjələ fɔːs/",
         "en": "/ˌɪntəməˈlekjələ fɔːs/"
        },
        {
         "vi": "lực liên kết phân tử",
         "en": "lực liên kết phân tử"
        }
       ],
       [
        {
         "vi": "Brownian motion",
         "en": "Brownian motion"
        },
        {
         "vi": "/ˈbraʊniən ˈməʊʃn/",
         "en": "/ˈbraʊniən ˈməʊʃn/"
        },
        {
         "vi": "chuyển động Brown",
         "en": "chuyển động Brown"
        }
       ],
       [
        {
         "vi": "melting",
         "en": "melting"
        },
        {
         "vi": "/ˈmeltɪŋ/",
         "en": "/ˈmeltɪŋ/"
        },
        {
         "vi": "sự nóng chảy",
         "en": "sự nóng chảy"
        }
       ],
       [
        {
         "vi": "freezing",
         "en": "freezing"
        },
        {
         "vi": "/ˈfriːzɪŋ/",
         "en": "/ˈfriːzɪŋ/"
        },
        {
         "vi": "sự đông đặc",
         "en": "sự đông đặc"
        }
       ],
       [
        {
         "vi": "boiling",
         "en": "boiling"
        },
        {
         "vi": "/ˈbɔɪlɪŋ/",
         "en": "/ˈbɔɪlɪŋ/"
        },
        {
         "vi": "sự sôi",
         "en": "sự sôi"
        }
       ],
       [
        {
         "vi": "evaporation",
         "en": "evaporation"
        },
        {
         "vi": "/ɪˌvæpəˈreɪʃn/",
         "en": "/ɪˌvæpəˈreɪʃn/"
        },
        {
         "vi": "sự bay hơi",
         "en": "sự bay hơi"
        }
       ],
       [
        {
         "vi": "sublimation",
         "en": "sublimation"
        },
        {
         "vi": "/ˌsʌblɪˈmeɪʃn/",
         "en": "/ˌsʌblɪˈmeɪʃn/"
        },
        {
         "vi": "sự thăng hoa",
         "en": "sự thăng hoa"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and repeat the key words.",
     "Nghe và nhắc lại các từ khoá."
    ]
   ],
   "tu": [
    [
     "kinetic molecular model",
     "/kɪˈnetɪk məˈlekjələ ˈmɒdl/",
     "mô hình động học phân tử"
    ],
    [
     "intermolecular force",
     "/ˌɪntəməˈlekjələ fɔːs/",
     "lực liên kết phân tử"
    ],
    [
     "Brownian motion",
     "/ˈbraʊniən ˈməʊʃn/",
     "chuyển động Brown"
    ],
    [
     "melting",
     "/ˈmeltɪŋ/",
     "sự nóng chảy"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: chuyển động Brown của hạt khói",
    "en": "Real experiment: Brownian motion of smoke"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Chuyển động Brown của hạt khói trong không khí (buồng khói)",
       "en": "Brownian motion of smoke particles in a smoke cell"
      },
      "yt": "2Lthk5K3z7A",
      "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Hạt khói nhìn qua kính hiển vi chuyển động hỗn loạn không ngừng.",
        "en": "Smoke particles under a microscope jiggle randomly and never stop."
       },
       {
        "vi": "Điều gì làm chúng chuyển động?",
        "en": "What makes them move?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chuyển động hỗn loạn của hạt khói chứng tỏ",
       "en": "The random motion of the smoke shows that"
      },
      "chon": [
       {
        "vi": "chất được cấu tạo từ các phân tử chuyển động không ngừng.",
        "en": "matter is made of particles that never stop moving."
       },
       {
        "vi": "không khí đứng yên.",
        "en": "air is still."
       },
       {
        "vi": "hạt khói có sự sống.",
        "en": "smoke particles are alive."
       },
       {
        "vi": "ánh sáng đẩy hạt khói.",
        "en": "light pushes the smoke."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các phân tử không khí vô hình va vào hạt khói từ mọi phía.",
       "en": "Invisible air molecules hit the smoke from all sides."
      }
     }
    }
   ],
   "giang": [
    [
     "Matter is made of moving particles.",
     "Vật chất được tạo thành từ các hạt chuyển động."
    ]
   ],
   "meo": "Làm thật: đo nhiệt độ cốc nước đá đang tan mỗi phút trong 5 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Dự đoán của nhóm em",
    "en": "Your group's prediction"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đun cốc nước đá đang tan. Trong lúc đá còn đang tan, nhiệt độ của hỗn hợp",
      "en": "Heat a cup of melting ice. While ice is still melting, the temperature of the mixture"
     }
    },
    {
     "ds": [
      {
       "vi": "A. tăng dần.",
       "en": "A. rises steadily."
      },
      {
       "vi": "B. đứng yên ở 0 °C.",
       "en": "B. stays at 0 °C."
      },
      {
       "vi": "C. giảm.",
       "en": "C. falls."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "meo": "Đáp án B."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đun nước đá trên mô phỏng",
    "en": "Heat ice on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Cấu trúc của chất và sự chuyển thể (mô phỏng của Góc Lý Tin)",
       "en": "Structure of matter and changes of state (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-cau-truc-chat.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
   "giang": [
    [
     "Watch how the particles move in each state.",
     "Quan sát cách các hạt chuyển động ở mỗi thể."
    ]
   ],
   "lenh": [
    [
     "Describe the particles in a solid, a liquid and a gas.",
     "Mô tả các hạt trong chất rắn, lỏng, khí."
    ]
   ]
  },
  {
   "phut": 5,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Bảng số liệu của nhóm",
    "en": "Your group's data table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Giai đoạn",
        "en": "Stage"
       },
       {
        "vi": "Nhiệt độ (°C)",
        "en": "Temperature (°C)"
       },
       {
        "vi": "Thời gian (s)",
        "en": "Time (s)"
       },
       {
        "vi": "Q (J)",
        "en": "Q (J)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nước đá nóng lên",
         "en": "Ice warming"
        },
        {
         "vi": "−20 → 0",
         "en": "−20 → 0"
        },
        {
         "vi": "21",
         "en": "21"
        },
        {
         "vi": "4200",
         "en": "4200"
        }
       ],
       [
        {
         "vi": "Nóng chảy",
         "en": "Melting"
        },
        {
         "vi": "0 (không đổi)",
         "en": "0 (constant)"
        },
        {
         "vi": "167",
         "en": "167"
        },
        {
         "vi": "33 400",
         "en": "33 400"
        }
       ],
       [
        {
         "vi": "Nước nóng lên",
         "en": "Water warming"
        },
        {
         "vi": "0 → 100",
         "en": "0 → 100"
        },
        {
         "vi": "209",
         "en": "209"
        },
        {
         "vi": "41 800",
         "en": "41 800"
        }
       ],
       [
        {
         "vi": "Sôi",
         "en": "Boiling"
        },
        {
         "vi": "100 (không đổi)",
         "en": "100 (constant)"
        },
        {
         "vi": "1130",
         "en": "1130"
        },
        {
         "vi": "226 000",
         "en": "226 000"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "During melting and boiling the temperature stays the same.",
     "Trong lúc nóng chảy và sôi, nhiệt độ không đổi."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị nhiệt độ bằng bảng tính",
    "en": "Temperature graph in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập các mốc (thời gian, nhiệt độ): (0; −20), (21; 0), (188; 0), (397; 100), (1527; 100).",
       "en": "Enter the points (time, temperature): (0, −20), (21, 0), (188, 0), (397, 100), (1527, 100)."
      },
      {
       "vi": "Vẽ đồ thị đường.",
       "en": "Make a line chart."
      },
      {
       "vi": "Nhiệt lượng dùng để làm gì trong các đoạn nằm ngang?",
       "en": "What is the heat used for during the flat sections?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: hai đoạn nằm ngang ở 0 °C và 100 °C; nhiệt lượng lúc đó dùng để phá vỡ liên kết giữa các phân tử chứ không làm tăng nhiệt độ.",
      "en": "Sample result: two flat sections at 0 °C and 100 °C; the heat then breaks the bonds between particles instead of raising the temperature."
     }
    }
   ],
   "giang": [
    [
     "Flat sections mean a change of state.",
     "Đoạn nằm ngang nghĩa là đang chuyển thể."
    ]
   ],
   "meo": "Năng lực số: biểu đồ phân tán có đường nối, đọc đồ thị."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Cấu trúc của chất và sự chuyển thể",
    "en": "Structure of matter and changes of state"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Chất được cấu tạo từ các phân tử chuyển động không ngừng; giữa chúng có lực hút và lực đẩy. Nhiệt độ càng cao, phân tử chuyển động càng nhanh.",
       "en": "Matter is made of particles that never stop moving, with attractive and repulsive forces between them. The hotter, the faster they move."
      },
      {
       "vi": "Chất rắn: phân tử rất gần nhau, dao động quanh vị trí cố định. Chất lỏng: gần nhau, dao động và di chuyển được. Chất khí: rất xa nhau, chuyển động hỗn loạn tự do.",
       "en": "Solids: particles very close, vibrating about fixed places. Liquids: close, vibrating and moving around. Gases: far apart, moving freely at random."
      },
      {
       "vi": "Sự nóng chảy, đông đặc, hoá hơi, ngưng tụ là các quá trình chuyển thể. Chất kết tinh nóng chảy ở nhiệt độ xác định; chất lỏng sôi ở nhiệt độ xác định ứng với áp suất cho trước.",
       "en": "Melting, freezing, evaporation and condensation are changes of state. Crystalline solids melt at a fixed temperature; liquids boil at a fixed temperature for a given pressure."
      }
     ]
    }
   ],
   "giang": [
    [
     "In a gas the particles are far apart and move freely.",
     "Trong chất khí các hạt ở xa nhau và chuyển động tự do."
    ]
   ],
   "lenh": [
    [
     "Compare the three states using the words close, far and move.",
     "So sánh ba thể bằng các từ gần, xa và di chuyển."
    ]
   ],
   "tu": [
    [
     "change of state",
     "/tʃeɪndʒ əv steɪt/",
     "sự chuyển thể"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ví dụ mẫu",
    "en": "Worked example"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vì sao khi nấu canh, đã sôi rồi mà vặn lửa to hơn nhiệt độ nước cũng không tăng thêm?",
      "en": "Why does turning the heat up under boiling soup not make the water any hotter?"
     }
    },
    {
     "ds": [
      {
       "vi": "Nước sôi ở 100 °C (áp suất 1 atm).",
       "en": "Water boils at 100 °C (at 1 atm)."
      },
      {
       "vi": "Lửa to hơn chỉ làm nước hoá hơi nhanh hơn, nhiệt lượng dùng để chuyển thể.",
       "en": "A bigger flame only makes it boil away faster; the heat goes into changing state."
      },
      {
       "vi": "Muốn nấu ở nhiệt độ cao hơn phải tăng áp suất, ví dụ dùng nồi áp suất.",
       "en": "To cook hotter you need more pressure, for example a pressure cooker."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Extra heat makes more steam, not hotter water.",
     "Thêm nhiệt chỉ tạo thêm hơi, không làm nước nóng hơn."
    ]
   ]
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Lời giải này của AI đúng hay sai?",
    "en": "Is this AI solution right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: khi nước đá đang tan và vẫn được đun, nhiệt độ hỗn hợp thay đổi thế nào? Chatbot: “Nhiệt độ tăng dần đều vì vẫn đang được cung cấp nhiệt.”",
      "en": "Question: while ice is melting and still being heated, how does the mixture's temperature change? A chatbot: “It rises steadily because heat is still being supplied.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi của AI là gì?",
       "en": "What is the AI's mistake?"
      },
      "chon": [
       {
        "vi": "Trong lúc nóng chảy, nhiệt lượng dùng để phá vỡ liên kết, nhiệt độ đứng yên ở 0 °C cho tới khi đá tan hết.",
        "en": "During melting the heat breaks bonds and the temperature stays at 0 °C until all the ice has melted."
       },
       {
        "vi": "Nhiệt độ giảm.",
        "en": "The temperature falls."
       },
       {
        "vi": "Đá không tan.",
        "en": "The ice does not melt."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đồ thị mô phỏng: đoạn nằm ngang ở 0 °C từ giây 21 đến giây 188.",
       "en": "The simulation graph: a flat section at 0 °C from 21 s to 188 s."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the graph before trusting the claim.",
     "Xem đồ thị trước khi tin khẳng định."
    ]
   ]
  },
  {
   "phut": 6,
   "hd": {
    "vi": "6. Luyện tập · Practise",
    "en": "6. Practise"
   },
   "tieu": {
    "vi": "Luyện tập nhanh",
    "en": "Quick practice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Ở thể nào các phân tử ở xa nhau nhất và chuyển động tự do nhất?",
       "en": "In which state are particles farthest apart and freest to move?"
      },
      "chon": [
       {
        "vi": "Thể khí.",
        "en": "Gas."
       },
       {
        "vi": "Thể rắn.",
        "en": "Solid."
       },
       {
        "vi": "Thể lỏng.",
        "en": "Liquid."
       },
       {
        "vi": "Như nhau.",
        "en": "All the same."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trong chất khí, lực liên kết giữa các phân tử rất yếu.",
       "en": "In a gas the forces between particles are very weak."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 1 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 1 practice test with solutions on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try this on your own first.",
     "Tự làm câu này trước."
    ]
   ]
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Chuyển thể quanh ta",
    "en": "Changes of state around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Phơi quần áo: nước bay hơi nhanh hơn khi trời nắng, có gió.",
       "en": "Drying clothes: water evaporates faster in sun and wind."
      },
      {
       "vi": "Sương đọng trên lá buổi sáng: hơi nước ngưng tụ khi không khí lạnh đi.",
       "en": "Morning dew on leaves: water vapour condenses as the air cools."
      },
      {
       "vi": "Đúc kim loại: nung chảy rồi để đông đặc trong khuôn.",
       "en": "Metal casting: melt the metal, then let it freeze in a mould."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao lon nước ngọt lạnh lấy ra khỏi tủ lại đọng nước bên ngoài?",
      "en": "Discuss: why does a cold can from the fridge get wet on the outside?"
     }
    }
   ],
   "giang": [
    [
     "Condensation happens when vapour cools.",
     "Ngưng tụ xảy ra khi hơi nước lạnh đi."
    ]
   ]
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Trò chơi · Game",
    "en": "Game"
   },
   "tieu": {
    "vi": "Ghép thẻ Anh – Việt",
    "en": "Match the cards"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "kinetic molecular model",
        "mô hình động học phân tử"
       ],
       [
        "intermolecular force",
        "lực liên kết phân tử"
       ],
       [
        "Brownian motion",
        "chuyển động Brown"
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
        "evaporation",
        "sự bay hơi"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match each English word with its Vietnamese meaning.",
     "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."
    ]
   ],
   "meo": "Đội trả lời bằng tiếng Anh được 2 điểm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Phiếu ra lớp · Exit ticket",
    "en": "Exit ticket"
   },
   "tieu": {
    "vi": "Trước khi ra về",
    "en": "Before you leave"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mô tả phân tử ở ba thể bằng tiếng Việt và tiếng Anh.",
       "en": "Describe the particles in the three states in Vietnamese and in English."
      },
      {
       "vi": "Trong lúc nước đang sôi, nhiệt độ thay đổi thế nào?",
       "en": "How does the temperature change while water is boiling?"
      },
      {
       "vi": "Kể tên bốn quá trình chuyển thể.",
       "en": "Name four changes of state."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Gợi ý câu 2: nhiệt độ không đổi (100 °C ở 1 atm).",
      "en": "Hint for question 2: it stays the same (100 °C at 1 atm)."
     }
    }
   ],
   "giang": [
    [
     "Answer the questions on your exit ticket.",
     "Trả lời các câu trên phiếu ra lớp."
    ]
   ],
   "meo": "Thu phiếu, đọc nhanh để biết lớp còn vướng chỗ nào."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bài sau: nội năng, định luật I nhiệt động lực học. Về nhà làm đề tự luyện Bài 1 trên Góc Lý Tin.",
      "en": "Next lesson: internal energy and the first law. At home, do the Lesson 1 practice test on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Thank you, class. See you next time.",
     "Cảm ơn cả lớp. Hẹn gặp lại."
    ]
   ]
  }
 ]
};
