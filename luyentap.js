/* Trang học sinh: tự luyện và làm bài kiểm tra ở nhà */
(function () {
  const $ = id => document.getElementById(id);
  const esc = QM.escapeHtml;
  const L = ['A', 'B', 'C', 'D'], YL = ['a', 'b', 'c', 'd'];
  const SCREENS = ['noconfig', 'entry', 'info', 'practice', 'test', 'result'];
  const S = { fb: null, uid: null, code: '', meta: null, qs: [], key: null, sub: {}, ans: {}, st: 0, timer: null, revTimer: null, saveT: null, order: [], pr: null, submitted: false, busy: false, lockOn: false, vio: 0, vauto: false, lastVioAt: 0 };
  const fmt = n => String(Math.round(n * 100) / 100).replace('.', ',');
  const lockLimit = () => {
    if (!S.meta || S.meta.mode !== 'test') return 0;
    return S.meta.lockMax === undefined ? 3 : parseInt(S.meta.lockMax, 10) || 0;
  };
  const show = n => { SCREENS.forEach(s => $('scr-' + s).classList.toggle('hidden', s !== n)); if (n !== 'test') { $('hd-timer').classList.add('hidden'); $('hd-timer').classList.remove('flex'); } if (n !== 'result' && S.revTimer) { clearInterval(S.revTimer); S.revTimer = null; } window.scrollTo(0, 0); };
  const ref = p => S.fb.db.ref('assign/' + S.code + '/' + p);
  const fmtTime = ms => new Date(ms).toLocaleString('vi-VN');

  function err(msg) { const e = $('entry-error'); e.textContent = msg || ''; e.classList.toggle('hidden', !msg); }

  /* ---------- Nhập mã ---------- */
  async function enter() {
    err('');
    const code = $('in-code').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 6) return err('Mã bài gồm 6 ký tự.');
    const btn = $('btn-enter'); btn.disabled = true; btn.textContent = 'Đang tải...';
    try {
      await S.fb.ready;
      if (!S.fb.auth.currentUser) await S.fb.auth.signInAnonymously();
      S.uid = S.fb.auth.currentUser.uid; S.code = code;
      const m = await ref('meta').once('value');
      if (!m.exists()) throw new Error('Không tìm thấy bài có mã ' + code + '. Em kiểm tra lại mã nhé.');
      S.meta = m.val();
      S.qs = QM.arr((await ref('q').once('value')).val());
      if (!S.qs.length) throw new Error('Bài này chưa có câu hỏi.');
      S.sub = (await ref('subs/' + S.uid).once('value')).val() || {};
      S.key = null; S.submitted = false;
      showInfo();
    } catch (e) { err(QM.fbError(e)); }
    finally { btn.disabled = false; btn.textContent = 'Tiếp tục'; }
  }

  function counts() { const tf = S.qs.filter(q => q.t === 'tf').length; return { mcq: S.qs.length - tf, tf }; }
  const isTest = () => S.meta.mode === 'test';

  function showInfo() {
    const m = S.meta, c = counts(), test = isTest();
    $('info-badge').textContent = test ? 'KIỂM TRA LẤY ĐIỂM' : 'TỰ LUYỆN';
    $('info-badge').className = 'inline-block text-[11px] font-bold px-2 py-0.5 rounded ' + (test ? 'bg-rose-950 text-rose-300' : 'bg-emerald-950 text-emerald-300');
    $('info-title').textContent = m.title; $('info-teacher').textContent = m.ownerName ? 'Giáo viên: ' + m.ownerName : '';
    const facts = [['Số câu', `${S.qs.length} (${c.mcq} nhiều lựa chọn, ${c.tf} đúng/sai)`]];
    if (test) { facts.push(['Thời gian làm bài', m.timeLimit + ' phút'], ['Số lần làm', '1 lần']); if (m.openAt) facts.push(['Mở từ', fmtTime(m.openAt)]); if (m.closeAt) facts.push(['Đóng lúc', fmtTime(m.closeAt)]); }
    else facts.push(['Hình thức', 'Không giới hạn thời gian, xem đáp án ngay']);
    $('info-facts').innerHTML = facts.map(([k, v]) => `<div class="rounded-xl bg-slate-900 border border-slate-800 p-2"><div class="text-slate-400">${k}</div><div class="font-bold">${esc(v)}</div></div>`).join('');
    const prof = (() => { try { return JSON.parse(localStorage.getItem('qm_stu_profile') || '{}'); } catch (e) { return {}; } })();
    $('in-name').value = S.sub.name || prof.name || ''; $('in-cls').value = S.sub.cls || prof.cls || '';
    $('lbl-name').textContent = test ? 'Họ và tên (bắt buộc)' : 'Họ và tên (để thầy cô biết em đã luyện)';
    $('lbl-cls').textContent = test ? 'Lớp (bắt buộc)' : 'Lớp';
    $('info-practice-opts').classList.toggle('hidden', test);
    const lm = lockLimit(), ln = $('info-lock-notice');
    if (ln) {
      ln.classList.toggle('hidden', !(test && lm > 0));
      if (test && lm > 0 && $('info-lock-rule')) {
        $('info-lock-rule').innerHTML = lm >= 99
          ? 'Mọi lần thoát Toàn màn hình hoặc chuyển sang ứng dụng khác đều được <b>ghi nhận và báo cho giáo viên</b>.'
          : `Nếu rời màn hình làm bài hoặc mở ứng dụng khác <b>quá ${lm} lần</b>, hệ thống sẽ <b>tự động thu bài ngay lập tức</b>.`;
      }
    }
    if (!test) {
      $('pr-mcq-wrap').classList.toggle('hidden', !c.mcq); $('pr-tf-wrap').classList.toggle('hidden', !c.tf);
      $('pr-mcq-n').textContent = c.mcq; $('pr-tf-n').textContent = c.tf; $('pr-mcq').checked = c.mcq > 0; $('pr-tf').checked = c.tf > 0; $('pr-n').value = '';
    }
    // Trạng thái
    const msg = $('info-msg'), btn = $('btn-start'), who = $('info-who'); msg.classList.add('hidden'); btn.disabled = false; who.classList.remove('hidden');
    const note = t => { msg.textContent = t; msg.classList.remove('hidden'); };
    btn.textContent = test ? '▶️ Bắt đầu làm bài' : '▶️ Bắt đầu luyện tập'; S.mode = 'start';
    const now = S.fb.now(), att = S.sub.att && S.sub.att.a1;
    if (test && att && att.sub) { btn.textContent = '📄 Xem kết quả của em'; S.mode = 'viewresult'; note('Em đã nộp bài này lúc ' + fmtTime(att.sub) + '. Mỗi học sinh chỉ được làm 1 lần.'); who.classList.add('hidden'); }
    else if (test && att) {
      const left = m.timeLimit * 60 - (now - att.st) / 1000;
      if (left > 0) { btn.textContent = '▶️ Tiếp tục làm bài'; S.mode = 'resume'; note('Em đang làm dở bài này, còn khoảng ' + Math.ceil(left / 60) + ' phút. Bấm “Tiếp tục làm bài”.'); }
      else { btn.textContent = '📤 Nộp phần đã làm'; S.mode = 'autosubmit'; note('Đã hết thời gian làm bài. Bấm nút để nộp phần em đã làm.'); who.classList.add('hidden'); }
    } else if (m.status === 'closed') { btn.disabled = true; note('Bài này đã được thầy cô đóng.'); }
    else if (test && m.openAt && now < m.openAt) { btn.disabled = true; note('Bài kiểm tra chưa mở. Mở lúc ' + fmtTime(m.openAt) + '.'); }
    else if (test && m.closeAt && now > m.closeAt) { btn.disabled = true; note('Bài kiểm tra đã hết hạn lúc ' + fmtTime(m.closeAt) + '.'); }
    show('info');
  }

  $('btn-start').onclick = async () => {
    if (S.busy) return; S.busy = true; const btn = $('btn-start'); btn.disabled = true;
    try {
      if (S.mode === 'viewresult') { await loadKey(); await openResultFromSaved(); }
      else if (S.mode === 'autosubmit') { await resumeTest(true); }
      else if (isTest()) { await startTest(); }
      else await startPractice();
    } catch (e) { QM.toast(QM.fbError(e), 'error'); }
    finally { S.busy = false; btn.disabled = false; }
  };
  $('btn-info-back').onclick = () => show('entry');

  async function loadKey() { if (!S.key) S.key = QM.arr((await ref('key').once('value')).val()); }
  function profile() {
    const name = $('in-name').value.trim(), cls = $('in-cls').value.trim();
    try { localStorage.setItem('qm_stu_profile', JSON.stringify({ name, cls })); } catch (e) { }
    return { name, cls };
  }

  /* ---------- Hiển thị câu hỏi dùng chung ---------- */
  function reviewHtml(i, q, k, a, num) {
    const e = k.e;
    if (q.t === 'tf') {
      const str = typeof a === 'string' ? a : '----', ka = QM.arr(k.a), ex = QM.arr(e);
      return `<div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2"><p class="font-bold text-sm whitespace-pre-line">Câu ${num}. ${esc(q.q)}</p>` +
        q.s.map((t, j) => { const ch = str.charAt(j), ok = (ch === 'T' && ka[j] === true) || (ch === 'F' && ka[j] === false); return `<div class="text-xs p-2 rounded-lg border ${ok ? 'border-emerald-700 bg-emerald-950/40' : 'border-rose-700 bg-rose-950/40'}"><b>${YL[j]})</b> ${esc(t)}<div class="mt-1">Em chọn: <b>${ch === 'T' ? 'Đúng' : ch === 'F' ? 'Sai' : 'chưa chọn'}</b> • Đáp án: <b class="${ka[j] ? 'text-emerald-300' : 'text-rose-300'}">${ka[j] ? 'Đúng' : 'Sai'}</b></div>${ex[j] ? `<div class="mt-1 text-slate-300 italic">💡 ${esc(ex[j])}</div>` : ''}</div>`; }).join('') + '</div>';
    }
    return `<div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2"><p class="font-bold text-sm whitespace-pre-line">Câu ${num}. ${esc(q.q)}</p>` +
      q.o.map((o, j) => `<div class="text-xs p-2 rounded-lg border ${j === k.a ? 'border-emerald-600 bg-emerald-950/50 text-emerald-100' : (j === a ? 'border-rose-600 bg-rose-950/50 text-rose-100' : 'border-slate-800 text-slate-300')}"><b>${L[j]}.</b> ${esc(o)}${j === k.a ? ' ✓' : ''}${j === a && j !== k.a ? ' ✗ (em chọn)' : ''}${j === a && j === k.a ? ' (em chọn)' : ''}</div>`).join('') +
      (a === undefined ? '<div class="text-xs text-amber-300">Em chưa trả lời câu này.</div>' : '') + (e ? `<p class="text-[11px] text-slate-400 italic">💡 ${esc(e)}</p>` : '') + '</div>';
  }

  /* ---------- TỰ LUYỆN ---------- */
  async function startPractice() {
    if (!$('pr-mcq').checked && !$('pr-tf').checked) return QM.toast('Em hãy chọn ít nhất một loại câu hỏi.', 'error');
    await loadKey();
    let idx = S.qs.map((q, i) => i).filter(i => (S.qs[i].t === 'tf' ? $('pr-tf').checked : $('pr-mcq').checked));
    idx = QM.shuffle(idx);
    const n = parseInt($('pr-n').value, 10); if (n > 0) idx = idx.slice(0, n);
    S.profile = profile();
    S.pr = { items: idx.map(i => ({ i, perm: S.qs[i].t === 'tf' ? null : QM.shuffle([0, 1, 2, 3]) })), pos: 0, ans: {}, sel: null, checked: false };
    show('practice'); renderPr();
  }
  function curScore() { const r = QM.scoreAssign(S.qs, S.key, S.pr.ans, { onlyAnswered: true }); return r; }
  function renderPr() {
    const P = S.pr, it = P.items[P.pos], q = S.qs[it.i], k = S.key[it.i] || {};
    P.checked = false; P.sel = q.t === 'tf' ? [null, null, null, null] : null;
    $('pr-prog').textContent = `Câu ${P.pos + 1}/${P.items.length}`;
    const sc = curScore(); $('pr-score').textContent = `Đúng ${sc.nOk}/${Object.keys(P.ans).length}`;
    $('pr-type').textContent = q.t === 'tf' ? 'CÂU ĐÚNG/SAI: chọn Đúng hoặc Sai cho từng ý' : 'CÂU NHIỀU LỰA CHỌN: chọn 1 đáp án đúng';
    $('pr-q').textContent = q.q;
    $('pr-fb').classList.add('hidden'); $('pr-next').classList.add('hidden'); $('pr-check').classList.toggle('hidden', q.t !== 'tf'); $('pr-check').disabled = true;
    $('pr-next').textContent = P.pos === P.items.length - 1 ? '🏁 Xem kết quả' : 'Câu tiếp ➡️';
    if (q.t === 'tf') {
      $('pr-body').innerHTML = q.s.map((t, j) => `<div class="p-3 rounded-xl border border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-2" data-row="${j}"><span class="text-sm flex-1 min-w-[200px]"><b>${YL[j]})</b> ${esc(t)}</span><span class="flex gap-2"><button class="tfb" data-j="${j}" data-v="T">Đúng</button><button class="tfb" data-j="${j}" data-v="F">Sai</button></span></div>`).join('');
    } else {
      $('pr-body').innerHTML = it.perm.map((orig, d) => `<button class="opt" data-orig="${orig}"><b>${L[d]}.</b> ${esc(q.o[orig])}</button>`).join('');
    }
  }
  function prFeedback(html, good) { const f = $('pr-fb'); f.className = 'p-3 rounded-xl text-sm space-y-1 ' + (good ? 'bg-emerald-950/50 border border-emerald-700 text-emerald-100' : 'bg-rose-950/40 border border-rose-700 text-rose-100'); f.innerHTML = html; f.classList.remove('hidden'); }
  $('pr-body').addEventListener('click', e => {
    const P = S.pr; if (!P || P.checked) return;
    const it = P.items[P.pos], q = S.qs[it.i], k = S.key[it.i] || {};
    const ob = e.target.closest('.opt');
    if (ob && q.t !== 'tf') {
      const orig = parseInt(ob.dataset.orig, 10); P.checked = true; P.ans['q' + it.i] = orig;
      const ok = orig === k.a;
      $('pr-body').querySelectorAll('.opt').forEach(b => { b.disabled = true; const o = parseInt(b.dataset.orig, 10); if (o === k.a) b.classList.add('ok'); else if (o === orig) b.classList.add('bad'); });
      prFeedback((ok ? '🎉 <b>Chính xác!</b>' : `😢 <b>Chưa đúng.</b> Đáp án đúng: <b>${esc(q.o[k.a])}</b>`) + (k.e ? `<div class="text-xs italic opacity-90">💡 ${esc(k.e)}</div>` : ''), ok);
      if (ok) QM.sound.correct(); else QM.sound.wrong();
      $('pr-next').classList.remove('hidden'); $('pr-score').textContent = `Đúng ${curScore().nOk}/${Object.keys(P.ans).length}`;
      return;
    }
    const tb = e.target.closest('.tfb');
    if (tb && q.t === 'tf') {
      const j = parseInt(tb.dataset.j, 10); P.sel[j] = tb.dataset.v;
      $('pr-body').querySelectorAll(`.tfb[data-j="${j}"]`).forEach(b => b.classList.toggle('sel', b.dataset.v === tb.dataset.v));
      $('pr-check').disabled = P.sel.some(x => !x);
    }
  });
  $('pr-check').onclick = () => {
    const P = S.pr, it = P.items[P.pos], q = S.qs[it.i], k = S.key[it.i] || {}, ka = QM.arr(k.a), ex = QM.arr(k.e);
    if (P.checked || P.sel.some(x => !x)) return; P.checked = true;
    P.ans['q' + it.i] = P.sel.join('');
    let c = 0; const lines = [];
    P.sel.forEach((v, j) => {
      const ok = (v === 'T') === ka[j]; if (ok) c++;
      $('pr-body').querySelectorAll(`.tfb[data-j="${j}"]`).forEach(b => { b.disabled = true; b.classList.remove('sel'); const bv = b.dataset.v === 'T'; if (bv === ka[j]) b.classList.add('ok'); else if (b.dataset.v === v) b.classList.add('bad'); });
      lines.push(`<div class="text-xs"><b>${YL[j]})</b> ${ka[j] ? 'ĐÚNG' : 'SAI'}${ok ? ' ✓' : ' ✗'}${ex[j] ? ' — ' + esc(ex[j]) : ''}</div>`);
    });
    prFeedback(`<b>${c}/4 ý đúng</b> (${c === 4 ? 'trọn điểm' : 'điểm từng phần: ' + [0, 10, 25, 50, 100][c] + '% điểm câu'})` + lines.join(''), c >= 3);
    if (c === 4) QM.sound.correct(); else QM.sound.wrong();
    $('pr-check').classList.add('hidden'); $('pr-next').classList.remove('hidden'); $('pr-score').textContent = `Đúng ${curScore().nOk}/${Object.keys(P.ans).length}`;
  };
  $('pr-next').onclick = () => { const P = S.pr; if (P.pos >= P.items.length - 1) finishPractice(); else { P.pos++; renderPr(); } };

  async function finishPractice() {
    const P = S.pr, r = QM.scoreAssign(S.qs, S.key, P.ans, { onlyAnswered: true });
    $('rs-icon').textContent = r.score10 >= 8 ? '🏆' : r.score10 >= 5 ? '👍' : '💪';
    $('rs-title').textContent = 'Hoàn thành luyện tập!'; $('rs-score').textContent = fmt(r.score10) + ' / 10';
    $('rs-detail').textContent = `Đúng hoàn toàn ${r.nOk}/${P.items.length} câu`;
    $('rs-note').textContent = 'Điểm tính theo thang 10 (câu đúng/sai được tính điểm từng phần).';
    $('btn-again').classList.remove('hidden');
    // Xem lại các câu chưa đúng hoàn toàn
    const wrong = P.items.map((it, n) => ({ it, n, d: r.detail[it.i] })).filter(x => x.d && ((x.d.type === 'mcq' && !x.d.ok) || (x.d.type === 'tf' && x.d.c < 4)));
    $('rs-review').innerHTML = wrong.length ? '<h3 class="font-bold text-sm text-amber-300">Các câu em cần xem lại</h3>' + wrong.map(x => reviewHtml(x.it.i, S.qs[x.it.i], S.key[x.it.i] || {}, P.ans['q' + x.it.i], x.n + 1)).join('') : '<div class="text-center text-emerald-300 font-bold">Em làm đúng hết tất cả các câu! 🎉</div>';
    show('result'); QM.sound.cheer();
    // Ghi nhận cho thầy cô (nếu em nhập tên)
    if (S.profile && S.profile.name) {
      try {
        const subs = (await ref('subs/' + S.uid + '/att').once('value')).val() || {};
        const n = Math.max(0, ...Object.keys(subs).map(k => parseInt(k.slice(1), 10) || 0)) + 1;
        if (n < 1000) {
          await ref('subs/' + S.uid).update({ name: S.profile.name, cls: S.profile.cls || '' });
          await ref('subs/' + S.uid + '/att/a' + n).set({ st: QM.TS(), sub: QM.TS(), a: P.ans });
        }
      } catch (e) { /* không ghi được cũng không sao */ }
    }
  }
  $('btn-again').onclick = () => { if (isTest()) return; showInfo(); };

  /* ---------- CHẾ ĐỘ KHÓA ỨNG DỤNG KHÁC KHI THI ---------- */
  function reqFullscreen() {
    const el = document.documentElement;
    const fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (fn && !isFullscreen()) { try { const p = fn.call(el); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
  }
  function exitFullscreen() {
    const fn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (fn && isFullscreen()) { try { const p = fn.call(document); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
  }
  function isFullscreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement); }
  function updateLockBadge() {
    const b = $('te-lock-badge'), lm = lockLimit();
    if (!b) return;
    if (!S.lockOn || lm <= 0) { b.classList.add('hidden'); return; }
    b.classList.remove('hidden');
    const limTxt = lm >= 99 ? `${S.vio} lần rời` : `${S.vio}/${lm} lần rời`;
    b.textContent = `🔒 Giám sát: ${limTxt}`;
    b.className = 'px-2 py-0.5 rounded-full text-[11px] font-bold border ' + (S.vio > 0 ? 'bg-rose-950 text-rose-300 border-rose-700/60' : 'bg-emerald-950 text-emerald-300 border-emerald-700/50');
  }
  function enableExamLock() {
    const lm = lockLimit();
    if (lm <= 0) { disableExamLock(); return; }
    S.lockOn = true; S.lastVioAt = Date.now();
    document.body.classList.add('exam-locked');
    updateLockBadge();
    reqFullscreen();
  }
  function disableExamLock() {
    S.lockOn = false;
    document.body.classList.remove('exam-locked');
    if ($('lock-overlay')) $('lock-overlay').classList.add('hidden');
    exitFullscreen();
  }
  function recordViolation(reason) {
    if (!S.lockOn || S.submitted || S.busy2 || S.ignoreBlur) return;
    const now = Date.now();
    if (now - S.lastVioAt < 1200) return; // Tránh tính trùng khi blur + visibilitychange + fullscreenchange xảy ra cùng lúc
    S.lastVioAt = now;
    S.vio = (S.vio || 0) + 1;
    try { localStorage.setItem('qm_vio_' + S.code + S.uid, String(S.vio)); } catch (e) { }
    ref('subs/' + S.uid + '/att/a1/vio').set(S.vio).catch(() => { });
    updateLockBadge();
    QM.sound.wrong();
    const lm = lockLimit();
    if (lm > 0 && lm < 99 && S.vio >= lm) {
      S.vauto = true;
      if ($('lock-overlay')) $('lock-overlay').classList.add('hidden');
      QM.toast(`Em đã rời màn hình thi ${S.vio}/${lm} lần. Hệ thống tự động thu bài!`, 'error');
      submitTest(true, true);
      return;
    }
    const ov = $('lock-overlay');
    if (ov) {
      $('lock-reason').textContent = reason || 'Hệ thống phát hiện em vừa rời khỏi màn hình bài kiểm tra hoặc chuyển sang ứng dụng khác.';
      $('lock-count-txt').textContent = lm >= 99 ? `Số lần rời màn hình đã ghi nhận: ${S.vio}` : `Số lần vi phạm: ${S.vio} / ${lm}`;
      $('lock-warn-txt').textContent = lm >= 99
        ? 'Giáo viên sẽ thấy số lần rời màn hình của em trên bảng điểm.'
        : `Còn ${Math.max(0, lm - S.vio)} lần nữa hệ thống sẽ TỰ ĐỘNG THU BÀI ngay lập tức!`;
      ov.classList.remove('hidden');
    }
  }
  if ($('btn-lock-resume')) {
    $('btn-lock-resume').onclick = () => {
      S.lastVioAt = Date.now();
      reqFullscreen();
      $('lock-overlay').classList.add('hidden');
    };
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && S.lockOn && !S.submitted) recordViolation('Em vừa chuyển sang tab khác, thu nhỏ trình duyệt hoặc mở ứng dụng khác.');
  });
  window.addEventListener('blur', () => {
    if (S.lockOn && !S.submitted && !S.ignoreBlur) recordViolation('Em vừa chuyển cửa sổ sang phần mềm/ứng dụng khác ngoài bài kiểm tra.');
  });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => {
    if (S.lockOn && !S.submitted && !isFullscreen()) recordViolation('Em vừa thoát khỏi chế độ Toàn màn hình khi đang làm bài kiểm tra.');
  }));
  // Khóa chuột phải, sao chép, cắt/dán và phím tắt mở công cụ khi đang làm bài kiểm tra
  ['contextmenu', 'copy', 'cut', 'paste', 'dragstart'].forEach(ev => document.addEventListener(ev, e => {
    if (S.lockOn && !S.submitted) { e.preventDefault(); QM.toast('Chế độ thi nghiêm túc: Đã khóa thao tác sao chép / chuột phải!', 'error'); }
  }));
  document.addEventListener('keydown', e => {
    if (!S.lockOn || S.submitted) return;
    const k = (e.key || '').toLowerCase();
    if (e.key === 'F12' || e.key === 'PrintScreen' || (e.ctrlKey && ['c', 'x', 'v', 'u', 's', 'p', 'f', 'a', 'g', 'h'].includes(k)) || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(k)) || (e.metaKey && ['c', 'x', 'v', 'u', 's', 'p', 'f', 'a'].includes(k))) {
      e.preventDefault(); e.stopPropagation();
      QM.toast('Chế độ thi nghiêm túc: Phím tắt này đã bị khóa!', 'error');
    }
  }, true);

  /* ---------- KIỂM TRA LẤY ĐIỂM ---------- */
  async function startTest() {
    const p = profile(); if (!p.name || !p.cls) return QM.toast('Em hãy nhập đầy đủ họ tên và lớp.', 'error');
    const lm = lockLimit();
    const lockMsg = lm > 0 ? (lm >= 99 ? '\n\n🔒 Lưu ý: Hệ thống sẽ bật Toàn màn hình và ghi nhận mọi lần em rời màn hình thi.' : `\n\n🔒 Lưu ý: Hệ thống sẽ khóa Toàn màn hình. Nếu em thoát màn hình hoặc mở ứng dụng khác quá ${lm} lần, bài thi sẽ tự động bị thu!`) : '';
    if (!confirm(`Bắt đầu làm bài? Đồng hồ ${S.meta.timeLimit} phút sẽ chạy ngay và em chỉ được làm 1 lần.${lockMsg}`)) return;
    reqFullscreen();
    await ref('subs/' + S.uid).update({ name: p.name, cls: p.cls });
    await ref('subs/' + S.uid + '/att/a1').set({ st: QM.TS() });
    await resumeTest(false);
  }
  async function resumeTest(autoSubmit) {
    const a1 = (await ref('subs/' + S.uid + '/att/a1').once('value')).val();
    if (!a1) throw new Error('Chưa bắt đầu được bài, hãy thử lại.');
    S.st = a1.st; S.ans = Object.assign({}, a1.a || {});
    const savedVio = parseInt(localStorage.getItem('qm_vio_' + S.code + S.uid) || '0', 10) || 0;
    S.vio = Math.max(a1.vio || 0, savedVio); S.vauto = !!a1.vauto;
    try { Object.assign(S.ans, JSON.parse(localStorage.getItem('qm_ans_' + S.code + S.uid) || '{}')); } catch (e) { }
    if (autoSubmit) { await submitTest(true); return; }
    // thứ tự câu hỏi (giữ nguyên khi tải lại trang)
    let ord = null; try { ord = JSON.parse(localStorage.getItem('qm_ord_' + S.code + S.uid) || 'null'); } catch (e) { }
    if (!ord || ord.length !== S.qs.length) { ord = S.qs.map((q, i) => i); if (S.meta.shuffle) ord = QM.shuffle(ord); try { localStorage.setItem('qm_ord_' + S.code + S.uid, JSON.stringify(ord)); } catch (e) { } }
    S.order = ord; S.submitted = false;
    $('te-title').textContent = S.meta.title; $('te-total').textContent = S.qs.length;
    $('te-list').innerHTML = S.order.map((i, n) => {
      const q = S.qs[i];
      if (q.t === 'tf') return `<div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3" data-q="${i}"><p class="font-bold text-sm whitespace-pre-line"><span class="text-amber-300 text-[11px] mr-1">[Đúng/Sai]</span>Câu ${n + 1}. ${esc(q.q)}</p>${q.s.map((t, j) => `<div class="p-2.5 rounded-xl border border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-2"><span class="text-sm flex-1 min-w-[200px]"><b>${YL[j]})</b> ${esc(t)}</span><span class="flex gap-2"><button class="tfb" data-qi="${i}" data-j="${j}" data-v="T">Đúng</button><button class="tfb" data-qi="${i}" data-j="${j}" data-v="F">Sai</button></span></div>`).join('')}</div>`;
      return `<div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2" data-q="${i}"><p class="font-bold text-sm whitespace-pre-line">Câu ${n + 1}. ${esc(q.q)}</p>${q.o.map((o, j) => `<button class="opt" data-qi="${i}" data-o="${j}"><b>${L[j]}.</b> ${esc(o)}</button>`).join('')}</div>`;
    }).join('');
    paintTest(); show('test');
    $('hd-timer').classList.remove('hidden'); $('hd-timer').classList.add('flex');
    enableExamLock();
    startTimer();
  }
  function paintTest() {
    let done = 0;
    S.qs.forEach((q, i) => {
      const a = S.ans['q' + i], box = document.querySelector(`#te-list [data-q="${i}"]`); if (!box) return;
      if (q.t === 'tf') {
        const str = typeof a === 'string' ? a : '----'; if (/[TF]/.test(str) && !str.includes('-')) done++;
        box.querySelectorAll('.tfb').forEach(b => b.classList.toggle('sel', str.charAt(+b.dataset.j) === b.dataset.v));
      } else { if (a !== undefined) done++; box.querySelectorAll('.opt').forEach(b => b.classList.toggle('sel', parseInt(b.dataset.o, 10) === a)); }
    });
    $('te-done').textContent = done; return done;
  }
  $('te-list').addEventListener('click', e => {
    if (S.submitted) return;
    const ob = e.target.closest('.opt'), tb = e.target.closest('.tfb');
    if (ob) S.ans['q' + ob.dataset.qi] = parseInt(ob.dataset.o, 10);
    else if (tb) { const key = 'q' + tb.dataset.qi, cur = (typeof S.ans[key] === 'string' ? S.ans[key] : '----').split(''); cur[+tb.dataset.j] = tb.dataset.v; S.ans[key] = cur.join(''); }
    else return;
    paintTest(); scheduleSave();
  });
  function scheduleSave() {
    try { localStorage.setItem('qm_ans_' + S.code + S.uid, JSON.stringify(S.ans)); } catch (e) { }
    clearTimeout(S.saveT);
    S.saveT = setTimeout(() => { if (S.submitted || !Object.keys(S.ans).length) return; ref('subs/' + S.uid + '/att/a1/a').set(S.ans).catch(() => { }); }, 1200);
  }
  function startTimer() {
    clearInterval(S.timer);
    const tick = () => {
      const left = Math.max(0, S.meta.timeLimit * 60 - (S.fb.now() - S.st) / 1000);
      const m = Math.floor(left / 60), s = Math.floor(left % 60);
      $('timer-text').textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
      $('timer-text').className = 'font-mono font-black text-lg ' + (left <= 60 ? 'text-rose-400 animate-pulse' : 'text-yellow-300');
      if (left <= 0) { clearInterval(S.timer); QM.toast('Hết giờ! Hệ thống đang nộp bài của em...', 'info'); submitTest(true); }
    };
    tick(); S.timer = setInterval(tick, 1000);
  }
  async function submitTest(auto, byViolation) {
    if (S.submitted || S.busy2) return;
    if (!auto) {
      const left = S.qs.length - paintTest();
      S.ignoreBlur = true;
      const ok = confirm(left > 0 ? `Em còn ${left} câu chưa làm xong. Vẫn nộp bài?` : 'Nộp bài ngay bây giờ?');
      setTimeout(() => { S.ignoreBlur = false; S.lastVioAt = Date.now(); }, 400);
      if (!ok) return;
    }
    S.busy2 = true; clearTimeout(S.saveT); clearInterval(S.timer);
    try {
      const upd = { sub: QM.TS(), vio: S.vio || 0 };
      if (byViolation || S.vauto) upd.vauto = true;
      if (Object.keys(S.ans).length) upd.a = S.ans;
      await ref('subs/' + S.uid + '/att/a1').update(upd);
      S.submitted = true;
      disableExamLock();
      try { localStorage.removeItem('qm_ans_' + S.code + S.uid); localStorage.removeItem('qm_ord_' + S.code + S.uid); localStorage.removeItem('qm_vio_' + S.code + S.uid); } catch (e) { }
      await loadKey(); showTestResult(S.ans, { st: S.st, sub: S.fb.now(), vio: S.vio || 0, vauto: !!(byViolation || S.vauto) });
    } catch (e) {
      QM.toast('Chưa nộp được bài: ' + QM.fbError(e) + ' — em kiểm tra mạng rồi bấm Nộp bài lại. Bài làm vẫn được lưu.', 'error');
      if (auto) { S.timer = null; }
    } finally { S.busy2 = false; }
  }
  $('btn-submit').onclick = () => submitTest(false); $('btn-submit2').onclick = () => submitTest(false);

  async function openResultFromSaved() {
    const [mSnap, a1Snap] = await Promise.all([ref('meta').once('value'), ref('subs/' + S.uid + '/att/a1').once('value')]);
    if (mSnap.exists()) S.meta = mSnap.val();
    const a1 = a1Snap.val() || {};
    S.st = a1.st || S.st;
    S.submitted = true; showTestResult(a1.a || {}, a1);
  }
  // Thời điểm hết thời gian làm bài của hệ thống (chỉ mở xem lại câu trả lời sau thời điểm này)
  function getReviewUnlockAt(att) {
    const m = S.meta || {};
    if (m.status === 'closed' || m.reveal === 'immediate') return 0;
    const st = (att && typeof att.st === 'number' && att.st) || S.st || 0;
    const endByLimit = st ? st + (m.timeLimit || 0) * 60 * 1000 : 0;
    const endByClose = m.closeAt || 0;
    return Math.max(endByLimit, endByClose);
  }
  function fmtCountdown(sec) {
    sec = Math.max(0, Math.ceil(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const p = n => String(n).padStart(2, '0');
    return h > 0 ? `${p(h)}:${p(m)}:${p(s)}` : `${p(m)}:${p(s)}`;
  }
  function renderTestReview(ans, att) {
    clearInterval(S.revTimer); S.revTimer = null;
    const full = S.meta.reveal !== 'score';
    if (!full) {
      $('rs-note').textContent = 'Thầy cô chọn chỉ hiển thị điểm. Điểm chính thức do thầy cô xác nhận.';
      $('rs-review').innerHTML = '';
      return;
    }
    const unlockAt = getReviewUnlockAt(att), now = S.fb.now();
    if (unlockAt > now) {
      $('rs-note').textContent = 'Điểm tính theo thang 10. Chi tiết các câu trả lời đã làm sẽ mở sau khi hết thời gian làm bài.';
      $('rs-review').innerHTML = `
        <div class="bg-slate-950 p-5 sm:p-6 rounded-2xl border border-amber-700/50 text-center space-y-3">
          <div class="text-4xl">⏳</div>
          <h3 class="font-black text-base text-amber-300">Đang khóa xem lại các câu trả lời đã làm</h3>
          <p class="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
            Để đảm bảo công bằng và tránh việc học sinh nộp bài sớm đọc kết quả cho bạn đang làm bài, hệ thống chỉ mở xem lại các câu trả lời và đáp án khi <b>hết thời gian làm bài của hệ thống</b> (hoặc khi giáo viên đóng bài).
          </p>
          <div class="inline-block px-4 py-2.5 rounded-xl bg-amber-950/40 border border-amber-700/40">
            <div class="text-[11px] uppercase tracking-wider font-bold text-slate-400">Thời gian chờ còn lại</div>
            <div id="rev-countdown" class="font-mono font-black text-2xl text-yellow-300">${fmtCountdown((unlockAt - now) / 1000)}</div>
            <div class="text-[11px] text-slate-400">Mở xem lại lúc: <b>${fmtTime(unlockAt)}</b></div>
          </div>
          <div><button id="btn-rev-recheck" class="btn btn-g text-xs">🔄 Kiểm tra lại (nếu thầy cô đã đóng bài)</button></div>
        </div>`;
      if ($('btn-rev-recheck')) {
        $('btn-rev-recheck').onclick = async () => {
          try {
            const m = (await ref('meta').once('value')).val();
            if (m) S.meta = m;
            if (getReviewUnlockAt(att) <= S.fb.now()) renderTestReview(ans, att);
            else QM.toast('Vẫn chưa hết thời gian làm bài của hệ thống. Em vui lòng đợi hết giờ nhé!', 'info');
          } catch (e) { }
        };
      }
      S.revTimer = setInterval(async () => {
        const left = (getReviewUnlockAt(att) - S.fb.now()) / 1000;
        if (left <= 0) {
          clearInterval(S.revTimer); S.revTimer = null;
          renderTestReview(ans, att);
          QM.toast('Đã hết thời gian làm bài! Em có thể xem lại các câu trả lời và đáp án bên dưới.', 'success');
          return;
        }
        const el = $('rev-countdown');
        if (el) el.textContent = fmtCountdown(left);
      }, 1000);
      return;
    }
    $('rs-note').textContent = 'Điểm tính theo thang 10 (câu đúng/sai tính điểm từng phần). Điểm chính thức do thầy cô xác nhận.';
    $('rs-review').innerHTML = '<h3 class="font-bold text-sm text-purple-300">Xem lại các câu trả lời đã làm &amp; đáp án</h3>' + S.qs.map((q, i) => reviewHtml(i, q, S.key[i] || {}, ans['q' + i], i + 1)).join('');
  }
  function showTestResult(ans, att) {
    const r = QM.scoreAssign(S.qs, S.key, ans, {});
    $('rs-icon').textContent = r.score10 >= 8 ? '🏆' : r.score10 >= 5 ? '👍' : '💪';
    $('rs-title').textContent = (att && att.vauto) ? 'Bài thi đã bị thu tự động do rời màn hình!' : 'Em đã nộp bài!';
    $('rs-score').textContent = fmt(r.score10) + ' / 10';
    const vioCount = (att && att.vio !== undefined) ? att.vio : (S.vio || 0);
    $('rs-detail').textContent = `Đúng hoàn toàn ${r.nOk}/${S.qs.length} câu` + (vioCount ? ` • Rời màn hình: ${vioCount} lần` : '');
    $('btn-again').classList.add('hidden');
    renderTestReview(ans, att);
    show('result'); QM.sound.cheer();
  }

  $('btn-home').onclick = () => { clearInterval(S.timer); disableExamLock(); show('entry'); };
  $('in-code').addEventListener('input', e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); });
  $('in-code').addEventListener('keydown', e => { if (e.key === 'Enter') enter(); });
  $('btn-enter').onclick = enter;
  window.addEventListener('beforeunload', e => { if (S.timer && !S.submitted && isTest()) { e.preventDefault(); e.returnValue = ''; } });

  (function init() {
    if (!QM.firebaseReady()) { show('noconfig'); return; }
    S.fb = QM.initFirebase('practice', 'local');
    show('entry');
    const q = new URLSearchParams(location.search).get('code');
    if (q) { $('in-code').value = q.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); enter(); }
  })();
})();
