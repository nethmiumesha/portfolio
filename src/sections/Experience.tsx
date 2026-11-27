import React from 'react';
import { Sparkles } from 'lucide-react';
import { experienceData } from '../data/experience';
import { ExperienceCard } from '../components/ExperienceCard';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>02 / PROFESSIONAL EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Production Software Engineering & Enterprise Solutions.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
            Hands-on enterprise engineering in high-throughput payment processing, Android SmartPOS terminal integrations, and banking protocol switches.
          </p>
        </div>

        {/* Experience Timeline / Cards */}
        <div className="space-y-12">
          {experienceData.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  );
};
