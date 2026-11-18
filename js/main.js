/**
 * Nethmi Umesha - Professional Portfolio
 * Main Interactive Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initTypingEffect();
  initMobileNav();
  initScrollSpy();
  initCounters();
  initProjectFiltering();
  initProjectModals();
  initContactForm();
  initClipboardActions();
  initScrollAnimations();
});

/* ==========================================================================
   1. Theme Management (Dark / Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeToggleMobileBtn = document.getElementById('theme-toggle-mobile');
  const themeIcon = document.getElementById('theme-icon');
  const themeIconMobile = document.getElementById('theme-icon-mobile');

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    updateThemeIcons(true);
  } else {
    document.documentElement.classList.remove('dark');
    updateThemeIcons(false);
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcons(isDark);
    showToast(isDark ? '🌙 Switched to Dark Mode' : '☀️ Switched to Light Mode');
  }

  function updateThemeIcons(isDark) {
    const iconClass = isDark ? 'fa-sun' : 'fa-moon';
    const removeClass = isDark ? 'fa-moon' : 'fa-sun';
    
    if (themeIcon) {
      themeIcon.classList.remove(removeClass);
      themeIcon.classList.add(iconClass);
    }
    if (themeIconMobile) {
      themeIconMobile.classList.remove(removeClass);
      themeIconMobile.classList.add(iconClass);
    }
  }

  if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
  if (themeToggleMobileBtn) themeToggleMobileBtn.addEventListener('click', toggleTheme);
}

/* ==========================================================================
   2. Typing Animation Effect
   ========================================================================== */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const roles = [
    'Associate Software Engineer',
    'Full-Stack Developer',
    'FinTech & SmartPOS Specialist',
    'Java & Go Backend Engineer',
    'Distributed Systems & Security Builder'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2200; // Pause at end of text
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   3. Mobile Navigation & Drawer
   ========================================================================== */
function initMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openMenu() {
    mobileDrawer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileDrawer.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ==========================================================================
   4. Scroll Spy & Navbar Shadow
   ========================================================================== */
function initScrollSpy() {
  const navbar = document.getElementById('main-nav');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Add elevated shadow when scrolled
    if (window.scrollY > 40) {
      navbar.classList.add('shadow-md');
    } else {
      navbar.classList.remove('shadow-md');
    }

    // Active link highlighting
    let currentSection = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'font-semibold');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('text-indigo-600', 'dark:text-indigo-400', 'font-semibold');
      }
    });
  });
}

/* ==========================================================================
   5. Interactive Numerical Counters
   ========================================================================== */
function initCounters() {
  const counterElements = document.querySelectorAll('.counter-val');
  let started = false;

  function runCounters() {
    const statsSection = document.getElementById('stats');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85 && !started) {
      started = true;
      counterElements.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        let count = 0;
        const duration = 1500;
        const increment = Math.ceil(target / (duration / 25));

        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          el.textContent = count;
        }, 25);
      });
    }
  }

  window.addEventListener('scroll', runCounters);
  runCounters(); // Check initially
}

/* ==========================================================================
   6. Project Filtering System
   ========================================================================== */
function initProjectFiltering() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 40);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.98)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   7. Project Detailed Case Study Modals
   ========================================================================== */
