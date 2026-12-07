(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var KEY = 'kmd-lang';
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  nodes.forEach(function (el) { if (!el.hasAttribute('data-ar')) el.setAttribute('data-ar', el.textContent); });
  function apply(lang) {
    var en = lang === 'en';
    root.lang = en ? 'en' : 'ar';
    root.dir = en ? 'ltr' : 'rtl';
    nodes.forEach(function (el) {
      el.textContent = en ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang));
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  var saved = 'ar';
  try { saved = localStorage.getItem(KEY) || 'ar'; } catch (e) {}
  apply(saved);
  document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang-btn')); });
  });
  var form = document.getElementById('project-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var en = root.lang === 'en';
      var name = val('n'), contact = val('p'), type = val('t'), budget = val('b'), details = val('d');
      var subject = (en ? 'Project request' : 'طلب مشروع') + (name ? ' — ' + name : '');
      var rows = en
        ? ['Name: ' + name, 'Contact: ' + contact, 'Project type: ' + type, 'Budget: ' + budget, '', 'Details:', details]
        : ['الاسم: ' + name, 'وسيلة التواصل: ' + contact, 'نوع المشروع: ' + type, 'الميزانية: ' + budget, '', 'التفاصيل:', details];
      window.location.href = 'mailto:kareemmoohamedd@gmail.com?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(rows.join('\n'));
    });
  }

  var burger = document.querySelector('.burger');
  var sheet = document.querySelector('.msheet');
  if (burger && sheet) {
    burger.addEventListener('click', function () {
      var open = sheet.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    if (io) io.observe(el); else el.classList.add('in');
  });
})();
