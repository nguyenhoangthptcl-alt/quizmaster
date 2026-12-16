/* ============================================================================
   KHO HÌNH VẼ & SƠ ĐỒ KĨ THUẬT SÁCH GIÁO KHOA (BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
   - Phục vụ AI Tạo Quiz, Soạn đề theo Ma trận (xuất Word .docx), Phòng thi & Giao bài.
   - Hình vẽ thiết kế chuẩn bản vẽ/sơ đồ SGK: nền sáng rõ nét, kí hiệu trung tính
     (1), (2), (3)... hoặc R1, R2, x1, x2... để dùng làm DỮ KIỆN ra câu hỏi (không lộ đáp án).
   ============================================================================ */
(function (root) {
  const DEFS = `<defs>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#0f172a"/></marker>
    <marker id="arb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#1d4ed8"/></marker>
    <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/></marker>
  </defs>`;

  const wrap = (w, h, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="font-family:'Segoe UI',Arial,sans-serif">` +
    DEFS + `<rect width="${w}" height="${h}" rx="10" fill="#ffffff"/>` + body + `</svg>`;

  const FIGURES = [
    /* ==================== CÔNG NGHỆ 10 - THIẾT KẾ VÀ CÔNG NGHỆ (KNTT) ==================== */
    {
      id: 'cn10_b2_he_thong_kt',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [2],
      keywords: ['hệ thống kĩ thuật', 'đầu vào', 'bộ phận xử lí', 'đầu ra', 'mạch kín', 'mạch hở', 'phản hồi'],
      label: 'CN10 - Bài 2: Sơ đồ cấu trúc hệ thống kĩ thuật (Hình 2.2/2.3 SGK KNTT)',
      caption: 'Hình minh họa cấu trúc hệ thống kĩ thuật (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Sơ đồ khối cấu trúc hệ thống kĩ thuật gồm 3 khối chính nối tiếp từ trái sang phải: Khối (1) ở bên trái -> mũi tên vào Khối (2) ở giữa -> mũi tên sang Khối (3) ở bên phải. Từ đầu ra của Khối (3) có một đường mũi tên đứt nét (4) vòng bên dưới quay ngược về đầu vào của hệ thống (đường tín hiệu phản hồi/hồi tiếp của hệ thống mạch kín). Trong đó: (1) là Đầu vào, (2) là Bộ phận xử lí, (3) là Đầu ra, (4) là Đường hồi tiếp/tín hiệu phản hồi.',
      svg: wrap(520, 210, `
        <rect x="35" y="52" width="115" height="60" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="92" y="88" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e3a8a">(1)</text>
        <line x1="150" y1="82" x2="198" y2="82" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
        <rect x="202" y="52" width="120" height="60" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
        <text x="262" y="88" text-anchor="middle" font-size="18" font-weight="bold" fill="#78350f">(2)</text>
        <line x1="322" y1="82" x2="370" y2="82" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
        <rect x="374" y="52" width="115" height="60" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
        <text x="431" y="88" text-anchor="middle" font-size="18" font-weight="bold" fill="#065f46">(3)</text>
        <path d="M431,112 L431,162 L92,162 L92,116" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#arr)"/>
        <rect x="222" y="147" width="80" height="28" rx="6" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/>
        <text x="262" y="166" text-anchor="middle" font-size="15" font-weight="bold" fill="#be123c">(4)</text>
      `)
    },
    {
      id: 'cn10_b6_cmcn',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [6, 4],
      keywords: ['cách mạng công nghiệp', 'cmcn', 'hơi nước', 'điện năng', 'máy tính', 'công nghệ số'],
      label: 'CN10 - Bài 6: Tiến trình 4 cuộc Cách mạng công nghiệp (SGK KNTT)',
      caption: 'Sơ đồ tiến trình các cuộc Cách mạng công nghiệp (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Sơ đồ trục thời gian ngang gồm 4 giai đoạn nối tiếp từ trái sang phải: Giai đoạn (1) ghi mốc "Cuối thế kỉ XVIII"; Giai đoạn (2) ghi mốc "Cuối thế kỉ XIX"; Giai đoạn (3) ghi mốc "Những năm 70 TK XX"; Giai đoạn (4) ghi mốc "Đầu thế kỉ XXI". Mỗi giai đoạn tương ứng với CMCN lần thứ nhất (động cơ hơi nước, cơ giới hóa), lần thứ hai (điện năng, sản xuất hàng loạt), lần thứ ba (máy tính, tự động hóa), lần thứ tư (AI, IoT, Big Data, công nghệ số).',
      svg: wrap(520, 200, `
        <line x1="25" y1="105" x2="495" y2="105" stroke="#1e293b" stroke-width="3" marker-end="url(#ar)"/>
        <g transform="translate(35,35)">
          <rect x="0" y="0" width="98" height="52" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
          <text x="49" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#0f172a">(1)</text>
          <text x="49" y="43" text-anchor="middle" font-size="11" fill="#475569">Cuối TK XVIII</text>
          <circle cx="49" cy="70" r="6" fill="#1d4ed8"/>
        </g>
        <g transform="translate(150,35)">
          <rect x="0" y="0" width="98" height="52" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
          <text x="49" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e3a8a">(2)</text>
          <text x="49" y="43" text-anchor="middle" font-size="11" fill="#1e40af">Cuối TK XIX</text>
          <circle cx="49" cy="70" r="6" fill="#1d4ed8"/>
        </g>
        <g transform="translate(265,35)">
          <rect x="0" y="0" width="102" height="52" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="51" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#78350f">(3)</text>
          <text x="51" y="43" text-anchor="middle" font-size="10.5" fill="#92400e">Thập niên 1970</text>
          <circle cx="51" cy="70" r="6" fill="#b45309"/>
        </g>
        <g transform="translate(384,35)">
          <rect x="0" y="0" width="98" height="52" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
          <text x="49" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#065f46">(4)</text>
          <text x="49" y="43" text-anchor="middle" font-size="11" fill="#065f46">Đầu TK XXI</text>
          <circle cx="49" cy="70" r="6" fill="#047857"/>
        </g>
        <text x="260" y="152" text-anchor="middle" font-size="12.5" font-style="italic" fill="#334155">Tiến trình lịch sử các cuộc Cách mạng công nghiệp</text>
      `)
    },
    {
      id: 'cn10_b8_kho_giay',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [8],
      keywords: ['khổ giấy', 'a0', 'a1', 'a2', 'a3', 'a4', 'tcvn 7285', 'khung tên'],
      label: 'CN10 - Bài 8: Cách chia các khổ giấy chính từ khổ A0 (Hình 8.2 SGK KNTT)',
      caption: 'Hình chia các khổ giấy chính từ khổ giấy A0 (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Hình chữ nhật lớn biểu diễn tờ giấy khổ A0 (cạnh dài nằm ngang 1189 mm, cạnh đứng 841 mm) được chia đôi liên tiếp: Nửa bên trái chiếm 1/2 tờ A0 ghi kí hiệu (1); nửa bên phải được chia đôi theo chiều ngang thì phần nửa trên (bằng 1/4 tờ A0) ghi kí hiệu (2); phần dưới tiếp tục chia đôi theo chiều dọc thì phần bên trái (bằng 1/8 tờ A0) ghi kí hiệu (3); phần góc dưới phải chia đôi tiếp thành hai ô nhỏ (mỗi ô bằng 1/16 tờ A0) ghi kí hiệu (4). Theo TCVN 7285:2003: (1) là A1 (841x594), (2) là A2 (594x420), (3) là A3 (420x297), (4) là A4 (297x210).',
      svg: wrap(500, 260, `
        <rect x="90" y="26" width="320" height="200" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="250" y1="26" x2="250" y2="226" stroke="#0f172a" stroke-width="2"/>
        <line x1="250" y1="126" x2="410" y2="126" stroke="#0f172a" stroke-width="2"/>
        <line x1="330" y1="126" x2="330" y2="226" stroke="#0f172a" stroke-width="2"/>
        <line x1="330" y1="176" x2="410" y2="176" stroke="#0f172a" stroke-width="2"/>
        <text x="170" y="132" text-anchor="middle" font-size="20" font-weight="bold" fill="#1d4ed8">(1)</text>
        <text x="330" y="82" text-anchor="middle" font-size="18" font-weight="bold" fill="#047857">(2)</text>
        <text x="290" y="182" text-anchor="middle" font-size="17" font-weight="bold" fill="#b45309">(3)</text>
        <text x="370" y="157" text-anchor="middle" font-size="15" font-weight="bold" fill="#be123c">(4)</text>
        <text x="370" y="207" text-anchor="middle" font-size="15" font-weight="bold" fill="#be123c">(4)</text>
        <line x1="90" y1="242" x2="410" y2="242" stroke="#334155" stroke-width="1.2" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text x="250" y="255" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">1189 (A0)</text>
        <line x1="68" y1="26" x2="68" y2="226" stroke="#334155" stroke-width="1.2" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text x="42" y="130" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">841</text>
      `)
    },
    {
      id: 'cn10_b8_net_ve',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [8],
      keywords: ['nét vẽ', 'liền đậm', 'liền mảnh', 'đứt mảnh', 'gạch chấm mảnh', 'ghi kích thước', 'tcvn 8-24'],
      label: 'CN10 - Bài 8: Các loại nét vẽ và ghi kích thước trên bản vẽ kĩ thuật (SGK KNTT)',
      caption: 'Ứng dụng các loại nét vẽ trên bản vẽ kĩ thuật (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Bản vẽ hình chiếu của một tấm kim loại hình chữ nhật có lỗ tròn ở tâm và rãnh khuất, có 4 mũi tên chú thích chỉ vào 4 loại nét vẽ: (1) chỉ vào đường bao ngoài vẽ bằng nét liền đậm; (2) chỉ vào hai đường thẳng đứng bên trong biểu diễn cạnh khuất vẽ bằng nét đứt mảnh; (3) chỉ vào đường tâm đi qua tâm lỗ tròn vẽ bằng nét gạch dài chấm mảnh; (4) chỉ vào đường kích thước và đường gióng vẽ bằng nét liền mảnh (có ghi kích thước 80 và Ø24).',
      svg: wrap(500, 240, `
        <rect x="130" y="48" width="220" height="120" fill="#ffffff" stroke="#0f172a" stroke-width="3.2"/>
        <circle cx="240" cy="108" r="32" fill="none" stroke="#0f172a" stroke-width="3.2"/>
        <line x1="175" y1="48" x2="175" y2="168" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="7,5"/>
        <line x1="305" y1="48" x2="305" y2="168" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="7,5"/>
        <line x1="112" y1="108" x2="368" y2="108" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="16,4,3,4"/>
        <line x1="240" y1="32" x2="240" y2="184" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="16,4,3,4"/>
        <line x1="130" y1="168" x2="130" y2="206" stroke="#334155" stroke-width="1"/>
        <line x1="350" y1="168" x2="350" y2="206" stroke="#334155" stroke-width="1"/>
        <line x1="132" y1="198" x2="348" y2="198" stroke="#334155" stroke-width="1.1" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text x="240" y="193" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">80</text>
        <line x1="70" y1="36" x2="128" y2="56" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/>
        <text x="52" y="38" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(1)</text>
        <line x1="72" y1="145" x2="173" y2="132" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/>
        <text x="52" y="150" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(2)</text>
        <line x1="425" y1="74" x2="362" y2="106" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/>
        <text x="444" y="76" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(3)</text>
        <line x1="422" y1="205" x2="322" y2="199" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/>
        <text x="444" y="210" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(4)</text>
      `)
    },
    {
      id: 'cn10_b9_ppc_goc1',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [9],
      keywords: ['hình chiếu vuông góc', 'chiếu góc thứ nhất', 'hình chiếu đứng', 'hình chiếu bằng', 'hình chiếu cạnh', 'giá đỡ'],
      label: 'CN10 - Bài 9: Ba hình chiếu vuông góc theo phương pháp chiếu góc thứ nhất (SGK KNTT)',
      caption: 'Bố trí các hình chiếu vuông góc trên bản vẽ (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Bản vẽ gồm 3 hình chiếu vuông góc của vật thể khối chữ L theo phương pháp chiếu góc thứ nhất và hình không gian ở góc phải dưới: Hình (1) nằm ở góc trên bên trái có dạng chữ L; Hình (2) đặt ngay phía dưới Hình (1) có cùng chiều dài với Hình (1); Hình (3) đặt ngay bên phải Hình (1) có cùng chiều cao với Hình (1). Theo chuẩn TCVN (PPCG1): (1) là Hình chiếu đứng (chiếu từ trước), (2) là Hình chiếu bằng (chiếu từ trên xuống), (3) là Hình chiếu cạnh (chiếu từ trái sang).',
      svg: wrap(500, 260, `
        <path d="M75,32 L115,32 L115,82 L175,82 L175,112 L75,112 Z" fill="#eff6ff" stroke="#0f172a" stroke-width="2.6"/>
        <text x="125" y="102" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(1)</text>
        <line x1="75" y1="112" x2="75" y2="148" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="115" y1="82" x2="115" y2="148" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="175" y1="112" x2="175" y2="148" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <rect x="75" y="148" width="100" height="65" fill="#ecfdf5" stroke="#0f172a" stroke-width="2.6"/>
        <line x1="115" y1="148" x2="115" y2="213" stroke="#0f172a" stroke-width="2.4"/>
        <text x="145" y="186" text-anchor="middle" font-size="15" font-weight="bold" fill="#047857">(2)</text>
        <line x1="115" y1="32" x2="230" y2="32" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="175" y1="82" x2="230" y2="82" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="175" y1="112" x2="230" y2="112" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <rect x="230" y="32" width="65" height="80" fill="#fef3c7" stroke="#0f172a" stroke-width="2.6"/>
        <line x1="230" y1="82" x2="295" y2="82" stroke="#0f172a" stroke-width="2.4"/>
        <text x="262" y="62" text-anchor="middle" font-size="15" font-weight="bold" fill="#b45309">(3)</text>
        <g transform="translate(345,130)">
          <polygon points="0,35 30,20 30,60 75,82 75,102 0,65" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <polygon points="0,35 35,18 65,33 30,50" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <polygon points="30,50 65,33 65,73 110,95 75,112 30,90" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <polygon points="0,35 30,50 30,90 75,112 75,126 0,88" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
          <polygon points="75,112 110,95 110,109 75,126" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <text x="55" y="10" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">Vật thể khối chữ L</text>
        </g>
      `)
    },
    {
      id: 'cn10_b10_hinh_cat',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [10],
      keywords: ['hình cắt', 'mặt cắt', 'bán phần', 'một nửa', 'toàn bộ', 'cục bộ'],
      label: 'CN10 - Bài 10: Hình cắt bán phần (một nửa) của chi tiết đối xứng (SGK KNTT)',
      caption: 'Hình biểu diễn chi tiết rỗng đối xứng (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Hình biểu diễn một chi tiết hình trụ bậc rỗng đối xứng qua đường trục tâm thẳng đứng (vẽ bằng nét gạch dài chấm mảnh): Nửa bên trái trục đối xứng kí hiệu (I) chỉ vẽ đường bao ngoài, không vẽ nét đứt bên trong; Nửa bên phải trục đối xứng kí hiệu (II) thể hiện lỗ trụ bậc bên trong và có các đường gạch gạch xiên 45° bằng nét liền mảnh (kí hiệu vật liệu kim loại trên mặt cắt). Đây là hình cắt bán phần (hình cắt một nửa), dùng cho vật thể đối xứng: (I) là phần hình chiếu, (II) là phần hình cắt.',
      svg: wrap(480, 240, `
        <defs><pattern id="hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="8" stroke="#334155" stroke-width="1.3"/></pattern></defs>
        <path d="M130,85 L165,85 L165,45 L240,45 L240,195 L130,195 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6"/>
        <path d="M240,45 L315,45 L315,85 L350,85 L350,195 L240,195 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6"/>
        <polygon points="275,45 315,45 315,85 350,85 350,195 292,195 292,125 275,125" fill="url(#hatch)" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="240" y1="125" x2="275" y2="125" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="240" y1="24" x2="240" y2="216" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="16,4,3,4"/>
        <text x="178" y="145" text-anchor="middle" font-size="17" font-weight="bold" fill="#1d4ed8">(I)</text>
        <text x="262" y="92" text-anchor="middle" font-size="16" font-weight="bold" fill="#be123c">(II)</text>
      `)
    },
    {
      id: 'cn10_b11_truc_do',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [11],
      keywords: ['hình chiếu trục đo', 'vuông góc đều', 'xiên góc cân', 'góc trục đo', 'hệ số biến dạng'],
      label: 'CN10 - Bài 11: Hai hệ trục đo thường dùng trong vẽ kĩ thuật (SGK KNTT)',
      caption: 'Hệ trục đo của hai loại hình chiếu trục đo (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Hình vẽ hai hệ trục đo đặt cạnh nhau: Hình (a) có trục O\'z\' thẳng đứng, hai trục O\'x\' và O\'y\' xiên xuống hai bên sao cho cả 3 góc trục đo đều bằng 120° (x\'O\'y\' = y\'O\'z\' = z\'O\'x\' = 120°); Hình (b) có trục O\'z\' thẳng đứng vuông góc 90° với trục O\'x\' nằm ngang (x\'O\'z\' = 90°), còn trục O\'y\' xiên góc 135° so với O\'x\' và O\'z\' (x\'O\'y\' = y\'O\'z\' = 135°). Trong đó Hình (a) là hệ trục hình chiếu trục đo vuông góc đều (p = q = r = 1); Hình (b) là hệ trục hình chiếu trục đo xiên góc cân (p = r = 1; q = 0,5).',
      svg: wrap(500, 235, `
        <g transform="translate(130,115)">
          <line x1="0" y1="0" x2="0" y2="-82" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <line x1="0" y1="0" x2="-72" y2="42" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <line x1="0" y1="0" x2="72" y2="42" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <text x="12" y="-76" font-size="14" font-weight="bold" fill="#0f172a">z'</text>
          <text x="-84" y="52" font-size="14" font-weight="bold" fill="#0f172a">x'</text>
          <text x="76" y="52" font-size="14" font-weight="bold" fill="#0f172a">y'</text>
          <text x="8" y="-2" font-size="13" font-weight="bold" fill="#334155">O'</text>
          <path d="M0,-26 A26,26 0 0,1 22.5,13" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
          <path d="M22.5,13 A26,26 0 0,1 -22.5,13" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
          <path d="M-22.5,13 A26,26 0 0,1 0,-26" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="30" y="-12" font-size="12" font-weight="bold" fill="#1d4ed8">120°</text>
          <text x="-52" y="-12" font-size="12" font-weight="bold" fill="#1d4ed8">120°</text>
          <text x="-14" y="42" font-size="12" font-weight="bold" fill="#1d4ed8">120°</text>
          <text x="0" y="95" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Hình (a)</text>
        </g>
        <line x1="255" y1="25" x2="255" y2="210" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,5"/>
        <g transform="translate(385,115)">
          <line x1="0" y1="0" x2="0" y2="-82" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <line x1="0" y1="0" x2="-82" y2="0" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <line x1="0" y1="0" x2="58" y2="58" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <text x="10" y="-76" font-size="14" font-weight="bold" fill="#0f172a">z'</text>
          <text x="-94" y="-6" font-size="14" font-weight="bold" fill="#0f172a">x'</text>
          <text x="64" y="66" font-size="14" font-weight="bold" fill="#0f172a">y'</text>
          <rect x="-16" y="-16" width="16" height="16" fill="none" stroke="#047857" stroke-width="1.5"/>
          <text x="-44" y="-22" font-size="12" font-weight="bold" fill="#047857">90°</text>
          <path d="M0,-24 A24,24 0 0,1 17,17" fill="none" stroke="#be123c" stroke-width="1.5"/>
          <path d="M17,17 A24,24 0 0,1 -24,0" fill="none" stroke="#be123c" stroke-width="1.5"/>
          <text x="26" y="-6" font-size="12" font-weight="bold" fill="#be123c">135°</text>
          <text x="-30" y="36" font-size="12" font-weight="bold" fill="#be123c">135°</text>
          <text x="-10" y="95" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Hình (b)</text>
        </g>
      `)
    },
    {
      id: 'cn10_b12_phoi_canh',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [12],
      keywords: ['hình chiếu phối cảnh', 'điểm tụ', 'đường chân trời', 'mặt tranh', 'xuyên tâm'],
      label: 'CN10 - Bài 12: Hình chiếu phối cảnh một điểm tụ (SGK KNTT)',
      caption: 'Phép dựng hình chiếu phối cảnh của vật thể (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Hình biểu diễn hình chiếu phối cảnh của một khối hộp chữ nhật: Có đường thẳng nằm ngang kí hiệu (1) đi ngang phía trên; trên đường (1) có một điểm hội tụ kí hiệu (2) mà tất cả các đường gióng theo chiều sâu từ các đỉnh mặt trước (3) của khối hộp đều hội tụ về điểm (2). Trong đó: (1) là đường chân trời (t-t), (2) là điểm tụ F\' (phối cảnh một điểm tụ do mặt trước song song với mặt tranh), (3) là mặt trước (hình chiếu đứng) của vật thể.',
      svg: wrap(500, 225, `
        <line x1="35" y1="55" x2="465" y2="55" stroke="#1d4ed8" stroke-width="2"/>
        <text x="65" y="45" font-size="14" font-weight="bold" fill="#1d4ed8">(1)</text>
        <circle cx="380" cy="55" r="5" fill="#dc2626"/>
        <text x="385" y="43" font-size="15" font-weight="bold" fill="#dc2626">(2)</text>
        <line x1="90" y1="110" x2="380" y2="55" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>
        <line x1="210" y1="110" x2="380" y2="55" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>
        <line x1="210" y1="185" x2="380" y2="55" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>
        <polygon points="90,110 210,110 268,91 168,91" fill="#f1f5f9" stroke="#0f172a" stroke-width="2.4"/>
        <polygon points="210,110 268,91 268,141 210,185" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="90" y="110" width="120" height="75" fill="#eff6ff" stroke="#0f172a" stroke-width="2.6"/>
        <text x="150" y="153" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e3a8a">(3)</text>
      `)
    },
    {
      id: 'cn10_b13_ren_truc',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [13],
      keywords: ['biểu diễn quy ước ren', 'ren ngoài', 'ren trục', 'ren lỗ', 'đỉnh ren', 'chân ren', 'giới hạn ren'],
      label: 'CN10 - Bài 13: Biểu diễn quy ước ren ngoài / ren trục (TCVN 5907:1995 - SGK KNTT)',
      caption: 'Biểu diễn quy ước chi tiết có ren nhìn thấy (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Bản vẽ biểu diễn quy ước một đoạn trục có ren ngoài (ren nhìn thấy) gồm hình chiếu đứng (bên trái) và hình chiếu cạnh (bên phải): (1) chỉ vào đường bao ngoài cùng vẽ bằng nét liền đậm (đường đỉnh ren); (2) chỉ vào đường song song phía trong vẽ bằng nét liền mảnh (đường chân ren); (3) chỉ vào vạch thẳng đứng ngăn cách phần có ren và phần trơn vẽ bằng nét liền đậm (đường giới hạn ren); (4) trên hình chiếu cạnh chỉ vào vòng tròn phía trong vẽ bằng nét liền mảnh bị hở khoảng 1/4 vòng (vẽ 3/4 vòng - vòng chân ren), bên ngoài là vòng đỉnh ren vẽ liền đậm cả vòng.',
      svg: wrap(500, 225, `
        <rect x="65" y="75" width="195" height="76" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
        <line x1="145" y1="75" x2="145" y2="151" stroke="#0f172a" stroke-width="3"/>
        <line x1="145" y1="86" x2="260" y2="86" stroke="#0f172a" stroke-width="1.3"/>
        <line x1="145" y1="140" x2="260" y2="140" stroke="#0f172a" stroke-width="1.3"/>
        <line x1="48" y1="113" x2="278" y2="113" stroke="#334155" stroke-width="1.1" stroke-dasharray="16,4,3,4"/>
        <g transform="translate(370,113)">
          <circle cx="0" cy="0" r="38" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
          <path d="M 27,0 A 27,27 0 1,1 0,-27" fill="none" stroke="#0f172a" stroke-width="1.3"/>
          <line x1="-50" y1="0" x2="50" y2="0" stroke="#334155" stroke-width="1.1" stroke-dasharray="14,3,3,3"/>
          <line x1="0" y1="-50" x2="0" y2="50" stroke="#334155" stroke-width="1.1" stroke-dasharray="14,3,3,3"/>
        </g>
        <line x1="215" y1="38" x2="215" y2="73" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/>
        <text x="215" y="31" text-anchor="middle" font-size="14" font-weight="bold" fill="#1d4ed8">(1)</text>
        <line x1="225" y1="185" x2="210" y2="142" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/>
        <text x="230" y="202" text-anchor="middle" font-size="14" font-weight="bold" fill="#1d4ed8">(2)</text>
        <line x1="115" y1="185" x2="143" y2="132" stroke="#be123c" stroke-width="1.5" marker-end="url(#arr)"/>
        <text x="110" y="202" text-anchor="middle" font-size="14" font-weight="bold" fill="#be123c">(3)</text>
        <line x1="442" y1="54" x2="389" y2="93" stroke="#047857" stroke-width="1.5" marker-end="url(#ar)"/>
        <text x="456" y="50" text-anchor="middle" font-size="14" font-weight="bold" fill="#047857">(4)</text>
      `)
    },
    {
      id: 'cn10_b15_mat_bang_nha',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [15],
      keywords: ['bản vẽ xây dựng', 'mặt bằng', 'kí hiệu quy ước', 'cửa đi', 'cửa sổ', 'cầu thang', 'tcvn 4614'],
      label: 'CN10 - Bài 15: Kí hiệu quy ước bộ phận ngôi nhà trên bản vẽ mặt bằng (SGK KNTT)',
      caption: 'Một số kí hiệu quy ước trên bản vẽ xây dựng (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Bốn ô minh họa 4 kí hiệu quy ước trên bản vẽ mặt bằng nhà ở theo TCVN 4614:1988: Ô (1) đoạn tường hở có một cánh thẳng kèm cung tròn 1/4 (cửa đi đơn một cánh); Ô (2) đoạn tường hở có hai cánh đối xứng kèm hai cung tròn 1/4 gặp nhau ở giữa (cửa đi hai cánh); Ô (3) đoạn tường có khung mảnh gồm các vạch song song nằm gọn trong bề dày tường không có cung mở (cửa sổ); Ô (4) khung hình chữ nhật chia nhiều bậc song song kèm mũi tên dài có vòng tròn ở chân chỉ hướng đi lên (cầu thang trên mặt bằng).',
      svg: wrap(500, 210, `
        <g transform="translate(20,25)">
          <rect x="0" y="0" width="108" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="10" y="95" width="22" height="10" fill="#334155"/><rect x="76" y="95" width="22" height="10" fill="#334155"/>
          <line x1="32" y1="95" x2="32" y2="51" stroke="#0f172a" stroke-width="2.2"/>
          <path d="M32,51 A44,44 0 0,1 76,95" fill="none" stroke="#0f172a" stroke-width="1.3"/>
          <text x="54" y="138" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(1)</text>
        </g>
        <g transform="translate(138,25)">
          <rect x="0" y="0" width="108" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="8" y="95" width="16" height="10" fill="#334155"/><rect x="84" y="95" width="16" height="10" fill="#334155"/>
          <line x1="24" y1="95" x2="24" y2="65" stroke="#0f172a" stroke-width="2"/>
          <line x1="84" y1="95" x2="84" y2="65" stroke="#0f172a" stroke-width="2"/>
          <path d="M24,65 A30,30 0 0,1 54,95" fill="none" stroke="#0f172a" stroke-width="1.3"/>
          <path d="M84,65 A30,30 0 0,0 54,95" fill="none" stroke="#0f172a" stroke-width="1.3"/>
          <text x="54" y="138" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(2)</text>
        </g>
        <g transform="translate(256,25)">
          <rect x="0" y="0" width="108" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="8" y="75" width="22" height="14" fill="#334155"/><rect x="78" y="75" width="22" height="14" fill="#334155"/>
          <rect x="30" y="75" width="48" height="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="30" y1="82" x2="78" y2="82" stroke="#0f172a" stroke-width="1.3"/>
          <text x="54" y="138" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(3)</text>
        </g>
        <g transform="translate(374,25)">
          <rect x="0" y="0" width="108" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="16" y="42" width="76" height="62" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="28" y1="42" x2="28" y2="104" stroke="#334155"/><line x1="40" y1="42" x2="40" y2="104" stroke="#334155"/>
          <line x1="52" y1="42" x2="52" y2="104" stroke="#334155"/><line x1="64" y1="42" x2="64" y2="104" stroke="#334155"/>
          <line x1="76" y1="42" x2="76" y2="104" stroke="#334155"/>
          <circle cx="22" cy="73" r="3" fill="#dc2626"/>
          <line x1="22" y1="73" x2="86" y2="73" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="54" y="138" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(4)</text>
        </g>
      `)
    },
    {
      id: 'cn10_b18_quy_trinh_tk',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [18, 17, 20],
      keywords: ['quy trình thiết kế kĩ thuật', '7 bước', 'nguyên mẫu', 'kiểm chứng', 'hồ sơ kĩ thuật'],
      label: 'CN10 - Bài 18: Sơ đồ 7 bước quy trình thiết kế kĩ thuật (Hình 18.2 SGK KNTT)',
      caption: 'Sơ đồ quy trình thiết kế kĩ thuật (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Sơ đồ khối quy trình thiết kế kĩ thuật gồm 7 bước nối tiếp nhau: Bước (1) Xác định vấn đề -> Bước (2) Tìm hiểu tổng quan -> Bước (3) Xác định yêu cầu -> Bước (4) [để trống tên, đánh dấu (?)] -> Bước (5) Xây dựng nguyên mẫu -> Bước (6) Kiểm chứng giải pháp -> Bước (7) Lập hồ sơ kĩ thuật. Từ khối (6) Kiểm chứng giải pháp có mũi tên phản hồi màu đỏ ghi "Chưa đạt" quay ngược về khối (4) (và khối 5), nếu "Đạt" mới sang khối (7). Khối (4) chính là bước "Đề xuất, đánh giá và lựa chọn giải pháp".',
      svg: wrap(520, 235, `
        <g font-size="11" font-weight="bold" text-anchor="middle">
          <rect x="18" y="34" width="108" height="44" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="72" y="53" fill="#1e3a8a">1. Xác định</text><text x="72" y="68" fill="#1e3a8a">vấn đề</text>
          <line x1="126" y1="56" x2="148" y2="56" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="150" y="34" width="108" height="44" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="204" y="53" fill="#1e3a8a">2. Tìm hiểu</text><text x="204" y="68" fill="#1e3a8a">tổng quan</text>
          <line x1="258" y1="56" x2="280" y2="56" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="282" y="34" width="108" height="44" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="336" y="53" fill="#1e3a8a">3. Xác định</text><text x="336" y="68" fill="#1e3a8a">yêu cầu</text>
          <path d="M390,56 L456,56 L456,118" fill="none" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="394" y="122" width="112" height="48" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
          <text x="450" y="151" font-size="15" fill="#92400e">Bước (4): (?)</text>
          <line x1="394" y1="146" x2="368" y2="146" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="256" y="122" width="110" height="48" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="311" y="143" fill="#1e3a8a">5. Xây dựng</text><text x="311" y="159" fill="#1e3a8a">nguyên mẫu</text>
          <line x1="256" y1="146" x2="232" y2="146" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="122" y="122" width="108" height="48" rx="7" fill="#fff1f2" stroke="#e11d48" stroke-width="1.8"/>
          <text x="176" y="143" fill="#9f1239">6. Kiểm chứng</text><text x="176" y="159" fill="#9f1239">giải pháp</text>
          <line x1="122" y1="146" x2="98" y2="146" stroke="#047857" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="14" y="122" width="82" height="48" rx="7" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
          <text x="55" y="143" fill="#065f46">7. Lập hồ</text><text x="55" y="159" fill="#065f46">sơ KT</text>
          <path d="M176,170 L176,205 L450,205 L450,174" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arr)"/>
          <text x="312" y="198" font-size="11" fill="#dc2626">Chưa đạt → điều chỉnh, lặp lại</text>
        </g>
      `)
    },
    {
      id: 'cn10_b16_cad_mod',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [16],
      keywords: ['autocad', 'cad', 'fillet', 'chamfer', 'offset', 'trim', 'lệnh hiệu chỉnh'],
      label: 'CN10 - Bài 16: Minh họa các lệnh hiệu chỉnh 2D trên phần mềm AutoCAD (SGK KNTT)',
      caption: 'Kết quả thực hiện các lệnh vẽ và hiệu chỉnh trên CAD (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Ba hình minh họa kết quả biến đổi từ một hình chữ nhật góc vuông ban đầu trong phần mềm AutoCAD: Hình (1) bốn góc vuông được bo tròn bằng cung tròn bán kính R (lệnh Fillet - phím tắt F); Hình (2) các góc vuông được vát thẳng chéo góc (lệnh Chamfer - phím tắt CHA); Hình (3) tạo thêm một đường bao hình chữ nhật song song đồng dạng cách đường bao gốc một khoảng d đều nhau (lệnh Offset - phím tắt O).',
      svg: wrap(510, 200, `
        <g transform="translate(22,30)">
          <rect x="12" y="20" width="116" height="82" rx="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>
          <text x="114" y="42" font-size="11.5" font-weight="bold" fill="#dc2626">R</text>
          <text x="70" y="138" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Hình (1)</text>
        </g>
        <g transform="translate(185,30)">
          <polygon points="32,20 108,20 128,40 128,82 108,102 32,102 12,82 12,40" fill="#fef3c7" stroke="#b45309" stroke-width="2.4"/>
          <text x="70" y="138" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Hình (2)</text>
        </g>
        <g transform="translate(348,30)">
          <rect x="8" y="16" width="124" height="90" fill="none" stroke="#047857" stroke-width="2.2"/>
          <rect x="24" y="32" width="92" height="58" fill="#ecfdf5" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,3"/>
          <text x="70" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#047857">d</text>
          <text x="70" y="138" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Hình (3)</text>
        </g>
      `)
    },
    {
      id: 'cn10_b20_6r',
      bookId: 'cn10', subject: 'Công nghệ', grade: 'Lớp 10', lessons: [20, 19, 5],
      keywords: ['6r', 'phát triển bền vững', 'nguyên tắc thiết kế', 'recycle', 'reduce', 'reuse', 'repair', 'rethink', 'refuse'],
      label: 'CN10 - Bài 20: Sơ đồ nguyên tắc phát triển bền vững 6R trong thiết kế kĩ thuật (SGK KNTT)',
      caption: 'Sơ đồ nguyên tắc 6R trong thiết kế bền vững (SGK Công nghệ 10 - KNTT)',
      aiDesc: 'Sơ đồ hình hoa 6 nhánh quanh tâm "Thiết kế bền vững (6R)": (1) Rethink (Suy nghĩ lại), (2) Refuse (Từ chối vật liệu độc hại/lãng phí), (3) Reduce (Tiết giảm vật liệu, năng lượng), (4) Reuse (Tái sử dụng), (5) Repair (Dễ sửa chữa, bảo trì), và nhánh thứ (6) đang để dấu "(?)" màu cam nổi bật. Theo SGK CN10 KNTT Bài 20: nhánh (6) còn lại của nguyên tắc 6R là Recycle (Tái chế).',
      svg: wrap(500, 225, `
        <circle cx="250" cy="112" r="42" fill="#ecfdf5" stroke="#047857" stroke-width="2.4"/>
        <text x="250" y="108" text-anchor="middle" font-size="13" font-weight="bold" fill="#065f46">Nguyên tắc</text>
        <text x="250" y="125" text-anchor="middle" font-size="15" font-weight="bold" fill="#047857">6R</text>
        ${[
          { x: 65, y: 32, t: '1. Rethink', s: '(Suy nghĩ lại)', c: '#eff6ff', b: '#1d4ed8' },
          { x: 335, y: 32, t: '2. Refuse', s: '(Từ chối)', c: '#eff6ff', b: '#1d4ed8' },
          { x: 25, y: 96, t: '3. Reduce', s: '(Tiết giảm)', c: '#eff6ff', b: '#1d4ed8' },
          { x: 375, y: 96, t: '4. Reuse', s: '(Tái sử dụng)', c: '#eff6ff', b: '#1d4ed8' },
          { x: 65, y: 160, t: '5. Repair', s: '(Sửa chữa)', c: '#eff6ff', b: '#1d4ed8' },
          { x: 335, y: 160, t: '6. (?)', s: 'Chữ R thứ 6', c: '#fef3c7', b: '#d97706' }
        ].map(n => `
          <rect x="${n.x}" y="${n.y}" width="102" height="40" rx="8" fill="${n.c}" stroke="${n.b}" stroke-width="2"/>
          <text x="${n.x + 51}" y="${n.y + 18}" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">${n.t}</text>
          <text x="${n.x + 51}" y="${n.y + 33}" text-anchor="middle" font-size="10.5" fill="#475569">${n.s}</text>
        `).join('')}
      `)
    },

    /* ==================== CÔNG NGHỆ 11 - CÔNG NGHỆ CƠ KHÍ (KNTT) ==================== */
    {
      id: 'cn11_b1_quy_trinh_ck',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [1, 9, 11],
      keywords: ['quy trình chế tạo cơ khí', '5 bước', 'chế tạo phôi', 'gia công', 'xử lí bề mặt', 'lắp ráp'],
      label: 'CN11 - Bài 1: Sơ đồ 5 bước quy trình chế tạo cơ khí (SGK KNTT)',
      caption: 'Sơ đồ các bước cơ bản trong quy trình chế tạo cơ khí (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ gồm 5 khối nối tiếp từ trái sang phải: Khối (1) "Đọc bản vẽ chi tiết" -> Khối (2) [đánh dấu (?)] -> Khối (3) "Gia công các chi tiết máy" -> Khối (4) "Xử lí và bảo vệ bề mặt" -> Khối (5) "Lắp ráp và kiểm tra chất lượng". Theo SGK Công nghệ 11 KNTT Bài 1: Khối (2) là "Chế tạo phôi" (bằng đúc, gia công áp lực, hàn/cắt), Khối (3) là bước quyết định tạo hình và độ chính xác chi tiết.',
      svg: wrap(520, 180, `
        <g font-size="11" font-weight="bold" text-anchor="middle">
          <rect x="12" y="55" width="88" height="62" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="56" y="81" fill="#1e3a8a">(1) Đọc bản</text><text x="56" y="98" fill="#1e3a8a">vẽ chi tiết</text>
          <line x1="100" y1="86" x2="114" y2="86" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="116" y="55" width="84" height="62" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="2.3"/>
          <text x="158" y="91" font-size="14" fill="#92400e">Bước (2): ?</text>
          <line x1="200" y1="86" x2="214" y2="86" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="216" y="55" width="90" height="62" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="261" y="81" fill="#1e3a8a">(3) Gia công</text><text x="261" y="98" fill="#1e3a8a">chi tiết máy</text>
          <line x1="306" y1="86" x2="320" y2="86" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="322" y="55" width="90" height="62" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="367" y="81" fill="#1e3a8a">(4) Xử lí &amp;</text><text x="367" y="98" fill="#1e3a8a">bảo vệ bề mặt</text>
          <line x1="412" y1="86" x2="426" y2="86" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
          <rect x="428" y="55" width="82" height="62" rx="7" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
          <text x="469" y="81" fill="#065f46">(5) Lắp ráp</text><text x="469" y="98" fill="#065f46">&amp; kiểm tra</text>
        </g>
      `)
    },
    {
      id: 'cn11_b4_fe_c',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [4, 3],
      keywords: ['gang', 'thép', 'hợp kim sắt', 'carbon', '2,14%', '4,3%'],
      label: 'CN11 - Bài 4: Biểu đồ phân loại hợp kim Sắt – Carbon theo %C (SGK KNTT)',
      caption: 'Phân loại hợp kim Fe – C theo hàm lượng Carbon (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Trục số biểu diễn hàm lượng Carbon (%C) trong hợp kim Sắt – Carbon (Fe – C) với các mốc: 0% -> mốc ranh giới 2,14% -> mốc 4,3%. Khoảng từ dưới 2,14% C được đánh dấu là Nhóm (I) (chia nhỏ tại các mốc 0,25% và 0,6% thành 3 phân nhóm a, b, c); khoảng từ 2,14% đến 4,3% C được đánh dấu là Nhóm (II). Theo SGK Công nghệ 11 KNTT Bài 4: Nhóm (I) là Thép (C ≤ 2,14%; dưới 0,25% là thép carbon thấp, 0,25–0,6% trung bình, trên 0,6% cao); Nhóm (II) là Gang (2,14% < C ≤ 4,3%).',
      svg: wrap(500, 195, `
        <rect x="50" y="65" width="210" height="48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <rect x="260" y="65" width="175" height="48" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <line x1="120" y1="65" x2="120" y2="113" stroke="#1d4ed8" stroke-dasharray="4,3"/>
        <line x1="188" y1="65" x2="188" y2="113" stroke="#1d4ed8" stroke-dasharray="4,3"/>
        <text x="155" y="52" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e3a8a">Nhóm (I)</text>
        <text x="347" y="52" text-anchor="middle" font-size="16" font-weight="bold" fill="#92400e">Nhóm (II)</text>
        <text x="85" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">(a)</text>
        <text x="154" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">(b)</text>
        <text x="224" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e40af">(c)</text>
        <line x1="35" y1="132" x2="475" y2="132" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
        <g font-size="12.5" font-weight="bold" fill="#0f172a" text-anchor="middle">
          <line x1="50" y1="126" x2="50" y2="138" stroke="#0f172a" stroke-width="2"/><text x="50" y="156">0</text>
          <line x1="120" y1="126" x2="120" y2="138" stroke="#0f172a" stroke-width="1.5"/><text x="120" y="156">0,25%</text>
          <line x1="188" y1="126" x2="188" y2="138" stroke="#0f172a" stroke-width="1.5"/><text x="188" y="156">0,6%</text>
          <line x1="260" y1="124" x2="260" y2="140" stroke="#dc2626" stroke-width="2.5"/><text x="260" y="156" fill="#dc2626">2,14%</text>
          <line x1="435" y1="124" x2="435" y2="140" stroke="#dc2626" stroke-width="2.5"/><text x="435" y="156" fill="#dc2626">4,3%</text>
          <text x="475" y="156">%C</text>
        </g>
      `)
    },
    {
      id: 'cn11_b8_tien_phay',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [7, 8],
      keywords: ['gia công cắt gọt', 'tiện', 'phay', 'khoan', 'chuyển động cắt', 'chạy dao'],
      label: 'CN11 - Bài 8: Sơ đồ chuyển động cắt khi Tiện và Phay (SGK KNTT)',
      caption: 'Chuyển động tạo hình trong gia công cắt gọt (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Hai hình minh họa hai phương pháp gia công cắt gọt phổ biến: Hình (a) Phôi hình trụ kẹp trên mâm cặp quay tròn với tốc độ n (chuyển động cắt chính), còn dao cắt đơn chuyển động tịnh tiến dọc Sd và ngang Sn (phương pháp Tiện); Hình (b) Dao cắt hình trụ nhiều lưỡi quay tròn quanh trục với tốc độ n (chuyển động cắt chính), còn phôi kẹp trên bàn máy chuyển động tịnh tiến theo mũi tên S (phương pháp Phay).',
      svg: wrap(510, 220, `
        <g transform="translate(25,30)">
          <rect x="0" y="35" width="28" height="75" fill="#475569" stroke="#0f172a" stroke-width="2"/>
          <rect x="28" y="50" width="135" height="45" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="120" y="56" width="43" height="33" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M72,36 C82,22 96,22 104,36" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arr)"/>
          <text x="88" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">n (phôi quay)</text>
          <polygon points="122,90 136,112 136,142 118,142 118,112" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
          <line x1="158" y1="126" x2="92" y2="126" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arb)"/>
          <text x="172" y="130" font-size="12" font-weight="bold" fill="#1d4ed8">Sd</text>
          <text x="100" y="172" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Hình (a)</text>
        </g>
        <line x1="255" y1="20" x2="255" y2="200" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,5"/>
        <g transform="translate(285,30)">
          <circle cx="95" cy="58" r="28" fill="#fde68a" stroke="#92400e" stroke-width="2.2"/>
          <circle cx="95" cy="58" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M76,22 C92,10 112,12 122,26" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arr)"/>
          <text x="100" y="12" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">n (dao quay)</text>
          <rect x="22" y="86" width="150" height="36" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <line x1="42" y1="104" x2="146" y2="104" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arb)"/>
          <text x="95" y="138" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">S (phôi tịnh tiến)</text>
          <text x="95" y="172" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Hình (b)</text>
        </g>
      `)
    },
    {
      id: 'cn11_b15_he_thong_ckdl',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [15],
      keywords: ['cơ khí động lực', 'nguồn động lực', 'hệ thống truyền lực', 'máy công tác'],
      label: 'CN11 - Bài 15: Sơ đồ khối hệ thống cơ khí động lực (SGK KNTT)',
      caption: 'Cấu trúc chung của hệ thống cơ khí động lực (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ khối cấu trúc hệ thống cơ khí động lực gồm 3 khối nối tiếp từ trái sang phải: Khối (1) -> Khối (2) -> Khối (3). Theo SGK Công nghệ 11 KNTT Bài 15: (1) là Nguồn động lực (động cơ đốt trong, động cơ điện, tua bin), (2) là Hệ thống truyền lực (cơ khí, thủy lực...), (3) là Máy công tác (bánh xe ô tô, chân vịt tàu thủy, cánh quạt máy bay...).',
      svg: wrap(500, 175, `
        <rect x="28" y="55" width="128" height="62" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="92" y="92" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e3a8a">Khối (1)</text>
        <line x1="156" y1="86" x2="184" y2="86" stroke="#0f172a" stroke-width="2.4" marker-end="url(#ar)"/>
        <rect x="188" y="55" width="128" height="62" rx="9" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
        <text x="252" y="92" text-anchor="middle" font-size="18" font-weight="bold" fill="#78350f">Khối (2)</text>
        <line x1="316" y1="86" x2="344" y2="86" stroke="#0f172a" stroke-width="2.4" marker-end="url(#ar)"/>
        <rect x="348" y="55" width="128" height="62" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
        <text x="412" y="92" text-anchor="middle" font-size="18" font-weight="bold" fill="#065f46">Khối (3)</text>
      `)
    },
    {
      id: 'cn11_b18_thong_so_dc',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [18, 17],
      keywords: ['điểm chết trên', 'đct', 'đcd', 'hành trình', 'thể tích buồng cháy', 'thể tích công tác', 'tỉ số nén'],
      label: 'CN11 - Bài 18: Các điểm chết và thể tích xi lanh động cơ đốt trong (Hình 18.1 SGK KNTT)',
      caption: 'Các vị trí điểm chết và thể tích trong xi lanh động cơ (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ mặt cắt dọc xi lanh động cơ đốt trong có đường kính D, trục khuỷu bán kính quay R: Vạch ngang phía trên là ĐCT (điểm chết trên), vạch ngang phía dưới là ĐCD (điểm chết dưới), khoảng cách giữa ĐCT và ĐCD kí hiệu là S. Phần không gian phía trên ĐCT (giữa nắp máy và đỉnh pít tông ở ĐCT) tô màu vàng kí hiệu V1; phần không gian giới hạn giữa ĐCT và ĐCD tô màu xanh kí hiệu V2. Theo SGK CN11 Bài 18: V1 là thể tích buồng cháy Vc; V2 là thể tích công tác Vh = (π.D²/4).S; hành trình S = 2R; thể tích toàn phần Va = V1 + V2; tỉ số nén ε = (V1 + V2) / V1.',
      svg: wrap(480, 265, `
        <path d="M155,32 L275,32 L275,185 M155,32 L155,185" fill="none" stroke="#0f172a" stroke-width="3.2"/>
        <rect x="157" y="34" width="116" height="36" fill="#fef3c7"/>
        <rect x="157" y="70" width="116" height="80" fill="#dbeafe"/>
        <text x="215" y="57" text-anchor="middle" font-size="15" font-weight="bold" fill="#b45309">V₁</text>
        <text x="215" y="115" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">V₂</text>
        <rect x="158" y="150" width="114" height="30" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
        <line x1="145" y1="70" x2="345" y2="70" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
        <line x1="145" y1="150" x2="345" y2="150" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
        <text x="372" y="74" font-size="13" font-weight="bold" fill="#dc2626">ĐCT</text>
        <text x="372" y="154" font-size="13" font-weight="bold" fill="#dc2626">ĐCD</text>
        <line x1="322" y1="72" x2="322" y2="148" stroke="#0f172a" stroke-width="1.5" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text x="334" y="115" font-size="14" font-weight="bold" fill="#0f172a">S</text>
        <circle cx="215" cy="222" r="24" fill="none" stroke="#334155" stroke-width="1.8" stroke-dasharray="4,3"/>
        <circle cx="215" cy="222" r="3.5" fill="#0f172a"/>
        <line x1="215" y1="165" x2="215" y2="246" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="215" y1="222" x2="239" y2="222" stroke="#be123c" stroke-width="2" marker-end="url(#arr)"/>
        <text x="252" y="226" font-size="13" font-weight="bold" fill="#be123c">R</text>
        <line x1="157" y1="20" x2="273" y2="20" stroke="#0f172a" stroke-width="1.2" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text x="215" y="15" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">D</text>
      `)
    },
    {
      id: 'cn11_b18_4_ki',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [18],
      keywords: ['động cơ 4 kì', 'kì nạp', 'kì nén', 'kì nổ', 'kì thải', 'chu trình', 'xu páp', 'bu gi'],
      label: 'CN11 - Bài 18: Sơ đồ 4 kì làm việc của động cơ xăng 4 kì (Hình 18.2 SGK KNTT)',
      caption: 'Các hành trình trong một chu trình động cơ 4 kì (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Bốn hình (a), (b), (c), (d) biểu diễn 4 kì của động cơ xăng 4 kì (mỗi hình có xupap nạp bên trái, bugi ở giữa nắp máy, xupap thải bên phải): Hình (a) xupap nạp MỞ, xupap thải ĐÓNG, mũi tên pít tông đi xuống ↓ (Kì nạp); Hình (b) cả hai xupap ĐÓNG, pít tông đi lên ↑, cuối kì bugi phóng tia lửa (Kì nén); Hình (c) cả hai xupap ĐÓNG, khí cháy giãn nở màu cam đỏ đẩy pít tông đi xuống ↓ sinh công (Kì cháy - giãn nở / kì nổ); Hình (d) xupap nạp ĐÓNG, xupap thải MỞ, pít tông đi lên ↑ đẩy khí thải ra ngoài (Kì thải).',
      svg: wrap(520, 240, `
        ${[
          { x: 18, lbl: 'Hình (a)', inOpen: true, exOpen: false, dir: 'down', fire: false, fill: '#dbeafe' },
          { x: 144, lbl: 'Hình (b)', inOpen: false, exOpen: false, dir: 'up', fire: 'spark', fill: '#e0e7ff' },
          { x: 270, lbl: 'Hình (c)', inOpen: false, exOpen: false, dir: 'down', fire: 'boom', fill: '#fed7aa' },
          { x: 396, lbl: 'Hình (d)', inOpen: false, exOpen: true, dir: 'up', fire: false, fill: '#e2e8f0' }
        ].map(p => `
          <g transform="translate(${p.x},24)">
            <rect x="20" y="28" width="68" height="106" fill="${p.fill}" stroke="#0f172a" stroke-width="2.3"/>
            <line x1="36" y1="12" x2="36" y2="${p.inOpen ? 40 : 28}" stroke="#1d4ed8" stroke-width="2.5"/>
            <line x1="28" y1="${p.inOpen ? 40 : 28}" x2="44" y2="${p.inOpen ? 40 : 28}" stroke="#1d4ed8" stroke-width="3"/>
            <line x1="72" y1="12" x2="72" y2="${p.exOpen ? 40 : 28}" stroke="#dc2626" stroke-width="2.5"/>
            <line x1="64" y1="${p.exOpen ? 40 : 28}" x2="80" y2="${p.exOpen ? 40 : 28}" stroke="#dc2626" stroke-width="3"/>
            <rect x="51" y="14" width="6" height="15" fill="#334155"/>
            ${p.fire === 'spark' ? '<polygon points="54,31 48,41 55,39 51,48 60,37 54,38" fill="#eab308"/>' : ''}
            ${p.fire === 'boom' ? '<circle cx="54" cy="46" r="14" fill="#f97316" opacity="0.65"/><circle cx="54" cy="46" r="7" fill="#ef4444"/>' : ''}
            <rect x="22" y="${p.dir === 'down' ? 92 : 66}" width="64" height="24" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="54" y1="${p.dir === 'down' ? 118 : 132}" x2="54" y2="${p.dir === 'down' ? 146 : 102}" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
            <circle cx="54" cy="162" r="15" fill="none" stroke="#475569" stroke-width="1.6"/>
            <text x="54" y="198" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">${p.lbl}</text>
          </g>
        `).join('')}
      `)
    },
    {
      id: 'cn11_b19_truc_khuyu',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [19],
      keywords: ['trục khuỷu thanh truyền', 'pít tông', 'thanh truyền', 'trục khuỷu', 'bánh đà', 'xéc măng'],
      label: 'CN11 - Bài 19: Các chi tiết chính của cơ cấu trục khuỷu thanh truyền (SGK KNTT)',
      caption: 'Sơ đồ cơ cấu trục khuỷu thanh truyền (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ cơ cấu trục khuỷu thanh truyền với các chi tiết đánh số từ (1) đến (5): (1) Pít tông chuyển động tịnh tiến trong xi lanh (phía đầu có các rãnh lắp xéc măng); (2) Chốt pít tông nối pít tông với đầu nhỏ thanh truyền; (3) Thanh truyền (nối pít tông và trục khuỷu); (4) Trục khuỷu quay tròn; (5) Bánh đà lắp ở đuôi trục khuỷu.',
      svg: wrap(480, 240, `
        <line x1="125" y1="22" x2="125" y2="118" stroke="#334155" stroke-width="3"/>
        <line x1="205" y1="22" x2="205" y2="118" stroke="#334155" stroke-width="3"/>
        <rect x="129" y="38" width="72" height="52" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="129" y1="47" x2="201" y2="47" stroke="#0f172a" stroke-width="2"/><line x1="129" y1="53" x2="201" y2="53" stroke="#0f172a" stroke-width="2"/>
        <circle cx="165" cy="68" r="6" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <line x1="165" y1="74" x2="188" y2="152" stroke="#b45309" stroke-width="8" stroke-linecap="round"/>
        <circle cx="165" cy="175" r="32" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5,4"/>
        <line x1="165" y1="175" x2="188" y2="152" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
        <circle cx="188" cy="152" r="7" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
        <line x1="165" y1="175" x2="325" y2="175" stroke="#0f172a" stroke-width="7"/>
        <ellipse cx="332" cy="175" rx="14" ry="44" fill="#94a3b8" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="72" y1="52" x2="127" y2="52" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/><text x="55" y="57" font-size="14" font-weight="bold" fill="#1d4ed8">(1)</text>
        <line x1="255" y1="68" x2="173" y2="68" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/><text x="262" y="73" font-size="14" font-weight="bold" fill="#1d4ed8">(2)</text>
        <line x1="255" y1="116" x2="181" y2="116" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/><text x="262" y="121" font-size="14" font-weight="bold" fill="#1d4ed8">(3)</text>
        <line x1="255" y1="212" x2="235" y2="179" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/><text x="262" y="218" font-size="14" font-weight="bold" fill="#1d4ed8">(4)</text>
        <line x1="395" y1="145" x2="347" y2="160" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arb)"/><text x="404" y="148" font-size="14" font-weight="bold" fill="#1d4ed8">(5)</text>
      `)
    },
    {
      id: 'cn11_b20_lam_mat',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [20],
      keywords: ['hệ thống làm mát', 'van hằng nhiệt', 'két nước', 'bơm nước', 'tuần hoàn cưỡng bức', '80', '90'],
      label: 'CN11 - Bài 20: Sơ đồ hệ thống làm mát bằng nước tuần hoàn cưỡng bức (SGK KNTT)',
      caption: 'Sơ đồ nguyên lí hệ thống làm mát tuần hoàn cưỡng bức (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ vòng tuần hoàn nước làm mát động cơ: Nước nóng từ Áo nước động cơ đi lên bộ phận (1); từ (1) chia làm 2 đường: Đường tắt (nhánh nhỏ ở giữa) quay thẳng về bộ phận (4), và Đường ra bộ phận (2) đặt trước bộ phận (3) rồi mới về bộ phận (4) để đẩy ngược lại Áo nước động cơ. Theo SGK CN11 KNTT Bài 20: (1) là Van hằng nhiệt (dưới 80°C đóng đường ra két, cho nước đi tắt về bơm; trên 90°C mở hoàn toàn ra két), (2) là Két làm mát (két nước), (3) là Quạt gió, (4) là Bơm nước.',
      svg: wrap(510, 225, `
        <rect x="40" y="68" width="115" height="95" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="97" y="110" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#991b1b">Áo nước</text>
        <text x="97" y="128" text-anchor="middle" font-size="12" fill="#991b1b">Thân &amp; nắp máy</text>
        <path d="M97,68 L97,36 L210,36" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr)"/>
        <rect x="214" y="18" width="76" height="36" rx="7" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
        <text x="252" y="41" text-anchor="middle" font-size="15" font-weight="bold" fill="#92400e">(1)</text>
        <line x1="252" y1="54" x2="252" y2="160" stroke="#f97316" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arr)"/>
        <text x="218" y="110" font-size="10.5" fill="#9a3412">Đường tắt</text>
        <path d="M290,36 L402,36 L402,62" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr)"/>
        <rect x="366" y="66" width="72" height="92" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="402" y="118" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e3a8a">(2)</text>
        <ellipse cx="468" cy="112" rx="10" ry="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
        <text x="468" y="168" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">(3)</text>
        <path d="M402,158 L402,184 L292,184" fill="none" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arb)"/>
        <circle cx="252" cy="184" r="22" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
        <text x="252" y="189" text-anchor="middle" font-size="15" font-weight="bold" fill="#065f46">(4)</text>
        <path d="M230,184 L97,184 L97,165" fill="none" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arb)"/>
      `)
    },
    {
      id: 'cn11_b22_truyen_luc_oto',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [22, 21],
      keywords: ['hệ thống truyền lực', 'li hợp', 'hộp số', 'các đăng', 'truyền lực chính', 'vi sai', 'bán trục'],
      label: 'CN11 - Bài 22: Sơ đồ hệ thống truyền lực trên ô tô (Hình 22.2 SGK KNTT)',
      caption: 'Sơ đồ truyền dòng mô men trong hệ thống truyền lực ô tô (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ cấu tạo hệ thống truyền lực ô tô động cơ đặt trước, cầu sau chủ động theo chiều từ trái sang phải: Động cơ -> Bộ phận (1) -> Bộ phận (2) -> Trục (3) -> Cụm cầu sau (4) chia ra hai trục ngang (5) dẫn tới hai bánh xe chủ động phía sau. Theo SGK Công nghệ 11 KNTT Bài 22: (1) là Li hợp, (2) là Hộp số, (3) là Truyền lực các đăng (trục các đăng), (4) là Truyền lực chính và bộ vi sai, (5) là Bán trục.',
      svg: wrap(520, 220, `
        <rect x="22" y="84" width="68" height="52" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="56" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="#991b1b">Động cơ</text>
        <line x1="90" y1="110" x2="108" y2="110" stroke="#0f172a" stroke-width="3"/>
        <rect x="108" y="90" width="44" height="40" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <text x="130" y="115" text-anchor="middle" font-size="14" font-weight="bold" fill="#92400e">(1)</text>
        <line x1="152" y1="110" x2="168" y2="110" stroke="#0f172a" stroke-width="3"/>
        <rect x="168" y="86" width="62" height="48" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
        <text x="199" y="115" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e3a8a">(2)</text>
        <line x1="230" y1="110" x2="352" y2="110" stroke="#0f172a" stroke-width="5"/>
        <circle cx="238" cy="110" r="5" fill="#475569"/><circle cx="344" cy="110" r="5" fill="#475569"/>
        <text x="291" y="96" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">(3)</text>
        <circle cx="378" cy="110" r="26" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
        <text x="378" y="115" text-anchor="middle" font-size="14" font-weight="bold" fill="#065f46">(4)</text>
        <line x1="378" y1="42" x2="378" y2="84" stroke="#0f172a" stroke-width="4.5"/>
        <line x1="378" y1="136" x2="378" y2="178" stroke="#0f172a" stroke-width="4.5"/>
        <text x="400" y="67" font-size="14" font-weight="bold" fill="#be123c">(5)</text>
        <rect x="352" y="24" width="52" height="18" rx="5" fill="#1e293b"/>
        <rect x="352" y="178" width="52" height="18" rx="5" fill="#1e293b"/>
        <text x="454" y="38" font-size="11.5" fill="#334155">Bánh chủ động</text>
        <text x="454" y="191" font-size="11.5" fill="#334155">Bánh chủ động</text>
      `)
    },
    {
      id: 'cn11_b24_he_thong_lai',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [24],
      keywords: ['hệ thống lái', 'vành lái', 'bánh răng', 'thanh răng', 'thanh đòn', 'bánh xe dẫn hướng'],
      label: 'CN11 - Bài 24: Sơ đồ hệ thống lái cơ cấu bánh răng – thanh răng (Hình 24.3 SGK KNTT)',
      caption: 'Sơ đồ hệ thống lái cơ cấu bánh răng – thanh răng (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ hệ thống lái trên ô tô con đúng theo Hình 24.3 SGK Công nghệ 11 KNTT gồm 5 chi tiết đánh số: (1) Vành lái (vô lăng) nối qua trục lái xuống chi tiết tròn có răng (2); (2) ăn khớp với thanh thẳng ngang có răng (3); hai đầu thanh (3) nối qua hệ thống thanh (4) tới hai bánh xe trước (5). Theo SGK CN11 Bài 24: (1) Vành lái, (2) Bánh răng, (3) Thanh răng, (4) Các thanh đòn dẫn động lái, (5) Bánh xe dẫn hướng.',
      svg: wrap(500, 225, `
        <ellipse cx="185" cy="44" rx="34" ry="14" fill="none" stroke="#0f172a" stroke-width="3.5"/>
        <circle cx="185" cy="44" r="5" fill="#0f172a"/>
        <line x1="185" y1="44" x2="232" y2="118" stroke="#334155" stroke-width="4"/>
        <circle cx="236" cy="122" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
        <rect x="135" y="132" width="210" height="14" rx="3" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="135" y1="139" x2="90" y2="152" stroke="#0f172a" stroke-width="3"/>
        <line x1="345" y1="139" x2="390" y2="152" stroke="#0f172a" stroke-width="3"/>
        <rect x="66" y="114" width="22" height="72" rx="5" fill="#1e293b" transform="rotate(-10 77 150)"/>
        <rect x="392" y="114" width="22" height="72" rx="5" fill="#1e293b" transform="rotate(-10 403 150)"/>
        <text x="132" y="48" font-size="15" font-weight="bold" fill="#1d4ed8">(1)</text>
        <line x1="274" y1="95" x2="248" y2="114" stroke="#b45309" stroke-width="1.5" marker-end="url(#ar)"/><text x="282" y="95" font-size="15" font-weight="bold" fill="#b45309">(2)</text>
        <text x="240" y="168" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(3)</text>
        <text x="368" y="176" font-size="15" font-weight="bold" fill="#047857">(4)</text>
        <text x="435" y="155" font-size="15" font-weight="bold" fill="#be123c">(5)</text>
      `)
    },
    {
      id: 'cn11_b25_phanh_thuy_luc',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [25],
      keywords: ['hệ thống phanh', 'phanh thuỷ lực', 'xi lanh chính', 'má phanh', 'đĩa phanh', 'bàn đạp phanh'],
      label: 'CN11 - Bài 25: Sơ đồ nguyên lí hệ thống phanh thủy lực phanh đĩa (Hình 25.3 SGK KNTT)',
      caption: 'Sơ đồ nguyên lí hệ thống phanh thủy lực (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ hệ thống phanh thủy lực cơ cấu phanh đĩa gồm các chi tiết đánh số (1) đến (5): Người lái đạp vào cần (1) đẩy pít tông trong ống (2) (phía trên có bình dầu phanh); dầu áp suất cao truyền theo ống dẫn (3) tới cụm kẹp (4) có hai tấm ma sát ép chặt vào hai mặt của đĩa tròn (5) quay cùng bánh xe. Theo Hình 25.3 SGK CN11 KNTT Bài 25: (1) Bàn đạp phanh, (2) Xi lanh chính, (3) Đường ống dẫn dầu thủy lực, (4) Xi lanh công tác và má phanh, (5) Đĩa phanh.',
      svg: wrap(500, 215, `
        <line x1="68" y1="45" x2="68" y2="145" stroke="#0f172a" stroke-width="4"/>
        <rect x="46" y="138" width="24" height="12" rx="3" fill="#1e293b"/>
        <line x1="68" y1="95" x2="128" y2="95" stroke="#0f172a" stroke-width="3"/>
        <rect x="128" y="76" width="105" height="38" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
        <rect x="155" y="48" width="50" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <rect x="136" y="80" width="14" height="30" fill="#475569"/>
        <path d="M233,95 L348,95" fill="none" stroke="#1d4ed8" stroke-width="4"/>
        <circle cx="408" cy="115" r="56" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
        <circle cx="408" cy="115" r="16" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
        <path d="M348,74 L392,74 L392,118 L348,118 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.2"/>
        <rect x="378" y="80" width="10" height="32" fill="#dc2626"/>
        <text x="52" y="42" font-size="15" font-weight="bold" fill="#1d4ed8">(1)</text>
        <text x="180" y="136" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(2)</text>
        <text x="290" y="84" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(3)</text>
        <text x="358" y="66" font-size="15" font-weight="bold" fill="#b45309">(4)</text>
        <text x="454" y="178" font-size="15" font-weight="bold" fill="#be123c">(5)</text>
      `)
    },
    {
      id: 'cn11_b8_duc_cat',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [8, 7],
      keywords: ['đúc', 'khuôn cát', 'hòm khuôn', 'lòng khuôn', 'đậu hơi', 'ống rót'],
      label: 'CN11 - Bài 8: Mặt cắt khuôn đúc trong khuôn cát (SGK KNTT)',
      caption: 'Sơ đồ cấu tạo khuôn đúc cát (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Mặt cắt dọc một khuôn đúc cát gồm hai nửa hòm khuôn ghép lại: (1) Cốc rót và ống rót dẫn kim loại lỏng đi vào; (2) Hòm khuôn trên chứa hỗn hợp cát làm khuôn; (3) Lòng khuôn (khoang rỗng có hình dạng chi tiết đúc); (4) Đậu hơi / đậu ngót dẫn khí thoát lên trên; (5) Hòm khuôn dưới. Theo SGK CN11 KNTT Bài 8: kim loại nấu chảy rót qua (1) điền đầy lòng khuôn (3), khí thoát qua (4), đông đặc tạo vật đúc.',
      svg: wrap(500, 220, `
        <rect x="85" y="48" width="330" height="68" fill="#fef3c7" stroke="#0f172a" stroke-width="2.3"/>
        <rect x="85" y="116" width="330" height="68" fill="#fde68a" stroke="#0f172a" stroke-width="2.3"/>
        <polygon points="130,48 166,48 156,116 140,116" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="140" y="112" width="65" height="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="205" y="84" width="115" height="64" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
        <polygon points="292,48 308,48 304,84 296,84" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <text x="148" y="36" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">(1)</text>
        <text x="372" y="86" text-anchor="middle" font-size="14" font-weight="bold" fill="#92400e">(2)</text>
        <text x="262" y="121" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e3a8a">(3)</text>
        <text x="300" y="36" text-anchor="middle" font-size="14" font-weight="bold" fill="#047857">(4)</text>
        <text x="372" y="156" text-anchor="middle" font-size="14" font-weight="bold" fill="#92400e">(5)</text>
      `)
    },
    {
      id: 'cn11_b13_cmcn4_sx',
      bookId: 'cn11', subject: 'Công nghệ', grade: 'Lớp 11', lessons: [13, 12],
      keywords: ['iiot', 'big data', 'dữ liệu lớn', 'ai', 'trí tuệ nhân tạo', 'dây chuyền tự động', 'cps'],
      label: 'CN11 - Bài 13: Quy trình thu thập và xử lí dữ liệu thông minh trong sản xuất CMCN 4.0 (SGK KNTT)',
      caption: 'Sơ đồ quy trình xử lí dữ liệu trong sản xuất thông minh (SGK Công nghệ 11 - KNTT)',
      aiDesc: 'Sơ đồ chuỗi 3 công nghệ số cốt lõi kết nối máy móc dây chuyền sản xuất trong CMCN 4.0: Từ Dây chuyền máy & cảm biến -> Khối (1) "Thu thập dữ liệu thiết bị thời gian thực" -> Khối (2) "Tiếp nhận, lưu trữ và phân tích dữ liệu" -> Khối (3) "Học từ dữ liệu, dự báo bảo dưỡng & tối ưu quyết định". Theo SGK CN11 KNTT Bài 13: Khối (1) là IIoT (Internet vạn vật công nghiệp), Khối (2) là Big Data (Dữ liệu lớn), Khối (3) là AI (Trí tuệ nhân tạo).',
      svg: wrap(520, 185, `
        <g font-size="11" font-weight="bold" text-anchor="middle">
          <rect x="20" y="48" width="140" height="86" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
          <text x="90" y="76" font-size="16" fill="#1d4ed8">Khối (1)</text>
          <text x="90" y="98" fill="#334155">Thu thập thông số</text>
          <text x="90" y="114" fill="#334155">máy móc qua cảm biến</text>
          <line x1="160" y1="91" x2="188" y2="91" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <rect x="190" y="48" width="140" height="86" rx="9" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
          <text x="260" y="76" font-size="16" fill="#b45309">Khối (2)</text>
          <text x="260" y="98" fill="#334155">Lưu trữ, xử lí</text>
          <text x="260" y="114" fill="#334155">&amp; phân tích dữ liệu</text>
          <line x1="330" y1="91" x2="358" y2="91" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <rect x="360" y="48" width="140" height="86" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
          <text x="430" y="76" font-size="16" fill="#047857">Khối (3)</text>
          <text x="430" y="98" fill="#334155">Học từ dữ liệu,</text>
          <text x="430" y="114" fill="#334155">dự báo &amp; ra quyết định</text>
        </g>
      `)
    },

    /* ==================== CÔNG NGHỆ 12 - CÔNG NGHỆ ĐIỆN - ĐIỆN TỬ (KNTT) ==================== */
    {
      id: 'cn12_b3_may_phat_3pha',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [3],
      keywords: ['máy phát điện ba pha', 'xoay chiều ba pha', '120', 'ax', 'by', 'cz', 'lệch pha'],
      label: 'CN12 - Bài 3: Nguyên lí tạo dòng điện xoay chiều ba pha (SGK KNTT)',
      caption: 'Sơ đồ máy phát điện xoay chiều ba pha và đồ thị suất điện động (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Hình bên trái là sơ đồ cấu tạo máy phát điện xoay chiều 3 pha: Phần tĩnh (stator) gồm 3 cuộn dây giống nhau AX, BY, CZ đặt lệch nhau góc α trên vòng tròn; ở tâm là phần quay (rotor) nam châm điện N – S quay với tốc độ góc ω. Hình bên phải là đồ thị 3 đường hình sin eA (đỏ), eB (xanh dương), eC (xanh lá) có cùng biên độ, cùng tần số và lệch pha nhau góc 2π/3 (α = 120°).',
      svg: wrap(520, 225, `
        <g transform="translate(115,112)">
          <circle cx="0" cy="0" r="76" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
          <rect x="-12" y="-72" width="24" height="22" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="0" y="-57" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">AX</text>
          <g transform="rotate(120)">
            <rect x="-12" y="-72" width="24" height="22" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          </g>
          <text x="54" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">BY</text>
          <g transform="rotate(240)">
            <rect x="-12" y="-72" width="24" height="22" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/>
          </g>
          <text x="-54" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#047857">CZ</text>
          <g transform="rotate(-25)">
            <rect x="-26" y="-10" width="26" height="20" fill="#dc2626"/><text x="-13" y="5" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">N</text>
            <rect x="0" y="-10" width="26" height="20" fill="#1d4ed8"/><text x="13" y="5" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">S</text>
          </g>
          <path d="M0,-38 A38,38 0 0,1 33,19" fill="none" stroke="#92400e" stroke-width="1.6" stroke-dasharray="3,2"/>
          <text x="26" y="-18" font-size="13" font-weight="bold" fill="#92400e">α</text>
        </g>
        <g transform="translate(245,112)">
          <line x1="0" y1="0" x2="245" y2="0" stroke="#334155" stroke-width="1.6" marker-end="url(#ar)"/>
          <line x1="10" y1="75" x2="10" y2="-75" stroke="#334155" stroke-width="1.6" marker-end="url(#ar)"/>
          <path d="M10,0 Q40,-75 70,0 T130,0 T190,0 T235,-30" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <path d="M10,52 Q30,75 50,0 Q80,-75 110,0 T170,0 T230,0" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
          <path d="M10,-52 Q30,0 60,52 Q90,0 90,0 Q120,-75 150,0 T210,0" fill="none" stroke="#047857" stroke-width="2.2"/>
          <text x="42" y="-58" font-size="12" font-weight="bold" fill="#dc2626">eA</text>
          <text x="86" y="-58" font-size="12" font-weight="bold" fill="#1d4ed8">eB</text>
          <text x="132" y="-58" font-size="12" font-weight="bold" fill="#047857">eC</text>
          <text x="242" y="16" font-size="12" font-weight="bold" fill="#0f172a">ωt</text>
        </g>
      `)
    },
    {
      id: 'cn12_b3_sao_tam_giac',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [3],
      keywords: ['nối hình sao', 'nối hình tam giác', 'dây trung tính', 'điện áp dây', 'điện áp pha', 'dòng điện dây', 'ba pha đối xứng'],
      label: 'CN12 - Bài 3: Cách nối tải ba pha hình Sao (Y) và hình Tam giác (Δ) (SGK KNTT)',
      caption: 'Hai cách nối tải ba pha đối xứng (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Hai sơ đồ nối tải ba pha đối xứng: Sơ đồ (a) bên trái có 3 đường dây pha A, B, C và dây trung tính O; ba tổng trở tải Z có một đầu chụm chung vào điểm trung tính O, điện áp giữa hai dây pha kí hiệu Ud, điện áp trên một pha tải (giữa dây pha và dây O) kí hiệu Up (đây là nối hình Sao có dây trung tính: Id = Ip, Ud = √3.Up). Sơ đồ (b) bên phải có 3 đường dây pha A, B, C nối vào 3 đỉnh của 3 tổng trở tải Z mắc khép kín thành hình tam giác (đây là nối hình Tam giác: Ud = Up, Id = √3.Ip).',
      svg: wrap(520, 235, `
        <g transform="translate(20,22)">
          <line x1="10" y1="22" x2="180" y2="22" stroke="#dc2626" stroke-width="2"/><text x="0" y="26" font-size="12" font-weight="bold" fill="#dc2626">A</text>
          <line x1="10" y1="52" x2="180" y2="52" stroke="#1d4ed8" stroke-width="2"/><text x="0" y="56" font-size="12" font-weight="bold" fill="#1d4ed8">B</text>
          <line x1="10" y1="82" x2="180" y2="82" stroke="#047857" stroke-width="2"/><text x="0" y="86" font-size="12" font-weight="bold" fill="#047857">C</text>
          <line x1="10" y1="148" x2="195" y2="148" stroke="#475569" stroke-width="1.8" stroke-dasharray="6,3"/><text x="0" y="152" font-size="12" font-weight="bold" fill="#334155">O</text>
          <line x1="130" y1="22" x2="130" y2="95" stroke="#0f172a" stroke-width="1.8"/><rect x="122" y="95" width="16" height="34" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/><line x1="130" y1="129" x2="130" y2="148" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="160" y1="52" x2="160" y2="95" stroke="#0f172a" stroke-width="1.8"/><rect x="152" y="95" width="16" height="34" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/><line x1="160" y1="129" x2="160" y2="148" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="190" y1="82" x2="190" y2="95" stroke="#0f172a" stroke-width="1.8"/><rect x="182" y="95" width="16" height="34" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/><line x1="190" y1="129" x2="190" y2="148" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="55" y1="24" x2="55" y2="50" stroke="#0f172a" stroke-width="1.2" marker-start="url(#ar)" marker-end="url(#ar)"/><text x="72" y="41" font-size="11.5" font-weight="bold">Ud</text>
          <line x1="92" y1="24" x2="92" y2="146" stroke="#be123c" stroke-width="1.2" marker-start="url(#arr)" marker-end="url(#arr)"/><text x="106" y="114" font-size="11.5" font-weight="bold" fill="#be123c">Up</text>
          <text x="110" y="188" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Sơ đồ (a)</text>
        </g>
        <line x1="258" y1="20" x2="258" y2="212" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,5"/>
        <g transform="translate(282,22)">
          <line x1="10" y1="22" x2="132" y2="22" stroke="#dc2626" stroke-width="2"/><text x="0" y="26" font-size="12" font-weight="bold" fill="#dc2626">A</text>
          <line x1="10" y1="52" x2="82" y2="146" stroke="#1d4ed8" stroke-width="2"/><text x="0" y="56" font-size="12" font-weight="bold" fill="#1d4ed8">B</text>
          <line x1="10" y1="82" x2="182" y2="146" stroke="#047857" stroke-width="2"/><text x="0" y="86" font-size="12" font-weight="bold" fill="#047857">C</text>
          <polygon points="132,36 82,146 182,146" fill="none" stroke="#0f172a" stroke-width="2"/>
          <line x1="132" y1="22" x2="132" y2="36" stroke="#dc2626" stroke-width="2"/>
          <rect x="97" y="78" width="16" height="30" transform="rotate(24 105 93)" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="150" y="78" width="16" height="30" transform="rotate(-24 158 93)" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="116" y="138" width="32" height="16" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <text x="115" y="188" text-anchor="middle" font-size="14" font-weight="bold" fill="#0f172a">Sơ đồ (b)</text>
        </g>
      `)
    },
    {
      id: 'cn12_b4_he_thong_dien_qg',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [4, 5, 6, 7],
      keywords: ['hệ thống điện quốc gia', 'lưới truyền tải', 'lưới phân phối', '110 kv', 'trạm biến áp', '500 kv'],
      label: 'CN12 - Bài 4: Sơ đồ cấu trúc hệ thống điện quốc gia (SGK KNTT)',
      caption: 'Sơ đồ hệ thống điện quốc gia (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ truyền tải điện năng từ trái sang phải: Nhà máy điện (10,5–22 kV) -> Máy biến áp (1) -> Đường dây cao áp/siêu cao áp (2) ghi "> 110 kV (220 kV, 500 kV)" -> Trạm biến áp hạ áp -> Mạng điện (3) ghi "≤ 110 kV (35/22 kV -> 380/220 V)" -> Các hộ tiêu thụ điện (nhà máy, khu dân cư). Theo SGK CN12 KNTT Bài 4: (1) là Trạm biến áp tăng áp, (2) là Lưới điện truyền tải (điện áp trên 110 kV), (3) là Lưới điện phân phối (điện áp từ 110 kV trở xuống).',
      svg: wrap(520, 195, `
        <g font-size="11.5" font-weight="bold" text-anchor="middle">
          <rect x="14" y="62" width="82" height="62" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <text x="55" y="88" fill="#991b1b">Nhà máy</text><text x="55" y="105" fill="#991b1b">điện</text>
          <line x1="96" y1="93" x2="114" y2="93" stroke="#0f172a" stroke-width="2" marker-end="url(#ar)"/>
          <circle cx="132" cy="93" r="16" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <circle cx="146" cy="93" r="16" fill="none" stroke="#b45309" stroke-width="2"/>
          <text x="139" y="132" font-size="14" fill="#92400e">(1)</text>
          <line x1="162" y1="93" x2="262" y2="93" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arr)"/>
          <rect x="172" y="42" width="84" height="36" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
          <text x="214" y="58" font-size="13" fill="#be123c">(2)</text><text x="214" y="72" font-size="10.5" fill="#9f1239">&gt; 110 kV</text>
          <circle cx="280" cy="93" r="16" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
          <circle cx="294" cy="93" r="16" fill="none" stroke="#1d4ed8" stroke-width="2"/>
          <text x="287" y="132" font-size="10.5" fill="#1e40af">TBA hạ áp</text>
          <line x1="310" y1="93" x2="410" y2="93" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arb)"/>
          <rect x="320" y="42" width="84" height="36" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
          <text x="362" y="58" font-size="13" fill="#1d4ed8">(3)</text><text x="362" y="72" font-size="10.5" fill="#1e40af">≤ 110 kV</text>
          <rect x="414" y="62" width="90" height="62" rx="7" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
          <text x="459" y="88" fill="#065f46">Tải tiêu thụ</text><text x="459" y="105" font-size="10.5" fill="#065f46">380 / 220 V</text>
        </g>
      `)
    },
    {
      id: 'cn12_b8_dien_gia_dinh',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [8, 9],
      keywords: ['hệ thống điện trong gia đình', 'công tơ điện', 'tủ điện tổng', 'tủ điện nhánh', 'aptomat', 'ổ cắm'],
      label: 'CN12 - Bài 8 & 9: Sơ đồ cấu trúc hệ thống điện trong gia đình (SGK KNTT)',
      caption: 'Sơ đồ cấu trúc hệ thống điện trong gia đình (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ khối hệ thống điện gia đình từ nguồn hạ áp 220 V (dây pha L, dây trung tính N): Đi qua khối ngoài trời (1) ghi kí hiệu "kWh" -> vào khối trong nhà (2) -> chia ra các khối (3) ở các tầng/phòng -> từ (3) cấp cho hai nhánh: nhánh Công tắc điều khiển Đèn chiếu sáng và nhánh Thiết bị lấy điện (Ổ cắm) cấp cho đồ dùng điện. Theo SGK CN12 KNTT Bài 8, 9: (1) Thiết bị đóng cắt nguồn & đo lường (công tơ điện), (2) Tủ điện tổng (aptomat tổng), (3) Tủ điện nhánh (aptomat nhánh).',
      svg: wrap(520, 210, `
        <text x="26" y="92" font-size="12" font-weight="bold" fill="#dc2626">220 V</text>
        <text x="26" y="108" font-size="11" fill="#334155">(L, N)</text>
        <line x1="65" y1="95" x2="96" y2="95" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
        <rect x="100" y="66" width="84" height="58" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <text x="142" y="92" text-anchor="middle" font-size="15" font-weight="bold" fill="#92400e">(1)</text>
        <text x="142" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="#78350f">kWh</text>
        <line x1="184" y1="95" x2="214" y2="95" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
        <rect x="218" y="66" width="84" height="58" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
        <text x="260" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e3a8a">(2)</text>
        <line x1="302" y1="95" x2="332" y2="95" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
        <rect x="336" y="66" width="80" height="58" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
        <text x="376" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="#065f46">(3)</text>
        <path d="M416,80 L442,52" fill="none" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
        <path d="M416,110 L442,142" fill="none" stroke="#0f172a" stroke-width="1.8" marker-end="url(#ar)"/>
        <rect x="444" y="30" width="66" height="42" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
        <text x="477" y="48" text-anchor="middle" font-size="10.5" font-weight="bold">Công tắc</text>
        <text x="477" y="63" text-anchor="middle" font-size="10.5">→ Đèn</text>
        <rect x="444" y="122" width="66" height="42" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
        <text x="477" y="140" text-anchor="middle" font-size="10.5" font-weight="bold">Ổ cắm</text>
        <text x="477" y="155" text-anchor="middle" font-size="10.5">→ Tải</text>
      `)
    },
    {
      id: 'cn12_b10_mach_cau_thang',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [10, 8],
      keywords: ['hai công tắc ba cực', 'hai vị trí', 'đèn cầu thang', 'mạch điện điều khiển', 'sơ đồ nguyên lí'],
      label: 'CN12 - Bài 10: Mạch điện 2 công tắc 3 cực điều khiển 1 đèn từ hai vị trí (Hình 10.3 SGK KNTT)',
      caption: 'Sơ đồ nguyên lí mạch điện điều khiển đèn từ hai vị trí (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ nguyên lí mạch điện gia đình nối giữa dây pha L (220 V) và dây trung tính N: Từ dây pha L đi qua cầu chì/aptomat bảo vệ F vào cực chung (cực động 0) của công tắc thứ nhất CT1; hai cực tĩnh (1 và 2) của CT1 nối song song sang hai cực tĩnh (1 và 2) của công tắc thứ hai CT2 bằng hai dây liên lạc; cực chung (0) của CT2 nối qua bóng đèn Đ rồi về dây trung tính N. Ở vị trí trên hình, CT1 đang nối cực 0 với cực 1, còn CT2 đang nối cực 0 với cực 2 (mạch đang hở, đèn tắt; chỉ cần bật đổi trạng thái CT1 hoặc CT2 là đèn sáng). Đây là mạch 2 công tắc 3 cực điều khiển 1 đèn ở 2 nơi (đèn cầu thang, đèn sân).',
      svg: wrap(500, 220, `
        <line x1="35" y1="36" x2="465" y2="36" stroke="#dc2626" stroke-width="2.4"/>
        <text x="20" y="41" font-size="14" font-weight="bold" fill="#dc2626">L</text>
        <line x1="35" y1="184" x2="465" y2="184" stroke="#1d4ed8" stroke-width="2.4"/>
        <text x="20" y="189" font-size="14" font-weight="bold" fill="#1d4ed8">N</text>
        <line x1="85" y1="36" x2="85" y2="112" stroke="#0f172a" stroke-width="2"/>
        <rect x="78" y="56" width="14" height="28" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="85" y1="56" x2="85" y2="84" stroke="#0f172a" stroke-width="1.2"/>
        <text x="64" y="75" font-size="12" font-weight="bold" fill="#334155">F</text>
        <line x1="85" y1="112" x2="125" y2="112" stroke="#0f172a" stroke-width="2"/>
        <circle cx="125" cy="112" r="4" fill="#0f172a"/>
        <line x1="125" y1="112" x2="164" y2="92" stroke="#dc2626" stroke-width="2.5"/>
        <circle cx="166" cy="92" r="4" fill="#0f172a"/><text x="166" y="82" font-size="11" font-weight="bold">1</text>
        <circle cx="166" cy="132" r="4" fill="#0f172a"/><text x="166" y="150" font-size="11" font-weight="bold">2</text>
        <text x="138" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a8a">CT₁</text>
        <line x1="170" y1="92" x2="290" y2="92" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="170" y1="132" x2="290" y2="132" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="294" cy="92" r="4" fill="#0f172a"/><text x="290" y="82" font-size="11" font-weight="bold">1</text>
        <circle cx="294" cy="132" r="4" fill="#0f172a"/><text x="290" y="150" font-size="11" font-weight="bold">2</text>
        <line x1="296" y1="132" x2="335" y2="112" stroke="#dc2626" stroke-width="2.5"/>
        <circle cx="335" cy="112" r="4" fill="#0f172a"/>
        <text x="320" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a8a">CT₂</text>
        <line x1="335" y1="112" x2="412" y2="112" stroke="#0f172a" stroke-width="2"/>
        <line x1="412" y1="112" x2="412" y2="184" stroke="#0f172a" stroke-width="2"/>
        <circle cx="412" cy="146" r="16" fill="#fef9c3" stroke="#0f172a" stroke-width="2"/>
        <line x1="401" y1="135" x2="423" y2="157" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="423" y1="135" x2="401" y2="157" stroke="#0f172a" stroke-width="1.8"/>
        <text x="440" y="151" font-size="14" font-weight="bold" fill="#0f172a">Đ</text>
      `)
    },
    {
      id: 'cn12_b15_dien_tro_vach_mau',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [15],
      keywords: ['điện trở', 'vạch màu', 'tụ điện', 'cuộn cảm', 'dung kháng', 'cảm kháng'],
      label: 'CN12 - Bài 15: Điện trở 4 vòng màu và kí hiệu linh kiện R, C, L (SGK KNTT)',
      caption: 'Điện trở vạch màu và kí hiệu linh kiện thụ động (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Hình trên vẽ một điện trở cố định có 4 vòng màu đánh số từ trái sang phải (1), (2), (3) nằm gần nhau và vòng (4) nằm cách xa ở đầu bên phải: Vạch (1) màu Xanh lục (số 5); Vạch (2) màu Xanh lam (số 6); Vạch (3) màu Cam (hệ số nhân 10³); Vạch (4) màu Nhũ vàng (sai số ±5%), tương ứng giá trị R = 56.10³ Ω = 56 kΩ ± 5%. Phía dưới là 3 kí hiệu linh kiện trong sơ đồ điện tử: (a) hình chữ nhật (điện trở R), (b) hai bản cực song song (tụ điện C), (c) các vòng cung nối tiếp (cuộn cảm L).',
      svg: wrap(500, 225, `
        <line x1="55" y1="70" x2="140" y2="70" stroke="#475569" stroke-width="4"/>
        <line x1="360" y1="70" x2="445" y2="70" stroke="#475569" stroke-width="4"/>
        <rect x="140" y="44" width="220" height="52" rx="14" fill="#fde68a" stroke="#78350f" stroke-width="2.2"/>
        <rect x="168" y="45" width="16" height="50" fill="#16a34a"/>
        <rect x="204" y="45" width="16" height="50" fill="#2563eb"/>
        <rect x="240" y="45" width="16" height="50" fill="#f97316"/>
        <rect x="316" y="45" width="16" height="50" fill="#eab308" stroke="#a16207"/>
        <g font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0f172a">
          <text x="176" y="34">(1) Lục</text>
          <text x="212" y="34">(2) Lam</text>
          <text x="248" y="34">(3) Cam</text>
          <text x="324" y="34">(4) Nhũ vàng</text>
        </g>
        <g transform="translate(55,155)" stroke="#0f172a" stroke-width="2" fill="none">
          <line x1="0" y1="15" x2="25" y2="15"/><rect x="25" y="5" width="52" height="20" fill="#fff"/><line x1="77" y1="15" x2="102" y2="15"/>
          <text x="51" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8" stroke="none">Kí hiệu (a)</text>
        </g>
        <g transform="translate(205,155)" stroke="#0f172a" stroke-width="2.2" fill="none">
          <line x1="0" y1="15" x2="42" y2="15"/><line x1="42" y1="0" x2="42" y2="30"/><line x1="54" y1="0" x2="54" y2="30"/><line x1="54" y1="15" x2="96" y2="15"/>
          <text x="48" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8" stroke="none">Kí hiệu (b)</text>
        </g>
        <g transform="translate(348,155)" stroke="#0f172a" stroke-width="2" fill="none">
          <line x1="0" y1="18" x2="20" y2="18"/>
          <path d="M20,18 A9,9 0 0,1 38,18 A9,9 0 0,1 56,18 A9,9 0 0,1 74,18 A9,9 0 0,1 92,18"/>
          <line x1="92" y1="18" x2="112" y2="18"/>
          <text x="56" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8" stroke="none">Kí hiệu (c)</text>
        </g>
      `)
    },
    {
      id: 'cn12_b16_diode_bjt_ic',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [16, 17],
      keywords: ['diode', 'transistor', 'npn', 'pnp', 'anode', 'cathode', 'mạch tích hợp', 'ic', 'đếm chân'],
      label: 'CN12 - Bài 16: Kí hiệu Diode, Transistor lưỡng cực và thứ tự chân IC (SGK KNTT)',
      caption: 'Kí hiệu linh kiện bán dẫn và vi mạch IC (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Ba hình minh họa linh kiện bán dẫn và IC theo SGK Công nghệ 12 KNTT Bài 16: Hình (a) Kí hiệu Diode với cực bên trái (1) nối đáy tam giác và cực bên phải (2) nối vạch chắn thẳng đứng ((1) là Anode A, (2) là Cathode K - dòng phân cực thuận đi từ (1) sang (2)); Hình (b) Kí hiệu Transistor lưỡng cực có 3 cực B, C, E trong đó cực E có mũi tên hướng RA NGOÀI (đây là transistor loại NPN); Hình (c) Sơ đồ IC hai hàng chân (8 chân) nhìn từ trên xuống có vết khuyết bán nguyệt ở cạnh trái: chân số 1 ở góc dưới bên trái ngay dưới dấu khuyết, đánh số ngược chiều kim đồng hồ 1-2-3-4 ở hàng dưới và 5-6-7-8 ở hàng trên (trong đó vị trí chân góc trên phải đang ghi dấu "?" ứng với chân số 5, góc trên trái ứng với chân số 8).',
      svg: wrap(520, 215, `
        <g transform="translate(22,45)">
          <line x1="10" y1="55" x2="52" y2="55" stroke="#0f172a" stroke-width="2.2"/>
          <polygon points="52,35 52,75 88,55" fill="#dbeafe" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="88" y1="33" x2="88" y2="77" stroke="#0f172a" stroke-width="3"/>
          <line x1="88" y1="55" x2="128" y2="55" stroke="#0f172a" stroke-width="2.2"/>
          <text x="26" y="42" font-size="14" font-weight="bold" fill="#dc2626">(1)</text>
          <text x="108" y="42" font-size="14" font-weight="bold" fill="#1d4ed8">(2)</text>
          <text x="70" y="140" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#0f172a">Hình (a)</text>
        </g>
        <line x1="172" y1="22" x2="172" y2="195" stroke="#cbd5e1" stroke-dasharray="5,5"/>
        <g transform="translate(192,35)">
          <circle cx="72" cy="65" r="36" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/>
          <line x1="14" y1="65" x2="56" y2="65" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="56" y1="42" x2="56" y2="88" stroke="#0f172a" stroke-width="3.2"/>
          <line x1="56" y1="53" x2="88" y2="32" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="88" y1="32" x2="88" y2="12" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="56" y1="77" x2="86" y2="96" stroke="#0f172a" stroke-width="2.2" marker-end="url(#ar)"/>
          <line x1="88" y1="98" x2="88" y2="118" stroke="#0f172a" stroke-width="2.2"/>
          <text x="16" y="56" font-size="13" font-weight="bold" fill="#0f172a">B</text>
          <text x="96" y="22" font-size="13" font-weight="bold" fill="#dc2626">C</text>
          <text x="96" y="116" font-size="13" font-weight="bold" fill="#1d4ed8">E</text>
          <text x="72" y="150" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#0f172a">Hình (b)</text>
        </g>
        <line x1="338" y1="22" x2="338" y2="195" stroke="#cbd5e1" stroke-dasharray="5,5"/>
        <g transform="translate(362,45)">
          <rect x="18" y="24" width="110" height="62" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2"/>
          <path d="M18,45 A10,10 0 0,1 18,65" fill="#ffffff"/>
          <circle cx="30" cy="74" r="3" fill="#fde68a"/>
          ${[0, 1, 2, 3].map(i => `
            <rect x="${30 + i * 24}" y="86" width="10" height="14" fill="#cbd5e1" stroke="#0f172a"/>
            <text x="${35 + i * 24}" y="114" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f172a">${i + 1}</text>
            <rect x="${30 + i * 24}" y="10" width="10" height="14" fill="#cbd5e1" stroke="#0f172a"/>
          `).join('')}
          <text x="35" y="6" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">8</text>
          <text x="59" y="6" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">7</text>
          <text x="83" y="6" text-anchor="middle" font-size="12" font-weight="bold" fill="#0f172a">6</text>
          <text x="107" y="6" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1d4ed8">(?)</text>
          <text x="73" y="140" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#0f172a">Hình (c)</text>
        </g>
      `)
    },
    {
      id: 'cn12_b18_dieu_che_am',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [18],
      keywords: ['tín hiệu tương tự', 'điều chế biên độ', 'am', 'sóng mang', 'giải điều chế'],
      label: 'CN12 - Bài 18: Đồ thị các dạng sóng trong điều chế biên độ AM (SGK KNTT)',
      caption: 'Dạng sóng tín hiệu trong mạch điều chế biên độ (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Đồ thị gồm 3 dạng sóng tương tự xếp từ trên xuống theo trục thời gian t: Dạng sóng (1) là đường hình sin tần số thấp biến thiên chậm; Dạng sóng (2) là sóng hình sin cao tần dày đặc có biên độ không đổi; Dạng sóng (3) là sóng cao tần nhưng có đường bao biên độ tăng giảm đúng theo hình dạng của sóng (1). Theo SGK CN12 KNTT Bài 18: (1) là tín hiệu mang thông tin (âm tần), (2) là sóng mang cao tần, (3) là tín hiệu đã điều chế biên độ (sóng AM).',
      svg: wrap(500, 235, `
        <g transform="translate(55,42)">
          <line x1="0" y1="0" x2="410" y2="0" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#ar)"/>
          <path d="M0,0 Q50,-28 100,0 T200,0 T300,0 T400,0" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
          <text x="-28" y="5" font-size="14" font-weight="bold" fill="#1d4ed8">(1)</text>
        </g>
        <g transform="translate(55,112)">
          <line x1="0" y1="0" x2="410" y2="0" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#ar)"/>
          <path d="${Array.from({ length: 25 }, (_, i) => `${i === 0 ? 'M0,0' : ''} Q${i * 16 + 4},-24 ${i * 16 + 8},0 Q${i * 16 + 12},24 ${i * 16 + 16},0`).join(' ')}" fill="none" stroke="#047857" stroke-width="1.6"/>
          <text x="-28" y="5" font-size="14" font-weight="bold" fill="#047857">(2)</text>
        </g>
        <g transform="translate(55,186)">
          <line x1="0" y1="0" x2="410" y2="0" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#ar)"/>
          <path d="${Array.from({ length: 50 }, (_, i) => {
            const x1 = i * 8 + 4, x2 = i * 8 + 8;
            const env = 20 + 13 * Math.sin((x1 / 200) * Math.PI * 2);
            const y = (i % 2 === 0 ? -1 : 1) * Math.round(env);
            return `${i === 0 ? 'M0,0' : ''} Q${x1},${y} ${x2},0`;
          }).join(' ')}" fill="none" stroke="#dc2626" stroke-width="1.6"/>
          <path d="M0,-20 Q50,-36 100,-20 T200,-20 T300,-20 T400,-20" fill="none" stroke="#dc2626" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="-28" y="5" font-size="14" font-weight="bold" fill="#dc2626">(3)</text>
          <text x="418" y="5" font-size="12" font-weight="bold" fill="#334155">t</text>
        </g>
      `)
    },
    {
      id: 'cn12_b19_opamp_dao',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [19, 20],
      keywords: ['khuếch đại thuật toán', 'op-amp', 'lm741', 'khuếch đại đảo', 'hệ số khuếch đại', 'ngược pha'],
      label: 'CN12 - Bài 19 & 20: Sơ đồ mạch khuếch đại đảo dùng Op-Amp (Hình 19.3 SGK KNTT)',
      caption: 'Sơ đồ mạch ứng dụng khuếch đại thuật toán Op-Amp (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ mạch khuếch đại thuật toán (Op-Amp): Điện áp vào U_vào đi qua điện trở R1 nối vào lối vào đảo (−) của Op-Amp; lối vào không đảo (+) của Op-Amp được nối trực tiếp xuống đất (GND); nhánh hồi tiếp có điện trở R2 nối từ lối ra U_ra quay về lối vào đảo (−). Đây là mạch khuếch đại đảo: công thức U_ra = −(R2 / R1) . U_vào, hệ số khuếch đại G = −R2 / R1, tín hiệu ra ngược pha với tín hiệu vào.',
      svg: wrap(500, 230, `
        <circle cx="42" cy="112" r="4" fill="#1d4ed8"/>
        <text x="42" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8">Uvào</text>
        <line x1="46" y1="112" x2="92" y2="112" stroke="#0f172a" stroke-width="2"/>
        <rect x="92" y="101" width="56" height="22" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <text x="120" y="117" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">R₁</text>
        <line x1="148" y1="112" x2="215" y2="112" stroke="#0f172a" stroke-width="2"/>
        <circle cx="182" cy="112" r="3.5" fill="#0f172a"/>
        <path d="M182,112 L182,48 L235,48" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="235" y="37" width="60" height="22" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <text x="265" y="53" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">R₂</text>
        <path d="M295,48 L368,48 L368,132" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polygon points="215,86 215,178 332,132" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>
        <text x="230" y="118" font-size="18" font-weight="bold" fill="#dc2626">−</text>
        <text x="228" y="158" font-size="16" font-weight="bold" fill="#047857">+</text>
        <path d="M215,152 L182,152 L182,192" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="168" y1="192" x2="196" y2="192" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="173" y1="198" x2="191" y2="198" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="178" y1="204" x2="186" y2="204" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="332" y1="132" x2="438" y2="132" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="368" cy="132" r="3.5" fill="#0f172a"/>
        <circle cx="442" cy="132" r="4" fill="#dc2626"/>
        <text x="442" y="116" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">Ura</text>
      `)
    },
    {
      id: 'cn12_b19_opamp_khong_dao',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [19],
      keywords: ['khuếch đại không đảo', 'op-amp', 'cùng pha', '1 + r2/r1'],
      label: 'CN12 - Bài 19: Sơ đồ mạch khuếch đại không đảo dùng Op-Amp (Hình 19.4 SGK KNTT)',
      caption: 'Sơ đồ mạch khuếch đại dùng Op-Amp (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ mạch Op-Amp: Tín hiệu vào U_vào đưa trực tiếp vào lối vào không đảo (+) của Op-Amp; lối vào đảo (−) nối qua điện trở R1 xuống đất (GND) đồng thời nối qua điện trở hồi tiếp R2 tới lối ra U_ra. Đây là mạch khuếch đại không đảo: U_ra = (1 + R2 / R1) . U_vào, hệ số khuếch đại G = 1 + R2 / R1, tín hiệu ra cùng pha với tín hiệu vào.',
      svg: wrap(500, 230, `
        <path d="M62,192 L62,112 L92,112" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="48" y1="192" x2="76" y2="192" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="53" y1="198" x2="71" y2="198" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="58" y1="204" x2="66" y2="204" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="92" y="101" width="56" height="22" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <text x="120" y="117" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">R₁</text>
        <line x1="148" y1="112" x2="215" y2="112" stroke="#0f172a" stroke-width="2"/>
        <circle cx="182" cy="112" r="3.5" fill="#0f172a"/>
        <path d="M182,112 L182,48 L235,48" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="235" y="37" width="60" height="22" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <text x="265" y="53" text-anchor="middle" font-size="13" font-weight="bold" fill="#0f172a">R₂</text>
        <path d="M295,48 L368,48 L368,132" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polygon points="215,86 215,178 332,132" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>
        <text x="230" y="118" font-size="18" font-weight="bold" fill="#dc2626">−</text>
        <text x="228" y="158" font-size="16" font-weight="bold" fill="#047857">+</text>
        <circle cx="115" cy="152" r="4" fill="#1d4ed8"/>
        <text x="115" y="172" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8">Uvào</text>
        <line x1="119" y1="152" x2="215" y2="152" stroke="#0f172a" stroke-width="2"/>
        <line x1="332" y1="132" x2="438" y2="132" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="368" cy="132" r="3.5" fill="#0f172a"/>
        <circle cx="442" cy="132" r="4" fill="#dc2626"/>
        <text x="442" y="116" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">Ura</text>
      `)
    },
    {
      id: 'cn12_b21_cong_logic',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [21],
      keywords: ['cổng logic', 'and', 'or', 'not', 'nand', 'nor', '74ls08', '74ls32', '74ls04', '74ls00', 'bảng chân lí'],
      label: 'CN12 - Bài 21: Kí hiệu các cổng logic cơ bản (Hình 21.3–21.7 SGK KNTT)',
      caption: 'Kí hiệu một số cổng logic cơ bản (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Bốn ô (1), (2), (3), (4) biểu diễn kí hiệu chuẩn của 4 cổng logic cơ bản: Ô (1) thân chữ D phẳng bên trái, cong tròn bên phải, 2 lối vào x1, x2 và lối ra y (cổng AND: y = x1.x2, IC 74LS08); Ô (2) lưng cong lõm bên trái, đầu nhọn cong bên phải, 2 lối vào x1, x2 và lối ra y (cổng OR: y = x1 + x2, IC 74LS32); Ô (3) hình tam giác có vòng tròn nhỏ ở đỉnh ra, 1 lối vào x và lối ra y (cổng NOT: y = x đảo, IC 74LS04); Ô (4) thân chữ D giống cổng AND nhưng có thêm vòng tròn đảo ở đầu ra y (cổng NAND: y = (x1.x2) đảo, IC 74LS00).',
      svg: wrap(520, 200, `
        <g transform="translate(15,30)">
          <rect x="0" y="0" width="115" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="12" y1="45" x2="38" y2="45" stroke="#0f172a" stroke-width="2"/><text x="8" y="42" font-size="11">x₁</text>
          <line x1="12" y1="75" x2="38" y2="75" stroke="#0f172a" stroke-width="2"/><text x="8" y="88" font-size="11">x₂</text>
          <path d="M38,32 L62,32 A28,28 0 0,1 62,88 L38,88 Z" fill="#eff6ff" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="90" y1="60" x2="108" y2="60" stroke="#0f172a" stroke-width="2"/><text x="102" y="52" font-size="11">y</text>
          <text x="57" y="124" text-anchor="middle" font-size="15" font-weight="bold" fill="#1d4ed8">(1)</text>
        </g>
        <g transform="translate(140,30)">
          <rect x="0" y="0" width="115" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="12" y1="45" x2="40" y2="45" stroke="#0f172a" stroke-width="2"/><text x="8" y="42" font-size="11">x₁</text>
          <line x1="12" y1="75" x2="40" y2="75" stroke="#0f172a" stroke-width="2"/><text x="8" y="88" font-size="11">x₂</text>
          <path d="M32,32 Q48,60 32,88 Q72,88 92,60 Q72,32 32,32 Z" fill="#ecfdf5" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="92" y1="60" x2="108" y2="60" stroke="#0f172a" stroke-width="2"/><text x="102" y="52" font-size="11">y</text>
          <text x="57" y="124" text-anchor="middle" font-size="15" font-weight="bold" fill="#047857">(2)</text>
        </g>
        <g transform="translate(265,30)">
          <rect x="0" y="0" width="115" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="14" y1="60" x2="38" y2="60" stroke="#0f172a" stroke-width="2"/><text x="12" y="52" font-size="11">x</text>
          <polygon points="38,36 38,84 80,60" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="85" cy="60" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="90" y1="60" x2="108" y2="60" stroke="#0f172a" stroke-width="2"/><text x="102" y="52" font-size="11">y</text>
          <text x="57" y="124" text-anchor="middle" font-size="15" font-weight="bold" fill="#b45309">(3)</text>
        </g>
        <g transform="translate(390,30)">
          <rect x="0" y="0" width="115" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="12" y1="45" x2="34" y2="45" stroke="#0f172a" stroke-width="2"/><text x="8" y="42" font-size="11">x₁</text>
          <line x1="12" y1="75" x2="34" y2="75" stroke="#0f172a" stroke-width="2"/><text x="8" y="88" font-size="11">x₂</text>
          <path d="M34,32 L56,32 A28,28 0 0,1 56,88 L34,88 Z" fill="#fff1f2" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="89" cy="60" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="94" y1="60" x2="108" y2="60" stroke="#0f172a" stroke-width="2"/><text x="102" y="52" font-size="11">y</text>
          <text x="57" y="124" text-anchor="middle" font-size="15" font-weight="bold" fill="#be123c">(4)</text>
        </g>
      `)
    },
    {
      id: 'cn12_b22_mach_to_hop',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [22, 23],
      keywords: ['mạch logic tổ hợp', 'so sánh hai số', 'mạch báo cháy', 'cổng and', 'cổng or', 'cổng not'],
      label: 'CN12 - Bài 22: Sơ đồ mạch logic tổ hợp so sánh 2 bit A, B (Hình 22.3 SGK KNTT)',
      caption: 'Sơ đồ mạch logic tổ hợp hai lối vào A, B (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ mạch logic tổ hợp có 2 lối vào A, B và 1 lối ra C: Nhánh trên đưa trực tiếp A và B vào cổng AND thứ nhất (U1) cho ra A.B; Nhánh dưới đưa A qua cổng NOT (được A đảo) và đưa B qua cổng NOT (được B đảo) rồi đưa vào cổng AND thứ hai (U2) cho ra A̅.B̅; hai đầu ra của U1 và U2 cùng đưa vào cổng OR (U3) tạo lối ra C. Hàm logic của mạch là C = A.B + A̅.B̅ (mạch so sánh bằng nhau của hai số nhị phân 1 bit: khi A = B = 0 hoặc A = B = 1 thì C = 1; khi A ≠ B thì C = 0).',
      svg: wrap(500, 230, `
        <text x="24" y="54" font-size="14" font-weight="bold" fill="#1d4ed8">A</text>
        <line x1="42" y1="50" x2="215" y2="50" stroke="#0f172a" stroke-width="2"/>
        <text x="24" y="86" font-size="14" font-weight="bold" fill="#1d4ed8">B</text>
        <line x1="42" y1="82" x2="215" y2="82" stroke="#0f172a" stroke-width="2"/>
        <circle cx="75" cy="50" r="3.5" fill="#0f172a"/>
        <path d="M75,50 L75,138 L112,138" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="95" cy="82" r="3.5" fill="#0f172a"/>
        <path d="M95,82 L95,180 L112,180" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polygon points="112,124 112,152 142,138" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <circle cx="146" cy="138" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="150" y1="138" x2="215" y2="145" stroke="#0f172a" stroke-width="2"/>
        <polygon points="112,166 112,194 142,180" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <circle cx="146" cy="180" r="4" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="150" y1="180" x2="215" y2="173" stroke="#0f172a" stroke-width="2"/>
        <path d="M215,38 L242,38 A28,28 0 0,1 242,94 L215,94 Z" fill="#eff6ff" stroke="#0f172a" stroke-width="2.2"/>
        <text x="240" y="70" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e3a8a">U₁</text>
        <path d="M215,131 L242,131 A28,28 0 0,1 242,187 L215,187 Z" fill="#eff6ff" stroke="#0f172a" stroke-width="2.2"/>
        <text x="240" y="163" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e3a8a">U₂</text>
        <path d="M270,66 L315,66 L315,100 L352,100" fill="none" stroke="#0f172a" stroke-width="2"/>
        <path d="M270,159 L315,159 L315,126 L352,126" fill="none" stroke="#0f172a" stroke-width="2"/>
        <path d="M344,85 Q360,113 344,141 Q386,141 408,113 Q386,85 344,85 Z" fill="#ecfdf5" stroke="#0f172a" stroke-width="2.2"/>
        <text x="373" y="117" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#065f46">U₃</text>
        <line x1="408" y1="113" x2="452" y2="113" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="456" cy="113" r="4" fill="#dc2626"/>
        <text x="472" y="118" font-size="15" font-weight="bold" fill="#dc2626">C</text>
      `)
    },
    {
      id: 'cn12_b24_vi_dieu_khien',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [24, 25],
      keywords: ['vi điều khiển', 'cpu', 'rom', 'ram', 'bộ nhớ', 'vào/ra', 'bus dữ liệu', 'bus địa chỉ', 'arduino'],
      label: 'CN12 - Bài 24: Sơ đồ khối chức năng của Vi điều khiển (Hình 24.3 SGK KNTT)',
      caption: 'Sơ đồ khối chức năng bên trong vi điều khiển (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ khối bên trong một IC Vi điều khiển được bao bởi khung nét đứt: Ở giữa là đường trục giao tiếp đôi hai chiều ghi "Hệ thống Bus (dữ liệu, địa chỉ, điều khiển)" kết nối 3 khối chức năng chính: Khối (1) ở trên bên trái (nhận tín hiệu xung nhịp Clock), Khối (2) ở trên bên phải chia làm hai ngăn "ROM / EEPROM" và "RAM", Khối (3) ở phía dưới nối hai chiều ra bên ngoài với "Cảm biến / Thiết bị ngoại vi". Theo SGK CN12 KNTT Bài 24: Khối (1) là Bộ xử lí trung tâm (CPU), Khối (2) là Bộ nhớ, Khối (3) là Khối vào/ra (I/O).',
      svg: wrap(510, 235, `
        <rect x="35" y="16" width="440" height="175" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8" stroke-dasharray="6,4"/>
        <rect x="65" y="32" width="150" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="140" y="56" text-anchor="middle" font-size="15" font-weight="bold" fill="#991b1b">Khối (1)</text>
        <text x="140" y="74" text-anchor="middle" font-size="10.5" fill="#7f1d1d">(nhận xung Clock)</text>
        <rect x="275" y="32" width="175" height="52" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
        <text x="362" y="54" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e3a8a">Khối (2)</text>
        <text x="362" y="73" text-anchor="middle" font-size="10.5" fill="#1e40af">ROM/EEPROM  |  RAM</text>
        <rect x="65" y="102" width="385" height="22" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <text x="257" y="117" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#78350f">Hệ thống Bus (dữ liệu, địa chỉ, điều khiển)</text>
        <line x1="140" y1="84" x2="140" y2="102" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="362" y1="84" x2="362" y2="102" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="257" y1="124" x2="257" y2="138" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="155" y="138" width="205" height="42" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
        <text x="257" y="164" text-anchor="middle" font-size="15" font-weight="bold" fill="#065f46">Khối (3)</text>
        <line x1="257" y1="180" x2="257" y2="212" stroke="#0f172a" stroke-width="2" marker-start="url(#ar)" marker-end="url(#ar)"/>
        <text x="257" y="226" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">Ghép nối cảm biến &amp; thiết bị chấp hành bên ngoài</text>
      `)
    },
    {
      id: 'cn12_b26_arduino_ldr',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [26, 25],
      keywords: ['điện trở quang', 'quang trở', 'a0', 'cổng số 9', 'pwm', 'analogread', 'analogwrite', 'arduino uno'],
      label: 'CN12 - Bài 26: Mạch tự động điều chỉnh độ sáng LED dùng Arduino Uno (Hình 26.2 SGK KNTT)',
      caption: 'Sơ đồ mạch ứng dụng bo mạch Arduino Uno và quang trở (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ mạch điện kết nối với bo mạch Arduino Uno theo Hình 26.2 SGK Công nghệ 12 KNTT Bài 26: Bên trái là mạch phân áp nối từ nguồn +5V qua Quang trở R1 (có hai mũi tên ánh sáng chiếu vào) nối tiếp với điện trở R2 = 10 kΩ xuống GND; điểm giữa của R1 và R2 được đưa vào chân tương tự A0 của Arduino Uno. Bên phải, từ chân số 9 (PWM ~) của Arduino Uno nối qua điện trở hạn dòng R3 = 220 Ω tới cực Anode của đèn LED D1 rồi về GND. Nguyên lí: khi ánh sáng yếu, R1 tăng cao -> điện áp tại A0 giảm; khi ánh sáng mạnh, R1 giảm -> điện áp tại A0 tăng; vi điều khiển đọc analogRead(A0) và xuất xung PWM analogWrite(9, ...) điều chỉnh độ sáng LED D1.',
      svg: wrap(510, 230, `
        <rect x="188" y="42" width="142" height="145" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.4"/>
        <text x="259" y="72" text-anchor="middle" font-size="14" font-weight="bold" fill="#0c4a6e">ARDUINO</text>
        <text x="259" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#0369a1">UNO R3</text>
        <text x="200" y="120" font-size="12" font-weight="bold" fill="#dc2626">5V</text>
        <text x="200" y="148" font-size="12" font-weight="bold" fill="#1d4ed8">A0</text>
        <text x="200" y="174" font-size="11.5" font-weight="bold" fill="#334155">GND</text>
        <text x="292" y="118" font-size="12" font-weight="bold" fill="#047857">~9</text>
        <text x="284" y="174" font-size="11.5" font-weight="bold" fill="#334155">GND</text>
        <path d="M188,116 L88,116 L88,42" fill="none" stroke="#dc2626" stroke-width="1.8"/>
        <text x="88" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">+5 V</text>
        <line x1="88" y1="42" x2="88" y2="62" stroke="#0f172a" stroke-width="2"/>
        <rect x="77" y="62" width="22" height="44" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <circle cx="88" cy="84" r="24" fill="none" stroke="#b45309" stroke-width="1.3"/>
        <line x1="50" y1="68" x2="64" y2="78" stroke="#eab308" stroke-width="1.8" marker-end="url(#ar)"/>
        <line x1="46" y1="80" x2="60" y2="90" stroke="#eab308" stroke-width="1.8" marker-end="url(#ar)"/>
        <text x="122" y="88" font-size="12" font-weight="bold" fill="#92400e">R₁ (LDR)</text>
        <line x1="88" y1="106" x2="88" y2="144" stroke="#0f172a" stroke-width="2"/>
        <circle cx="88" cy="144" r="3.5" fill="#1d4ed8"/>
        <line x1="88" y1="144" x2="188" y2="144" stroke="#1d4ed8" stroke-width="2.2"/>
        <line x1="88" y1="144" x2="88" y2="156" stroke="#0f172a" stroke-width="2"/>
        <rect x="78" y="156" width="20" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <text x="126" y="178" font-size="11.5" font-weight="bold" fill="#334155">R₂ (10kΩ)</text>
        <line x1="88" y1="194" x2="88" y2="208" stroke="#0f172a" stroke-width="2"/>
        <line x1="76" y1="208" x2="100" y2="208" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="330" y1="114" x2="365" y2="114" stroke="#047857" stroke-width="2.2"/>
        <rect x="365" y="104" width="46" height="20" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <text x="388" y="96" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">R₃ (220Ω)</text>
        <line x1="411" y1="114" x2="438" y2="114" stroke="#0f172a" stroke-width="2"/>
        <line x1="438" y1="114" x2="438" y2="136" stroke="#0f172a" stroke-width="2"/>
        <polygon points="426,136 450,136 438,158" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
        <line x1="426" y1="158" x2="450" y2="158" stroke="#dc2626" stroke-width="2.4"/>
        <text x="472" y="152" font-size="12" font-weight="bold" fill="#dc2626">LED D₁</text>
        <path d="M438,158 L438,170 L330,170" fill="none" stroke="#0f172a" stroke-width="2"/>
      `)
    },
    {
      id: 'cn12_b11_noi_dat',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [11, 12],
      keywords: ['an toàn điện', 'nối đất', 'tiếp đất', 'dòng điện rò', 'aptomat chống giật', 'rcbo', 'elcb'],
      label: 'CN12 - Bài 11: Sơ đồ biện pháp bảo vệ an toàn điện cho thiết bị vỏ kim loại (SGK KNTT)',
      caption: 'Sơ đồ bảo vệ an toàn điện cho thiết bị gia dụng vỏ kim loại (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ cấp điện 1 pha 220 V (dây pha L, dây trung tính N) qua thiết bị đóng cắt bảo vệ (1) có nút kiểm tra chữ "T" (Test) tới thiết bị điện có vỏ kim loại (bình nóng lạnh / máy giặt); phần vỏ kim loại của thiết bị được nối bằng dây dẫn màu xanh-vàng PE xuống cọc kim loại đóng sâu trong đất (2). Theo SGK CN12 KNTT Bài 11: (1) là Aptomat chống dòng rò / chống giật (RCBO / ELCB), (2) là Hệ thống nối đất (cọc tiếp đất) bảo vệ chống điện giật khi rò điện ra vỏ.',
      svg: wrap(500, 210, `
        <line x1="30" y1="55" x2="120" y2="55" stroke="#dc2626" stroke-width="2.2"/><text x="16" y="60" font-size="13" font-weight="bold" fill="#dc2626">L</text>
        <line x1="30" y1="95" x2="120" y2="95" stroke="#1d4ed8" stroke-width="2.2"/><text x="16" y="100" font-size="13" font-weight="bold" fill="#1d4ed8">N</text>
        <rect x="120" y="38" width="90" height="74" rx="7" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
        <text x="165" y="70" text-anchor="middle" font-size="15" font-weight="bold" fill="#92400e">(1)</text>
        <rect x="178" y="84" width="20" height="16" rx="3" fill="#fff" stroke="#b45309"/><text x="188" y="96" text-anchor="middle" font-size="10" font-weight="bold">T</text>
        <line x1="210" y1="55" x2="305" y2="55" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="210" y1="95" x2="305" y2="95" stroke="#1d4ed8" stroke-width="2.2"/>
        <rect x="305" y="32" width="125" height="92" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
        <text x="367" y="75" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f172a">Thiết bị điện</text>
        <text x="367" y="93" text-anchor="middle" font-size="11" fill="#334155">(Vỏ kim loại)</text>
        <path d="M367,124 L367,172" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,3"/>
        <text x="394" y="152" font-size="12" font-weight="bold" fill="#15803d">PE</text>
        <line x1="345" y1="172" x2="389" y2="172" stroke="#15803d" stroke-width="2.5"/>
        <line x1="352" y1="180" x2="382" y2="180" stroke="#15803d" stroke-width="2.2"/>
        <line x1="360" y1="188" x2="374" y2="188" stroke="#15803d" stroke-width="2"/>
        <text x="415" y="182" font-size="15" font-weight="bold" fill="#047857">(2)</text>
      `)
    },
    {
      id: 'cn12_b23_mach_bao_chay',
      bookId: 'cn12', subject: 'Công nghệ', grade: 'Lớp 12', lessons: [23, 21, 22],
      keywords: ['mạch báo cháy', 'cảm biến khói', 'cảm biến nhiệt', 'mq2', 'lm393', 'còi', 'led'],
      label: 'CN12 - Bài 23: Sơ đồ khối nguyên lí mạch báo cháy dùng cổng logic (Hình 23.2 SGK KNTT)',
      caption: 'Sơ đồ logic mạch cảnh báo cháy dùng hai cảm biến (SGK Công nghệ 12 - KNTT)',
      aiDesc: 'Sơ đồ nguyên lí mạch báo cháy theo Bài 23 SGK Công nghệ 12 KNTT: Hai tín hiệu đầu vào đã chuẩn hóa mức cao khi có sự cố là X1 (từ cảm biến khói MQ2) và X2 (từ cảm biến nhiệt LM393 sau khi qua cổng NOT). Cả X1 và X2 đồng thời đưa vào hai cổng logic: Cổng (1) điều khiển Đèn LED đỏ (chỉ sáng khi ĐỒNG THỜI có cả khói X1=1 và nhiệt X2=1); Cổng (2) điều khiển Còi báo động (kêu ngay khi có MỘT TRONG HAI tín hiệu khói hoặc nhiệt, hoặc cả hai). Do đó Cổng (1) là cổng AND (IC 74LS08), Cổng (2) là cổng OR (IC 74LS32).',
      svg: wrap(510, 215, `
        <rect x="20" y="38" width="118" height="38" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
        <text x="79" y="61" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f172a">Cảm biến khói (X₁)</text>
        <rect x="20" y="132" width="118" height="38" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
        <text x="79" y="155" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f172a">Cảm biến nhiệt (X₂)</text>
        <line x1="138" y1="57" x2="245" y2="57" stroke="#0f172a" stroke-width="2"/>
        <circle cx="178" cy="57" r="3.5" fill="#0f172a"/>
        <path d="M178,57 L178,138 L245,138" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="138" y1="151" x2="205" y2="151" stroke="#0f172a" stroke-width="2"/>
        <circle cx="205" cy="151" r="3.5" fill="#0f172a"/>
        <path d="M205,151 L205,76 L245,76" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="205" y1="151" x2="245" y2="162" stroke="#0f172a" stroke-width="2"/>
        <rect x="245" y="42" width="90" height="50" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="290" y="72" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e3a8a">Cổng (1)</text>
        <rect x="245" y="125" width="90" height="50" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
        <text x="290" y="155" text-anchor="middle" font-size="15" font-weight="bold" fill="#065f46">Cổng (2)</text>
        <line x1="335" y1="67" x2="378" y2="67" stroke="#0f172a" stroke-width="2" marker-end="url(#ar)"/>
        <line x1="335" y1="150" x2="378" y2="150" stroke="#0f172a" stroke-width="2" marker-end="url(#ar)"/>
        <rect x="382" y="45" width="110" height="44" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="437" y="65" text-anchor="middle" font-size="12" font-weight="bold" fill="#991b1b">Đèn LED sáng</text>
        <text x="437" y="80" text-anchor="middle" font-size="10" fill="#7f1d1d">(khi cả X₁=1 &amp; X₂=1)</text>
        <rect x="382" y="128" width="110" height="44" rx="7" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <text x="437" y="148" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">Còi báo kêu</text>
        <text x="437" y="163" text-anchor="middle" font-size="10" fill="#78350f">(khi X₁=1 hoặc X₂=1)</text>
      `)
    }
  ];

  const MAP = {};
  FIGURES.forEach(f => { MAP[f.id] = f; });

  const normText = s => String(s || '').toLowerCase().normalize('NFC');

  function inferBookId(subject, grade, text) {
    const sj = normText(subject), gr = String(grade || ''), tx = normText(text);
    if (!sj || sj.includes('công nghệ') || sj.includes('cong nghe')) {
      if (/10/.test(gr)) return 'cn10';
      if (/11/.test(gr)) return 'cn11';
      if (/12/.test(gr)) return 'cn12';
      if (/hình chiếu|bản vẽ|trục đo|phối cảnh|thiết kế kĩ thuật/.test(tx)) return 'cn10';
      if (/động cơ đốt trong|trục khuỷu|gia công cơ khí|truyền lực|phanh|vành lái/.test(tx)) return 'cn11';
      if (/ba pha|cổng logic|op-amp|khuếch đại thuật toán|vi điều khiển|arduino/.test(tx)) return 'cn12';
    }
    return '';
  }

  // Tìm các hình SGK khớp phạm vi bài học / chủ đề đã chọn
  function matchForScope(opts) {
    opts = opts || {};
    let bookId = String(opts.bookId || '').replace(/^db_/, '');
    if (!['cn10', 'cn11', 'cn12'].includes(bookId)) {
      bookId = inferBookId(opts.subject, opts.grade, opts.text);
    }
    if (!bookId) return [];
    const pool = FIGURES.filter(f => f.bookId === bookId);
    const nums = Array.isArray(opts.lessonNums) && opts.lessonNums.length ? new Set(opts.lessonNums.map(n => parseInt(n, 10))) : null;
    if (nums && nums.size) {
      const direct = pool.filter(f => f.lessons.some(l => nums.has(l)));
      if (direct.length) return direct;
    }
    const tx = normText(opts.text);
    if (tx) {
      // Thử bắt "Bài N" trong văn bản
      const foundNums = new Set();
      let m; const re = /\bbài\s*(\d{1,2})\b/gi;
      while ((m = re.exec(tx))) foundNums.add(parseInt(m[1], 10));
      const scored = pool.map(f => {
        let sc = 0;
        if (f.lessons.some(l => foundNums.has(l))) sc += 10;
        (f.keywords || []).forEach(kw => { if (tx.includes(normText(kw))) sc += 3; });
        return { f, sc };
      }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc);
      if (scored.length) return scored.map(x => x.f);
    }
    // Nếu chọn cả cuốn hoặc chưa khớp từ khóa riêng lẻ -> trả toàn bộ hình của cuốn đó
    return nums ? [] : pool;
  }

  // Ghép hình SGK tương ứng với từng dòng ma trận trong exam.js
  function matchForMatrixRow(bookId, row) {
    const pool = bookId ? FIGURES.filter(f => f.bookId === bookId) : FIGURES;
    const tx = normText((row && row.noiDung || '') + ' ' + (row && row.yeuCau || ''));
    const nums = new Set();
    let m; const re = /\bbài\s*(\d{1,2})\b/gi;
    while ((m = re.exec(tx))) nums.add(parseInt(m[1], 10));
    const scored = pool.map(f => {
      let sc = 0;
      if (f.lessons.some(l => nums.has(l))) sc += 10;
      (f.keywords || []).forEach(kw => { if (tx.includes(normText(kw))) sc += 3; });
      return { f, sc };
    }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc);
    return scored.map(x => x.f);
  }

  const API = {
    all: () => FIGURES.slice(),
    get: id => MAP[String(id || '').replace(/^sgk:/, '')] || null,
    byBook: bookId => FIGURES.filter(f => f.bookId === bookId),
    inferBookId,
    matchForScope,
    matchForMatrixRow
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.SGKFigures = API;
})(typeof window !== 'undefined' ? window : this);
