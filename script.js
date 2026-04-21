// Sticky nav active state on scroll
const sections = document.querySelectorAll('[data-decade]');
const navItems = document.querySelectorAll('.nav-item[data-decade]');

const observerOptions = {
  root: null,
  rootMargin: '-20% 0px -60% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const decade = entry.target.dataset.decade;
      navItems.forEach(item => {
        item.classList.toggle('active', item.dataset.decade === decade);
      });
      // Scroll active nav item into view
      const activeNav = document.querySelector(`.nav-item[data-decade="${decade}"]`);
      if (activeNav) {
        activeNav.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  });
}, observerOptions);

sections.forEach(s => sectionObserver.observe(s));

// Fade-in on scroll
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.decade-section, .synthesis-section').forEach(el => {
  fadeObserver.observe(el);
});

// Synthesis section nav link
const synthLink = document.querySelector('.nav-item[data-decade="7"]');
const synthSection = document.querySelector('#synthesis');

if (synthSection) {
  const synthObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && synthLink) {
        navItems.forEach(item => item.classList.remove('active'));
        synthLink.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -60% 0px' });
  synthObserver.observe(synthSection);
}
