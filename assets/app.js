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
    var btn = document.getElementById('form-btn');
    var done = document.getElementById('form-done');
    var note = document.getElementById('form-note');
    var honey = document.getElementById('hp');
    var btnHTML = btn ? btn.innerHTML : '';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (honey && honey.value) { return; }
      var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var en = root.lang === 'en';
      var name = val('n'), contact = val('p'), type = val('t'), budget = val('b'), details = val('d');
      form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('err'); });
      var missing = [];
      if (!name) missing.push('n');
      if (!contact) missing.push('p');
      if (!details) missing.push('d');
      if (missing.length) {
        missing.forEach(function (id) {
          var el = document.getElementById(id);
          if (el && el.parentNode) el.parentNode.classList.add('err');
        });
        var first = document.getElementById(missing[0]);
        if (first) first.focus();
        return;
      }
      var subject = (en ? 'New project request' : 'طلب مشروع جديد') + (name ? ' — ' + name : '');
      var keyEl = document.getElementById('apiKey');
      var apiKey = keyEl ? keyEl.value.trim() : '';
      if (!apiKey) { sendByMail(); return; }
      var payload = {
        apiKey: apiKey,
        name: name,
        contact: contact,
        type: type,
        budget: budget,
        details: details,
        subject: subject
      };
      if (btn) { btn.disabled = true; btn.textContent = en ? 'Sending…' : 'بنبعت…'; }
      fetch('https://api.staticforms.dev/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        return r.json().catch(function () { return null; }).then(function (data) {
          var ok = r.ok && data && (data.success === true || data.success === 'true');
          if (!ok) { throw new Error('send failed'); }
          form.hidden = true;
          if (done) {
            done.hidden = false;
            if (done.scrollIntoView) done.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
        });
      }).catch(sendByMail);

      function sendByMail() {
        if (btn) { btn.disabled = false; btn.innerHTML = btnHTML; }
        if (note) {
          note.textContent = en
            ? 'The send did not go through, so we opened your email app with the message ready — press send there.'
            : 'الإرسال مظبوطش، فبنفتحلك برنامج الإيميل والرسالة جاهزة — دوس إرسال هناك.';
        }
        var rows = en
          ? ['Name: ' + name, 'Contact: ' + contact, 'Project type: ' + type, 'Budget: ' + budget, '', 'Details:', details]
          : ['الاسم: ' + name, 'وسيلة التواصل: ' + contact, 'نوع المشروع: ' + type, 'الميزانية: ' + budget, '', 'التفاصيل:', details];
        window.location.href = 'mailto:kareemmoohamedd@gmail.com?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(rows.join('\n'));
      }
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
