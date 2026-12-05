// Đề thi trắc nghiệm tổng hợp Thiết Kế Mạch Điện Tử 1 (402058 - TDTU) — Trọn bộ 120 câu kèm sơ đồ mạch gốc
// Nguồn: De_thi_TKMDT1_120_cau.pdf

window.MCQ_DE120 = [
  {
    id: 'D001', ch: 6, src: 'de120', img: 'assets/de120/q001.png',
    q: 'Mạch sau là mạch gì?',
    opts: ['Inverting differentiator', 'Inverting integrator', 'Non-inverting differentiator', 'Non-inverting integrator'],
    ans: 0,
    exp: 'Tụ $C$ mắc ở nhánh ngõ vào cực đảo $(-)$, điện trở $R$ mắc ở nhánh hồi tiếp âm $\\Rightarrow$ mạch vi phân đảo (Inverting differentiator): $v_{out} = -RC\\frac{dv_{in}}{dt}$.'
  },
  {
    id: 'D002', ch: 2, src: 'de120',
    q: 'Loại nào sau đây KHÔNG phải vật liệu bán dẫn?',
    opts: ['Silicon', 'Silicone', 'Gallium arsenide', 'Germanium'],
    ans: 1,
    exp: 'Silicon (Si), Germanium (Ge) và Gallium Arsenide (GaAs) là vật liệu bán dẫn; còn <strong>Silicone</strong> là hợp chất polymer cách điện.'
  },
  {
    id: 'D003', ch: 5, src: 'de120', img: 'assets/de120/q003.png',
    q: 'Xác định tổng trở vào $Z_{in}$ của mạch khuếch đại liên tầng sau:',
    opts: ['$R_1 \\parallel R_2 \\parallel r_{\\pi 1}$', '$R_1 \\parallel R_2$', '$R_1 \\parallel R_2 \\parallel R_{E1}$', '$R_1 \\parallel R_2 + r_{\\pi 1}$'],
    ans: 0,
    exp: 'Ở chế độ AC, tụ thoát $C_{S1}$ ngắn mạch $R_{E1}$ xuống đất, nên trở kháng nhìn vào cực B của $Q_1$ là $r_{\\pi 1}$. Do đó $Z_{in} = R_1 \\parallel R_2 \\parallel r_{\\pi 1}$.'
  },
  {
    id: 'D004', ch: 4, src: 'de120', img: 'assets/de120/q004.png',
    q: 'Xác định $R_{in}$ và $R_o$ của mạch khuếch đại MOSFET sau (bỏ qua $r_o$):',
    opts: ['$R_{in} = \\infty,\\; R_o = 0$', '$R_{in} = 0,\\; R_o = R_D$', '$R_{in} = R_{sig},\\; R_o = R_D$', '$R_{in} = \\infty,\\; R_o = R_D$'],
    ans: 3,
    exp: 'Đây là mạch Common Source (CS). Do dòng cổng $i_g = 0$ nên $R_{in} = \\infty$; bỏ qua $r_o$ thì trở kháng ra nhìn từ cực D là $R_o = R_D$.'
  },
  {
    id: 'D005', ch: 1, src: 'de120',
    q: 'Tín hiệu điện áp (voltage) là loại tín hiệu gì?',
    opts: ['Complex signal', 'Analog signal', 'Discrete-time signal', 'Digital signal'],
    ans: 1,
    exp: 'Tín hiệu điện áp biến thiên liên tục theo cả thời gian và biên độ nên là tín hiệu tương tự (Analog signal).'
  },
  {
    id: 'D006', ch: 3, src: 'de120',
    q: 'Mối quan hệ về pha giữa input/output của mạch E chung (Common Emitter) là:',
    opts: ['Không có quan hệ về pha', 'Cùng pha', 'Ngược pha', 'Lệch pha $90^\\circ$'],
    ans: 2,
    exp: 'Mạch khuếch đại cực phát chung (CE) có độ lợi $A_v = -g_m R_C\' < 0$ nên tín hiệu ra ngược pha $180^\\circ$ so với tín hiệu vào.'
  },
  {
    id: 'D007', ch: 5, src: 'de120', img: 'assets/de120/q007.png',
    q: 'Xác định tên của cặp transistor sau:',
    opts: ['Darlington pair', 'Common base pair', 'Feedback pair', 'Single emitter pair'],
    ans: 2,
    exp: 'Cặp transistor khác loại NPN–PNP ghép hồi tiếp vòng kín (còn gọi là Sziklai pair hay Feedback pair).'
  },
  {
    id: 'D008', ch: 4, src: 'de120',
    q: 'Transistor nào chiếm ưu thế trong lĩnh vực điện tử hiện đại (modern electronics)?',
    opts: ['Thyristor', 'BJT', 'BJT và FET', 'FET'],
    ans: 3,
    exp: 'Trong điện tử hiện đại và vi mạch tích hợp (VLSI), transistor trường FET (đặc biệt là MOSFET/CMOS) chiếm ưu thế nhờ mật độ tích hợp cao và công suất tĩnh cực thấp.'
  },
  {
    id: 'D009', ch: 2, src: 'de120',
    q: 'Diode nào trong cơ chế hoạt động có quá trình hấp thụ hạt photon và chuyển thành điện tích?',
    opts: ['Photo diode', 'Germanium diode', 'LED', 'Silicon diode'],
    ans: 0,
    exp: 'Photodiode (quang diode) hấp thụ ánh sáng (photon) tạo cặp electron–lỗ trống sinh ra dòng điện ngược tỷ lệ với cường độ sáng.'
  },
  {
    id: 'D010', ch: 1, src: 'de120',
    q: 'Một nguồn tín hiệu điện (electric signal source) thường được biểu diễn ở dạng Thevenin khi:',
    opts: ['$V_{TH}$ nhỏ', '$V_{TH}$ lớn', '$R_{TH}$ lớn', '$R_{TH}$ nhỏ'],
    ans: 3,
    exp: 'Theo Slide Chương 1, biểu diễn Thevenin (nguồn áp nối tiếp $R_s$) được ưu tiên khi nội trở $R_s$ ($R_{TH}$) nhỏ.'
  },
  {
    id: 'D011', ch: 3, src: 'de120',
    q: 'Giao điểm của đường tải (load line) và đường cong đặc tuyến I–V xác định:',
    opts: ['Phân cực thuận', 'Đường cong đặc tuyến', 'Phân tích đường tải', 'Điểm hoạt động Q'],
    ans: 3,
    exp: 'Giao điểm giữa đường tải DC và đường đặc tuyến I–V chính là điểm làm việc tĩnh Q (Quiescent point).'
  },
  {
    id: 'D012', ch: 6, src: 'de120', img: 'assets/de120/q012.png',
    q: 'Xác định biểu thức điện áp vào vi sai $v_{id}$ của mạch sau:',
    opts: [
      '$v_{id} = v_o\\frac{R_1}{R_1+R_2}$',
      '$v_{id} = v_i - v_o\\frac{R_2}{R_1+R_2}$',
      '$v_{id} = v_i - v_o\\frac{R_1}{R_1+R_2}$',
      '$v_{id} = -v_o\\frac{R_1}{R_1+R_2}$'
    ],
    ans: 2,
    exp: 'Ta có $v_+ = v_i$ và $v_- = v_1 = v_o\\frac{R_1}{R_1+R_2}$, suy ra $v_{id} = v_+ - v_- = v_i - v_o\\frac{R_1}{R_1+R_2}$.'
  },
  {
    id: 'D013', ch: 1, src: 'de120',
    q: 'Những linh kiện nào sau đây là linh kiện tích cực (active component)?',
    opts: ['Transistor, inductor, resistor', 'Diode, transistor, silicon controlled rectifier (SCR)', 'Diode, transistor, resistor', 'Diode, capacitor, resistor'],
    ans: 1,
    exp: 'Linh kiện tích cực (active) gồm Diode, Transistor (BJT/FET), SCR, Op-Amp...; còn điện trở (R), tụ điện (C), cuộn cảm (L) là linh kiện thụ động (passive).'
  },
  {
    id: 'D014', ch: 5, src: 'de120', img: 'assets/de120/q014.png',
    q: 'Xác định tên của cặp transistor sau:',
    opts: ['Feedback pair', 'Single emitter pair', 'Darlington pair', 'Common base pair'],
    ans: 2,
    exp: 'Hai BJT cùng loại ghép nối tiếp cực $E_1$ vào $B_2$ và chung cực $C$ là cặp <strong>Darlington pair</strong> ($\\beta_{eq} \\approx \\beta_1\\beta_2$).'
  },
  {
    id: 'D015', ch: 6, src: 'de120', img: 'assets/de120/q015.png',
    q: 'Cho mạch như hình vẽ, xác định $V_{out}$ biết Op-Amp là lý tưởng:',
    opts: ['$V_{out} = \\frac{-R_f}{R_{in}} V_{in}$', '$V_{out} = \\frac{R_f}{R_{in}} V_{in}$', '$V_{out} = 0$', '$V_{out} = V_{in}$'],
    ans: 0,
    exp: 'Mạch khuếch đại đảo (Inverting Amplifier): chân $(-)$ là đất ảo nên $V_{out} = -\\frac{R_f}{R_{in}}V_{in}$.'
  },
  {
    id: 'D016', ch: 4, src: 'de120', img: 'assets/de120/q016.png',
    q: 'Phát biểu nào đúng đối với mạch sau?',
    opts: [
      'Mạch phân cực DC cho MOSFET',
      '$R_S$ là điện trở feedback của mạch phân cực',
      'Mạch phân cực MOSFET có điện áp tại cực D bằng điện áp tại cực S',
      '$R_G$ là điện trở feedback của mạch phân cực'
    ],
    ans: 0,
    exp: 'Đây là mạch phân cực DC cho MOSFET dùng nguồn đôi $+V_{DD}, -V_{SS}$ với điện trở $R_G$ cố định $V_G = 0$ và $R_S$ ổn định dòng $I_D$.'
  },
  {
    id: 'D017', ch: 1, src: 'de120',
    q: 'Một tín hiệu có thể được biểu diễn dưới dạng:',
    opts: [
      'Tổng của các hàm sinusoid theo thời gian',
      'Hàm theo dòng điện',
      'Hàm theo thời gian',
      'Hàm theo thời gian hoặc tổng của các hàm sinusoid theo thời gian'
    ],
    ans: 3,
    exp: 'Một tín hiệu có thể biểu diễn trong miền thời gian $x(t)$ hoặc trong miền tần số như tổng các sóng hình sin (chuỗi/biến đổi Fourier).'
  },
  {
    id: 'D018', ch: 3, src: 'de120',
    q: 'Tụ coupling là _____ cho phân tích DC, và có _____ cho phân tích AC:',
    opts: ['Hở mạch, trở kháng lớn', 'Hở mạch, trở kháng nhỏ', 'Không có ý nào ở trên', 'Ngắn mạch, trở kháng nhỏ'],
    ans: 1,
    exp: 'Với DC ($f = 0$), $X_C = \\frac{1}{2\\pi f C} = \\infty$ (hở mạch); với AC ở dải tần làm việc, $X_C$ rất nhỏ (xem như ngắn mạch).'
  },
  {
    id: 'D019', ch: 5, src: 'de120', img: 'assets/de120/q019.png',
    q: 'Xác định dòng tĩnh $I_C$ của mạch khuếch đại vi sai BJT đối xứng sau:',
    opts: [
      '$I_C \\approx \\frac{V_{CC}-V_{BE}}{R_C}$',
      '$I_C \\approx \\frac{V_{CC}-V_{BE}}{2R_C}$',
      '$I_C \\approx \\frac{V_{EE}-V_{BE}}{2R_{EE}}$',
      '$I_C \\approx \\frac{V_{EE}-V_{BE}}{R_{EE}}$'
    ],
    ans: 2,
    exp: 'Hai cực B nối đất nên $V_E = -V_{BE}$. Dòng tổng qua $R_{EE}$ là $2I_E = \\frac{V_{EE}-V_{BE}}{R_{EE}}$, suy ra $I_C \\approx I_E = \\frac{V_{EE}-V_{BE}}{2R_{EE}}$.'
  },
  {
    id: 'D020', ch: 6, src: 'de120', img: 'assets/de120/q020.png',
    q: 'Xác định điện áp ngõ ra $V_O$ theo điện áp lệch $V_{OS}$:',
    opts: [
      '$V_O = V_{OS}\\left(1 - \\frac{R_2}{R_1}\\right)$',
      '$V_O = V_{OS}\\left(-1 + \\frac{R_2}{R_1}\\right)$',
      '$V_O = V_{OS}\\left(1 + \\frac{R_2}{R_1}\\right)$',
      '$V_O = V_{OS}\\left(1 + \\frac{R_1}{R_2}\\right)$'
    ],
    ans: 2,
    exp: 'Nguồn $V_{OS}$ đặt tại cực không đảo $(+)$ nên được khuếch đại theo công thức khuếch đại không đảo: $V_O = V_{OS}\\left(1 + \\frac{R_2}{R_1}\\right)$.'
  },
  {
    id: 'D021', ch: 1, src: 'de120',
    q: 'Một nguồn tín hiệu điện (electric signal source) có thể được biểu diễn dưới dạng nào?',
    opts: ['Norton form hoặc Thevenin form', 'Norton Voltage form', 'Thevenin Current form', 'Kirchhoff form'],
    ans: 0,
    exp: 'Nguồn tín hiệu điện được biểu diễn tương đương bằng dạng Thevenin (nguồn áp + $R_s$ nối tiếp) hoặc dạng Norton (nguồn dòng + $R_s$ song song).'
  },
  {
    id: 'D022', ch: 2, src: 'de120',
    q: 'Có 3 Zener diode $Z_1, Z_2, Z_3$ với $V_Z$ tương ứng là $3\\text{ V}, 5\\text{ V}, 7\\text{ V}$ và $I_{Z\\min}$ tương ứng là $10\\text{ mA}, 18\\text{ mA}, 15\\text{ mA}$. Muốn thiết kế mạch ổn áp $10\\text{ V}$ thì:',
    opts: [
      'Dùng $Z_1$ mắc nối tiếp với $Z_3$, dòng nhánh $I_Z \\ge 10\\text{ mA}$',
      'Dùng $Z_1$ mắc nối tiếp với $Z_3$, dòng nhánh $I_Z \\ge 15\\text{ mA}$',
      'Dùng $Z_1$ mắc nối tiếp với $Z_2$ và $Z_3$, dòng nhánh $I_Z \\ge 10\\text{ mA}$',
      'Dùng $Z_1$ mắc nối tiếp với $Z_2$ và $Z_3$, dòng nhánh $I_Z \\ge 18\\text{ mA}$'
    ],
    ans: 1,
    exp: 'Để có $10\\text{ V}$ ta ghép nối tiếp $Z_1 (3\\text{ V}) + Z_3 (7\\text{ V}) = 10\\text{ V}$. Vì mắc nối tiếp chung dòng nên để cả hai cùng ổn áp thì $I_Z \\ge \\max(10\\text{ mA}, 15\\text{ mA}) = 15\\text{ mA}$.'
  },
  {
    id: 'D023', ch: 4, src: 'de120', img: 'assets/de120/q023.png',
    q: 'Xác định biểu thức đúng cho điện áp $V_G$ của mạch phân cực MOSFET sau:',
    opts: [
      '$V_G = I_D R_S$',
      '$V_G = V_{GS} + I_D R_S$',
      '$V_G = \\frac{R_{G1}}{R_{G1}+R_{G2}}V_{DD}$',
      '$V_G = -V_{DD} + I_D(R_D + R_S)$'
    ],
    ans: 1,
    exp: 'Chú ý bẫy ở câu C (tử số phải là $R_{G2}$ mới đúng!). Còn câu B hoàn toàn chính xác vì $V_{GS} = V_G - V_S = V_G - I_D R_S \\Rightarrow V_G = V_{GS} + I_D R_S$.'
  },
  {
    id: 'D024', ch: 3, src: 'de120', img: 'assets/de120/q024.png',
    q: 'Trong mạch phân cực BJT PNP như hình bên dưới, xác định biểu thức $V_{EC}$ (xấp xỉ $I_E \\approx I_C$):',
    opts: [
      '$V_{EC} = 5 - (R_E + R_C)I_C$',
      '$V_{EC} = -10 + (R_E + R_C)I_C$',
      '$V_{EC} = -(R_E + R_C)I_C$',
      '$V_{EC} = 10 - (R_E + R_C)I_C$'
    ],
    ans: 3,
    exp: 'Viết KVL nhánh từ $+5\\text{ V}$ qua $R_E$, $V_{EC}$, $R_C$ xuống $-5\\text{ V}$: $5 - I_E R_E - V_{EC} - I_C R_C = -5 \\Rightarrow V_{EC} \\approx 10 - (R_E + R_C)I_C$.'
  },
  {
    id: 'D025', ch: 4, src: 'de120', img: 'assets/de120/q025.png',
    q: 'Mô hình nào sau đây là mô hình Hybrid-$\\pi$ của MOSFET ở chế độ tín hiệu nhỏ khi KHÔNG xét đến hiệu ứng điều biến độ dài kênh (channel-length modulation)?',
    opts: ['A', 'B và C', 'B', 'C và D'],
    ans: 0,
    exp: 'Khi bỏ qua hiệu ứng điều biến độ dài kênh ($\\lambda = 0 \\Rightarrow r_o = \\infty$), mô hình Hybrid-$\\pi$ không có điện trở $r_o$ song song nguồn dòng $g_m v_{gs}$ $\\Rightarrow$ Hình (A).'
  },
  {
    id: 'D026', ch: 6, src: 'de120', img: 'assets/de120/q026.png',
    q: 'Cho mạch như hình vẽ, xác định $V^+$ và $V^-$ biết Op-Amp là lý tưởng:',
    opts: [
      '$V^- = \\frac{R_1}{R_1+R_2}V_{out}$ và $V^+ = V_{in}$',
      '$V^+ = V^- = \\frac{R_1}{R_1+R_2}V_{out}$',
      '$V^+ = V^- = \\frac{R_1}{R_1+R_2}V_{in}$',
      '$V^- = \\frac{R_2}{R_1+R_2}V_{out}$ và $V^+ = V_{in}$'
    ],
    ans: 0,
    exp: 'Chân $(+)$ nối trực tiếp nguồn $V_{in}$ nên $V^+ = V_{in}$. Do $i_- = 0$, cầu chia áp $R_1, R_2$ cho $V^- = \\frac{R_1}{R_1+R_2}V_{out}$.'
  },
  {
    id: 'D027', ch: 1, src: 'de120',
    q: 'Một nguồn tín hiệu điện (electric signal source) thường được biểu diễn ở dạng Norton khi:',
    opts: ['$R_N$ nhỏ', '$I_N$ lớn', '$R_N$ lớn', '$I_N$ nhỏ'],
    ans: 2,
    exp: 'Biểu diễn Norton (nguồn dòng song song $R_N$) được ưu tiên khi nội trở $R_N$ lớn.'
  },
  {
    id: 'D028', ch: 3, src: 'de120',
    q: 'Trong mạch khuếch đại dùng BJT, khoảng $V_{CE}$ tối đa để sóng đầu ra không bị méo dạng được xác định dựa vào:',
    opts: [
      'Đường DCLL và tọa độ điểm tĩnh',
      'Đường đặc tuyến IV của transistor và tọa độ điểm tĩnh',
      'Đường IVLL và tọa độ điểm tĩnh',
      'Đường ACLL và tọa độ điểm tĩnh'
    ],
    ans: 3,
    exp: 'Khi có tín hiệu AC, điểm làm việc dao động quanh điểm Q dọc theo <strong>đường tải xoay chiều ACLL</strong>, nên biên độ $V_{CE}$ không méo được xác định từ ACLL và điểm tĩnh Q.'
  },
  {
    id: 'D029', ch: 5, src: 'de120', img: 'assets/de120/q029.png',
    q: 'Mạch sau là mạch gì?',
    opts: [
      'Mạch vi sai (differential amplifier) không đối xứng',
      'Mạch liên tầng direct coupling',
      'Mạch vi sai (differential amplifier) đối xứng',
      'Mạch liên tầng RC coupling'
    ],
    ans: 0,
    exp: 'Hai transistor $Q_1, Q_2$ chung cực $E$ qua $R_e = 300\\,\\Omega$ nhưng chỉ có nhánh $Q_1$ mắc $R_{c1} = 500\\,\\Omega$, còn cực $C$ của $Q_2$ nối thẳng $V_{CC}$ $\\Rightarrow$ mạch vi sai không đối xứng.'
  },
  {
    id: 'D030', ch: 2, src: 'de120',
    q: 'LED là viết tắt của loại diode gì?',
    opts: ['Light Emitting Diode', 'Least Emitting Diode', 'Lense Emitting Diode', 'Light Emerging Diode'],
    ans: 0,
    exp: 'LED = Light Emitting Diode (Diode phát quang).'
  },
  {
    id: 'D031', ch: 1, src: 'de120',
    q: 'Các thông số kỹ thuật tối thiểu cần để biểu diễn một tín hiệu sóng sin (sine wave) là:',
    opts: ['Giá trị peak to peak', 'Chu kỳ', 'Tần số và góc pha', 'Giá trị biên độ, tần số và góc pha'],
    ans: 3,
    exp: 'Sóng sin $v(t) = V_p \\sin(2\\pi f t + \\phi)$ cần đủ 3 tham số: biên độ ($V_p$), tần số ($f$) và góc pha ($\\phi$).'
  },
  {
    id: 'D032', ch: 4, src: 'de120', img: 'assets/de120/q032.png',
    q: 'Mô hình nào sau đây là mô hình T của MOSFET ở chế độ tín hiệu nhỏ khi KHÔNG xét đến ảnh hưởng của độ dài kênh truyền (channel length modulation effect)?',
    opts: ['C và D', 'Không có mô hình nào', 'B và C', 'A và B'],
    ans: 1,
    exp: 'Cẩn thận bẫy! Hình (A), (B) là Hybrid-$\\pi$; còn Hình (C), (D) là mô hình T nhưng <strong>cả hai đều có chứa $r_o$</strong> (tức có xét channel-length modulation). Vì vậy không có mô hình nào thỏa mãn!'
  },
  {
    id: 'D033', ch: 2, src: 'de120', img: 'assets/de120/q033.png',
    q: 'Mạch sau là mạch gì?',
    opts: ['Clamper circuit', 'Halfwave rectifier', 'Clipper circuit', 'Fullwave rectifier'],
    ans: 1,
    exp: 'Một diode mắc nối tiếp với điện trở tải $3\\text{ k}\\Omega$ là mạch chỉnh lưu bán kỳ (Half-wave rectifier).'
  },
  {
    id: 'D034', ch: 5, src: 'de120', img: 'assets/de120/q034.png',
    q: 'Xác định biểu thức điện áp ra vi sai $v_{OD}$ trên hình vẽ (cực $+$ ở $V_{D1}$, cực $-$ ở $V_{D2}$):',
    opts: [
      '$v_{OD} = V_{DD} - (I_{D1} + I_{D2})R_D$',
      '$v_{OD} = (I_{D1} - I_{D2})R_D$',
      '$v_{OD} = (I_{D2} - I_{D1})R_D$',
      '$v_{OD} = 2V_{DD} - (I_{D1} + I_{D2})R_D$'
    ],
    ans: 2,
    exp: 'Ta có $V_{D1} = V_{DD} - I_{D1}R_D$ và $V_{D2} = V_{DD} - I_{D2}R_D$. Vì dấu $+$ ở $V_{D1}$, $v_{OD} = V_{D1} - V_{D2} = (I_{D2} - I_{D1})R_D$.'
  },
  {
    id: 'D035', ch: 6, src: 'de120', img: 'assets/de120/q035.png',
    q: 'Công thức tính điện áp ngõ ra $V_{out}$ của mạch Op-Amp sau là:',
    opts: ['$3(V_1 + V_2 + V_3)$', '$-3(V_1 + V_2 + V_3)$', '$-0.5(V_1 + V_2 + V_3)$', '$0.5(V_1 + V_2 + V_3)$'],
    ans: 1,
    exp: 'Mạch cộng đảo với $R_1=R_2=R_3=1\\text{ k}\\Omega$ và $R_f=3\\text{ k}\\Omega$: $V_{out} = -\\frac{3\\text{k}}{1\\text{k}}(V_1+V_2+V_3) = -3(V_1+V_2+V_3)$.'
  },
  {
    id: 'D036', ch: 3, src: 'de120', img: 'assets/de120/q036.png',
    q: 'Cho mạch BJT như hình ($V_{CC}=12\\text{ V}, R_C=500\\,\\Omega, R_E=1\\text{ k}\\Omega, R_B=1\\text{ k}\\Omega, V_{BB}=2\\text{ V}$), $\\beta=100, V_{BE}=0.7\\text{ V}$. Điểm tĩnh Q có giá trị:',
    opts: ['$Q(12\\text{ V},\\; 1.29\\text{ mA})$', '$Q(12\\text{ V},\\; 1.5\\text{ mA})$', '$Q(0.7\\text{ V},\\; 1.29\\text{ mA})$', '$Q(10.065\\text{ V},\\; 1.29\\text{ mA})$'],
    ans: 3,
    exp: '$I_B = \\frac{2 - 0.7}{1\\text{k} + 101\\times 1\\text{k}} \\approx 12.75\\,\\mu\\text{A} \\Rightarrow I_C \\approx I_E \\approx 1.29\\text{ mA}$. Khi đó $V_{CE} = 12 - 1.29\\text{ mA}(0.5\\text{k} + 1\\text{k}) = 10.065\\text{ V}$.'
  },
  {
    id: 'D037', ch: 6, src: 'de120', img: 'assets/de120/q037.png',
    q: 'Xác định biểu thức $V_{out}$ của mạch khuếch đại Op-Amp sau:',
    opts: ['$V_{out} = -\\frac{R_f}{R_{in}}V_{in}$', '$V_{out} = \\frac{R_f}{R_{in}}V_{in}$', '$V_{out} = \\frac{R_{in}}{R_f}V_{in}$', '$V_{out} = -\\frac{R_{in}}{R_f}V_{in}$'],
    ans: 0,
    exp: 'Mạch khuếch đại đảo chuẩn: $V_{out} = -\\frac{R_f}{R_{in}}V_{in}$.'
  },
  {
    id: 'D038', ch: 2, src: 'de120', img: 'assets/de120/q038.png',
    q: 'Hãy cho biết mức xén trên $V_{XT}$ và mức xén dưới $V_{XD}$ trong mạch sau (biết các diode có điện áp ngưỡng $0.5\\text{ V}$):',
    opts: [
      '$V_{XT} = 6.5\\text{ V}$ và $V_{XD} = -4.5\\text{ V}$',
      '$V_{XT} = 4.5\\text{ V}$ và $V_{XD} = -6.5\\text{ V}$',
      '$V_{XT} = 5.5\\text{ V}$ và $V_{XD} = -3.5\\text{ V}$',
      '$V_{XT} = 6\\text{ V}$ và $V_{XD} = -4\\text{ V}$'
    ],
    ans: 0,
    exp: 'Khi $V_{IN}$ dương lớn, $D_1$ dẫn ghim ngõ ra ở $V_{XT} = 6 + 0.5 = 6.5\\text{ V}$. Khi $V_{IN}$ âm lớn, $D_2$ dẫn ghim ở $V_{XD} = -(4 + 0.5) = -4.5\\text{ V}$.'
  },
  {
    id: 'D039', ch: 1, src: 'de120',
    q: 'Hãy chọn phát biểu đúng nhất về biến áp (transformer):',
    opts: [
      'Transformer chỉ sử dụng cho DC (direct current)',
      'Transformer có điện áp đầu vào lớn hơn đầu ra gọi là step voltage up transformer',
      'Transformer có điện áp đầu vào lớn hơn đầu ra gọi là step voltage down transformer',
      'Transformer có điện áp đầu vào lớn hơn đầu ra gọi là DC transformer'
    ],
    ans: 2,
    exp: 'Biến áp chỉ hoạt động với AC; khi $V_{in} > V_{out}$ (giảm áp) gọi là máy biến áp hạ áp (step-down transformer).'
  },
  {
    id: 'D040', ch: 3, src: 'de120',
    q: 'BJT loại PNP hoạt động trong vùng tích cực (active) khi điện áp cực B _____ điện áp cực C và điện áp cực B _____ điện áp cực E một lượng $0.7\\text{ V}$:',
    opts: ['nhỏ hơn, lớn hơn', 'lớn hơn, lớn hơn', 'lớn hơn, nhỏ hơn', 'nhỏ hơn, nhỏ hơn'],
    ans: 2,
    exp: 'Với BJT PNP ở vùng Active: tiếp giáp EBJ thuận ($V_E - V_B = 0.7\\text{ V} \\Rightarrow V_B < V_E$) và CBJ ngược ($V_B > V_C$). Vậy $V_B$ lớn hơn $V_C$ và nhỏ hơn $V_E$ $0.7\\text{ V}$.'
  },
  {
    id: 'D041', ch: 4, src: 'de120', img: 'assets/de120/q041.png',
    q: 'Tụ nào trong mạch MOSFET sau là tụ bypass?',
    opts: ['$C_{C1}$', '$C_S$', '$C_{C1}$ và $C_{C2}$', '$C_{C2}$'],
    ans: 1,
    exp: 'Tụ $C_S$ mắc song song điện trở cực nguồn $R_S$ để nối tắt cực S xuống đất ở chế độ AC là tụ bypass. $C_{C1}, C_{C2}$ là tụ coupling.'
  },
  {
    id: 'D042', ch: 5, src: 'de120', img: 'assets/de120/q042.png',
    q: 'Xác định cấu hình mạch khuếch đại 2 tầng sau:',
    opts: ['CC nối tiếp với CC', 'CB nối tiếp với CE', 'CE nối tiếp với CE', 'CC nối tiếp với CE'],
    ans: 2,
    exp: 'Tầng 1 ($Q_1$) nhận tín hiệu ở cực B và lấy ra ở cực C nối qua tụ sang cực B của $Q_2$; tầng 2 ($Q_2$) lấy ra ở cực C nối tải $R_L$ $\\Rightarrow$ hai tầng CE nối tiếp nhau (CE–CE).'
  },
  {
    id: 'D043', ch: 2, src: 'de120', img: 'assets/de120/q043.png',
    q: 'Xác định giá trị điện áp rơi trên điện trở $3\\text{ k}\\Omega$ biết nguồn $0.2\\text{ V}$ và diode có $V_\\gamma = 0.7\\text{ V}$:',
    opts: ['$0\\text{ V}$', '$0.44\\text{ V}$', '$0.09\\text{ V}$', '$0.2\\text{ V}$'],
    ans: 0,
    exp: 'Nguồn $0.2\\text{ V} < V_\\gamma = 0.7\\text{ V}$ nên diode không đủ áp mở (ngắt/OFF), dòng $I = 0 \\Rightarrow V_R = 0\\text{ V}$.'
  },
  {
    id: 'D044', ch: 1, src: 'de120',
    q: 'Bộ khuếch đại (Amplifier) dùng để làm gì?',
    opts: ['Tăng công suất tín hiệu', 'Giảm góc pha của tín hiệu', 'Tăng chu kỳ tín hiệu', 'Tăng tần số tín hiệu'],
    ans: 0,
    exp: 'Chức năng cốt lõi của bộ khuếch đại là tăng công suất tín hiệu (sử dụng năng lượng từ nguồn nuôi DC).'
  },
  {
    id: 'D045', ch: 5, src: 'de120', img: 'assets/de120/q045.png',
    q: 'Xác định tên của mạch sau:',
    opts: ['NMOS cascode circuit', 'NMOS Darlington pair', 'NMOS cascade circuit', 'NMOS differential pair'],
    ans: 0,
    exp: '$M_2$ mắc CS phía dưới nối trực tiếp cực D vào cực S của $M_1$ mắc CG phía trên (cực G nối tụ $C_G$ xuống đất) $\\Rightarrow$ mạch <strong>NMOS Cascode</strong>.'
  },
  {
    id: 'D046', ch: 3, src: 'de120',
    q: 'Trong mạch khuếch đại dùng BJT, độ lệch pha giữa input/output của mạch C chung (CC) và mạch B chung (CB) là:',
    opts: ['$0^\\circ$', '$270^\\circ$', '$180^\\circ$', '$90^\\circ$'],
    ans: 0,
    exp: 'Cả mạch Common Collector (CC) và Common Base (CB) đều có độ lợi áp dương ($A_v > 0$), tức cùng pha ($0^\\circ$). Chỉ có CE ngược pha $180^\\circ$.'
  },
  {
    id: 'D047', ch: 4, src: 'de120',
    q: 'MOSFET là viết tắt của tên đầy đủ nào?',
    opts: [
      'Mega Oxide Semiconductor Field Effect Transistor',
      'Metal Oxide Silicon Field Effect Transistor',
      'Mega Oxide Silicon Field Effect Transistor',
      'Metal Oxide Semiconductor Field Effect Transistor'
    ],
    ans: 3,
    exp: 'MOSFET = <strong>Metal-Oxide-Semiconductor Field-Effect Transistor</strong>.'
  },
  {
    id: 'D048', ch: 6, src: 'de120', img: 'assets/de120/q048.png',
    q: 'Trong sơ đồ IC 741 bên dưới, ngõ ra (output) của Op-Amp nằm ở chân (pin) nào?',
    opts: ['4', '7', '1', '6'],
    ans: 3,
    exp: 'Trên IC 741 DIP-8: Pin 2 = In($-$), Pin 3 = In($+$), Pin 4 = $-V_{CC}$, <strong>Pin 6 = Output</strong>, Pin 7 = $+V_{CC}$.'
  },
  {
    id: 'D049', ch: 5, src: 'de120',
    q: 'Đối với các mạch khuếch đại sử dụng 2 transistor BJT, cấu hình mạch nào cho hệ số khuếch đại dòng điện lớn nhất?',
    opts: ['Darlington', 'Direct coupling', 'Cascade', 'RC coupling'],
    ans: 0,
    exp: 'Cặp Darlington cho hệ số khuếch đại dòng tương đương $\\beta_{eq} \\approx \\beta_1 \\cdot \\beta_2$ (lên tới vài nghìn – vài chục nghìn).'
  },
  {
    id: 'D050', ch: 3, src: 'de120',
    q: 'Đối với transistor BJT NPN, khi phân cực DC có $I_B < 0$ (hoặc $\\le 0$), transistor đang ở vùng hoạt động nào?',
    opts: ['Vùng phân cực ngắt (cut-off)', 'Vùng phân cực triode', 'Vùng phân cực bão hòa (saturation)', 'Vùng phân cực tuyến tính (linear)'],
    ans: 0,
    exp: 'Với BJT NPN, muốn dẫn cần dòng cực gốc $I_B > 0$ ($V_{BE} \\approx 0.7\\text{ V}$). Khi tính ra $I_B \\le 0$ chứng tỏ tiếp giáp EBJ phân cực ngược $\\Rightarrow$ vùng ngắt (Cut-off).'
  },
  {
    id: 'D051', ch: 6, src: 'de120', img: 'assets/de120/q051.png',
    q: 'Mạch Op-Amp bên dưới có cấu hình hồi tiếp như thế nào?',
    opts: ['Mạch non-feedback', 'Mạch open loop feedback', 'Mạch positive feedback', 'Mạch negative feedback'],
    ans: 3,
    exp: 'Điện trở $R_f$ đưa một phần tín hiệu ngõ ra quay về ngõ vào đảo $(-)$ $\\Rightarrow$ mạch hồi tiếp âm (Negative feedback).'
  },
  {
    id: 'D052', ch: 2, src: 'de120',
    q: 'Khi ứng dụng Zener diode để ổn áp thì:',
    opts: [
      'Dòng điện phân cực nghịch là hằng số',
      'Độ dao động $\\Delta V_Z$ gần bằng $\\infty$',
      'Độ dao động $\\Delta V_Z$ gần bằng $0$',
      'Điện áp $V_Z$ là hàm phi tuyến'
    ],
    ans: 2,
    exp: 'Mục tiêu của ổn áp là giữ điện áp ra không đổi khi dòng tải hoặc nguồn biến thiên, tức $\\Delta V_Z \\approx 0$ (nhờ $r_z$ rất nhỏ).'
  },
  {
    id: 'D053', ch: 3, src: 'de120',
    q: 'Tác dụng chính của tụ bypass (VD: $C_E$ hoặc $C_S$) trong mạch khuếch đại là:',
    opts: [
      'Ngăn tác động lẫn nhau của thành phần AC và DC (nối tắt AC cho $R_E/R_S$ mà không đổi phân cực DC)',
      'Đổi hướng dòng điện (change current direction)',
      'Lọc nhiễu lên tín hiệu đầu ra',
      'Tách rời mạch phân cực DC của hai tầng'
    ],
    ans: 0,
    exp: 'Tụ bypass hở mạch ở DC (giữ nguyên $R_E/R_S$ ổn định phân cực DC) và ngắn mạch ở AC (loại bỏ $R_E/R_S$ khỏi đường tín hiệu AC để tối đa hóa độ lợi áp).'
  },
  {
    id: 'D054', ch: 1, src: 'de120',
    q: 'Độ lợi điện áp của bộ khuếch đại (Amplifier voltage gain) được biểu diễn dưới dạng:',
    opts: [
      'Tỉ số $A_v = v_{out}/v_{in}$ ở đơn vị V/V hoặc đơn vị decibel (dB)',
      'Tỉ số $v_{in}/v_{out}$',
      'Tỉ số $i_{out}/i_{in}$',
      'Tỉ số $A_i = i_{out}/i_{in}$ ở đơn vị A/A'
    ],
    ans: 0,
    exp: 'Độ lợi áp $A_v = v_{out}/v_{in}$ (V/V) hoặc $A_v(\\text{dB}) = 20\\log_{10}|v_{out}/v_{in}|$.'
  },
  {
    id: 'D055', ch: 1, src: 'de120',
    q: 'Tín hiệu nào khi đi qua một mạch tuyến tính (linear circuit) không bị thay đổi dạng sóng?',
    opts: ['Pulse signal (square waveform)', 'DC signal', 'Sinusoid và DC signal', 'Sinusoid'],
    ans: 3,
    exp: 'Sóng hình sin (Sinusoid) là hàm riêng của hệ tuyến tính bất biến theo thời gian — đi qua mạch tuyến tính vẫn là sóng sin cùng tần số (chỉ thay đổi biên độ và pha).'
  },
  {
    id: 'D056', ch: 4, src: 'de120', img: 'assets/de120/q056.png',
    q: 'Mạch MOSFET sau có cấu hình gì?',
    opts: ['Common source', 'Common drain', 'Common gate', 'Source follower'],
    ans: 2,
    exp: 'Cực Gate nối đất (chung), tín hiệu vào $v_i$ đưa vào cực Source, tín hiệu ra $v_o$ lấy tại cực Drain $\\Rightarrow$ <strong>Common Gate (CG)</strong>.'
  },
  {
    id: 'D057', ch: 3, src: 'de120',
    q: 'Tại sao phải phân cực DC (DC biasing) cho transistor?',
    opts: [
      'Vì phân cực DC mới loại bỏ được nhiễu gây ra trên tín hiệu',
      'Vì transistor là linh kiện đơn cực nên phải phân cực DC để trở thành lưỡng cực',
      'Vì transistor có nhiều chế độ hoạt động, phân cực DC để đưa transistor vào chế độ hoạt động mong muốn',
      'Vì transistor là linh kiện tuyến tính nên phân cực DC để trở thành phi tuyến'
    ],
    ans: 2,
    exp: 'Phân cực DC thiết lập điểm làm việc tĩnh Q nằm trong vùng mong muốn (Active với BJT, Saturation với MOSFET) để khuếch đại tuyến tính không bị méo.'
  },
  {
    id: 'D058', ch: 6, src: 'de120', img: 'assets/de120/q058.png',
    q: 'Hãy cho biết tên của mạch ứng dụng Op-Amp trong hình vẽ:',
    opts: ['Voltage follower', 'Summing amplifier', 'Non-inverting amplifier', 'Difference amplifier'],
    ans: 3,
    exp: 'Mạch nhận 2 tín hiệu $v_1, v_2$ vào cả hai cực $(-)$ và $(+)$ với cầu trở đối xứng $R_1, R_2$ cho $v_{out} = \\frac{R_2}{R_1}(v_2 - v_1)$ $\\Rightarrow$ <strong>Difference amplifier</strong>.'
  },
  {
    id: 'D059', ch: 5, src: 'de120', img: 'assets/de120/q059.png',
    q: 'Cho mạch voltage buffer như hình vẽ (PMOS kéo theo NPN BJT). Hãy cho biết cấu hình mạch:',
    opts: [
      'Direct coupling CS–CC voltage buffer',
      'RC coupling CD–CC voltage buffer',
      'Direct coupling CD–CC voltage buffer',
      'RC coupling CS–CC voltage buffer'
    ],
    ans: 2,
    exp: 'Tầng 1 là PMOS vào cực G, ra cực S (Common Drain / Source Follower); nối trực tiếp (không qua tụ) sang cực B của BJT lấy ra cực E (Common Collector) $\\Rightarrow$ <strong>Direct coupling CD–CC</strong>.'
  },
  {
    id: 'D060', ch: 2, src: 'de120',
    q: 'Trong mạch ổn áp dùng 2 Zener diode mắc nối tiếp $Z_1$ ($2\\text{ mA} < I_Z < 8\\text{ mA}$) và $Z_2$ ($3\\text{ mA} < I_Z < 11\\text{ mA}$). Dòng $I_Z$ chạy trong nhánh 2 Zener phải có giá trị:',
    opts: ['$2\\text{ mA} < I_Z < 8\\text{ mA}$', '$2\\text{ mA} < I_Z < 11\\text{ mA}$', '$3\\text{ mA} < I_Z < 11\\text{ mA}$', '$3\\text{ mA} < I_Z < 8\\text{ mA}$'],
    ans: 3,
    exp: 'Lấy khoảng giao chung của 2 miền làm việc: $\\max(2, 3) < I_Z < \\min(8, 11) \\Rightarrow 3\\text{ mA} < I_Z < 8\\text{ mA}$.'
  },
  {
    id: 'D061', ch: 2, src: 'de120',
    q: 'Loại diode nào hình thành tiếp giáp (junction) giữa một lớp kim loại và một lớp vật liệu bán dẫn?',
    opts: ['Zener diode', 'Varactor diode', 'Schottky diode', 'Silicon diode'],
    ans: 2,
    exp: '<strong>Schottky diode</strong> cấu tạo từ tiếp giáp kim loại – bán dẫn, có điện áp thuận thấp ($\\sim 0.2\\text{–}0.3\\text{ V}$) và tốc độ đóng cắt rất nhanh.'
  },
  {
    id: 'D062', ch: 3, src: 'de120',
    q: 'Tỷ số giữa dòng điện phân cực cực C và dòng điện phân cực cực B của transistor BJT ($I_C / I_B$) được gọi là:',
    opts: ['Hệ số khuếch đại dòng điện', 'Hệ số khuếch đại', 'Hệ số dịch chuyển lỗ trống từ C qua B', 'Hệ số dịch chuyển electron từ C qua B'],
    ans: 0,
    exp: '$\\beta = I_C / I_B$ là hệ số khuếch đại dòng điện cực phát chung của BJT.'
  },
  {
    id: 'D063', ch: 5, src: 'de120', img: 'assets/de120/q063.png',
    q: 'Cho mạch Darlington như hình vẽ. Biết $Q_1$ có $\\beta_1 = 100$ và hệ số khuếch đại dòng điện tương đương của cặp Darlington là $8000$. Xác định $\\beta_2$ của $Q_2$:',
    opts: ['$80$', '$800000$', '$800$', '$7900$'],
    ans: 0,
    exp: 'Với cặp Darlington, $\\beta_{eq} \\approx \\beta_1 \\cdot \\beta_2 \\Rightarrow \\beta_2 = 8000 / 100 = 80$.'
  },
  {
    id: 'D064', ch: 6, src: 'de120', img: 'assets/de120/q064.png',
    q: 'Cho mạch khuếch đại hiệu dùng Op-Amp lý tưởng như hình vẽ. Xác định $v_-$:',
    opts: [
      '$v_- = \\frac{v_2 R_1}{R_1+R_2}$',
      '$v_- = \\frac{v_1 R_2}{R_1+R_2}$',
      '$v_- = \\frac{v_2 R_2}{R_1+R_2}$',
      '$v_- = \\frac{v_1 R_1}{R_1+R_2}$'
    ],
    ans: 2,
    exp: 'Do Op-Amp lý tưởng có hồi tiếp âm nên $v_- = v_+$. Mà $v_+$ lấy qua cầu phân áp $R_1, R_2$ từ $v_2$: $v_+ = v_2\\frac{R_2}{R_1+R_2} \\Rightarrow v_- = \\frac{v_2 R_2}{R_1+R_2}$.'
  },
  {
    id: 'D065', ch: 4, src: 'de120', img: 'assets/de120/q065.png',
    q: 'Xác định $R_{in}$ và $R_o$ của mạch Common Gate MOSFET sau (bỏ qua $r_o$):',
    opts: [
      '$R_{in} = R_{sig},\\; R_o = R_D$',
      '$R_{in} = \\infty,\\; R_o = R_D$',
      '$R_{in} = \\frac{1}{g_m},\\; R_o = R_D$',
      '$R_{in} = 0,\\; R_o = R_D$'
    ],
    ans: 2,
    exp: 'Mạch Common Gate (CG) có trở kháng nhìn vào cực Source là $R_{in} = 1/g_m$ và trở kháng nhìn từ cực Drain là $R_o = R_D$.'
  },
  {
    id: 'D066', ch: 2, src: 'de120', img: 'assets/de120/q066.png',
    q: 'Cho mạch bên ($R_i = 1\\text{ k}\\Omega, R_L = 1\\text{ k}\\Omega$), biết diode có $V_\\gamma = 0.7\\text{ V}$. Điều kiện của $V_i$ để diode D dẫn là:',
    opts: ['$V_i = 0.7\\text{ V}$', '$V_i \\ge 0.7\\text{ V}$', '$V_i < 1.4\\text{ V}$', '$V_i \\ge 1.4\\text{ V}$'],
    ans: 3,
    exp: 'Giả sử D ngắt: cầu chia áp $R_i = R_L = 1\\text{ k}\\Omega$ cho $V_D = V_L = \\frac{1}{2}V_i$. Để D dẫn cần $V_D \\ge 0.7\\text{ V} \\iff \\frac{1}{2}V_i \\ge 0.7\\text{ V} \\iff V_i \\ge 1.4\\text{ V}$.'
  },
  {
    id: 'D067', ch: 6, src: 'de120', img: 'assets/de120/q067.png',
    q: 'Hãy cho biết tên của mạch ứng dụng Op-Amp trong hình vẽ:',
    opts: ['Voltage follower', 'Difference amplifier', 'Summing amplifier', 'Non-inverting amplifier'],
    ans: 2,
    exp: 'Hai tín hiệu $v_1, v_2$ cùng đưa qua $R_1, R_2$ vào chân đảo $(-)$ với điện trở hồi tiếp $R_3$ $\\Rightarrow$ <strong>Summing amplifier</strong> (mạch cộng đảo).'
  },
  {
    id: 'D068', ch: 3, src: 'de120', img: 'assets/de120/q068.png',
    q: 'Xác định dòng tĩnh cực thu (quiescent collector current $I_{CQ}$) của mạch phân cực cố định sau ($V_{CC}=15\\text{ V}, R_B=680\\text{ k}\\Omega, R_C=2.2\\text{ k}\\Omega, \\beta=150, V_{BE}=0.7\\text{ V}$):',
    opts: ['$3.15\\text{ A}$', '$2.73\\text{ mA}$', '$3.15\\text{ mA}$', '$2.73\\text{ A}$'],
    ans: 2,
    exp: '$I_B = \\frac{V_{CC} - V_{BE}}{R_B} = \\frac{15 - 0.7}{680\\text{ k}\\Omega} \\approx 21.03\\,\\mu\\text{A} \\Rightarrow I_C = \\beta I_B = 150 \\times 21.03\\,\\mu\\text{A} \\approx 3.15\\text{ mA}$.'
  },
  {
    id: 'D069', ch: 4, src: 'de120',
    q: 'Linh kiện MOSFET có 3 cực G, D, S là viết tắt của:',
    opts: ['Cực Gain, cực Drain và cực Source', 'Cực Gate, cực Drain và cực Source', 'Cực Gate, cực Drain và cực Signal', 'Cực Gate, cực Drown và cực Signal'],
    ans: 1,
    exp: 'G = Gate (cổng), D = Drain (máng), S = Source (nguồn).'
  },
  {
    id: 'D070', ch: 5, src: 'de120', img: 'assets/de120/q070.png',
    q: 'Xác định điện trở vào $R_{in}$ của mạch liên tầng MOSFET sau:',
    opts: ['$R_1 \\parallel R_2 \\parallel R_{S1}$', '$R_1 \\parallel R_2$', '$R_1 \\parallel R_2 + R_{S1}$', '$R_1 \\parallel R_2 \\parallel R_{D1}$'],
    ans: 1,
    exp: 'Vì trở kháng vào cực Gate của MOSFET $M_1$ bằng vô cùng ($I_G = 0$), điện trở vào mạch chỉ là song song của hai điện trở phân áp cực cổng: $R_{in} = R_1 \\parallel R_2$.'
  },
  {
    id: 'D071', ch: 3, src: 'de120',
    q: 'Mạch Common Base (CB) amplifier có đặc điểm nào?',
    opts: [
      'Input vào cực E và tải nối với cực C của transistor',
      'Input vào cực E và tải nối với cực B của transistor',
      'Input vào cực B và tải nối với cực C của transistor',
      'Input vào cực B và tải nối với cực E của transistor'
    ],
    ans: 0,
    exp: 'Mạch cực nền chung (CB): cực B nối đất (AC), tín hiệu vào ở cực E và lấy ra tải ở cực C.'
  },
  {
    id: 'D072', ch: 6, src: 'de120',
    q: 'Tín hiệu ở chân số 2 (pin 2) của IC Op-Amp chuẩn (như LM741) là gì?',
    opts: ['Inverting input ($-$)', 'Non-inverting input ($+$)', 'Negative supply voltage ($-V_{CC}$)', 'Positive supply voltage ($+V_{CC}$)'],
    ans: 0,
    exp: 'Pin 2 = Inverting input ($-$), Pin 3 = Non-inverting input ($+$).'
  },
  {
    id: 'D073', ch: 2, src: 'de120',
    q: 'Diode được cấu tạo từ chất bán dẫn loại N và chất bán dẫn loại P. Trong đó:',
    opts: [
      'Chất bán dẫn loại N có hạt dẫn chính là electron, loại P có hạt dẫn chính là lỗ trống',
      'Chất bán dẫn loại N mang điện tích dương, loại P mang điện tích âm',
      'Chất bán dẫn loại P có hạt dẫn chính là electron, loại N có hạt dẫn chính là lỗ trống',
      'Chất bán dẫn loại P mang điện tích dương, loại N mang điện tích âm'
    ],
    ans: 0,
    exp: 'Bán dẫn loại N (pha tạp nhóm V) giàu electron tự do; bán dẫn loại P (pha tạp nhóm III) giàu lỗ trống (cả hai khối bán dẫn về tổng thể đều trung hòa điện).'
  },
  {
    id: 'D074', ch: 4, src: 'de120', img: 'assets/de120/q074.png',
    q: 'Mạch MOSFET sau có cấu hình gì?',
    opts: ['Common drain hoặc Source follower', 'Drain follower', 'Common gate', 'Common source'],
    ans: 0,
    exp: 'Tín hiệu vào cực Gate, cực Drain nối đất AC (chung), ngõ ra lấy tại cực Source trên tải $R_L$ $\\Rightarrow$ <strong>Common Drain (Source Follower)</strong>.'
  },
  {
    id: 'D075', ch: 5, src: 'de120', img: 'assets/de120/q075.png',
    q: 'Cho biết cấu hình của mạch khuếch đại 2 tầng MOSFET sau:',
    opts: ['CD–CS', 'CS–CG', 'CD–CG', 'CS–CS'],
    ans: 2,
    exp: 'Tầng 1 ($M_1$): vào G, ra S $\\Rightarrow$ <strong>CD</strong>. Tầng 2 ($M_2$): vào S, G nối đất, ra D $\\Rightarrow$ <strong>CG</strong>. Tổng hợp là <strong>CD–CG</strong>.'
  },
  {
    id: 'D076', ch: 5, src: 'de120', img: 'assets/de120/q076.png',
    q: 'Hãy cho biết input và output của mạch liên tầng 3 tầng sau được AC coupled thông qua linh kiện nào?',
    opts: ['$C_2$ và $C_3$', '$C_2$ và $C_4$', '$C_1$ và $C_6$', '$C_3$ và $C_5$'],
    ans: 2,
    exp: 'Ngõ vào $v_{in}$ ghép tụ qua $C_1$ vào tầng 1; ngõ ra $v_o$ ghép tụ qua $C_6$ ra tải $250\\,\\Omega$. ($C_2, C_4$ là bypass; $C_3, C_5$ là nối tầng giữa các tầng).'
  },
  {
    id: 'D077', ch: 6, src: 'de120', img: 'assets/de120/q077.png',
    q: 'Công thức tính điện áp ngõ ra $V_{out}$ của mạch cộng Op-Amp sau ($R_1=1\\text{ k}\\Omega, R_2=1\\text{ k}\\Omega, R_3=2\\text{ k}\\Omega$) là:',
    opts: ['$-0.5(V_1 + V_2)$', '$2(V_1 + V_2)$', '$0.5(V_1 + V_2)$', '$-2(V_1 + V_2)$'],
    ans: 3,
    exp: '$V_{out} = -R_3\\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2}\\right) = -2\\text{k}\\left(\\frac{V_1}{1\\text{k}} + \\frac{V_2}{1\\text{k}}\\right) = -2(V_1 + V_2)$.'
  },
  {
    id: 'D078', ch: 4, src: 'de120', img: 'assets/de120/q078.png',
    q: 'Hình bên dưới là cấu tạo vật lý của transistor nào?',
    opts: ['BJT PNP', 'NMOS', 'PMOS', 'BJT NPN'],
    ans: 1,
    exp: 'Hai vùng $n^+$ (Source & Drain) nằm trên nền $p$-type substrate, phía trên có lớp Oxide ($\\text{SiO}_2$) và cực kim loại Gate $\\Rightarrow$ <strong>NMOS</strong>.'
  },
  {
    id: 'D079', ch: 3, src: 'de120',
    q: 'BJT là viết tắt của loại transistor gì?',
    opts: ['Bold Junction Transistor', 'Behavior Junction Transistor', 'Bipolar Junction Transistor', 'Best Junction Transistor'],
    ans: 2,
    exp: 'BJT = <strong>Bipolar Junction Transistor</strong> (Transistor tiếp giáp lưỡng cực — dùng cả hai loại hạt dẫn electron và lỗ trống).'
  },
  {
    id: 'D080', ch: 2, src: 'de120',
    q: 'Diode Germanium có điện áp ngưỡng thuận trong khoảng nào?',
    opts: ['$\\sim -0.2\\text{ V}$ đến $-0.3\\text{ V}$', '$\\sim 0.7\\text{ V}$ đến $0.9\\text{ V}$', '$\\sim 0.2\\text{ V}$ đến $0.3\\text{ V}$', '$\\sim 1.0\\text{ V}$ đến $1.5\\text{ V}$'],
    ans: 2,
    exp: 'Diode Germanium (Ge) có điện áp ngưỡng thuận khoảng $0.2\\text{–}0.3\\text{ V}$ (còn Silicon là $\\sim 0.7\\text{ V}$).'
  },
  {
    id: 'D081', ch: 4, src: 'de120',
    q: 'Điều kiện để phân cực PMOS vào vùng bão hòa (Saturation) là:',
    opts: [
      '$V_{GS} \\ge |V_{tp}|$ và $V_{DS} \\ge |V_{OV}|$',
      '$V_{SG} \\le |V_{tp}|$ và $V_{SD} \\ge |V_{OV}|$',
      '$V_{SG} \\ge |V_{tp}|$ và $V_{SD} \\le |V_{OV}|$',
      '$V_{SG} \\ge |V_{tp}|$ và $V_{SD} \\ge |V_{OV}|$'
    ],
    ans: 3,
    exp: 'Với PMOS, điện áp điều khiển dương là $V_{SG} = V_S - V_G$ và $V_{SD} = V_S - V_D$. Điều kiện bão hòa: $V_{SG} \\ge |V_{tp}|$ và $V_{SD} \\ge |V_{OV}| = V_{SG} - |V_{tp}|$.'
  },
  {
    id: 'D082', ch: 6, src: 'de120', img: 'assets/de120/q082.png',
    q: 'Linh kiện nào dưới đây là IC Op-Amp?',
    opts: ['Hình 4', 'Hình 2', 'Hình 1', 'Hình 3'],
    ans: 2,
    exp: 'Hình 1 là IC 8 chân vỏ DIP ghi rõ mã <strong>UA741CN</strong> — IC Op-Amp kinh điển.'
  },
  {
    id: 'D083', ch: 3, src: 'de120',
    q: 'Khi transistor BJT được sử dụng trong mạch số (digital circuit), transistor thường được phân cực vào vùng hoạt động nào?',
    opts: ['Vùng linear', 'Vùng saturation và cut-off', 'Vùng linear và saturation', 'Vùng linear và cut-off'],
    ans: 1,
    exp: 'Trong mạch số, BJT đóng vai trò khóa chuyển mạch ON/OFF nên hoạt động ở 2 trạng thái: <strong>Saturation</strong> (ON) và <strong>Cut-off</strong> (OFF).'
  },
  {
    id: 'D084', ch: 3, src: 'de120', img: 'assets/de120/q084.png',
    q: 'Cho mạch như hình ($V_{CC}=12\\text{ V}, R_{21}=8\\text{ k}\\Omega, R_{11}=2\\text{ k}\\Omega, R_{c1}=500\\,\\Omega, R_{e1}=500\\,\\Omega, \\beta=100, V_{BE}=0.7\\text{ V}$). Điểm phân cực $Q_1(V_{CE}, I_C)$ là:',
    opts: ['$Q_1(8.71\\text{ V},\\; 5.57\\text{ mA})$', '$Q_1(8.71\\text{ V},\\; 3.29\\text{ mA})$', '$Q_1(8.71\\text{ V},\\; 3.29\\text{ A})$', '$Q_1(6.43\\text{ V},\\; 3.29\\text{ mA})$'],
    ans: 1,
    exp: '$V_{TH} = 12\\times\\frac{2}{10}=2.4\\text{ V}$, $R_{TH} = 8\\text{k}\\parallel 2\\text{k}=1.6\\text{ k}\\Omega$. $I_C \\approx \\frac{2.4-0.7}{0.5\\text{k} + 1.6\\text{k}/100} \\approx 3.29\\text{ mA}$; $V_{CE} = 12 - 3.29\\text{ mA}\\times(0.5\\text{k}+0.5\\text{k}) = 8.71\\text{ V}$.'
  },
  {
    id: 'D085', ch: 2, src: 'de120',
    q: 'Mạch chỉnh lưu bán kỳ và chỉnh lưu toàn kỳ khi dùng cùng một tụ lọc và cùng tải, sóng đầu ra nào cho độ gợn sóng ít hơn?',
    opts: ['Chỉnh lưu bán kỳ', 'Hai sóng có độ gợn như nhau', 'Chỉnh lưu toàn kỳ', 'Hai sóng đầu ra đều là DC phẳng, không có gợn'],
    ans: 2,
    exp: 'Chỉnh lưu toàn kỳ nạp tụ với tần số gấp đôi ($2f$) nên thời gian xả tụ chỉ bằng một nửa $\\Rightarrow$ độ gợn $V_r = \\frac{V_p}{2fCR}$ nhỏ bằng một nửa so với bán kỳ!'
  },
  {
    id: 'D086', ch: 5, src: 'de120', img: 'assets/de120/q086.png',
    q: 'Xác định tổng trở vào $Z_{in}$ của mạch khuếch đại 2 tầng FET sau:',
    opts: ['$R_{G1} \\parallel R_{S1}$', '$R_{G1} + R_{S1}$', '$R_{G1}$', '$R_{S1}$'],
    ans: 2,
    exp: 'Vì dòng cực cổng FET bằng 0 ($Z_{in,G} = \\infty$), tổng trở vào của tầng 1 đúng bằng điện trở mắc từ Gate xuống đất: $Z_{in} = R_{G1}$.'
  },
  {
    id: 'D087', ch: 3, src: 'de120',
    q: 'Trong mạch khuếch đại Common Emitter ở chế độ AC, làm cách nào để dòng emitter không đi qua điện trở $R_E$?',
    opts: ['Mắc diode bypass nối tiếp với $R_E$', 'Mắc tụ bypass song song với $R_E$', 'Mắc diode bypass song song với $R_E$', 'Mắc tụ bypass nối tiếp với $R_E$'],
    ans: 1,
    exp: 'Mắc tụ bypass $C_E$ song song với $R_E$ để tạo đường ngắn mạch cho tín hiệu AC đi thẳng xuống đất, bỏ qua $R_E$.'
  },
  {
    id: 'D088', ch: 4, src: 'de120', img: 'assets/de120/q088.png',
    q: 'Xác định $R_{in}$ và $R_o$ của mạch Common Drain (Source Follower) MOSFET sau:',
    opts: [
      '$R_{in} = 0,\\; R_o = \\frac{1}{g_m}$',
      '$R_{in} = \\frac{1}{g_m},\\; R_o = \\infty$',
      '$R_{in} = \\infty,\\; R_o = \\frac{1}{g_m}$',
      '$R_{in} = R_{sig},\\; R_o = \\frac{1}{g_m}$'
    ],
    ans: 2,
    exp: 'Source Follower có trở kháng vào cực cổng $R_{in} = \\infty$ và trở kháng ra nhìn ngược vào cực Source là $R_o = 1/g_m$ (rất nhỏ — lý tưởng làm mạch đệm áp!).'
  },
  {
    id: 'D089', ch: 6, src: 'de120', img: 'assets/de120/q089.png',
    q: 'Mạch Op-Amp sau là mạch gì?',
    opts: ['Non-inverting differentiator', 'Inverting differentiator', 'Inverting integrator', 'Non-inverting integrator'],
    ans: 2,
    exp: 'Điện trở $R$ ở ngõ vào cực đảo $(-)$, tụ $C$ ở nhánh hồi tiếp âm $\\Rightarrow$ mạch tích phân đảo (<strong>Inverting integrator</strong>): $v_{out} = -\\frac{1}{RC}\\int v_{in}\\,dt$.'
  },
  {
    id: 'D090', ch: 6, src: 'de120', img: 'assets/de120/q090.png',
    q: 'Tỷ số $G \\equiv \\frac{v_o}{v_i}$ của mạch Op-Amp có điện trở hồi tiếp $R_2$ bên dưới được định nghĩa là:',
    opts: ['Open loop gain', 'Unbounded loop gain', 'Closed loop gain', 'Ground loop gain'],
    ans: 2,
    exp: 'Vì mạch có vòng hồi tiếp âm qua $R_2$, độ lợi tổng $G = v_o/v_i$ là <strong>Closed-loop gain</strong> (độ lợi vòng kín).'
  },
  {
    id: 'D091', ch: 3, src: 'de120',
    q: 'Đối với BJT NPN mô hình tín hiệu nhỏ, nếu dùng điện áp điều khiển giá trị của $i_c$, thì dùng điện áp nào?',
    opts: ['$v_{bc}$', '$v_{be}$', '$v_{ce}$', '$v_{ce}$ và $v_{bc}$'],
    ans: 1,
    exp: 'Trong mô hình Hybrid-$\\pi$ của BJT, nguồn dòng phụ thuộc là $i_c = g_m v_{be}$ $\\Rightarrow$ điều khiển bởi điện áp $v_{be}$.'
  },
  {
    id: 'D092', ch: 4, src: 'de120', img: 'assets/de120/q092.png',
    q: 'Biểu thức nào đúng cho mạch MOSFET nối tắt cực D với cực G (diode-connected) trong hình vẽ?',
    opts: ['$V_{DS} = V_{GS} - V_{tn}$', '$V_{DS} = V_{GS}$', '$V_{DS} = 2V_{GS}$', '$V_{DS} = -0.5V_{GS}$'],
    ans: 1,
    exp: 'Do cực Drain và cực Gate nối chung dây với nhau nên $V_D = V_G \\Rightarrow V_{DS} = V_{GS}$ (luôn làm việc ở vùng bão hòa khi $V_{GS} > V_{tn}$).'
  },
  {
    id: 'D093', ch: 5, src: 'de120', img: 'assets/de120/q093.png',
    q: 'Cho các điện áp đầu vào vi sai & đồng pha như hình vẽ. Chọn phát biểu đúng:',
    opts: [
      '$v_{id} = \\frac{v_1 - v_2}{2},\\; v_{ic} = \\frac{v_1 + v_2}{2}$',
      '$v_{id} = v_1 - v_2,\\; v_{ic} = \\frac{v_1 + v_2}{2}$',
      '$v_{id} = v_1 - v_2,\\; v_{ic} = \\frac{v_1 - v_2}{2}$',
      '$v_{id} = \\frac{v_1 - v_2}{2},\\; v_{ic} = v_1 + v_2$'
    ],
    ans: 1,
    exp: 'Từ hình vẽ: $v_1 = v_{ic} + v_{id}/2$ và $v_2 = v_{ic} - v_{id}/2$. Cộng và trừ hai phương trình cho $v_{id} = v_1 - v_2$ và $v_{ic} = \\frac{v_1 + v_2}{2}$.'
  },
  {
    id: 'D094', ch: 6, src: 'de120', img: 'assets/de120/q094.png',
    q: 'Cho mạch sử dụng Op-Amp lý tưởng như hình vẽ. Xác định $v_1$:',
    opts: ['$v_1 = \\frac{R_2}{R_1+R_2}v_i$', '$v_1 = v_i$', '$v_1 = \\frac{R_2}{R_1+R_2}v_o$', '$v_1 = \\frac{v_i}{2}$'],
    ans: 1,
    exp: 'Op-Amp lý tưởng có hồi tiếp âm nên có ngắn mạch ảo $v_- = v_+$, mà $v_- = v_1$ và $v_+ = v_i \\Rightarrow v_1 = v_i$. (Chú ý câu C viết sai tử số $R_2$ thay vì $R_1$).'
  },
  {
    id: 'D095', ch: 3, src: 'de120',
    q: 'Hệ số $\\alpha$ của transistor BJT NPN là:',
    opts: [
      'Hệ số đại diện cho tỷ lệ electron di chuyển từ cực C sang cực E',
      'Hệ số đại diện cho tỷ lệ electron di chuyển từ cực E sang cực C',
      'Hệ số đại diện cho tỷ lệ lỗ trống di chuyển từ cực C sang cực E',
      'Hệ số đại diện cho tỷ lệ lỗ trống di chuyển từ cực E sang cực C'
    ],
    ans: 1,
    exp: 'Trong BJT NPN, $\\alpha = I_C / I_E \\approx 0.98\\text{–}0.995$ đặc trưng cho tỷ lệ electron phóng ra từ cực E vượt qua cực B tới được cực C.'
  },
  {
    id: 'D096', ch: 5, src: 'de120', img: 'assets/de120/q096.png',
    q: 'Xác định tổng trở ra $Z_{out}$ của mạch khuếch đại 2 tầng FET sau (bỏ qua $r_o$):',
    opts: ['$R_{D2} + R_{S2}$', '$R_{D2} \\parallel R_{S2}$', '$R_{D2}$', '$R_{S2}$'],
    ans: 2,
    exp: 'Ngõ ra lấy tại cực Drain của tầng 2 ($Q_2$, cấu hình CS). Khi bỏ qua $r_{o2}$, tổng trở ra $Z_{out} = R_{D2}$.'
  },
  {
    id: 'D097', ch: 4, src: 'de120',
    q: 'Đối với MOSFET, khi kênh dẫn (channel) đã được hình thành, chế độ hoạt động (Triode hay Saturation) phụ thuộc vào:',
    opts: [
      'Kênh dẫn liên tục hay bị thắt (pinched off) ở phía cực D',
      'Dòng điện đi vào cực G',
      'Nhiệt độ phần thân (body) tăng bao nhiêu',
      'Hàng rào điện thế của 1 lớp tiếp giáp p-n'
    ],
    ans: 0,
    exp: 'Khi $V_{DS} < V_{OV}$, kênh dẫn liên tục từ S đến D (vùng Triode); khi $V_{DS} \\ge V_{OV}$, kênh bị thắt (pinched off) ở phía cực D (vùng Saturation).'
  },
  {
    id: 'D098', ch: 4, src: 'de120',
    q: 'Khi NMOS được phân cực vào vùng nào thì $I_D = \\frac{1}{2}k_n\'\\frac{W}{L}V_{OV}^2$? Ý nghĩa của $k_n\'$ và $L$ là gì?',
    opts: [
      'Vùng triode; $k_n\'$ là độ linh động electron, $L$ là chiều dài kênh n',
      'Vùng bão hòa (saturation); $k_n\'$ là hệ số điện dẫn (process transconductance parameter), $L$ là chiều dài kênh n',
      'Vùng triode; $k_n\'$ là độ linh động electron, $L$ là chiều dài kênh p',
      'Vùng bão hòa; $k_n\'$ là điện dẫn, $L$ là chiều dài kênh p'
    ],
    ans: 1,
    exp: 'Công thức $I_D = \\frac{1}{2}k_n\'\\frac{W}{L}V_{OV}^2$ dùng cho NMOS vùng <strong>bão hòa</strong>, trong đó $k_n\' = \\mu_n C_{ox}$ là process transconductance parameter và $L$ là chiều dài kênh n.'
  },
  {
    id: 'D099', ch: 3, src: 'de120', img: 'assets/de120/q099.png',
    q: 'Hình dưới là hai mô hình tín hiệu nhỏ Hybrid-$\\pi$ của transistor BJT. Phát biểu nào sau đây đúng?',
    opts: [
      'Hình B là mô hình hybrid-pi bỏ qua channel length modulation effect',
      'Hình B là mô hình hybrid-pi bỏ qua early voltage effect',
      'Hình A là mô hình hybrid-pi bỏ qua channel length modulation effect',
      'Hình A là mô hình hybrid-pi bỏ qua early voltage effect'
    ],
    ans: 1,
    exp: 'Với BJT, điện trở $r_o = V_A/I_C$ đặc trưng cho <strong>hiệu ứng Early</strong> (còn channel-length modulation là của MOSFET!). Hình B không vẽ $r_o$ nên là mô hình bỏ qua Early effect.'
  },
  {
    id: 'D100', ch: 5, src: 'de120', img: 'assets/de120/q100.png',
    q: 'Xác định tụ nào là tụ chặn DC (DC blocking / coupling capacitor) trong mạch sau:',
    opts: ['$C_3$', '$C_1$', '$C_2$', '$C_1$ và $C_2$'],
    ans: 3,
    exp: '$C_1$ chặn DC từ nguồn $V_g$ vào $Q_1$, $C_2$ chặn DC giữa cực C của $Q_1$ và cực B của $Q_2$. Còn $C_3$ nối song song $R_2$ là tụ bypass.'
  },
  {
    id: 'D101', ch: 6, src: 'de120', img: 'assets/de120/q101.png',
    q: 'Cho biết tên của sơ đồ chân IC Op-Amp bên dưới (8 chân chứa 2 Op-Amp A và B):',
    opts: ['Triple channel opamp pinout', 'Single channel opamp pinout', 'Dual channel opamp pinout', 'Quad channel opamp pinout'],
    ans: 2,
    exp: 'Bên trong IC có 2 bộ Op-Amp độc lập (A và B, như LM358/TL072) $\\Rightarrow$ <strong>Dual channel opamp pinout</strong>.'
  },
  {
    id: 'D102', ch: 5, src: 'de120',
    q: 'Lý tưởng thì giá trị của CMRR là _____. Trong thực tế, giá trị của CMRR _____, hoạt động của mạch càng tốt:',
    opts: ['bằng 0, càng lớn', 'vô cùng, càng nhỏ', 'bằng 0, càng nhỏ', 'vô cùng, càng lớn'],
    ans: 3,
    exp: '$\\text{CMRR} = |A_d / A_{cm}|$. Lý tưởng $A_{cm} = 0 \\Rightarrow \\text{CMRR} = \\infty$; thực tế CMRR càng lớn khả năng khử nhiễu đồng pha càng tốt.'
  },
  {
    id: 'D103', ch: 6, src: 'de120', img: 'assets/de120/q103.png',
    q: 'Mạch dùng 3 Op-Amp sau là mạch gì?',
    opts: ['Non-inverting integrator', 'Inverting integrator', 'Non-inverting differentiator', 'Instrumentation amplifier'],
    ans: 3,
    exp: 'Cấu trúc 3 Op-Amp gồm 2 tầng đệm vi sai vào + 1 tầng khuếch đại hiệu ra là <strong>Instrumentation Amplifier</strong> (mạch khuếch đại đo lường).'
  },
  {
    id: 'D104', ch: 4, src: 'de120', img: 'assets/de120/q104.png',
    q: 'Cho đồ thị đặc tuyến ngõ ra $I_D - V_{DS}$ của MOSFET như hình. Cho biết chế độ (mode) hoạt động tương ứng với 3 vùng trên:',
    opts: [
      'Ohmic/triode mode, Saturation/linear mode, Cut-off/cut-off mode',
      'Ohmic/saturation mode, Saturation/linear mode, Cut-off/cut-off mode',
      'Ohmic/triode mode, Saturation/saturation mode, Cut-off/cut-off mode',
      'Ohmic/active mode, Saturation/saturation mode, Cut-off/cut-off mode'
    ],
    ans: 2,
    exp: 'Ba vùng đặc tuyến của MOSFET: Ohmic region = <strong>Triode mode</strong>, Saturation region = <strong>Saturation mode</strong>, và Cut-off region = <strong>Cut-off mode</strong>.'
  },
  {
    id: 'D105', ch: 5, src: 'de120', img: 'assets/de120/q105.png',
    q: 'Xác định hệ số khuếch đại dòng điện tương đương của mạch Darlington sau, biết hai transistor giống nhau có $\\beta = 100$:',
    opts: ['$1000$', '$10000$', '$200$', '$100$'],
    ans: 1,
    exp: 'Cặp Darlington: $\\beta_{eq} \\approx \\beta_1 \\cdot \\beta_2 = 100 \\times 100 = 10000$.'
  },
  {
    id: 'D106', ch: 4, src: 'de120', img: 'assets/de120/q106.png',
    q: 'Xác định điện áp ngõ ra $v_o$ tại cực D của mạch MOSFET sau:',
    opts: ['$v_o = V_{DD} - I_D R_D + V_{GS}$', '$v_o = -V_{DD} + I_D R_D$', '$v_o = V_{DD} - I_D R_D - V_{GS}$', '$v_o = V_{DD} - I_D R_D$'],
    ans: 3,
    exp: 'Áp dụng định luật Ohm trên $R_D$ nối từ $V_{DD}$ xuống cực D: $v_o = V_D = V_{DD} - I_D R_D$.'
  },
  {
    id: 'D107', ch: 6, src: 'de120', img: 'assets/de120/q107.png',
    q: 'Hệ số khuếch đại $A_v = \\frac{V_{out}}{V_i}$ của mạch Op-Amp sau ($R_1=1\\text{ k}\\Omega, R_3=3\\text{ k}\\Omega, R_0=100\\text{ k}\\Omega, R_2=10\\text{ k}\\Omega$) là:',
    opts: ['$4$', '$-3$', '$-4$', '$3$'],
    ans: 1,
    exp: 'Chân $(+)$ nối đất qua $R_2$ (và $i_+=0$) nên $V_+ = 0\\text{ V} \\Rightarrow V_- = 0\\text{ V}$ (đất ảo). Điện trở $R_0=100\\text{ k}\\Omega$ nối từ đất ảo xuống đất có dòng $0\\text{ A}$ nên không ảnh hưởng mạch! Vậy $A_v = -\\frac{R_3}{R_1} = -\\frac{3\\text{k}}{1\\text{k}} = -3$.'
  },
  {
    id: 'D108', ch: 4, src: 'de120',
    q: 'MOSFET trong ứng dụng cho mạch khuếch đại có đặc điểm nào sau đây?',
    opts: [
      'Dùng dòng điện $I_D$ điều khiển điện áp cực G',
      'Dùng dòng điện ở cực G điều khiển dòng điện $I_D$',
      'Dùng điện áp cực G điều khiển dòng điện $I_D$',
      'Dùng điện áp cực D điều khiển dòng điện $I_D$'
    ],
    ans: 2,
    exp: 'MOSFET là linh kiện điều khiển bằng điện áp (voltage-controlled current source): dùng điện áp cực G ($V_{GS}$) điều khiển dòng $I_D$.'
  },
  {
    id: 'D109', ch: 6, src: 'de120', img: 'assets/de120/q109.png',
    q: 'Hệ số khuếch đại $A_v = \\frac{V_{out}}{V_i}$ của mạch Op-Amp sau ($R_1=1\\text{ k}\\Omega, R_2=1\\text{ k}\\Omega, R_3=2\\text{ k}\\Omega, R_4=1\\text{ k}\\Omega$) là:',
    opts: ['$1.5$', '$1$', '$2$', '$2.5$'],
    ans: 0,
    exp: 'Cầu chia áp tại cực $(+)$ cho $V_+ = V_i \\frac{R_4}{R_2+R_4} = 0.5 V_i$. Mạch khuếch đại không đảo cho $V_{out} = \\left(1 + \\frac{R_3}{R_1}\\right)V_+ = (1+2)(0.5 V_i) = 1.5 V_i \\Rightarrow A_v = 1.5$.'
  },
  {
    id: 'D110', ch: 6, src: 'de120', img: 'assets/de120/q110.png',
    q: 'Cho biết tên của sơ đồ chân IC Op-Amp bên dưới (14 chân chứa 4 Op-Amp A, B, C, D):',
    opts: ['Dual channel opamp pinout', 'Triple channel opamp pinout', 'Single channel opamp pinout', 'Quad channel opamp pinout'],
    ans: 3,
    exp: 'IC 14 chân tích hợp 4 Op-Amp độc lập (như LM324/TL074) $\\Rightarrow$ <strong>Quad channel opamp pinout</strong>.'
  },
  {
    id: 'D111', ch: 3, src: 'de120',
    q: 'Transistor BJT và MOSFET có 2 mục đích sử dụng chính: khuếch đại (amplifier) và khóa đóng (switch). Để hoạt động ở chế độ mong muốn phụ thuộc vào quá trình nào?',
    opts: ['Tính $A_v$ của mạch', 'Phân cực DC', 'Phân cực AC', 'Cấp nguồn xoay chiều vào cực B của BJT và cực S của MOSFET'],
    ans: 1,
    exp: 'Quá trình <strong>Phân cực DC (DC Biasing)</strong> quyết định vùng làm việc của transistor.'
  },
  {
    id: 'D112', ch: 4, src: 'de120',
    q: 'Vùng phân cực và ứng dụng nào của transistor MOSFET sau đây đúng?',
    opts: [
      'Vùng phân cực ngắt (cut-off) – ứng dụng khuếch đại',
      'Vùng phân cực bão hòa (saturation) – ứng dụng khuếch đại (amplifying)',
      'Vùng phân cực triode – ứng dụng khuếch đại',
      'Vùng phân cực bão hòa – ứng dụng khóa đóng (switch on)'
    ],
    ans: 1,
    exp: 'Khác với BJT, MOSFET dùng vùng <strong>Bão hòa (Saturation)</strong> để khuếch đại tuyến tính, và vùng Triode / Cut-off cho ứng dụng khóa đóng/mở.'
  },
  {
    id: 'D113', ch: 6, src: 'de120', img: 'assets/de120/q113.png',
    q: 'Cho mạch sử dụng Op-Amp lý tưởng như hình vẽ. Biết $R_1 = R_2$, xác định độ lợi $A_v$:',
    opts: ['$-1/2$', '$1/2$', '$-2$', '$2$'],
    ans: 3,
    exp: 'Mạch khuếch đại không đảo: $A_v = 1 + \\frac{R_2}{R_1} = 1 + 1 = 2$.'
  },
  {
    id: 'D114', ch: 4, src: 'de120',
    q: 'Phát biểu nào sau đây đúng về NMOS?',
    opts: [
      'NMOS khi cực G không có điện áp ($V_{GS}=0$), kênh n được xem như một điện trở có giá trị rất lớn',
      'NMOS khi cực G có điện áp bằng điện áp ngưỡng, kênh n được xem như một điện trở có giá trị rất lớn',
      'NMOS khi cực G không có điện áp, kênh n được xem như một điện trở bằng $0\\,\\Omega$',
      'NMOS khi cực G có điện áp bằng điện áp ngưỡng, kênh n được xem như một điện trở bằng $0\\,\\Omega$'
    ],
    ans: 0,
    exp: 'Khi $V_{GS} = 0 < V_{tn}$, lớp đảo (kênh n) chưa được hình thành, giữa D và S là hai tiếp giáp p-n đấu ngược nhau $\\Rightarrow$ hở mạch (điện trở vô cùng lớn).'
  },
  {
    id: 'D115', ch: 6, src: 'de120', img: 'assets/de120/q115.png',
    q: 'Cho mạch sử dụng Op-Amp lý tưởng như hình vẽ (Voltage Follower). Xác định $A_v$:',
    opts: ['$1$', '$-1$', '$2$', '$-2$'],
    ans: 0,
    exp: 'Mạch đệm áp (Voltage Follower / Unity-gain buffer): ngõ ra nối trực tiếp về cực $(-)$ nên $v_{out} = v_- = v_+ = v_i \\Rightarrow A_v = 1$.'
  },
  {
    id: 'D116', ch: 4, src: 'de120', img: 'assets/de120/q116.png',
    q: 'Tụ nào trong mạch MOSFET sau là tụ nối tầng (coupling capacitor)?',
    opts: ['$C_S$', '$C_{C1}$', '$C_{C1}$ và $C_{C2}$', '$C_{C2}$'],
    ans: 2,
    exp: '$C_{C1}$ ghép nguồn vào cực Gate, $C_{C2}$ ghép cực Drain ra tải $R_L$ — cả hai đều là tụ coupling. ($C_S$ là tụ bypass).'
  },
  {
    id: 'D117', ch: 4, src: 'de120', img: 'assets/de120/q117.png',
    q: 'Mạch phân cực MOSFET sau là mạch gì?',
    opts: [
      'Mạch phân cực MOSFET sử dụng điện trở feedback từ cực D đến cực G',
      'Mạch phân cực MOSFET sử dụng điện áp cố định tại cực S',
      'Mạch phân cực MOSFET sử dụng điện áp cố định tại cực G',
      'Mạch phân cực MOSFET sử dụng điện trở feedback từ cực G đến cực D'
    ],
    ans: 0,
    exp: 'Điện trở $R_G$ nối hồi tiếp âm từ ngõ ra (cực D) về ngõ vào (cực G) giúp ổn định điểm làm việc (Drain-to-Gate feedback bias).'
  },
  {
    id: 'D118', ch: 4, src: 'de120', img: 'assets/de120/q118.png',
    q: 'Mạch MOSFET sau có cấu hình gì?',
    opts: ['Common gate', 'Source follower', 'Common drain', 'Common source'],
    ans: 3,
    exp: 'Tín hiệu vào $v_i$ đưa vào cực Gate, cực Source nối đất (chung), ngõ ra $v_o$ lấy tại cực Drain $\\Rightarrow$ <strong>Common Source (CS)</strong>.'
  },
  {
    id: 'D119', ch: 4, src: 'de120', img: 'assets/de120/q119.png',
    q: 'Cho mạch PMOS như hình vẽ ($V_S = +5\\text{ V}, V_{tp} = -1\\text{ V}, k_p\' = 60\\,\\mu\\text{A/V}^2, W/L = 10$). Xác định khoảng $V_G$ để transistor dẫn:',
    opts: ['$V_G \\le 4\\text{ V}$', '$V_G \\le -4\\text{ V}$', '$V_G \\ge 4\\text{ V}$', '$V_G \\ge -4\\text{ V}$'],
    ans: 0,
    exp: 'PMOS dẫn khi $V_{SG} \\ge |V_{tp}| \\iff V_S - V_G \\ge 1\\text{ V} \\iff 5 - V_G \\ge 1 \\iff V_G \\le 4\\text{ V}$.'
  },
  {
    id: 'D120', ch: 4, src: 'de120',
    q: 'Tại sao khi phân cực cho MOSFET, dòng cực cổng luôn có $I_G = 0$?',
    opts: [
      'Do dòng electron đi vào cực G đã bị dòng lỗ trống triệt tiêu',
      'Do cấu trúc vật lý của MOSFET có lớp silicon dioxide ($\\text{SiO}_2$) cách điện ở chân G',
      'Do phân cực không đủ dòng vào cực G',
      'Do phân cực dòng $I_C$ quá lớn'
    ],
    ans: 1,
    exp: 'Giữa cực cổng kim loại (Gate) và kênh bán dẫn có lớp oxit cách điện $\\text{SiO}_2$ nên dòng DC đi vào cực G luôn bằng $0$.'
  }
];
