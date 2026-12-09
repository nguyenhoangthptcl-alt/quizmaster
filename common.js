/* Hàm dùng chung cho trang học sinh (index.html) và trang giáo viên (giaovien.html) */
(function () {
  const QM = (window.QM = {});

  QM.escapeHtml = function (str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  };

  QM.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // ---------- Toast ----------
  QM.toast = function (msg, type) {
    let c = document.getElementById('toast-container');
    if (!c) {
      c = document.createElement('div');
      c.id = 'toast-container';
      c.className = 'fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none';
      document.body.appendChild(c);
    }
    const colors = {
      success: 'bg-emerald-600 border-emerald-500', error: 'bg-rose-600 border-rose-500',
      info: 'bg-purple-600 border-purple-500'
    };
    const t = document.createElement('div');
    t.className = 'px-4 py-3 rounded-xl shadow-2xl border text-xs sm:text-sm font-semibold text-white flex items-center gap-2 transition-all duration-300 translate-y-4 opacity-0 pointer-events-auto max-w-xs ' + (colors[type] || colors.info);
    t.innerHTML = '<span>🔔</span><span>' + QM.escapeHtml(msg) + '</span>';
    c.appendChild(t);
    requestAnimationFrame(() => t.classList.remove('translate-y-4', 'opacity-0'));
    setTimeout(() => { t.classList.add('opacity-0'); setTimeout(() => t.remove(), 300); }, 4000);
  };

  // ---------- Âm thanh (Web Audio) ----------
  class SoundFX {
    constructor() { this.ctx = null; this.isMuted = false; }
    tone(freq, type, dur, gain) {
      if (this.isMuted) return;
      try {
        if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = type || 'sine';
        o.frequency.setValueAtTime(freq, this.ctx.currentTime);
        g.gain.setValueAtTime(gain || 0.1, this.ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + (dur || 0.15));
        o.connect(g); g.connect(this.ctx.destination);
        o.start(); o.stop(this.ctx.currentTime + (dur || 0.15));
      } catch (e) { /* bỏ qua */ }
    }
    correct() { this.tone(523.25, 'triangle', .12, .15); setTimeout(() => this.tone(659.25, 'triangle', .12, .15), 100); setTimeout(() => this.tone(783.99, 'triangle', .25, .2), 200); }
    wrong() { this.tone(220, 'sawtooth', .2, .15); setTimeout(() => this.tone(180, 'sawtooth', .3, .15), 150); }
    tick() { this.tone(880, 'sine', .04, .05); }
    cheer() { [440, 554, 659, 880].forEach((f, i) => setTimeout(() => this.tone(f, 'triangle', .3, .15), i * 120)); }
  }
  QM.sound = new SoundFX();


  // ---------- Chấm bài giao (dùng chung cho trang học sinh và trang giáo viên) ----------
  QM.arr = function (v) {
    if (Array.isArray(v)) return v;
    if (v && typeof v === 'object') return Object.keys(v).sort((a, b) => a - b).map(k => v[k]);
    return [];
  };
  QM.normSa = function (v) {
    if (v === null || v === undefined) return '';
    const s = String(v).trim().replace(/[−–—]/g, '-').replace(/\s+/g, ' ');
    if (/^[+-]?\d+([.,]\d+)?$/.test(s)) {
      const n = Number(s.replace(',', '.').replace(/^\+/, ''));
      if (isFinite(n)) return String(n);
    }
    return s.toLowerCase();
  };
  QM.matchSa = function (ans, keyAns) {
    const a = QM.normSa(ans);
    if (!a) return false;
    const list = Array.isArray(keyAns) ? keyAns : String(keyAns === null || keyAns === undefined ? '' : keyAns).split(/\s*\|\s*/);
    return list.some(k => { const nk = QM.normSa(k); return nk && a === nk; });
  };
  // qs: [{t:'mcq'|'tf'|'sa'}]; key: [{a: chỉ số đáp án | [4 boolean] | chuỗi đáp án ngắn}]; ans: {q0: số | "TFT-" | chuỗi}
  // Câu đúng/sai: đúng 1 ý = 10%, 2 ý = 25%, 3 ý = 50%, 4 ý = 100% (trọng số wTf, mặc định bằng 4 câu nhiều lựa chọn)
  QM.scoreAssign = function (qs, key, ans, opt) {
    opt = opt || {}; ans = ans || {}; const wTf = opt.wTf || 4, wSa = opt.wSa || 1;
    let earned = 0, max = 0, nOk = 0; const detail = [];
    qs.forEach((q, i) => {
      const k = key[i] || {}, a = ans['q' + i], isSa = q.t === 'sa' || q.t === 'short';
      if (opt.onlyAnswered && (a === undefined || (isSa && !String(a).trim()))) { detail.push(null); return; }
      if (q.t === 'tf') {
        max += wTf; const str = typeof a === 'string' ? a : '', ka = QM.arr(k.a); let c = 0;
        for (let j = 0; j < 4; j++) { const ch = str.charAt(j); if ((ch === 'T' && ka[j] === true) || (ch === 'F' && ka[j] === false)) c++; }
        const f = [0, 0.1, 0.25, 0.5, 1][c]; earned += wTf * f; if (c === 4) nOk++;
        detail.push({ type: 'tf', c, f });
      } else if (isSa) {
        max += wSa; const ok = QM.matchSa(a, k.a); if (ok) { earned += wSa; nOk++; }
        detail.push({ type: 'sa', ok });
      } else {
        max += 1; const ok = a !== undefined && a === k.a; if (ok) { earned += 1; nOk++; }
        detail.push({ type: 'mcq', ok });
      }
    });
    return { earned, max, score10: max ? Math.round(earned / max * 1000) / 100 : 0, nOk, detail };
  };

  // ---------- Tải file về máy (chạy ổn định trên Chrome, Edge, Firefox, Safari, Cốc Cốc) ----------
  // Lỗi cũ: thẻ <a> không được gắn vào trang và link bị thu hồi ngay sau click()
  // => nhiều trình duyệt báo "Không có tệp / Failed" hoặc không tải gì cả.
  QM.download = function (blob, name) {
    try {
      if (window.navigator && window.navigator.msSaveOrOpenBlob) { window.navigator.msSaveOrOpenBlob(blob, name); return true; }
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
      document.body.appendChild(a); a.click();
      setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 5000);
      return true;
    } catch (e) { QM.toast('Không tải được file: ' + (e && e.message || e), 'error'); return false; }
  };

  // Tên file an toàn (giữ tiếng Việt, bỏ ký tự Windows không cho phép)
  QM.safeFileName = function (s, fallback) {
    const v = String(s || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 80);
    return v || fallback || 'file';
  };
  QM.stamp = function () {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}h${p(d.getMinutes())}`;
  };

  // CSV dùng dấu chấm phẩy (đúng chuẩn Excel tiếng Việt), có BOM để hiển thị đúng dấu
  QM.exportCsv = function (header, rows, fileName) {
    const cell = c => {
      if (c === null || c === undefined) return '';
      if (typeof c === 'number') return String(c).replace('.', ',');
      return '"' + String(c).replace(/"/g, '""') + '"';
    };
    const csv = '\ufeff' + [header].concat(rows).map(r => r.map(cell).join(';')).join('\r\n');
    return QM.download(new Blob([csv], { type: 'text/csv;charset=utf-8' }), fileName.replace(/\.csv$/i, '') + '.csv');
  };

  // Xuất file Excel thật (.xlsx) bằng JSZip, không cần thư viện ngoài.
  // opt = { fileName, sheetName, title, info: [dòng mô tả], header: [...], rows: [[...]], widths: [...], decimals: [chỉ số cột 2 chữ số thập phân] }
  QM.exportExcel = async function (opt) {
    if (!window.JSZip) {
      QM.toast('Không tìm thấy thư viện Excel, chuyển sang tải file CSV.', 'info');
      return QM.exportCsv(opt.header, opt.rows, opt.fileName);
    }
    const xml = s => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const colName = i => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
    const dec = new Set(opt.decimals || []);
    const lines = []; let r = 0;
    const strCell = (ref, v, s) => `<c r="${ref}" t="inlineStr" s="${s}"><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
    if (opt.title) { r++; lines.push(`<row r="${r}" ht="22" customHeight="1">${strCell('A' + r, opt.title, 4)}</row>`); }
    (opt.info || []).forEach(t => { r++; lines.push(`<row r="${r}">${strCell('A' + r, t, 5)}</row>`); });
    if (opt.title || (opt.info || []).length) { r++; lines.push(`<row r="${r}"/>`); }
    r++; const headRow = r;
    lines.push(`<row r="${r}" ht="30" customHeight="1">` + opt.header.map((h, c) => strCell(colName(c) + r, h, 1)).join('') + '</row>');
    opt.rows.forEach(row => {
      r++;
      lines.push(`<row r="${r}">` + opt.header.map((_, c) => {
        const v = row[c], ref = colName(c) + r;
        if (typeof v === 'number' && isFinite(v)) return `<c r="${ref}" s="${dec.has(c) ? 3 : 2}"><v>${v}</v></c>`;
        if (v === null || v === undefined || v === '') return `<c r="${ref}" s="2"/>`;
        return strCell(ref, v, 2);
      }).join('') + '</row>');
    });
    const widths = opt.header.map((h, c) => {
      if (opt.widths && opt.widths[c]) return opt.widths[c];
      const len = Math.max(String(h).length, ...opt.rows.map(x => String(x[c] === null || x[c] === undefined ? '' : x[c]).length));
      return Math.min(60, Math.max(8, len + 3));
    });
    const sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      `<sheetViews><sheetView workbookViewId="0"><pane ySplit="${headRow}" topLeftCell="A${headRow + 1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
      '<cols>' + widths.map((w, c) => `<col min="${c + 1}" max="${c + 1}" width="${w}" customWidth="1"/>`).join('') + '</cols>' +
      '<sheetData>' + lines.join('') + '</sheetData>' +
      `<autoFilter ref="A${headRow}:${colName(opt.header.length - 1)}${Math.max(headRow, r)}"/>` +
      '<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/></worksheet>';
    const sheetName = xml((opt.sheetName || 'Bang diem').replace(/[\[\]:*?\/\\]/g, ' ').slice(0, 31));
    const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<numFmts count="1"><numFmt numFmtId="164" formatCode="0.00"/></numFmts>' +
      '<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><color rgb="FF1F4E79"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF555555"/><name val="Calibri"/></font></fonts>' +
      '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDDEBF7"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FF999999"/></left><right style="thin"><color rgb="FF999999"/></right><top style="thin"><color rgb="FF999999"/></top><bottom style="thin"><color rgb="FF999999"/></bottom><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="6">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>' +
      '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
      '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
      '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
      '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    const zip = new JSZip();
    zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
    zip.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    zip.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${sheetName}" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'${sheetName.replace(/'/g, "''")}'!$A$${headRow}:$${colName(opt.header.length - 1)}$${Math.max(headRow, r)}</definedName></definedNames></workbook>`);
    zip.file('xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
    zip.file('xl/worksheets/sheet1.xml', sheet);
    zip.file('xl/styles.xml', styles);
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', compression: 'DEFLATE' });
    return QM.download(blob, opt.fileName.replace(/\.xlsx$/i, '') + '.xlsx');
  };

  // ---------- Firebase ----------
  QM.firebaseReady = function () {
    const c = (window.QM_CONFIG || {}).firebase || {};
    return !!(c.apiKey && c.databaseURL && c.projectId);
  };

  // appName: 'giaovien' (mặc định) hoặc 'student'. persistence: 'local' | 'session'
  QM.initFirebase = function (appName, persistence) {
    if (!QM.firebaseReady() || !window.firebase) return null;
    const cfg = QM_CONFIG.firebase;
    let app;
    try { app = firebase.app(appName); } catch (e) { app = firebase.initializeApp(cfg, appName); }
    const auth = app.auth();
    const p = persistence === 'session' ? firebase.auth.Auth.Persistence.SESSION : firebase.auth.Auth.Persistence.LOCAL;
    const ready = auth.setPersistence(p).catch(() => {});
    const db = app.database();
    const fb = { app, auth, db, ready, offset: 0 };
    db.ref('.info/serverTimeOffset').on('value', s => { fb.offset = s.val() || 0; });
    fb.now = () => Date.now() + fb.offset;
    return fb;
  };

  QM.TS = function () { return firebase.database.ServerValue.TIMESTAMP; };

  QM.fbError = function (e) {
    const code = (e && e.code) || '';
    const map = {
      'auth/operation-not-allowed': 'Chưa bật phương thức đăng nhập trong Firebase (xem HUONG_DAN.md, Bước 1.3).',
      'auth/admin-restricted-operation': 'Chưa bật đăng nhập Ẩn danh (Anonymous) trong Firebase (HUONG_DAN.md, Bước 1.3).',
      'auth/email-already-in-use': 'Tên đăng nhập này đã tồn tại.',
      'auth/weak-password': 'Mật khẩu quá yếu (tối thiểu 6 ký tự).',
      'auth/wrong-password': 'Sai mật khẩu.',
      'auth/invalid-credential': 'Sai tên đăng nhập hoặc mật khẩu.',
      'auth/user-not-found': 'Không tìm thấy tài khoản.',
      'auth/too-many-requests': 'Thử quá nhiều lần, vui lòng đợi vài phút rồi thử lại.',
      'auth/network-request-failed': 'Mất kết nối mạng.',
      'PERMISSION_DENIED': 'Không đủ quyền (kiểm tra đã dán firebase-rules.json vào Firebase chưa).'
    };
    if (map[code]) return map[code];
    if (e && /permission_denied/i.test(e.message || '')) return map.PERMISSION_DENIED;
    return (e && e.message) || 'Lỗi không xác định';
  };
})();
