/* YIWU JIAXI — 主脚本：语言切换、RTL、交互 */
(function () {
  var STORAGE_KEY = 'yiwujiaxi_lang';
  var currentLang = 'en';

  function getLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANG_DICT[saved]) return saved;
    } catch (e) {}
    return 'en';
  }

  function applyLang() {
    var dict = LANG_DICT[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    // 文本节点
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    // 含 HTML 的节点
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    // 占位符
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    // 语言按钮激活态
    document.querySelectorAll('.lang-item').forEach(function (item) {
      item.classList.toggle('active', item.getAttribute('data-lang') === currentLang);
    });
    var btnLabel = document.querySelector('.lang-btn .lang-label');
    if (btnLabel) btnLabel.textContent = dict.lang;

    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    currentLang = getLang();
    applyLang();

    // 语言下拉
    var langBtn = document.querySelector('.lang-btn');
    var langDrop = document.querySelector('.lang-drop');
    if (langBtn && langDrop) {
      langBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        langDrop.classList.toggle('open');
      });
    }
    document.querySelectorAll('.lang-item').forEach(function (item) {
      item.addEventListener('click', function (e) {
        e.stopPropagation();
        currentLang = item.getAttribute('data-lang');
        if (langDrop) langDrop.classList.remove('open');
        applyLang();
      });
    });
    document.addEventListener('click', function () {
      if (langDrop) langDrop.classList.remove('open');
    });

    // 移动端汉堡菜单
    var burger = document.querySelector('.burger');
    var nav = document.querySelector('.nav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        nav.classList.toggle('open');
        burger.classList.toggle('active');
      });
    }

    // 滚动渐显
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }

    // 留言表单提交
    var form = document.getElementById('messageForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = document.getElementById('formSuccess');
        if (ok) { ok.style.display = 'block'; }
        form.reset();
      });
    }
  });
})();