const projectDetailsData = {
  'epis-pos': {
    title: 'EPIC Payment Inventory System (EPIS) – SmartPOS',
    subtitle: 'Enterprise Android SmartPOS & Retail Inventory Solution with ISO 8583 Banking Integration',
    category: 'FinTech / SmartPOS Systems',
    organization: 'EPIC Technology Group, Battaramulla',
    period: '2026 May - Present (Internship Project)',
    badges: ['Java', 'Android SDK', 'MVVM', 'Room DB (SQLite)', 'ISO 8583 (jPOS)', 'Bluetooth RFCOMM/SPP', 'RxJava', 'Retrofit', 'ZXing', 'Verifone SDK', 'Nexgo POS SDK'],
    overview: 'An end-to-end mission-critical SmartPOS application running directly on commercial POS hardware (Verifone & Nexgo) for retail operations, cashiering, and financial transactions.',
    challenges: [
      'Integrating low-level EMV chip, contactless NFC reader, and hardware magnetic stripe card reading with banking ISO 8583 packaging.',
      'Achieving real-time peer-to-peer data synchronization across multiple cash registers in offline store conditions without internet access.',
      'Maintaining ACID compliant transactions locally on the device while managing rapid stock adjustments, purchase orders, and barcode scans.'
    ],
    solutions: [
      'Implemented robust ISO 8583 message formatting using jPOS for payment authorization, EMV cryptographic pin block verification, and automated discount calculations.',
      'Designed a custom Bluetooth RFCOMM/SPP mesh sync protocol enabling seamless offline terminal-to-terminal inventory and cart reconciliation.',
      'Structured Android architecture with MVVM, Room DB SQLite with migration strategies, Retrofit for cloud sync, and RxJava for reactive UI updates.',
      'Integrated hardware barcode scanning engines and receipt printing pipelines via Nexgo & Verifone proprietary POS SDKs.'
    ],
    links: {
      github: 'https://github.com/hewageumesha',
      demo: null
    }
  },
  'softnac': {
    title: 'PreveNet SoftNAC MONITOR',
    subtitle: 'Real-time Network Access Control & Financial Transaction Switching Monitor',
    category: 'FinTech & Banking Infrastructure',
    organization: 'EPIC Technology Group, Battaramulla',
    period: '2026 May - Present',
    badges: ['Java', 'Spring Boot', 'WebSockets', 'JavaFX', 'TCP/IP Sockets', 'MySQL', 'HSM Integration'],
    overview: 'A real-time network access and health monitoring platform designed to oversee financial transaction switching pipelines, bank uplink connectivity, and hardware security module (HSM) states.',
    challenges: [
      'Monitoring high-frequency financial packet streams across secure banking network nodes without introducing latency or network bottlenecks.',
      'Ensuring instant alert propagation when HSM encryption interfaces or primary switch downlinks fluctuate.'
    ],
    solutions: [
      'Engineered an event-driven telemetry pipeline using Java Spring Boot and raw TCP/IP socket listeners.',
      'Implemented bi-directional WebSocket streaming to deliver sub-second metrics to interactive JavaFX and web monitoring dashboards.',
      'Developed automated watchdog routines for bank switch uplink status and cryptographic HSM health heartbeat validation.'
    ],
    links: {
      github: 'https://github.com/hewageumesha',
      demo: null
    }
  },
  'beastfuel': {
    title: 'BEASTFUEL SUPPLEMENTS – Fitness & Nutrition E-Commerce Platform',
    subtitle: 'Modern Full-Stack Headless E-Commerce System with RBAC, 2FA & Row-Level Security',
    category: 'Full-Stack Web Application',
    organization: 'Individual Project / Ongoing',
    period: '2024 - Present',
    badges: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase (PostgreSQL)', 'Auth & 2FA', 'Zustand', 'TanStack Query'],
    overview: 'A high-performance modern web application for fitness supplement e-commerce, offering product catalogs, personalized cart and checkout flows, customer portals, and a full-featured admin dashboard.',
    challenges: [
      'Implementing strict data segregation and permission scopes between platform administrators, store staff, and regular customers.',
      'Providing an instantaneous, optimistic client-side shopping experience with state consistency during rapid cart modifications.'
    ],
    solutions: [
      'Engineered authentication and authorization using Supabase Auth with Role-Based Access Control (RBAC) and Two-Factor Authentication (2FA).',
      'Leveraged PostgreSQL Row-Level Security (RLS) policies to safeguard customer orders, payment details, and private profile information directly at the database tier.',
      'Implemented global state with Zustand and cached data synchronization using TanStack Query for blazing-fast page loads and zero layout shifts.'
    ],
    links: {
      github: 'https://github.com/hewageumesha',
      demo: 'https://github.com/hewageumesha/beastfuel-supplements'
    }
  },
  'aiesec': {
    title: 'AIESEC Member Management Web Platform',
    subtitle: 'Enterprise Membership Administration & Role-Based Access Control System',
    category: 'Full-Stack Web Application',
    organization: 'Group Project / Project Management Lead',
    period: '2024',
    badges: ['React.js', 'Spring Boot', 'MySQL', 'Tailwind CSS', 'REST APIs', 'Bcrypt Security'],
    overview: 'A comprehensive membership portal built for AIESEC to streamline volunteer onboarding, email verification, hierarchy management, and performance tracking across committees.',
    challenges: [
      'Managing hierarchical organizational structures (LCP, LCVP, Team Leaders, General Members) with distinct access privileges and confidential comment logs.',
      'Leading a multi-developer team adhering strictly to Software Requirements Specifications (SRS) within scheduled sprint deadlines.'
    ],
    solutions: [
      'Served as Project Management Lead, authoring the SRS, architecting MVP delivery milestones, and managing sprint backlogs.',
      'Built a secure Spring Boot REST backend with Bcrypt credential hashing, token-based session verification, and granular method-level RBAC.',
      'Created an intuitive responsive React interface with interactive profile dashboards and hierarchical team communication channels.'
    ],
    links: {
      github: 'https://github.com/hewageumesha',
      demo: null
    }
  },
  'educipher': {
    title: 'EDUCIPHER – Educational Encryption & Cryptography System',
    subtitle: 'Interactive Symmetric Encryption Suite with S-Box, P-Box & XOR Key Mixing',
    category: 'Security & Systems',
    organization: 'Academic Project / University of Ruhuna',
    period: '2023',
    badges: ['Java', 'Cryptography', 'S-Box Substitution', 'P-Box Permutation', 'Hex Key Exchange', 'Information Security'],
    overview: 'An educational cryptographic tool developed to visually and mathematically demonstrate the core inner workings of modern block ciphers and reversible symmetric encryption.',
    challenges: [
      'Designing a completely reversible non-linear substitution and bit permutation pipeline using a 32-bit hexadecimal key.',
      'Providing educational step-by-step transparency into binary manipulation and bitwise operations.'
    ],
    solutions: [
      'Built custom mathematical transformation matrices including non-linear S-box lookup tables and P-box permutation algorithms in pure Java.',
      'Implemented bitwise XOR key scheduling and round diffusion mechanics.',
      'Demonstrated bi-directional encryption and lossless decryption with interactive binary, ASCII, and hexadecimal conversion displays.'
    ],
    links: {
      github: 'https://github.com/hewageumesha',
      demo: null
    }
  },
  'cinema-scope': {
    title: 'CINEMA SCOPE – Movie Management RESTful API',
    subtitle: 'High-Performance RESTful Microservice with Go & Gorilla Mux',
    category: 'Backend & Systems (Golang)',
    organization: 'Personal Project',
    period: '2024',
    badges: ['Go (Golang)', 'Gorilla Mux', 'REST API', 'JSON Handling', 'Postman'],
    overview: 'A clean, lightweight Golang microservice providing full CRUD operations for managing movie registries, directors, genre classifications, and ratings with lightning-fast response times.',
    challenges: [
      'Structuring idiomatic Go code adhering to standard package layouts and efficient JSON streaming.',
      'Handling concurrent HTTP request routing and robust error handling.'
    ],
    solutions: [
      'Built RESTful endpoints using the Gorilla Mux router with regex parameter parsing and custom middleware.',
      'Structured request and response payloads with strict JSON struct tagging and validation.',
      'Constructed a comprehensive Postman test suite verifying all HTTP verbs (GET, POST, PUT, DELETE) and status code integrity.'
    ],
    links: {
      github: 'https://github.com/hewageumesha',
      demo: null
    }
  },
  'book-management': {
    title: 'Book Management RESTful System',
    subtitle: 'Clean Architecture RESTful Web Service in Go with MySQL Integration',
    category: 'Backend & Systems (Golang)',
    organization: 'Personal Project',
    period: '2024',
    badges: ['Go (Golang)', 'MySQL', 'REST API', 'GORM / Database Driver', 'Clean Architecture'],
    overview: 'A production-structured REST service engineered in Go utilizing MySQL for persistent inventory and catalog management.',
    challenges: [
      'Implementing a decoupled layered architecture separating HTTP controllers, business services, and database repositories.',
      'Managing database connection pooling and relational integrity in Go.'
    ],
    solutions: [
      'Designed modular Go packages with clear separation of concerns.',
      'Implemented CRUD operations with parameterized queries protecting against SQL injection vulnerabilities.',
      'Configured automated schema migrations and documented endpoints for API consumer integration.'
    ],
    links: {
      github: 'https://github.com/hewageumesha',
      demo: null
    }
  }
};

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalCategory = document.getElementById('modal-category');
  const modalOrg = document.getElementById('modal-org');
  const modalBadges = document.getElementById('modal-badges');
  const modalOverview = document.getElementById('modal-overview');
  const modalChallenges = document.getElementById('modal-challenges');
  const modalSolutions = document.getElementById('modal-solutions');
  const modalGithubLink = document.getElementById('modal-github');

  const detailButtons = document.querySelectorAll('.open-case-study');

  function openModal(projectId) {
    const data = projectDetailsData[projectId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalCategory.textContent = data.category;
    modalOrg.textContent = `${data.organization} • ${data.period}`;

    // Badges
    modalBadges.innerHTML = '';
    data.badges.forEach(badge => {
      const span = document.createElement('span');
      span.className = 'tech-badge text-xs';
      span.textContent = badge;
      modalBadges.appendChild(span);
    });

    modalOverview.textContent = data.overview;

    // Challenges list
    modalChallenges.innerHTML = '';
    data.challenges.forEach(item => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300';
      li.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-amber-500 mt-1 flex-shrink-0"></i><span>${item}</span>`;
      modalChallenges.appendChild(li);
    });

    // Solutions list
    modalSolutions.innerHTML = '';
    data.solutions.forEach(item => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300';
      li.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-500 mt-1 flex-shrink-0"></i><span>${item}</span>`;
      modalSolutions.appendChild(li);
    });

    // Github Link
    if (data.links && data.links.github) {
      modalGithubLink.href = data.links.github;
      modalGithubLink.classList.remove('hidden');
    } else {
      modalGithubLink.classList.add('hidden');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      openModal(projectId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   8. Contact Form Handling
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('⚠️ Please fill in all required fields.', 'warning');
      return;
    }

    // Attempt POST to backend API (Python or PHP backend)
    const payload = { name, email, subject, message };
    const apiEndpoint = window.location.pathname.endsWith('.php') ? 'api/contact.php' : '/api/contact';

    fetch(apiEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(res => {
      if (res.ok) return res.json();
      throw new Error('API unavailable, falling back to mail client');
    })
    .then(data => {
      showToast(`✅ ${data.message || 'Message sent successfully!'}`);
      form.reset();
    })
    .catch(() => {
      // Fallback: Launch native email client
      const mailtoUrl = `mailto:n.u.m.hewage@gmail.com?subject=${encodeURIComponent(
        subject || `Portfolio Inquiry from ${name}`
      )}&body=${encodeURIComponent(`Hi Nethmi,\n\n${message}\n\nFrom: ${name} (${email})`)}`;
      window.location.href = mailtoUrl;
      showToast('✉️ Opening email client to send message to Nethmi!');
      form.reset();
    });
  });
}

