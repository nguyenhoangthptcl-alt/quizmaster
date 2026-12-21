/* Hệ thống đa giao diện cho AI QuizMaster (6 chủ đề: Tối, Sáng, Bầu Trời Xanh, Kẹo Ngọt Pastel, Rừng Xanh Tươi, Nắng Mai Vui Nhộn).
   - Lưu lựa chọn vào máy (localStorage) => mở lại vẫn giữ giao diện đã chọn.
   - Nạp file này trong <head> để không bị "nháy" màu khi tải trang.
   - Mọi nút có thuộc tính data-theme-toggle sẽ mở bảng chọn nhanh 6 giao diện. */
(function () {
  var KEY = 'qm_theme', root = document.documentElement;
  var THEMES = [
    { id: 'dark', icon: '🌙', name: 'Đêm Vũ Trụ', short: 'Tối', desc: 'Tối dịu mắt', meta: '#020617', lightBase: false, swatch: 'linear-gradient(135deg,#0f172a,#4c1d95)' },
    { id: 'light', icon: '☀️', name: 'Sáng Tối Giản', short: 'Sáng', desc: 'Trắng thanh lịch', meta: '#ffffff', lightBase: true, swatch: 'linear-gradient(135deg,#ffffff,#cbd5e1)' },
    { id: 'sky', icon: '🌤️', name: 'Bầu Trời Xanh', short: 'Trời xanh', desc: 'Tươi sáng, mát mẻ', meta: '#e0f2fe', lightBase: true, swatch: 'linear-gradient(135deg,#38bdf8,#06b6d4)' },
    { id: 'candy', icon: '🍭', name: 'Kẹo Ngọt Pastel', short: 'Kẹo ngọt', desc: 'Ngộ nghĩnh, vui tươi', meta: '#fce7f3', lightBase: true, swatch: 'linear-gradient(135deg,#f472b6,#c084fc)' },
    { id: 'mint', icon: '🌿', name: 'Rừng Xanh Tươi', short: 'Xanh mát', desc: 'Thiên nhiên dịu mắt', meta: '#dcfce7', lightBase: true, swatch: 'linear-gradient(135deg,#34d399,#14b8a6)' },
    { id: 'sunny', icon: '🌻', name: 'Nắng Mai Vui Nhộn', short: 'Nắng mai', desc: 'Ấm áp, năng động', meta: '#fef3c7', lightBase: true, swatch: 'linear-gradient(135deg,#fbbf24,#fb923c)' }
  ];
  var MAP = {};
  for (var i = 0; i < THEMES.length; i++) MAP[THEMES[i].id] = THEMES[i];
  var VALID_IDS = THEMES.map(function (t) { return t.id; });

  function isValid(id) { return !!MAP[id]; }
  function saved() {
    try { var v = localStorage.getItem(KEY); if (isValid(v)) return v; } catch (e) { }
    return 'dark';
  }
  function paint(id) {
    var th = MAP[id] || MAP.dark;
    var list = document.querySelectorAll('[data-theme-toggle]');
    for (var j = 0; j < list.length; j++) {
      var b = list[j];
      b.setAttribute('title', 'Đổi giao diện (đang dùng: ' + th.name + ')');
      b.setAttribute('aria-label', b.getAttribute('title'));
      b.innerHTML = '<span class="tt-ico">' + th.icon + '</span><span class="tt-txt hidden sm:inline">' + th.short + '</span><span class="text-[9px] opacity-70">▾</span>';
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th.meta);
    var pop = document.getElementById('qm-theme-popover');
    if (pop) {
      var items = pop.querySelectorAll('[data-pick-theme]');
      for (var k = 0; k < items.length; k++) {
        items[k].classList.toggle('active', items[k].getAttribute('data-pick-theme') === th.id);
      }
    }
  }
  function apply(id) {
    var th = MAP[id] || MAP.dark;
    root.classList.toggle('light', !!th.lightBase);
    for (var j = 0; j < THEMES.length; j++) {
      var tid = THEMES[j].id;
      if (tid !== 'dark' && tid !== 'light') root.classList.toggle('theme-' + tid, tid === th.id);
    }
    root.setAttribute('data-theme', th.id);
    paint(th.id);
  }
  function set(id) {
    if (!isValid(id)) id = 'dark';
    try { localStorage.setItem(KEY, id); } catch (e) { }
    root.classList.add('theme-anim');
    apply(id);
    setTimeout(function () { root.classList.remove('theme-anim'); }, 350);
  }

  function closePopover() {
    var pop = document.getElementById('qm-theme-popover');
    if (pop) pop.classList.add('hidden');
  }
  function openPopover(anchor) {
    if (!document.body) return;
    var pop = document.getElementById('qm-theme-popover');
    if (!pop) {
      pop = document.createElement('div');
      pop.id = 'qm-theme-popover';
      pop.className = 'theme-popover hidden';
      var html = '<div class="tp-head">🎨 Chọn giao diện</div>';
      for (var j = 0; j < THEMES.length; j++) {
        var t = THEMES[j];
        html += '<button type="button" class="tp-item" data-pick-theme="' + t.id + '">' +
          '<span class="tp-sw" style="background:' + t.swatch + '">' + t.icon + '</span>' +
          '<span class="tp-info"><b>' + t.name + '</b><small>' + t.desc + '</small></span>' +
          '<span class="tp-chk">✓</span></button>';
      }
      pop.innerHTML = html;
      document.body.appendChild(pop);
    }
    var wasOpen = !pop.classList.contains('hidden');
    if (wasOpen) { closePopover(); return; }
    paint(get());
    pop.classList.remove('hidden');
    if (anchor && anchor.getBoundingClientRect) {
      var r = anchor.getBoundingClientRect();
      var pw = pop.offsetWidth || 236;
      var left = Math.min(window.innerWidth - pw - 10, Math.max(10, r.right - pw));
      var top = Math.min(window.innerHeight - 310, r.bottom + 8);
      pop.style.left = left + 'px';
      pop.style.top = Math.max(8, top) + 'px';
    }
  }
  function get() {
    var cur = root.getAttribute('data-theme');
    return isValid(cur) ? cur : (root.classList.contains('light') ? 'light' : 'dark');
  }

  apply(saved());

  window.QMTheme = {
    list: function () { return THEMES.slice(); },
    isValid: isValid,
    label: function (id) { return MAP[id] ? (MAP[id].icon + ' ' + MAP[id].name) : ''; },
    get: get,
    set: set,
    toggle: function () {
      var idx = VALID_IDS.indexOf(get());
      set(VALID_IDS[(idx + 1) % VALID_IDS.length]);
    }
  };

  document.addEventListener('click', function (e) {
    var pick = e.target && e.target.closest && e.target.closest('[data-pick-theme]');
    if (pick) {
      e.preventDefault();
      set(pick.getAttribute('data-pick-theme'));
      closePopover();
      return;
    }
    var b = e.target && e.target.closest && e.target.closest('[data-theme-toggle]');
    if (b) { e.preventDefault(); openPopover(b); return; }
    if (!e.target || !e.target.closest || !e.target.closest('#qm-theme-popover')) closePopover();
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY && isValid(e.newValue)) apply(e.newValue); });
  window.addEventListener('resize', closePopover);
  document.addEventListener('DOMContentLoaded', function () { paint(get()); });
})();
