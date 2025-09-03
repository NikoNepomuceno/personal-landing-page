document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Welcome message on page load
window.addEventListener('load', function () {
    setTimeout(function () {
        alert('Welcome to my professional portfolio! 🎨 Explore my work and let\'s create something amazing together.');
    }, 1000);
});

 