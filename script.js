document.addEventListener('DOMContentLoaded', function () {
  const revealElements = document.querySelectorAll('[data-reveal]');

  const observerOptions = {
    threshold: 0.15,
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(element => revealObserver.observe(element));
});
