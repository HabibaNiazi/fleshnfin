// Get current page file name
const currentPage = window.location.pathname.split("/").pop();

// Select all navbar links
const navLinks = document.querySelectorAll('.main-nav a');

navLinks.forEach(link => {
  // Get href file name of the link
  const linkPage = link.getAttribute('href');

  // Compare current page with link
  if (linkPage === currentPage) {
    link.classList.add('active');
  }

  // Optional: still add click effect for SPA-like behavior
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});
