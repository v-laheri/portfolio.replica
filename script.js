// =======================
// Mobile Menu Toggle
// =======================
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

toggle.addEventListener('click', () => {
  nav.classList.toggle('active');
  // Toggle animation for button
  toggle.classList.toggle('open');
});

// =======================
// Active Link Highlight
// =======================
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// =======================
// Contact Form Submission Feedback
// =======================
const form = document.querySelector('.contact-form');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // stop real form submission
    const name = document.querySelector('#name').value;
    
    alert(`Thank you ${name}! Your message has been received.`);
    
    // Reset form fields
    form.reset();
  });
}
