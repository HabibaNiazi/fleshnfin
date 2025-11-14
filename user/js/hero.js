const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');
const authLinks = document.querySelector('.auth-links');

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('active');

  if (window.innerWidth <= 768 && mainNav.classList.contains('active')) {
    // Disable background scroll
    document.body.style.overflow = 'hidden';

    // Only clone auth-links for mobile menu
    if (!mainNav.querySelector('.auth-links')) {
      const clonedAuth = authLinks.cloneNode(true);
      clonedAuth.style.display = 'flex';
      mainNav.appendChild(clonedAuth);

      // Attach modal events to cloned buttons
      if (window.attachModalEvents) {
        window.attachModalEvents(clonedAuth.querySelector('#loginBtn'));
        window.attachModalEvents(clonedAuth.querySelector('#signupBtn'));
      }
    }
  } else {
    // Re-enable scrolling when menu closes
    document.body.style.overflow = '';
  }
});




      // Hero carousel
      const slides = document.querySelectorAll('.slide');
      const dots = document.querySelectorAll('.dot');
      let currentIndex = 0;

      function showSlide(index) {
        slides.forEach((slide, i) => {
          slide.classList.toggle('active', i === index);
          dots[i].classList.toggle('active', i === index);
        });
        currentIndex = index;
      }

      dots.forEach(dot => {
        dot.addEventListener('click', () => {
          showSlide(parseInt(dot.dataset.slide));
        });
      });

      // Auto slide every 6 seconds
      setInterval(() => {
        let nextIndex = (currentIndex + 1) % slides.length;
        showSlide(nextIndex);
      }, 7000);

      