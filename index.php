<?php
/**
 * Nethmi Umesha - Dynamic PHP Portfolio
 * Reads data dynamically from data/portfolio_data.json
 */
$dataFile = __DIR__ . '/data/portfolio_data.json';
$portfolioData = [];
if (file_exists($dataFile)) {
    $portfolioData = json_decode(file_get_contents($dataFile), true);
}
$profile = $portfolioData['profile'] ?? [];
$experience = $portfolioData['experience'] ?? [];
$projects = $portfolioData['projects'] ?? [];
$certifications = $portfolioData['certifications'] ?? [];
$referees = $portfolioData['referees'] ?? [];
$stats = $profile['stats'] ?? [];
?>
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?> | <?= htmlspecialchars($profile['role'] ?? 'Associate Software Engineer') ?></title>
  
  <meta name="description" content="Portfolio of <?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?> - <?= htmlspecialchars($profile['role'] ?? 'Associate Software Engineer') ?> experienced in Java, Go, React, Spring Boot, Android SmartPOS (ISO 8583).">
  <meta name="author" content="<?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?>">
  <meta property="og:title" content="<?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?> | Portfolio">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            brand: {
              50: '#eef2ff',
              100: '#e0e7ff',
              500: '#6366f1',
              600: '#4f46e5',
              700: '#4338ca',
            }
          },
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          }
        }
      }
    }
  </script>

  <!-- Google Fonts & Font Awesome Icons -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative selection:bg-indigo-500 selection:text-white">

  <!-- Ambient Orbs -->
  <div class="orb orb-primary -top-20 -left-20"></div>
  <div class="orb orb-cyan top-1/3 -right-24"></div>
  <div class="orb orb-purple top-2/3 -left-20"></div>

  <!-- Header -->
  <header id="main-nav" class="sticky top-0 z-50 transition-all duration-300 glass-nav">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <a href="#hero" class="flex items-center gap-3 group">
          <div class="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            NU
          </div>
          <div>
            <span class="text-lg font-bold tracking-tight text-slate-900 dark:text-white block group-hover:text-indigo-500 transition-colors">
              <?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?>
            </span>
            <span class="text-xs font-mono text-slate-500 dark:text-slate-400 block -mt-1">
              <?= htmlspecialchars($profile['role'] ?? 'Associate Software Engineer') ?>
            </span>
          </div>
        </a>

        <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#about" class="nav-link hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</a>
          <a href="#experience" class="nav-link hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Experience</a>
          <a href="#projects" class="nav-link hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Projects</a>
          <a href="#skills" class="nav-link hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Skills</a>
          <a href="#certifications" class="nav-link hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Certifications</a>
          <a href="#leadership" class="nav-link hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Leadership</a>
          <a href="#contact" class="nav-link hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a>
        </nav>

        <div class="hidden md:flex items-center gap-4">
          <button id="theme-toggle" type="button" aria-label="Toggle theme" class="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-indigo-600">
            <i id="theme-icon" class="fa-solid fa-moon text-lg"></i>
          </button>
          <a href="assets/Nethmi_Umesha_CV.pdf" download="Nethmi_Umesha_CV.pdf" class="btn-primary px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2">
            <i class="fa-solid fa-file-arrow-down"></i>
            <span>Resume</span>
          </a>
        </div>

        <div class="flex items-center gap-3 md:hidden">
          <button id="theme-toggle-mobile" type="button" aria-label="Toggle theme" class="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-300">
            <i id="theme-icon-mobile" class="fa-solid fa-moon"></i>
          </button>
          <button id="mobile-menu-btn" type="button" aria-label="Open mobile menu" class="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-700 dark:text-slate-200">
            <i class="fa-solid fa-bars-staggered text-lg"></i>
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- Mobile Drawer -->
  <div id="mobile-drawer" class="fixed inset-0 z-50 hidden">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" id="mobile-menu-close"></div>
    <div class="fixed right-0 top-0 bottom-0 w-72 glass bg-white dark:bg-[#111827] p-6 flex flex-col justify-between z-10 shadow-2xl">
      <div>
        <div class="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
          <span class="font-bold text-lg text-slate-900 dark:text-white">Navigation</span>
          <button class="mobile-nav-link text-slate-500 hover:text-slate-900 dark:hover:text-white p-2">
            <i class="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>
        <div class="flex flex-col gap-4 mt-6 text-base font-medium">
          <a href="#about" class="mobile-nav-link py-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600">About</a>
          <a href="#experience" class="mobile-nav-link py-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600">Experience</a>
          <a href="#projects" class="mobile-nav-link py-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600">Projects</a>
          <a href="#skills" class="mobile-nav-link py-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600">Skills</a>
          <a href="#certifications" class="mobile-nav-link py-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600">Certifications</a>
          <a href="#leadership" class="mobile-nav-link py-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600">Leadership</a>
          <a href="#contact" class="mobile-nav-link py-2 text-slate-700 dark:text-slate-200 hover:text-indigo-600">Contact</a>
        </div>
      </div>
      <div class="pt-6 border-t border-slate-200 dark:border-slate-800">
        <a href="assets/Nethmi_Umesha_CV.pdf" download="Nethmi_Umesha_CV.pdf" class="btn-primary w-full py-3 rounded-xl font-medium text-center flex items-center justify-center gap-2">
          <i class="fa-solid fa-file-arrow-down"></i>
          <span>Download Resume</span>
        </a>
      </div>
    </div>
  </div>

  <main>
    <!-- Hero Section -->
    <section id="hero" class="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div class="lg:col-span-7 flex flex-col items-start">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-6">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Available for Software Engineering Roles
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Hello, I'm <br>
              <span class="gradient-text"><?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?></span>
            </h1>

            <div class="h-10 mt-3 flex items-center text-xl sm:text-2xl font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
              <span id="typing-text"><?= htmlspecialchars($profile['role'] ?? 'Associate Software Engineer') ?></span>
              <span class="typing-cursor">&nbsp;</span>
            </div>

            <p class="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              <?= htmlspecialchars($profile['bio'] ?? '') ?>
            </p>

            <div class="flex flex-wrap items-center gap-3 mt-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                <i class="fa-solid fa-location-dot text-rose-500"></i> <?= htmlspecialchars($profile['location'] ?? 'Matara, Sri Lanka') ?>
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                <i class="fa-solid fa-graduation-cap text-indigo-500"></i> <?= htmlspecialchars($profile['education']['institution'] ?? 'University of Ruhuna') ?> (GPA <?= htmlspecialchars($profile['education']['gpa'] ?? '3.15') ?>)
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                <i class="fa-solid fa-building-shield text-cyan-500"></i> <?= htmlspecialchars($profile['currentCompany'] ?? 'Epic Technology Group') ?> Intern
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-4 mt-8">
              <a href="#projects" class="btn-primary px-7 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2">
                <span>Explore Projects</span>
                <i class="fa-solid fa-arrow-right text-xs"></i>
              </a>
              <a href="assets/Nethmi_Umesha_CV.pdf" download="Nethmi_Umesha_CV.pdf" class="btn-secondary px-6 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2">
                <i class="fa-solid fa-file-pdf text-red-500"></i>
                <span>Download CV</span>
              </a>
              <a href="#contact" class="px-5 py-3.5 rounded-xl font-medium text-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-2">
                <i class="fa-regular fa-paper-plane"></i>
                <span>Get in Touch</span>
              </a>
            </div>

            <div class="flex items-center gap-4 mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
              <span class="text-xs font-medium uppercase tracking-wider text-slate-400">Connect:</span>
              <a href="<?= htmlspecialchars($profile['github'] ?? '#') ?>" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-indigo-600 hover:scale-110 transition-all">
                <i class="fa-brands fa-github text-lg"></i>
              </a>
              <a href="<?= htmlspecialchars($profile['linkedin'] ?? '#') ?>" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-indigo-600 hover:scale-110 transition-all">
                <i class="fa-brands fa-linkedin-in text-lg"></i>
              </a>
              <button type="button" class="copy-email-btn w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-indigo-600 hover:scale-110 transition-all">
                <i class="fa-regular fa-envelope text-lg"></i>
              </button>
            </div>
          </div>

          <!-- Right Column: Terminal Window -->
          <div class="lg:col-span-5">
            <div class="relative">
              <div class="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl blur-lg opacity-30"></div>
              <div class="terminal-window relative font-mono text-xs sm:text-sm">
                <div class="terminal-header">
                  <div class="terminal-dot dot-red"></div>
                  <div class="terminal-dot dot-yellow"></div>
                  <div class="terminal-dot dot-green"></div>
                  <span class="ml-2 text-slate-400 text-xs font-mono">profile.php</span>
                </div>
                <div class="p-5 text-slate-300 leading-relaxed overflow-x-auto space-y-1">
                  <div><span class="text-indigo-400">&lt;?php</span></div>
                  <div><span class="text-cyan-300">$engineer</span> = [</div>
                  <div class="pl-4"><span class="text-cyan-300">'name'</span> =&gt; <span class="text-amber-300">'<?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?>'</span>,</div>
                  <div class="pl-4"><span class="text-cyan-300">'role'</span> =&gt; <span class="text-amber-300">'<?= htmlspecialchars($profile['role'] ?? 'Associate Software Engineer') ?>'</span>,</div>
                  <div class="pl-4"><span class="text-cyan-300">'gpa'</span> =&gt; <span class="text-emerald-400"><?= htmlspecialchars($profile['education']['gpa'] ?? '3.15') ?></span>,</div>
                  <div class="pl-4"><span class="text-cyan-300">'internship'</span> =&gt; <span class="text-amber-300">'Epic Technology Group'</span>,</div>
                  <div class="pl-4"><span class="text-cyan-300">'stack'</span> =&gt; [<span class="text-emerald-300">'Java'</span>, <span class="text-emerald-300">'Go'</span>, <span class="text-emerald-300">'React'</span>, <span class="text-emerald-300">'PHP'</span>, <span class="text-emerald-300">'Spring Boot'</span>]</div>
                  <div>];</div>
                  <div><span class="text-indigo-400">?&gt;</span></div>
                </div>
                <div class="bg-[#161b22] px-4 py-2 border-t border-[#30363d] flex items-center justify-between text-[11px] text-slate-400">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span>status: active</span>
                  </div>
                  <span>php: 8.5*</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section id="stats" class="py-10 border-y border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-[#111827]/40 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">
              <span class="counter-val" data-target="<?= (int)($stats['enterpriseExperienceMonths'] ?? 6) ?>">0</span>+
            </div>
            <div class="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider">Months POS/FinTech Exp.</div>
          </div>
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-extrabold text-cyan-600 dark:text-cyan-400 font-mono">
              <span class="counter-val" data-target="<?= (int)($stats['featuredProjects'] ?? 7) ?>">0</span>+
            </div>
            <div class="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider">Featured Projects</div>
          </div>
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
              <span class="counter-val" data-target="<?= (int)($stats['certifications'] ?? 9) ?>">0</span>+
            </div>
            <div class="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider">Certifications</div>
          </div>
          <div class="p-4">
            <div class="text-3xl sm:text-4xl font-extrabold text-purple-600 dark:text-purple-400 font-mono">
              <span class="counter-val" data-target="<?= (int)($stats['leadershipRoles'] ?? 6) ?>">0</span>+
            </div>
            <div class="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider">Leadership Roles</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience Section -->
    <section id="experience" class="py-24 bg-slate-100/60 dark:bg-[#0e1320] relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16 reveal">
          <span class="text-xs font-bold tracking-widest text-indigo-600 uppercase">Enterprise Work</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">Work Experience</h2>
          <div class="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div class="max-w-4xl mx-auto space-y-10">
          <?php foreach ($experience as $exp): ?>
          <div class="glass p-8 rounded-2xl glow-card border-t-4 border-indigo-600 reveal">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 mb-2">
                  <i class="fa-solid fa-briefcase"></i> Enterprise Internship
                </span>
                <h3 class="text-2xl font-bold text-slate-900 dark:text-white"><?= htmlspecialchars($exp['role']) ?></h3>
                <h4 class="text-base font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-2 mt-1">
                  <span><?= htmlspecialchars($exp['company']) ?></span>
                  <span>•</span>
                  <span class="text-xs font-normal"><?= htmlspecialchars($exp['location']) ?></span>
                </h4>
              </div>
              <div class="sm:text-right">
                <span class="inline-block px-3.5 py-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                  <?= htmlspecialchars($exp['period']) ?>
                </span>
                <div class="text-xs text-slate-500 mt-1"><?= htmlspecialchars($exp['team']) ?></div>
              </div>
            </div>

            <div class="mt-8 space-y-8">
              <?php foreach ($exp['systems'] as $sys): ?>
              <div class="bg-white/80 dark:bg-slate-800/60 p-6 rounded-xl border border-slate-200/80 dark:border-slate-700/60">
                <h5 class="text-lg font-bold text-slate-900 dark:text-white"><?= htmlspecialchars($sys['name']) ?></h5>
                <div class="mt-3 flex flex-wrap gap-2">
                  <?php foreach ($sys['technologies'] as $tech): ?>
                    <span class="tech-badge"><?= htmlspecialchars($tech) ?></span>
                  <?php endforeach; ?>
                </div>
                <ul class="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <?php foreach ($sys['contributions'] as $con): ?>
                  <li class="flex items-start gap-2.5">
                    <i class="fa-solid fa-circle-check text-emerald-500 mt-1 flex-shrink-0 text-xs"></i>
                    <span><?= htmlspecialchars($con) ?></span>
                  </li>
                  <?php endforeach; ?>
                </ul>
              </div>
              <?php endforeach; ?>
            </div>
          </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="py-24 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12 reveal">
          <span class="text-xs font-bold tracking-widest text-indigo-600 uppercase">Engineering Portfolio</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">Featured Projects</h2>
          <div class="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2 mb-12 reveal">
          <button type="button" class="filter-btn active px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700" data-filter="all">All Projects</button>
          <button type="button" class="filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700" data-filter="fintech">FinTech & POS</button>
          <button type="button" class="filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700" data-filter="fullstack">Full-Stack Web</button>
          <button type="button" class="filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700" data-filter="backend">Backend & Go</button>
          <button type="button" class="filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-700" data-filter="security">Security & Crypto</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <?php foreach ($projects as $proj): ?>
          <div class="project-card glass rounded-2xl p-6 glow-card flex flex-col justify-between" data-category="<?= htmlspecialchars($proj['category']) ?>">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md">
                  <?= htmlspecialchars($proj['categoryLabel']) ?>
                </span>
                <span class="text-xs text-slate-500"><?= htmlspecialchars($proj['type']) ?></span>
              </div>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2"><?= htmlspecialchars($proj['title']) ?></h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 mb-4 line-clamp-3"><?= htmlspecialchars($proj['description']) ?></p>
              <div class="flex flex-wrap gap-1.5 mb-6">
                <?php foreach ($proj['technologies'] as $tech): ?>
                  <span class="tech-badge text-xs"><?= htmlspecialchars($tech) ?></span>
                <?php endforeach; ?>
              </div>
            </div>
            <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button type="button" class="open-case-study text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1.5" data-project="<?= htmlspecialchars($proj['id']) ?>">
                <span>View Case Study</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
              <a href="<?= htmlspecialchars($proj['github']) ?>" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-white text-base">
                <i class="fa-brands fa-github"></i>
              </a>
            </div>
          </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-24 bg-slate-100/60 dark:bg-[#0e1320] relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16 reveal">
          <span class="text-xs font-bold tracking-widest text-indigo-600 uppercase">Let's Connect</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">Get In Touch</h2>
          <div class="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          <div class="lg:col-span-5 space-y-6 reveal">
            <div class="glass p-6 rounded-2xl glow-card">
              <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Channels</h3>
              <div class="space-y-5">
                <div class="flex items-start gap-4">
                  <div class="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center text-lg">
                    <i class="fa-regular fa-envelope"></i>
                  </div>
                  <div>
                    <span class="text-xs font-medium text-slate-400 block">Email</span>
                    <a href="mailto:<?= htmlspecialchars($profile['email'] ?? '') ?>" class="text-sm font-semibold hover:text-indigo-600"><?= htmlspecialchars($profile['email'] ?? '') ?></a>
                  </div>
                </div>
                <div class="flex items-start gap-4">
                  <div class="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center text-lg">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                  <div>
                    <span class="text-xs font-medium text-slate-400 block">Phone</span>
                    <a href="tel:<?= htmlspecialchars($profile['phoneIntl'] ?? '') ?>" class="text-sm font-semibold hover:text-cyan-600"><?= htmlspecialchars($profile['phone'] ?? '') ?></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7 reveal">
            <div class="glass p-8 rounded-2xl glow-card">
              <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Send Direct Message</h3>
              <form id="contact-form" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label for="contact-name" class="block text-xs font-semibold uppercase mb-1">Your Name *</label>
                    <input type="text" id="contact-name" required placeholder="John Doe" class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 text-sm">
                  </div>
                  <div>
                    <label for="contact-email" class="block text-xs font-semibold uppercase mb-1">Your Email *</label>
                    <input type="email" id="contact-email" required placeholder="john@example.com" class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 text-sm">
                  </div>
                </div>
                <div>
                  <label for="contact-subject" class="block text-xs font-semibold uppercase mb-1">Subject</label>
                  <input type="text" id="contact-subject" placeholder="Opportunity / Collaboration" class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 text-sm">
                </div>
                <div>
                  <label for="contact-message" class="block text-xs font-semibold uppercase mb-1">Message *</label>
                  <textarea id="contact-message" rows="5" required placeholder="Write your message here..." class="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 text-sm"></textarea>
                </div>
                <button type="submit" class="btn-primary w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2">
                  <i class="fa-solid fa-paper-plane"></i>
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Project Modal -->
  <div id="project-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4">
    <div id="modal-backdrop" class="fixed inset-0 modal-backdrop"></div>
    <div class="relative w-full max-w-3xl glass bg-white dark:bg-[#111827] rounded-2xl shadow-2xl z-10 overflow-hidden max-h-[90vh] flex flex-col">
      <div class="p-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
        <div>
          <span id="modal-category" class="text-xs font-mono font-semibold text-indigo-600 uppercase">Category</span>
          <h3 id="modal-title" class="text-2xl font-bold text-slate-900 dark:text-white mt-1">Project Title</h3>
          <p id="modal-subtitle" class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">Subtitle</p>
          <div id="modal-org" class="text-xs text-slate-500 mt-1"></div>
        </div>
        <button id="modal-close-btn" class="text-slate-400 hover:text-white p-2">
          <i class="fa-solid fa-xmark text-xl"></i>
        </button>
      </div>
      <div class="p-6 overflow-y-auto space-y-6">
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Technologies Used</h4>
          <div id="modal-badges" class="flex flex-wrap gap-2"></div>
        </div>
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Overview</h4>
          <p id="modal-overview" class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed"></p>
        </div>
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-amber-500 mb-2">Key Challenges & Constraints</h4>
          <ul id="modal-challenges" class="space-y-2"></ul>
        </div>
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-emerald-500 mb-2">Technical Implementation & Solutions</h4>
          <ul id="modal-solutions" class="space-y-2"></ul>
        </div>
      </div>
      <div class="p-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3 bg-slate-50 dark:bg-slate-900/50">
        <a id="modal-github" href="#" target="_blank" rel="noopener noreferrer" class="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2">
          <i class="fa-brands fa-github text-sm"></i>
          <span>GitHub Code</span>
        </a>
      </div>
    </div>
  </div>

  <footer class="py-12 border-t border-slate-200 dark:border-slate-800/80 bg-white/30 dark:bg-[#0b0f19]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
      © <?= date('Y') ?> <strong><?= htmlspecialchars($profile['name'] ?? 'Nethmi Umesha') ?></strong>. Built with PHP & Modern Web Standards.
    </div>
  </footer>

  <script src="js/main.js"></script>
</body>
</html>
