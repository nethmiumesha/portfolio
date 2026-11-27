import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, ArrowUpRight, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';

export const Hero: React.FC = () => {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-lime-neon/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Identity */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-elevated/90 border border-white/10 text-xs font-mono text-slate-300 mb-6 backdrop-blur-md hover:border-lime-neon/40 transition-colors"
              data-cursor="hover"
            >
              <span className="w-2 h-2 rounded-full bg-lime-neon animate-pulse"></span>
              <span>Full Stack Developer Intern @ Epic Lanka</span>
              <span className="text-slate-500">•</span>
              <span className="text-lime-neon font-semibold">Available for Opportunities</span>
            </motion.div>

            {/* Small Lead Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xs sm:text-sm font-mono tracking-[0.25em] uppercase text-lime-neon font-semibold mb-3"
            >
              HELLO, I'M
            </motion.p>

            {/* Large Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white leading-none mb-6 select-none"
            >
              NETHMI <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-lime-neon">UMESHA</span>
            </motion.h1>

            {/* Subtitle / Professional Identity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-xl mb-8"
            >
              <h2 className="text-lg sm:text-xl font-mono text-lime-neon font-medium mb-3">
                Full Stack Developer & Software Engineer
              </h2>
              <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed">
                "{profileData.tagline}"
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 mb-10 w-full"
            >
              <a
                href="#projects"
                data-cursor-text="EXPLORE"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-lime-neon text-background font-mono font-bold text-sm tracking-wide shadow-xl shadow-lime-neon/25 hover:bg-lime-electric hover:shadow-lime-neon/40 hover:scale-105 transition-all duration-300"
              >
                <span>View Featured Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="/assets/Nethmi_Umesha_CV.pdf"
                download="Nethmi_Umesha_CV.pdf"
                data-cursor="hover"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-surface-elevated/90 border border-white/15 text-white font-mono text-sm tracking-wide hover:border-lime-neon/50 hover:text-lime-neon hover:bg-surface transition-all duration-300 backdrop-blur-md"
              >
                <Download className="w-4 h-4 text-lime-neon" />
                <span>Download CV</span>
              </a>

              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-elevated/60 border border-white/10 backdrop-blur-md">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="p-2 rounded-lg text-slate-400 hover:text-lime-neon hover:bg-white/5 transition-colors"
                  aria-label="GitHub profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="p-2 rounded-lg text-slate-400 hover:text-lime-neon hover:bg-white/5 transition-colors"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full"
            >
              {profileData.stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-surface/60 border border-white/5 backdrop-blur-md flex flex-col hover:border-lime-neon/30 transition-colors"
                >
                  <span className="text-xl sm:text-2xl font-display font-extrabold text-white">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-mono text-lime-neon mt-0.5">
                    {stat.label}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">
                    {stat.detail}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Premium Editorial Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              className="relative w-full max-w-md group"
              data-cursor="hover"
            >
              {/* Backglow and grid frame effect */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-lime-neon/30 via-emerald-400/20 to-lime-neon/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60 group-hover:opacity-90" />
              
              <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-surface/90 shadow-2xl p-2 backdrop-blur-xl group-hover:border-lime-neon/50 transition-all duration-500">
                {/* Cyber Grid Texture Overlay inside card */}
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-surface-elevated">
                  {!photoError ? (
                    <img
                      src={profileData.avatarUrl || '/assets/profile.jpg'}
                      alt={profileData.name}
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface-elevated">
                      <div className="w-20 h-20 rounded-2xl bg-lime-neon/10 border border-lime-neon/40 flex items-center justify-center font-mono font-bold text-3xl text-lime-neon mb-4">
                        NU
                      </div>
                      <h4 className="text-lg font-display font-bold text-white">{profileData.name}</h4>
                      <p className="text-xs font-mono text-lime-neon mt-1">{profileData.role}</p>
                      <p className="text-[11px] text-slate-400 mt-2">Place photo at public/assets/profile.jpg</p>
                    </div>
                  )}

                  {/* Gradient lighting vignettes */}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent pointer-events-none opacity-80" />
                  <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

                  {/* Bottom Portrait Caption */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-surface/85 border border-white/10 backdrop-blur-md flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-2 h-2 rounded-full bg-lime-neon animate-pulse" />
                        <span className="text-[10px] font-mono text-lime-neon font-semibold uppercase tracking-wider">
                          Epic Lanka (Pvt) Ltd
                        </span>
                      </div>
                      <h4 className="text-sm font-display font-bold text-white">Full Stack Intern</h4>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-400 block">Location</span>
                      <span className="text-xs font-mono text-white font-medium">{profileData.location.split(',')[0]}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex flex-col items-center justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-xs font-mono text-slate-400 hover:text-lime-neon transition-colors"
            data-cursor="hover"
          >
            <span className="tracking-widest uppercase">Explore Overview</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-lime-neon" />
          </a>
        </div>
      </div>
    </section>
  );
};
