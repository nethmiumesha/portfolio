/**
 * Nethmi Umesha - Professional Portfolio
 * Main Interactive Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  const initSteps = [
    ['Theme', initTheme],
    ['TypingEffect', initTypingEffect],
    ['MobileNav', initMobileNav],
    ['ScrollSpy', initScrollSpy],
    ['Counters', initCounters],
    ['ProjectFiltering', initProjectFiltering],
    ['ProjectModals', initProjectModals],
    ['ContactForm', initContactForm],
    ['ClipboardActions', initClipboardActions],
    ['ScrollAnimations', initScrollAnimations],
    ['OwnerPrivateMode', initOwnerPrivateMode]
  ];

  initSteps.forEach(([name, fn]) => {
    try {
      if (typeof fn === 'function') fn();
    } catch (err) {
      console.error(`[Error in ${name}]:`, err);
    }
  });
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

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const projectCards = document.querySelectorAll('.project-card');

      projectCards.forEach(card => {
        const categoryAttr = card.getAttribute('data-category') || '';
        const categories = categoryAttr.split(' ');
        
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

  // Support both pre-rendered and dynamically injected case study buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-case-study');
    if (btn) {
      const projectId = btn.getAttribute('data-project');
      if (projectId) {
        openModal(projectId);
      }
    }
  });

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
   10. Scroll Reveal Animations (Ensure all sections are 100% visible)
   ========================================================================== */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => el.classList.add('active'));
}

/* ==========================================================================
   11. Discreet Portfolio Owner / Private Mode System
   - Completely invisible to public visitors (no lock icons or admin banners)
   - Unlocked via URL: ?secret=umesha2026 (or ?key=umesha2026)
   - Or by triple-clicking "Nethmi Umesha" in the footer (or Ctrl+Shift+U)
   - Saves authentication securely in localStorage
   - Renders private projects & experiences from data/private_data.json
   ========================================================================== */