/* ==========================================================================
   9. Clipboard Helpers & Toast System
   ========================================================================== */
function initClipboardActions() {
  const copyEmailButtons = document.querySelectorAll('.copy-email-btn');
  const copyPhoneButtons = document.querySelectorAll('.copy-phone-btn');

  copyEmailButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const email = 'n.u.m.hewage@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('📋 Copied email address to clipboard!');
      }).catch(() => {
        showToast('📧 Email: n.u.m.hewage@gmail.com');
      });
    });
  });

  copyPhoneButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const phone = '+94740278183';
      navigator.clipboard.writeText(phone).then(() => {
        showToast('📋 Copied phone number to clipboard!');
      }).catch(() => {
        showToast('📞 Phone: 074 027 8183');
      });
    });
  });
}

function showToast(message, type = 'info') {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast glass px-5 py-3 rounded-xl border border-indigo-500/30 text-sm font-medium text-slate-800 dark:text-slate-100 shadow-2xl flex items-center gap-3';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span class="text-indigo-500"><i class="fa-solid fa-circle-info"></i></span><span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

/* ==========================================================================
   10. Scroll Reveal Animations
   ========================================================================== */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  function checkReveal() {
    const triggerBottom = window.innerHeight * 0.9;
    reveals.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < triggerBottom) {
        element.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  checkReveal(); // Initial trigger
}
