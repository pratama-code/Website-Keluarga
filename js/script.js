AOS.init();

// Efek Parallax untuk Sampul (Hero Cover)
window.addEventListener('scroll', function() {
    const heroCover = document.querySelector('.hero-cover');
    let scrollPosition = window.pageYOffset;

    heroCover.style.backgroundPositionY = -scrollPosition * 0.3 + 'px';
});