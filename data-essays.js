// Ngân hàng 28 Bài tập Tự luận Trọng tâm Cuối kỳ — Thiết Kế Mạch Điện Tử 1 (402058 - TDTU)
// Tổng hợp từ toàn bộ tài liệu bài tập trên lớp (Ch.1 → Ch.6), kèm hình mạch gốc & lời giải chi tiết từng bước.

window.ESSAY_PROBLEMS = [
  // ==================== CHƯƠNG 1: TÍN HIỆU & BỘ KHUẾCH ĐẠI ====================
  {
    id: 'E1_01', ch: 1, level: 'Cơ bản', source: 'Tự luận Chương 1 — Bài 1',
    title: 'Biểu diễn nguồn tín hiệu Thevenin & Norton',
    prompt: 'Một nguồn tín hiệu có điện áp hở mạch $v_s = 10\\text{ mV}$ và dòng ngắn mạch $i_{sc} = 10\\,\\mu\\text{A}$.<br>1. Tính điện trở trong $R_s$ của nguồn.<br>2. Viết biểu diễn tương đương Thevenin và Norton. Khi nào nên ưu tiên mỗi dạng?',
    hints: [
      'Áp dụng công thức $R_s = v_{oc} / i_{sc}$ (đổi cùng đơn vị V và A).',
      'Dạng Thevenin: nguồn áp $v_s$ nối tiếp $R_s$; Dạng Norton: nguồn dòng $i_s = i_{sc}$ song song $R_s$.'
    ],
    solution: `
      <p><strong>1. Tính điện trở trong $R_s$:</strong></p>
      <p>$$R_s = \\frac{v_{oc}}{i_{sc}} = \\frac{10 \\times 10^{-3}\\text{ V}}{10 \\times 10^{-6}\\text{ A}} = 1000\\,\\Omega = 1\\text{ k}\\Omega$$</p>
      <p><strong>2. Biểu diễn tương đương:</strong></p>
      <ul>
        <li><strong>Dạng Thevenin:</strong> Nguồn áp $v_{TH} = 10\\text{ mV}$ mắc <em>nối tiếp</em> với điện trở $R_{TH} = 1\\text{ k}\\Omega$ (ưu tiên dùng khi $R_s$ nhỏ).</li>
        <li><strong>Dạng Norton:</strong> Nguồn dòng $i_N = 10\\,\\mu\\text{A}$ mắc <em>song song</em> với điện trở $R_N = 1\\text{ k}\\Omega$ (ưu tiên dùng khi $R_s$ lớn).</li>
      </ul>
    `
  },
  {
    id: 'E1_02', ch: 1, level: 'Cơ bản', source: 'Tự luận Chương 1 — Bài 3 & 4',
    title: 'Giá trị hiệu dụng $V_{\\text{rms}}$, Công suất tải & Độ lợi dB',
    prompt: '<strong>Phần A:</strong> Cho sóng sin có biên độ đỉnh $V_p = 10\\text{ V}$ đặt lên tải $R = 100\\,\\Omega$. Tính $V_{\\text{rms}}$ và công suất tiêu thụ trên tải.<br><strong>Phần B:</strong> Một bộ khuếch đại có $V_i = 50\\text{ mV}, V_o = 2\\text{ V}$, hệ số khuếch đại dòng $A_i = 50$. Tính $A_v$, $A_v(\\text{dB})$, $A_p$ và $A_p(\\text{dB})$.',
    hints: [
      'Với sóng sin: $V_{\\text{rms}} = V_p/\\sqrt{2}$ và $P = V_{\\text{rms}}^2 / R$.',
      'Nhớ: $A_v(\\text{dB}) = 20\\log_{10}|A_v|$ nhưng $A_p(\\text{dB}) = 10\\log_{10}(A_p)$!'
    ],
    solution: `
      <p><strong>Phần A:</strong></p>
      <p>$$V_{\\text{rms}} = \\frac{V_p}{\\sqrt{2}} = \\frac{10}{\\sqrt{2}} \\approx 7.071\\text{ V}$$</p>
      <p>$$P = \\frac{V_{\\text{rms}}^2}{R} = \\frac{50}{100} = 0.5\\text{ W}$$</p>
      <p><strong>Phần B:</strong></p>
      <p>$$A_v = \\frac{V_o}{V_i} = \\frac{2}{0.05} = 40\\text{ (V/V)} \\implies A_v(\\text{dB}) = 20\\log_{10}(40) \\approx 32.04\\text{ dB}$$</p>
      <p>$$A_p = A_v \\cdot A_i = 40 \\times 50 = 2000 \\implies A_p(\\text{dB}) = 10\\log_{10}(2000) \\approx 33.01\\text{ dB}$$</p>
    `
  },
  {
    id: 'E1_03', ch: 1, level: 'Trung bình', source: 'Tự luận Chương 1 — Bài 7, 8 & 9',
    title: 'Độ lợi thực tế có $R_i, R_o, R_L$ & Kiểm tra méo bão hòa',
    prompt: '1. Một mạch khuếch đại có $R_i = 100\\text{ k}\\Omega$, $R_o = 200\\,\\Omega$, độ lợi hở mạch $A_{vo} = 50$, kéo tải $R_L = 1\\text{ k}\\Omega$. Tính độ lợi điện áp thực tế $A_v = v_o / v_i$ (và xét thêm trường hợp nguồn có nội trở $R_s = 10\\text{ k}\\Omega$ để tính $G_v = v_o/v_s$).<br>2. Nếu bộ khuếch đại trên dùng nguồn nuôi $\\pm 10\\text{ V}$ (ngõ ra cực đại $\\pm 9\\text{ V}$) và tín hiệu vào $V_i = 0.1\\text{ V}$ ($A_v = 50$), hỏi có bị méo bão hòa (saturation) không? Tăng $V_i$ tới bao nhiêu thì bắt đầu cắt đỉnh?',
    hints: [
      'Cầu phân áp ngõ ra: $A_v = A_{vo} \\cdot \\frac{R_L}{R_L + R_o}$.',
      'So sánh biên độ đỉnh ngõ ra $V_{o,p} = A_v \\cdot V_{i,p}$ với giới hạn $\\pm 9\\text{ V}$.'
    ],
    solution: `
      <p><strong>1. Độ lợi thực tế:</strong></p>
      <p>$$A_v = \\frac{v_o}{v_i} = A_{vo} \\cdot \\frac{R_L}{R_L + R_o} = 50 \\cdot \\frac{1000}{1000 + 200} = 41.67\\text{ (V/V)}$$</p>
      <p>Nếu xét thêm nội trở nguồn $R_s = 10\\text{ k}\\Omega$:</p>
      <p>$$G_v = \\frac{v_o}{v_s} = \\frac{R_i}{R_i + R_s} \\cdot A_v = \\frac{100}{100 + 10} \\times 41.67 \\approx 37.88\\text{ (V/V)}$$</p>
      <p><strong>2. Kiểm tra méo bão hòa:</strong></p>
      <ul>
        <li>Với $V_i = 0.1\\text{ V}$ và $A_v = 50 \\implies V_o = 50 \\times 0.1 = 5\\text{ V} < 9\\text{ V}$ $\\Rightarrow$ <strong>KHÔNG bị méo bão hòa</strong> (mạch làm việc tuyến tính).</li>
        <li>Ngưỡng bắt đầu cắt đỉnh (clipping): $V_{i,\\max} = \\frac{V_{o,\\max}}{A_v} = \\frac{9}{50} = 0.18\\text{ V} = 180\\text{ mV}$.</li>
      </ul>
    `
  },
  {
    id: 'E1_04', ch: 1, level: 'Trung bình', source: 'Tự luận Chương 1 — Bài 10',
    title: 'Khai triển chuỗi Fourier của sóng vuông',
    prompt: 'Một sóng vuông đối xứng có biên độ đỉnh $V = 5\\text{ V}$ (dao động giữa $+5\\text{ V}$ và $-5\\text{ V}$), tần số cơ bản $f_0$. Hãy viết khai triển chuỗi Fourier và tính biên độ của 3 thành phần sóng hài đầu tiên.',
    hints: [
      'Sóng vuông lẻ đối xứng chỉ chứa các thành phần sóng hài bậc lẻ ($n = 1, 3, 5, \\dots$).',
      'Biên độ sóng hài bậc $n$ (lẻ) là $A_n = \\frac{4V}{n\\pi}$.'
    ],
    solution: `
      <p><strong>Khai triển chuỗi Fourier của sóng vuông biên độ $V$:</strong></p>
      <p>$$v(t) = \\frac{4V}{\\pi}\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\dots\\right)$$</p>
      <p>Thay $V = 5\\text{ V}$, biên độ 3 thành phần sóng hài đầu tiên (bậc 1, 3, 5) là:</p>
      <ul>
        <li><strong>Hài bậc 1 (cơ bản, $f_0$):</strong> $A_1 = \\frac{4 \\times 5}{\\pi} = \\frac{20}{\\pi} \\approx 6.366\\text{ V}$</li>
        <li><strong>Hài bậc 3 ($3f_0$):</strong> $A_3 = \\frac{4 \\times 5}{3\\pi} = \\frac{20}{3\\pi} \\approx 2.122\\text{ V}$</li>
        <li><strong>Hài bậc 5 ($5f_0$):</strong> $A_5 = \\frac{4 \\times 5}{5\\pi} = \\frac{4}{\\pi} \\approx 1.273\\text{ V}$</li>
      </ul>
    `
  },

  // ==================== CHƯƠNG 2: DIODE, CHỈNH LƯU & ỔN ÁP ZENER ====================
  {
    id: 'E2_01', ch: 2, level: 'Cơ bản', source: 'Bài tập Diode Chỉnh lưu (Phần 1) — Bài 1',
    img: 'assets/essays/diode_b1.png',
    title: 'Mạch Diode song song điện trở $R_b$ — Xác định & vẽ $v_L(t)$',
    prompt: 'Cho mạch điện như hình vẽ với $R_i = 10\\,\\Omega$, $R_b = 1\\text{ k}\\Omega$, $R_L = 100\\,\\Omega$, diode lý tưởng có $V_\\gamma = 0$. Hãy xác định biểu thức $v_L(t)$ và mô tả dạng sóng ngõ ra trong 2 trường hợp:<br>a. $v_i(t) = 10\\sin\\omega_0 t\\text{ (V)}$<br>b. $v_i(t)$ có dạng xung tam giác đối xứng đỉnh $\\pm 10\\text{ V}$.',
    hints: [
      'Xét 2 bán kỳ: Bán kỳ dương ($v_i > 0$) diode D dẫn ngắn mạch qua $R_b$; Bán kỳ âm ($v_i < 0$) diode D hở mạch nên dòng qua $R_b = 1\\text{ k}\\Omega$.',
      'Tính hệ số chia áp lên tải $R_L$ ở từng bán kỳ!'
    ],
    solution: `
      <p><strong>Phân tích hai trạng thái của Diode lý tưởng ($V_\\gamma = 0$):</strong></p>
      <ul>
        <li><strong>Khi $v_i(t) \\ge 0$ (Bán kỳ dương):</strong> Diode $D$ phân cực thuận (ngắn mạch), nối tắt điện trở $R_b = 1\\text{ k}\\Omega$. Mạch chỉ còn $R_i$ nối tiếp $R_L$:
        $$v_L(t) = v_i(t) \\cdot \\frac{R_L}{R_i + R_L} = v_i(t) \\cdot \\frac{100}{10 + 100} = \\frac{10}{11}v_i(t) \\approx 0.909\\,v_i(t)$$</li>
        <li><strong>Khi $v_i(t) < 0$ (Bán kỳ âm):</strong> Diode $D$ phân cực ngược (hở mạch). Dòng đi qua cả 3 điện trở nối tiếp $R_i + R_b + R_L$:
        $$v_L(t) = v_i(t) \\cdot \\frac{R_L}{R_i + R_b + R_L} = v_i(t) \\cdot \\frac{100}{10 + 1000 + 100} = \\frac{10}{111}v_i(t) \\approx 0.090\\,v_i(t)$$</li>
      </ul>
      <p><strong>Kết quả cho 2 dạng sóng:</strong></p>
      <ul>
        <li><strong>a. Sóng sin $10\\sin\\omega_0 t$:</strong> Đỉnh dương đạt $+9.09\\text{ V}$, đỉnh âm bị suy giảm mạnh chỉ còn $-0.90\\text{ V}$.</li>
        <li><strong>b. Xung tam giác $\\pm 10\\text{ V}$:</strong> Sóng ra vẫn là tam giác cùng pha, đỉnh dương $+9.09\\text{ V}$ và đỉnh âm $-0.90\\text{ V}$.</li>
      </ul>
    `
  },
  {
    id: 'E2_02', ch: 2, level: 'Cơ bản', source: 'Bài tập Diode Chỉnh lưu (Phần 1) — Bài 2',
    img: 'assets/essays/diode_b2.png',
    title: 'Chỉnh lưu bán kỳ có sụt áp ngưỡng $V_\\gamma = 0.5\\text{ V}$',
    prompt: 'Cho mạch điện như hình vẽ với $R_i = 10\\,\\Omega$, $R_L = 100\\,\\Omega$, nguồn $v_i(t) = 5\\sin\\omega t\\text{ (V)}$, diode có điện áp ngưỡng $V_\\gamma = 0.5\\text{ V}$. Tìm biểu thức $v_L(t)$ theo thời gian và biên độ đỉnh ngõ ra.',
    hints: [
      'Diode chỉ dẫn khi $v_i(t) \\ge V_\\gamma = 0.5\\text{ V}$.',
      'Khi dẫn, thay diode bằng nguồn áp hằng $0.5\\text{ V}$ rồi áp dụng chia áp cho phần điện áp dư $(v_i - 0.5)$.'
    ],
    solution: `
      <p><strong>Điều kiện dẫn của diode:</strong> $v_i(t) \\ge 0.5\\text{ V} \\iff 5\\sin\\omega t \\ge 0.5 \\iff \\sin\\omega t \\ge 0.1$.</p>
      <ul>
        <li><strong>Khi $v_i(t) < 0.5\\text{ V}$:</strong> Diode tắt (hở mạch) $\\Rightarrow v_L(t) = 0\\text{ V}$.</li>
        <li><strong>Khi $v_i(t) \\ge 0.5\\text{ V}$:</strong> Diode dẫn (thay bằng nguồn $0.5\\text{ V}$):
        $$v_L(t) = (v_i(t) - 0.5) \\cdot \\frac{R_L}{R_i + R_L} = (5\\sin\\omega t - 0.5) \\cdot \\frac{100}{110} \\approx 0.909(5\\sin\\omega t - 0.5)\\text{ (V)}$$</li>
      </ul>
      <p><strong>Biên độ đỉnh ngõ ra:</strong> Tại $\\sin\\omega t = 1 \\implies V_{L,\\max} = (5 - 0.5) \\times \\frac{100}{110} \\approx 4.09\\text{ V}$. Ngõ ra bị cắt phẳng về $0\\text{ V}$ trong toàn bộ bán kỳ âm và vùng $0 \\le v_i < 0.5\\text{ V}$.</p>
    `
  },
  {
    id: 'E2_03', ch: 2, level: 'Trung bình', source: 'Bài tập Diode Chỉnh lưu (Phần 1) — Bài 3',
    img: 'assets/essays/diode_b3.png',
    title: 'Mạch Diode kết hợp nguồn $V_{DC}$ (Biến đổi Thevenin)',
    prompt: 'Cho mạch điện như hình vẽ với $R_1 = 150\\,\\Omega$, $R_2 = 100\\,\\Omega$, $R_L = 140\\,\\Omega$, $V_{DC} = 2\\text{ V}$, $v_i(t) = 5\\sin\\omega t\\text{ (V)}$, diode có $V_\\gamma = 0.2\\text{ V}$. Tìm điều kiện dẫn và biểu thức $v_L(t)$.',
    hints: [
      'Cách nhanh nhất & ít sai nhất: Biến đổi nhánh bên trái Diode ($v_i, R_1, R_2, V_{DC}$) thành nguồn tương đương Thevenin $(V_{TH}, R_{TH})$!',
      'Sau khi có $V_{TH}(t)$ và $R_{TH}$, bài toán quay về Bài 2 siêu đơn giản!'
    ],
    solution: `
      <p><strong>Bước 1: Biến đổi Thevenin phần mạch bên trái diode D:</strong></p>
      <p>Điện trở tương đương: $$R_{TH} = R_1 \\parallel R_2 = \\frac{150 \\times 100}{150 + 100} = 60\\,\\Omega$$</p>
      <p>Điện áp hở mạch tại nút Anode (áp dụng chồng chất hoặc nút):
      $$V_{TH}(t) = v_i(t)\\frac{R_2}{R_1+R_2} + V_{DC}\\frac{R_1}{R_1+R_2} = 0.4\\,v_i(t) + 0.6 \\times 2 = 0.4(5\\sin\\omega t) + 1.2 = 2\\sin\\omega t + 1.2\\text{ (V)}$$</p>
      <p><strong>Bước 2: Điều kiện để Diode D dẫn ($V_{TH}(t) \\ge V_\\gamma = 0.2\\text{ V}$):</strong></p>
      <p>$$2\\sin\\omega t + 1.2 \\ge 0.2 \\iff \\sin\\omega t \\ge -0.5 \\iff v_i(t) \\ge -2.5\\text{ V}$$</p>
      <p><strong>Bước 3: Biểu thức điện áp ngõ ra $v_L(t)$:</strong></p>
      <ul>
        <li>Khi $\\sin\\omega t < -0.5$: Diode tắt $\\Rightarrow v_L(t) = 0\\text{ V}$.</li>
        <li>Khi $\\sin\\omega t \\ge -0.5$: Diode dẫn, chia áp qua $R_{TH} = 60\\,\\Omega$ và $R_L = 140\\,\\Omega$ (tổng $200\\,\\Omega$):
        $$v_L(t) = (V_{TH}(t) - 0.2)\\frac{R_L}{R_{TH}+R_L} = (2\\sin\\omega t + 1.0)\\frac{140}{200} = 1.4\\sin\\omega t + 0.7\\text{ (V)}$$</li>
      </ul>
      <p>Đỉnh dương $V_{L,\\max} = 1.4 + 0.7 = 2.1\\text{ V}$; ngõ ra bằng $0\\text{ V}$ khi $\\sin\\omega t < -0.5$.</p>
    `
  },
  {
    id: 'E2_04', ch: 2, level: 'Nâng cao', source: 'Bài tập Diode Chỉnh lưu (Phần 1) — Bài 4',
    img: 'assets/essays/diode_b4.png',
    title: 'Mạch 2 Diode $D_1, D_2$ với nguồn thiên áp $V_1 = 2\\text{ V}$',
    prompt: 'Cho mạch điện như hình vẽ với $R_i = R_b = R_L = 100\\,\\Omega$, $V_1 = 2\\text{ V}$ (cực $+$ ở trên), $v_i(t) = 4\\sin\\omega t\\text{ (V)}$. Hai diode $D_1, D_2$ lý tưởng ($V_\\gamma = 0$). Xác định các trạng thái dẫn của $D_1, D_2$ và biểu thức $v_L(t)$.',
    hints: [
      'Xét nút giữa $V_A$ (giữa $D_1, R_b, D_2$). Vì có $V_1 = +2\\text{ V}$ qua $R_b$, ngay cả khi $D_1$ tắt thì $V_A$ vẫn có xu hướng dương $\\Rightarrow D_2$ LUÔN dẫn!',
      'Kiểm tra ngưỡng $v_i$ để $D_1$ bắt đầu dẫn bằng cách tính $V_A$ khi $D_1$ tắt!'
    ],
    solution: `
      <p><strong>Bước 1: Xét khi $D_1$ tắt (hở mạch):</strong></p>
      <p>Nguồn $V_1 = +2\\text{ V}$ đẩy dòng qua $R_b$ và $D_2$ xuống tải $R_L \\implies D_2$ luôn phân cực thuận (ON). Khi $D_1$ tắt, cầu chia áp $R_b = R_L = 100\\,\\Omega$ cho điện áp nút giữa $V_A$:</p>
      <p>$$V_A = V_L = V_1 \\cdot \\frac{R_L}{R_b + R_L} = 2 \\times \\frac{100}{200} = 1\\text{ V}$$</p>
      <p><strong>Bước 2: Điều kiện để $D_1$ dẫn:</strong></p>
      <p>Để $D_1$ dẫn thuận cần $v_i(t) > V_A = 1\\text{ V}$ (tức $4\\sin\\omega t > 1 \\iff \\sin\\omega t > 0.25$).</p>
      <p><strong>Bước 3: Xác định $v_L(t)$ trong 2 miền:</strong></p>
      <ul>
        <li><strong>Khi $v_i(t) \\le 1\\text{ V}$ ($D_1$ OFF, $D_2$ ON):</strong> $v_L(t) = 1\\text{ V}$ (không đổi!).</li>
        <li><strong>Khi $v_i(t) > 1\\text{ V}$ ($D_1$ ON, $D_2$ ON):</strong> Viết phương trình nút tại $V_L = V_A$:
        $$\\frac{v_i - v_L}{100} + \\frac{2 - v_L}{100} = \\frac{v_L}{100} \\implies 3v_L = v_i + 2 \\implies v_L(t) = \\frac{v_i(t) + 2}{3} = \\frac{4}{3}\\sin\\omega t + \\frac{2}{3}\\text{ (V)}$$</li>
      </ul>
      <p><strong>Kiểm tra biên:</strong> Tại $v_i = 4\\text{ V}$, $V_{L,\\max} = (4+2)/3 = 2\\text{ V}$ (sóng ra bị xén phẳng dưới tại mức $+1\\text{ V}$ và vọt lên tối đa $+2\\text{ V}$).</p>
    `
  },
  {
    id: 'E2_05', ch: 2, level: 'Cơ bản', source: 'Bài tập Diode Chỉnh lưu (Phần 1) — Bài 5 & 6',
    img: 'assets/essays/diode_b5.png',
    title: 'Mạch Xén đỉnh trên (Clipper) & Chia áp Diode',
    prompt: 'Cho mạch xén đỉnh như hình (Bài 5) với $R_i = 50\\,\\Omega$, $V_{cc} = 5\\text{ V}$, $v_i(t) = 10\\sin\\omega_0 t\\text{ (V)}$, diode Si có $V_\\gamma = 0.7\\text{ V}$.<br>1. Xác định điều kiện để diode D dẫn và tìm biểu thức $v_L(t)$.<br>2. Tính dòng cực đại qua diode khi $v_i$ đạt đỉnh $+10\\text{ V}$.',
    hints: [
      'Cực Anode của D nối vào ngõ ra $v_L$, cực Cathode nối vào $+5\\text{ V}$ (mũi tên hướng lên $V_{cc}$).',
      'Khi D tắt (hở mạch), $v_L = v_i$. Để D dẫn cần $v_L - 5 \\ge 0.7\\text{ V}$.'
    ],
    solution: `
      <p><strong>1. Phân tích trạng thái Diode:</strong></p>
      <ul>
        <li>Cực Cathode của D gắn cố định ở $+5\\text{ V}$, nên Diode dẫn khi $v_i(t) \\ge V_{cc} + V_\\gamma = 5 + 0.7 = 5.7\\text{ V}$.</li>
        <li><strong>Khi $v_i(t) < 5.7\\text{ V}$:</strong> Diode tắt (hở mạch), không có dòng qua $R_i$ nên $v_L(t) = v_i(t) = 10\\sin\\omega_0 t\\text{ (V)}$.</li>
        <li><strong>Khi $v_i(t) \\ge 5.7\\text{ V}$:</strong> Diode dẫn và ghim cứng ngõ ra ở mức xén trên $v_L(t) = 5.7\\text{ V}$.</li>
      </ul>
      <p><strong>2. Dòng cực đại qua Diode tại đỉnh $v_i = +10\\text{ V}$:</strong></p>
      <p>$$I_{D,\\max} = \\frac{V_{i,\\max} - V_L}{R_i} = \\frac{10 - 5.7}{50} = 0.086\\text{ A} = 86\\text{ mA}$$</p>
    `
  },
  {
    id: 'E2_06', ch: 2, level: 'Trung bình', source: 'Bài tập Diode (.docx) & Slide Chương 2',
    title: 'Thiết kế mạch nguồn Chỉnh lưu cầu & Tính PIV, góc dẫn',
    prompt: 'Thực hiện mạch tạo nguồn DC dùng khối chỉnh lưu cầu diode (không tụ lọc) với các thông số:<br>• Nguồn điện dân dụng: $120\\text{ V}_{\\text{rms}}, 60\\text{ Hz}$.<br>• Biến áp hạ áp tỷ số sơ cấp/thứ cấp $n_1 : n_2 = 10 : 1$.<br>• Mỗi diode có điện áp ngưỡng $V_D = 0.5\\text{ V}$, tải $R = 240\\,\\Omega$.<br>a. Tính điện áp đỉnh thứ cấp $V_s$ và điện áp đỉnh trên tải $V_{o,\\max}$.<br>b. Tính phần trăm thời gian tồn tại điện áp ngõ ra trong 1 chu kỳ.<br>c. Tìm giá trị điện áp ngược cực đại (PIV) trên mỗi diode.',
    hints: [
      'Đổi $V_{\\text{rms}}$ sang giá trị đỉnh: $V_{p,\\text{pri}} = 120\\sqrt{2}$, rồi chia tỷ số biến áp 10:1.',
      'Chỉnh lưu cầu có 2 diode dẫn nối tiếp $\\Rightarrow V_{o,\\max} = V_s - 2V_D$, còn $\\text{PIV} = V_s - V_D$.'
    ],
    solution: `
      <p><strong>a. Điện áp đỉnh thứ cấp & điện áp đỉnh trên tải:</strong></p>
      <p>$$V_{s,\\text{rms}} = \\frac{120}{10} = 12\\text{ V}_{\\text{rms}} \\implies V_s = 12\\sqrt{2} \\approx 16.97\\text{ V}$$</p>
      <p>Mỗi bán kỳ có 2 diode dẫn nối tiếp nhau nên sụt áp là $2V_D = 1.0\\text{ V}$:</p>
      <p>$$V_{o,\\max} = V_s - 2V_D = 16.97 - 1.0 = 15.97\\text{ V}$$</p>
      <p><strong>b. Phần trăm thời gian dẫn trong 1 chu kỳ:</strong></p>
      <p>Cầu diode dẫn khi $|v_s(t)| \\ge 2V_D = 1.0\\text{ V} \\iff |\\sin\\theta| \\ge \\frac{1.0}{16.97} \\approx 0.0589 \\implies \\theta_0 = \\arcsin(0.0589) \\approx 3.38^\\circ$.</p>
      <p>Trong mỗi nửa chu kỳ $180^\\circ$, thời gian dẫn là $180^\\circ - 2\\theta_0 = 173.24^\\circ \\implies \\%\\text{ dẫn} = \\frac{173.24^\\circ}{180^\\circ} \\times 100\\% \\approx 96.2\\%$.</p>
      <p><strong>c. Điện áp phân cực ngược cực đại (PIV) của mỗi diode:</strong></p>
      <p>$$\\text{PIV} = V_s - V_D = 16.97 - 0.5 = 16.47\\text{ V}$$</p>
    `
  },
  {
    id: 'E2_07', ch: 2, level: 'Trung bình', source: 'Slide Chương 2 — Example 4.7 (Sedra/Smith)',
    title: 'Phân tích mạch Ổn áp Zener (Line & Load Regulation)',
    prompt: 'Cho mạch ổn áp Shunt Zener với nguồn đầu vào $V^+ = 10\\text{ V} \\pm 1\\text{ V}$ (gợn đỉnh $\\pm 1\\text{ V}$), điện trở hạn dòng $R = 500\\,\\Omega$. Diode Zener có $V_Z = 6.8\\text{ V}$ tại $I_Z = 5\\text{ mA}$ và điện trở động $r_z = 20\\,\\Omega$.<br>a. Tính $V_{Z0}$ trong mô hình tuyến tính của Zener.<br>b. Tính $V_O$ không tải và độ ổn áp nguồn (Line Regulation).<br>c. Khi mắc thêm tải $R_L = 2\\text{ k}\\Omega$, tính độ sụt áp ngõ ra $\\Delta V_O$ và dòng $I_Z$ còn lại.',
    hints: [
      '$V_{Z0} = V_Z - r_z I_Z$.',
      'Line Regulation $= \\frac{r_z}{r_z + R}$; Load Regulation $= -(r_z \\parallel R)$.'
    ],
    solution: `
      <p><strong>a. Tham số mô hình Zener:</strong></p>
      <p>$$V_{Z0} = V_Z - r_z I_Z = 6.8 - 20 \\times 0.005 = 6.7\\text{ V}$$</p>
      <p><strong>b. Không tải & Line Regulation:</strong></p>
      <p>Dòng qua Zener khi không tải ($V^+ = 10\\text{ V}$): $I_Z = \\frac{10 - 6.7}{500 + 20} = \\frac{3.3}{520} \\approx 6.35\\text{ mA}$.</p>
      <p>Điện áp ra không tải: $V_O = 6.7 + 20 \\times 6.35\\text{ mA} \\approx 6.83\\text{ V}$.</p>
      <p>$$\\text{Line Regulation} = \\frac{\\Delta V_O}{\\Delta V^+} = \\frac{r_z}{r_z + R} = \\frac{20}{520} \\approx 38.5\\text{ mV/V}$$</p>
      <p>Vậy khi nguồn dao động $\\pm 1\\text{ V}$, ngõ ra chỉ dao động $\\pm 38.5\\text{ mV}$!</p>
      <p><strong>c. Khi nối tải $R_L = 2\\text{ k}\\Omega$:</strong></p>
      <p>Dòng tải $I_L \\approx 6.8\\text{ V}/2\\text{ k}\\Omega = 3.4\\text{ mA}$. Load regulation: $-(r_z \\parallel R) = -(20 \\parallel 500) = -19.23\\,\\Omega$.</p>
      <p>Độ sụt áp ngõ ra: $\\Delta V_O \\approx -19.23 \\times 3.4\\text{ mA} \\approx -65.4\\text{ mV}$, dòng $I_Z$ còn lại $\\approx 6.35 - 3.4 = 2.95\\text{ mA} > 0$ (Zener vẫn ổn áp tốt).</p>
    `
  },

  // ==================== CHƯƠNG 3: TRANSISTOR BJT ====================
  {
    id: 'E3_01', ch: 3, level: 'Trung bình', source: 'Bài tập phần BJT — Câu 1',
    img: 'assets/essays/bjt_c1.png',
    title: 'Phân cực BJT, vai trò các tụ & xác định $V_{CE,\\max}$ từ ACLL',
    prompt: 'Cho mạch khuếch đại BJT như hình vẽ: $V_{CC} = 12\\text{ V}$, $R_2 = 30\\text{ k}\\Omega$, $R_1 = 10\\text{ k}\\Omega$, $R_C = 4.3\\text{ k}\\Omega$, $R_E = 1.5\\text{ k}\\Omega$, $R_3 = 100\\text{ k}\\Omega$. BJT có $\\beta = 80$, $V_{BE} = 0.6\\text{ V}$.<br>a. Cho biết tác dụng của các tụ $C_1, C_2$ và $C_3$.<br>b. Xác định điểm làm việc tĩnh $Q(V_{CEQ}, I_{CQ})$.<br>c. Viết phương trình ACLL và xác định giá trị $V_{CE}$ cực đại để tín hiệu ngõ ra $v_o$ không bị méo dạng.',
    hints: [
      'Tính Thevenin cực B: $V_{TH} = V_{CC}\\frac{R_1}{R_1+R_2}$ (chú ý trên hình $R_1=10\\text{ k}\\Omega$ ở dưới, $R_2=30\\text{ k}\\Omega$ ở trên!).',
      'Với ACLL, $C_3$ nối tắt $R_E$ xuống đất nên $r_{ac} = R_C \\parallel R_3$.'
    ],
    solution: `
      <p><strong>a. Tác dụng của các tụ điện:</strong></p>
      <ul>
        <li><strong>$C_1, C_2$ (Tụ nối tầng — Coupling):</strong> Chặn dòng DC (hở mạch ở DC) để bảo toàn điểm phân cực tĩnh Q, đồng thời cho tín hiệu AC đi qua (ngắn mạch ở AC).</li>
        <li><strong>$C_3$ (Tụ thoát cực E — Bypass):</strong> Ngắn mạch điện trở $R_E$ xuống đất ở chế độ AC giúp tăng tối đa độ lợi áp, trong khi vẫn giữ $R_E$ ở chế độ DC để ổn định nhiệt.</li>
      </ul>
      <p><strong>b. Điểm làm việc tĩnh Q:</strong></p>
      <p>$$V_{TH} = 12 \\times \\frac{10}{10 + 30} = 3.0\\text{ V} \\quad;\\quad R_{TH} = 30\\text{k} \\parallel 10\\text{k} = 7.5\\text{ k}\\Omega$$</p>
      <p>$$I_B = \\frac{V_{TH} - V_{BE}}{R_{TH} + (\\beta + 1)R_E} = \\frac{3.0 - 0.6}{7.5\\text{k} + 81 \\times 1.5\\text{k}} = \\frac{2.4}{129\\text{k}} \\approx 18.60\\,\\mu\\text{A}$$</p>
      <p>$$I_{CQ} = 80 I_B \\approx 1.488\\text{ mA} \\quad;\\quad I_{EQ} = 81 I_B \\approx 1.507\\text{ mA}$$</p>
      <p>$$V_{CEQ} = V_{CC} - I_{CQ}R_C - I_{EQ}R_E = 12 - 1.488(4.3) - 1.507(1.5) \\approx 3.34\\text{ V}$$</p>
      <p>Vậy <strong>$Q(3.34\\text{ V},\\; 1.49\\text{ mA})$</strong> (vùng Active).</p>
      <p><strong>c. Đường tải xoay chiều ACLL & $V_{CE}$ cực đại không méo:</strong></p>
      <p>$$r_{ac} = R_C \\parallel R_3 = 4.3\\text{k} \\parallel 100\\text{k} \\approx 4.123\\text{ k}\\Omega$$</p>
      <p>Phương trình ACLL đi qua Q: $i_C - 1.488\\text{ mA} = -\\frac{v_{CE} - 3.34}{4.123\\text{ k}\\Omega}$. Giao điểm với trục hoành ($i_C = 0$): $V_{CE,\\text{cutoff(AC)}} = 3.34 + 1.488 \\times 4.123 \\approx 9.48\\text{ V}$.</p>
      <p>Khoảng swing đối xứng tối đa không méo quanh Q là $\\Delta V_{CE,\\max} = \\min(3.34,\\; 9.48 - 3.34) = 3.34\\text{ V}$ (giới hạn bởi vùng bão hòa bên trái), nên biên độ $V_{CE}$ dao động không méo tối đa trong $[0\\text{ V},\\; 6.68\\text{ V}]$ (đỉnh không méo đạt $6.68\\text{ V}$, còn điểm cắt ACLL đạt $9.48\\text{ V}$).</p>
    `
  },
  {
    id: 'E3_02', ch: 3, level: 'Trung bình', source: 'Bài tập phần BJT — Câu 2',
    img: 'assets/essays/bjt_c2.png',
    title: 'Phân cực BJT có $R_E$ tách 2 phần — Vẽ DCLL & ACLL',
    prompt: 'Cho mạch BJT như hình vẽ: $V_{CC} = +15\\text{ V}$, cầu phân áp $130\\text{ k}\\Omega$ và $30\\text{ k}\\Omega$, $R_C = 3.3\\text{ k}\\Omega$, cực E có $R_{E1} = 0.2\\text{ k}\\Omega$ (không bypass) nối tiếp $R_{E2} = 1\\text{ k}\\Omega$ (có tụ bypass), tải $R_L = 3\\text{ k}\\Omega$. Biết $\\beta = 100, V_{BE} = 0.7\\text{ V}$.<br>a. Tìm tọa độ điểm tĩnh $Q$ và chế độ hoạt động của BJT.<br>b. Viết phương trình DCLL, ACLL và xác định giá trị cực đại của dòng $i_c$ trên ACLL.',
    hints: [
      'Ở DC, cả $0.2\\text{ k}\\Omega$ và $1\\text{ k}\\Omega$ đều tham gia nên $R_{E,\\text{DC}} = 1.2\\text{ k}\\Omega$.',
      'Ở AC, tụ chỉ bypass phần $1\\text{ k}\\Omega$, còn $0.2\\text{ k}\\Omega$ KHÔNG bị bypass $\\Rightarrow r_{ac} = (R_C \\parallel R_L) + 0.2\\text{ k}\\Omega$!'
    ],
    solution: `
      <p><strong>a. Phân cực DC:</strong></p>
      <p>$$V_{TH} = 15 \\times \\frac{30}{130 + 30} = 2.8125\\text{ V} \\quad;\\quad R_{TH} = 130\\text{k} \\parallel 30\\text{k} = 24.375\\text{ k}\\Omega$$</p>
      <p>$$I_B = \\frac{2.8125 - 0.7}{24.375\\text{k} + 101 \\times 1.2\\text{k}} = \\frac{2.1125}{145.575\\text{k}} \\approx 14.51\\,\\mu\\text{A}$$</p>
      <p>$$I_{CQ} = 1.451\\text{ mA} \\quad;\\quad I_{EQ} = 1.466\\text{ mA}$$</p>
      <p>$$V_{CEQ} = 15 - 1.451(3.3) - 1.466(1.2) \\approx 8.45\\text{ V} > 0.2\\text{ V}$$</p>
      <p>Vậy <strong>$Q(8.45\\text{ V},\\; 1.45\\text{ mA})$</strong>, BJT hoạt động ở <strong>chế độ Active (tích cực)</strong>.</p>
      <p><strong>b. Phương trình DCLL, ACLL & $i_{c,\\max}$:</strong></p>
      <ul>
        <li><strong>DCLL:</strong> $V_{CE} = 15 - I_C(3.3 + 1.2)\\text{k} = 15 - 4.5\\text{k} \\cdot I_C$ (cắt trục hoành tại $15\\text{ V}$, trục tung tại $3.33\\text{ mA}$).</li>
        <li><strong>ACLL:</strong> Điện trở tải AC là $r_{ac} = (3.3\\text{k} \\parallel 3\\text{k}) + 0.2\\text{k} = 1.571\\text{k} + 0.2\\text{k} = 1.771\\text{ k}\\Omega$.</li>
        <li>Phương trình ACLL: $i_C = 1.451\\text{ mA} - \\frac{v_{CE} - 8.45}{1.771\\text{ k}\\Omega}$.</li>
        <li>Giá trị cực đại dòng $i_C$ trên ACLL (khi $v_{CE} = 0$):
        $$i_{C,\\max} = I_{CQ} + \\frac{V_{CEQ}}{r_{ac}} = 1.451 + \\frac{8.45}{1.771} \\approx 6.22\\text{ mA}$$</li>
      </ul>
    `
  },
  {
    id: 'E3_03', ch: 3, level: 'Nâng cao', source: 'Bài tập phần BJT — Câu 3',
    img: 'assets/essays/bjt_c3.png',
    title: 'Mạch BJT phân cực bằng nguồn dòng $0.1\\text{ mA}$ & Giải bằng Mô hình T',
    prompt: 'Cho mạch khuếch đại dùng BJT có $\\beta = 100, V_{BE} = 0.4\\text{ V}, V_T = 25\\text{ mV}$, nguồn $+3\\text{ V}$, nguồn dòng đuôi $I_E = 0.1\\text{ mA}$, $R_C = 20\\text{ k}\\Omega$, $R_B = 200\\text{ k}\\Omega$, $R_s = 20\\text{ k}\\Omega$, $R_L = 20\\text{ k}\\Omega$, điện trở cực E ở AC là $R_e = 250\\,\\Omega$.<br>a. Phân tích DC xác định điểm tĩnh $Q(V_{CE}, I_C)$.<br>b. Sử dụng <strong>Mô hình T</strong> tính độ lợi $A_v = v_{out}/v_{in}$, tổng trở vào $Z_{in}$ và tổng trở ra $Z_{out}$.',
    hints: [
      'Ở DC, nguồn dòng ép thẳng $I_E = 0.1\\text{ mA}$, tụ nối tới $250\\,\\Omega$ hở mạch! Từ $I_E$ suy ra ngay $I_B, I_C, V_B, V_E, V_C$.',
      'Ở AC, nguồn dòng DC trở thành hở mạch, còn tụ nối cực E với $250\\,\\Omega$ ngắn mạch nên có $R_e = 250\\,\\Omega$ nối đất!',
      'Dùng mô hình T: $r_e = V_T / I_E = 250\\,\\Omega$, cực B nhìn vào có trở kháng $(\\beta+1)(r_e + R_e)$.'
    ],
    solution: `
      <p><strong>a. Phân tích DC:</strong></p>
      <p>Nguồn dòng cố định $I_E = 0.1\\text{ mA} \\implies I_B = \\frac{I_E}{\\beta+1} = \\frac{0.1\\text{ mA}}{101} \\approx 0.990\\,\\mu\\text{A}$, $I_C = 100 I_B \\approx 0.099\\text{ mA}$.</p>
      <p>$$V_B = -I_B R_B = -0.990\\,\\mu\\text{A} \\times 200\\text{ k}\\Omega = -0.198\\text{ V}$$</p>
      <p>$$V_E = V_B - V_{BE} = -0.198 - 0.4 = -0.598\\text{ V} \\quad;\\quad V_C = 3 - 0.099\\text{ mA} \\times 20\\text{ k}\\Omega = 1.020\\text{ V}$$</p>
      <p>$$V_{CE} = V_C - V_E = 1.020 - (-0.598) = 1.618\\text{ V} \\implies Q(1.62\\text{ V},\\; 0.099\\text{ mA})$$</p>
      <p><strong>b. Phân tích AC bằng Mô hình T:</strong></p>
      <p>$$r_e = \\frac{V_T}{I_E} = \\frac{25\\text{ mV}}{0.1\\text{ mA}} = 250\\,\\Omega \\quad;\\quad \\alpha = \\frac{100}{101} \\approx 0.99$$</p>
      <p>Trở kháng nhìn vào cực B: $R_{ib} = (\\beta+1)(r_e + R_e) = 101 \\times (250 + 250) = 50.5\\text{ k}\\Omega$.</p>
      <p>$$Z_{in} = R_B \\parallel R_{ib} = 200\\text{k} \\parallel 50.5\\text{k} \\approx 40.32\\text{ k}\\Omega \\quad;\\quad Z_{out} = R_C = 20\\text{ k}\\Omega$$</p>
      <p>Độ lợi từ cực B ra ngõ ra (tải AC hiệu dụng $R_C \\parallel R_L = 20\\text{k}\\parallel 20\\text{k} = 10\\text{ k}\\Omega$):</p>
      <p>$$\\frac{v_{out}}{v_b} = \\frac{-\\alpha(R_C \\parallel R_L)}{r_e + R_e} = \\frac{-0.99 \\times 10\\text{k}}{250 + 250} = -19.80$$</p>
      <p>Tính cả phân áp nguồn $R_s = 20\\text{ k}\\Omega$:</p>
      <p>$$A_v = \\frac{v_{out}}{v_{in}} = \\frac{Z_{in}}{R_s + Z_{in}} \\cdot \\frac{v_{out}}{v_b} = \\frac{40.32}{20 + 40.32} \\times (-19.80) \\approx -13.24\\text{ (V/V)}$$</p>
    `
  },
  {
    id: 'E3_04', ch: 3, level: 'Trung bình', source: 'Bài tập phần BJT — Câu 4',
    img: 'assets/essays/bjt_c4.png',
    title: 'Mạch khuếch đại CE chuẩn — Tính DC, $A_v, Z_{in}, Z_{out}$',
    prompt: 'Cho mạch khuếch đại CE như hình vẽ: $V_{CC} = 10\\text{ V}, R_1 = 33\\text{ k}\\Omega, R_2 = 10\\text{ k}\\Omega, R_C = 3.3\\text{ k}\\Omega, R_E = 1\\text{ k}\\Omega$ (có tụ thoát $C_e = 100\\,\\mu\\text{F}$), tải $R_L = 3.3\\text{ k}\\Omega$. BJT có $\\beta = 150, V_{BE} = 0.7\\text{ V}$.<br>a. Tính toán phân cực DC $(V_{CE}, I_C)$ và nêu rõ chế độ hoạt động.<br>b. Bỏ qua điện trở nội nguồn $v_s$, tính độ lợi áp $v_o/v_s$, $Z_{in}$ và $Z_{out}$.',
    hints: [
      'Tính $V_{TH}, R_{TH}$ từ cầu chia áp $33\\text{ k}\\Omega / 10\\text{ k}\\Omega$.',
      'Vì có tụ thoát $C_e$ nên $R_E$ bị nối tắt ở AC $\\Rightarrow A_v = -g_m(R_C \\parallel R_L)$, $Z_{in} = R_1 \\parallel R_2 \\parallel r_\\pi$.'
    ],
    solution: `
      <p><strong>a. Phân tích DC:</strong></p>
      <p>$$V_{TH} = 10 \\times \\frac{10}{33 + 10} = 2.326\\text{ V} \\quad;\\quad R_{TH} = 33\\text{k} \\parallel 10\\text{k} = 7.674\\text{ k}\\Omega$$</p>
      <p>$$I_B = \\frac{2.326 - 0.7}{7.674\\text{k} + 151 \\times 1\\text{k}} = \\frac{1.626}{158.674\\text{k}} \\approx 10.25\\,\\mu\\text{A}$$</p>
      <p>$$I_C = 150 I_B \\approx 1.537\\text{ mA} \\quad;\\quad I_E = 151 I_B \\approx 1.547\\text{ mA}$$</p>
      <p>$$V_{CE} = 10 - 1.537(3.3) - 1.547(1) \\approx 3.38\\text{ V} > V_{CE,\\text{sat}} = 0.2\\text{ V}$$</p>
      <p>Vậy BJT hoạt động ở <strong>chế độ Active (tích cực)</strong> (EBJ thuận $V_{BE}=0.7\\text{ V}$, CBJ ngược vì $V_C = 4.93\\text{ V} > V_B = 2.25\\text{ V}$).</p>
      <p><strong>b. Phân tích AC (Hybrid-$\\pi$):</strong></p>
      <p>$$g_m = \\frac{I_C}{V_T} = \\frac{1.537\\text{ mA}}{25\\text{ mV}} \\approx 61.47\\text{ mA/V} \\quad;\\quad r_\\pi = \\frac{\\beta}{g_m} = \\frac{150}{61.47\\text{ mS}} \\approx 2.44\\text{ k}\\Omega$$</p>
      <p>$$Z_{in} = R_1 \\parallel R_2 \\parallel r_\\pi = 7.674\\text{k} \\parallel 2.44\\text{k} \\approx 1.85\\text{ k}\\Omega \\quad;\\quad Z_{out} = R_C = 3.3\\text{ k}\\Omega$$</p>
      <p>$$A_v = \\frac{v_o}{v_s} = -g_m(R_C \\parallel R_L) = -61.47\\text{ mS} \\times (3.3\\text{k} \\parallel 3.3\\text{k}) = -61.47 \\times 1.65 \\approx -101.4\\text{ (V/V)}$$</p>
    `
  },
  {
    id: 'E3_05', ch: 3, level: 'Trung bình', source: 'Bài tập phần BJT — Câu 5',
    img: 'assets/essays/bjt_c5.png',
    title: 'Thiết kế ngược mạch khuếch đại CE tìm $R_1, R_2, R_3, R_4$',
    prompt: 'Sử dụng BJT có $\\beta = 100$ thiết kế mạch CE như hình vẽ với yêu cầu:<br>• Nguồn $V_{CC} = 15\\text{ V}$, điều kiện ổn định $R_2 = 10 R_4$.<br>• $V_E = 0.45\\text{ V}$, $I_E = 0.45\\text{ mA}$, $V_C = 8.32\\text{ V}$, $V_B = V_E + 0.7\\text{ V}$.<br>a. Xác định các giá trị điện trở $R_1, R_2, R_3, R_4$.<br>b. Xác định điểm tĩnh $Q$ và phương trình DCLL để kiểm tra.',
    hints: [
      'Tìm $R_4 = V_E / I_E$ trước tiên, suy ngay ra $R_2 = 10 R_4$!',
      'Từ $I_E$ và $\\beta=100$, tính $I_C = \\alpha I_E$, $I_B = I_E/(\\beta+1)$ rồi tính $R_3 = (V_{CC}-V_C)/I_C$.',
      'Tính dòng qua $R_2$: $I_{R2} = V_B/R_2$, sau đó $I_{R1} = I_{R2} + I_B$ để tìm $R_1 = (V_{CC}-V_B)/I_{R1}$.'
    ],
    solution: `
      <p><strong>a. Tính toán các điện trở $R_4, R_2, R_3, R_1$:</strong></p>
      <ul>
        <li>$R_4 = \\frac{V_E}{I_E} = \\frac{0.45\\text{ V}}{0.45\\text{ mA}} = 1.0\\text{ k}\\Omega$</li>
        <li>$R_2 = 10 R_4 = 10\\text{ k}\\Omega$</li>
        <li>$I_C = \\alpha I_E = \\frac{100}{101} \\times 0.45\\text{ mA} \\approx 0.4455\\text{ mA}$; $I_B = \\frac{0.45\\text{ mA}}{101} \\approx 4.455\\,\\mu\\text{A}$</li>
        <li>$R_3 = \\frac{V_{CC} - V_C}{I_C} = \\frac{15 - 8.32}{0.4455\\text{ mA}} \\approx 14.99\\text{ k}\\Omega \\approx 15\\text{ k}\\Omega$</li>
        <li>$V_B = 0.45 + 0.7 = 1.15\\text{ V} \\implies I_{R2} = \\frac{1.15\\text{ V}}{10\\text{ k}\\Omega} = 115\\,\\mu\\text{A}$</li>
        <li>$I_{R1} = I_{R2} + I_B = 115 + 4.455 = 119.46\\,\\mu\\text{A} \\implies R_1 = \\frac{15 - 1.15}{119.46\\,\\mu\\text{A}} \\approx 115.9\\text{ k}\\Omega$</li>
      </ul>
      <p><strong>b. Điểm tĩnh Q & DCLL:</strong></p>
      <p>$V_{CEQ} = V_C - V_E = 8.32 - 0.45 = 7.87\\text{ V}$, $I_{CQ} \\approx 0.446\\text{ mA}$. Phương trình DCLL: $V_{CE} = 15 - I_C(15 + 1)\\text{k} = 15 - 16\\text{k}\\cdot I_C$. Kiểm tra tại $I_C = 0.4455\\text{ mA}$: $V_{CE} = 15 - 16(0.4455) = 7.87\\text{ V}$ (khớp chính xác!).</p>
    `
  },
  {
    id: 'E3_06', ch: 3, level: 'Cơ bản', source: 'Bài tập phần BJT — Câu 6',
    img: 'assets/essays/bjt_c6.png',
    title: 'Mạch CE cơ bản — Tính Q và độ lợi $G_v = v_c/v_s$ bằng Hybrid-$\\pi$',
    prompt: 'Cho mạch điện như hình vẽ với $V_{CC} = 12\\text{ V}$, $\\beta = 100$, $V_{BE} = 0.7\\text{ V}$, $R_1 = 15\\text{ k}\\Omega$ (dưới), $R_2 = 75\\text{ k}\\Omega$ (trên), $R_e = 1\\text{ k}\\Omega$, $R_c = 2\\text{ k}\\Omega$, tụ $C_e \\to \\infty$.<br>a. Xác định điểm tĩnh $Q(V_{CEQ}, I_{CQ})$.<br>b. Dùng mô hình Hybrid-$\\pi$ tính độ lợi $G_v = v_c / v_s$.',
    hints: [
      'Cẩn thận thứ tự tên điện trở trên hình: $R_1=15\\text{ k}\\Omega$ nối đất, $R_2=75\\text{ k}\\Omega$ nối $V_{CC}$.',
      'Nguồn $v_s$ nối thẳng cực B (không có $R_s$) nên $v_{be} = v_s$!'
    ],
    solution: `
      <p><strong>a. Điểm tĩnh Q:</strong></p>
      <p>$$V_{TH} = 12 \\times \\frac{15}{15 + 75} = 2.0\\text{ V} \\quad;\\quad R_{TH} = 15\\text{k} \\parallel 75\\text{k} = 12.5\\text{ k}\\Omega$$</p>
      <p>$$I_B = \\frac{2.0 - 0.7}{12.5\\text{k} + 101 \\times 1\\text{k}} = \\frac{1.3}{113.5\\text{k}} \\approx 11.45\\,\\mu\\text{A} \\implies I_{CQ} \\approx 1.145\\text{ mA}$$</p>
      <p>$$V_{CEQ} = 12 - 1.145(2) - 1.157(1) \\approx 8.55\\text{ V} \\implies Q(8.55\\text{ V},\\; 1.15\\text{ mA})$$</p>
      <p><strong>b. Phân tích Hybrid-$\\pi$:</strong></p>
      <p>$$g_m = \\frac{1.145\\text{ mA}}{25\\text{ mV}} \\approx 45.81\\text{ mA/V} \\quad;\\quad r_\\pi = \\frac{100}{45.81\\text{ mS}} \\approx 2.18\\text{ k}\\Omega$$</p>
      <p>Vì tụ $C_e$ nối tắt cực E xuống đất và nguồn $v_s$ đặt trực tiếp vào cực B nên $v_{be} = v_s$, $v_c = -g_m v_{be} R_c$:</p>
      <p>$$G_v = \\frac{v_c}{v_s} = -g_m R_c = -45.81\\text{ mS} \\times 2\\text{ k}\\Omega \\approx -91.6\\text{ (V/V)}$$</p>
    `
  },

  // ==================== CHƯƠNG 4: FET (JFET & MOSFET) ====================
  {
    id: 'E4_01', ch: 4, level: 'Cơ bản', source: 'Bài tập JFET — Câu 1',
    img: 'assets/essays/jfet_c1.png',
    title: 'Phân cực JFET kênh N bằng phương pháp phân áp',
    prompt: 'Cho mạch tạo thiên áp JFET kênh N bằng cầu phân áp như hình vẽ, biết $E = 15\\text{ V}$, $R_1 = 600\\text{ k}\\Omega$, $R_2 = 150\\text{ k}\\Omega$, $R_D = 1.5\\text{ k}\\Omega$, $R_S = 1\\text{ k}\\Omega$, dòng cực nguồn $I_S = 5\\text{ mA}$.<br>a. Xác định $V_G, V_S, V_{GS}$.<br>b. Xác định dòng cực máng $I_D$.<br>c. Xác định điện áp cực máng $V_D$ và điện áp $V_{DS}$.',
    hints: [
      'Với JFET, dòng cực cổng $I_G \\approx 0$ nên $I_D = I_S$ và $V_G$ tính trực tiếp bằng cầu phân áp $R_1, R_2$!'
    ],
    solution: `
      <p><strong>a. Tính $V_G, V_S, V_{GS}$:</strong></p>
      <p>Do $I_G \\approx 0$:</p>
      <p>$$V_G = E \\cdot \\frac{R_2}{R_1 + R_2} = 15 \\times \\frac{150}{600 + 150} = 3.0\\text{ V}$$</p>
      <p>$$V_S = I_S R_S = 5\\text{ mA} \\times 1\\text{ k}\\Omega = 5.0\\text{ V} \\implies V_{GS} = V_G - V_S = 3.0 - 5.0 = -2.0\\text{ V}$$</p>
      <p><strong>b. Dòng cực máng:</strong> $I_D = I_S = 5.0\\text{ mA}$.</p>
      <p><strong>c. Điện áp $V_D$ và $V_{DS}$:</strong></p>
      <p>$$V_D = E - I_D R_D = 15 - 5\\text{ mA} \\times 1.5\\text{ k}\\Omega = 7.5\\text{ V}$$</p>
      <p>$$V_{DS} = V_D - V_S = 7.5 - 5.0 = 2.5\\text{ V}$$</p>
    `
  },
  {
    id: 'E4_02', ch: 4, level: 'Cơ bản', source: 'Bài tập JFET — Câu 2 & 4',
    img: 'assets/essays/jfet_c4.png',
    title: 'Mạch JFET tự phân cực (Self-bias) — Dùng phương trình Shockley',
    prompt: 'Cho mạch khuếch đại JFET kênh N tự phân cực như hình vẽ ($V_{DD} = 12\\text{ V}, R_D = 3.9\\text{ k}\\Omega, R_G = 1\\text{ M}\\Omega$). Biết JFET có $I_{DSS} = 4\\text{ mA}$, $V_{PO} = -5\\text{ V}$.<br>a. Tính điện thế phân cực $V_{GSQ}$ để đạt dòng tĩnh $I_{DQ} = 1\\text{ mA}$.<br>b. Tính điện trở $R_S$ và điện áp $V_{DS}$.',
    hints: [
      'Dùng phương trình Shockley đảo: $V_{GSQ} = V_{PO}\\left(1 - \\sqrt{I_{DQ}/I_{DSS}}\\right)$.',
      'Trong mạch tự phân cực ($V_G = 0$), $V_{GS} = -I_D R_S \\Rightarrow R_S = -V_{GSQ} / I_{DQ}$.'
    ],
    solution: `
      <p><strong>a. Tính $V_{GSQ}$ từ phương trình Shockley:</strong></p>
      <p>$$I_{DQ} = I_{DSS}\\left(1 - \\frac{V_{GSQ}}{V_{PO}}\\right)^2 \\implies V_{GSQ} = V_{PO}\\left(1 - \\sqrt{\\frac{I_{DQ}}{I_{DSS}}}\\right)$$</p>
      <p>$$V_{GSQ} = -5\\left(1 - \\sqrt{\\frac{1}{4}}\\right) = -5(1 - 0.5) = -2.5\\text{ V}$$</p>
      <p><strong>b. Tính $R_S$ và $V_{DS}$:</strong></p>
      <p>Vì $I_G = 0 \\implies V_G = 0 \\implies V_{GSQ} = -I_{DQ} R_S$:</p>
      <p>$$R_S = \\frac{-V_{GSQ}}{I_{DQ}} = \\frac{2.5\\text{ V}}{1\\text{ mA}} = 2.5\\text{ k}\\Omega$$</p>
      <p>$$V_{DS} = V_{DD} - I_{DQ}(R_D + R_S) = 12 - 1\\text{ mA}(3.9\\text{k} + 2.5\\text{k}) = 12 - 6.4 = 5.6\\text{ V}$$</p>
    `
  },
  {
    id: 'E4_03', ch: 4, level: 'Cơ bản', source: 'Bài tập JFET — Câu 6 & 7',
    img: 'assets/essays/jfet_c7.png',
    title: 'Mạch JFET phân cực cố định ($V_{GG} = -1\\text{ V}$) — Tìm điểm Q',
    prompt: 'Cho mạch khuếch đại JFET kênh N phân cực cố định như hình vẽ: $V_{DD} = +15\\text{ V}$, $R_D = 1.5\\text{ k}\\Omega$, $R_G = 1\\text{ M}\\Omega$, $V_{GG} = -1\\text{ V}$. JFET có $I_{DSS} = 10\\text{ mA}$, $I_{GSS} = 0\\text{ A}$, $V_{PO} = -4\\text{ V}$. Hãy xác định điểm làm việc tĩnh $Q(V_{GSQ}, I_{DQ}, V_{DSQ})$.',
    hints: [
      'Cực Source nối thẳng đất ($V_S = 0$) và $I_G = 0$ nên $V_{GSQ} = V_{GG} = -1\\text{ V}$!',
      'Thay thẳng $V_{GSQ}$ vào phương trình Shockley tìm $I_{DQ}$, rồi tính $V_{DSQ} = V_{DD} - I_{DQ}R_D$.'
    ],
    solution: `
      <p><strong>Bước 1:</strong> Do $I_G = 0$ nên không có sụt áp trên $R_G$, cực S nối đất $\\implies V_{GSQ} = V_{GG} = -1.0\\text{ V}$.</p>
      <p><strong>Bước 2:</strong> Tính $I_{DQ}$ theo Shockley:</p>
      <p>$$I_{DQ} = I_{DSS}\\left(1 - \\frac{V_{GSQ}}{V_{PO}}\\right)^2 = 10\\left(1 - \\frac{-1}{-4}\\right)^2 = 10 \\times (0.75)^2 = 5.625\\text{ mA}$$</p>
      <p><strong>Bước 3:</strong> Tính $V_{DSQ}$:</p>
      <p>$$V_{DSQ} = V_{DD} - I_{DQ}R_D = 15 - 5.625\\text{ mA} \\times 1.5\\text{ k}\\Omega = 15 - 8.4375 = 6.5625\\text{ V}$$</p>
      <p>Kiểm tra vùng bão hòa (pinch-off): $V_{DSQ} = 6.56\\text{ V} > V_{GSQ} - V_{PO} = -1 - (-4) = 3\\text{ V}$ (thỏa mãn!). Vậy $Q(6.56\\text{ V},\\; 5.625\\text{ mA})$.</p>
    `
  },
  {
    id: 'E4_04', ch: 4, level: 'Trung bình', source: 'Slide Chương 4 — Example 5.3 (Sedra/Smith)',
    title: 'Thiết kế điện trở $R_D, R_S$ cho mạch NMOS nguồn đôi',
    prompt: 'Thiết kế mạch phân cực NMOS nguồn đôi ($+2.5\\text{ V}$ qua $R_D$ vào cực D, cực G nối đất $V_G = 0$, cực S qua $R_S$ nối xuống $-2.5\\text{ V}$) sao cho transistor hoạt động tại $I_D = 0.4\\text{ mA}$ và $V_D = +0.5\\text{ V}$. Biết $V_t = 0.7\\text{ V}$, $\\mu_n C_{ox} = 100\\,\\mu\\text{A/V}^2$, $L = 1\\,\\mu\\text{m}$, $W = 32\\,\\mu\\text{m}$, bỏ qua điều biến độ dài kênh ($\\lambda = 0$).<br>a. Tính $R_D$ và $R_S$.<br>b. Kiểm tra điều kiện vùng bão hòa (Saturation) và tính độ hỗ dẫn $g_m$.',
    hints: [
      'Tính $k_n = \\mu_n C_{ox}(W/L)$ trước, sau đó dùng $I_D = \\frac{1}{2}k_n V_{OV}^2$ để suy ra $V_{OV}$ và $V_{GS}$.',
      'Vì $V_G = 0$ nên $V_S = -V_{GS}$, từ đó tính $R_S = (V_S - (-2.5))/I_D$.'
    ],
    solution: `
      <p><strong>a. Tính $R_D$ và $R_S$:</strong></p>
      <p>Tính $R_D$: $$R_D = \\frac{V_{DD} - V_D}{I_D} = \\frac{2.5 - 0.5}{0.4\\text{ mA}} = 5.0\\text{ k}\\Omega$$</p>
      <p>Tính hệ số dẫn $k_n = \\mu_n C_{ox}\\frac{W}{L} = 100\\,\\mu\\text{A/V}^2 \\times \\frac{32}{1} = 3.2\\text{ mA/V}^2$.</p>
      <p>Từ phương trình vùng bão hòa $I_D = \\frac{1}{2}k_n V_{OV}^2$:</p>
      <p>$$0.4 = \\frac{1}{2}(3.2) V_{OV}^2 \\implies V_{OV}^2 = 0.25 \\implies V_{OV} = 0.5\\text{ V}$$</p>
      <p>$$V_{GS} = V_t + V_{OV} = 0.7 + 0.5 = 1.2\\text{ V}$$</p>
      <p>Vì $V_G = 0 \\implies V_S = -V_{GS} = -1.2\\text{ V}$, suy ra:</p>
      <p>$$R_S = \\frac{V_S - (-V_{SS})}{I_D} = \\frac{-1.2 - (-2.5)}{0.4\\text{ mA}} = \\frac{1.3}{0.4\\text{ mA}} = 3.25\\text{ k}\\Omega$$</p>
      <p><strong>b. Kiểm tra bão hòa & tính $g_m$:</strong></p>
      <p>$V_{DS} = V_D - V_S = 0.5 - (-1.2) = 1.7\\text{ V} > V_{OV} = 0.5\\text{ V}$ $\\Rightarrow$ <strong>Vùng Bão hòa (Saturation)</strong> thỏa mãn!</p>
      <p>$$g_m = \\frac{2I_D}{V_{OV}} = \\frac{2 \\times 0.4\\text{ mA}}{0.5\\text{ V}} = 1.6\\text{ mA/V}$$</p>
    `
  },
  {
    id: 'E4_05', ch: 4, level: 'Trung bình', source: 'Slide Chương 4 — Example 7.3 & Phân tích CS',
    title: 'Phân tích mạch khuếch đại Common Source (MOSFET)',
    prompt: 'Cho mạch khuếch đại Common Source (NMOS) có $V_{DD} = 10\\text{ V}$, $R_{G1} = 10\\text{ M}\\Omega$, $R_{G2} = 10\\text{ M}\\Omega$, $R_D = 6\\text{ k}\\Omega$, $R_S = 6\\text{ k}\\Omega$ (có tụ bypass $C_S$), tải $R_L = 6\\text{ k}\\Omega$. NMOS có $V_{tn} = 1\\text{ V}$, $k_n\'(W/L) = 1\\text{ mA/V}^2$, $\\lambda = 0$.<br>a. Tìm điểm làm việc tĩnh $(I_D, V_{GS}, V_{DS})$ và chứng minh NMOS ở vùng Saturation.<br>b. Tính $g_m$, $R_{in}$, $R_o$ và độ lợi điện áp $A_v = v_o / v_i$.',
    hints: [
      'Cầu phân áp cổng: $V_G = 5\\text{ V}$, $V_{GS} = 5 - 6I_D$ (với $I_D$ tính theo mA).',
      'Giải phương trình bậc 2 $I_D = 0.5(4 - 6I_D)^2$ và chọn nghiệm thỏa $V_{GS} > V_{tn} = 1\\text{ V}$!'
    ],
    solution: `
      <p><strong>a. Phân tích DC:</strong></p>
      <p>$V_G = 10 \\times \\frac{10}{10+10} = 5\\text{ V}$; $V_{GS} = 5 - 6 I_D$ (mA). Giả sử NMOS ở vùng Saturation:</p>
      <p>$$I_D = \\frac{1}{2}(1)(V_{GS} - 1)^2 = 0.5(4 - 6I_D)^2 \\implies 18 I_D^2 - 25 I_D + 8 = 0$$</p>
      <p>Giải phương trình bậc 2 được hai nghiệm: $I_D = 0.889\\text{ mA}$ (loại vì $V_{GS} = 5 - 5.33 = -0.33\\text{ V} < V_{tn}$) và <strong>$I_D = 0.5\\text{ mA}$</strong> (nhận!).</p>
      <p>Kiểm tra: $V_{GS} = 5 - 6(0.5) = 2.0\\text{ V} \\implies V_{OV} = 2.0 - 1.0 = 1.0\\text{ V}$.</p>
      <p>$V_{DS} = 10 - 0.5(6 + 6) = 4.0\\text{ V} \\ge V_{OV} = 1.0\\text{ V}$ $\\Rightarrow$ <strong>Đúng vùng Saturation!</strong></p>
      <p><strong>b. Phân tích AC tín hiệu nhỏ:</strong></p>
      <p>$$g_m = k_n\'\\frac{W}{L}V_{OV} = 1 \\times 1.0 = 1.0\\text{ mA/V}$$</p>
      <p>$$R_{in} = R_{G1} \\parallel R_{G2} = 5\\text{ M}\\Omega \\quad;\\quad R_o = R_D = 6\\text{ k}\\Omega$$</p>
      <p>Vì $C_S$ bypass $R_S$ hoàn toàn:</p>
      <p>$$A_v = -g_m(R_D \\parallel R_L) = -1.0\\text{ mS} \\times (6\\text{k} \\parallel 6\\text{k}) = -3.0\\text{ (V/V)}$$</p>
    `
  },

  // ==================== CHƯƠNG 5: KHUẾCH ĐẠI VI SAI & LIÊN TẦNG ====================
  {
    id: 'E5_01', ch: 5, level: 'Nâng cao', source: 'Bài tập Mạch Khuếch đại Liên tầng — Câu 2',
    img: 'assets/essays/ms_c2.png',
    title: 'Mạch liên tầng 2 NMOS (CS có bypass + CS không bypass)',
    prompt: 'Cho mạch khuếch đại liên tầng 2 NMOS như hình vẽ: $V_{DD} = +10\\text{ V}$, $R_{G1}=R_{G2}=R_{g1}=R_{g2}=10\\text{ M}\\Omega$, $R_{D1}=R_{S1}=R_{D2}=R_{S2}=6\\text{ k}\\Omega$, $R_s = 5\\text{ k}\\Omega$, $R_L = 50\\text{ k}\\Omega$. Hai NMOS giống nhau có $V_{tn} = 1\\text{ V}$, $k_n\'(W/L) = 1\\text{ mA/V}^2$, $\\lambda = 0$. Biết $C_S$ là tụ bypass ở tầng 1, các tụ còn lại là tụ coupling.<br>a. Tính phân cực DC $(I_D, V_{DS})$ cho $Q_1$ và $Q_2$.<br>b. Tính tổng trở vào $Z_{in}$, tổng trở ra $Z_{out}$ và độ lợi áp $A_v = v_{out}/v_i$.',
    hints: [
      'Hai tầng ghép tụ $C_C$ nên phân cực DC giống hệt nhau! (Giống kết quả bài E4_05: $I_D = 0.5\\text{ mA}, V_{DS} = 4\\text{ V}, g_m = 1\\text{ mS}$).',
      'Tầng 1 có tụ bypass $C_S$, tải tầng 1 là $R_{D1} \\parallel (R_{g1} \\parallel R_{g2}) \\approx R_{D1}$.',
      'Tầng 2 KHÔNG có tụ bypass ở $R_{S2} = 6\\text{ k}\\Omega$ nên nhớ công thức CS có thoái hóa nguồn: $A_{v2} = \\frac{-g_m(R_{D2}\\parallel R_L)}{1 + g_m R_{S2}}$!'
    ],
    solution: `
      <p><strong>a. Phân cực DC cho $Q_1$ và $Q_2$ (hai tầng hoàn toàn giống nhau về DC):</strong></p>
      <p>$V_{G1} = V_{G2} = 10 \\times \\frac{10}{20} = 5\\text{ V}$. Giải phương trình $I_D = 0.5(5 - 6I_D - 1)^2 \\implies 18I_D^2 - 25I_D + 8 = 0$.</p>
      <p>Chọn nghiệm hợp lệ: <strong>$I_{D1} = I_{D2} = 0.5\\text{ mA}$</strong>, $V_{GS1} = V_{GS2} = 2.0\\text{ V}$ ($V_{OV} = 1.0\\text{ V}$), <strong>$V_{DS1} = V_{DS2} = 10 - 0.5(12) = 4.0\\text{ V} > V_{OV}$</strong> $\\Rightarrow$ cả hai ở vùng Saturation.</p>
      <p><strong>b. Phân tích AC tín hiệu nhỏ ($g_{m1} = g_{m2} = 1.0\\text{ mA/V}$):</strong></p>
      <ul>
        <li>$Z_{in} = R_{G1} \\parallel R_{G2} = 10\\text{M} \\parallel 10\\text{M} = 5\\text{ M}\\Omega$</li>
        <li>$Z_{out} = R_{D2} = 6\\text{ k}\\Omega$ (bỏ qua $r_o$)</li>
        <li><strong>Tầng 1 (CS có bypass):</strong> $Z_{in2} = R_{g1} \\parallel R_{g2} = 5\\text{ M}\\Omega \\gg R_{D1} = 6\\text{ k}\\Omega$, nên:
        $$A_{v1} = -g_{m1}(R_{D1} \\parallel Z_{in2}) = -1.0\\text{ mS} \\times 5.993\\text{ k}\\Omega \\approx -5.99\\text{ (V/V)}$$</li>
        <li><strong>Tầng 2 (CS không bypass $R_{S2} = 6\\text{ k}\\Omega$):</strong> $R_{D2} \\parallel R_L = 6\\text{k} \\parallel 50\\text{k} = 5.357\\text{ k}\\Omega$:
        $$A_{v2} = \\frac{-g_{m2}(R_{D2} \\parallel R_L)}{1 + g_{m2}R_{S2}} = \\frac{-1.0 \\times 5.357}{1 + 1.0 \\times 6} = -0.765\\text{ (V/V)}$$</li>
        <li><strong>Độ lợi tổng $A_v = v_{out}/v_i$:</strong>
        $$A_v = A_{v1} \\cdot A_{v2} = (-5.99) \\times (-0.765) \\approx +4.59\\text{ (V/V)}$$ (cùng pha do đảo pha 2 lần!).</li>
      </ul>
    `
  },
  {
    id: 'E5_02', ch: 5, level: 'Nâng cao', source: 'Bài tập Mạch Khuếch đại Liên tầng — Câu 9',
    img: 'assets/essays/ms_c9.png',
    title: 'Mạch liên tầng hỗn hợp NMOS (CS) + BJT (CE)',
    prompt: 'Cho mạch liên tầng như hình vẽ: $C_1, C_2, C_3$ là tụ coupling, $C_E$ là tụ bypass. Thông số: $R_{\\text{source}} = 1\\text{ k}\\Omega$, $R_1 = R_2 = 50\\text{ k}\\Omega$, $R_D = 1\\text{ k}\\Omega$, $R_S = 1\\text{ k}\\Omega$ (không bypass), $R_3 = 8\\text{ k}\\Omega$, $R_4 = 2\\text{ k}\\Omega$, $R_C = 1\\text{ k}\\Omega$, $R_E = 1\\text{ k}\\Omega$, $R_L = 1\\text{ k}\\Omega$. NMOS có $k_n\'(W/L) = 1\\text{ mA/V}^2, V_{tn} = 1\\text{ V}$; BJT có $\\beta = 100, V_{BE} = 0.7\\text{ V}, V_T = 25\\text{ mV}$.<br>a. Phân tích DC: tìm $I_D, V_{DS}$ của NMOS và $I_C, V_{CE}$ của BJT, xác định chế độ hoạt động.<br>b. Tính độ lợi $A_v = v_{out} / v_{in}$.',
    hints: [
      'Tách DC làm 2 mạch riêng: Tầng 1 NMOS nguồn $+5\\text{ V}$, Tầng 2 BJT nguồn $+10\\text{ V}$.',
      'Khi tính $A_{v1}$, ĐỪNG QUÊN hiệu ứng tải của tầng 2: $Z_{in2} = R_3 \\parallel R_4 \\parallel r_{\\pi 2}$ mắc song song với $R_D$!'
    ],
    solution: `
      <p><strong>a. Phân tích DC từng tầng:</strong></p>
      <ul>
        <li><strong>Tầng 1 (NMOS $M_1$, $V_{DD} = 5\\text{ V}$):</strong> $V_G = 5\\times\\frac{50}{100} = 2.5\\text{ V}$.
        $$I_D = 0.5(2.5 - 1\\cdot I_D - 1)^2 = 0.5(1.5 - I_D)^2 \\implies I_D^2 - 5I_D + 2.25 = 0 \\implies I_D = 0.5\\text{ mA}$$
        $V_{GS} = 2.5 - 0.5 = 2.0\\text{ V}$ ($V_{OV} = 1.0\\text{ V}$), $V_{DS} = 5 - 0.5(1 + 1) = 4.0\\text{ V} > V_{OV} \\implies$ <strong>Saturation</strong>.</li>
        <li><strong>Tầng 2 (BJT $Q_2$, $V_{CC} = 10\\text{ V}$):</strong> $V_{TH} = 10\\times\\frac{2}{10} = 2.0\\text{ V}$, $R_{TH} = 8\\text{k}\\parallel 2\\text{k} = 1.6\\text{ k}\\Omega$.
        $$I_B = \\frac{2.0 - 0.7}{1.6\\text{k} + 101\\times 1\\text{k}} = 12.67\\,\\mu\\text{A} \\implies I_C = 1.267\\text{ mA}$$
        $V_{CE} = 10 - 1.267(1) - 1.280(1) = 7.45\\text{ V} > 0.2\\text{ V} \\implies$ <strong>Active</strong>.</li>
      </ul>
      <p><strong>b. Phân tích AC & tính $A_v = v_{out}/v_{in}$:</strong></p>
      <ul>
        <li>Tham số nhỏ: $g_{m1} = 1\\times(2-1) = 1.0\\text{ mS}$; $g_{m2} = \\frac{1.267\\text{ mA}}{25\\text{ mV}} = 50.68\\text{ mS}$, $r_{\\pi 2} = \\frac{100}{50.68\\text{ mS}} = 1.973\\text{ k}\\Omega$.</li>
        <li>Trở kháng vào tầng 2: $Z_{in2} = R_3 \\parallel R_4 \\parallel r_{\\pi 2} = 1.6\\text{k} \\parallel 1.973\\text{k} = 0.884\\text{ k}\\Omega$.</li>
        <li>Tải hiệu dụng tầng 1: $R_{D,\\text{eff}} = R_D \\parallel Z_{in2} = 1\\text{k} \\parallel 0.884\\text{k} = 0.469\\text{ k}\\Omega$.</li>
        <li>Độ lợi tầng 1 (CS có $R_S = 1\\text{ k}\\Omega$ không bypass):
        $$A_{v1} = \\frac{-g_{m1} R_{D,\\text{eff}}}{1 + g_{m1} R_S} = \\frac{-1.0 \\times 0.469}{1 + 1.0 \\times 1.0} = -0.2345$$</li>
        <li>Độ lợi tầng 2 (CE có $C_E$ bypass hoàn toàn):
        $$A_{v2} = -g_{m2}(R_C \\parallel R_L) = -50.68\\text{ mS} \\times (1\\text{k} \\parallel 1\\text{k}) = -25.34$$</li>
        <li><strong>Độ lợi tổng:</strong> $$A_v = \\frac{v_{out}}{v_{in}} = A_{v1} \\cdot A_{v2} = (-0.2345) \\times (-25.34) \\approx +5.94\\text{ (V/V)}$$</li>
      </ul>
    `
  },
  {
    id: 'E5_03', ch: 5, level: 'Nâng cao', source: 'Slide Chương 5 — MOS Differential Pair',
    title: 'Phân tích Cặp Khuếch đại Vi sai MOS ($A_d, A_{cm}, \\text{CMRR}, V_{CM}$)',
    prompt: 'Cho cặp khuếch đại vi sai NMOS đối xứng dùng nguồn dòng đuôi $I = 0.4\\text{ mA}$ (nội trở nguồn dòng $R_{SS} = 50\\text{ k}\\Omega$), $V_{DD} = V_{SS} = 2.5\\text{ V}$, $R_D = 5\\text{ k}\\Omega$. Hai NMOS giống hệt nhau có $k_n\'(W/L) = 4\\text{ mA/V}^2$, $V_{tn} = 0.7\\text{ V}$, $\\lambda = 0$.<br>a. Tính dòng $I_{D1}, I_{D2}$, điện áp quá áp $V_{OV}$, và điện áp tĩnh $V_{D1}, V_{D2}$.<br>b. Tính $g_m$, độ lợi vi sai $A_d$ (ngõ ra vi sai và ngõ ra đơn), độ lợi đồng pha $A_{cm}$ (ngõ ra đơn) và $\\text{CMRR}$ theo dB.',
    hints: [
      'Cặp đối xứng chia đôi dòng đuôi: $I_{D1} = I_{D2} = I/2$.',
      'Dùng nửa mạch vi sai: $A_d(\\text{vi sai}) = -g_m R_D$; $A_d(\\text{ra đơn}) = \\frac{1}{2}g_m R_D$; $|A_{cm}(\\text{ra đơn})| = \\frac{g_m R_D}{1 + 2g_m R_{SS}} \\approx \\frac{R_D}{2R_{SS}}$.'
    ],
    solution: `
      <p><strong>a. Phân tích DC đối xứng:</strong></p>
      <p>$$I_{D1} = I_{D2} = \\frac{I}{2} = 0.2\\text{ mA}$$</p>
      <p>$$V_{OV} = \\sqrt{\\frac{2 I_D}{k_n\'(W/L)}} = \\sqrt{\\frac{2 \\times 0.2}{4}} = \\sqrt{0.1} \\approx 0.316\\text{ V}$$</p>
      <p>$$V_{D1} = V_{D2} = V_{DD} - I_D R_D = 2.5 - 0.2\\text{ mA} \\times 5\\text{ k}\\Omega = 1.5\\text{ V}$$</p>
      <p><strong>b. Phân tích tín hiệu nhỏ & CMRR:</strong></p>
      <p>$$g_m = \\frac{2 I_D}{V_{OV}} = \\frac{0.4\\text{ mA}}{0.316\\text{ V}} \\approx 1.265\\text{ mA/V}$$</p>
      <ul>
        <li><strong>Độ lợi vi sai (ra vi sai $v_{od}/v_{id}$):</strong> $|A_{d,\\text{diff}}| = g_m R_D = 1.265 \\times 5 = 6.325\\text{ (V/V)}$.</li>
        <li><strong>Độ lợi vi sai (ra đơn $v_{o1}/v_{id}$):</strong> $|A_{d,\\text{single}}| = \\frac{1}{2} g_m R_D = 3.162\\text{ (V/V)}$.</li>
        <li><strong>Độ lợi đồng pha (ra đơn):</strong>
        $$|A_{cm}| = \\frac{g_m R_D}{1 + 2 g_m R_{SS}} = \\frac{6.325}{1 + 2(1.265)(50)} = \\frac{6.325}{127.5} \\approx 0.0496\\text{ (V/V)}$$</li>
        <li><strong>Hệ số nén đồng pha CMRR (cho ngõ ra đơn):</strong>
        $$\\text{CMRR} = \\frac{|A_{d,\\text{single}}|}{|A_{cm}|} = \\frac{3.162}{0.0496} \\approx 63.75 \\implies \\text{CMRR}_{\\text{dB}} = 20\\log_{10}(63.75) \\approx 36.1\\text{ dB}$$</li>
      </ul>
    `
  },
  {
    id: 'E5_04', ch: 5, level: 'Nâng cao', source: 'Bài tập Mạch Khuếch đại Liên tầng — Câu 4',
    img: 'assets/essays/ms_c4.png',
    title: 'Mạch liên tầng 2 BJT (CE–CE ghép tụ $C_C$) — Tìm DC, $Z_{in}$ và độ lợi dòng',
    prompt: 'Cho mạch khuếch đại liên tầng 2 BJT như hình vẽ: $V_{CC} = 9\\text{ V}$, $\\beta_1 = \\beta_2 = 100, V_{BE} = 0.7\\text{ V}$. Tầng 1: $R_1 = 120\\text{ k}\\Omega, R_2 = 22\\text{ k}\\Omega, R_{c1} = 3\\text{ k}\\Omega, R_{e1} = 390\\,\\Omega$ (có tụ bypass $C_{e1}$). Tầng 2: $R_4 = 120\\text{ k}\\Omega, R_3 = 22\\text{ k}\\Omega, R_{c2} = 3\\text{ k}\\Omega, R_{e2} = 120\\,\\Omega$ (không bypass) + $R_{e3} = 270\\,\\Omega$ (có bypass $C_{e2}$), tải $R_L = 100\\,\\Omega$, $R_S = 10\\text{ k}\\Omega$.<br>a. Tính phân cực DC cho $Q_1, Q_2$ và nêu vai trò của tụ $C_C$.<br>b. Tính $Z_{in}$ của toàn mạch và công thức tính độ lợi dòng $A_i = i_L / i_{in}$.',
    hints: [
      'Ở DC, tổng $R_E$ của cả hai tầng đều bằng $390\\,\\Omega$ ($120 + 270 = 390\\,\\Omega$), cầu phân áp cũng giống hệt nhau ($120\\text{ k}\\Omega / 22\\text{ k}\\Omega$) $\\Rightarrow$ $Q_1$ và $Q_2$ có điểm tĩnh Q giống hệt nhau!',
      'Ở AC, $Q_1$ được bypass hoàn toàn ($Z_{in} = R_1 \\parallel R_2 \\parallel r_{\\pi 1}$), còn $Q_2$ còn lại $R_{e2} = 120\\,\\Omega$ chưa bypass!'
    ],
    solution: `
      <p><strong>a. Phân tích DC ($Q_1$ và $Q_2$ đối xứng hoàn toàn về DC vì $R_{e2}+R_{e3} = 390\\,\\Omega = R_{e1}$):</strong></p>
      <p>$$V_{TH} = 9 \\times \\frac{22}{120 + 22} = 1.394\\text{ V} \\quad;\\quad R_{TH} = 120\\text{k} \\parallel 22\\text{k} = 18.59\\text{ k}\\Omega$$</p>
      <p>$$I_B = \\frac{1.394 - 0.7}{18.59\\text{k} + 101 \\times 0.39\\text{k}} = \\frac{0.694}{57.98\\text{k}} \\approx 11.97\\,\\mu\\text{A}$$</p>
      <p>$$I_{C1} = I_{C2} \\approx 1.20\\text{ mA} \\quad;\\quad V_{CE1} = V_{CE2} = 9 - 1.20(3 + 0.39) \\approx 4.93\\text{ V} > 0.2\\text{ V}$$</p>
      <p>Cả hai BJT làm việc ở vùng <strong>Active</strong>. Tụ $C_C$ là tụ nối tầng giúp cách ly chế độ DC giữa tầng 1 và tầng 2 trong khi truyền tín hiệu AC sang tầng 2.</p>
      <p><strong>b. Phân tích AC ($g_m = \\frac{1.20\\text{ mA}}{25\\text{ mV}} = 48\\text{ mS}$, $r_\\pi = \\frac{100}{48\\text{ mS}} = 2.08\\text{ k}\\Omega$):</strong></p>
      <ul>
        <li><strong>Tổng trở vào $Z_{in}$:</strong> $Z_{in} = R_1 \\parallel R_2 \\parallel r_{\\pi 1} = 18.59\\text{k} \\parallel 2.08\\text{k} \\approx 1.87\\text{ k}\\Omega$.</li>
        <li><strong>Trở kháng vào tầng 2:</strong> $R_{ib2} = r_{\\pi 2} + (\\beta+1)R_{e2} = 2.08\\text{k} + 101(0.12\\text{k}) = 14.20\\text{ k}\\Omega \\implies Z_{in2} = 18.59\\text{k} \\parallel 14.20\\text{k} = 8.05\\text{ k}\\Omega$.</li>
        <li><strong>Độ lợi dòng $A_i = i_L / i_{in}$</strong> (chia dòng liên tiếp qua các nhánh):
        <br>• $i_{b1} / i_{in} = \\frac{R_S \\parallel R_{TH1}}{(R_S \\parallel R_{TH1}) + r_{\\pi 1}} = \\frac{6.50}{6.50 + 2.08} = 0.758$
        <br>• $i_{c1} = \\beta_1 i_{b1} = 100 i_{b1}$, chia dòng vào $R_{ib2}$: $i_{b2} = -i_{c1} \\frac{R_{c1} \\parallel R_{TH2}}{(R_{c1} \\parallel R_{TH2}) + R_{ib2}} = -100 i_{b1} \\frac{2.58}{2.58 + 14.20} = -15.38 i_{b1}$
        <br>• $i_L = -\\beta_2 i_{b2} \\frac{R_{c2}}{R_{c2} + R_L} = -100 i_{b2} \\frac{3000}{3100} = -96.77 i_{b2}$
        <br>$$\\implies A_i = 0.758 \\times (-15.38) \\times (-96.77) \\approx +1128\\text{ (A/A)}$$</li>
      </ul>
    `
  },

  // ==================== CHƯƠNG 6: KHUẾCH ĐẠI THUẬT TOÁN (OP-AMP) ====================
  {
    id: 'E6_01', ch: 6, level: 'Cơ bản', source: 'Slide Chương 6 — Op-Amp Đảo & Không đảo',
    title: 'Thiết kế mạch Khuếch đại Đảo & Không đảo có ràng buộc $R_{in}$',
    prompt: 'Sử dụng Op-Amp lý tưởng cấp nguồn $\\pm 15\\text{ V}$:<br>a. Thiết kế mạch khuếch đại đảo (Inverting) có độ lợi $A_v = -10\\text{ V/V}$ và điện trở vào $R_{in} = 10\\text{ k}\\Omega$. Nếu $v_i = 0.5\\sin\\omega t\\text{ (V)}$, tìm biểu thức $v_o(t)$ và dòng qua các điện trở.<br>b. Thiết kế mạch khuếch đại không đảo (Non-inverting) có độ lợi $A_v = +5\\text{ V/V}$ với $R_1 = 2\\text{ k}\\Omega$. Tính $v_o$ lớn nhất trước khi bão hòa (giả sử $|V_{\\text{sat}}| = 13.5\\text{ V}$) và $v_{i,\\max}$ tương ứng.',
    hints: [
      'Mạch đảo: $R_{in} = R_1$ và $A_v = -R_2/R_1$.',
      'Mạch không đảo: $A_v = 1 + R_2/R_1$.'
    ],
    solution: `
      <p><strong>a. Mạch khuếch đại đảo:</strong></p>
      <ul>
        <li>Chọn $R_1 = R_{in} = 10\\text{ k}\\Omega$.</li>
        <li>Từ $A_v = -\\frac{R_2}{R_1} = -10 \\implies R_2 = 10 \\times 10\\text{ k}\\Omega = 100\\text{ k}\\Omega$.</li>
        <li>$v_o(t) = -10 \\times 0.5\\sin\\omega t = -5\\sin\\omega t\\text{ (V)}$ (ngược pha $180^\\circ$).</li>
        <li>Dòng qua $R_1$ và $R_2$ bằng nhau (do $i_- = 0$): $i(t) = \\frac{v_i(t)}{R_1} = 50\\sin\\omega t\\;(\\mu\\text{A})$.</li>
      </ul>
      <p><strong>b. Mạch khuếch đại không đảo:</strong></p>
      <ul>
        <li>Từ $A_v = 1 + \\frac{R_2}{R_1} = 5 \\implies \\frac{R_2}{R_1} = 4 \\implies R_2 = 4 \\times 2\\text{ k}\\Omega = 8\\text{ k}\\Omega$.</li>
        <li>Ngõ ra chưa bão hòa khi $|v_o| \\le 13.5\\text{ V} \\implies |v_i|_{\\max} = \\frac{13.5}{5} = 2.7\\text{ V}$.</li>
      </ul>
    `
  },
  {
    id: 'E6_02', ch: 6, level: 'Trung bình', source: 'Slide Chương 6 — Weighted Summer',
    title: 'Thiết kế mạch Cộng có trọng số (Weighted Summer)',
    prompt: 'Thiết kế một mạch Op-Amp cộng đảo (Weighted Summer) thực hiện phép toán:<br>$$v_o = -(2v_1 + 4v_2 + 0.5v_3)$$<br>biết điện trở hồi tiếp $R_f = 20\\text{ k}\\Omega$.<br>a. Tính các điện trở $R_1, R_2, R_3$ tương ứng cho 3 ngõ vào.<br>b. Nếu $v_1 = 1\\text{ V}, v_2 = -0.5\\text{ V}, v_3 = 4\\text{ V}$, tính $v_o$ và tổng dòng chạy qua $R_f$.',
    hints: [
      'Công thức tổng quát: $v_o = -\\left(\\frac{R_f}{R_1}v_1 + \\frac{R_f}{R_2}v_2 + \\frac{R_f}{R_3}v_3\\right)$.',
      'Chân $(-)$ là đất ảo ($v_- = 0$) nên dòng qua $R_f$ là $i_f = -v_o / R_f$.'
    ],
    solution: `
      <p><strong>a. Tính các điện trở ngõ vào ($R_f = 20\\text{ k}\\Omega$):</strong></p>
      <ul>
        <li>$\\frac{R_f}{R_1} = 2 \\implies R_1 = \\frac{20\\text{k}}{2} = 10\\text{ k}\\Omega$</li>
        <li>$\\frac{R_f}{R_2} = 4 \\implies R_2 = \\frac{20\\text{k}}{4} = 5\\text{ k}\\Omega$</li>
        <li>$\\frac{R_f}{R_3} = 0.5 \\implies R_3 = \\frac{20\\text{k}}{0.5} = 40\\text{ k}\\Omega$</li>
      </ul>
      <p><strong>b. Tính $v_o$ và dòng $i_f$:</strong></p>
      <p>$$v_o = -(2(1) + 4(-0.5) + 0.5(4)) = -(2 - 2 + 2) = -2.0\\text{ V}$$</p>
      <p>$$i_f = \\frac{v_- - v_o}{R_f} = \\frac{0 - (-2.0)}{20\\text{ k}\\Omega} = +0.1\\text{ mA} = 100\\,\\mu\\text{A}$$</p>
    `
  },
  {
    id: 'E6_03', ch: 6, level: 'Trung bình', source: 'Slide Chương 6 — Difference Amplifier',
    title: 'Phân tích & Thiết kế mạch Khuếch đại Hiệu (Difference Amplifier)',
    prompt: 'Cho mạch khuếch đại hiệu dùng 1 Op-Amp lý tưởng: $v_1$ đưa qua $R_1$ vào cực $(-)$ có hồi tiếp $R_2$; $v_2$ đưa qua $R_3$ vào cực $(+)$ có điện trở $R_4$ xuống đất.<br>a. Chứng minh công thức ngõ ra $v_o$ theo $v_1, v_2$ bằng nguyên lý chồng chất (Superposition).<br>b. Tìm điều kiện của $R_1, R_2, R_3, R_4$ để mạch triệt tiêu hoàn toàn tín hiệu đồng pha ($A_{cm} = 0$).<br>c. Thiết kế mạch cho $v_o = 5(v_2 - v_1)$ với điện trở vào vi sai $R_{id} = 20\\text{ k}\\Omega$.',
    hints: [
      'Cho $v_2 = 0$: mạch thành khuếch đại đảo $v_{o1} = -(R_2/R_1)v_1$.',
      'Cho $v_1 = 0$: mạch thành khuếch đại không đảo với cầu chia áp $R_3, R_4$ ở chân $(+)$.',
      'Điện trở vào vi sai $R_{id} = R_1 + R_3 = 2R_1$ (khi chọn đối xứng $R_3 = R_1, R_4 = R_2$).'
    ],
    solution: `
      <p><strong>a. Chứng minh bằng nguyên lý chồng chất:</strong></p>
      <ul>
        <li>Khi $v_2 = 0$: $v_+ = 0 \\implies v_{o1} = -\\frac{R_2}{R_1}v_1$.</li>
        <li>Khi $v_1 = 0$: $v_+ = v_2\\frac{R_4}{R_3+R_4} \\implies v_{o2} = \\left(1 + \\frac{R_2}{R_1}\\right)\\frac{R_4}{R_3+R_4}v_2$.</li>
        <li>Tổng hợp: $$v_o = \\left(\\frac{R_1+R_2}{R_1}\\right)\\left(\\frac{R_4}{R_3+R_4}\\right)v_2 - \\frac{R_2}{R_1}v_1$$</li>
      </ul>
      <p><strong>b. Điều kiện triệt tiêu đồng pha ($v_1 = v_2 \\Rightarrow v_o = 0$):</strong></p>
      <p>$$\\frac{R_4}{R_3} = \\frac{R_2}{R_1} \\implies v_o = \\frac{R_2}{R_1}(v_2 - v_1)$$</p>
      <p><strong>c. Thiết kế $v_o = 5(v_2 - v_1)$ với $R_{id} = 20\\text{ k}\\Omega$:</strong></p>
      <p>Chọn đối xứng $R_1 = R_3$ và $R_2 = R_4$: từ $R_{id} = 2R_1 = 20\\text{ k}\\Omega \\implies R_1 = R_3 = 10\\text{ k}\\Omega$; và $R_2 = R_4 = 5 R_1 = 50\\text{ k}\\Omega$.</p>
    `
  },
  {
    id: 'E6_04', ch: 6, level: 'Trung bình', source: 'Slide Chương 6 — Integrator & Differentiator',
    title: 'Mạch Tích phân & Vi phân Op-Amp với sóng vuông / sóng sin',
    prompt: '1. Cho mạch tích phân đảo (Inverting Integrator) có $R = 10\\text{ k}\\Omega$, $C = 0.01\\,\\mu\\text{F}$. Đưa vào ngõ vào sóng sin $v_i(t) = 2\\sin(2\\pi f t)\\text{ (V)}$ với $f = 1\\text{ kHz}$. Tính biểu thức $v_o(t)$ và độ lợi biên độ $|v_o/v_i|$ ở tần số này.<br>2. Nếu thay bằng mạch vi phân đảo (Inverting Differentiator) cùng $R = 10\\text{ k}\\Omega, C = 0.01\\,\\mu\\text{F}$ và đưa vào sóng tam giác đối xứng biên độ $\\pm 2\\text{ V}$, tần số $1\\text{ kHz}$, hãy tính biên độ sóng vuông ngõ ra.',
    hints: [
      'Hằng số thời gian $RC = 10^4 \\times 10^{-8} = 10^{-4}\\text{ s} = 0.1\\text{ ms}$.',
      'Với sóng tam giác $\\pm 2\\text{ V}$ tần số $1\\text{ kHz}$ ($T = 1\\text{ ms}$), độ dốc $|dv_i/dt| = \\frac{\\Delta V}{T/2} = \\frac{4\\text{ V}}{0.5\\text{ ms}} = 8000\\text{ V/s}$!'
    ],
    solution: `
      <p><strong>1. Mạch Tích phân đảo ($RC = 10\\text{k} \\times 0.01\\,\\mu\\text{F} = 10^{-4}\\text{ s}$):</strong></p>
      <p>$$v_o(t) = -\\frac{1}{RC}\\int 2\\sin(\\omega t)\\,dt = \\frac{2}{\\omega RC}\\cos(\\omega t)$$</p>
      <p>Với $f = 1\\text{ kHz} \\implies \\omega = 2\\pi(1000) \\approx 6283.2\\text{ rad/s}$, $\\omega RC = 0.6283$:</p>
      <p>$$v_o(t) = \\frac{2}{0.6283}\\cos(2\\pi\\cdot 1000 t) \\approx 3.18\\cos(2000\\pi t)\\text{ (V)} \\quad;\\quad |A_v| = \\frac{1}{\\omega RC} \\approx 1.59$$</p>
      <p><strong>2. Mạch Vi phân đảo với sóng tam giác $\\pm 2\\text{ V}, f = 1\\text{ kHz}$ ($T = 1\\text{ ms}$):</strong></p>
      <ul>
        <li>Nửa chu kỳ tăng ($0 \\to 0.5\\text{ ms}$): $\\frac{dv_i}{dt} = +\\frac{2 - (-2)}{0.5\\text{ ms}} = +8000\\text{ V/s} \\implies v_o = -RC\\frac{dv_i}{dt} = -10^{-4}(8000) = -0.8\\text{ V}$.</li>
        <li>Nửa chu kỳ giảm ($0.5 \\to 1\\text{ ms}$): $\\frac{dv_i}{dt} = -8000\\text{ V/s} \\implies v_o = +0.8\\text{ V}$.</li>
      </ul>
      <p>Vậy ngõ ra là <strong>sóng vuông biên độ $\\pm 0.8\\text{ V}$</strong> (tức $1.6\\text{ V}_{pp}$) cùng tần số $1\\text{ kHz}$!</p>
    `
  }
];
