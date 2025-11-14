// Load modals
fetch('modal.html')
  .then(response => response.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
    initModals(); // initialize after modal exists

    // Attach modal events to original buttons on big screens
    window.attachModalEvents(document.getElementById('loginBtn'));
    window.attachModalEvents(document.getElementById('signupBtn'));
  });

function initModals() {
  const loginModal = document.getElementById('loginModal');
  const signupModal = document.getElementById('signupModal');

  function closeModal(modal) {
    if (modal) modal.style.display = 'none';
    
      document.body.style.overflow = ''; // restore page scroll
  }

  function openModal(modal) {
    if (modal) modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // lock page scroll
  }

  window.attachModalEvents = function(button) {
    if (!button) return;
    button.addEventListener('click', (e) => {
      e.preventDefault();

      // Close mobile menu if open
      const mainNav = document.getElementById('main-nav');
      if (mainNav && mainNav.classList.contains('active')) {
        mainNav.classList.remove('active');
        const cloned = mainNav.querySelector('.auth-links');
        if (cloned) cloned.remove();
      }

      if (button.id === 'loginBtn') openModal(loginModal);
      if (button.id === 'signupBtn') openModal(signupModal);
    });
  };

  // Close modal on X
  document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', () => closeModal(document.getElementById(btn.dataset.close)));
  });

  // Close on clicking outside
  window.addEventListener('click', (e) => {
    if (e.target === loginModal) closeModal(loginModal);
    if (e.target === signupModal) closeModal(signupModal);
  });

  // Switch from login to signup
const openSignup = document.getElementById('openSignup');
if (openSignup) {
  openSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'none';
    signupModal.style.display = 'block';
  });
}
// Switch from signup to login
const openLogin = document.getElementById('openLogin');
if (openLogin) {
  openLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.style.display = 'none';
    loginModal.style.display = 'block';
  });
}


}
