import React from 'react';
import { GraduationCap, Briefcase, Code, Sparkles, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-surface/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 / ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Engineering Purposeful Software with Academic Precision.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
            ICT undergraduate, enterprise full stack developer intern, and researcher bridging scalable architectures with modern developer craftsmanship.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Bio Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-3xl bg-surface/80 border border-white/10 backdrop-blur-xl space-y-5">
              <h3 className="text-xl font-display font-bold text-white flex items-center gap-2.5">
                <Terminal className="w-5 h-5 text-lime-neon" />
                Background & Engineering Philosophy
              </h3>
              {profileData.bio.map((paragraph, index) => (
                <p key={index} className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Competencies & Interests */}
            <div className="p-6 rounded-3xl bg-surface/60 border border-white/10">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                <Code className="w-4 h-4 text-lime-neon" />
                Specialized Professional Interests
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {profileData.professionalInterests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-mono bg-surface-elevated border border-white/10 text-slate-200 hover:border-lime-neon/50 hover:text-lime-neon transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Highlights Cards */}
          <div className="lg:col-span-5 space-y-5">
            {/* Visual Profile Portrait Card */}
            <div className="p-6 rounded-3xl bg-surface/80 border border-white/10 backdrop-blur-md hover:border-lime-neon/40 transition-all group overflow-hidden">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-lime-neon/40 bg-surface shrink-0">
                  <img
                    src={profileData.avatarUrl || '/assets/profile.jpg'}
                    alt={profileData.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-lime-neon">Software Developer</span>
                  <h4 className="text-lg font-display font-bold text-white">{profileData.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{profileData.role}</p>
                  <p className="text-[11px] font-mono text-slate-400 mt-1">Based in {profileData.location}</p>
                </div>
              </div>
            </div>

            {/* Education Card */}
            <div className="p-6 rounded-3xl bg-surface/80 border border-white/10 backdrop-blur-md hover:border-lime-neon/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-lime-neon/10 border border-lime-neon/30 flex items-center justify-center text-lime-neon">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-lime-neon">Academic Degree</span>
                  <h4 className="text-base font-display font-bold text-white">University of Ruhuna</h4>
                </div>
              </div>
              <p className="text-sm font-semibold text-slate-200 mb-1">
                {profileData.education.degree}
              </p>
              <p className="text-xs text-slate-400">
                {profileData.education.department}, {profileData.education.faculty}
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{profileData.education.period}</span>
                <span className="text-lime-neon">{profileData.education.status}</span>
              </div>
            </div>

            {/* Current Production Role Card */}
            <div className="p-6 rounded-3xl bg-surface/80 border border-white/10 backdrop-blur-md hover:border-lime-neon/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-lime-neon/10 border border-lime-neon/30 flex items-center justify-center text-lime-neon">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-lime-neon">Production Experience</span>
                  <h4 className="text-base font-display font-bold text-white">{profileData.currentRole.company}</h4>
                </div>
              </div>
              <p className="text-sm font-semibold text-slate-200 mb-1">
                {profileData.currentRole.title}
              </p>
              <p className="text-xs text-slate-400">
                {profileData.currentRole.team}
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{profileData.currentRole.period}</span>
                <span className="flex items-center gap-1.5 text-lime-neon">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-neon animate-pulse"></span>
                  Active
                </span>
              </div>
            </div>

            {/* Fast Stats Summary */}
            <div className="p-6 rounded-3xl bg-surface-elevated/40 border border-white/5 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                Key Metrics
              </h4>
              <div className="flex items-center justify-between text-xs font-mono py-1.5 border-b border-white/5">
                <span className="text-slate-400">Undergraduate Degree:</span>
                <span className="text-white font-semibold">BICT Honours</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono py-1.5 border-b border-white/5">
                <span className="text-slate-400">Research Focus:</span>
                <span className="text-lime-neon font-semibold">Smart Contract Auditing</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono py-1.5 border-b border-white/5">
                <span className="text-slate-400">Industry Experience:</span>
                <span className="text-white font-semibold">Fintech & SmartPOS</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono py-1.5">
                <span className="text-slate-400">Verified Certifications:</span>
                <span className="text-lime-neon font-semibold">6 Industry Badges</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
