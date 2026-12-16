        const slides = document.querySelectorAll('.promo-slide');
        const arrows = document.querySelectorAll('.slider-arrow');

        arrows.forEach((arrow) => {
            arrow.addEventListener('click', () => {
            slides.forEach((slide) => slide.classList.toggle('active'));
            });
        });
