// ===== Регулярные выражения =====
const RE_FIO   = /^[А-Яа-яЁё\s]+$/;
const RE_PHONE = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// ===== Валидация формы =====

const form = document.querySelector('#signup');

if (form) {
  const fio     = form.querySelector('#fio');
  const phone   = form.querySelector('#phone');
  const email   = form.querySelector('#email');
  const course  = form.querySelector('#course');
  const consent = form.querySelector('#consent');

  // Для удобства (чтобы ошибки с сервера тоже работали)
  const fields = { fio, phone, email, course };

  // ===== Маска телефона =====
  phone.addEventListener('input', () => {
    let d = phone.value.replace(/\D/g, '');
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);

    let out = '+7';
    if (d.length > 1) out += '(' + d.slice(1, 4);
    if (d.length >= 4) out += ')';
    if (d.length > 4) out += '-' + d.slice(4, 7);
    if (d.length > 7) out += '-' + d.slice(7, 9);
    if (d.length > 9) out += '-' + d.slice(9, 11);

    phone.value = out;
  });

  // ===== Функции валидации =====
  function setError(input, msg) {
    const field = input.closest('.field');
    if (!field) return;

    const errorEl = field.querySelector('.field__error');
    if (!errorEl) return;

    field.classList.toggle('field--error', Boolean(msg));
    errorEl.textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    let ok = true;

    if (!fio.value.trim()) {
      setError(fio, 'Заполните ФИО');
      ok = false;
    } else if (!RE_FIO.test(fio.value.trim())) {
      setError(fio, 'Только кириллица и пробелы');
      ok = false;
    } else {
      setError(fio);
    }

    if (!phone.value.trim()) {
      setError(phone, 'Заполните телефон');
      ok = false;
    } else if (!RE_PHONE.test(phone.value)) {
      setError(phone, 'Формат +7(XXX)-XXX-XX-XX');
      ok = false;
    } else {
      setError(phone);
    }

    if (!email.value.trim()) {
      setError(email, 'Заполните email');
      ok = false;
    } else if (!RE_EMAIL.test(email.value.trim())) {
      setError(email, 'Некорректный e-mail');
      ok = false;
    } else {
      setError(email);
    }

    if (!course.value) {
      setError(course, 'Выберите курс');
      ok = false;
    } else {
      setError(course);
    }

    if (!consent.checked) {
      setError(consent, 'Необходимо согласие на обработку данных');
      ok = false;
    } else {
      setError(consent);
    }

    return ok;
  }

  // ===== Сообщения =====
  function showSuccess(msg) {
    alert(msg); // временно, потом можно сделать красивое уведомление
  }

  function showFormError(msg) {
    alert(msg); // временно
  }

  // ===== Отправка на сервер =====
async function sendToServer() {
  try {
    const res = await fetch('save.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fio: fio.value.trim(),
        phone: phone.value,
        email: email.value.trim(),
        course_id: +course.value
      })
    });
      const data = await res.json();

      if (data.ok) {
        showSuccess('Вы записаны! Менеджер свяжется с вами.');
        form.reset();
      } else {
        Object.entries(data.errors || {}).forEach(([k, v]) => {
          if (fields[k]) setError(fields[k], v);
        });
      }
    } catch (err) {
      showFormError('Сервер недоступен. Попробуйте ещё раз.');
    }
  }

  // ===== События =====
// ===== События =====
form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  console.log('Форма отправлена');
  console.log('ФИО:', fio.value);
  console.log('Телефон:', phone.value);
  console.log('Email:', email.value);
  console.log('Курс:', course.value);
  
  if (!validate()) {
    console.log('Валидация не прошла');
    return;
  }
  
  console.log('Валидация прошла, отправляем...');
  sendToServer();
});
  [fio, phone, email, course, consent].forEach(el => {
    el.addEventListener('blur', validate);
    if (el.type === 'checkbox') {
      el.addEventListener('change', validate);
    }
  });
}