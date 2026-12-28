(function () {
    var carousel = document.querySelector('.project-carousel');
    if (!carousel) return;

    var track = carousel.querySelector('.carousel-track');
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-slide'));
    var dotsContainer = carousel.querySelector('.carousel-dots');
    var current = 0;

    slides.forEach(function (slide, index) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', 'Show project ' + (index + 1) + ' of ' + slides.length);
        dot.addEventListener('click', function () { show(index); });
        dotsContainer.appendChild(dot);
    });

    var dots = Array.prototype.slice.call(dotsContainer.querySelectorAll('.carousel-dot'));

    function show(index) {
        current = (index + slides.length) % slides.length;
        track.style.transform = 'translateX(-' + (current * 100) + '%)';
        slides.forEach(function (slide, slideIndex) {
            slide.setAttribute('aria-hidden', slideIndex === current ? 'false' : 'true');
            slide.inert = slideIndex !== current;
        });
        dots.forEach(function (dot, dotIndex) {
            dot.setAttribute('aria-current', dotIndex === current ? 'true' : 'false');
        });
    }

    carousel.querySelector('.carousel-previous').addEventListener('click', function () { show(current - 1); });
    carousel.querySelector('.carousel-next').addEventListener('click', function () { show(current + 1); });
    carousel.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
    show(0);
}());
