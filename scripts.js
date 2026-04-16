// Load sounds once
const hoverSound = new Audio('sounds/pixel-hover.wav');
const clickSound = new Audio('sounds/pixel-click.wav');

document.addEventListener('DOMContentLoaded', () => {

  // Image button sounds
  const buttons = document.querySelectorAll('.image-button, .bg-photo-btn');

  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      hoverSound.currentTime = 0;
      hoverSound.play();
    });

    button.addEventListener('click', () => {
      clickSound.currentTime = 0;
      clickSound.play();
    });
  });

  // ✅ Contact form logic
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      alert("Thanks! Your message has been received.");
      contactForm.reset();
    });
  }
});
