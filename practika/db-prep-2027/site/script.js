// ===== Валидация формы =====
const form = document.querySelector('#signup');
if (form) {
  const fio     = form.querySelector('#fio');
  const phone   = form.querySelector('#phone');
  const email   = form.querySelector('#email');
  const course  = form.querySelector('#course');
  const consent = form.querySelector('#consent');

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
    field.classList.toggle('field--error', Boolean(msg));
    field.querySelector('.field__error').textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    let ok = true;

    // ФИО
    if (!fio.value.trim()) {
      setError(fio, 'Заполните ФИО');
      ok = false;
    } else if (!RE_FIO.test(fio.value.trim())) {
      setError(fio, 'Только кириллица и пробелы');
      ok = false;
    } else {
      setError(fio);
    }

    // Телефон
    if (!phone.value.trim()) {
      setError(phone, 'Заполните телефон');
      ok = false;
    } else if (!RE_PHONE.test(phone.value)) {
      setError(phone, 'Формат +7(XXX)-XXX-XX-XX');
      ok = false;
    } else {
      setError(phone);
    }

    // Email
    if (!email.value.trim()) {
      setError(email, 'Заполните email');
      ok = false;
    } else if (!RE_EMAIL.test(email.value.trim())) {
      setError(email, 'Некорректный e-mail');
      ok = false;
    } else {
      setError(email);
    }

    // Курс
    if (!course.value) {
      setError(course, 'Выберите курс');
      ok = false;
    } else {
      setError(course);
    }

    // Чекбокс согласия
    if (!consent.checked) {
      setError(consent, 'Необходимо согласие на обработку данных');
      ok = false;
    } else {
      setError(consent);
    }

    return ok;
  }

  // ===== События =====
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    alert('Форма заполнена правильно!'); // временная заглушка
  });

  [fio, phone, email, course, consent].forEach(el => {
    el.addEventListener('blur', validate);
    if (el.type === 'checkbox') {
      el.addEventListener('change', validate);
    }
  });
}