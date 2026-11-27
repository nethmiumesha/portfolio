import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-surface border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-lime-neon/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-lime-neon/30 flex items-center justify-center font-mono font-bold text-lime-neon">
                NU
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  {profileData.name}
                </h3>
                <p className="text-xs font-mono text-lime-neon">
                  {profileData.role}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Engineering high-performance enterprise systems, modern web platforms, payment integrations, and conducting cutting-edge blockchain vulnerability research.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-lime-neon"></span>
                Based in {profileData.location}
              </span>
              <span>•</span>
              <span>BICT (Hons) Undergraduate</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-slate-400 hover:text-lime-neon transition-colors" data-cursor="hover">About Overview</a>
              </li>
              <li>
                <a href="#experience" className="text-slate-400 hover:text-lime-neon transition-colors" data-cursor="hover">Work Experience</a>
              </li>
              <li>
                <a href="#projects" className="text-slate-400 hover:text-lime-neon transition-colors" data-cursor="hover">Engineered Projects</a>
              </li>
              <li>
                <a href="#skills" className="text-slate-400 hover:text-lime-neon transition-colors" data-cursor="hover">Skills & Technologies</a>
              </li>
              <li>
                <a href="#research" className="text-slate-400 hover:text-lime-neon transition-colors" data-cursor="hover">Academic Research</a>
              </li>
              <li>
                <a href="#certifications" className="text-slate-400 hover:text-lime-neon transition-colors" data-cursor="hover">Certifications & Honors</a>
              </li>
            </ul>
          </div>

          {/* Socials & Connectivity */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4">
              Connect
            </h4>
            <div className="space-y-3">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-elevated border border-white/5 hover:border-lime-neon/40 hover:text-lime-neon transition-all group"
              >
                <Github className="w-4 h-4 text-slate-400 group-hover:text-lime-neon" />
                <span className="text-xs font-mono text-slate-300 group-hover:text-white">GitHub Profile</span>
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-elevated border border-white/5 hover:border-lime-neon/40 hover:text-lime-neon transition-all group"
              >
                <Linkedin className="w-4 h-4 text-slate-400 group-hover:text-lime-neon" />
                <span className="text-xs font-mono text-slate-300 group-hover:text-white">LinkedIn Network</span>
              </a>

              <a
                href={`mailto:${profileData.email}`}
                data-cursor="hover"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-elevated border border-white/5 hover:border-lime-neon/40 hover:text-lime-neon transition-all group"
              >
                <Mail className="w-4 h-4 text-slate-400 group-hover:text-lime-neon" />
                <span className="text-xs font-mono text-slate-300 group-hover:text-white">Direct Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-slate-400">Built with React, Vite & Tailwind CSS</span>
            <button
              onClick={scrollToTop}
              data-cursor="hover"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-elevated border border-white/10 hover:border-lime-neon/50 text-slate-300 hover:text-lime-neon transition-all"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
