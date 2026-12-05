// Toàn bộ Lý thuyết trọng tâm & Sổ tay Công thức — Thiết kế Mạch Điện Tử 1 (402058 - TDTU)
// Bám sát 100% Slide bài giảng TS. Hà Duy Hưng & Giáo trình Sedra/Smith (Microelectronic Circuits 7e)

window.COURSE_CHAPTERS = [
  {
    id: 1,
    code: 'Ch.1',
    name: 'Chương 1: Tín hiệu & Bộ khuếch đại',
    en: 'Signals & Amplifiers',
    weight: '10–15%',
    desc: 'Biểu diễn Thevenin/Norton, phổ tần Fourier, Analog/Digital, 4 mô hình khuếch đại, độ lợi dB, trở kháng Ri/Ro, ghép tầng.',
    color: '#2563eb'
  },
  {
    id: 2,
    code: 'Ch.2',
    name: 'Chương 2: Diode & Ứng dụng',
    en: 'Diodes & Applications',
    weight: '20–25%',
    desc: 'Diode lý tưởng, CVD 0.7V, phương trình Shockley, mô hình tín hiệu nhỏ rd, chỉnh lưu & lọc tụ, PIV, xén đỉnh, ghim áp, ổn áp Zener.',
    color: '#0891b2'
  },
  {
    id: 3,
    code: 'Ch.3',
    name: 'Chương 3: Transistor BJT',
    en: 'Bipolar Junction Transistors',
    weight: '20–25%',
    desc: 'Cấu trúc NPN/PNP, 3 vùng Active/Sat/Cutoff, phân cực DC, DCLL/ACLL, hiệu ứng Early, mô hình Hybrid-π & T, 3 cấu hình CE/CB/CC.',
    color: '#7c3aed'
  },
  {
    id: 4,
    code: 'Ch.4',
    name: 'Chương 4: Transistor FET (MOSFET & JFET)',
    en: 'MOSFET & JFET Amplifiers',
    weight: '15–20%',
    desc: 'NMOS/PMOS/CMOS & JFET, 3 vùng Cutoff/Triode/Saturation, điều biến độ dài kênh λ, mô hình Hybrid-π & T, 3 cấu hình CS/CG/CD.',
    color: '#db2777'
  },
  {
    id: 5,
    code: 'Ch.5',
    name: 'Chương 5: Khuếch đại Vi sai & Liên tầng',
    en: 'Differential & Multistage Amplifiers',
    weight: '15–20%',
    desc: 'Cặp vi sai MOS/BJT, dải VCM, Ad, Acm, CMRR, nửa mạch vi sai, mạch ghép tầng Cascade/Cascode, liên tầng NMOS-BJT & BJT-BJT.',
    color: '#ea580c'
  },
  {
    id: 6,
    code: 'Ch.6',
    name: 'Chương 6: Khuếch đại Thuật toán (Op-Amp)',
    en: 'Operational Amplifiers',
    weight: '15–20%',
    desc: 'Đặc tính Op-Amp lý tưởng, đất ảo, mạch đảo, không đảo, đệm áp Follower, mạch cộng Weighted Summer, mạch hiệu Difference, tích phân & vi phân.',
    color: '#16a34a'
  }
];

