document.addEventListener('DOMContentLoaded', () => {
  const slideshow = document.getElementById("slideshow");
  const carousel = document.getElementById("carousel");
  const infoTitle = document.getElementById("info-title");
  const infoText = document.getElementById("info-text");
  const prevArrow = document.getElementById("prev-arrow");
  const nextArrow = document.getElementById("next-arrow");
  const contentSource = document.getElementById('content-source');

  // Extracción de datos del HTML original
  const slideInfo = Array.from(contentSource.querySelectorAll('section')).map(section => {
    const img = section.querySelector('img');
    const ol = section.querySelector('ol');
    let textContent = section.querySelector('p').textContent;
    if (ol) {
      // Simplificamos el contenido de la lista para el carrusel
      const items = Array.from(ol.querySelectorAll('li')).map(li => li.textContent).join(', ');
      textContent = textContent.split('<ol>')[0] + ` ${items}.` + textContent.split('</ol>')[1];
    }
    return {
      title: section.querySelector('h2').textContent,
      text: textContent,
      image: img ? img.src : null,
      isPlaceholder: section.dataset.imagePlaceholder === 'true'
    };
  });

  let currentSlide = 0;
  let isAnimating = false;
  const slides = [];

  // Creación de las diapositivas
  slideInfo.forEach((info, i) => {
    const div = document.createElement("div");
    div.className = "slide";
    if (info.image) {
      div.style.backgroundImage = `url(${info.image})`;
    } else {
      // Estilo para diapositivas sin imagen
      div.style.backgroundColor = '#333';
      div.style.display = 'flex';
      div.style.alignItems = 'center';
      div.style.justifyContent = 'center';
      div.style.textAlign = 'center';
      div.style.padding = '0.5rem';
      div.innerHTML = `<span style="font-size: 1rem; color: white; font-weight: bold;">${info.title}</span>`;
    }
    carousel.appendChild(div);
    slides.push(div);
  });

  function getSlideTransform(position) {
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const radiusInPx = carousel.offsetWidth / 2;
    const radiusInRem = radiusInPx / rootFontSize;
    const angle = position * 47 + 141;
    const scale = position === 0 ? 5 : (position === -1 || position === 1 ? 3 : 1);
    return `rotate(${angle}deg) translateY(${radiusInRem}rem) rotate(${-angle}deg) scale(${scale})`;
  }

  function updateSlides() {
    const positions = [-2, -1, 0, 1, 2];
    slides.forEach((slide, i) => {
      let offset = (i - currentSlide + slides.length) % slides.length;
      if (offset > slides.length / 2) offset -= slides.length;

      if (positions.includes(offset)) {
        slide.style.display = "block";
        slide.style.transform = getSlideTransform(offset);
        slide.style.opacity = "1";
        slide.style.zIndex = slides.length - Math.abs(offset);
      } else {
        slide.style.display = "none";
        slide.style.opacity = "0";
      }
    });

    const currentSlideInfo = slideInfo[currentSlide];
    if (currentSlideInfo.image) {
      slideshow.style.backgroundImage = `url(${currentSlideInfo.image})`;
      slideshow.style.backgroundColor = '#fff';
    } else {
      slideshow.style.backgroundImage = 'none';
      slideshow.style.backgroundColor = '#111827'; // bg-gray-900
    }
    infoTitle.textContent = currentSlideInfo.title;
    infoText.innerHTML = currentSlideInfo.text; // Usar innerHTML para el texto que puede contener formato
  }

  function moveToSlide(target) {
    if (isAnimating) return;
    isAnimating = true;
    let diff = (target - currentSlide + slides.length) % slides.length;
    if (diff === 0) {
      isAnimating = false;
      return;
    }
    const step = diff > slides.length / 2 ? -1 : 1;
    
    function animate() {
      currentSlide = (currentSlide + step + slides.length) % slides.length;
      updateSlides();
      if (currentSlide !== target) {
        setTimeout(animate, 300);
      } else {
        isAnimating = false;
      }
    }
    animate();
  }

  prevArrow.addEventListener("click", () => moveToSlide((currentSlide - 1 + slides.length) % slides.length));
  nextArrow.addEventListener("click", () => moveToSlide((currentSlide + 1) % slides.length));

  updateSlides();
  window.addEventListener('resize', updateSlides); // Actualiza en cambio de tamaño
});