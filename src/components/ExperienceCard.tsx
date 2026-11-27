import React from 'react';
import { Calendar, MapPin, CheckCircle2, Cpu, ChevronRight, Terminal } from 'lucide-react';
import { ExperienceItem } from '../types/portfolio';

interface ExperienceCardProps {
  experience: ExperienceItem;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <div className="rounded-3xl bg-surface/90 border border-white/10 p-6 sm:p-8 md:p-10 relative overflow-hidden backdrop-blur-xl">
      {/* Background neon ambient flare */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-lime-neon/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-lime-neon/15 text-lime-neon border border-lime-neon/40">
              {experience.role}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-lime-neon" />
              {experience.period}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-lime-neon" />
              {experience.location}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
            {experience.company}
          </h3>
          <p className="text-sm font-mono text-lime-neon mt-1">
            {experience.team}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-white/10 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-lime-neon animate-pulse"></span>
            Active Production Role
          </span>
        </div>
      </div>

      {/* Overview statement */}
      <div className="py-6 border-b border-white/10">
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
          {experience.overview}
        </p>
      </div>

      {/* Core Systems Engineered */}
      <div className="py-8 border-b border-white/10 space-y-5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-lime-neon" />
            Key Engineered Systems & Projects
          </h4>
          <span className="text-xs font-mono text-lime-neon">
            {experience.systemsEngineered.length} Systems Deployed
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {experience.systemsEngineered.map((system, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-surface-elevated/70 border border-white/5 hover:border-lime-neon/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-lime-neon/10 text-lime-neon border border-lime-neon/30">
                    {system.badge}
                  </span>
                </div>
                <h5 className="text-base font-display font-bold text-white group-hover:text-lime-neon transition-colors">
                  {system.name}
                </h5>
                <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                  {system.description}
                </p>

                <div className="mt-4 space-y-1.5">
                  {system.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-[11px] text-slate-300">
                      <ChevronRight className="w-3 h-3 text-lime-neon mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 flex flex-wrap gap-1">
                {system.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface text-slate-300 border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Responsibilities & Achievements */}
      <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-4 h-4 text-lime-neon" />
            Engineering Responsibilities
          </h4>
          <ul className="space-y-3">
            {experience.responsibilities.map((resp, i) => (
              <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-normal">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-neon mt-2 shrink-0"></span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-4">
            <Terminal className="w-4 h-4 text-lime-neon" />
            Technologies & Standards Deployed
          </h4>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl text-xs font-mono bg-surface-elevated border border-white/10 text-slate-200 hover:border-lime-neon/40 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-surface-elevated/40 border border-white/5">
            <span className="text-xs font-mono text-lime-neon uppercase tracking-wider block mb-1">
              Enterprise Domain
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Fintech, SmartPOS payment systems, ISO 8583 banking message protocol switches, Hardware Security Modules (HSM), and high-availability terminal network monitors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
