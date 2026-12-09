let index = 0;

const track = document.querySelector('.slider__track');
const slides = track.children.length;
const dots = document.querySelectorAll('.slider__dot');
const prevBtn = document.querySelector('.slider__prev');
const nextBtn = document.querySelector('.slider__next');
const slider = document.querySelector('.slider');

function go(step) {
  // Правильное зацикливание
  index = (index + step + slides) % slides;

  track.style.transform = `translateX(-${index * 100}%)`;

  // Синхронизация точек
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// Стрелки
prevBtn.addEventListener('click', () => go(-1));
nextBtn.addEventListener('click', () => go(1));

// Точки
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    go(i - index); // переходим на нужный слайд
  });
});

// ===== Автопрокрутка с паузой =====
let timer = setInterval(() => go(1), 4000);

function startAutoplay() {
  clearInterval(timer);
  timer = setInterval(() => go(1), 4000);
}

function stopAutoplay() {
  clearInterval(timer);
}

slider.addEventListener('mouseenter', stopAutoplay);
slider.addEventListener('mouseleave', startAutoplay);

// На всякий случай при фокусе тоже ставим на паузу
slider.addEventListener('focusin', stopAutoplay);
slider.addEventListener('focusout', startAutoplay);