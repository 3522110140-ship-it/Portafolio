document.addEventListener('DOMContentLoaded', function () {

    // Animación de entrada del hero (efecto de desvanecimiento escalonado)
    const heroGrid = document.querySelector('.hero-grid');
    if (heroGrid) {
        requestAnimationFrame(function () {
            heroGrid.classList.add('is-revealed');
        });
    }

    // Inicializa el efecto tilt del gafete
    if (window.VanillaTilt) {
        VanillaTilt.init(document.querySelectorAll('[data-tilt]'));
    }

    // Inicializa AOS (lo aprovecharemos en las siguientes secciones)
    if (window.AOS) {
        AOS.init({ duration: 800, once: true });
    }

    // Hora local
    const timeEl = document.getElementById('local-time');
    if (timeEl) {
        function updateTime() {
            const now = new Date();
            timeEl.textContent = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }) + ' hora local';
        }
        updateTime();
        setInterval(updateTime, 30000);
    }

    // Fondo de puntitos en TODA la página (detrás del hero)
    if (window.tsParticles) {
        tsParticles.load("page-bg-particles", {
            fpsLimit: 60,
            background: { color: "transparent" },
            particles: {
                number: { value: 60, density: { enable: true, area: 1000 } },
                color: { value: "#ffffff" },
                opacity: { value: 0.2 },
                size: { value: 1.4 },
                links: {
                    enable: true,
                    distance: 130,
                    color: "#ffffff",
                    opacity: 0.08,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 0.3,
                    outModes: { default: "out" }
                }
            },
            detectRetina: true
        });
    }

    // Navegación fija por secciones: detecta en qué sección estás y marca el ícono activo
    const pageSections = document.querySelectorAll('.hero-wrapper, .tech-wrapper');
    const sideNavBtns = document.querySelectorAll('.side-nav-btn');

    if (pageSections.length && 'IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const id = entry.target.id;

                    sideNavBtns.forEach(function (b) {
                        b.classList.toggle('active', b.dataset.target === id);
                    });

                    document.body.classList.toggle('bg-tech-active', id !== 'inicio');
                }
            });
        }, { threshold: 0.5 });

        pageSections.forEach(function (s) { sectionObserver.observe(s); });
    }

    // Clic en el menú: scroll animado a la sección correspondiente
    sideNavBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const target = document.getElementById(btn.dataset.target);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Mosaico de Motion Graphics: preview en hover + lightbox al hacer clic
    const motionCards = document.querySelectorAll('.motion-card');
    const lightbox = document.getElementById('video-lightbox');
    const lightboxPlayer = document.getElementById('video-lightbox-player');
    const lightboxClose = document.getElementById('video-lightbox-close');

    motionCards.forEach(function (card) {
        const thumb = card.querySelector('.motion-thumb');

        card.addEventListener('mouseenter', function () {
            if (thumb) thumb.play().catch(function () { });
        });

        card.addEventListener('mouseleave', function () {
            if (thumb) {
                thumb.pause();
                thumb.currentTime = 0.5;
            }
        });

        card.addEventListener('click', function () {
            lightboxPlayer.src = card.dataset.video;
            lightbox.classList.add('active');
            lightboxPlayer.play();
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', function () {
            lightbox.classList.remove('active');
            lightboxPlayer.pause();
            lightboxPlayer.src = '';
        });
    }

});