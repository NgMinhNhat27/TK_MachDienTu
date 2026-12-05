// Ngân hàng 170 câu Trắc nghiệm Ôn tập từ Tài liệu Lớp học 402058 - TDTU
// Bao gồm: TN Chương 1 (30 câu), TN Chương 2 Diode (40 câu), Ôn thi tổng hợp TS. Hà Duy Hưng (100 câu)

window.MCQ_BANK = [
  {
    "id": "C1_01",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Tín hiệu có thể được phân loại thành mấy loại chính (tương tự / rời rạc / số hoặc tương tự / số)?",
    "opts": [
      "2 (Analog và Digital)",
      "3",
      "4",
      "5"
    ],
    "ans": 0,
    "exp": "Trong điện tử cơ bản, tín hiệu thường được phân làm 2 loại chính là tín hiệu tương tự (Analog) và tín hiệu số (Digital)."
  },
  {
    "id": "C1_02",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Đơn vị đo của tín hiệu điện áp là gì?",
    "opts": [
      "Watt",
      "Volt",
      "Ampere",
      "Ohm"
    ],
    "ans": 1,
    "exp": "Điện áp đo bằng Volt (V), dòng điện bằng Ampere (A), công suất bằng Watt (W)."
  },
  {
    "id": "C1_03",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Biên độ đỉnh ($V_p$) của sóng sin đối xứng là gì?",
    "opts": [
      "Giá trị lớn nhất tính từ $0$ đến cực đại",
      "Hiệu giữa cực đại và cực tiểu",
      "Giá trị trung bình của tín hiệu",
      "Tổng cực đại và cực tiểu"
    ],
    "ans": 0,
    "exp": "Biên độ đỉnh $V_p$ là khoảng cách từ mức 0 đến đỉnh cực đại ($V_p = V_{pp}/2$)."
  },
  {
    "id": "C1_04",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Biên độ đỉnh–đỉnh ($V_{pp}$) là:",
    "opts": [
      "$V_{\\max}$",
      "$2 \\times V_{\\text{rms}}$",
      "Hiệu giữa cực đại và cực tiểu của tín hiệu",
      "Một nửa của $V_p$"
    ],
    "ans": 2,
    "exp": "$V_{pp} = V_{\\max} - V_{\\min} = 2V_p$ với sóng sin đối xứng."
  },
  {
    "id": "C1_05",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Công thức $V_{\\text{rms}}$ của sóng hình sin là:",
    "opts": [
      "$V_p / 2$",
      "$V_p / \\sqrt{2}$",
      "$V_{pp} / 2$",
      "$V_p \\times \\sqrt{2}$"
    ],
    "ans": 1,
    "exp": "Với sóng hình sin: $V_{\\text{rms}} = V_p / \\sqrt{2} \\approx 0.707 V_p$."
  },
  {
    "id": "C1_06",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Một sóng hình sin có tần số $f = 1\\text{ kHz}$ thì chu kỳ $T$ bằng:",
    "opts": [
      "$0.1\\text{ ms}$",
      "$1\\text{ ms}$",
      "$10\\text{ ms}$",
      "$100\\text{ ms}$"
    ],
    "ans": 1,
    "exp": "$T = 1/f = 1/1000 = 0.001\\text{ s} = 1\\text{ ms}$."
  },
  {
    "id": "C1_07",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Đơn vị đo công suất điện là:",
    "opts": [
      "Volt",
      "Watt",
      "Joule",
      "Coulomb"
    ],
    "ans": 1,
    "exp": "Công suất điện đo bằng Watt (W = J/s = V·A)."
  },
  {
    "id": "C1_08",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Hệ số khuếch đại điện áp $A_v$ được tính theo công thức:",
    "opts": [
      "$V_o / V_i$",
      "$I_i / I_o$",
      "$P_o / P_i$",
      "$\\sqrt{R_o / R_i}$"
    ],
    "ans": 0,
    "exp": "Độ lợi điện áp $A_v = V_o / V_i$."
  },
  {
    "id": "C1_09",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Khi $A_v = 10$ và $V_i = 0.2\\text{ V}$ thì $V_o$ bằng:",
    "opts": [
      "$0.02\\text{ V}$",
      "$0.2\\text{ V}$",
      "$2\\text{ V}$",
      "$20\\text{ V}$"
    ],
    "ans": 2,
    "exp": "$V_o = A_v \\cdot V_i = 10 \\times 0.2 = 2\\text{ V}$."
  },
  {
    "id": "C1_10",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Phát biểu: \"Công suất đầu ra $P_o = V_o \\times I_o$ (với giá trị hiệu dụng trên tải thuần trở)\" là đúng hay sai?",
    "opts": [
      "Đúng",
      "Sai",
      "Chỉ đúng với tín hiệu DC",
      "Chỉ đúng khi $A_v = 1$"
    ],
    "ans": 0,
    "exp": "Với tải thuần trở ($\\cos\\varphi = 1$), công suất hiệu dụng $P_o = V_{o,\\text{rms}} \\cdot I_{o,\\text{rms}}$ — hoàn toàn đúng."
  },
  {
    "id": "C1_11",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Hệ số khuếch đại công suất $A_p$ được định nghĩa là:",
    "opts": [
      "$V_o / V_i$",
      "$P_o / P_i$",
      "$I_o / I_i$",
      "$\\sqrt{P_o / P_i}$"
    ],
    "ans": 1,
    "exp": "$A_p = P_o / P_i = A_v \\cdot A_i$."
  },
  {
    "id": "C1_12",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Hệ số khuếch đại điện áp tính theo đơn vị dB là:",
    "opts": [
      "$10\\log_{10}(V_o/V_i)$",
      "$20\\log_{10}|V_o/V_i|$",
      "$20\\log_{10}(P_o/P_i)$",
      "$10\\log_{10}(I_o/I_i)$"
    ],
    "ans": 1,
    "exp": "Độ lợi áp và dòng dùng hệ số $20\\log_{10}$; độ lợi công suất dùng $10\\log_{10}$."
  },
  {
    "id": "C1_13",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Một mạch khuếch đại có $A_v = 100$. Hệ số khuếch đại tính theo dB là:",
    "opts": [
      "$10\\text{ dB}$",
      "$20\\text{ dB}$",
      "$40\\text{ dB}$",
      "$100\\text{ dB}$"
    ],
    "ans": 2,
    "exp": "$A_v(\\text{dB}) = 20\\log_{10}(100) = 20 \\times 2 = 40\\text{ dB}$."
  },
  {
    "id": "C1_14",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Tổng trở vào $Z_{in}$ của mạch khuếch đại điện áp lý tưởng là:",
    "opts": [
      "$R_i = 0$",
      "$R_i = \\infty$",
      "$R_i = R_o$",
      "$R_i = R_L$"
    ],
    "ans": 1,
    "exp": "Bộ khuếch đại áp lý tưởng có $Z_{in} = \\infty$ để không rút dòng từ nguồn tín hiệu."
  },
  {
    "id": "C1_15",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Tổng trở ra $Z_{out}$ lý tưởng của mạch khuếch đại điện áp là:",
    "opts": [
      "$0$",
      "$\\infty$",
      "$Z_{in}$",
      "$R_f$"
    ],
    "ans": 0,
    "exp": "Bộ khuếch đại áp lý tưởng có $Z_{out} = 0$ để toàn bộ áp khuếch đại đặt lên tải $R_L$."
  },
  {
    "id": "C1_16",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Khi tăng gấp đôi biên độ tín hiệu đầu vào (mạch tuyến tính không bão hòa), công suất đầu ra sẽ:",
    "opts": [
      "Không đổi",
      "Tăng gấp đôi",
      "Tăng gấp bốn",
      "Giảm đi một nửa"
    ],
    "ans": 2,
    "exp": "Vì $P_o = V_o^2 / R_L$ tỉ lệ với bình phương biên độ, $V_i$ tăng $2\\times \\Rightarrow V_o$ tăng $2\\times \\Rightarrow P_o$ tăng $4\\times$."
  },
  {
    "id": "C1_17",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Một tín hiệu $10\\text{ mV}$ được khuếch đại lên $1\\text{ V}$. Độ lợi áp tính theo dB là:",
    "opts": [
      "$20\\text{ dB}$",
      "$40\\text{ dB}$",
      "$60\\text{ dB}$",
      "$80\\text{ dB}$"
    ],
    "ans": 1,
    "exp": "$A_v = 1\\text{ V} / 0.01\\text{ V} = 100 \\Rightarrow 20\\log_{10}(100) = 40\\text{ dB}$."
  },
  {
    "id": "C1_18",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Trong mạch khuếch đại AC (ghép tụ), thành phần tín hiệu một chiều (DC) thường được:",
    "opts": [
      "Khuếch đại",
      "Lọc bỏ (chặn lại)",
      "Tăng cường",
      "Cộng thêm vào ngõ ra"
    ],
    "ans": 1,
    "exp": "Tụ coupling hở mạch đối với DC nên chặn thành phần DC từ nguồn hoặc giữa các tầng."
  },
  {
    "id": "C1_19",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Khi nói đến \"bandwidth\" (dải thông) của một bộ khuếch đại, ý nghĩa là:",
    "opts": [
      "Biên độ cực đại có thể đạt được",
      "Khoảng tần số mà bộ khuếch đại làm việc hiệu quả (trong giới hạn $-3\\text{ dB}$)",
      "Điện áp đầu ra cực đại",
      "Công suất cực đại cung cấp"
    ],
    "ans": 1,
    "exp": "$\\text{BW} = f_H - f_L$ là khoảng tần số nơi độ lợi giữ ổn định không suy giảm quá $3\\text{ dB}$."
  },
  {
    "id": "C1_20",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Một bộ khuếch đại có bandwidth từ $20\\text{ Hz} - 20\\text{ kHz}$ thường được dùng cho:",
    "opts": [
      "Điện thoại",
      "Âm thanh (Audio amplifier)",
      "Truyền hình",
      "Sóng mang RF"
    ],
    "ans": 1,
    "exp": "Dải tần nghe được của tai người là $20\\text{ Hz} - 20\\text{ kHz}$ (Audio band)."
  },
  {
    "id": "C1_21",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Quan hệ giữa công suất $P_i$ và điện áp đầu vào $V_i$ trong mạch thuần trở $R$:",
    "opts": [
      "$P_i = V_i \\times I_i$",
      "$P_i = V_i^2 / R$",
      "$P_i = I_i^2 \\times R$",
      "Cả ba biểu thức trên đều đúng"
    ],
    "ans": 3,
    "exp": "Trên tải thuần trở $R$, $P_i = V_i I_i = V_i^2/R = I_i^2 R$ đều tương đương nhau."
  },
  {
    "id": "C1_22",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Một bộ khuếch đại có hệ số khuếch đại công suất $A_p = 200$. Giá trị theo dB là:",
    "opts": [
      "$10\\log_{10}(200) \\approx 23\\text{ dB}$",
      "$20\\log_{10}(200) \\approx 46\\text{ dB}$",
      "$10\\log_{10}(200) \\approx 200\\text{ dB}$",
      "$20\\log_{10}(200) \\approx 200\\text{ dB}$"
    ],
    "ans": 0,
    "exp": "Công suất dùng hệ số $10\\log_{10}$: $10\\log_{10}(200) \\approx 23.01\\text{ dB}$."
  },
  {
    "id": "C1_23",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Khi tổng trở vào $Z_{in}$ của bộ khuếch đại áp quá thấp, hệ quả là:",
    "opts": [
      "Dòng vào lớn, tải nặng nguồn làm suy hao tín hiệu",
      "Dòng vào nhỏ, dễ ghép tín hiệu",
      "Tăng hệ số khuếch đại",
      "Giảm méo tín hiệu"
    ],
    "ans": 0,
    "exp": "Do phân áp $v_i = v_s \\frac{Z_{in}}{Z_{in}+R_s}$, khi $Z_{in}$ thấp thì tín hiệu bị sụt mạnh ngay ở ngõ vào."
  },
  {
    "id": "C1_24",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Một bộ khuếch đại có $A_{vo} = 50, Z_{in} = 10\\text{ k}\\Omega, Z_{out} = 100\\,\\Omega$, nối tải $R_L = 1\\text{ k}\\Omega$. Độ lợi điện áp thực tế $A_v'$ là:",
    "opts": [
      "Đúng bằng $50$",
      "Nhỏ hơn $50$ ($\\approx 45.45$)",
      "Lớn hơn $50$",
      "Không xác định"
    ],
    "ans": 1,
    "exp": "$A_v' = A_{vo}\\frac{R_L}{R_L + Z_{out}} = 50 \\times \\frac{1000}{1100} \\approx 45.45 < 50$."
  },
  {
    "id": "C1_25",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Với mạch khuếch đại có $P_o = 2\\text{ W}, P_i = 20\\text{ mW}$ thì $A_p$ bằng:",
    "opts": [
      "$10$",
      "$50$",
      "$100$",
      "$200$"
    ],
    "ans": 2,
    "exp": "$A_p = \\frac{2\\text{ W}}{0.02\\text{ W}} = 100$."
  },
  {
    "id": "C1_26",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Công suất ra $P_o = 10\\text{ W}$, hệ số khuếch đại công suất $A_p = 100$ thì công suất vào $P_i$ bằng:",
    "opts": [
      "$0.01\\text{ W}$",
      "$0.1\\text{ W}$",
      "$1\\text{ W}$",
      "$10\\text{ W}$"
    ],
    "ans": 1,
    "exp": "$P_i = P_o / A_p = 10 / 100 = 0.1\\text{ W}$."
  },
  {
    "id": "C1_27",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Nếu một tín hiệu sin có $V_p = 10\\text{ V}$, giá trị hiệu dụng $V_{\\text{rms}}$ là:",
    "opts": [
      "$5\\text{ V}$",
      "$7.07\\text{ V}$",
      "$10\\text{ V}$",
      "$20\\text{ V}$"
    ],
    "ans": 1,
    "exp": "$V_{\\text{rms}} = 10 / \\sqrt{2} \\approx 7.07\\text{ V}$."
  },
  {
    "id": "C1_28",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Khi tín hiệu ngõ ra bị cắt đỉnh (clipping), nguyên nhân chính là:",
    "opts": [
      "Quá tải biên độ / bão hòa nguồn nuôi khuếch đại",
      "Nhiễu ngoài",
      "Sai pha",
      "Sai tổng trở"
    ],
    "ans": 0,
    "exp": "Khi $A_v \\cdot V_i$ vượt quá giới hạn nguồn nuôi $\\pm V_{\\text{sat}}$, đỉnh sóng bị cắt phẳng (clipping / saturation distortion)."
  },
  {
    "id": "C1_29",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Tín hiệu có biên độ rất nhỏ ($\\text{mV}, \\mu\\text{V}$) trước khi khuếch đại công suất thường phải:",
    "opts": [
      "Lọc nhiễu",
      "Ghép trở kháng",
      "Dùng mạch tiền khuếch đại (pre-amplifier)",
      "Tất cả đều đúng"
    ],
    "ans": 3,
    "exp": "Tín hiệu cực nhỏ cần tầng tiền khuếch đại ít nhiễu, phối hợp trở kháng và lọc nhiễu tốt."
  },
  {
    "id": "C1_30",
    "ch": 1,
    "src": "tn_ch1",
    "q": "Trong thiết kế mạch khuếch đại tuyến tính, mục tiêu quan trọng nhất thường là:",
    "opts": [
      "Công suất lớn nhất",
      "Biên độ đầu ra lớn nhất",
      "Khuếch đại nhưng vẫn giữ nguyên dạng sóng (linear amplification)",
      "Tần số hoạt động cao nhất"
    ],
    "ans": 2,
    "exp": "Mục tiêu cốt lõi của khuếch đại tuyến tính là tăng biên độ mà không làm méo dạng tín hiệu (distortion-free)."
  },
  {
    "id": "C2_01",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Điện trở và đặc tính của một diode lý tưởng là gì?",
    "opts": [
      "Luôn có điện áp $0.7\\text{ V}$ hai chiều",
      "Cho dòng chạy một chiều: khi thuận là ngắn mạch ($v=0$), khi ngược là hở mạch ($i=0$)",
      "Luôn chặn dòng bất kể chiều",
      "Luôn cho dòng chạy hai chiều"
    ],
    "ans": 1,
    "exp": "Diode lý tưởng như công tắc một chiều: thuận = ngắn mạch ($v_D=0$), ngược = hở mạch ($i_D=0$)."
  },
  {
    "id": "C2_02",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Phương trình dòng–áp chuẩn của diode (Shockley diode equation) với $n=1$ là:",
    "opts": [
      "$i = Gv$",
      "$i = I_S v/V_T$",
      "$i = I_S(e^{v/V_T} - 1)$",
      "$v = I_S(e^{i/V_T} - 1)$"
    ],
    "ans": 2,
    "exp": "Phương trình hàm mũ chuẩn: $i = I_S(e^{v/(nV_T)} - 1)$."
  },
  {
    "id": "C2_03",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Giá trị xấp xỉ của điện áp nhiệt $V_T$ ở nhiệt độ phòng ($\\sim 25^\\circ\\text{C}$) là:",
    "opts": [
      "$0.025\\text{ V}$ ($25\\text{ mV}$)",
      "$0.25\\text{ V}$",
      "$2.5\\text{ mV}$",
      "$25\\text{ V}$"
    ],
    "ans": 0,
    "exp": "$V_T = kT/q \\approx 25\\text{ mV}$ (hoặc $25.8\\text{ mV}$ ở $300\\text{ K}$)."
  },
  {
    "id": "C2_04",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Khi dòng qua diode Si tăng đúng 1 thập phân ($10\\times$, với $n=1$), điện áp thuận $v_D$ tăng thêm xấp xỉ:",
    "opts": [
      "$\\sim 6\\text{ mV}$",
      "$\\sim 60\\text{ mV}$",
      "$\\sim 600\\text{ mV}$",
      "$\\sim 0.7\\text{ V}$"
    ],
    "ans": 1,
    "exp": "$\\Delta V = 2.3 V_T \\log_{10}(10) \\approx 2.3 \\times 25\\text{ mV} \\approx 58\\text{–}60\\text{ mV}$."
  },
  {
    "id": "C2_05",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Điện áp \"cut-in voltage\" (ngưỡng bắt đầu dẫn đáng kể) của diode silic xấp xỉ:",
    "opts": [
      "$0.05\\text{ V}$",
      "$0.5\\text{ V}$",
      "$5\\text{ V}$",
      "$50\\text{ V}$"
    ],
    "ans": 1,
    "exp": "Theo Sedra/Smith, diode Si bắt đầu có dòng đáng kể từ ngưỡng cut-in $\\approx 0.5\\text{ V}$ (và dẫn mạnh quanh $0.7\\text{ V}$)."
  },
  {
    "id": "C2_06",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Mô hình sụt áp hằng (constant-voltage-drop) thường lấy giá trị bao nhiêu cho diode silic khi dẫn?",
    "opts": [
      "$0\\text{ V}$",
      "$0.1\\text{ V}$",
      "$0.7\\text{ V}$",
      "$5\\text{ V}$"
    ],
    "ans": 2,
    "exp": "Mô hình CVD chuẩn cho diode Si lấy $V_D = 0.7\\text{ V}$."
  },
  {
    "id": "C2_07",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Độ dẫn tín hiệu nhỏ (small-signal conductance) $g_d$ của diode tại điểm tĩnh $I_D$ ($n=1$) là:",
    "opts": [
      "$g_d = I_D / V_T$",
      "$g_d = V_T / I_D$",
      "$g_d = I_S / V_T$",
      "$g_d = V_D / I_S$"
    ],
    "ans": 0,
    "exp": "$g_d = \\frac{di_D}{dv_D}\\big|_Q = \\frac{I_D}{V_T}$ và $r_d = \\frac{1}{g_d} = \\frac{V_T}{I_D}$."
  },
  {
    "id": "C2_08",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Nếu diode định thiên ở $I_D = 1\\text{ mA}$ và $V_T = 25\\text{ mV}$, điện trở động $r_d$ xấp xỉ:",
    "opts": [
      "$25\\,\\Omega$",
      "$250\\,\\Omega$",
      "$2.5\\text{ k}\\Omega$",
      "$0.025\\,\\Omega$"
    ],
    "ans": 0,
    "exp": "$r_d = \\frac{V_T}{I_D} = \\frac{25\\text{ mV}}{1\\text{ mA}} = 25\\,\\Omega$."
  },
  {
    "id": "C2_09",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Ở vùng phân cực ngược (reverse bias) khi chưa đánh thủng, dòng ngược xấp xỉ:",
    "opts": [
      "Dòng lớn ($\\text{mA–A}$)",
      "Bằng $0$ tuyệt đối",
      "Bằng $-I_S$ (dòng bão hòa ngược rất nhỏ)",
      "Bằng $V_D / R$"
    ],
    "ans": 2,
    "exp": "Khi $v_D < 0$ đủ lớn, $e^{v_D/V_T} \\approx 0 \\Rightarrow i_D \\approx -I_S$."
  },
  {
    "id": "C2_10",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Vùng đánh thủng (breakdown region) của diode là:",
    "opts": [
      "Vùng diode không dẫn cả hai chiều",
      "Vùng phân cực ngược nơi dòng ngược tăng rất nhanh khi $|v_D|$ vượt quá $V_{ZK}$",
      "Vùng dẫn thuận bình thường",
      "Vùng ngắn mạch ở mọi điều kiện"
    ],
    "ans": 1,
    "exp": "Khi điện áp ngược vượt điện áp đánh thủng $V_{ZK}$, dòng ngược tăng vọt trong khi điện áp gần như giữ nguyên."
  },
  {
    "id": "C2_11",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Zener diode hoạt động hiệu quả nhất khi:",
    "opts": [
      "Dùng làm cầu phân áp tuyến tính",
      "Phân cực thuận để phát sáng",
      "Phân cực ngược và làm việc trong vùng đánh thủng (breakdown) để ổn áp",
      "Nối song song nguồn tín hiệu AC nhỏ"
    ],
    "ans": 2,
    "exp": "Zener được chế tạo đặc biệt để làm việc ổn định và an toàn trong vùng đánh thủng ngược."
  },
  {
    "id": "C2_12",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Trong mạch chỉnh lưu bán kỳ với mô hình $V_D = 0.7\\text{ V}$, khi $v_S < V_D$ thì $v_O$ bằng:",
    "opts": [
      "$v_S$",
      "$v_S - V_D$",
      "$0$",
      "$-v_S$"
    ],
    "ans": 2,
    "exp": "Khi $v_S < V_D$, diode ngắt (hở mạch) nên dòng tải bằng 0 $\\Rightarrow v_O = 0$."
  },
  {
    "id": "C2_13",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Cổng logic dương tạo bởi các diode (Anode nối vào từng ngõ vào, Cathode chung nối ngõ ra và kéo xuống mass bằng điện trở) thực hiện hàm logic nào?",
    "opts": [
      "AND",
      "OR",
      "NOT",
      "XOR"
    ],
    "ans": 1,
    "exp": "Chỉ cần ít nhất một ngõ vào mức cao (+5V) thì diode tương ứng dẫn kéo ngõ ra lên mức cao $\\Rightarrow$ cổng <strong>OR</strong> (còn kéo lên $+5\\text{ V}$ với diode quay chiều vào là cổng AND)."
  },
  {
    "id": "C2_14",
    "ch": 2,
    "src": "tn_ch2",
    "q": "LED là viết tắt của:",
    "opts": [
      "Light Emitting Diode (điốt phát sáng)",
      "Light Emulation Device",
      "Low Energy Diode",
      "Linear Emitting Diode"
    ],
    "ans": 0,
    "exp": "LED = Light Emitting Diode."
  },
  {
    "id": "C2_15",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Photodiode dùng để:",
    "opts": [
      "Phát ánh sáng khi có dòng qua nó",
      "Chuyển ánh sáng (photon) thành dòng điện",
      "Lưu trữ điện năng như pin",
      "Tăng điện áp nguồn"
    ],
    "ans": 1,
    "exp": "Photodiode là cảm biến quang chuyển cường độ ánh sáng thành dòng điện ngược."
  },
  {
    "id": "C2_16",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Công dụng chính của mạch lọc (Filter) sau tầng chỉnh lưu là:",
    "opts": [
      "Tăng tần số đầu vào",
      "Làm mịn (giảm độ gợn sóng ripple) trên điện áp DC đầu ra",
      "Đảo chiều dòng điện",
      "Tăng điện áp DC lên gấp đôi"
    ],
    "ans": 1,
    "exp": "Tụ lọc nạp ở đỉnh sóng và xả chậm qua tải giúp giảm đáng kể độ gợn sóng ripple."
  },
  {
    "id": "C2_17",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Hệ số lý tưởng $n$ trong phương trình $i = I_S(e^{v/(nV_T)} - 1)$ thường có giá trị nằm trong khoảng:",
    "opts": [
      "$0.1 - 0.5$",
      "$1 - 2$",
      "$5 - 10$",
      "$10 - 100$"
    ],
    "ans": 1,
    "exp": "Tùy loại vật liệu và dòng làm việc, hệ số phát xạ $n$ nằm trong khoảng $1$ đến $2$."
  },
  {
    "id": "C2_18",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Một diode có $v_D = 0.7\\text{ V}$ tại $i = 1\\text{ mA}$ ($V_T = 25\\text{ mV}, n = 1$). Giá trị dòng bão hòa ngược $I_S$ xấp xỉ:",
    "opts": [
      "$6.9 \\times 10^{-16}\\text{ A}$",
      "$6.9 \\times 10^{-13}\\text{ A}$",
      "$1 \\times 10^{-3}\\text{ A}$",
      "$1 \\times 10^{-9}\\text{ A}$"
    ],
    "ans": 0,
    "exp": "$I_S = I_D \\cdot e^{-V_D/V_T} = 10^{-3} \\cdot e^{-0.7/0.025} = 10^{-3} \\cdot e^{-28} \\approx 6.9 \\times 10^{-16}\\text{ A}$."
  },
  {
    "id": "C2_19",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Khi dòng qua diode tăng từ $0.1\\text{ mA} \\to 10\\text{ mA}$ (tăng $100\\times$, tức 2 thập phân), điện áp $v_D$ tăng thêm xấp xỉ:",
    "opts": [
      "$6\\text{ mV}$",
      "$60\\text{ mV}$",
      "$120\\text{ mV}$",
      "$600\\text{ mV}$"
    ],
    "ans": 2,
    "exp": "Mỗi thập phân ($10\\times$) tăng $\\approx 60\\text{ mV} \\Rightarrow$ 2 thập phân ($100\\times$) tăng $\\approx 120\\text{ mV}$."
  },
  {
    "id": "C2_20",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Giá trị điện trở động $r_d = V_T/I_D$ ($V_T=25\\text{ mV}$) tại các dòng $0.1\\text{ mA}, 1\\text{ mA}, 10\\text{ mA}$ lần lượt là:",
    "opts": [
      "$25\\,\\Omega,\\; 2.5\\,\\Omega,\\; 0.25\\,\\Omega$",
      "$250\\,\\Omega,\\; 25\\,\\Omega,\\; 2.5\\,\\Omega$",
      "$2.5\\text{ k}\\Omega,\\; 250\\,\\Omega,\\; 25\\,\\Omega$",
      "$0.25\\,\\Omega,\\; 0.025\\,\\Omega,\\; 0.0025\\,\\Omega$"
    ],
    "ans": 1,
    "exp": "$25\\text{mV}/0.1\\text{mA}=250\\,\\Omega$; $25\\text{mV}/1\\text{mA}=25\\,\\Omega$; $25\\text{mV}/10\\text{mA}=2.5\\,\\Omega$."
  },
  {
    "id": "C2_21",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Mô hình tín hiệu nhỏ (small-signal) của diode hợp lệ khi biên độ tín hiệu $v_d$ rất nhỏ so với $V_T$; sách Sedra/Smith gợi ý giới hạn khoảng:",
    "opts": [
      "$\\sim 100\\text{ mV}$",
      "$\\sim 25\\text{ mV}$",
      "$\\sim 5\\text{ mV}$",
      "$\\sim 0.5\\text{ V}$"
    ],
    "ans": 2,
    "exp": "Điều kiện tuyến tính hóa $v_d \\ll nV_T$ thường yêu cầu $v_d \\le 5\\text{ mV}$ (tức $v_d/V_T \\le 0.2$)."
  },
  {
    "id": "C2_22",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Với diode bias ở $I_D = 1\\text{ mA}$ ($r_d = 25\\,\\Omega$), theo mô hình small-signal, nếu $v_d$ tăng $+10\\text{ mV}$ thì dòng $i_d$ thay đổi khoảng:",
    "opts": [
      "$+0.04\\text{ mA}$",
      "$+0.4\\text{ mA}$",
      "$+4\\text{ mA}$",
      "$+40\\text{ mA}$"
    ],
    "ans": 1,
    "exp": "$i_d = v_d / r_d = 10\\text{ mV} / 25\\,\\Omega = 0.4\\text{ mA}$."
  },
  {
    "id": "C2_23",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Ba diode giống nhau mắc nối tiếp, mỗi diode có điện trở động $r_d$. Tổng trở vi mô của chuỗi là:",
    "opts": [
      "$r_d$",
      "$3r_d$",
      "$r_d/3$",
      "$r_d^3$"
    ],
    "ans": 1,
    "exp": "Mắc nối tiếp nên điện trở động cộng lại: $r_{d,\\text{eq}} = r_d + r_d + r_d = 3r_d$."
  },
  {
    "id": "C2_24",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Trong mô hình tuyến tính của Zener $V_Z = V_{Z0} + r_z I_Z$, đại lượng $r_z$ là:",
    "opts": [
      "Điện trở nối tiếp cố định của nguồn",
      "Điện trở động (dynamic resistance) của Zener tại điểm làm việc",
      "Giá trị điện áp đánh thủng",
      "Điện dung tiếp giáp của Zener"
    ],
    "ans": 1,
    "exp": "$r_z = \\Delta V_Z / \\Delta I_Z$ là điện trở động nghịch đảo độ dốc đường đặc tuyến vùng Zener."
  },
  {
    "id": "C2_25",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Một Zener có $V_Z = 6.8\\text{ V}$ tại $I_Z = 5\\text{ mA}$ và $r_z = 20\\,\\Omega$. Giá trị $V_{Z0}$ trong mô hình $V_Z = V_{Z0} + r_z I_Z$ là:",
    "opts": [
      "$6.7\\text{ V}$",
      "$6.6\\text{ V}$",
      "$6.0\\text{ V}$",
      "$7.0\\text{ V}$"
    ],
    "ans": 0,
    "exp": "$V_{Z0} = V_Z - r_z I_Z = 6.8 - 20 \\times 0.005 = 6.8 - 0.1 = 6.7\\text{ V}$."
  },
  {
    "id": "C2_26",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Để mạch ổn áp Zener đạt chất lượng ổn áp tốt (biến thiên $V_O$ nhỏ khi nguồn hoặc tải thay đổi), ta mong muốn:",
    "opts": [
      "$r_z$ lớn",
      "$r_z$ nhỏ",
      "$R$ luôn nhỏ hơn $r_z$",
      "Không liên quan đến $r_z$"
    ],
    "ans": 1,
    "exp": "Line regulation $= \\frac{r_z}{r_z+R}$ và Load regulation $= -(r_z\\parallel R)$ đều tỉ lệ thuận với $r_z$, nên $r_z$ càng nhỏ càng tốt!"
  },
  {
    "id": "C2_27",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Trong mạch chỉnh lưu bán kỳ (không tụ lọc), điện áp ngược cực đại (PIV) mà diode phải chịu là:",
    "opts": [
      "Giá trị đỉnh ($V_p$) của điện áp nguồn $v_S$",
      "Giá trị trung bình của $v_S$",
      "Bằng $0$",
      "Gấp đôi $V_p$"
    ],
    "ans": 0,
    "exp": "Ở bán kỳ âm, diode ngắt và gánh toàn bộ điện áp đỉnh nguồn $\\Rightarrow \\text{PIV} = V_p$ (lưu ý: nếu CÓ tụ lọc thì $\\text{PIV} = 2V_p$)."
  },
  {
    "id": "C2_28",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Với mạch chỉnh lưu bán kỳ dùng mô hình CVD ($V_D$): $v_O = 0$ khi $v_S < V_D$ và $v_O = v_S - V_D$ khi $v_S \\ge V_D$. Phát biểu này:",
    "opts": [
      "Đúng",
      "Sai",
      "Chỉ đúng khi diode lý tưởng",
      "Chỉ đúng với sóng vuông"
    ],
    "ans": 0,
    "exp": "Đây là đặc tuyến truyền đạt chuẩn của mạch chỉnh lưu bán kỳ theo mô hình CVD."
  },
  {
    "id": "C2_29",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Ví dụ nạp ắc quy 12 V từ nguồn sin biên độ đỉnh 24 V (diode lý tưởng). Diode dẫn khi $24\\cos\\theta > 12 \\Rightarrow \\theta = 60^\\circ$. Tổng góc dẫn trong mỗi chu kỳ bằng:",
    "opts": [
      "$60^\\circ$",
      "$120^\\circ$",
      "$180^\\circ$",
      "$240^\\circ$"
    ],
    "ans": 1,
    "exp": "Diode dẫn đối xứng từ $-60^\\circ$ đến $+60^\\circ$ quanh đỉnh sóng $\\Rightarrow$ góc dẫn $= 2\\theta = 120^\\circ$ (tức $1/3$ chu kỳ)."
  },
  {
    "id": "C2_30",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Mục đích của đường tải (load-line) khi phân tích mạch Diode nối tiếp điện trở $R$ là:",
    "opts": [
      "Tìm giao điểm với đường đặc tuyến diode để xác định điểm làm việc $(I_D, V_D)$",
      "Làm mát diode",
      "Tăng dòng bão hòa ngược $I_S$",
      "Thay thế diode bằng nguồn áp"
    ],
    "ans": 0,
    "exp": "Phương pháp đồ thị tìm điểm Q chính là giao điểm của đường tải $i_D = (V_{DD}-v_D)/R$ và đường đặc tuyến diode."
  },
  {
    "id": "C2_31",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Biểu thức tín hiệu nhỏ liên hệ giữa dòng $i_d$ và điện áp $v_d$ trên diode là:",
    "opts": [
      "$i_d = \\frac{v_d}{r_d}$",
      "$i_d = r_d v_d$",
      "$i_d = I_S v_d$",
      "$i_d = \\frac{V_T}{I_D}v_d$"
    ],
    "ans": 0,
    "exp": "Theo định luật Ohm tín hiệu nhỏ: $i_d = g_d v_d = v_d / r_d$."
  },
  {
    "id": "C2_32",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Khi nhiệt độ tăng, điện áp thuận của diode silic tại cùng một dòng điện giảm xấp xỉ:",
    "opts": [
      "$+2\\text{ mV}/^\\circ\\text{C}$ (tăng)",
      "$-2\\text{ mV}/^\\circ\\text{C}$ (giảm)",
      "$-20\\text{ mV}/^\\circ\\text{C}$",
      "Không thay đổi"
    ],
    "ans": 1,
    "exp": "Hệ số nhiệt của điện áp thuận diode Si là khoảng $-2\\text{ mV}/^\\circ\\text{C}$ (ứng dụng làm cảm biến nhiệt độ!)."
  },
  {
    "id": "C2_33",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Cho $V_{DD}=5\\text{ V}, R=1\\text{ k}\\Omega$, diode có $V_1=0.7\\text{ V}$ ở $I_1=1\\text{ mA}$. Sau bước đầu $I_D = (5-0.7)/1\\text{k} = 4.3\\text{ mA}$, cập nhật $V_2 = 0.7 + 0.06\\log_{10}(4.3/1)$ cho kết quả:",
    "opts": [
      "$0.700\\text{ V}$",
      "$0.738\\text{ V}$",
      "$0.800\\text{ V}$",
      "$0.650\\text{ V}$"
    ],
    "ans": 1,
    "exp": "$\\log_{10}(4.3) \\approx 0.6335 \\Rightarrow V_2 = 0.7 + 0.06 \\times 0.6335 \\approx 0.738\\text{ V}$."
  },
  {
    "id": "C2_34",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Nguồn $10\\text{ V}$, $R=10\\text{ k}\\Omega$, diode dẫn ở $I_D \\approx 0.93\\text{ mA}$. Điện trở động $r_d = V_T/I_D$ ($V_T=25\\text{ mV}$) xấp xỉ:",
    "opts": [
      "$2.69\\,\\Omega$",
      "$26.9\\,\\Omega$",
      "$269\\,\\Omega$",
      "$2690\\,\\Omega$"
    ],
    "ans": 1,
    "exp": "$r_d = \\frac{25\\text{ mV}}{0.93\\text{ mA}} \\approx 26.88\\,\\Omega \\approx 26.9\\,\\Omega$."
  },
  {
    "id": "C2_35",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Mạch ổn áp Zener có $r_z = 20\\,\\Omega$. Khi nối tải rút dòng $1\\text{ mA}$ làm $I_Z$ giảm $1\\text{ mA}$, độ sụt áp ngõ ra $\\Delta V_O$ xấp xỉ:",
    "opts": [
      "$-0.02\\text{ V}$ ($-20\\text{ mV}$)",
      "$-0.2\\text{ V}$ ($-200\\text{ mV}$)",
      "$-2\\text{ V}$",
      "$0\\text{ V}$"
    ],
    "ans": 0,
    "exp": "$\\Delta V_O = r_z \\cdot \\Delta I_Z = 20\\,\\Omega \\times (-1\\text{ mA}) = -20\\text{ mV} = -0.02\\text{ V}$."
  },
  {
    "id": "C2_36",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Trong mạch dùng chuỗi 3 diode tạo $\\approx 2.1\\text{ V}$ với dòng $I = 7.9\\text{ mA}$, điện trở động $r_d = V_T/I$ của mỗi diode xấp xỉ:",
    "opts": [
      "$0.32\\,\\Omega$",
      "$3.2\\,\\Omega$",
      "$32\\,\\Omega$",
      "$320\\,\\Omega$"
    ],
    "ans": 1,
    "exp": "$r_d = 25\\text{ mV} / 7.9\\text{ mA} \\approx 3.16\\,\\Omega \\approx 3.2\\,\\Omega$."
  },
  {
    "id": "C2_37",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Mạch chỉnh lưu chính xác (Precision rectifier) để chỉnh lưu tín hiệu rất nhỏ ($< 0.1\\text{ V}$) thường dùng cấu trúc nào?",
    "opts": [
      "Chỉ một diode nối tiếp điện trở",
      "Op-Amp kết hợp diode trong vòng hồi tiếp âm (Active precision rectifier)",
      "Zener diode",
      "LED"
    ],
    "ans": 1,
    "exp": "Đặt diode trong vòng hồi tiếp âm của Op-Amp làm giảm ngưỡng dẫn hiệu dụng đi $A$ lần ($V_D/A \\approx 0$), chỉnh lưu chính xác cả tín hiệu mV!"
  },
  {
    "id": "C2_38",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Trong mạch chỉnh lưu cầu toàn sóng (Bridge full-wave rectifier, 4 diode), trong mỗi nửa chu kỳ có bao nhiêu diode dẫn đồng thời?",
    "opts": [
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "ans": 1,
    "exp": "Mỗi bán kỳ có đúng <strong>2 diode</strong> mắc nối tiếp với tải dẫn dòng đồng thời (nên sụt áp là $2V_D \\approx 1.4\\text{ V}$)."
  },
  {
    "id": "C2_39",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Nếu $V_T = 25\\text{ mV}$ và biên độ tín hiệu nhỏ $v_d = 5\\text{ mV}$, tỷ số $v_d / V_T$ bằng:",
    "opts": [
      "$0.02$",
      "$0.2$",
      "$2$",
      "$20$"
    ],
    "ans": 1,
    "exp": "$v_d / V_T = 5\\text{ mV} / 25\\text{ mV} = 0.2$ (đạt ngưỡng tuyến tính small-signal!)."
  },
  {
    "id": "C2_40",
    "ch": 2,
    "src": "tn_ch2",
    "q": "Trong thiết kế bộ nguồn DC tuyến tính, thứ tự đúng của 4 khối chức năng là:",
    "opts": [
      "Rectifier $\\to$ Transformer $\\to$ Filter $\\to$ Regulator",
      "Transformer $\\to$ Rectifier $\\to$ Filter $\\to$ Regulator",
      "Regulator $\\to$ Filter $\\to$ Rectifier $\\to$ Transformer",
      "Filter $\\to$ Rectifier $\\to$ Transformer $\\to$ Regulator"
    ],
    "ans": 1,
    "exp": "AC lưới $\\to$ Biến áp (Transformer) $\\to$ Chỉnh lưu (Rectifier) $\\to$ Lọc (Filter) $\\to$ Ổn áp (Regulator) $\\to$ Tải DC."
  },
  {
    "id": "H001",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Một electric signal source có thể được biểu diễn dưới dạng nào?",
    "opts": [
      "Thevenin Current form",
      "Norton form hoặc Thevenin form",
      "Norton Voltage form",
      "Kirchhoff form"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Norton form hoặc Thevenin form</strong>."
  },
  {
    "id": "H002",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Một tín hiệu có thể được biểu diễn dưới dạng:",
    "opts": [
      "Hàm theo thời gian",
      "Hàm theo thời gian hoặc tổng các hàm sin",
      "Tổng các hàm sin",
      "Hàm theo dòng điện"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Hàm theo thời gian hoặc tổng các hàm sin</strong>."
  },
  {
    "id": "H003",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Các thông số tối thiểu biểu diễn một tín hiệu hình sin gồm:",
    "opts": [
      "Biên độ, tần số, pha",
      "Chu kỳ",
      "Pk-Pk",
      "Tần số và pha"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Biên độ, tần số, pha</strong>."
  },
  {
    "id": "H004",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Transformer có điện áp đầu vào lớn hơn đầu ra gọi là:",
    "opts": [
      "Step voltage up",
      "Voltage inverter",
      "DC transformer",
      "Step voltage down"
    ],
    "ans": 3,
    "exp": "Khi $V_{\\text{in}} > V_{\\text{out}}$, biến áp làm giảm điện áp nên gọi là biến áp hạ áp (Step-down transformer)."
  },
  {
    "id": "H005",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Amplifier dùng để:",
    "opts": [
      "Giảm pha",
      "Tăng tần số",
      "Giảm chu kỳ",
      "Tăng công suất"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tăng công suất</strong>."
  },
  {
    "id": "H006",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Voltage gain Av được biểu diễn dưới dạng:",
    "opts": [
      "Iout / Iin",
      "Vin / Vout",
      "Rout / Rin",
      "Vout / Vin"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Vout / Vin</strong>."
  },
  {
    "id": "H007",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Tín hiệu nào giữ nguyên dạng khi đi qua mạch tuyến tính?",
    "opts": [
      "DC",
      "Pulse",
      "Sinusoid",
      "Sóng vuông"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Sinusoid</strong>."
  },
  {
    "id": "H008",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Nguồn tín hiệu thường biểu diễn dạng Thevenin khi:",
    "opts": [
      "Rth lớn",
      "Vth nhỏ",
      "Rth nhỏ",
      "Vth lớn"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Rth nhỏ</strong>."
  },
  {
    "id": "H009",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Nguồn tín hiệu thường biểu diễn dạng Norton khi:",
    "opts": [
      "In lớn",
      "Rn nhỏ",
      "In nhỏ",
      "Rn lớn"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Rn lớn</strong>."
  },
  {
    "id": "H010",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Voltage signal là loại tín hiệu:",
    "opts": [
      "Complex",
      "Discrete",
      "Digital",
      "Analog"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Analog</strong>."
  },
  {
    "id": "H011",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Diode Germanium có điện áp ngưỡng xấp xỉ:",
    "opts": [
      "3.3 V",
      "1.0 – 2.0 V",
      "0.2 – 0.3 V",
      "0.7 – 0.9 V"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>0.2 – 0.3 V</strong>."
  },
  {
    "id": "H012",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Mạch chỉnh lưu toàn kỳ so với bán kỳ cho:",
    "opts": [
      "Không có gợn",
      "Độ gợn lớn hơn",
      "Độ gợn nhỏ hơn",
      "Bằng nhau"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Độ gợn nhỏ hơn</strong>."
  },
  {
    "id": "H013",
    "ch": 2,
    "src": "on_thi_100",
    "q": "LED là viết tắt của:",
    "opts": [
      "Laser Emitting Diode",
      "Lens Emitting Device",
      "Light Emerging Diode",
      "Light Emitting Diode"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Light Emitting Diode</strong>."
  },
  {
    "id": "H014",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Trong diode, hạt dẫn chính của bán dẫn loại p là:",
    "opts": [
      "Electron",
      "Ion âm",
      "Lỗ trống",
      "Ion dương"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Lỗ trống</strong>."
  },
  {
    "id": "H015",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Diode nào hoạt động dựa trên hấp thụ photon?",
    "opts": [
      "Photodiode",
      "Schottky",
      "LED",
      "Zener"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Photodiode</strong>."
  },
  {
    "id": "H016",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Loại vật liệu không phải chất bán dẫn?",
    "opts": [
      "Germanium",
      "GaAs",
      "Silicone",
      "Silicon"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Silicone</strong>."
  },
  {
    "id": "H017",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Loại diode hình thành tiếp giáp kim loại – bán dẫn:",
    "opts": [
      "Zener",
      "Silicon diode",
      "Varactor",
      "Schottky"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Schottky</strong>."
  },
  {
    "id": "H018",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Trong mạch ổn áp dùng Zener, ΔVz nên:",
    "opts": [
      "Rất lớn",
      "Không đổi",
      "Bằng Vcc",
      "Rất nhỏ"
    ],
    "ans": 3,
    "exp": "Ổn áp Zener tốt khi điện áp $V_Z$ ít biến thiên theo dòng ($\\Delta V_Z$ rất nhỏ, tức $r_z$ nhỏ)."
  },
  {
    "id": "H019",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Trong mạch có 2 Zener mắc nối tiếp, dòng IZ phải:",
    "opts": [
      "Mức lớn nhất của mỗi diode",
      "Mức nhỏ nhất của mỗi diode",
      "Nằm trong khoảng chung của cả hai",
      "Tùy ý"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Nằm trong khoảng chung của cả hai</strong>."
  },
  {
    "id": "H020",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Trong mạch clipper, mức xén trên phụ thuộc vào:",
    "opts": [
      "Gain mạch",
      "Điện áp nguồn + Vd",
      "Công suất tải",
      "Dòng diode"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Điện áp nguồn + Vd</strong>."
  },
  {
    "id": "H021",
    "ch": 3,
    "src": "on_thi_100",
    "q": "BJT là viết tắt của:",
    "opts": [
      "Bipolar Junction Transistor",
      "Bipolar J-fet Transistor",
      "Base Junction Transistor",
      "Binary Junction Transistor"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Bipolar Junction Transistor</strong>."
  },
  {
    "id": "H022",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Đặc điểm của mạch common-base:",
    "opts": [
      "Input E, output B",
      "Input C, output B",
      "Input E, output C",
      "Input B, output C"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Input E, output C</strong>."
  },
  {
    "id": "H023",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Tụ coupling đối với phân tích DC là:",
    "opts": [
      "Ngắn mạch",
      "Có điện dung lớn",
      "Hở mạch",
      "Có điện trở nhỏ"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Hở mạch</strong>."
  },
  {
    "id": "H024",
    "ch": 3,
    "src": "on_thi_100",
    "q": "BJT npn hoạt động vùng active khi:",
    "opts": [
      "EBJ thuận, CBJ thuận",
      "EBJ nghịch, CBJ nghịch",
      "EBJ nghịch, CBJ thuận",
      "EBJ thuận, CBJ nghịch"
    ],
    "ans": 3,
    "exp": "BJT NPN làm việc ở vùng Active (khuếch đại) khi tiếp giáp EBJ phân cực thuận và CBJ phân cực ngược."
  },
  {
    "id": "H025",
    "ch": 5,
    "src": "on_thi_100",
    "q": "CMRR lý tưởng có giá trị:",
    "opts": [
      "–∞",
      "∞",
      "1",
      "0"
    ],
    "ans": 1,
    "exp": "CMRR lý tưởng bằng $\\infty$ (loại bỏ hoàn toàn tín hiệu đồng pha $A_{cm}=0$)."
  },
  {
    "id": "H026",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Trong BJT mô hình nhỏ, điện áp điều khiển ic là:",
    "opts": [
      "vbe",
      "vce",
      "vcb",
      "vbc"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>vbe</strong>."
  },
  {
    "id": "H027",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Điểm giao giữa load-line và đặc tuyến I–V là:",
    "opts": [
      "Điểm breakdown",
      "Điểm cutoff",
      "Điểm Q",
      "Điểm sat"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Điểm Q</strong>."
  },
  {
    "id": "H028",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Tại sao cần phân cực DC cho transistor?",
    "opts": [
      "Đưa transistor vào chế độ mong muốn",
      "Tăng hệ số β",
      "Giảm nhiễu",
      "Làm transistor phi tuyến"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Đưa transistor vào chế độ mong muốn</strong>."
  },
  {
    "id": "H029",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Transistor trong mạch số thường hoạt động ở:",
    "opts": [
      "Linear",
      "Saturation và cutoff",
      "Active",
      "Breakdown"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Saturation và cutoff</strong>."
  },
  {
    "id": "H030",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Để emitter current không đi qua RE ở AC:",
    "opts": [
      "Dùng tụ nối tiếp RE",
      "Dùng điện trở",
      "Dùng diode",
      "Dùng tụ bypass song song RE"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Dùng tụ bypass song song RE</strong>."
  },
  {
    "id": "H031",
    "ch": 4,
    "src": "on_thi_100",
    "q": "MOSFET là viết tắt của:",
    "opts": [
      "Metal On Silicon FET",
      "Metal Oxide Semiconductor FET",
      "Metal Oxide Switch FET",
      "Metal Semiconductor Field Transistor"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Metal Oxide Semiconductor FET</strong>."
  },
  {
    "id": "H032",
    "ch": 4,
    "src": "on_thi_100",
    "q": "MOSFET có các cực:",
    "opts": [
      "Gate – Down – Source",
      "Gate – Drain – Signal",
      "Gate – Drain – Source",
      "Gate – Collector – Source"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Gate – Drain – Source</strong>."
  },
  {
    "id": "H033",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Mạch common drain còn gọi là:",
    "opts": [
      "Follower stage",
      "Drain follower",
      "Source follower",
      "Gate follower"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Source follower</strong>."
  },
  {
    "id": "H034",
    "ch": 4,
    "src": "on_thi_100",
    "q": "MOSFET dẫn khi:",
    "opts": [
      "Vds nhỏ",
      "Vds > Vgs",
      "Vt > Vgs",
      "Vgs > Vt"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Vgs > Vt</strong>."
  },
  {
    "id": "H035",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Dòng gate của MOSFET bằng:",
    "opts": [
      "10mA",
      "0",
      "Tùy thuộc tải",
      "1mA"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>0</strong>."
  },
  {
    "id": "H036",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Điều kiện PMOS vào vùng bão hòa:",
    "opts": [
      "Vsg > |Vt| và Vsd > Vsg − |Vt|",
      "Không phụ thuộc điện áp",
      "Vsg < |Vt|",
      "Vsd < 0"
    ],
    "ans": 0,
    "exp": "PMOS dẫn bão hòa khi $V_{SG} > |V_{tp}|$ và $V_{SD} > V_{SG} - |V_{tp}|$."
  },
  {
    "id": "H037",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Trong ứng dụng khuếch đại, MOSFET làm việc ở vùng:",
    "opts": [
      "Breakdown",
      "Saturation",
      "Triode",
      "Cutoff"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Saturation</strong>."
  },
  {
    "id": "H038",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Transistor chiếm ưu thế trong modern electronics:",
    "opts": [
      "BJT",
      "Vacuum tube",
      "Thyristor",
      "MOSFET"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>MOSFET</strong>."
  },
  {
    "id": "H039",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Tụ bypass trong mạch MOSFET là:",
    "opts": [
      "Cd",
      "Cc1",
      "Cc2",
      "Cs"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Cs</strong>."
  },
  {
    "id": "H040",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Tác dụng tụ bypass:",
    "opts": [
      "Tăng trở kháng AC",
      "Giảm trở kháng AC",
      "Chặn DC",
      "Lọc nguồn"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Giảm trở kháng AC</strong>."
  },
  {
    "id": "H041",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Điều kiện để MOSFET vào vùng triode là:",
    "opts": [
      "Vds < Vgs − Vt",
      "Vgs < Vt",
      "Vds = 0",
      "Vds > Vgs − Vt"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Vds < Vgs − Vt</strong>."
  },
  {
    "id": "H042",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Transconductance gm của MOSFET phụ thuộc vào:",
    "opts": [
      "Công suất",
      "Dòng Id",
      "Điện trở tải",
      "Hệ số chất bán dẫn"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Dòng Id</strong>."
  },
  {
    "id": "H043",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Trong mạch bias MOSFET, mục tiêu chính là:",
    "opts": [
      "Giảm điện trở",
      "Giảm Vgs",
      "Tăng công suất",
      "Ổn định điểm Q"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Ổn định điểm Q</strong>."
  },
  {
    "id": "H044",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Khi tăng tỷ lệ W/L của MOSFET thì:",
    "opts": [
      "Dòng Id tăng",
      "Cgs giảm",
      "Vt tăng",
      "Dòng Id giảm"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Dòng Id tăng</strong>."
  },
  {
    "id": "H045",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Vùng cutoff của MOSFET xảy ra khi:",
    "opts": [
      "Vgs > Vt",
      "Vgs < Vt",
      "Vds > Vt",
      "Vgs = 0"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Vgs < Vt</strong>."
  },
  {
    "id": "H046",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Dòng Id của MOSFET bị ảnh hưởng bởi hiện tượng:",
    "opts": [
      "Kênh ngắn (short-channel effect)",
      "Từ trường",
      "Điện trở CE",
      "Dòng IB"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Kênh ngắn (short-channel effect)</strong>."
  },
  {
    "id": "H047",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Mạch CMOS gồm hai transistor:",
    "opts": [
      "NMOS và PMOS",
      "PMOS và BJT",
      "JFET và BJT",
      "NMOS và JFET"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>NMOS và PMOS</strong>."
  },
  {
    "id": "H048",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Ở mạch CMOS inverter, khi đầu vào ở mức thấp, transistor nào dẫn?",
    "opts": [
      "NMOS",
      "Cả hai",
      "PMOS",
      "Không transistor nào"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>PMOS</strong>."
  },
  {
    "id": "H049",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Propagation delay trong CMOS được tính theo:",
    "opts": [
      "L/R",
      "RL",
      "Vgs^2",
      "RC"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>RC</strong>."
  },
  {
    "id": "H050",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Hiện tượng charge sharing trong dynamic logic xảy ra khi:",
    "opts": [
      "Nhiều nút bị chia sẻ điện tích",
      "Không có tụ",
      "Transistor bị breakdown",
      "Nguồn nhiễu lớn"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Nhiều nút bị chia sẻ điện tích</strong>."
  },
  {
    "id": "H051",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Một op-amp lý tưởng có điện trở vào:",
    "opts": [
      "Tùy thuộc nguồn",
      "Zero",
      "Rất nhỏ",
      "Vô cùng lớn"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Vô cùng lớn</strong>."
  },
  {
    "id": "H052",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Op-amp lý tưởng có điện trở ra:",
    "opts": [
      "100Ω",
      "Vô cùng lớn",
      "10Ω",
      "0"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>0</strong>."
  },
  {
    "id": "H053",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Khi dùng hồi tiếp âm, gain mạch op-amp:",
    "opts": [
      "Tăng không giới hạn",
      "Giảm nhưng ổn định hơn",
      "Luôn bằng 0",
      "Không đổi"
    ],
    "ans": 1,
    "exp": "Hồi tiếp âm hy sinh bớt độ lợi vòng hở cực lớn để đổi lấy độ lợi vòng kín ổn định, ít méo và băng thông rộng hơn."
  },
  {
    "id": "H054",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Mạch khuếch đại không đảo có hệ số khuếch đại:",
    "opts": [
      "R1/R2",
      "–R2/R1",
      "R1 + R2",
      "1 + R2/R1"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>1 + R2/R1</strong>."
  },
  {
    "id": "H055",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Mạch khuếch đại đảo có đặc tính:",
    "opts": [
      "Không đảo pha",
      "Đảo pha 180°",
      "Không có quan hệ pha",
      "Đảo 90°"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Đảo pha 180°</strong>."
  },
  {
    "id": "H056",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Mạch cộng áp dùng op-amp là:",
    "opts": [
      "Buffer",
      "Comparator",
      "Summing amplifier",
      "Differentiator"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Summing amplifier</strong>."
  },
  {
    "id": "H057",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Mạch đo hiệu dùng op-amp là:",
    "opts": [
      "Difference amplifier",
      "Integrator",
      "Summing amplifier",
      "Voltage follower"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Difference amplifier</strong>."
  },
  {
    "id": "H058",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Trong op-amp, input bias current là:",
    "opts": [
      "Dòng lớn đưa vào tải",
      "Dòng nguồn",
      "Dòng chạy trong điện trở hồi tiếp",
      "Dòng nhỏ đi vào mỗi chân ngõ vào"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Dòng nhỏ đi vào mỗi chân ngõ vào</strong>."
  },
  {
    "id": "H059",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Công thức electric power là:",
    "opts": [
      "P = I/V",
      "P = R/I",
      "P = V/I",
      "P = VI"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>P = VI</strong>."
  },
  {
    "id": "H060",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Mạch integrator lý tưởng có đầu ra:",
    "opts": [
      "Không đổi",
      "Tích phân của đầu vào",
      "Nghịch đảo",
      "Đạo hàm của đầu vào"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tích phân của đầu vào</strong>."
  },
  {
    "id": "H061",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Mạch differentiator lý tưởng có đầu ra:",
    "opts": [
      "Vào = ra",
      "Không tuyến tính",
      "Đạo hàm của đầu vào",
      "Tích phân của đầu vào"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Đạo hàm của đầu vào</strong>."
  },
  {
    "id": "H062",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Điện trở vào của mạch emitter follower:",
    "opts": [
      "Bằng RE",
      "Rất lớn",
      "Rất nhỏ",
      "Bằng βRC"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Rất lớn</strong>."
  },
  {
    "id": "H063",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Gain điện áp của emitter follower:",
    "opts": [
      "Xấp xỉ 1",
      "Rất lớn",
      "Âm",
      "Xấp xỉ 0"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Xấp xỉ 1</strong>."
  },
  {
    "id": "H064",
    "ch": 5,
    "src": "on_thi_100",
    "q": "Darlington pair có đặc tính:",
    "opts": [
      "Hệ số β rất lớn",
      "Dòng collector rất nhỏ",
      "Điện trở vào nhỏ",
      "Không dùng cho khuếch đại"
    ],
    "ans": 0,
    "exp": "Cặp Darlington có hệ số khuếch đại dòng tương đương $\\beta_{eq} \\approx \\beta_1 \\cdot \\beta_2$ rất lớn."
  },
  {
    "id": "H065",
    "ch": 4,
    "src": "on_thi_100",
    "q": "CMOS có ưu điểm:",
    "opts": [
      "Công suất tĩnh rất thấp",
      "Noise lớn",
      "Nhiệt độ cao",
      "Dòng rò lớn"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Công suất tĩnh rất thấp</strong>."
  },
  {
    "id": "H066",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Tăng điện trở tải trong CE amplifier gây:",
    "opts": [
      "Phá hủy transistor",
      "Giảm gain",
      "Không đổi",
      "Tăng gain"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tăng gain</strong>."
  },
  {
    "id": "H067",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Breakdown của diode Zener là do:",
    "opts": [
      "Từ trường",
      "Tác dụng quang",
      "Hiệu ứng Zener hoặc avalanche",
      "Nhiệt độ"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Hiệu ứng Zener hoặc avalanche</strong>."
  },
  {
    "id": "H068",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Nguồn dòng lý tưởng có điện trở ra:",
    "opts": [
      "Vô hạn",
      "Phụ thuộc tải",
      "Rất nhỏ",
      "Zero"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Vô hạn</strong>."
  },
  {
    "id": "H069",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Nguồn áp lý tưởng có điện trở trong:",
    "opts": [
      "Vừa",
      "Zero",
      "Lớn",
      "Tùy ứng dụng"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Zero</strong>."
  },
  {
    "id": "H070",
    "ch": 1,
    "src": "on_thi_100",
    "q": "Linear circuit tuân theo nguyên lý:",
    "opts": [
      "Phi điều hòa",
      "Chồng chất",
      "Sóng vuông",
      "Siêu tuyến tính"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Chồng chất</strong>."
  },
  {
    "id": "H071",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Hệ số α trong BJT là:",
    "opts": [
      "IE/IC",
      "IC/IB",
      "IB/IC",
      "Tỷ lệ IC/IE"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tỷ lệ IC/IE</strong>."
  },
  {
    "id": "H072",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Transistor NPN có dòng hạt tải chính (electron) di chuyển theo hướng:",
    "opts": [
      "C → B",
      "E → C",
      "B → C",
      "C → E"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>E → C</strong>."
  },
  {
    "id": "H073",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Mạch CE tạo quan hệ pha:",
    "opts": [
      "Ngược pha 180°",
      "Cùng pha",
      "90°",
      "270°"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Ngược pha 180°</strong>."
  },
  {
    "id": "H074",
    "ch": 5,
    "src": "on_thi_100",
    "q": "Khuếch đại nhiều tầng giúp:",
    "opts": [
      "Giảm gain",
      "Tăng gain tổng",
      "Tăng nhiệt",
      "Giảm điện áp"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tăng gain tổng</strong>."
  },
  {
    "id": "H075",
    "ch": 5,
    "src": "on_thi_100",
    "q": "Cascode có ưu điểm:",
    "opts": [
      "Giảm hiệu ứng Miller",
      "Tăng nhiễu",
      "Không ổn định",
      "Giảm điện trở ra"
    ],
    "ans": 0,
    "exp": "Tầng CG phía trên của mạch Cascode giữ áp cực D/C tầng dưới hầu như cố định, triệt tiêu mạnh hiệu ứng Miller và mở rộng băng thông cao tần."
  },
  {
    "id": "H076",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Độ lợi điện áp Av của MOSFET có thể tăng bằng cách:",
    "opts": [
      "Tăng Cgs",
      "Giảm RD",
      "Giảm VDD",
      "Tăng RD"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tăng RD</strong>."
  },
  {
    "id": "H077",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Zener diode thường hoạt động trong:",
    "opts": [
      "Zero bias",
      "Reverse breakdown",
      "Triode",
      "Forward conduction"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Reverse breakdown</strong>."
  },
  {
    "id": "H078",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Tầng vi sai dùng trong op-amp để:",
    "opts": [
      "Giảm VGS",
      "Giảm offset",
      "Tăng idss",
      "Tăng CMRR"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tăng CMRR</strong>."
  },
  {
    "id": "H079",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Tụ nối tầng (coupling capacitor) dùng để:",
    "opts": [
      "Chặn DC, cho AC đi qua",
      "Chặn AC",
      "Tăng gain",
      "Giảm nhiễu"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Chặn DC, cho AC đi qua</strong>."
  },
  {
    "id": "H080",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Bộ khuếch đại thuật toán (op-amp) có thể dùng cho:",
    "opts": [
      "Điều khiển motor trực tiếp",
      "Khuếch đại tín hiệu nhỏ",
      "Biến áp",
      "Chỉnh lưu công suất"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Khuếch đại tín hiệu nhỏ</strong>."
  },
  {
    "id": "H081",
    "ch": 4,
    "src": "on_thi_100",
    "q": "JFET có dòng gate:",
    "opts": [
      "Gần như bằng 0",
      "Tùy biến",
      "Lớn như BJT",
      "Không xác định"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Gần như bằng 0</strong>."
  },
  {
    "id": "H082",
    "ch": 4,
    "src": "on_thi_100",
    "q": "JFET pinch-off xảy ra khi:",
    "opts": [
      "Kênh bị khóa",
      "Kênh mở rộng",
      "Gate forward-biased",
      "Dòng tăng"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Kênh bị khóa</strong>."
  },
  {
    "id": "H083",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Điện dung Miller trong BJT chủ yếu do:",
    "opts": [
      "Cbe",
      "Cload",
      "Cbc",
      "Cce"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Cbc</strong>."
  },
  {
    "id": "H084",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Op-amp ổn định khi:",
    "opts": [
      "Phase margin đủ lớn",
      "Không có hồi tiếp",
      "Phase shift = 0",
      "Gain = 0"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Phase margin đủ lớn</strong>."
  },
  {
    "id": "H085",
    "ch": 4,
    "src": "on_thi_100",
    "q": "CMOS power consumption phụ thuộc chủ yếu vào:",
    "opts": [
      "Chuyển mạch (switching)",
      "Zener",
      "Từ trường",
      "Dòng tĩnh"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Chuyển mạch (switching)</strong>."
  },
  {
    "id": "H086",
    "ch": 5,
    "src": "on_thi_100",
    "q": "Hệ số khuếch đại dòng của Darlington pair là:",
    "opts": [
      "Tổng hai β",
      "Tích hai β",
      "Chia hai",
      "Chênh lệch"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Tích hai β</strong>."
  },
  {
    "id": "H087",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Virtual short tồn tại trong op-amp lý tưởng khi:",
    "opts": [
      "Hồi tiếp ngắt",
      "Hồi tiếp dương",
      "Có hồi tiếp âm",
      "Open-loop"
    ],
    "ans": 2,
    "exp": "Ngắn mạch ảo ($v_+ = v_-$) chỉ tồn tại khi Op-Amp có vòng hồi tiếp âm hoạt động trong vùng tuyến tính."
  },
  {
    "id": "H088",
    "ch": 5,
    "src": "on_thi_100",
    "q": "Nguồn dòng trong mạch vi sai giúp:",
    "opts": [
      "Giảm swing",
      "Cân bằng dòng",
      "Giảm CMRR",
      "Tăng power"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Cân bằng dòng</strong>."
  },
  {
    "id": "H089",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Tầng output class AB nhằm mục đích:",
    "opts": [
      "Giảm méo crossover",
      "Tăng méo",
      "Giảm gain",
      "Ngắt transistor"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Giảm méo crossover</strong>."
  },
  {
    "id": "H090",
    "ch": 4,
    "src": "on_thi_100",
    "q": "MOSFET velocity saturation thường gặp ở:",
    "opts": [
      "Công nghệ kênh ngắn",
      "BJT",
      "Op-amp",
      "Công nghệ kênh dài"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Công nghệ kênh ngắn</strong>."
  },
  {
    "id": "H091",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Trong CMOS inverter, khi Vin tăng từ thấp lên cao, transistor nào tắt trước?",
    "opts": [
      "Không transistor nào",
      "PMOS",
      "NMOS",
      "Cả hai"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>PMOS</strong>."
  },
  {
    "id": "H092",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Elmore delay dùng để tính:",
    "opts": [
      "Offset",
      "Power",
      "Gain",
      "Trễ RC"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Trễ RC</strong>."
  },
  {
    "id": "H093",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Instrumentation amplifier có ưu điểm:",
    "opts": [
      "Dòng lớn",
      "Gain lớn và CMRR cao",
      "Nhiệt cao",
      "CMRR thấp"
    ],
    "ans": 1,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Gain lớn và CMRR cao</strong>."
  },
  {
    "id": "H094",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Để giảm thermal runaway BJT, người ta dùng:",
    "opts": [
      "Tụ bypass",
      "Cuộn cảm",
      "JFET",
      "Điện trở emitter"
    ],
    "ans": 3,
    "exp": "Điện trở cực E ($R_E$) tạo hồi tiếp âm DC: khi nhiệt tăng $\\to I_C$ tăng $\\to V_E$ tăng $\\to V_{BE}$ giảm $\\to$ kìm hãm $I_C$, chống trôi nhiệt (thermal runaway)."
  },
  {
    "id": "H095",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Tác dụng của feedback âm:",
    "opts": [
      "Giảm gain nhưng ổn định",
      "Tăng nhiễu",
      "Tăng gain vô hạn",
      "Gây dao động"
    ],
    "ans": 0,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Giảm gain nhưng ổn định</strong>."
  },
  {
    "id": "H096",
    "ch": 2,
    "src": "on_thi_100",
    "q": "Slope của định luật Shockley về diode phụ thuộc vào:",
    "opts": [
      "Dòng tải",
      "Điện áp DC",
      "Chu kỳ",
      "Nhiệt độ"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Nhiệt độ</strong>."
  },
  {
    "id": "H097",
    "ch": 3,
    "src": "on_thi_100",
    "q": "Hệ số Early VA dùng để mô tả:",
    "opts": [
      "Độ phụ thuộc IC vào VCE",
      "Điện dung cổng",
      "Nhiệt độ",
      "Điện trở tải"
    ],
    "ans": 0,
    "exp": "Điện áp Early $V_A$ mô tả độ dốc của đặc tuyến $I_C - V_{CE}$ ở vùng tích cực ($r_o = V_A / I_C$)."
  },
  {
    "id": "H098",
    "ch": 4,
    "src": "on_thi_100",
    "q": "Short-channel effect trong MOSFET sẽ làm:",
    "opts": [
      "Giảm Cgs",
      "Tăng chiều dài kênh",
      "Giảm Vt",
      "Tăng Vt"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Giảm Vt</strong>."
  },
  {
    "id": "H099",
    "ch": 6,
    "src": "on_thi_100",
    "q": "Rail-to-rail op-amp có khả năng:",
    "opts": [
      "Không tuyến tính",
      "Hạn chế dải tần",
      "Swing gần sát nguồn",
      "Chỉ hoạt động ở 5V"
    ],
    "ans": 2,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Swing gần sát nguồn</strong>."
  },
  {
    "id": "H100",
    "ch": 4,
    "src": "on_thi_100",
    "q": "CMOS transmission gate hoạt động khi:",
    "opts": [
      "Chỉ PMOS kích",
      "Không cần kích",
      "Chỉ NMOS kích",
      "Cả NMOS và PMOS được kích đúng"
    ],
    "ans": 3,
    "exp": "Đáp án chính xác theo tài liệu ôn thi TS. Hà Duy Hưng (402058): <strong>Cả NMOS và PMOS được kích đúng</strong>."
  }
];
