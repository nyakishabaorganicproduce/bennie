
(function(){
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const prev = document.getElementById('prevSlide');
  const next = document.getElementById('nextSlide');

  if (slides.length && dotsWrap && prev && next){
    let index = 0;
    const dots = slides.map((_, i) => {
      const d = document.createElement('button');
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.type = 'button';
      d.addEventListener('click', () => go(i));
      dotsWrap.appendChild(d);
      return d;
    });

    function go(i){
      slides[index].classList.remove('active');
      dots[index].classList.remove('active');
      index = (i + slides.length) % slides.length;
      slides[index].classList.add('active');
      dots[index].classList.add('active');
    }
    prev.addEventListener('click', () => go(index - 1));
    next.addEventListener('click', () => go(index + 1));

    let timer = setInterval(() => go(index + 1), 6500);
    const slider = document.querySelector('.slider');
    slider && slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider && slider.addEventListener('mouseleave', () => timer = setInterval(() => go(index + 1), 6500));
  }

  const openers = document.querySelectorAll('[data-open-modal="listen"]');
  const modal = document.getElementById('listenModal');
  const closer = document.getElementById('closeModal');
  openers.forEach(b => b.addEventListener('click', (e) => {
    e.preventDefault();
    modal && modal.classList.add('open');
  }));
  closer && closer.addEventListener('click', () => modal && modal.classList.remove('open'));
  modal && modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
