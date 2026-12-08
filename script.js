// Menu mobile (hambúrguer)
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    const closeMenu = () => {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
    };

    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.classList.toggle('is-open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
            closeMenu();
            navToggle.focus();
        }
    });
}

// Reprodução de vídeos verticais (Reels) no portfólio
const reelVideos = Array.from(document.querySelectorAll('.portfolio-media video'));

const pauseAllReels = (exceptVideo = null) => {
    reelVideos.forEach((video) => {
        if (video !== exceptVideo && !video.paused) {
            video.pause();
        }
    });
};

reelVideos.forEach((video) => {
    const mediaBox = video.closest('.portfolio-media');
    const playBtn = mediaBox ? mediaBox.querySelector('.reel-play-btn') : null;

    const togglePlay = () => {
        if (video.paused) {
            pauseAllReels(video);
            video.play();
        } else {
            video.pause();
        }
    };

    video.addEventListener('click', togglePlay);
    if (playBtn) {
        playBtn.addEventListener('click', togglePlay);
    }

    video.addEventListener('play', () => {
        if (mediaBox) mediaBox.classList.add('is-playing');
    });

    video.addEventListener('pause', () => {
        if (mediaBox) mediaBox.classList.remove('is-playing');
    });

    video.addEventListener('ended', () => {
        if (mediaBox) mediaBox.classList.remove('is-playing');
    });
});

// Filtros por categoria do portfólio + botão "Exibir tudo"
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = Array.from(document.querySelectorAll('.portfolio-card'));
const portfolioMore = document.querySelector('.portfolio-more');
const portfolioToggleBtn = document.querySelector('.portfolio-toggle-btn');
const portfolioToggleLabel = document.querySelector('.portfolio-toggle-label');

if (portfolioCards.length) {
    let selectedFilter = 'all';
    let isExpanded = false;

    const getInitialVisibleCount = () => (window.innerWidth > 992 ? 6 : 4);

    const renderPortfolio = () => {
        const limit = getInitialVisibleCount();
        let matchingCount = 0;

        portfolioCards.forEach((card) => {
            const matchesCategory = selectedFilter === 'all' || card.dataset.category === selectedFilter;
            let shouldShow = false;

            if (matchesCategory) {
                matchingCount += 1;
                shouldShow = isExpanded || matchingCount <= limit;
            }

            card.classList.toggle('is-hidden', !shouldShow);

            if (!shouldShow) {
                const hiddenVideo = card.querySelector('video');
                if (hiddenVideo && !hiddenVideo.paused) {
                    hiddenVideo.pause();
                }
            }
        });

        if (portfolioMore && portfolioToggleBtn && portfolioToggleLabel) {
            const hasMore = matchingCount > limit;
            portfolioMore.hidden = !hasMore;
            portfolioToggleBtn.setAttribute('aria-expanded', String(isExpanded));
            portfolioToggleLabel.textContent = isExpanded ? 'Mostrar menos' : 'Exibir tudo';
        }
    };

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            selectedFilter = button.dataset.filter;
            isExpanded = false;

            filterButtons.forEach((btn) => {
                const isActive = btn === button;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });

            renderPortfolio();
        });
    });

    if (portfolioToggleBtn) {
        portfolioToggleBtn.addEventListener('click', () => {
            isExpanded = !isExpanded;
            renderPortfolio();
        });
    }

    window.addEventListener('resize', renderPortfolio);
    renderPortfolio();
}
