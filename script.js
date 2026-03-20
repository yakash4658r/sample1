// =========================================================
// LaunchCraft Academy interactions
// =========================================================

const header = document.querySelector('.header');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const revealElements = document.querySelectorAll('.reveal');
const faqItems = document.querySelectorAll('.faq-item');
const statNumbers = document.querySelectorAll('.stat-number');
const sections = document.querySelectorAll('main section[id]');
const floatingCard = document.querySelector('.floating-card');

// Sticky header background
const handleHeaderScroll = () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

handleHeaderScroll();
window.addEventListener('scroll', handleHeaderScroll);

// Mobile menu toggle
if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Reveal on scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// FAQ accordion
faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  button.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    faqItems.forEach((faq) => faq.classList.remove('active'));

    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// Animated counters
let countersStarted = false;
const statsSection = document.querySelector('.hero');

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target || 0);
  const duration = 1600;
  const startTime = performance.now();

  const updateCounter = (currentTime) => {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(target * eased);

    counter.textContent = value.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = target.toLocaleString();
    }
  };

  requestAnimationFrame(updateCounter);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        statNumbers.forEach(animateCounter);
      }
    });
  },
  { threshold: 0.3 }
);

if (statsSection) {
  counterObserver.observe(statsSection);
}

// Active nav highlight on scroll
const setActiveLink = () => {
  let currentId = 'hero';

  sections.forEach((section) => {
    const top = section.offsetTop - 130;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === `#${currentId}`);
  });
};

setActiveLink();
window.addEventListener('scroll', setActiveLink);

// Subtle hero parallax effect
window.addEventListener('mousemove', (event) => {
  if (!floatingCard || window.innerWidth < 861) return;

  const x = (event.clientX / window.innerWidth - 0.5) * 10;
  const y = (event.clientY / window.innerHeight - 0.5) * 10;
  floatingCard.style.transform = `translate3d(${x * 0.5}px, ${y * 0.5}px, 0)`;
});

window.addEventListener('mouseleave', () => {
  if (!floatingCard) return;
  floatingCard.style.transform = '';
});