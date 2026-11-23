/* Chuyển giao diện Sáng / Tối cho AI QuizMaster.
   - Lưu lựa chọn vào máy (localStorage) => mở lại vẫn giữ giao diện đã chọn.
   - Nạp file này trong <head> để không bị "nháy" màu khi tải trang.
   - Mọi nút có thuộc tính data-theme-toggle đều dùng để chuyển giao diện. */
(function () {
  var KEY = 'qm_theme', root = document.documentElement;
  function saved() { try { var v = localStorage.getItem(KEY); if (v === 'light' || v === 'dark') return v; } catch (e) { } return 'dark'; }
  function paint(t) {
    var light = t === 'light';
    var list = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      b.setAttribute('title', light ? 'Chuyển sang giao diện Tối' : 'Chuyển sang giao diện Sáng');
      b.setAttribute('aria-label', b.getAttribute('title'));
      b.innerHTML = '<span class="tt-ico">' + (light ? '🌙' : '☀️') + '</span><span class="tt-txt hidden sm:inline">' + (light ? 'Tối' : 'Sáng') + '</span>';
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#ffffff' : '#020617');
  }
  function apply(t) { root.classList.toggle('light', t === 'light'); root.setAttribute('data-theme', t); paint(t); }
  function set(t) {
    try { localStorage.setItem(KEY, t); } catch (e) { }
    root.classList.add('theme-anim'); apply(t);
    setTimeout(function () { root.classList.remove('theme-anim'); }, 350);
  }
  apply(saved());
  window.QMTheme = { get: function () { return root.classList.contains('light') ? 'light' : 'dark'; }, set: set, toggle: function () { set(window.QMTheme.get() === 'light' ? 'dark' : 'light'); } };
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-theme-toggle]');
    if (b) { e.preventDefault(); window.QMTheme.toggle(); }
  });
  // Đồng bộ giữa các tab đang mở
  window.addEventListener('storage', function (e) { if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue); });
  document.addEventListener('DOMContentLoaded', function () { paint(window.QMTheme.get()); });
})();
