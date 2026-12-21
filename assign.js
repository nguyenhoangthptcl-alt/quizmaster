/* Giao bài luyện tập / kiểm tra ở nhà: tạo bài, danh sách, kết quả */
(function () {
  const $ = id => document.getElementById(id);
  const esc = QM.escapeHtml;
  const app = () => window.QMApp;
  const A = { inited: false, list: {}, stats: {}, tab: 'create', cur: null, rows: [], meta: null };
  const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const fmt = n => String(Math.round(n * 100) / 100).replace('.', ',');
  const isTf = q => q && q.type === 'tf';
  const isSa = q => q && (q.type === 'sa' || q.type === 'short');
  const isMcq = q => q && !isTf(q) && !isSa(q);
  const pageUrl = code => { const u = new URL('luyentap.html', location.href); u.search = ''; u.hash = ''; u.searchParams.set('code', code); return u.href; };

  /* ---------- Nguồn câu hỏi ---------- */
  let sources = [];
  function refreshSources() {
    const a = app(); sources = [{ id: 'cur', label: '📝 Bộ đề đang soạn ở tab Tạo đề', quiz: a.getQuiz() }];
    a.getLibrary().forEach(q => sources.push({ id: q.key, label: `${q.title} (${q.count || (q.questions || []).length} câu)`, quiz: q }));
    const cur = $('as-src').value;
    $('as-src').innerHTML = sources.map(s => `<option value="${esc(s.id)}">${esc(s.label)}</option>`).join('');
    if (sources.some(s => s.id === cur)) $('as-src').value = cur;
    onSrc();
  }
  const counts = quiz => {
    const qs = (quiz && quiz.questions) || [];
    const tf = qs.filter(isTf).length, sa = qs.filter(isSa).length, img = qs.filter(q => q && (q.image || q.img)).length;
    return { mcq: qs.length - tf - sa, tf, sa, img };
  };
  function onSrc() {
    const s = sources.find(x => x.id === $('as-src').value) || sources[0]; if (!s) return;
    const c = counts(s.quiz);
    $('as-src-info').textContent = `Có ${c.mcq} câu nhiều lựa chọn, ${c.tf} câu đúng/sai` + (c.sa ? `, ${c.sa} câu trả lời ngắn` : '') + (c.img ? ` (🖼️ ${c.img} câu có hình).` : '.');
    $('as-n-mcq').value = c.mcq; $('as-n-tf').value = c.tf;
    $('as-t-mcq').checked = c.mcq > 0; $('as-t-tf').checked = c.tf > 0;
    if ($('as-sa-wrap')) {
      $('as-sa-wrap').classList.toggle('hidden', !c.sa);
      $('as-sa-wrap').classList.toggle('flex', c.sa > 0);
      if ($('as-n-sa')) $('as-n-sa').value = c.sa;
      if ($('as-t-sa')) $('as-t-sa').checked = c.sa > 0;
    }
    if (!$('as-title').dataset.edited) $('as-title').value = s.quiz.title || '';
  }
  $('as-src').addEventListener('change', () => { $('as-title').dataset.edited = ''; onSrc(); });
  $('as-title').addEventListener('input', () => { $('as-title').dataset.edited = '1'; });
  document.querySelectorAll('input[name="as-mode"]').forEach(r => r.addEventListener('change', () => {
    $('as-test-opts').classList.toggle('hidden', document.querySelector('input[name="as-mode"]:checked').value !== 'test');
  }));

  /* ---------- Tạo bài giao ---------- */
  function sample(arr, n) {
    n = Math.max(0, n);
    if (!n || !arr.length) return [];
    if (n >= arr.length) return arr.slice();
    return QM.shuffle(arr.map((_, i) => i)).slice(0, n).sort((a, b) => a - b).map(i => arr[i]);
  }
  async function create() {
    const a = app(), s = sources.find(x => x.id === $('as-src').value);
    if (!s) return;
    const title = $('as-title').value.trim(); if (!title) return QM.toast('Hãy nhập tên bài giao.', 'error');
    const all = s.quiz.questions || [];
    const mcq = $('as-t-mcq').checked ? sample(all.filter(isMcq), parseInt($('as-n-mcq').value, 10) || 0) : [];
    const tf = $('as-t-tf').checked ? sample(all.filter(isTf), parseInt($('as-n-tf').value, 10) || 0) : [];
    const sa = ($('as-t-sa') && $('as-t-sa').checked) ? sample(all.filter(isSa), parseInt($('as-n-sa').value, 10) || 0) : [];
    if (!mcq.length && !tf.length && !sa.length) return QM.toast('Bài giao chưa có câu hỏi nào. Kiểm tra loại câu hỏi và số câu.', 'error');
    const mode = document.querySelector('input[name="as-mode"]:checked').value;
    const tl = mode === 'test' ? Math.max(1, parseInt($('as-time').value, 10) || 30) : 0;
    const ts = v => { const t = v ? new Date(v).getTime() : 0; return isFinite(t) ? t : 0; };
    const openAt = mode === 'test' ? ts($('as-open').value) : 0, closeAt = mode === 'test' ? ts($('as-close').value) : 0;
    if (openAt && closeAt && closeAt <= openAt) return QM.toast('Thời điểm đóng phải sau thời điểm mở.', 'error');
    const qs = [], key = [];
    // Luôn cố định thứ tự các phần theo chuẩn đề thi Bộ GD&ĐT: Phần I -> Phần II -> Phần III (nếu có)
    mcq.forEach(q => { const im = q.image || q.img; qs.push({ t: 'mcq', q: q.question, o: q.options.slice(0, 4), ...(im ? { img: im } : {}) }); key.push({ a: q.answer, e: q.explanation || '' }); });
    tf.forEach(q => { const im = q.image || q.img; qs.push({ t: 'tf', q: q.question, s: q.statements.map(x => x.text), ...(im ? { img: im } : {}) }); key.push({ a: q.statements.map(x => !!x.answer), e: q.statements.map(x => x.explanation || '') }); });
    sa.forEach(q => { const im = q.image || q.img; qs.push({ t: 'sa', q: q.question, ...(im ? { img: im } : {}) }); key.push({ a: q.answer !== undefined ? q.answer : '', e: q.explanation || '' }); });
    const u = a.user(), db = a.db();
    $('as-create').disabled = true; $('as-msg').textContent = 'Đang tạo...';
    try {
      let code = null;
      for (let i = 0; i < 12 && !code; i++) {
        const c = Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
        if ((await db.ref(`assign/${c}/meta`).once('value')).exists()) continue;
        try {
          const lockMax = mode === 'test' ? parseInt(($('as-lock') && $('as-lock').value) || '3', 10) : 0;
          const metaRec = { ownerUid: u.uid, ownerUsername: u.username, ownerName: u.displayName || u.username, title, subject: s.quiz.subject || '', grade: s.quiz.grade || '', mode, timeLimit: tl, openAt, closeAt, attempts: mode === 'test' ? 1 : 0, status: 'open', shuffle: $('as-shuffle').checked, reveal: $('as-reveal').value, lockMax, nMcq: mcq.length, nTf: tf.length, createdAt: QM.TS() };
          if (sa.length) metaRec.nSa = sa.length;
          await db.ref(`assign/${c}/meta`).set(metaRec);
          code = c;
        } catch (e) { if (i === 11) throw e; }
      }
      if (!code) throw new Error('Không tạo được mã bài, thử lại.');
      await db.ref(`assign/${code}/q`).set(qs);
      await db.ref(`assign/${code}/key`).set(key);
      await db.ref(`userAssign/${u.username}/${code}`).set({ title, mode, status: 'open', n: qs.length, createdAt: QM.TS() });
      $('as-link').value = pageUrl(code); $('as-code').textContent = code; $('as-created').classList.remove('hidden');
      QM.toast('Đã tạo bài giao, mã ' + code, 'success'); QM.sound.cheer();
    } catch (e) { QM.toast('Không tạo được: ' + QM.fbError(e), 'error'); }
    finally { $('as-create').disabled = false; $('as-msg').textContent = ''; }
  }
  $('as-create').onclick = create;
  $('as-copy').onclick = () => { navigator.clipboard && navigator.clipboard.writeText($('as-link').value); QM.toast('Đã chép link bài giao.', 'success'); };

  /* ---------- Chuyển tab Tạo giao bài / Bài đã giao ---------- */
  function setTab(tab) {
    A.tab = tab === 'list' ? 'list' : 'create';
    if ($('as-panel-create')) $('as-panel-create').classList.toggle('hidden', A.tab !== 'create');
    if ($('as-panel-list')) $('as-panel-list').classList.toggle('hidden', A.tab !== 'list');
    if ($('as-tabs') && $('as-tabs').querySelectorAll) {
      $('as-tabs').querySelectorAll('[data-as-tab]').forEach(b => b.classList.toggle('on', b.dataset.asTab === A.tab));
    }
    if (A.tab === 'list') { renderList(); loadAllStats(false); }
  }
  if ($('as-tabs')) {
    $('as-tabs').addEventListener('click', e => {
      const b = e.target.closest('[data-as-tab]');
      if (b) setTab(b.dataset.asTab);
    });
  }
  if ($('as-goto-list')) $('as-goto-list').onclick = () => setTab('list');
  if ($('as-goto-create')) $('as-goto-create').onclick = () => setTab('create');
  if ($('as-search')) $('as-search').addEventListener('input', () => renderList());
  if ($('as-filter')) $('as-filter').addEventListener('change', () => renderList());
  if ($('as-refresh-stats')) $('as-refresh-stats').onclick = () => loadAllStats(true);

  /* ---------- Thống kê từng thẻ bài giao ---------- */
  function calcScores(meta, qs, key, subs) {
    const test = (meta && meta.mode) === 'test';
    const scores = [];
    Object.keys(subs || {}).forEach(uid => {
      const si = subs[uid];
      const atts = Object.keys((si && si.att) || {}).sort((x, y) => parseInt(x.slice(1), 10) - parseInt(y.slice(1), 10)).map(n => ({ n, ...si.att[n] }));
      if (!atts.length) return;
      const scored = atts.map(at => ({ at, r: QM.scoreAssign(qs, key, at.a || {}, { onlyAnswered: !test }) })).filter(x => test || x.r.max > 0);
      if (!scored.length) return;
      const best = scored.reduce((p, c) => c.r.score10 > p.r.score10 ? c : p, scored[0]);
      const used = test ? scored[0] : best;
      scores.push(used.r.score10);
    });
    const n = scores.length;
    if (!n) return { n: 0, avg: 0, pass: 0, pG: 0, pK: 0, pT: 0, pY: 0, cG: 0, cK: 0, cT: 0, cY: 0 };
    const avg = scores.reduce((a, b) => a + b, 0) / n;
    let cG = 0, cK = 0, cT = 0, cY = 0;
    scores.forEach(s => { if (s >= 8) cG++; else if (s >= 6.5) cK++; else if (s >= 5) cT++; else cY++; });
    const pct = c => Math.round(c / n * 100);
    return { n, avg, pass: pct(cG + cK + cT), pG: pct(cG), pK: pct(cK), pT: pct(cT), pY: pct(cY), cG, cK, cT, cY };
  }

  function statBoxHtml(st) {
    if (!st) return '<div class="text-[11px] text-slate-500 italic py-2">⏳ Đang tải thống kê...</div>';
    if (!st.n) return '<div class="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px] text-slate-400 text-center">👥 Chưa có học sinh nào làm bài</div>';
    return `<div class="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
      <div class="grid grid-cols-3 gap-1 text-center">
        <div><div class="text-[10px] text-slate-400">Học sinh</div><div class="font-black text-xs text-white">👥 ${st.n}</div></div>
        <div><div class="text-[10px] text-slate-400">Điểm TB</div><div class="font-black text-xs text-yellow-300">${fmt(st.avg)}</div></div>
        <div><div class="text-[10px] text-slate-400">Đạt ≥5đ</div><div class="font-black text-xs ${st.pass >= 70 ? 'text-emerald-300' : (st.pass >= 50 ? 'text-amber-300' : 'text-rose-300')}">${st.pass}%</div></div>
      </div>
      <div class="h-2 rounded-full overflow-hidden flex bg-slate-800" title="Giỏi (≥8): ${st.cG} HS • Khá (6,5–8): ${st.cK} HS • TB (5–6,5): ${st.cT} HS • Chưa đạt (<5): ${st.cY} HS">
        ${st.pG ? `<div class="bg-emerald-500 h-full" style="width:${st.pG}%"></div>` : ''}
        ${st.pK ? `<div class="bg-sky-500 h-full" style="width:${st.pK}%"></div>` : ''}
        ${st.pT ? `<div class="bg-amber-400 h-full" style="width:${st.pT}%"></div>` : ''}
        ${st.pY ? `<div class="bg-rose-500 h-full" style="width:${st.pY}%"></div>` : ''}
      </div>
      <div class="flex flex-wrap justify-between gap-x-1.5 text-[10px] text-slate-400 font-medium">
        <span class="text-emerald-300">Giỏi ${st.pG}%</span>
        <span class="text-sky-300">Khá ${st.pK}%</span>
        <span class="text-amber-300">TB ${st.pT}%</span>
        <span class="text-rose-300">Yếu ${st.pY}%</span>
      </div>
    </div>`;
  }

  function updateSummaryBar() {
    const bar = $('as-summary-bar'); if (!bar) return;
    const codes = Object.keys(A.list || {});
    let totalStu = 0, loaded = 0;
    codes.forEach(c => { if (A.stats[c]) { totalStu += A.stats[c].n; loaded++; } });
    bar.textContent = codes.length ? `${codes.length} bài giao • ${totalStu} lượt HS đã làm` : '';
  }

  async function loadAllStats(force) {
    const a = app(); if (!a || !a.db) return;
    const db = a.db();
    const codes = Object.keys(A.list || {}).filter(c => force || !A.stats[c]);
    if (!codes.length) { updateSummaryBar(); return; }
    const btn = $('as-refresh-stats');
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Đang tải...'; }
    try {
      for (let i = 0; i < codes.length; i += 4) {
        const batch = codes.slice(i, i + 4);
        await Promise.all(batch.map(async code => {
          try {
            const [m, q, k, s] = await Promise.all(['meta', 'q', 'key', 'subs'].map(n => db.ref(`assign/${code}/${n}`).once('value')));
            const st = calcScores(m.val() || A.list[code] || {}, QM.arr(q.val()), QM.arr(k.val()), s.val() || {});
            A.stats[code] = st;
            const box = $('as-stat-' + code);
            if (box) box.innerHTML = statBoxHtml(st);
          } catch (e) { }
        }));
        updateSummaryBar();
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '🔄 Cập nhật thống kê'; }
      updateSummaryBar();
    }
  }

  /* ---------- Danh sách dạng thẻ ô bàn cờ ---------- */
  function renderList() {
    const allItems = Object.entries(A.list).map(([code, v]) => ({ code, ...v })).sort((x, y) => (y.createdAt || 0) - (x.createdAt || 0));
    if ($('as-count')) $('as-count').textContent = allItems.length;
    const qStr = ($('as-search') ? $('as-search').value : '').trim().toLowerCase();
    const flt = $('as-filter') ? $('as-filter').value : 'all';
    const items = allItems.filter(it => {
      if (qStr && !String(it.title || '').toLowerCase().includes(qStr) && !String(it.code || '').toLowerCase().includes(qStr)) return false;
      if (flt === 'test' && it.mode !== 'test') return false;
      if (flt === 'practice' && it.mode === 'test') return false;
      if (flt === 'open' && it.status === 'closed') return false;
      if (flt === 'closed' && it.status !== 'closed') return false;
      return true;
    });
    updateSummaryBar();
    if (!allItems.length) {
      $('as-list').innerHTML = '<div class="col-span-full card p-8 text-center text-sm text-slate-500 italic">Chưa giao bài nào. Bấm <b>📝 Tạo giao bài</b> để tạo bài đầu tiên.</div>';
      return;
    }
    if (!items.length) {
      $('as-list').innerHTML = '<div class="col-span-full card p-6 text-center text-sm text-slate-500 italic">Không tìm thấy bài giao phù hợp với bộ lọc.</div>';
      return;
    }
    $('as-list').innerHTML = items.map(it => {
      const isTest = it.mode === 'test', isClosed = it.status === 'closed';
      const dateStr = it.createdAt ? new Date(it.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      return `<div class="as-card card p-4 flex flex-col justify-between gap-3 border hover:border-purple-500/60 transition shadow-sm">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-1.5 text-[11px]">
            <span class="px-2 py-0.5 rounded-full font-bold ${isTest ? 'bg-rose-950 text-rose-300 border border-rose-800/60' : 'bg-emerald-950 text-emerald-300 border border-emerald-800/60'}">${isTest ? '🎯 Kiểm tra' : '📘 Tự luyện'}</span>
            <span class="font-mono font-extrabold text-yellow-300 tracking-wider bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">${esc(it.code)}</span>
          </div>
          <div class="font-bold text-white text-sm leading-snug line-clamp-2 min-h-[2.5rem]" title="${esc(it.title)}">${esc(it.title)}</div>
          <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
            <span>${it.n || '?'} câu • ${isClosed ? '<span class="text-rose-300 font-semibold">● Đã đóng</span>' : '<span class="text-emerald-300 font-semibold">● Đang mở</span>'}</span>
            <span class="text-[10px] text-slate-500">${esc(dateStr)}</span>
          </div>
        </div>
        <div id="as-stat-${esc(it.code)}">${statBoxHtml(A.stats[it.code])}</div>
        <div class="grid grid-cols-4 gap-1.5 pt-2 border-t border-slate-800/80">
          <button class="btn btn-p !px-2 !py-1.5 !text-[11px] col-span-2" data-as="res" data-c="${esc(it.code)}">📊 Kết quả</button>
          <button class="btn btn-g !px-2 !py-1.5 !text-[11px]" data-as="link" data-c="${esc(it.code)}" title="Chép link gửi học sinh">🔗</button>
          <button class="btn btn-g !px-1.5 !py-1.5 !text-[11px]" data-as="toggle" data-c="${esc(it.code)}" title="${isClosed ? 'Mở lại bài' : 'Đóng bài'}">${isClosed ? '▶️' : '⏸'}</button>
        </div>
        <div class="flex justify-end -mt-1.5"><button class="text-[11px] text-slate-500 hover:text-rose-400" data-as="del" data-c="${esc(it.code)}">🗑 Xóa bài giao</button></div>
      </div>`;
    }).join('');
  }
  $('as-list').addEventListener('click', async e => {
    const b = e.target.closest('[data-as]'); if (!b) return;
    const code = b.dataset.c, a = app(), db = a.db(), u = a.user(), it = A.list[code]; if (!it) return;
    try {
      if (b.dataset.as === 'link') { navigator.clipboard && navigator.clipboard.writeText(pageUrl(code)); QM.toast('Đã chép link: ' + pageUrl(code), 'success'); }
      else if (b.dataset.as === 'res') showResults(code);
      else if (b.dataset.as === 'toggle') {
        const st = it.status === 'closed' ? 'open' : 'closed';
        await db.ref(`assign/${code}/meta/status`).set(st); await db.ref(`userAssign/${u.username}/${code}/status`).set(st);
        QM.toast(st === 'closed' ? 'Đã đóng bài: học sinh không bắt đầu làm mới được.' : 'Đã mở lại bài.', 'info');
      } else if (b.dataset.as === 'del') {
        if (!confirm(`Xóa bài giao “${it.title}” cùng toàn bộ kết quả của học sinh?`)) return;
        await db.ref(`assign/${code}`).remove(); await db.ref(`userAssign/${u.username}/${code}`).remove();
        if (A.cur === code) $('as-res-card').classList.add('hidden');
        QM.toast('Đã xóa bài giao.', 'success');
      }
    } catch (x) { QM.toast(QM.fbError(x), 'error'); }
  });

  /* ---------- Kết quả ---------- */
  async function showResults(code) {
    const db = app().db(); A.cur = code;
    $('as-res-card').classList.remove('hidden'); $('as-res-title').textContent = 'Đang tải kết quả...';
    if ($('as-res-card').scrollIntoView) $('as-res-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    try {
      const [m, q, k, s] = await Promise.all(['meta', 'q', 'key', 'subs'].map(n => db.ref(`assign/${code}/${n}`).once('value')));
      const meta = m.val() || {}, qs = QM.arr(q.val()), key = QM.arr(k.val()), subs = s.val() || {};
      A.meta = meta; const test = meta.mode === 'test', tl = (meta.timeLimit || 0) * 60 * 1000;
      const rows = []; const itemStat = qs.map(() => ({ n: 0, sum: 0 }));
      Object.keys(subs).forEach(uid => {
        const si = subs[uid], atts = Object.keys(si.att || {}).sort((x, y) => parseInt(x.slice(1), 10) - parseInt(y.slice(1), 10)).map(n => ({ n, ...si.att[n] }));
        if (!atts.length) return;
        const scored = atts.map(at => ({ at, r: QM.scoreAssign(qs, key, at.a || {}, { onlyAnswered: !test }) })).filter(x => test || x.r.max > 0);
        if (!scored.length) return;
        const best = scored.reduce((p, c) => c.r.score10 > p.r.score10 ? c : p, scored[0]);
        const used = test ? scored[0] : best;
        const dur = used.at.sub && used.at.st ? (used.at.sub - used.at.st) / 60000 : null;
        let note = '';
        const vio = (used.at && used.at.vio) || 0;
        if (test) {
          if (used.at.vauto) note = 'Bị thu bài do rời màn hình thi quá số lần cho phép';
          else if (!used.at.sub) note = 'Chưa nộp (tính theo phần đã lưu)';
          else if (tl && used.at.sub - used.at.st > tl + 45000) note = 'Nộp quá giờ';
        }
        rows.push({ uid, name: si.name || '(chưa nhập tên)', cls: si.cls || '', attempts: atts.length, score: used.r.score10, nOk: used.r.nOk, dur, last: used.at.sub || used.at.st, vio, note });
        used.r.detail.forEach((d, i) => { if (!d) return; itemStat[i].n++; itemStat[i].sum += d.type === 'tf' ? d.f : (d.ok ? 1 : 0); });
      });
      rows.sort((x, y) => y.score - x.score || x.name.localeCompare(y.name));
      A.rows = rows; A.nQ = qs.length;
      A.stats[code] = calcScores(meta, qs, key, subs);
      const cbox = $('as-stat-' + code); if (cbox) cbox.innerHTML = statBoxHtml(A.stats[code]);
      updateSummaryBar();
      $('as-res-title').textContent = `Kết quả: ${meta.title || code} (${test ? 'kiểm tra' : 'tự luyện'}, mã ${code})`;
      const sc = rows.map(r => r.score), avg = sc.length ? sc.reduce((a, b) => a + b, 0) / sc.length : 0;
      const card = (l, v) => `<div class="rounded-xl bg-slate-900 border border-slate-800 p-2"><div class="text-slate-400">${l}</div><div class="text-lg font-black text-white">${v}</div></div>`;
      $('as-res-sum').innerHTML = card('Số học sinh', rows.length) + card('Điểm trung bình', sc.length ? fmt(avg) : '-') + card('Cao nhất', sc.length ? fmt(Math.max(...sc)) : '-') + card('Thấp nhất', sc.length ? fmt(Math.min(...sc)) : '-') + card('Từ 5 điểm trở lên', sc.length ? Math.round(sc.filter(x => x >= 5).length / sc.length * 100) + '%' : '-');
      $('as-res-table').querySelector('thead').innerHTML = `<tr><th>#</th><th>Họ tên</th><th>Lớp</th><th>${test ? 'Điểm' : 'Điểm tốt nhất'}</th><th>Số lần làm</th><th>${test ? 'Thời gian (phút)' : 'Lần cuối'}</th>${test ? '<th>Rời màn hình</th>' : ''}<th>Ghi chú</th></tr>`;
      $('as-res-table').querySelector('tbody').innerHTML = rows.length ? rows.map((r, i) => `<tr><td>${i + 1}</td><td class="font-bold">${esc(r.name)}</td><td>${esc(r.cls)}</td><td class="font-mono font-bold text-yellow-300">${fmt(r.score)}</td><td>${r.attempts}</td><td>${test ? (r.dur === null ? '-' : fmt(r.dur)) : (r.last ? new Date(r.last).toLocaleString('vi-VN') : '')}</td>${test ? `<td class="${r.vio ? 'text-rose-300 font-bold' : 'text-slate-500'}">${r.vio ? '⚠️ ' + r.vio + ' lần' : '0'}</td>` : ''}<td class="${r.note ? 'text-amber-300' : ''}">${esc(r.note)}</td></tr>`).join('') : `<tr><td colspan="${test ? 8 : 7}" class="text-slate-500 italic">Chưa có học sinh nào làm bài.</td></tr>`;
      const partGroups = [
        { label: 'PHẦN I. Trắc nghiệm nhiều lựa chọn', match: q => !q.t || q.t === 'mcq' },
        { label: 'PHẦN II. Trắc nghiệm đúng sai', match: q => q.t === 'tf' },
        { label: 'PHẦN III. Trả lời ngắn', match: q => q.t === 'sa' || q.t === 'short' }
      ];
      $('as-res-items').innerHTML = partGroups.map(pg => {
        const list = qs.map((q, i) => ({ q, i })).filter(x => pg.match(x.q));
        if (!list.length) return '';
        return `<div class="sm:col-span-2 text-[11px] font-bold text-purple-300 pt-1">${esc(pg.label)} (${list.length} câu)</div>` + list.map((x, idx) => {
          const st = itemStat[x.i], p = st.n ? Math.round(st.sum / st.n * 100) : 0;
          return `<div class="flex items-center gap-2"><span class="w-16 shrink-0 text-slate-400">Câu ${idx + 1}</span><div class="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden"><div class="h-full ${p < 40 ? 'bg-rose-500' : p < 70 ? 'bg-amber-400' : 'bg-emerald-500'}" style="width:${p}%"></div></div><span class="w-10 text-right font-mono">${st.n ? p + '%' : '-'}</span></div>`;
        }).join('');
      }).join('');
    } catch (e) { $('as-res-title').textContent = 'Không tải được kết quả'; QM.toast(QM.fbError(e), 'error'); }
  }
  $('as-res-refresh').onclick = () => A.cur && showResults(A.cur);
  $('as-res-close').onclick = () => $('as-res-card').classList.add('hidden');
  function exportData() {
    const meta = A.meta || {}, test = meta.mode === 'test', r2 = n => Math.round(n * 100) / 100;
    const header = ['STT', 'Họ và tên', 'Lớp', test ? 'Điểm (thang 10)' : 'Điểm tốt nhất', 'Số câu đúng hoàn toàn', 'Tổng số câu', 'Số lần làm', 'Thời gian làm (phút)', 'Thời điểm nộp'];
    if (test) header.push('Số lần rời màn hình');
    header.push('Ghi chú');
    const rows = A.rows.map((r, i) => {
      const row = [i + 1, r.name, r.cls, r2(r.score), r.nOk || 0, A.nQ || 0, r.attempts, r.dur === null ? '' : r2(r.dur), r.last ? new Date(r.last).toLocaleString('vi-VN') : ''];
      if (test) row.push(r.vio || 0);
      row.push(r.note || '');
      return row;
    });
    const base = QM.safeFileName(`Bang diem - ${meta.title || A.cur} - ${A.cur} - ${QM.stamp()}`);
    return { meta, test, header, rows, base };
  }
  $('as-res-csv').onclick = async () => {
    if (!A.rows.length) return QM.toast('Chưa có học sinh nào làm bài để xuất điểm.', 'error');
    const d = exportData(), sc = A.rows.map(r => r.score), avg = sc.reduce((a, b) => a + b, 0) / sc.length;
    const btn = $('as-res-csv'); btn.disabled = true;
    try {
      await QM.exportExcel({
        fileName: d.base, sheetName: 'Bang diem',
        title: 'BẢNG ĐIỂM: ' + (d.meta.title || A.cur),
        info: [`Mã bài: ${A.cur} • Hình thức: ${d.test ? 'Kiểm tra lấy điểm (' + (d.meta.timeLimit || 0) + ' phút)' : 'Tự luyện'} • Giáo viên: ${d.meta.ownerName || ''}`,
          `Số học sinh: ${sc.length} • Điểm TB: ${fmt(avg)} • Cao nhất: ${fmt(Math.max(...sc))} • Thấp nhất: ${fmt(Math.min(...sc))} • Xuất lúc: ${new Date().toLocaleString('vi-VN')}`],
        header: d.header, rows: d.rows, decimals: [3, 7]
      });
      QM.toast('Đã tải bảng điểm Excel về máy (thư mục Tải xuống).', 'success');
    } catch (e) { QM.toast('Lỗi xuất Excel: ' + (e.message || e), 'error'); }
    finally { btn.disabled = false; }
  };
  $('as-res-csv2').onclick = () => {
    if (!A.rows.length) return QM.toast('Chưa có học sinh nào làm bài để xuất điểm.', 'error');
    const d = exportData(); QM.exportCsv(d.header, d.rows, d.base);
  };

  function init() {
    if (A.inited) return; A.inited = true;
    const a = app();
    a.db().ref('userAssign/' + a.user().username).on('value', s => {
      A.list = s.val() || {};
      renderList();
      if (A.tab === 'list') loadAllStats(false);
    }, e => QM.toast(QM.fbError(e), 'error'));
  }
  window.QMAssign = { onShow() { init(); refreshSources(); setTab(A.tab); }, setTab, _A: A };
})();
