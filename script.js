document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.portfolio-grid');
    const slides = Array.from(track.querySelectorAll('img'));
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const dotsContainer = carousel.querySelector('.carousel-dots');

    if (slides.length <= 1) return;

    let currentIndex = 0;

    // Cria as bolinhas indicadoras
    const dots = slides.map((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Ir para imagem ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
        return dot;
    });

    function updateControls(index) {
        currentIndex = index;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
            dot.setAttribute('aria-current', i === index ? 'true' : 'false');
        });
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === slides.length - 1;
    }

    function goToSlide(index) {
        const clamped = Math.max(0, Math.min(index, slides.length - 1));
        const target = slides[clamped];
        const scrollLeft = target.offsetLeft - (track.clientWidth - target.clientWidth) / 2;
        track.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        updateControls(clamped);
    }

    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Atualiza a bolinha ativa ao deslizar com o dedo
    let scrollTimer;
    track.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            const trackCenter = track.scrollLeft + track.clientWidth / 2;
            let closestIndex = 0;
            let minDist = Infinity;
            slides.forEach((slide, i) => {
                const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
                const dist = Math.abs(trackCenter - slideCenter);
                if (dist < minDist) {
                    minDist = dist;
                    closestIndex = i;
                }
            });
            updateControls(closestIndex);
        }, 60);
    }, { passive: true });

    updateControls(0);
});
