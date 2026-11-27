import React, { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, Calendar, Layers, Image as ImageIcon, Pencil, Trash2 } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { useOwner } from '../context/OwnerContext';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDetails: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails }) => {
  const { isOwner, openEditProjectModal, deleteProject } = useOwner();
  const [imgError, setImgError] = useState(false);

  // Determine main image source if available
  const displayImage = !imgError && (project.imageUrl || (project.images && project.images.length > 0 ? project.images[0] : null));

  return (
    <div
      onClick={() => onOpenDetails(project)}
      data-cursor-text="EXPLORE"
      className="group relative flex flex-col justify-between rounded-3xl bg-surface/85 border border-white/10 hover:border-lime-neon/50 p-6 sm:p-7 transition-all duration-300 hover:shadow-2xl hover:shadow-lime-neon/5 hover:-translate-y-1.5 cursor-pointer overflow-hidden backdrop-blur-xl"
    >
      {/* Top accent glow line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-lime-neon/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Owner Edit / Delete Badge */}
      {isOwner && (
        <div
          className="absolute top-4 right-4 z-20 flex items-center gap-1.5 p-1 rounded-xl bg-surface-elevated/95 border border-lime-neon/40 shadow-xl backdrop-blur-md"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => openEditProjectModal(project)}
            title="Edit project"
            className="p-1.5 rounded-lg text-slate-300 hover:text-lime-neon hover:bg-white/10 transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete "${project.title}"?`)) {
                deleteProject(project.id);
              }
            }}
            title="Delete project"
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-white/10 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Header & Meta */}
      <div>
        {/* Conditional Project Photo / Screenshot */}
        {displayImage && (
          <div className="relative w-full h-48 sm:h-52 mb-5 rounded-2xl overflow-hidden border border-white/10 group-hover:border-lime-neon/40 transition-colors bg-surface-elevated">
            <img
              src={displayImage}
              alt={project.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/20 to-transparent pointer-events-none" />
            
            {project.images && project.images.length > 1 && (
              <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-surface/85 border border-white/10 text-[10px] font-mono text-slate-300 flex items-center gap-1.5 backdrop-blur-md">
                <ImageIcon className="w-3.5 h-3.5 text-lime-neon" />
                <span>{project.images.length} photos</span>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium tracking-wide bg-lime-neon/10 text-lime-neon border border-lime-neon/30">
            {project.category}
          </span>
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <Calendar className="w-3 h-3" />
            {project.period}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 group-hover:text-lime-neon transition-colors">
          <h3 className="text-xl font-display font-bold text-white group-hover:text-lime-neon transition-colors">
            {project.title}
          </h3>
          <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-lime-neon group-hover:border-lime-neon/40 transition-all shrink-0">
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        <p className="text-xs font-mono text-lime-neon/80 mt-1 mb-3">
          {project.subtitle}
        </p>

        <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed mb-6 font-sans">
          {project.description}
        </p>

        {/* Metrics callout if present */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-6 p-3 rounded-xl bg-surface-elevated/50 border border-white/5">
            {project.metrics.slice(0, 2).map((m, i) => (
              <div key={i}>
                <div className="text-sm font-mono font-bold text-lime-neon">
                  {m.value}
                </div>
                <div className="text-[11px] text-slate-400 leading-tight">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer / Tech stack & Links */}
      <div className="pt-4 border-t border-white/10 flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-surface-elevated text-slate-300 border border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-1 rounded-md text-[11px] font-mono bg-surface-elevated text-slate-400 border border-white/5">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-mono text-slate-400 group-hover:text-slate-200 transition-colors flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-lime-neon" />
            <span>Click for deep dive</span>
          </span>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="p-1.5 rounded-lg text-slate-400 hover:text-lime-neon hover:bg-surface-elevated transition-colors"
                aria-label="GitHub link"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="p-1.5 rounded-lg text-slate-400 hover:text-lime-neon hover:bg-surface-elevated transition-colors"
                aria-label="Live preview"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
