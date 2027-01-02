/* Góc Lý - Tin: ghi lớp, chương, bài và gắn video thí nghiệm thật (YouTube) cho từng mô phỏng.
   CHUONG: chương theo chương trình Vật lí hiện hành (không ghi tên bộ sách). VIDEO_THAT: tệp mô phỏng → video YouTube đúng hiện tượng.
   xem: 1 là video chọn theo tiêu đề, thầy cô nên xem trước khi dùng. Dùng chung cho trang chủ (thẻ mô phỏng) và từng trang mô phỏng. */
var GLT_CHUONG = {"10": [[1, 3, "I", "Mở đầu", "Introduction"], [4, 12, "II", "Động học", "Kinematics"], [13, 22, "III", "Động lực học", "Dynamics"], [23, 27, "IV", "Năng lượng, công, công suất", "Energy, work and power"], [28, 30, "V", "Động lượng", "Momentum"], [31, 32, "VI", "Chuyển động tròn", "Circular motion"], [33, 34, "VII", "Biến dạng của vật rắn. Áp suất chất lỏng", "Deformation of solids. Liquid pressure"]], "11": [[1, 7, "I", "Dao động", "Oscillations"], [8, 15, "II", "Sóng", "Waves"], [16, 21, "III", "Điện trường", "Electric field"], [22, 26, "IV", "Dòng điện. Mạch điện", "Electric current. Circuits"]], "12": [[1, 7, "I", "Vật lí nhiệt", "Thermal physics"], [8, 13, "II", "Khí lí tưởng", "Ideal gases"], [14, 20, "III", "Từ trường", "Magnetic field"], [21, 26, "IV", "Vật lí hạt nhân", "Nuclear physics"]]};
var GLT_VIDEO_THAT = {
"vl10-thang-do-dai": {"yt": "0fKBhvDjuy0", "ten": "Powers of Ten (1977, Eames Office)", "xem": 1},
"vl11-con-lac-hai-noi": {"yt": "KDp1tiUsZw8", "ten": "Hammer vs feather on the Moon (Apollo 15)", "xem": 1},
"vl11-nang-luong-dao-dong": {"yt": "RlDERVoURCw", "ten": "Bowling ball nose basher (lecture demo)", "xem": 1},
"vl11-thang-song-dien-tu": {"yt": "FgKk-n6MSVo", "ten": "Seeing infrared waves with a phone camera", "xem": 1},
"vl10-thang-may": {"yt": "vH5j8FUnvaU", "ten": "A bathroom scale in an elevator", "xem": 1},
"vl11-dien-truong-deu": {"yt": "j0K_MX0Hh74", "ten": "Electric field between parallel plates (lecture demo)", "xem": 1},
"vl12-dong-co-dien": {"yt": "lzxf5JVi2O4", "ten": "Physics lab: a simple electric motor", "xem": 1},
"vl11-coulomb": {"yt": "5a5mB7HMhHg", "ten": "Testing Coulomb's law with a mass balance", "xem": 1},
"vl11-tu-dien": {"yt": "NLRIAxnW9CE", "ten": "Charge and discharge a capacitor through a light bulb", "xem": 1},
"vl11-con-lac-don": {"yt": "WRGZkMbOCVU", "ten": "Simple pendulum practical: measuring the period", "xem": 1},
"vl10-mat-trang": {"yt": "Dnj6fQJjVXY", "ten": "Classroom demonstration: phases of the Moon", "xem": 1},
"vl10-drone": {"yt": "_zs6FwKjUE8", "ten": "Quadcopter in a box on a scale: does the weight change?", "xem": 1},
"vl10-luc-chuyen-dong": {"yt": "7P5HHFYL7xo", "ten": "Newton's second law on an air track with light gates"},
"vl10-thanh-ban-le-bua": {"yt": "KEtXNnAvknM", "ten": "Hammer hanging from a ruler at the table edge"},
"vl12-thang-nhiet-do": {"yt": "xcyU8oXBn6k", "ten": "Mixing hot and cold water seen through an infrared camera"},
"vl11-mach-dien": {"yt": "iXxlM9pS_lw", "ten": "Ammeters and voltmeters in series and parallel circuits"},
"vl11-cong-suat-dien": {"yt": "8XvLc6VlpI8", "ten": "Incandescent, CFL and LED bulbs compared (KQED QUEST)"},
"vl10-chuyen-dong-nem": {"yt": "FHTcCT2b7Ko", "ten": "The falling bodies apparatus \u2013 drop one ball, project the other"},
"vl10-dinh-luat-3": {"yt": "dCF--YOjiOw", "ten": "Newton's third law of motion (NASA STEMonstrations)"},
"vl10-sai-so": {"yt": "esfy8_u01KA", "ten": "Determining g using a free-fall method"},
"vl10-tron-deu": {"yt": "amVeCB7sJQI", "ten": "A stopper whirled on a string"},
"vl11-cong-huong": {"yt": "EyUxpkdAt00", "ten": "Barton's pendulums \u2013 driven resonance"},
"vl11-dao-dong-dieu-hoa": {"yt": "ZlleypTKfGY", "ten": "Circular motion vs mass on a spring"},
"vl11-cuong-do-dong-dien": {"yt": "iXxlM9pS_lw", "ten": "Ammeters in series and parallel circuits"},
"vl11-nguon-ket-hop": {"yt": "UMkAXvWIRY4", "ten": "Ripple tank: interference of two point sources"},
"vl12-ap-suat-khi": {"yt": "OgVyABju3Vg", "ten": "A kinetic model of a gas on the ISS"},
"vl12-cam-ung-dien-tu": {"yt": "AAD_aHLrbFQ", "ten": "Magnet, coil and galvanometer"},
"vl12-cau-truc-chat": {"yt": "2Lthk5K3z7A", "ten": "Brownian motion of smoke particles"},
"vl12-cau-truc-hat-nhan": {"yt": "XBqHkraf8iE", "ten": "The gold-foil experiment (a re-creation)"},
"vl12-dinh-luat-1": {"yt": "ElRq5v8GZEg", "ten": "Fire syringe: fast compression lights cotton"},
"vl12-song-dien-tu": {"yt": "fseY0rgSpWM", "ten": "Hertz's spark-gap apparatus"},
"vl12-may-dem-geiger": {"yt": "PQRl2dZ_vWk", "ten": "Alpha, beta and gamma radiation with a counter"},
"vl10-do-thi-dt": {
"yt": "Mjnu5ePzXDM",
"ten": "Đi bộ trước cảm biến chuyển động để vẽ đồ thị vị trí – thời gian (Flipping Physics)",
"xem": 0
},
"vl10-do-toc-do": {
"yt": "kKk7R-KNwKI",
"ten": "Thực hành đo tốc độ của vật chuyển động – Bài 6, Vật lí 10",
"xem": 0
},
"vl10-bien-doi-deu": {
"yt": "NiaoU2UX8mg",
"ten": "Xe lăn xuống máng nghiêng qua hai cổng quang điện (tiếng Anh)",
"xem": 0
},
"vl10-mang-nghieng-1357": {
"yt": "kjx0vECLxgg",
"ten": "Máng lăn có chuông của Galilei: bi lăn nhanh dần đều (Bruce Yeany)",
"xem": 0
},
"vl10-nem-ngang-tha-roi": {
"yt": "FHTcCT2b7Ko",
"ten": "Video: bộ thí nghiệm thả rơi – ném ngang hai viên bi",
"xem": 0
},
"vl10-tong-hop-luc": {
"yt": "b1OcWF2Q83g",
"ten": "Thực hành tổng hợp, phân tích lực đồng quy (tiếng Việt)",
"xem": 0
},
"vl10-luc-song-song": {
"yt": "H9katVGy29o",
"ten": "Video: Bài 22 – Thực hành tổng hợp lực (Học liệu số online)",
"xem": 0
},
"vl10-galileo": {
"yt": "0xheym1tmeM",
"ten": "Thí nghiệm thật: máng nghiêng Galilei và quán tính",
"xem": 0
},
"vl10-newton-2": {
"yt": "7P5HHFYL7xo",
"ten": "Thí nghiệm định luật 2 Newton với máng đệm khí và cổng quang",
"xem": 0
},
"vl10-ma-sat": {
"yt": "5HJ9X3JAgKk",
"ten": "Đo lực ma sát bằng bộ thí nghiệm ma sát (tiếng Việt)",
"xem": 0
},
"vl10-tha-trung": {
"yt": "7RSUjxiZnME",
"ten": "Ném quả trứng vào tấm ga trải giường",
"xem": 0
},
"vl10-moment-luc": {
"yt": "f4wMIKPfjrA",
"ten": "Thí nghiệm moment lực, điều kiện cân bằng (tiếng Việt)",
"xem": 0
},
"vl10-bua-thuoc": {
"yt": "KEtXNnAvknM",
"ten": "Búa treo trên thước ở mép bàn – trọng tâm thấp hơn điểm tựa (thí nghiệm thật)",
"xem": 0
},
"vl10-con-lac-sat-mui": {
"yt": "zBcqS9mDifk",
"ten": "Con lắc quả bóng bowling (thí nghiệm thật)",
"xem": 0
},
"vl10-co-nang": {
"yt": "zBcqS9mDifk",
"ten": "Con lắc quả bóng bowling (thí nghiệm thật)",
"xem": 0
},
"vl10-hieu-suat": {
"yt": "rklgcBdHjTs",
"ten": "Đo hiệu suất động cơ điện nâng vật (thí nghiệm thật)",
"xem": 0
},
"vl10-cong-suat": {
"yt": "lptgTLsZINA",
"ten": "Đo công suất khi chạy lên cầu thang (thí nghiệm thật)",
"xem": 0
},
"vl10-va-cham": {
"yt": "DfixfBRZXMY",
"ten": "Kiểm chứng định luật bảo toàn động lượng bằng băng đệm khí",
"xem": 0
},
"vl10-tron-dung": {
"yt": "amVeCB7sJQI",
"ten": "Quay nút cao su bằng sợi dây (thomaspalmerphysics)",
"xem": 0
},
"vl10-hooke": {
"yt": "QQCJeAqBumE",
"ten": "Thí nghiệm định luật Hooke: treo quả nặng, đo độ dãn (Malmesbury Education)",
"xem": 0
},
"vl10-chai-thung-lo": {
"yt": "uXZi5Fw3Ytk",
"ten": "Chai nước đục lỗ: áp suất thay đổi theo độ sâu (Physics Rox by Ms Hoo)",
"xem": 0
},
"vl10-ap-suat-chat-long": {
"yt": "8MBV7PUvoUg",
"ten": "Thí nghiệm đo lực đẩy Archimedes (tiếng Việt)",
"xem": 0
},
"vl10-roi-tu-do": {
"yt": "MlOjCh3YesI",
"ten": "Bài 11. Thực hành: Đo gia tốc rơi tự do (Vật lí 10, tiếng Việt)",
"xem": 0
},
"vl10-roi-trai-dat-mat-trang": {
"yt": "E43-CfukEgs",
"ten": "Bóng bowling và lông chim rơi trong buồng chân không (BBC, Brian Cox)",
"xem": 0
},
"vl11-tron-deu-dieu-hoa": {
"yt": "ZlleypTKfGY",
"ten": "Chuyển động tròn đều và con lắc lò xo (video thí nghiệm thật)",
"xem": 0
},
"vl11-con-lac-barton": {
"yt": "EyUxpkdAt00",
"ten": "Con lắc Barton – cộng hưởng của các con lắc (video thí nghiệm thật)",
"xem": 0
},
"vl11-song-co": {
"yt": "sRbSQ9wGA1I",
"ten": "Sóng dọc và sóng ngang trên lò xo ống (video thí nghiệm thật)",
"xem": 0
},
"vl11-dao-dong-ki": {
"yt": "rJBMtUGxqDg",
"ten": "Âm thoa trên dao động kí (thí nghiệm biểu diễn, ĐH Wisconsin–Madison)",
"xem": 0
},
"vl11-giao-thoa": {
"yt": "UMkAXvWIRY4",
"ten": "Khay sóng: giao thoa của hai nguồn điểm (video thí nghiệm thật)",
"xem": 0
},
"vl11-khe-young": {
"yt": "x_0TWhJ1nh4",
"ten": "Laze qua hai khe hẹp (video thí nghiệm thật)",
"xem": 0
},
"vl11-song-dung": {
"yt": "-gr7KmTOrx0",
"ten": "Sóng dừng trên dây – thí nghiệm thật (video)",
"xem": 0
},
"vl11-toc-do-am": {
"yt": "cthCLX_9rRQ",
"ten": "Ống cộng hưởng âm – đo tốc độ âm (video thí nghiệm, UniServe Science)",
"xem": 0
},
"vl11-dinh-luat-ohm": {
"yt": "Na84bIP8BE0",
"ten": "Điện trở, kiểm chứng định luật Ohm (tiếng Việt)",
"xem": 0
},
"vl11-pin-chanh": {
"yt": "WXBMxeV2lOw",
"ten": "Pin chanh: đo hiệu điện thế (PASCO, thí nghiệm thật)",
"xem": 0
},
"vl11-nguon-dien": {
"yt": "vSHGgmUy7Vc",
"ten": "Đo điện trở trong của pin (Physics Online, thí nghiệm thật)",
"xem": 0
},
"vl12-chuyen-dong-brown": {
"yt": "2Lthk5K3z7A",
"ten": "Chuyển động Brown của hạt khói trong không khí (buồng khói)",
"xem": 0
},
"vl12-nen-khi-dot-bong": {
"yt": "ElRq5v8GZEg",
"ten": "Nén khí thật nhanh làm bông bốc cháy (ống nén đốt)",
"xem": 0
},
"vl12-nhiet-luong-ke": {
"yt": "ia0QATYc5jk",
"ten": "Thí nghiệm thật: đo nhiệt dung riêng của nước bằng dây đun",
"xem": 0
},
"vl12-muc-nong-lanh": {
"yt": "DBRX9pu7Nhs",
"ten": "Túi trà trong nước nóng và nước lạnh (video thật)",
"xem": 0
},
"vl12-khi-li-tuong": {
"yt": "Nn08kwmPbcQ",
"ten": "Thí nghiệm định luật Boyle với xi lanh và áp kế (video thật)",
"xem": 0
},
"vl12-xi-lanh-pv": {
"yt": "i4CcQQil00k",
"ten": "Thí nghiệm kiểm tra định luật Boyle (tiếng Việt)",
"xem": 0
},
"vl12-bong-bay-chuong-hut": {
"yt": "B1UmK90s1fA",
"ten": "Quả bóng trong chuông hút chân không",
"xem": 0
},
"vl12-phuong-trinh-trang-thai": {
"yt": "2L_ncrFyBy4",
"ten": "Áp suất – nhiệt độ của khí ở thể tích không đổi (video thật)",
"xem": 0
},
"vl12-tu-truong": {
"yt": "eUdDIdnqTtE",
"ten": "Từ phổ của dòng điện thẳng bằng mạt sắt",
"xem": 0
},
"vl12-luc-tu": {
"yt": "X31bjQpjb9s",
"ten": "Đo lực từ F = BIL bằng cân điện tử (thực hành A-level)",
"xem": 0
},
"vl12-nam-cham-lo-xo": {
"yt": "AAD_aHLrbFQ",
"ten": "Nam châm, cuộn dây và điện kế – thí nghiệm quan sát (video thật)",
"xem": 0
},
"vl12-may-phat-dien": {
"yt": "x7fsqiwa78o",
"ten": "Máy phát điện xoay chiều nối với dao động kí (video thật)",
"xem": 0
},
"vl12-dong-foucault": {
"yt": "0b0V0impJ_E",
"ten": "Con lắc dòng Foucault: tấm nhôm đi qua nam châm (video thật)",
"xem": 0
},
"vl12-phan-hach-day-chuyen": {
"yt": "vjqIJW_Qr3c",
"ten": "Mô hình phân hạch dây chuyền bằng bẫy chuột (Harvard)",
"xem": 0
},
"vl12-lo-phan-ung": {
"yt": "hDN9n9S7_OU",
"ten": "Lò phản ứng nghiên cứu TRIGA (Slovenia): rút nhanh thanh điều khiển",
"xem": 0
},
"vl12-tia-phong-xa": {
"yt": "PQRl2dZ_vWk",
"ten": "Khả năng đâm xuyên của tia α, β, γ (video thí nghiệm có ống đếm)",
"xem": 0
},
"vl12-phong-xa": {
"yt": "AulNVCMwLsk",
"ten": "Đo chu kì bán rã của protactinium-234m bằng ống đếm Geiger",
"xem": 0
},
"vl12-chuyen-the": {
"yt": "yuIIiLO3G-Q",
"ten": "Thí nghiệm thật: đo nhiệt nóng chảy riêng của nước đá bằng dây đun",
"xem": 0
},
"vl10-slinky-roi": {
"yt": "59dANJTLbyo",
"ten": "Slinky drop explanation (1000 fps slow mo)",
"xem": 0
},
"vl10-sach-xen-trang": {
"yt": "R1UVWB484QU",
"ten": "Is it really impossible to pull apart two interleaved phone books?",
"xem": 0
},
"vl10-quan-tinh-dong-xu": {
"yt": "JmjtWO2iBMg",
"ten": "Why does a coin, placed on a card, drop into the tumbler when the card is flicked?",
"xem": 0
},
"vl10-bong-chong": {
"yt": "yhTz_6NFmV0",
"ten": "Tennis ball + Basketball momentum (Homemade Science with Bruce Yeany)",
"xem": 0
},
"vl10-nen-bap-benh": {
"yt": "3r2tgHRMFd4",
"ten": "Physics experiment: Candle see-saw",
"xem": 0
},
"vl10-ten-lua-bong-bay": {
"yt": "TfZsGy_q9zA",
"ten": "Balloon Rocket Science Experiment",
"xem": 1
},
"vl10-ten-lua-nuoc": {
"yt": "BjtrqDqHIs8",
"ten": "Water Rocket Launch Slow motion",
"xem": 0
},
"vl10-bong-tren-dinh": {
"yt": "Xsp7sa0o-mk",
"ten": "Bed of Nails – Balloon & Nails Experiment",
"xem": 1
},
"vl10-coc-up-bia": {
"yt": "-6Ta8-vwbuY",
"ten": "Upside Down Glass Of Water Trick",
"xem": 0
},
"vl10-con-lac-newton": {
"yt": "eUSTw8nLfZM",
"ten": "Newton's Cradle in Slow Motion",
"xem": 0
},
"vl10-chim-thang-bang": {
"yt": "24D3SDAjnr0",
"ten": "Balancing Bird – Center of Mass (Science Ireland)",
"xem": 0
},
"vl10-vong-xiec": {
"yt": "-jnfJ0vxiVo",
"ten": "Dynamics Demo: Loop the Loop",
"xem": 0
},
"vl10-con-lac-non": {
"yt": "NfhGH68AVMs",
"ten": "Conical Pendulum Demonstration and Problem",
"xem": 1
},
"vl10-may-atwood": {
"yt": "nWl_BXCVHO8",
"ten": "Physics Corner demo: Atwood's Machine",
"xem": 1
},
"vl11-vo-ly-am-thanh": {
"yt": "X3uKmTdgmQg",
"ten": "Shattering a Wine Glass with Sound (The Slow Mo Guys)",
"xem": 0
},
"vl11-chuong-chan-khong": {
"yt": "hIOqX4uJtYY",
"ten": "The Bell Jar Experiment – Sound",
"xem": 0
},
"vl11-chladni": {
"yt": "YedgubRZva8",
"ten": "Sand Vibration Patterns – Chladni Plate",
"xem": 0
},
"vl11-ong-rubens": {
"yt": "iZlVBbvkuug",
"ten": "Ruben's Tube – Standing Wave Flame Tube",
"xem": 0
},
"vl11-tia-nuoc-cong": {
"yt": "yyf-lOU_I1I",
"ten": "Bending streams of water with a static charge (Bruce Yeany)",
"xem": 0
},
"vl11-con-lac-cat": {
"yt": "Bud1uvDMOzU",
"ten": "Sand Pendulum – Simple and Complex Harmonic Motion",
"xem": 1
},
"vl11-qua-cau-nhiem-dien": {
"yt": "dmqVE0hxZkI",
"ten": "5A20.20 – Pith Balls",
"xem": 0
},
"vl11-qua-cau-giua-hai-ban": {
"yt": "1zmxW_XRnik",
"ten": "Bouncing ball between charged plates",
"xem": 0
},
"vl12-trung-vao-chai": {
"yt": "0bFx-hkwvbQ",
"ten": "Egg in a Bottle Air Pressure Experiment",
"xem": 0
},
"vl12-lon-bep": {
"yt": "XkjzxpYUDJY",
"ten": "Collapsing Can Experiment – Hot Can vs Cold Water",
"xem": 0
},
"vl12-nguoi-nhai": {
"yt": "KJZvvP83zcI",
"ten": "Gas Laws: Pressure vs Volume; Cartesian Diver",
"xem": 0
},
"vl12-lenz-ong-dong": {
"yt": "N7tIi71-AjA",
"ten": "Lenz's Law with Copper Pipe",
"xem": 0
},
"vl12-vong-nhay-thomson": {
"yt": "Ssi2TzUMNJY",
"ten": "Thomson's Jumping Ring",
"xem": 0
},
"vl12-dong-co-don-cuc": {
"yt": "0DwHz0zRIGM",
"ten": "How to Make a Homopolar Motor",
"xem": 0
},
"vl12-nen-trong-coc": {
"yt": "LjWY-YyRec0",
"ten": "Candle and Water Experiment Explained (Correctly)",
"xem": 0
},
"vl12-bong-bay-mieng-chai": {
"yt": "tzjHwwFTaBI",
"ten": "Hot and Cold Balloon Experiment",
"xem": 1
},
"vl12-soi-xi-lanh": {
"yt": "EF5NUCym3pE",
"ten": "You can boil water at room temperature in your own hands",
"xem": 0
},
"vl12-bong-nuoc-nen": {
"yt": "QuWBtMy8L5A",
"ten": "4B50.25 – Water Balloon Heat Capacity",
"xem": 0
},
"vl12-oersted-la-ban": {
"yt": "IYWFFxAAZps",
"ten": "Oersted's experiment",
"xem": 0
},
"vl12-long-faraday": {
"yt": "SpFNAcMVxQI",
"ten": "Cell Phone Faraday Cage",
"xem": 0
},
"vl12-buong-may": {
"yt": "xwYSvzojFbo",
"ten": "Teaching Radioactivity: Diffusion cloud chamber class experiment",
"xem": 0
},
"vl11-dien-truong": {
"yt": "Fhp63yvJAHs",
"ten": "Electric field demo – with castor oil and semolina seeds",
"xem": 0
},
"vl11-tu-dien-den-led": {
"yt": "TDRuiPojQmE",
"ten": "Capacitor Charge & Discharge Demo with LED",
"xem": 0
},
"vl12-may-bien-ap": {
"yt": "AUO6N6VhXa4",
"ten": "Transformer Demo: Operation",
"xem": 0
},
"vl10-luc-can": {
"yt": "C6vv5J4vhPI",
"ten": "Demo – How Does Terminal Speed Depend on Mass?",
"xem": 1
},
"vl12-nuoc-va-dau": {
"yt": "LcHCrqnx7YI",
"ten": "Unterschied der spezifischen Wärmekapazität von Wasser und Öl (tiếng Đức)",
"xem": 1
},
"vl11-dot-nong-day-dan": {
"yt": "BFWru0rFkCE",
"ten": "Light Bulb vs nichrome heated wire resistance",
"xem": 1
}
};
function gltChuong(lop, bai) {
  if (/Chuyên đề/.test(String(bai))) return null;
  var n = parseInt(String(bai).replace(/[^0-9]+/, " ").trim(), 10), ds = GLT_CHUONG[lop] || [];
  for (var i = 0; i < ds.length; i++) if (n >= ds[i][0] && n <= ds[i][1]) return { so: ds[i][2], vi: ds[i][3], en: ds[i][4] };
  return null;
}
(function () {
  if (!document.querySelector(".bai-sgk") || !/\/mo-phong\//.test(location.pathname)) return;
  var tep = (location.pathname.split("/").pop() || "").replace(/\.html$/, ""), m = /^vl(1[012])-/.exec(tep);
  if (!m) return;
  var p = document.querySelector(".bai-sgk"), chu = p.textContent, b = /Bài\s*(\d+)/.exec(chu), c = b ? gltChuong(m[1], b[1]) : null;
  if (c) {
    var d = document.createElement("p"); d.className = "chuong-sgk";
    d.innerHTML = '<span class="vi">Lớp ' + m[1] + " · Chương " + c.so + ": " + c.vi + '</span><span class="en dong">Grade ' + m[1] + " · Chapter " + c.so + ": " + c.en + "</span>";
    p.parentNode.insertBefore(d, p);
  }
  var v = GLT_VIDEO_THAT[tep];
  if (!v || !/^[A-Za-z0-9_-]{11}$/.test(v.yt)) return;
  var cot = document.querySelector(".luoi > section"); if (!cot) return;
  var pd = "vi"; try { if (localStorage.getItem("phu-de") === "en") pd = "en"; } catch (e) {} // phụ đề bật sẵn: tiếng Việt nếu video có, không có thì YouTube hiện phụ đề mặc định (thường là tiếng Anh)
  var h = document.createElement("div"); h.className = "hop video-that";
  h.innerHTML = '<h2><span class="vi">Thí nghiệm thật</span><span class="en">Real experiment</span></h2>' +
    '<div class="vd-khung"><iframe loading="lazy" allowfullscreen title="' + v.ten.replace(/"/g, "&quot;") + '" src="https://www.youtube-nocookie.com/embed/' + v.yt + '?rel=0&cc_load_policy=1&cc_lang_pref=' + pd + '&hl=' + pd + '"></iframe></div>' +
    '<p class="vd-chu"><span class="vi">Video thí nghiệm thật đúng hiện tượng của mô phỏng này: </span><span class="en">A real experiment showing the same effect as this simulation: </span>' +
    '<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + v.yt + '">' + v.ten.replace(/</g, "&lt;") + " ↗</a></p>" +
    '<p class="vd-chu vd-dich"><span class="vi">Chưa có phụ đề tiếng Việt? Bấm bánh răng ⚙ trên video → Phụ đề → Tự động dịch → Tiếng Việt.</span><span class="en">No Vietnamese subtitles? Tap the gear ⚙ on the video → Subtitles/CC → Auto-translate → Vietnamese.</span></p>';
  cot.appendChild(h);
})();
