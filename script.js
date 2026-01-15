console.log("Página cargada correctamente");

// ICONOS
const iconos = document.querySelectorAll(".hero-iconos img");

iconos.forEach(icono => {
  icono.addEventListener("click", () => {
    iconos.forEach(i => i.classList.remove("activo"));
    icono.classList.add("activo");
    const destino = icono.getAttribute("data-target");
    if (destino === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const section = document.getElementById(destino);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});














// CARRUSELES
document.querySelectorAll('.carousel-container').forEach(carousel => {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });
});













// VIDEO
const videos = document.querySelectorAll(".auto-video");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;

        if (entry.isIntersecting) {
            video.play();
        } else {
            video.pause();
        }
    });
}, {
    threshold: 0.5
});

videos.forEach(video => {
    observer.observe(video);
});