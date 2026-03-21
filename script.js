// ==============================
// AIM MEASURE CARE - Website Interactions
// ==============================

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScroll();
  initHeaderScrollState();
  initScrollReveal();
  initActiveNavHighlight();
  initHeroSpotlightRotation();
  initContactFormDemo();
  setCurrentYear();
});

// Mobile navigation toggle
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const navLinks = document.querySelectorAll('.site-nav a');

  if (!menuToggle || !siteNav) return;

  const closeMenu = () => {
    siteNav.classList.remove('is-open');
    menuToggle.classList.remove('is-active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  const openMenu = () => {
    siteNav.classList.add('is-open');
    menuToggle.classList.add('is-active');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.contains('is-open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        closeMenu();
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

// Smooth scrolling for anchor links with header offset
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();

      const header = document.getElementById('siteHeader');
      const headerOffset = header ? header.offsetHeight : 0;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset + 2;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });
}

// Sticky header visual state on scroll
function initHeaderScrollState() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const updateHeaderState = () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}

// Scroll reveal animation using IntersectionObserver
function initScrollReveal() {
  const revealItems = document.querySelectorAll('[data-reveal]');
  if (!revealItems.length) return;

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observerInstance.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.16,
    rootMargin: '0px 0px -40px 0px'
  });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 40, 280)}ms`;
    observer.observe(item);
  });
}

// Active navigation highlight based on current section
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const linkMap = new Map();
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href) linkMap.set(href.replace('#', ''), link);
  });

  const activateLink = (id) => {
    navLinks.forEach((link) => link.classList.remove('active'));
    const activeLink = linkMap.get(id);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleEntries = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visibleEntries.length) {
      activateLink(visibleEntries[0].target.id);
    }
  }, {
    threshold: [0.25, 0.45, 0.65],
    rootMargin: '-20% 0px -55% 0px'
  });

  sections.forEach((section) => sectionObserver.observe(section));
}

// Optional simple hero spotlight rotation
function initHeroSpotlightRotation() {
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  if (!spotlightCards.length) return;

  let activeIndex = 0;

  const setActiveCard = (index) => {
    spotlightCards.forEach((card, cardIndex) => {
      if (cardIndex === index) {
        card.classList.add('is-active');
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1.02)';
      } else {
        card.classList.remove('is-active');
        card.style.opacity = '0.82';
        card.style.transform = 'translateY(0) scale(1)';
      }
    });
  };

  setActiveCard(activeIndex);

  setInterval(() => {
    activeIndex = (activeIndex + 1) % spotlightCards.length;
    setActiveCard(activeIndex);
  }, 2500);
}

// Frontend-only contact form submission demo
function initContactFormDemo() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get('name') || '').toString().trim();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton ? submitButton.textContent : 'Submit Enquiry';

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';
    }

    window.setTimeout(() => {
      alert(`Thank you${name ? `, ${name}` : ''}! Your enquiry has been captured in this demo interface. AIM MEASURE CARE will be able to connect once a backend is added.`);
      contactForm.reset();

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    }, 700);
  });
}

// Dynamic current year in footer
function setCurrentYear() {
  const yearNode = document.getElementById('year');
  if (!yearNode) return;
  yearNode.textContent = new Date().getFullYear();
}