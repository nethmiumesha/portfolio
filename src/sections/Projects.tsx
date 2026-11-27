import React, { useState } from 'react';
import { Sparkles, Plus } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { useOwner } from '../context/OwnerContext';

export const Projects: React.FC = () => {
  const { projects, isOwner, openNewProjectModal } = useOwner();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = [
    'All',
    'Payment Applications',
    'Web Development',
    'Mobile Applications',
    'Enterprise Software',
    'Research Projects',
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>04 / FEATURED PROJECTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
              Engineered Systems & Real-World Implementations.
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
              A curated showcase of production payment switches, full stack platforms, mobile applications, and AI vulnerability detectors.
            </p>
          </div>

          {/* Owner Add Project Trigger */}
          {isOwner && (
            <button
              onClick={openNewProjectModal}
              data-cursor="hover"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-lime-neon text-background font-mono font-bold text-xs uppercase tracking-wider hover:bg-lime-electric shadow-xl shadow-lime-neon/25 transition-all shrink-0"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add New Project</span>
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {categories.map((category) => {
            const count = category === 'All'
              ? projects.length
              : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                data-cursor="hover"
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-lime-neon text-background font-bold shadow-lg shadow-lime-neon/20'
                    : 'bg-surface-elevated text-slate-300 hover:text-white border border-white/5 hover:border-white/20'
                }`}
              >
                <span>{category}</span>
                <span className="opacity-70 ml-1.5 font-normal">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setActiveProject(p)}
            />
          ))}
        </div>

        {/* Project Modal */}
        <ProjectModal
          project={activeProject}
          isOpen={!!activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </section>
  );
};
