/* ============================================
   Personal Portfolio - JavaScript
   Author: Ashish Yadav
   Beginner-friendly, well-commented code
   ============================================ */

// Wait until the HTML document is fully loaded
document.addEventListener('DOMContentLoaded', function () {

  // ----- DOM Element References -----
  const header = document.getElementById('header');
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const themeToggle = document.getElementById('theme-toggle');
  const scrollTopBtn = document.getElementById('scroll-top');
  const revealElements = document.querySelectorAll('.reveal');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const typingText = document.getElementById('typing-text');

  // ----- Typing Animation -----
  // Words that will cycle in the hero section
  const words = [
    'responsive websites',
    'clean UI designs',
    'mini projects',
    'creative solutions'
  ];

  let wordIndex = 0;      // Which word we're on
  let charIndex = 0;      // Which character we're on
  let isDeleting = false; // Are we deleting or typing?

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      // Remove one character at a time
      typingText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Add one character at a time
      typingText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    // Speed: faster when deleting
    let typeSpeed = isDeleting ? 50 : 100;

    // Finished typing the full word
    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause before deleting
      isDeleting = true;
    }
    // Finished deleting the word
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length; // Move to next word
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
  }

  // Start the typing animation
  typeEffect();


  // ----- Theme Toggle (Dark / Light) -----
  // Check if user had a saved preference
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  themeToggle.addEventListener('click', function () {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    // 'dark' is default (no attribute), 'light' uses data-theme
    if (newTheme === 'dark') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }

    localStorage.setItem('theme', newTheme);
  });


  // ----- Mobile Hamburger Menu -----
  navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    const isOpen = navMenu.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Close menu when a nav link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });


  // ----- Active Nav Link on Scroll -----
  const sections = document.querySelectorAll('section[id]');

  function highlightNavLink() {
    const scrollY = window.scrollY + 100;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }


  // ----- Scroll Events (Header, Scroll-to-Top, Reveal) -----
  function onScroll() {
    // Add shadow to header when scrolled
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Show / hide scroll-to-top button
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }

    // Highlight active nav link
    highlightNavLink();

    // Reveal elements on scroll
    revealOnScroll();
  }

  window.addEventListener('scroll', onScroll);


  // ----- Scroll Reveal Animation -----
  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(function (element) {
      const elementTop = element.getBoundingClientRect().top;
      const revealPoint = 100; // Trigger when 100px from bottom of viewport

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add('active');
      }
    });
  }

  // Run once on page load for elements already in view
  revealOnScroll();


  // ----- Scroll to Top Button -----
  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  // ----- Contact Form Handling -----
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Stop page reload

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Simple validation
    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in all fields.';
      formStatus.className = 'form-status error';
      return;
    }

    // Basic email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status error';
      return;
    }

    // Success message (demo — connect to a backend later)
    formStatus.textContent = 'Thank you, ' + name + '! Your message has been received.';
    formStatus.className = 'form-status success';

    // Clear the form
    contactForm.reset();

    // Hide success message after 5 seconds
    setTimeout(function () {
      formStatus.textContent = '';
      formStatus.className = 'form-status';
    }, 5000);
  });

});
