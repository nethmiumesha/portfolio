import React, { useState } from 'react';
import { 
  Sparkles, 
  Layout, 
  Server, 
  Smartphone, 
  Database, 
  Wrench, 
  CheckCircle2, 
  Zap
} from 'lucide-react';
import { skillsData } from '../data/skills';

const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Smartphone: <Smartphone className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCategories = selectedCategory === 'all'
    ? skillsData
    : skillsData.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-surface/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>03 / TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Tools, Technologies & Engineering Stacks.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
            Cleanly structured across frontend frameworks, high-concurrency backends, mobile SDKs, databases, and enterprise toolchains.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            data-cursor="hover"
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-lime-neon text-background font-bold shadow-lg shadow-lime-neon/20'
                : 'bg-surface-elevated text-slate-300 hover:text-white border border-white/5 hover:border-white/20'
            }`}
          >
            All Categories ({skillsData.reduce((acc, c) => acc + c.skills.length, 0)})
          </button>

          {skillsData.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              data-cursor="hover"
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-lime-neon text-background font-bold shadow-lg shadow-lime-neon/20'
                  : 'bg-surface-elevated text-slate-300 hover:text-white border border-white/5 hover:border-white/20'
              }`}
            >
              <span>{category.name}</span>
              <span className="opacity-70">({category.skills.length})</span>
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="p-6 sm:p-7 rounded-3xl bg-surface/80 border border-white/10 hover:border-lime-neon/40 transition-all duration-300 backdrop-blur-md flex flex-col justify-between group"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-lime-neon/10 border border-lime-neon/25 flex items-center justify-center text-lime-neon group-hover:glow-lime-sm transition-all">
                      {iconMap[category.iconName] || <Zap className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-lime-neon transition-colors">
                        {category.name}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400">
                        {category.skills.length} competencies
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-400 font-sans mb-6 line-clamp-2">
                  {category.description}
                </p>

                {/* Skills Interactive Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      data-cursor="hover"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                        skill.highlight
                          ? 'bg-lime-neon/15 text-lime-neon border border-lime-neon/40 font-semibold shadow-sm'
                          : 'bg-surface-elevated text-slate-300 border border-white/5 hover:border-lime-neon/30 hover:text-white'
                      }`}
                    >
                      {skill.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-lime-neon animate-pulse"></span>
                      )}
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="text-[10px] text-slate-400 ml-0.5">
                          • {skill.level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Production Verified</span>
                <span className="text-lime-neon flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Ready
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
