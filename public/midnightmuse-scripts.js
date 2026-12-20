// Midnight Muse screenshot slider (same 3D carousel style as the PixelSync page)
function initMidnightMuseSlider() {
  const images = [
    '01_say_it_once.jpg', '02_it_sorts_itself.jpg', '03_reminded.jpg', '04_dreams.jpg',
    '05_private.jpg', '06_ideas.jpg', '07_just_ask.jpg', '08_make_it_yours.jpg'
  ];
  const alts = [
    'Say it once', 'It sorts itself', 'Reminded at the right moment', 'Keep your dreams',
    'Private. Stays on your iPhone', 'Every idea for your game', 'Just ask', 'Make it yours'
  ];

  const container = document.getElementById('mm-slides');
  const indicatorsContainer = document.getElementById('mm-indicators');
  if (!container || container.dataset.initialized) return;
  container.dataset.initialized = 'true';

  let currentIndex = 0;

  images.forEach((img, index) => {
    const el = document.createElement('img');
    el.src = `/projects/midnightmuse/slides/${img}`;
    el.alt = `Midnight Muse: ${alts[index]}`;
    el.className = 'absolute w-[180px] md:w-[240px] h-auto rounded-2xl shadow-2xl cursor-pointer';
    el.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.6s';
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.openLightbox) window.openLightbox(el.src, el.alt);
    });
    container.appendChild(el);

    const dot = document.createElement('button');
    dot.className = 'h-2 w-2 rounded-full transition-all duration-300 bg-zinc-600';
    dot.setAttribute('aria-label', `Show screenshot ${index + 1}`);
    dot.addEventListener('click', () => {
      currentIndex = index;
      updateSlider();
      resetInterval();
    });
    indicatorsContainer.appendChild(dot);
  });

  const slides = Array.from(container.children);
  const dots = Array.from(indicatorsContainer.children);

  function updateSlider() {
    slides.forEach((slide, index) => {
      let offset = index - currentIndex;
      if (offset > images.length / 2) offset -= images.length;
      if (offset < -images.length / 2) offset += images.length;

      const translateX = offset * (window.innerWidth < 768 ? 70 : 130);
      const scale = 1 - Math.abs(offset) * 0.15;
      const rotateY = offset * -20;

      slide.style.transform = `translateX(${translateX}px) scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`;
      slide.style.zIndex = 20 - Math.abs(offset);
      slide.style.opacity = Math.abs(offset) > 2 ? 0 : 1;
      slide.classList.toggle('brightness-50', offset !== 0);
    });

    dots.forEach((dot, index) => {
      const active = index === currentIndex;
      dot.classList.toggle('bg-white', active);
      dot.classList.toggle('w-8', active);
      dot.classList.toggle('bg-zinc-600', !active);
      dot.classList.toggle('w-2', !active);
    });
  }

  document.getElementById('mm-prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateSlider();
    resetInterval();
  });

  document.getElementById('mm-next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateSlider();
    resetInterval();
  });

  let interval;
  function startInterval() {
    interval = setInterval(() => {
      // Stop when the visitor has navigated away from this page
      if (!document.body.contains(container)) {
        clearInterval(interval);
        window.removeEventListener('resize', updateSlider);
        return;
      }
      currentIndex = (currentIndex + 1) % images.length;
      updateSlider();
    }, 3000);
  }
  function resetInterval() {
    clearInterval(interval);
    startInterval();
  }

  updateSlider();
  startInterval();
  window.addEventListener('resize', updateSlider);
}

document.addEventListener('astro:page-load', initMidnightMuseSlider);

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initMidnightMuseSlider();
} else {
  document.addEventListener('DOMContentLoaded', initMidnightMuseSlider);
}