function initOwnerPrivateMode() {
  const modal = document.getElementById('owner-auth-modal');
  const authForm = document.getElementById('owner-auth-form');
  const passcodeInput = document.getElementById('owner-passcode-input');
  const authError = document.getElementById('owner-auth-error');
  const closeBtn = document.getElementById('owner-auth-close');
  const cancelBtn = document.getElementById('owner-auth-cancel');
  const secretTrigger = document.getElementById('owner-secret-trigger');
  const statusBadge = document.getElementById('owner-status-badge');

  function openAuthModal() {
    if (!modal) return;
    if (authError) authError.classList.add('hidden');
    if (passcodeInput) passcodeInput.value = '';
    modal.classList.remove('hidden');
    setTimeout(() => {
      if (passcodeInput) passcodeInput.focus();
    }, 100);
  }

  function closeAuthModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    if (authError) authError.classList.add('hidden');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeAuthModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAuthModal();
    });
  }

  // Secret Trigger 1: Triple-click footer copyright name
  if (secretTrigger) {
    let clickCount = 0;
    let clickTimer = null;
    secretTrigger.addEventListener('click', () => {
      clickCount++;
      clearTimeout(clickTimer);
      clickTimer = setTimeout(() => {
        clickCount = 0;
      }, 700);

      if (clickCount >= 3) {
        clickCount = 0;
        openAuthModal();
      }
    });
  }

  // Secret Trigger 2: Keyboard shortcut Ctrl + Shift + U
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'U' || e.key === 'u')) {
      e.preventDefault();
      openAuthModal();
    }
  });

  // Check URL parameters for initial unlock (?secret=... or ?key=...)
  const urlParams = new URLSearchParams(window.location.search);
  const urlKey = urlParams.get('secret') || urlParams.get('key') || urlParams.get('admin');
  if (urlKey) {
    localStorage.setItem('portfolio_owner_key', urlKey.trim());
    // Discreetly scrub the secret key from the address bar so screen visitors don't see it
    const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.hash;
    window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
  }

  // Verify and fetch private data
  async function fetchPrivateData(passcode) {
    if (!passcode) return null;

    let baseData = null;

    try {
      // 1. Try secure Python backend API endpoint
      const apiRes = await fetch(`/api/private-data?key=${encodeURIComponent(passcode)}`);
      if (apiRes.ok) {
        baseData = await apiRes.json();
      }
    } catch (_) {
      // Fallback for direct static hosting
    }

    if (!baseData) {
      try {
        // 2. Direct static JSON fetch fallback
        const staticRes = await fetch('data/private_data.json');
        if (staticRes.ok) {
          const json = await staticRes.json();
          if (json.secretKey && json.secretKey.trim() === passcode.trim()) {
            baseData = json;
          }
        }
      } catch (_) {}
    }

    if (!baseData) {
      // 3. Embedded Script Fallback (for file:/// opening without any server)
      if (window.__EMBEDDED_PRIVATE_DATA__) {
        const emb = window.__EMBEDDED_PRIVATE_DATA__;
        if (emb.secretKey && emb.secretKey.trim() === passcode.trim()) {
          baseData = JSON.parse(JSON.stringify(emb));
        }
      }
    }

    if (!baseData) return null;

    // Merge with any custom entries saved by the on-screen editor
    try {
      const customSaved = localStorage.getItem('portfolio_custom_private_entries');
      if (customSaved) {
        const parsed = JSON.parse(customSaved);
        if (Array.isArray(parsed.privateProjects)) {
          parsed.privateProjects.forEach(p => {
            if (!baseData.privateProjects.some(existing => existing.id === p.id)) {
              baseData.privateProjects.push(p);
            }
          });
        }
        if (Array.isArray(parsed.privateExperiences)) {
          parsed.privateExperiences.forEach(e => {
            if (!baseData.privateExperiences.some(existing => existing.systemName === e.systemName)) {
              baseData.privateExperiences.push(e);
            }
          });
        }
      }
    } catch (e) {
      console.warn('Custom storage merge error:', e);
    }

    return baseData;
  }

  // Render private projects & experiences
  function renderPrivateEntries(data) {
    if (!data || window.__privateEntriesInjected) return;
    window.__privateEntriesInjected = true;

    // 1. Inject Private Projects into Grid
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid && Array.isArray(data.privateProjects)) {
      // Add Editor Action Banner at the top of Projects section
      const actionBanner = document.createElement('div');
      actionBanner.className = 'col-span-full mb-2 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between flex-wrap gap-3';
      actionBanner.innerHTML = `
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <i class="fa-solid fa-lock-open text-xs"></i>
          </div>
          <div>
            <div class="text-xs font-bold text-amber-300 font-mono">Owner Mode Active</div>
            <div class="text-[11px] text-slate-300">Confidential projects & details are now visible to you.</div>
          </div>
        </div>
        <button id="open-editor-banner-btn" type="button" class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20 cursor-pointer">
          <i class="fa-solid fa-plus"></i>
          <span>Add Project / Details (Editor)</span>
        </button>
      `;
      projectsGrid.prepend(actionBanner);

      const openEditorBtn = document.getElementById('open-editor-banner-btn');
      if (openEditorBtn) {
        openEditorBtn.addEventListener('click', openEditorModal);
        openEditorBtn.addEventListener('click', () => openEditorForAdd('project'));
      }

      data.privateProjects.forEach(proj => {
        // Register into modal dataset
        projectDetailsData[proj.id] = proj;

        const card = document.createElement('div');
        card.id = `card-${proj.id}`;
        card.className = 'project-card glass rounded-2xl p-6 glow-card flex flex-col justify-between border-2 border-amber-500/30 bg-amber-500/[0.03] transition-all duration-300';
        card.setAttribute('data-category', proj.category || 'fintech');

        const badgesHtml = (proj.technologies || [])
          .map(t => `<span class="tech-badge text-xs">${t}</span>`)
          .join('');

        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-mono font-semibold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20 flex items-center gap-1.5">
                <i class="fa-solid fa-lock text-[10px]"></i> ${proj.categoryLabel || 'Confidential Project'}
              </span>
              <span class="text-xs text-slate-500 font-medium">${proj.company || 'Enterprise'}</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">
              ${proj.title}
            </h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
              ${proj.description}
            </p>
            <div class="flex flex-wrap gap-1.5 mb-6">
              ${badgesHtml}
            </div>
          </div>
          <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
            <button type="button" class="open-case-study text-xs font-semibold text-amber-500 hover:text-amber-400 flex items-center gap-1.5 transition-colors" data-project="${proj.id}">
              <span>View Case Study</span>
              <i class="fa-solid fa-arrow-right"></i>
            </button>
            <span class="text-[11px] font-mono text-amber-500/80 flex items-center gap-1">
              <i class="fa-solid fa-user-shield text-[10px]"></i> Owner View
            </span>
            <div class="flex items-center gap-2">
              <button type="button" class="edit-private-project-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${proj.id}" title="Edit this project">
                <i class="fa-solid fa-pen text-[10px]"></i>
                <span class="hidden sm:inline">Edit</span>
              </button>
              <button type="button" class="delete-private-project-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${proj.id}" title="Delete this project">
                <i class="fa-solid fa-trash text-[10px]"></i>
                <span class="hidden sm:inline">Delete</span>
              </button>
              <span class="text-[11px] font-mono text-amber-500/80 flex items-center gap-1 ml-0.5">
                <i class="fa-solid fa-user-shield text-[10px]"></i>
              </span>
            </div>
          </div>
        `;

        // Prepend after the action banner
        actionBanner.after(card);
      });
    }

    // 2. Inject Private Experience Systems into Timeline
    const experienceContainer = document.getElementById('enterprise-systems-container');
    if (experienceContainer && Array.isArray(data.privateExperiences)) {
      const expBanner = document.createElement('div');
      expBanner.className = 'mb-4 flex items-center justify-between p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex-wrap gap-2';
      expBanner.innerHTML = `
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-lock text-xs text-amber-400"></i>
          <span class="text-xs font-bold font-mono">Confidential Enterprise Systems</span>
        </div>
        <button id="open-exp-editor-btn" type="button" class="px-3 py-1 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20 cursor-pointer">
          <i class="fa-solid fa-plus text-[10px]"></i>
          <span>Add System (Editor)</span>
        </button>
      `;
      experienceContainer.prepend(expBanner);

      const openExpBtn = document.getElementById('open-exp-editor-btn');
      if (openExpBtn) {
        openExpBtn.addEventListener('click', () => openEditorForAdd('experience'));
      }

      data.privateExperiences.forEach(exp => {
        const expId = exp.id || exp.systemName;
        const card = document.createElement('div');
        card.className = 'bg-amber-500/[0.03] dark:bg-amber-500/[0.04] p-6 rounded-xl border border-amber-500/30 transition-all';
        card.id = `exp-${expId.replace(/\s+/g, '-').toLowerCase()}`;
        card.className = 'private-exp-card bg-amber-500/[0.03] dark:bg-amber-500/[0.04] p-6 rounded-xl border border-amber-500/30 transition-all';

        const techBadgesHtml = (exp.technologies || [])
          .map(t => `<span class="tech-badge">${t}</span>`)
          .join('');

        const bulletsHtml = (exp.contributions || [])
          .map(b => `
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-shield-halved text-amber-500 mt-1 flex-shrink-0 text-xs"></i>
              <span>${b}</span>
            </li>
          `)
          .join('');

        card.innerHTML = `
          <div class="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <span class="text-xs font-mono font-semibold text-amber-500 uppercase flex items-center gap-1.5">
                <i class="fa-solid fa-lock text-[10px]"></i> ${exp.categoryTag || 'Confidential Enterprise Project'}
              </span>
              <h5 class="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                ${exp.systemName}
              </h5>
            </div>
            <span class="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-500 font-mono border border-amber-500/20">
              ${exp.period || ''}
            </span>
            <div class="flex items-center gap-2">
              <span class="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-500 font-mono border border-amber-500/20">
                ${exp.period || ''}
              </span>
              <button type="button" class="edit-private-exp-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${expId}" title="Edit this experience">
                <i class="fa-solid fa-pen text-[10px]"></i>
                <span class="hidden sm:inline">Edit</span>
              </button>
              <button type="button" class="delete-private-exp-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${expId}" title="Delete this experience">
                <i class="fa-solid fa-trash text-[10px]"></i>
                <span class="hidden sm:inline">Delete</span>
              </button>
            </div>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            ${techBadgesHtml}
          </div>
          <ul class="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            ${bulletsHtml}
          </ul>
        `;

        experienceContainer.appendChild(card);
      });
    }

    // 3. Render discrete owner status toggle in the footer
    if (statusBadge) {
      statusBadge.innerHTML = `
        <button id="lock-owner-mode-btn" type="button" class="ml-2 inline-flex items-center gap-1.5 text-xs font-mono text-amber-500/90 hover:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/20 transition-all cursor-pointer" title="Owner Mode Active. Click to lock and view public profile.">
          <i class="fa-solid fa-lock text-[10px]"></i>
          <span>Owner Mode Active (Click to Lock)</span>
        </button>
      `;

      const lockBtn = document.getElementById('lock-owner-mode-btn');
      if (lockBtn) {
        lockBtn.addEventListener('click', () => {
          localStorage.removeItem('portfolio_owner_key');
          window.location.reload();
        });
      }
    }
  }

  // Visual Content Editor Handling
  // Visual Content Editor Handling (Full Add / Edit / Delete CRUD)
  const editorModal = document.getElementById('owner-editor-modal');
  const editorCloseBtn = document.getElementById('editor-modal-close');
  const editorCancelBtn = document.getElementById('editor-modal-cancel');
  const editorForm = document.getElementById('owner-editor-form');
  const typeRadios = document.querySelectorAll('input[name="entryType"]');
  const projectFields = document.getElementById('project-fields');
  const experienceFields = document.getElementById('experience-fields');

  let currentEditingId = null;
  let currentEditingType = 'project';

  function openEditorModal() {
    if (!editorModal) return;
    editorModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeEditorModal() {
    if (!editorModal) return;
    editorModal.classList.add('hidden');
    document.body.style.overflow = '';
    currentEditingId = null;
  }

  function openEditorForAdd(type = 'project') {
    currentEditingId = null;
    currentEditingType = type;
    if (editorForm) editorForm.reset();

    const titleEl = document.getElementById('editor-modal-title');
    const submitBtnText = document.getElementById('editor-submit-btn-text');
    if (titleEl) titleEl.textContent = type === 'project' ? 'Add New Project' : 'Add Experience System';
    if (submitBtnText) submitBtnText.textContent = 'Add to Portfolio';

    const radio = document.querySelector(`input[name="entryType"][value="${type}"]`);
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change'));
    }

    openEditorModal();
  }

  if (editorCloseBtn) editorCloseBtn.addEventListener('click', closeEditorModal);
  if (editorCancelBtn) editorCancelBtn.addEventListener('click', closeEditorModal);
  if (editorModal) {
    editorModal.addEventListener('click', (e) => {
      if (e.target === editorModal) closeEditorModal();
    });
  }

  typeRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      if (radio.value === 'project') {
        if (projectFields) projectFields.classList.remove('hidden');
        if (experienceFields) experienceFields.classList.add('hidden');
      } else {
        if (projectFields) projectFields.classList.add('hidden');
        if (experienceFields) experienceFields.classList.remove('hidden');
      }
    });
  });

  // Delegated event listener for Edit & Delete buttons on cards
  document.addEventListener('click', async (e) => {
    // 1. Edit Private Project
    const editProjBtn = e.target.closest('.edit-private-project-btn');
    if (editProjBtn) {
      const projId = editProjBtn.getAttribute('data-id');
      const proj = projectDetailsData[projId];
      if (!proj) return;

      currentEditingId = projId;
      currentEditingType = 'project';

      const titleEl = document.getElementById('editor-modal-title');
      const submitBtnText = document.getElementById('editor-submit-btn-text');
      if (titleEl) titleEl.textContent = 'Edit Project';
      if (submitBtnText) submitBtnText.textContent = 'Save Changes';

      const radio = document.querySelector('input[name="entryType"][value="project"]');
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change'));
      }

      document.getElementById('editor-proj-title').value = proj.title || '';
      document.getElementById('editor-proj-category').value = proj.category || 'fintech';
      document.getElementById('editor-proj-company').value = proj.company || '';
      document.getElementById('editor-proj-tech').value = (proj.technologies || []).join(', ');
      document.getElementById('editor-proj-desc').value = proj.description || '';
      document.getElementById('editor-proj-overview').value = proj.overview || '';
      document.getElementById('editor-proj-challenges').value = (proj.challenges || []).join('\n');
      document.getElementById('editor-proj-solutions').value = (proj.solutions || []).join('\n');

      openEditorModal();
      return;
    }

    // 2. Delete Private Project
    const deleteProjBtn = e.target.closest('.delete-private-project-btn');
    if (deleteProjBtn) {
      const projId = deleteProjBtn.getAttribute('data-id');
      if (!confirm('Are you sure you want to delete this project?')) return;
      await deletePrivateEntry('project', projId);
      return;
    }

    // 3. Edit Private Experience
    const editExpBtn = e.target.closest('.edit-private-exp-btn');
    if (editExpBtn) {
      const expId = editExpBtn.getAttribute('data-id');
      const expCard = editExpBtn.closest('.private-exp-card');
      const expName = expCard ? expCard.querySelector('h5')?.textContent?.trim() : expId;

      currentEditingId = expId;
      currentEditingType = 'experience';

      const titleEl = document.getElementById('editor-modal-title');
      const submitBtnText = document.getElementById('editor-submit-btn-text');
      if (titleEl) titleEl.textContent = 'Edit Experience System';
      if (submitBtnText) submitBtnText.textContent = 'Save Changes';

      const radio = document.querySelector('input[name="entryType"][value="experience"]');
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change'));
      }

      document.getElementById('editor-exp-name').value = expName || '';
      const periodEl = expCard ? expCard.querySelector('.font-mono') : null;
      document.getElementById('editor-exp-period').value = periodEl ? periodEl.textContent.trim() : '';
      const techBadges = expCard ? Array.from(expCard.querySelectorAll('.tech-badge')).map(s => s.textContent.trim()) : [];
      document.getElementById('editor-exp-tech').value = techBadges.join(', ');
      const bullets = expCard ? Array.from(expCard.querySelectorAll('li span')).map(s => s.textContent.trim()) : [];
      document.getElementById('editor-exp-bullets').value = bullets.join('\n');

      openEditorModal();
      return;
    }

    // 4. Delete Private Experience
    const deleteExpBtn = e.target.closest('.delete-private-exp-btn');
    if (deleteExpBtn) {
      const expId = deleteExpBtn.getAttribute('data-id');
      if (!confirm('Are you sure you want to delete this experience entry?')) return;
      await deletePrivateEntry('experience', expId);
      return;
    }
  });

  // Delete helper function
  async function deletePrivateEntry(type, id) {
    const key = localStorage.getItem('portfolio_owner_key') || 'umesha2026';
    let currentData = await fetchPrivateData(key);
    if (!currentData) return;

    if (type === 'project') {
      currentData.privateProjects = (currentData.privateProjects || []).filter(p => p.id !== id);
      delete projectDetailsData[id];
      const card = document.getElementById(`card-${id}`);
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => card.remove(), 250);
      }
    } else {
      currentData.privateExperiences = (currentData.privateExperiences || []).filter(e => (e.id !== id && e.systemName !== id));
      const card = document.getElementById(`exp-${id.replace(/\s+/g, '-').toLowerCase()}`) || document.querySelector(`[data-id="${id}"]`)?.closest('.private-exp-card');
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => card.remove(), 250);
      }
    }

    // Update localStorage
    localStorage.setItem('portfolio_custom_private_entries', JSON.stringify(currentData));

    // Update backend API
    try {
      await fetch('/api/save-private', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, action: 'delete', id })
      });
    } catch (_) {}

    showToast(`🗑️ ${type === 'project' ? 'Project' : 'Experience'} deleted successfully.`);
  }

  // Handle Form Submission (Add OR Edit)
  if (editorForm) {
    editorForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const type = document.querySelector('input[name="entryType"]:checked')?.value || 'project';
      const key = localStorage.getItem('portfolio_owner_key') || 'umesha2026';

      let currentData = await fetchPrivateData(key) || {
        secretKey: key,
        privateProjects: [],
        privateExperiences: []
      };

      const isEditing = Boolean(currentEditingId);

      if (type === 'project') {
        const title = document.getElementById('editor-proj-title').value.trim();
        const category = document.getElementById('editor-proj-category').value;
        const company = document.getElementById('editor-proj-company').value.trim() || 'Enterprise';
        const techStr = document.getElementById('editor-proj-tech').value.trim();
        const desc = document.getElementById('editor-proj-desc').value.trim();
        const overview = document.getElementById('editor-proj-overview').value.trim() || desc;
        const challengesStr = document.getElementById('editor-proj-challenges').value.trim();
        const solutionsStr = document.getElementById('editor-proj-solutions').value.trim();

        const projId = 'proj-' + Date.now();
        const projId = isEditing ? currentEditingId : ('proj-' + Date.now());
        const technologies = techStr ? techStr.split(',').map(t => t.trim()).filter(Boolean) : ['Java'];
        const challenges = challengesStr ? challengesStr.split('\n').map(s => s.replace(/^[-*•]\s*/, '').trim()).filter(Boolean) : [];
        const solutions = solutionsStr ? solutionsStr.split('\n').map(s => s.replace(/^[-*•]\s*/, '').trim()).filter(Boolean) : [];

        const categoryLabels = {
          fintech: 'FinTech / SmartPOS',
          fullstack: 'Full-Stack Web',
          backend: 'Backend & Systems',
          security: 'Security & Systems'
        };

        const newProject = {
        const projectPayload = {
          id: projId,
          title,
          subtitle: company,
          category,
          categoryLabel: categoryLabels[category] || 'Specialized Project',
          company,
          technologies,
          description: desc,
          overview,
          challenges,
          solutions,
          badges: technologies,
          links: { github: null, demo: null }
        };

        currentData.privateProjects.unshift(newProject);
        projectDetailsData[projId] = newProject;
        if (isEditing) {
          const idx = currentData.privateProjects.findIndex(p => p.id === projId);
          if (idx >= 0) currentData.privateProjects[idx] = projectPayload;
          else currentData.privateProjects.unshift(projectPayload);
        } else {
          currentData.privateProjects.unshift(projectPayload);
        }

        // Save locally
        projectDetailsData[projId] = projectPayload;
        localStorage.setItem('portfolio_custom_private_entries', JSON.stringify(currentData));

        // Attempt server-side persistence
        try {
          await fetch('/api/save-private', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key, project: newProject })
            body: JSON.stringify({ key, project: projectPayload })
          });
        } catch (_) {}

        // Prepend card to grid
        const projectsGrid = document.getElementById('projects-grid');
        const actionBanner = document.getElementById('open-editor-banner-btn')?.closest('div');
        if (projectsGrid) {
          const card = document.createElement('div');
          card.id = `card-${projId}`;
          card.className = 'project-card glass rounded-2xl p-6 glow-card flex flex-col justify-between border-2 border-amber-500/30 bg-amber-500/[0.03] transition-all duration-300 animate-pulse-once';
          card.setAttribute('data-category', category);
        // Update or inject card in DOM
        const badgesHtml = technologies.map(t => `<span class="tech-badge text-xs">${t}</span>`).join('');
        let existingCard = document.getElementById(`card-${projId}`);

          const badgesHtml = technologies.map(t => `<span class="tech-badge text-xs">${t}</span>`).join('');
          card.innerHTML = `
        if (existingCard) {
          existingCard.setAttribute('data-category', category);
          existingCard.innerHTML = `
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono font-semibold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20 flex items-center gap-1.5">
                  <i class="fa-solid fa-lock text-[10px]"></i> ${newProject.categoryLabel}
                  <i class="fa-solid fa-lock text-[10px]"></i> ${projectPayload.categoryLabel}
                </span>
                <span class="text-xs text-slate-500 font-medium">${company}</span>
              </div>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">
                ${title}
              </h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                ${desc}
              </p>
              <div class="flex flex-wrap gap-1.5 mb-6">
                ${badgesHtml}
              </div>
            </div>
            <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
              <button type="button" class="open-case-study text-xs font-semibold text-amber-500 hover:text-amber-400 flex items-center gap-1.5 transition-colors" data-project="${projId}">
                <span>View Case Study</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
              <span class="text-[11px] font-mono text-amber-500/80 flex items-center gap-1">
                <i class="fa-solid fa-user-shield text-[10px]"></i> Owner View
              </span>
              <div class="flex items-center gap-2">
                <button type="button" class="edit-private-project-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${projId}" title="Edit this project">
                  <i class="fa-solid fa-pen text-[10px]"></i>
                  <span class="hidden sm:inline">Edit</span>
                </button>
                <button type="button" class="delete-private-project-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${projId}" title="Delete this project">
                  <i class="fa-solid fa-trash text-[10px]"></i>
                  <span class="hidden sm:inline">Delete</span>
                </button>
                <span class="text-[11px] font-mono text-amber-500/80 flex items-center gap-1 ml-0.5">
                  <i class="fa-solid fa-user-shield text-[10px]"></i>
                </span>
              </div>
            </div>
          `;

          if (actionBanner) {
            actionBanner.after(card);
          } else {
            projectsGrid.prepend(card);
        } else {
          const projectsGrid = document.getElementById('projects-grid');
          const actionBanner = document.getElementById('open-editor-banner-btn')?.closest('div');
          if (projectsGrid) {
            const card = document.createElement('div');
            card.id = `card-${projId}`;
            card.className = 'project-card glass rounded-2xl p-6 glow-card flex flex-col justify-between border-2 border-amber-500/30 bg-amber-500/[0.03] transition-all duration-300';
            card.setAttribute('data-category', category);
            card.innerHTML = `
              <div>
                <div class="flex items-center justify-between mb-3">
                  <span class="text-xs font-mono font-semibold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20 flex items-center gap-1.5">
                    <i class="fa-solid fa-lock text-[10px]"></i> ${projectPayload.categoryLabel}
                  </span>
                  <span class="text-xs text-slate-500 font-medium">${company}</span>
                </div>
                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  ${title}
                </h3>
                <p class="text-sm text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                  ${desc}
                </p>
                <div class="flex flex-wrap gap-1.5 mb-6">
                  ${badgesHtml}
                </div>
              </div>
              <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
                <button type="button" class="open-case-study text-xs font-semibold text-amber-500 hover:text-amber-400 flex items-center gap-1.5 transition-colors" data-project="${projId}">
                  <span>View Case Study</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </button>
                <div class="flex items-center gap-2">
                  <button type="button" class="edit-private-project-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${projId}" title="Edit this project">
                    <i class="fa-solid fa-pen text-[10px]"></i>
                    <span class="hidden sm:inline">Edit</span>
                  </button>
                  <button type="button" class="delete-private-project-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${projId}" title="Delete this project">
                    <i class="fa-solid fa-trash text-[10px]"></i>
                    <span class="hidden sm:inline">Delete</span>
                  </button>
                  <span class="text-[11px] font-mono text-amber-500/80 flex items-center gap-1 ml-0.5">
                    <i class="fa-solid fa-user-shield text-[10px]"></i>
                  </span>
                </div>
              </div>
            `;
            if (actionBanner) actionBanner.after(card);
            else projectsGrid.prepend(card);
          }
        }

        showToast('🎉 Project successfully added to your portfolio!');
        showToast(isEditing ? '✏️ Project updated successfully!' : '🎉 Project added successfully!');
      } else {
        // Experience submission
        // Experience submission (Add or Edit)
        const name = document.getElementById('editor-exp-name').value.trim();
        const period = document.getElementById('editor-exp-period').value.trim() || 'Recent';
        const tag = document.getElementById('editor-exp-tag').value.trim() || 'Confidential Work';
        const techStr = document.getElementById('editor-exp-tech').value.trim();
        const bulletsStr = document.getElementById('editor-exp-bullets').value.trim();

        const expId = isEditing ? currentEditingId : name;
        const technologies = techStr ? techStr.split(',').map(t => t.trim()).filter(Boolean) : [];
        const contributions = bulletsStr ? bulletsStr.split('\n').map(s => s.replace(/^[-*•]\s*/, '').trim()).filter(Boolean) : [];

        const newExp = {
        const expPayload = {
          id: expId,
          company: 'EPIC Technology Group',
          systemName: name,
          categoryTag: tag,
          period,
          technologies,
          contributions
        };

        currentData.privateExperiences.unshift(newExp);
        if (isEditing) {
          const idx = currentData.privateExperiences.findIndex(e => (e.id === expId || e.systemName === expId));
          if (idx >= 0) currentData.privateExperiences[idx] = expPayload;
          else currentData.privateExperiences.unshift(expPayload);
        } else {
          currentData.privateExperiences.unshift(expPayload);
        }

        localStorage.setItem('portfolio_custom_private_entries', JSON.stringify(currentData));

        try {
          await fetch('/api/save-private', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key, experience: newExp })
            body: JSON.stringify({ key, experience: expPayload })
          });
        } catch (_) {}

        const expContainer = document.getElementById('enterprise-systems-container');
        if (expContainer) {
        const cardId = `exp-${expId.replace(/\s+/g, '-').toLowerCase()}`;
        const existingExpCard = document.getElementById(cardId);
        const techBadgesHtml = technologies.map(t => `<span class="tech-badge">${t}</span>`).join('');
        const bulletsHtml = contributions.map(b => `
          <li class="flex items-start gap-2.5">
            <i class="fa-solid fa-shield-halved text-amber-500 mt-1 flex-shrink-0 text-xs"></i>
            <span>${b}</span>
          </li>
        `).join('');

        if (existingExpCard) {
          existingExpCard.innerHTML = `
            <div class="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <span class="text-xs font-mono font-semibold text-amber-500 uppercase flex items-center gap-1.5">
                  <i class="fa-solid fa-lock text-[10px]"></i> ${tag}
                </span>
                <h5 class="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  ${name}
                </h5>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-500 font-mono border border-amber-500/20">
                  ${period}
                </span>
                <button type="button" class="edit-private-exp-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${expId}" title="Edit this experience">
                  <i class="fa-solid fa-pen text-[10px]"></i>
                  <span class="hidden sm:inline">Edit</span>
                </button>
                <button type="button" class="delete-private-exp-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${expId}" title="Delete this experience">
                  <i class="fa-solid fa-trash text-[10px]"></i>
                  <span class="hidden sm:inline">Delete</span>
                </button>
              </div>
            </div>
            <div class="mt-3 flex flex-wrap gap-2">
              ${techBadgesHtml}
            </div>
            <ul class="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              ${bulletsHtml}
            </ul>
          `;
        } else if (expContainer) {
          const card = document.createElement('div');
          card.className = 'bg-amber-500/[0.03] dark:bg-amber-500/[0.04] p-6 rounded-xl border border-amber-500/30 transition-all';
          const techBadgesHtml = technologies.map(t => `<span class="tech-badge">${t}</span>`).join('');
          const bulletsHtml = contributions.map(b => `
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-shield-halved text-amber-500 mt-1 flex-shrink-0 text-xs"></i>
              <span>${b}</span>
            </li>
          `).join('');

          card.id = cardId;
          card.className = 'private-exp-card bg-amber-500/[0.03] dark:bg-amber-500/[0.04] p-6 rounded-xl border border-amber-500/30 transition-all';
          card.innerHTML = `
            <div class="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <span class="text-xs font-mono font-semibold text-amber-500 uppercase flex items-center gap-1.5">
                  <i class="fa-solid fa-lock text-[10px]"></i> ${tag}
                </span>
                <h5 class="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  ${name}
                </h5>
              </div>
              <span class="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-500 font-mono border border-amber-500/20">
                ${period}
              </span>
              <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-500 font-mono border border-amber-500/20">
                  ${period}
                </span>
                <button type="button" class="edit-private-exp-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-500/20 text-slate-300 hover:text-amber-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${expId}" title="Edit this experience">
                  <i class="fa-solid fa-pen text-[10px]"></i>
                  <span class="hidden sm:inline">Edit</span>
                </button>
                <button type="button" class="delete-private-exp-btn text-xs px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700 transition-all flex items-center gap-1 cursor-pointer" data-id="${expId}" title="Delete this experience">
                  <i class="fa-solid fa-trash text-[10px]"></i>
                  <span class="hidden sm:inline">Delete</span>
                </button>
              </div>
            </div>
            <div class="mt-3 flex flex-wrap gap-2">
              ${techBadgesHtml}
            </div>
            <ul class="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              ${bulletsHtml}
            </ul>
          `;
          expContainer.prepend(card);
        }

        showToast('🎉 Experience entry successfully added!');
        showToast(isEditing ? '✏️ Experience updated successfully!' : '🎉 Experience entry added successfully!');
      }

      closeEditorModal();
      editorForm.reset();
    });
  }

  // Check saved key on page load
  const savedKey = localStorage.getItem('portfolio_owner_key');
  if (savedKey) {
    fetchPrivateData(savedKey).then(data => {
      if (data) {
        renderPrivateEntries(data);
      } else {
        localStorage.removeItem('portfolio_owner_key');
      }
    });
  }

  // Handle Form Submission
  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const enteredKey = (passcodeInput ? passcodeInput.value : '').trim();
      if (!enteredKey) return;

      const submitBtn = authForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      const data = await fetchPrivateData(enteredKey);
      if (submitBtn) submitBtn.disabled = false;

      if (data) {
        localStorage.setItem('portfolio_owner_key', enteredKey);
        closeAuthModal();
        renderPrivateEntries(data);
        showToast('🔓 Owner Mode unlocked: Private projects and details are now visible to you.');
      } else {
        if (authError) authError.classList.remove('hidden');
        if (passcodeInput) {
          passcodeInput.classList.add('border-rose-500');
          passcodeInput.focus();
          setTimeout(() => passcodeInput.classList.remove('border-rose-500'), 2500);
        }
      }
    });
  }
}
