import React from 'react';
import { 
  Sparkles, 
  GraduationCap, 
  Award, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  BookOpen, 
  CheckCircle2, 
  ShieldCheck, 
  Trophy 
} from 'lucide-react';
import { educationData, certificationsData, achievementsData } from '../data/education';

export const Education: React.FC = () => {

  return (
    <div className="space-y-24">
      {/* Education & Academic Pathway */}
      <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-start mb-12">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>06 / ACADEMIC FOUNDATION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Higher Education & University Honors.
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
              Bachelor of Information and Communication Technology Honours at University of Ruhuna, Sri Lanka.
            </p>
          </div>

          <div className="space-y-8">
            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-surface/80 border border-white/10 p-6 sm:p-10 backdrop-blur-xl relative overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-lime-neon/10 border border-lime-neon/30 flex items-center justify-center text-lime-neon shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <span className="px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-lime-neon/15 text-lime-neon border border-lime-neon/40">
                          {edu.currentStatus}
                        </span>
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {edu.period}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-mono text-lime-neon mt-0.5">
                        {edu.field}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {edu.department}, {edu.faculty} — {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start lg:self-auto text-xs font-mono text-slate-400">
                    <MapPin className="w-4 h-4 text-lime-neon" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-4">
                      <BookOpen className="w-4 h-4 text-lime-neon" />
                      Key Coursework & Advanced Modules
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {edu.keyCoursework.map((course, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 p-2.5 rounded-xl bg-surface-elevated/50 border border-white/5 text-xs text-slate-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-lime-neon shrink-0" />
                          <span>{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-4">
                      <CheckCircle2 className="w-4 h-4 text-lime-neon" />
                      Specialized Academic Focus Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.academicFocus.map((focus) => (
                        <span
                          key={focus}
                          className="px-3 py-1.5 rounded-xl text-xs font-mono bg-surface-elevated border border-white/10 text-slate-200"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-16 px-4 sm:px-6 lg:px-8 relative bg-surface/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-start mb-12">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>07 / INDUSTRY CREDENTIALS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Verified Professional Certifications.
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
              Accredited certifications spanning cloud multi-cloud networking, API development, containerization, and backend architecture.
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="p-6 rounded-3xl bg-surface/80 border border-white/10 hover:border-lime-neon/40 transition-all duration-300 backdrop-blur-md flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-lime-neon/10 border border-lime-neon/25 flex items-center justify-center text-lime-neon group-hover:glow-lime-sm transition-all">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-base font-display font-bold text-white group-hover:text-lime-neon transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-lime-neon/90 mt-1 mb-4">
                    {cert.issuer}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-surface-elevated text-slate-300 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime-neon" />
                    Verified Credential
                  </span>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-lime-neon transition-colors"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Achievements Section */}
      <section id="leadership" className="py-16 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-start mb-12">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>08 / LEADERSHIP & HONORS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Community Leadership & Academic Honors.
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
              Active contributions in student societies, hackathons, editorial committees, and tech event management.
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievementsData.map((item, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-surface/80 border border-white/10 hover:border-lime-neon/40 transition-all duration-300 backdrop-blur-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-medium bg-lime-neon/10 text-lime-neon border border-lime-neon/30">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-lime-neon mb-4">
                    {item.organization}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-lime-neon" />
                    Honors & Community
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
