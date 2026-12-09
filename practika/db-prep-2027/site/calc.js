const PRICE = {
  45: 1100,
  60: 1400,
  90: 1900
};

const TARIFF = {
  basic: 1,
  standard: 1.35,
  premium: 1.8
};

function calc() {
  const duration = Number(document.querySelector('input[name="duration"]:checked').value);
  const count = Number(document.querySelector('input[name="lessons"]').value) || 0;
  const tariff = document.querySelector('input[name="tariff"]:checked').value;

  const total = Math.round(PRICE[duration] * count * TARIFF[tariff]);

  // Красивое форматирование: 15 120 ₽
  const formatted = new Intl.NumberFormat('ru-RU').format(total) + ' ₽';

  document.querySelector('#total-price').textContent = formatted;
}

// Слушаем изменения
document.querySelectorAll('input[name="duration"], input[name="lessons"], input[name="tariff"]')
  .forEach(el => el.addEventListener('input', calc));

// Считаем сразу при загрузке
calc();