window.THEORY_DATA = {
  1: {
    overview: 'Chương 1 đặt nền móng cho toàn môn học: cách mô hình hóa nguồn tín hiệu (Thévenin/Norton), biểu diễn tín hiệu trong miền thời gian & tần số, và 4 mô hình bộ khuếch đại tuyến tính.',
    sections: [
      {
        title: '1.1. Nguồn tín hiệu & Biểu diễn Thevenin / Norton',
        points: [
          '<strong>Tín hiệu (Signal)</strong> chứa thông tin; <strong>Transducer</strong> chuyển đại lượng phi điện sang điện (VD: micro).',
          '<strong>Dạng Thevenin</strong>: Nguồn áp $v_s(t)$ nối tiếp điện trở $R_s$ — <em>ưu tiên dùng khi $R_s$ nhỏ</em>.',
          '<strong>Dạng Norton</strong>: Nguồn dòng $i_s(t)$ song song điện trở $R_s$ — <em>ưu tiên dùng khi $R_s$ lớn</em>.',
          'Quan hệ chuyển đổi: $v_s = i_s \\cdot R_s$ và $R_s = v_{oc} / i_{sc}$.',
          'Tín hiệu hình sin tối thiểu cần <strong>3 thông số</strong>: Biên độ ($V_p$), Tần số ($f$), Góc pha ($\\phi$): $v(t) = V_p \\sin(2\\pi f t + \\phi)$.',
          'Tín hiệu <strong>Sinusoid</strong> là tín hiệu duy nhất giữ nguyên dạng sóng khi đi qua mạch tuyến tính (chỉ đổi biên độ và pha).'
        ]
      },
      {
        title: '1.2. Tín hiệu Analog, Rời rạc & Số — Phổ tần Fourier',
        points: [
          '<strong>Analog signal</strong>: Liên tục cả theo thời gian và biên độ (VD: điện áp $v(t)$).',
          '<strong>Discrete-time signal</strong>: Đã lấy mẫu (sampling) rời rạc theo thời gian, biên độ vẫn liên tục.',
          '<strong>Digital signal</strong>: Vừa lấy mẫu theo thời gian, vừa lượng tử hóa (quantization) về biên độ.',
          '<strong>Chuỗi Fourier (Fourier Series)</strong>: Khai triển tín hiệu <em>tuần hoàn</em> thành tổng các sóng sin điều hòa (sóng vuông biên độ $V$: $v(t) = \\frac{4V}{\\pi}\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\dots\\right)$).',
          '<strong>Biến đổi Fourier (Fourier Transform)</strong>: Áp dụng cho tín hiệu <em>không tuần hoàn</em>.'
        ]
      },
      {
        title: '1.3. Bộ khuếch đại, Độ lợi (dB) & 4 Mô hình mạch',
        points: [
          'Bộ khuếch đại (<strong>Amplifier</strong>) làm tăng <strong>công suất</strong> tín hiệu (khác với Biến áp chỉ đổi mức áp/dòng mà không tăng công suất vì không dùng nguồn nuôi DC).',
          '<strong>Linh kiện tích cực (Active)</strong>: Diode, BJT, FET, Op-Amp, SCR. <strong>Linh kiện thụ động (Passive)</strong>: R, L, C.',
          '<strong>Khuếch đại áp lý tưởng</strong>: $R_i = \\infty$, $R_o = 0$ $\\Rightarrow$ không tải nguồn $R_s$ và không sụt áp trên $R_L$.',
          '<strong>Độ lợi tổng của mạch ghép nối tầng (Cascade)</strong>: $A_{v,\\text{total}} = A_{v1} \\cdot A_{v2} \\cdots A_{vn}$ (theo dB thì cộng lại). Tầng đầu nên có $R_i$ cao, tầng cuối nên có $R_o$ thấp.'
        ],
        table: {
          headers: ['Loại bộ khuếch đại', 'Đầu vào / Ra', 'Độ lợi chuẩn', 'Điều kiện lý tưởng ($R_i, R_o$)'],
          rows: [
            ['Voltage Amplifier', '$v_i \\to v_o$', '$A_{vo} = v_o / v_i$ (V/V)', '$R_i = \\infty,\\; R_o = 0$'],
            ['Current Amplifier', '$i_i \\to i_o$', '$A_{is} = i_o / i_i$ (A/A)', '$R_i = 0,\\; R_o = \\infty$'],
            ['Transconductance', '$v_i \\to i_o$', '$G_m = i_o / v_i$ (A/V)', '$R_i = \\infty,\\; R_o = \\infty$'],
            ['Transresistance', '$i_i \\to v_o$', '$R_m = v_o / i_i$ (V/A)', '$R_i = 0,\\; R_o = 0$']
          ]
        }
      },
      {
        title: '1.4. Cách tìm $R_i, R_o$ & Đáp ứng tần số',
        points: [
          'Tìm $R_i$: Đặt nguồn thử vào ngõ vào, tính $R_i = v_i / i_i$.',
          'Tìm $R_o$: <strong>Triệt tiêu nguồn độc lập ở ngõ vào</strong> ($v_s = 0$ hoặc $i_s = 0$), đặt nguồn thử $v_x$ vào ngõ ra, đo dòng $i_x$ đi vào ngõ ra $\\Rightarrow R_o = v_x / i_x$.',
          '<strong>Dải thông (Bandwidth)</strong>: $\\text{BW} = f_H - f_L$, với $f_L, f_H$ là hai tần số cắt $-3\\text{ dB}$ (tại đó độ lợi áp giảm còn $1/\\sqrt{2} \\approx 0.707$ lần, công suất giảm một nửa).'
        ]
      }
    ],
    traps: [
      '<strong>Nhầm công thức dB</strong>: Độ lợi áp và dòng nhân <strong>20 log</strong> ($20\\log_{10}|A_v|$), còn độ lợi công suất nhân <strong>10 log</strong> ($10\\log_{10} A_p$).',
      '<strong>Quên sụt áp ở ngõ vào và ngõ ra</strong>: Độ lợi tổng $G_v = \\frac{v_o}{v_s} = \\frac{R_i}{R_i + R_s} \\cdot A_{vo} \\cdot \\frac{R_L}{R_L + R_o}$ luôn nhỏ hơn $A_{vo}$!',
      '<strong>Biến áp hạ áp vs tăng áp</strong>: Điện áp vào > ra là <em>Step-down</em>; vào < ra là <em>Step-up</em>.'
    ]
  },

  2: {
    overview: 'Chương 2 là trọng tâm lớn trong cả Trắc nghiệm & Tự luận: phân tích mạch dùng 3 mô hình Diode, vẽ dạng sóng chỉnh lưu / cắt đỉnh / ghim áp, và thiết kế ổn áp Zener.',
    sections: [
      {
        title: '2.1. Bán dẫn & 3 Mô hình phân tích Diode',
        points: [
          'Vật liệu bán dẫn phổ biến: <strong>Silicon (Si), Germanium (Ge), GaAs</strong>. (Chú ý: <em>Silicone</em> là nhựa cao su, KHÔNG phải chất bán dẫn!).',
          'Bán dẫn loại <strong>N</strong> pha tạp hóa trị 5 (hạt đa số: electron); loại <strong>P</strong> pha tạp hóa trị 3 (hạt đa số: lỗ trống).',
          'Điện áp ngưỡng thuận: Si $\\approx 0.7\\text{ V}$ (cut-in $\\approx 0.5\\text{ V}$), Ge $\\approx 0.2\\text{–}0.3\\text{ V}$. Nhiệt độ tăng $1^\\circ\\text{C}$ thì $V_D$ giảm khoảng $-2\\text{ mV}/^\\circ\\text{C}$, còn dòng bão hòa ngược $I_S$ tăng gấp đôi mỗi $+10^\\circ\\text{C}$.',
          '<strong>Diode đặc biệt</strong>: LED (phân cực thuận phát sáng), Photodiode (hấp thụ photon tạo dòng), Schottky (tiếp giáp kim loại–bán dẫn, áp thuận thấp), Zener (làm việc vùng đánh thủng ngược để ổn áp).'
        ],
        table: {
          headers: ['Mô hình Diode', 'Khi dẫn thuận (ON)', 'Khi ngắt ngược (OFF)', 'Khi nào dùng?'],
          rows: [
            ['Lý tưởng (Ideal)', 'Ngắn mạch: $v_D = 0,\\; i_D > 0$', 'Hở mạch: $i_D = 0,\\; v_D < 0$', 'Phân tích nhanh mạch áp lớn'],
            ['Sụt áp hằng (CVD)', 'Nguồn áp hằng $V_\\gamma = 0.7\\text{ V}$ (Si)', 'Hở mạch: $i_D = 0,\\; v_D < V_\\gamma$', '<strong>Dùng nhiều nhất trong bài thi!</strong>'],
            ['Hàm mũ (Shockley)', '$i_D = I_S(e^{v_D/(nV_T)} - 1)$', '$i_D \\approx -I_S$', 'Tính chính xác / phương pháp lặp'],
            ['Tín hiệu nhỏ (AC)', 'Điện trở động $r_d = \\frac{n V_T}{I_D}$', 'Hở mạch', 'Khi $v_d \\ll V_T$ (thường $v_d \\le 5\\text{ mV}$)']
          ]
        }
      },
      {
        title: '2.2. Mạch Chỉnh lưu (Rectifier), Tụ lọc & PIV',
        points: [
          'Thứ tự 4 khối nguồn DC chuẩn: <strong>Transformer $\\to$ Rectifier $\\to$ Filter $\\to$ Regulator</strong>.',
          '<strong>Chỉnh lưu bán kỳ (Half-Wave)</strong>: Chỉ dẫn bán kỳ dương ($v_S \\ge V_D$), $v_O = v_S - V_D$, $\\text{PIV} = V_p$, tần số gợn = $f$.',
          '<strong>Chỉnh lưu toàn kỳ biến áp điểm giữa (Center-Tap)</strong>: 2 diode luân phiên dẫn, $v_{O,\\max} = V_s - V_D$, <strong>$\\text{PIV} = 2V_s - V_D$</strong>, tần số gợn = $2f$.',
          '<strong>Chỉnh lưu cầu (Bridge, 4 diode)</strong>: Mỗi bán kỳ có <strong>2 diode</strong> dẫn nối tiếp $\\Rightarrow v_{O,\\max} = V_s - 2V_D$, ưu điểm <strong>$\\text{PIV} = V_s - V_D$</strong> (nhỏ hơn một nửa so với Center-Tap) và không cần biến áp điểm giữa.',
          '<strong>Tụ lọc gợn sóng (Peak Rectifier)</strong>: Khi $RC \\gg T$, độ gợn $V_r \\approx \\frac{V_p}{f C R}$ (bán kỳ) và $V_r \\approx \\frac{V_p}{2 f C R}$ (toàn kỳ — gợn nhỏ bằng một nửa bán kỳ!).'
        ]
      },
      {
        title: '2.3. Mạch Xén đỉnh (Clipper), Ghim áp (Clamper) & Ổn áp Zener',
        points: [
          '<strong>Xén đỉnh (Limiter/Clipper)</strong>: Giới hạn biên độ $v_O$ không vượt quá ngưỡng $V_{XT} = V_{DC1} + V_\\gamma$ (xén trên) và $V_{XD} = -(V_{DC2} + V_\\gamma)$ (xén dưới).',
          '<strong>Ghim áp (Clamper / DC Restorer)</strong>: Gồm tụ $C$ nối tiếp + diode song song tải, dịch mức DC của tín hiệu AC mà giữ nguyên biên độ đỉnh-đỉnh.',
          '<strong>Ổn áp Zener (Shunt Regulator)</strong>: Zener mắc ngược song song tải $R_L$, mô hình $V_Z = V_{Z0} + r_z I_Z$. Muốn ổn áp tốt cần $r_z$ thật nhỏ ($\\Delta V_Z \\approx 0$) và duy trì dòng $I_{Z,\\min} \\le I_Z \\le I_{Z,\\max}$.',
          'Khi mắc nối tiếp 2 Zener $Z_1, Z_2$: Điện áp ổn áp tổng $V_Z = V_{Z1} + V_{Z2}$, và dòng nhánh $I_Z$ phải nằm trong <strong>khoảng giao chung</strong> của cả hai: $\\max(I_{Z1,\\min}, I_{Z2,\\min}) \\le I_Z \\le \\min(I_{Z1,\\max}, I_{Z2,\\max})$!'
        ]
      }
    ],
    traps: [
      '<strong>Quên điều kiện dẫn của mạch chia áp có Diode</strong>: Khi tìm ngưỡng $V_i$ để Diode dẫn, hãy giả sử Diode OFF (hở mạch), tính $V_A - V_K$ theo $V_i$, rồi cho $V_A - V_K \\ge V_\\gamma$!',
      '<strong>Nhầm PIV của Bridge vs Center-Tap</strong>: Bridge chỉ chịu $\\text{PIV} = V_p - V_D$, còn Center-Tap chịu tới $2V_p - V_D$!',
      '<strong>Tính $V_{Z0}$ trong mô hình Zener</strong>: $V_Z = V_{Z0} + r_z I_Z \\Rightarrow V_{Z0} = V_Z - r_z I_Z$ (dấu trừ, đừng cộng nhầm!).'
    ]
  },

  3: {
    overview: 'Chương 3 chiếm tỷ trọng rất lớn trong cả đề tự luận và trắc nghiệm: phân cực DC tìm điểm Q, vẽ đường tải DCLL/ACLL, phân tích tín hiệu nhỏ bằng Hybrid-π & mô hình T cho 3 mạch CE, CB, CC.',
    sections: [
      {
        title: '3.1. Cấu trúc BJT & 3 Chế độ hoạt động',
        points: [
          'BJT (<em>Bipolar Junction Transistor</em>) gồm 2 tiếp giáp <strong>EBJ</strong> (Emitter-Base) và <strong>CBJ</strong> (Collector-Base).',
          '<strong>Phân cực DC (DC Biasing)</strong> có mục đích đưa transistor vào đúng vùng hoạt động mong muốn (<strong>Active</strong> cho khuếch đại; <strong>Cutoff & Saturation</strong> cho mạch số/khóa đóng).',
          'Trong vùng Active (NPN): $I_C = \\beta I_B$, $I_E = (\\beta + 1)I_B$, $\\alpha = \\frac{I_C}{I_E} = \\frac{\\beta}{\\beta + 1}$, $V_{BE} \\approx 0.7\\text{ V}$, $V_{CE} > V_{CE,\\text{sat}} \\approx 0.2\\text{ V}$.',
          'Với PNP vùng Active: Điện áp cực B <strong>nhỏ hơn</strong> cực E ($V_{EB} \\approx 0.7\\text{ V}$) và <strong>lớn hơn</strong> cực C ($V_B > V_C$ để CBJ phân cực ngược).'
        ],
        table: {
          headers: ['Chế độ (Mode)', 'Tiếp giáp EBJ', 'Tiếp giáp CBJ', 'Ứng dụng chính'],
          rows: [
            ['<strong>Active (Tích cực)</strong>', 'Phân cực thuận', 'Phân cực ngược', 'Mạch khuếch đại tuyến tính (Amplifier)'],
            ['<strong>Cutoff (Ngắt)</strong>', 'Phân cực ngược', 'Phân cực ngược', 'Khóa mở (Switch OFF) trong mạch số'],
            ['<strong>Saturation (Bão hòa)</strong>', 'Phân cực thuận', 'Phân cực thuận', 'Khóa đóng (Switch ON), $V_{CE,\\text{sat}} \\approx 0.2\\text{ V}$'],
            ['Reverse Active', 'Phân cực ngược', 'Phân cực thuận', 'Ít dùng ($\\beta_R$ rất nhỏ)']
          ]
        }
      },
      {
        title: '3.2. Phân cực Cầu chia áp, Đường tải DCLL & ACLL',
        points: [
          '<strong>Biến đổi Thevenin tại cực B</strong>: $V_{TH} = V_{CC}\\frac{R_2}{R_1+R_2}$, $R_{TH} = R_1 \\parallel R_2$.',
          '<strong>Phương trình dòng cực B</strong>: $I_B = \\frac{V_{TH} - V_{BE}}{R_{TH} + (\\beta + 1)R_E}$, sau đó $I_C = \\beta I_B$, $I_E = (\\beta + 1)I_B$, $V_{CE} = V_{CC} - I_C R_C - I_E R_E$.',
          '<strong>Đường tải DC (DCLL)</strong>: $V_{CE} = V_{CC} - I_C(R_C + R_E)$ (đi qua $(V_{CC}, 0)$ và $(0, \\frac{V_{CC}}{R_C+R_E})$).',
          '<strong>Đường tải AC (ACLL)</strong>: Đi qua điểm tĩnh $Q(V_{CEQ}, I_{CQ})$ với độ dốc $-1/r_{ac}$, trong đó $r_{ac} = (R_C \\parallel R_L) + R_{E,\\text{unbypassed}}$.',
          'Biên độ swing cực đại không méo trên ACLL: $\\Delta V_{CE,\\max} = \\min(V_{CEQ},\\; I_{CQ} \\cdot r_{ac})$, $\\Delta I_{C,\\max} = \\min(I_{CQ},\\; V_{CEQ} / r_{ac})$.',
          '<strong>Vai trò tụ điện</strong>: Tụ nối tầng (<strong>Coupling</strong> $C_1, C_2$) hở mạch với DC và ngắn mạch với AC (chặn DC, cho AC qua). Tụ thoát (<strong>Bypass</strong> $C_E$) song song $R_E$ giúp ngắn mạch $R_E$ ở chế độ AC để tăng mạnh độ lợi áp mà vẫn giữ ổn định nhiệt DC nhờ $R_E$!'
        ]
      },
      {
        title: '3.3. Mô hình Tín hiệu nhỏ (Hybrid-π & Mô hình T) & 3 Cấu hình CE / CB / CC',
        points: [
          '<strong>Tham số tín hiệu nhỏ</strong>: $g_m = \\frac{I_C}{V_T}$ ($V_T \\approx 25\\text{ mV}$), $r_\\pi = \\frac{\\beta}{g_m} = \\frac{V_T}{I_B}$, $r_e = \\frac{V_T}{I_E} = \\frac{\\alpha}{g_m} = \\frac{r_\\pi}{\\beta + 1}$, hiệu ứng Early $r_o = \\frac{V_A}{I_C}$.',
          'Khi có $R_e$ không được bypass (CE có thoái hóa cực E), dùng <strong>Mô hình T</strong> giải siêu nhanh: $R_{in,b} = (\\beta+1)(r_e + R_e)$, $A_v = \\frac{-\\alpha(R_C \\parallel R_L)}{r_e + R_e}$.'
        ],
        table: {
          headers: ['Cấu hình', 'Vào / Ra', 'Pha vào–ra', 'Độ lợi áp $A_{vo}$', 'Trở kháng vào $R_{in}$', 'Trở kháng ra $R_o$'],
          rows: [
            ['<strong>CE</strong> (Cực phát chung)', 'B $\\to$ C', '<strong>Ngược pha $180^\\circ$</strong>', '$-g_m R_C$ (lớn)', '$r_\\pi$ (trung bình)', '$R_C \\parallel r_o$ (lớn)'],
            ['<strong>CE có $R_e$</strong>', 'B $\\to$ C', 'Ngược pha $180^\\circ$', '$\\frac{-g_m R_C}{1 + g_m R_e}$', '$(\\beta+1)(r_e + R_e)$', '$R_C$'],
            ['<strong>CB</strong> (Cực nền chung)', 'E $\\to$ C', '<strong>Cùng pha $0^\\circ$</strong>', '$+g_m R_C$ (lớn)', '$r_e = 1/g_m$ (rất nhỏ)', '$R_C$ (lớn)'],
            ['<strong>CC</strong> (Emitter Follower)', 'B $\\to$ E', '<strong>Cùng pha $0^\\circ$</strong>', '$\\frac{R_L}{R_L + r_e} \\approx 1$', '$(\\beta+1)(r_e + R_L)$ (rất lớn)', '$r_e + \\frac{R_{sig}}{\\beta+1}$ (rất nhỏ)']
          ]
        }
      }
    ],
    traps: [
      '<strong>Quên nhân $(\\beta+1)$ khi quy đổi $R_E$ sang phía cực B</strong>: Ở cả DC và AC, điện trở nối cực E nhìn từ cực B luôn bị nhân thêm $(\\beta+1)$!',
      '<strong>Nhầm pha của CE vs CB/CC</strong>: Chỉ có <strong>CE đảo pha $180^\\circ$</strong>; cả <strong>CB và CC đều cùng pha ($0^\\circ$)</strong>!',
      '<strong>Phân biệt Hybrid-π có/không hiệu ứng Early</strong>: Có $r_o$ song song nguồn dòng $g_m v_{be}$ là CÓ xét hiệu ứng Early; bỏ $r_o$ là bỏ qua hiệu ứng Early!'
    ]
  },

  4: {
    overview: 'Chương 4 bao gồm cả MOSFET (NMOS, PMOS, CMOS) theo Slide & Sedra/Smith và JFET theo bài tập trên lớp. Điểm mấu chốt: dòng cực cổng $I_G = 0$, điều khiển dòng $I_D$ bằng điện áp $V_{GS}$.',
    sections: [
      {
        title: '4.1. Cấu trúc & 3 Vùng hoạt động của MOSFET (NMOS / PMOS)',
        points: [
          '<strong>MOSFET</strong> (<em>Metal-Oxide-Semiconductor Field-Effect Transistor</em>) có 3 cực <strong>Gate (G), Drain (D), Source (S)</strong>, chiếm ưu thế trong điện tử hiện đại.',
          '<strong>Tại sao $I_G = 0$?</strong> Vì có lớp cách điện <strong>Silicon Dioxide ($\\text{SiO}_2$)</strong> cách ly hoàn toàn cực G với kênh dẫn!',
          '<strong>MOSFET là phần tử điều khiển dòng bằng điện áp</strong>: Dùng điện áp $V_{GS}$ điều khiển dòng $I_D$.',
          'Để <strong>khuếch đại tuyến tính</strong>, MOSFET phải phân cực ở vùng <strong>Bão hòa (Saturation)</strong> (lưu ý: ngược tên gọi với BJT!). Khi $V_{GS} < V_t$ (chưa có kênh), kênh xem như điện trở vô cùng lớn (ngắt/Cutoff).'
        ],
        table: {
          headers: ['Vùng hoạt động', 'Điều kiện NMOS ($V_{tn} > 0, V_{OV} = V_{GS} - V_{tn}$)', 'Điều kiện PMOS ($V_{tp} < 0, |V_{OV}| = V_{SG} - |V_{tp}|$)', 'Phương trình dòng $I_D$'],
          rows: [
            ['<strong>Cutoff (Ngắt)</strong>', '$V_{GS} \\le V_{tn}$ ($V_{OV} \\le 0$)', '$V_{SG} \\le |V_{tp}|$ ($V_G \\ge V_S - |V_{tp}|$)', '$I_D = 0$'],
            ['<strong>Triode (Ohmic)</strong>', '$V_{GS} > V_{tn}$ và $V_{DS} < V_{OV}$', '$V_{SG} > |V_{tp}|$ và $V_{SD} < |V_{OV}|$', '$I_D = k_n\'\\frac{W}{L}\\left[(V_{GS}-V_{tn})V_{DS} - \\frac{1}{2}V_{DS}^2\\right]$'],
            ['<strong>Saturation (Khuếch đại)</strong>', '$V_{GS} > V_{tn}$ và $V_{DS} \\ge V_{OV}$', '$V_{SG} > |V_{tp}|$ và $V_{SD} \\ge |V_{OV}|$', '$I_D = \\frac{1}{2} k_n\'\\frac{W}{L} V_{OV}^2 (1 + \\lambda V_{DS})$']
          ]
        }
      },
      {
        title: '4.2. JFET (Kênh N) — Phương trình Shockley & Phân cực',
        points: [
          'JFET kênh N luôn phân cực ngược tiếp giáp G-S ($V_{GS} \\le 0$, $I_G \\approx 0$).',
          '<strong>Phương trình Shockley</strong> (vùng bão hòa/pinch-off): $I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2$, với $I_{DSS}$ là dòng cực đại tại $V_{GS}=0$ và $V_P = V_{GS(\\text{off})} < 0$ là điện áp thắt kênh.',
          'Công thức đảo tìm $V_{GS}$ khi biết $I_D$: $V_{GS} = V_P\\left(1 - \\sqrt{\\frac{I_D}{I_{DSS}}}\\right)$.',
          '<strong>Mạch tự phân cực (Self-bias)</strong>: $V_G = 0$, $V_S = I_D R_S \\Rightarrow V_{GS} = -I_D R_S \\Rightarrow R_S = \\frac{-V_{GS}}{I_D}$.',
          '<strong>Mạch phân áp (Voltage-divider)</strong>: $V_G = V_{DD}\\frac{R_2}{R_1+R_2}$, $V_S = I_D R_S$, $V_{GS} = V_G - V_S$, $V_{DS} = V_{DD} - I_D(R_D + R_S)$.'
        ]
      },
      {
        title: '4.3. Mô hình Tín hiệu nhỏ MOSFET & 3 Cấu hình CS / CG / CD',
        points: [
          '<strong>Độ hỗ dẫn $g_m$</strong>: $g_m = k_n\'\\frac{W}{L} V_{OV} = \\sqrt{2 k_n\'\\frac{W}{L} I_D} = \\frac{2 I_D}{V_{OV}}$.',
          '<strong>Điện trở ra do điều biến độ dài kênh</strong>: $r_o = \\frac{V_A}{I_D} = \\frac{1}{\\lambda I_D}$. (Bỏ qua điều biến độ dài kênh $\\Rightarrow \\lambda = 0 \\Rightarrow r_o = \\infty$, bỏ $r_o$ khỏi mô hình Hybrid-π / T!).',
          '<strong>CMOS Inverter</strong>: Gồm 1 PMOS (trên) + 1 NMOS (dưới). Khi $V_{in}$ thấp ($0\\text{ V}$) $\\to$ PMOS dẫn, NMOS tắt. Công suất tĩnh rất thấp, tiêu thụ chủ yếu khi chuyển mạch (switching).'
        ],
        table: {
          headers: ['Cấu hình MOSFET', 'Vào / Ra', 'Độ lợi áp $A_{vo}$', 'Trở kháng vào $R_{in}$', 'Trở kháng ra $R_o$'],
          rows: [
            ['<strong>CS</strong> (Common Source)', 'G $\\to$ D', '$-g_m R_D$ (đảo pha)', '$\\infty$ (hoặc $R_{G1}\\parallel R_{G2}$)', '$R_D$ (hoặc $R_D \\parallel r_o$)'],
            ['<strong>CS có $R_S$</strong>', 'G $\\to$ D', '$\\frac{-g_m R_D}{1 + g_m R_S}$', '$\\infty$ (hoặc $R_G$)', '$R_D$'],
            ['<strong>CG</strong> (Common Gate)', 'S $\\to$ D', '$+g_m R_D$ (cùng pha)', '$\\frac{1}{g_m}$ (nhỏ)', '$R_D$'],
            ['<strong>CD</strong> (Source Follower)', 'G $\\to$ S', '$\\frac{g_m R_L}{1 + g_m R_L} \\approx 1$ (cùng pha)', '$\\infty$ (rất lớn)', '$\\frac{1}{g_m}$ (nhỏ)']
          ]
        }
      }
    ],
    traps: [
      '<strong>Nhầm tên vùng khuếch đại giữa BJT và MOSFET</strong>: BJT khuếch đại ở vùng <em>Active</em> (Saturation là bão hòa/khóa đóng), còn MOSFET khuếch đại ở vùng <em>Saturation</em> (Triode là vùng tuyến tính/điện trở)!',
      '<strong>Mạch nối cực D vào cực G ($V_{DS} = V_{GS}$)</strong>: Vì $V_{DS} = V_{GS} > V_{GS} - V_{tn}$, transistor luôn nằm trong vùng <strong>Saturation</strong> khi đã dẫn!',
      '<strong>Dấu của PMOS</strong>: Luôn nhớ $V_{tp} < 0$, dẫn khi $V_G \\le V_S - |V_{tp}|$ (VD: $V_S = +5\\text{ V}, V_{tp} = -1\\text{ V} \\Rightarrow V_G \\le 4\\text{ V}$).'
    ]
  },

  5: {
    overview: 'Chương 5 là phần phân loại điểm cao (9–10) trong đề thi tự luận cuối kỳ: mạch khuếch đại vi sai (MOS/BJT), hệ số CMRR, và phân tích mạch liên tầng 2 transistor (Cascade, Cascode, Darlington, NMOS+BJT).',
    sections: [
      {
        title: '5.1. Cặp khuếch đại Vi sai (Differential Pair)',
        points: [
          '<strong>Ưu điểm</strong>: Kháng nhiễu đồng pha rất tốt (CMRR cao), không cần tụ nối tầng / tụ thoát lớn nên dễ tích hợp trong IC (tầng đầu của mọi Op-Amp).',
          '<strong>Phân tách tín hiệu vào</strong>: $v_{id} = v_1 - v_2$ (vi sai) và $v_{ic} = \\frac{v_1 + v_2}{2}$ (đồng pha). Suy ra $v_1 = v_{ic} + \\frac{v_{id}}{2}$ và $v_2 = v_{ic} - \\frac{v_{id}}{2}$.',
          '<strong>Phân cực DC đối xứng</strong>: Dòng đuôi $I$ chia đều cho 2 nhánh: $I_{D1} = I_{D2} = I/2$ (MOS) hoặc $I_{E1} = I_{E2} = I/2$, $I_C \\approx \\frac{V_{EE} - V_{BE}}{2 R_{EE}}$ (BJT với điện trở đuôi $R_{EE}$).',
          '<strong>Điện áp ra vi sai</strong>: $v_{OD} = v_{D2} - v_{D1} = (V_{DD} - I_{D2} R_D) - (V_{DD} - I_{D1} R_D) = (I_{D1} - I_{D2}) R_D$ (hoặc $v_{D1} - v_{D2} = (I_{D2} - I_{D1})R_D$ tùy quy ước cực tính +/− trên hình!).',
          '<strong>Độ lợi vi sai $A_d$ & Đồng pha $A_{cm}$</strong>: Dùng phương pháp <em>nửa mạch vi sai</em>: $A_d = \\frac{v_{od}}{v_{id}} = -g_m R_D$ (ngõ ra vi sai) hoặc $\\pm\\frac{1}{2} g_m R_D$ (ngõ ra đơn). Với nguồn dòng đuôi có trở kháng $R_{SS}$: $|A_{cm}| \\approx \\frac{R_D}{2 R_{SS}}$ (ra đơn), còn ra vi sai lý tưởng $A_{cm} = 0$.',
          '<strong>CMRR (Common-Mode Rejection Ratio)</strong>: $\\text{CMRR} = \\left|\\frac{A_d}{A_{cm}}\\right|$, $\\text{CMRR}_{\\text{dB}} = 20\\log_{10}\\left|\\frac{A_d}{A_{cm}}\\right|$. Lý tưởng $\\text{CMRR} = \\infty$, thực tế càng lớn càng tốt!'
        ]
      },
      {
        title: '5.2. Mạch Liên tầng (Multistage), Cascode & Darlington',
        points: [
          '<strong>Quy tắc vàng giải mạch liên tầng ghép tụ RC</strong>: <br>1) <em>Phân tích DC độc lập từng tầng</em> (vì tụ coupling hở mạch ở DC!).<br>2) <em>Phân tích AC nối tiếp</em>: Tải AC hiệu dụng của tầng 1 là $R_{L1,\\text{eff}} = R_{D1/C1} \\parallel Z_{in2}$ (hiệu ứng tải của tầng 2 lên tầng 1!).<br>3) Độ lợi tổng: $A_v = \\frac{v_{in1}}{v_s} \\cdot A_{v1} \\cdot A_{v2}$.',
          '<strong>Cặp Darlington</strong>: 2 BJT nối trực tiếp ($E_1 \\to B_2$, chung $C$). Độ lợi dòng cực lớn $\\beta_{eq} \\approx \\beta_1 \\cdot \\beta_2$, sụt áp $V_{BE,\\text{eq}} \\approx 1.4\\text{ V}$, trở kháng vào rất cao.',
          '<strong>Mạch Cascode</strong> (CS + CG hoặc CE + CB): Tầng dưới khuếch đại dòng, tầng trên cách ly ngõ ra với ngõ vào $\\Rightarrow$ <strong>giảm hiệu ứng Miller</strong> (mở rộng băng thông cao tần) và tăng trở kháng ra $R_o$.',
          '<strong>Nhận diện nhanh các cặp cấu hình</strong>: CD–CC (Emitter/Source Follower nối tiếp nhau làm bộ đệm áp), CS–CG (Cascode), CE–CE (đảo pha 2 lần $\\Rightarrow$ cùng pha, độ lợi rất lớn).'
        ]
      }
    ],
    traps: [
      '<strong>Quên hiệu ứng tải $Z_{in2}$ lên tầng 1</strong>: Khi tính $A_{v1}$ trong mạch liên tầng, ĐỪNG chỉ lấy $-g_{m1} R_{D1}$ mà phải lấy $-g_{m1}(R_{D1} \\parallel Z_{in2})$!',
      '<strong>Nhìn nhầm cực tính $v_{OD}$ trên mạch vi sai</strong>: Luôn kiểm tra dấu $+$ nằm ở $V_{D1}$ hay $V_{D2}$! Nếu $+$ ở $V_{D1}$, $-$ ở $V_{D2}$ thì $v_{OD} = V_{D1} - V_{D2} = (I_{D2} - I_{D1})R_D$.',
      '<strong>Phân biệt Cascade vs Cascode</strong>: <em>Cascade</em> là ghép nối tiếp nhiều tầng nói chung; <em>Cascode</em> là cấu trúc đặc biệt CS/CE xếp chồng với CG/CB để giảm hiệu ứng Miller!'
    ]
  },

  6: {
    overview: 'Chương 6 là chương "dễ ăn điểm tuyệt đối" nhất trong đề thi nếu nắm vững 2 quy tắc vàng của Op-Amp lý tưởng khi có hồi tiếp âm.',
    sections: [
      {
        title: '6.1. Đặc tính Op-Amp lý tưởng & 2 Quy tắc vàng',
        points: [
          '<strong>Đặc tính lý tưởng</strong>: Độ lợi vòng hở $A = \\infty$, Trở kháng vào $R_{in} = \\infty$, Trở kháng ra $R_o = 0$, $A_{cm} = 0$ ($\\text{CMRR} = \\infty$), băng thông $\\text{BW} = \\infty$.',
          '<strong>Sơ đồ chân IC 741 (DIP-8 chuẩn)</strong>: Pin 2 = Inverting input ($-$), Pin 3 = Non-inverting input ($+$), Pin 4 = $-V_{CC}$, <strong>Pin 6 = Output</strong>, Pin 7 = $+V_{CC}$.',
          '<strong>2 Quy tắc vàng (khi có hồi tiếp âm — Negative Feedback)</strong>:<br>① <em>Dòng vào hai chân bằng 0</em>: $i_+ = i_- = 0$.<br>② <em>Ngắn mạch ảo (Virtual Short)</em>: $v_+ = v_-$ (nếu chân $+$ nối đất thì chân $-$ là <strong>Đất ảo — Virtual Ground</strong> $v_- = 0$).',
          'Hồi tiếp âm làm <strong>giảm độ lợi</strong> (từ $\\infty$ xuống hữu hạn) nhưng giúp mạch <strong>cực kỳ ổn định</strong>, chỉ phụ thuộc vào tỷ số điện trở ngoài.'
        ]
      },
      {
        title: '6.2. Tổng hợp 7 Mạch Op-Amp Kinh điển',
        table: {
          headers: ['Tên mạch Op-Amp', 'Cấu trúc đặc trưng', 'Công thức ngõ ra $v_o$', 'Trở kháng vào $R_{in}$'],
          rows: [
            ['<strong>Inverting (Đảo)</strong>', 'Vào ở chân $(-)$ qua $R_1$, hồi tiếp $R_2$, chân $(+)$ nối đất', '$v_o = -\\frac{R_2}{R_1} v_i$', '$R_{in} = R_1$'],
            ['<strong>Non-Inverting (Không đảo)</strong>', 'Vào ở chân $(+)$, cầu phân áp $R_1, R_2$ ở chân $(-)$', '$v_o = \\left(1 + \\frac{R_2}{R_1}\\right) v_i$', '$R_{in} = \\infty$'],
            ['<strong>Voltage Follower (Đệm áp)</strong>', 'Vào chân $(+)$, nối tắt $v_o$ về chân $(-)$', '$v_o = v_i$ ($A_v = 1$)', '$R_{in} = \\infty,\\; R_o = 0$'],
            ['<strong>Weighted Summer (Cộng đảo)</strong>', 'Nhiều nhánh $v_1/R_1, v_2/R_2,\\dots$ vào chân $(-)$, hồi tiếp $R_f$', '$v_o = -R_f\\left(\\frac{v_1}{R_1} + \\frac{v_2}{R_2} + \\dots\\right)$', '$R_k$ ở mỗi nhánh'],
            ['<strong>Difference Amplifier (Hiệu)</strong>', 'Khi $\\frac{R_2}{R_1} = \\frac{R_4}{R_3}$ (hoặc $R_1=R_3, R_2=R_4$)', '$v_o = \\frac{R_2}{R_1}(v_2 - v_1)$', '$R_{id} = 2R_1$'],
            ['<strong>Inverting Integrator (Tích phân)</strong>', '<strong>$R$ ở ngõ vào</strong>, <strong>$C$ ở nhánh hồi tiếp</strong>', '$v_o(t) = -\\frac{1}{RC}\\int v_i(t)\\,dt$', 'Sóng vuông $\\to$ Tam giác'],
            ['<strong>Inverting Differentiator (Vi phân)</strong>', '<strong>$C$ ở ngõ vào</strong>, <strong>$R$ ở nhánh hồi tiếp</strong>', '$v_o(t) = -RC\\frac{dv_i(t)}{dt}$', 'Tam giác $\\to$ Sóng vuông']
          ]
        }
      },
      {
        title: '6.3. Điện áp lệch ngõ vào $V_{OS}$ & Instrumentation Amplifier',
        points: [
          '<strong>Ảnh hưởng của Input Offset Voltage $V_{OS}$</strong>: Khi nối tắt ngõ vào xuống đất, nguồn $V_{OS}$ nối tiếp chân $(+)$ được khuếch đại như mạch không đảo: $V_O = V_{OS}\\left(1 + \\frac{R_2}{R_1}\\right)$.',
          '<strong>Instrumentation Amplifier (3 Op-Amp)</strong>: Gồm 2 Op-Amp đệm không đảo ở đầu vào + 1 Op-Amp hiệu ở ngõ ra $\\Rightarrow$ trở kháng vào cực lớn, độ lợi cao chỉnh được bằng 1 điện trở $R_G$ và <strong>CMRR cực cao</strong>.'
        ]
      }
    ],
    traps: [
      '<strong>Nhầm Integrator vs Differentiator</strong>: Nhớ mẹo <strong>"C-vào là Vi phân (Differentiator), C-hồi-tiếp là Tích phân (Integrator)"</strong>!',
      '<strong>Bẫy điện trở nối từ chân $(-)$ xuống đất trong mạch đảo</strong>: Nếu chân $(+)$ nối đất thì chân $(-)$ là đất ảo ($v_- = 0$), nên mọi điện trở mắc từ chân $(-)$ xuống đất có dòng bằng 0 — KHÔNG ảnh hưởng đến $A_v = -R_f/R_{in}$! (CÂU 107 trong Đề 120 câu!).',
      '<strong>Mạch có cầu phân áp ở chân $(+)$</strong>: Luôn tính $v_+ = v_i \\frac{R_4}{R_2+R_4}$ trước, rồi nhân với $(1 + R_3/R_1)$! (CÂU 109 trong Đề 120 câu!).'
    ]
  }
};

