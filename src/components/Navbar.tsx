import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download, ShieldCheck } from 'lucide-react';
import { profileData } from '../data/profile';
import { useOwner } from '../context/OwnerContext';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Research', href: '#research' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const { openAuthModal, isOwner } = useOwner();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section spy
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    // Secret shortcut listener: Ctrl + Shift + E or Cmd + Shift + E
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        openAuthModal();
      }
    };

    // Check if ?owner=true is in URL
    if (window.location.search.includes('owner=true')) {
      openAuthModal();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openAuthModal]);

  const handleLogoClick = (e: React.MouseEvent) => {
    // Triple click trigger
    setClickCount((prev) => {
      const next = prev + 1;
      if (next >= 3) {
        openAuthModal();
        return 0;
      }
      return next;
    });
    setTimeout(() => setClickCount(0), 1200);
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-surface/85 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/50'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo with secret triple-click trigger */}
            <div
              onClick={handleLogoClick}
              className="group flex items-center gap-3 cursor-pointer select-none"
              data-cursor="hover"
            >
              <div className="relative w-10 h-10 rounded-xl bg-surface-elevated border border-white/10 flex items-center justify-center font-mono font-bold text-lime-neon group-hover:border-lime-neon/50 group-hover:glow-lime-sm transition-all duration-300">
                <span className="text-base tracking-tighter">NU</span>
                {isOwner && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-lime-neon ring-2 ring-background animate-pulse" />
                )}
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm tracking-wide text-white group-hover:text-lime-neon transition-colors">
                  {profileData.name}
                </span>
                <span className="text-[11px] font-mono text-muted tracking-tight flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-neon animate-pulse"></span>
                  Software Engineer
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-surface-elevated/70 p-1.5 rounded-full border border-white/8 backdrop-blur-md">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    data-cursor="hover"
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                      isActive
                        ? 'text-lime-neon font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navPill"
                        className="absolute inset-0 bg-lime-neon/10 border border-lime-neon/30 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Action CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="/assets/Nethmi_Umesha_CV.pdf"
                download="Nethmi_Umesha_CV.pdf"
                data-cursor="hover"
                className="group relative inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium rounded-lg bg-surface-elevated border border-white/10 text-slate-200 hover:text-lime-neon hover:border-lime-neon/40 transition-all duration-300"
              >
                <Download className="w-3.5 h-3.5 text-lime-neon group-hover:-translate-y-0.5 transition-transform" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                data-cursor="hover"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-semibold rounded-lg bg-lime-neon text-background hover:bg-lime-electric shadow-lg shadow-lime-neon/20 hover:shadow-lime-neon/40 hover:scale-[1.02] transition-all duration-200"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-surface-elevated border border-white/10 text-slate-200 hover:text-lime-neon focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 p-4 lg:hidden"
          >
            <div className="bg-surface border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-2xl">
              <div className="grid grid-cols-2 gap-2 mb-6">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => scrollToSection(e, item.href)}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-lime-neon/15 text-lime-neon border border-lime-neon/30'
                          : 'bg-surface-elevated text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                <a
                  href="/assets/Nethmi_Umesha_CV.pdf"
                  download="Nethmi_Umesha_CV.pdf"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-surface-elevated border border-white/10 text-sm font-mono text-slate-200 hover:text-lime-neon"
                >
                  <Download className="w-4 h-4 text-lime-neon" />
                  <span>Download Curriculum Vitae</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-lime-neon text-background text-sm font-bold font-mono hover:bg-lime-electric shadow-lg shadow-lime-neon/20"
                >
                  <span>Start Conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