// Sổ tay Công thức nhanh (Searchable Formula Cheat Sheet)
window.FORMULA_CHEATSHEET = [
  // Ch 1
  { ch: 1, name: 'Chuyển đổi Thevenin ↔ Norton', tex: 'v_{TH} = i_N R_s \\quad;\\quad R_s = \\frac{v_{oc}}{i_{sc}}', note: 'Thevenin dùng khi Rs nhỏ; Norton dùng khi Rs lớn.', tags: 'thevenin norton rs nguon' },
  { ch: 1, name: 'Giá trị hiệu dụng sóng Sin', tex: 'V_{\\text{rms}} = \\frac{V_p}{\\sqrt{2}} = \\frac{V_{pp}}{2\\sqrt{2}} \\quad;\\quad P = \\frac{V_{\\text{rms}}^2}{R}', note: 'f = 1/T, ω = 2πf.', tags: 'rms vp vpp cong suat sin' },
  { ch: 1, name: 'Độ lợi theo Decibel (dB)', tex: 'A_v(\\text{dB}) = 20\\log_{10}|A_v| \\;;\\; A_i(\\text{dB}) = 20\\log_{10}|A_i| \\;;\\; A_p(\\text{dB}) = 10\\log_{10}A_p', note: 'Ap = Av·Ai. Chú ý hệ số 20 cho áp/dòng và 10 cho công suất.', tags: 'db decibel av ai ap do loi' },
  { ch: 1, name: 'Độ lợi tổng bộ khuếch đại áp thực tế', tex: 'G_v = \\frac{v_o}{v_s} = \\frac{R_i}{R_i + R_s} \\cdot A_{vo} \\cdot \\frac{R_L}{R_L + R_o}', note: 'Lý tưởng: Ri = ∞, Ro = 0 ⇒ Gv = Avo.', tags: 'gv avo ri ro rl rs gain' },
  { ch: 1, name: 'Khai triển Fourier sóng vuông biên độ V', tex: 'v(t) = \\frac{4V}{\\pi}\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\dots\\right)', note: 'Chỉ gồm các sóng hài bậc lẻ 1, 3, 5...', tags: 'fourier song vuong hai' },

  // Ch 2
  { ch: 2, name: 'Phương trình Shockley của Diode', tex: 'i_D = I_S\\left(e^{\\frac{v_D}{n V_T}} - 1\\right) \\quad;\\quad V_T \\approx 25\\text{ mV}\\; (25^\\circ\\text{C})', note: 'n = 1..2. Dòng tăng 10× ⇒ ΔvD ≈ 60 mV (n=1).', tags: 'shockley diode vt is' },
  { ch: 2, name: 'Điện trở động (tín hiệu nhỏ) Diode', tex: 'r_d = \\frac{n V_T}{I_D} \\quad;\\quad g_d = \\frac{1}{r_d} = \\frac{I_D}{n V_T}', note: 'Với ID = 1 mA, n = 1, VT = 25 mV ⇒ rd = 25 Ω. Hợp lệ khi vd ≪ VT (≤ 5 mV).', tags: 'rd gd small signal diode' },
  { ch: 2, name: 'Quan hệ điện áp Diode theo log dòng', tex: 'V_2 - V_1 = 2.3\\,n V_T \\log_{10}\\left(\\frac{I_2}{I_1}\\right) \\approx 0.06\\log_{10}\\left(\\frac{I_2}{I_1}\\right)', note: 'Dùng trong phương pháp lặp tính điểm làm việc Diode.', tags: 'lap vd1 vd2 diode' },
  { ch: 2, name: 'Chỉnh lưu & Điện áp ngược cực đại (PIV)', tex: '\\text{Half-Wave: } \\text{PIV}=V_p \\;;\\; \\text{Center-Tap: } \\text{PIV}=2V_p-V_D \\;;\\; \\text{Bridge: } \\text{PIV}=V_p-V_D', note: 'Bridge có 2 diode dẫn nối tiếp ⇒ Vo(max) = Vp − 2VD.', tags: 'piv chinh luu rectifier bridge' },
  { ch: 2, name: 'Độ gợn sóng (Ripple) mạch chỉnh lưu có tụ lọc', tex: 'V_r \\approx \\frac{V_p}{f C R}\\;(\\text{Bán kỳ}) \\quad;\\quad V_r \\approx \\frac{V_p}{2 f C R}\\;(\\text{Toàn kỳ})', note: 'Toàn kỳ có tần số gợn gấp đôi ⇒ độ gợn nhỏ bằng 1/2 bán kỳ.', tags: 'ripple tu loc filter' },
  { ch: 2, name: 'Mô hình & Ổn áp Zener', tex: 'V_Z = V_{Z0} + r_z I_Z \\quad;\\quad \\text{Line Reg} = \\frac{\\Delta V_O}{\\Delta V_S} = \\frac{r_z}{r_z + R} \\quad;\\quad \\text{Load Reg} = \\frac{\\Delta V_O}{\\Delta I_L} = -(r_z \\parallel R)', note: 'Ổn áp tốt khi rz nhỏ và IZ,min ≤ IZ ≤ IZ,max.', tags: 'zener rz vz0 line load regulation' },

  // Ch 3
  { ch: 3, name: 'Quan hệ dòng DC của BJT (Active)', tex: 'I_C = \\beta I_B \\;;\\; I_E = (\\beta + 1)I_B \\;;\\; \\alpha = \\frac{I_C}{I_E} = \\frac{\\beta}{\\beta + 1}', note: 'Si NPN: VBE ≈ 0.7 V, VCE > 0.2 V.', tags: 'bjt alpha beta ic ib ie' },
  { ch: 3, name: 'Phân cực Cầu chia áp BJT', tex: 'V_{TH} = V_{CC}\\frac{R_2}{R_1+R_2} \\;;\\; R_{TH} = R_1\\parallel R_2 \\;;\\; I_B = \\frac{V_{TH}-V_{BE}}{R_{TH}+(\\beta+1)R_E}', note: 'VCE = VCC − IC·RC − IE·RE.', tags: 'bjt phan cuc thevenin vth rth' },
  { ch: 3, name: 'Đường tải DCLL & ACLL', tex: '\\text{DCLL: } V_{CE} = V_{CC} - I_C(R_C+R_E) \\;;\\; \\text{ACLL: } i_c - I_{CQ} = -\\frac{v_{ce}-V_{CEQ}}{r_{ac}}', note: 'rac = (RC || RL) + RE(không bypass). VCE_max(ACLL) = VCEQ + ICQ·rac.', tags: 'dcll acll load line bjt' },
  { ch: 3, name: 'Tham số tín hiệu nhỏ BJT (Hybrid-π & T)', tex: 'g_m = \\frac{I_C}{V_T} \\;;\\; r_\\pi = \\frac{\\beta}{g_m} \\;;\\; r_e = \\frac{V_T}{I_E} = \\frac{\\alpha}{g_m} \\;;\\; r_o = \\frac{V_A}{I_C}', note: 'VT = 25 mV ở nhiệt độ phòng. VA là điện áp Early.', tags: 'gm rpi re ro early hybrid pi t model bjt' },
  { ch: 3, name: 'Độ lợi & Trở kháng CE (có/không Re)', tex: 'A_v = \\frac{-\\alpha(R_C\\parallel R_L)}{r_e + R_e} \\;;\\; R_{in,b} = (\\beta+1)(r_e + R_e)', note: 'Khi CE có tụ bypass hoàn toàn thì Re = 0 ⇒ Av = −gm(RC || RL), Rin,b = rπ.', tags: 'ce common emitter av rin bjt' },
  { ch: 3, name: 'Cấu hình CB & CC (Emitter Follower)', tex: '\\text{CB: } A_v = +g_m(R_C\\parallel R_L),\\; R_{in}=r_e \\quad;\\quad \\text{CC: } A_v = \\frac{R_L}{R_L+r_e} \\approx 1,\\; R_{in}=(\\beta+1)(r_e+R_L)', note: 'Cả CB và CC đều cùng pha (0°).', tags: 'cb cc emitter follower bjt' },

  // Ch 4
  { ch: 4, name: 'Dòng NMOS vùng Bão hòa (Saturation)', tex: 'I_D = \\frac{1}{2}k_n\'\\frac{W}{L}(V_{GS}-V_{tn})^2(1+\\lambda V_{DS}) \\quad\\text{khi } V_{GS}>V_{tn},\\; V_{DS}\\ge V_{OV}', note: 'VOV = VGS − Vtn. Vùng khuếch đại của MOSFET là Saturation!', tags: 'nmos mosfet saturation id vov' },
  { ch: 4, name: 'Dòng NMOS vùng Triode (Ohmic)', tex: 'I_D = k_n\'\\frac{W}{L}\\left[(V_{GS}-V_{tn})V_{DS} - \\frac{1}{2}V_{DS}^2\\right] \\quad\\text{khi } V_{DS} < V_{OV}', note: 'Khi VDS ≪ VOV, kênh hoạt động như điện trở rDS = 1/[kn\'(W/L)VOV].', tags: 'nmos triode ohmic' },
  { ch: 4, name: 'Độ hỗ dẫn & Trở kháng ra MOSFET', tex: 'g_m = k_n\'\\frac{W}{L}V_{OV} = \\sqrt{2k_n\'\\frac{W}{L}I_D} = \\frac{2I_D}{V_{OV}} \\quad;\\quad r_o = \\frac{V_A}{I_D} = \\frac{1}{\\lambda I_D}', note: 'IG = 0 do lớp cách điện SiO2 ⇒ Rin(gate) = ∞.', tags: 'gm ro lambda mosfet' },
  { ch: 4, name: 'Phương trình Shockley của JFET', tex: 'I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2 \\quad\\Longleftrightarrow\\quad V_{GS} = V_P\\left(1 - \\sqrt{\\frac{I_D}{I_{DSS}}}\\right)', note: 'Kênh N: VP < 0, VGS ∈ [VP, 0]. Tự phân cực: VGS = −ID·RS.', tags: 'jfet shockley idss vp vgs' },
  { ch: 4, name: 'Độ lợi 3 cấu hình CS / CG / CD', tex: '\\text{CS: } A_v = \\frac{-g_m R_D\'}{1+g_m R_S} \\;;\\; \\text{CG: } A_v = +g_m R_D\',\\; R_{in}=\\frac{1}{g_m} \\;;\\; \\text{CD: } A_v = \\frac{g_m R_L}{1+g_m R_L},\\; R_o=\\frac{1}{g_m}', note: 'RD\' = RD || RL. CS đảo pha; CG và CD cùng pha.', tags: 'cs cg cd source follower mosfet' },

  // Ch 5
  { ch: 5, name: 'Tín hiệu Vi sai & Đồng pha', tex: 'v_{id} = v_1 - v_2 \\quad;\\quad v_{ic} = \\frac{v_1 + v_2}{2}', note: 'v1 = vic + vid/2 ; v2 = vic − vid/2.', tags: 'vi sai vid vic differential' },
  { ch: 5, name: 'Độ lợi Vi sai, Đồng pha & CMRR', tex: 'A_d = -g_m R_D \\;;\\; |A_{cm}| \\approx \\frac{R_D}{2R_{SS}}\\;(\\text{ra đơn}) \\;;\\; \\text{CMRR} = 20\\log_{10}\\left|\\frac{A_d}{A_{cm}}\\right|', note: 'Lý tưởng CMRR = ∞; nguồn dòng đuôi RSS càng lớn thì CMRR càng cao.', tags: 'ad acm cmrr differential pair' },
  { ch: 5, name: 'Phân cực Cặp vi sai BJT có đuôi REE', tex: 'I_C \\approx I_E = \\frac{V_{EE} - V_{BE}}{2 R_{EE}}', note: 'Dòng tổng qua REE là 2IE = (VEE − VBE)/REE (khi B1, B2 nối đất).', tags: 'bjt vi sai ree ic' },
  { ch: 5, name: 'Cặp Darlington & Mạch liên tầng', tex: '\\beta_{\\text{Darlington}} \\approx \\beta_1 \\cdot \\beta_2 \\quad;\\quad A_{v,\\text{total}} = \\frac{Z_{in1}}{Z_{in1}+R_s} \\cdot A_{v1} \\cdot A_{v2}', note: 'Nhớ tải tầng 1 gồm song song với Zin2: RL1 = RC1/RD1 || Zin2.', tags: 'darlington lien tang multistage cascade' },

  // Ch 6
  { ch: 6, name: 'Op-Amp Đảo & Không đảo', tex: '\\text{Đảo: } A_v = -\\frac{R_2}{R_1} \\quad;\\quad \\text{Không đảo: } A_v = 1 + \\frac{R_2}{R_1} \\quad;\\quad \\text{Follower: } A_v = 1', note: 'Op-Amp lý tưởng: i+ = i− = 0 và v+ = v− (Virtual Short).', tags: 'opamp dao khong dao follower' },
  { ch: 6, name: 'Op-Amp Cộng (Weighted Summer) & Hiệu (Difference)', tex: 'v_o = -R_f\\left(\\frac{v_1}{R_1}+\\frac{v_2}{R_2}+\\dots\\right) \\quad;\\quad v_o = \\frac{R_2}{R_1}(v_2 - v_1)', note: 'Mạch hiệu chuẩn khi R2/R1 = R4/R3.', tags: 'opamp summer difference cong hieu' },
  { ch: 6, name: 'Op-Amp Tích phân & Vi phân', tex: '\\text{Integrator: } v_o = -\\frac{1}{RC}\\int v_i\\,dt \\quad;\\quad \\text{Differentiator: } v_o = -RC\\frac{dv_i}{dt}', note: 'C hồi tiếp = Tích phân; C ngõ vào = Vi phân.', tags: 'opamp integrator differentiator tich phan vi phan' },
  { ch: 6, name: 'Ảnh hưởng Điện áp lệch Offset VOS', tex: 'V_O = V_{OS}\\left(1 + \\frac{R_2}{R_1}\\right)', note: 'Giống hệ số khuếch đại mạch không đảo (noise gain).', tags: 'opamp vos offset' }
];
