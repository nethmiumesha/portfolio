import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, Calendar, Image as ImageIcon } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  // Gather all available photos
  const allImages = project
    ? [
        ...(project.imageUrl ? [project.imageUrl] : []),
        ...(project.images || []),
      ].filter((v, i, a) => a.indexOf(v) === i)
    : [];

  useEffect(() => {
    if (allImages.length > 0) {
      setActiveImage(allImages[0]);
    } else {
      setActiveImage(null);
    }
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/85 backdrop-blur-xl"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              data-cursor="hover"
              className="absolute top-5 right-5 p-2 rounded-xl bg-surface-elevated border border-white/10 text-slate-400 hover:text-white hover:border-lime-neon/40 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-3 pb-6 border-b border-white/10 pr-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-lime-neon/10 text-lime-neon border border-lime-neon/30">
                  {project.category}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-slate-400 bg-surface-elevated border border-white/5">
                  <Calendar className="w-3.5 h-3.5" />
                  {project.period}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono text-slate-400 bg-surface-elevated border border-white/5">
                  {project.companyOrContext}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-sm font-mono text-lime-neon">
                {project.subtitle}
              </p>
            </div>

            {/* Body */}
            <div className="py-6 space-y-6">
              {/* Conditional Project Photos Gallery: ONLY displayed if photos are added */}
              {allImages.length > 0 && activeImage && (
                <div className="space-y-3">
                  <div className="relative w-full max-h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-surface-elevated flex items-center justify-center p-2">
                    <img
                      src={activeImage}
                      alt={project.title}
                      className="w-full h-auto max-h-[360px] object-contain rounded-xl"
                    />
                  </div>

                  {/* Thumbnail gallery if multiple photos */}
                  {allImages.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {allImages.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImage(img)}
                          className={`relative w-16 h-12 rounded-lg overflow-hidden border transition-all shrink-0 ${
                            activeImage === img
                              ? 'border-lime-neon ring-1 ring-lime-neon'
                              : 'border-white/10 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Metrics row */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {project.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-surface-elevated/70 border border-white/5 flex flex-col"
                    >
                      <span className="text-lg font-mono font-bold text-lime-neon">
                        {metric.value}
                      </span>
                      <span className="text-xs text-slate-400 font-sans mt-0.5">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Long Description */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-lime-neon" />
                  Architecture & Overview
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                  {project.longDescription || project.description}
                </p>
              </div>

              {/* Key Technical Highlights */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-lime-neon" />
                  Engineering Highlights
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {project.highlights.map((highlight, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-xl bg-surface-elevated/40 border border-white/5 text-xs text-slate-300 leading-normal"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-lime-neon mt-1.5 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-lime-neon" />
                  Technologies & Frameworks
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-surface-elevated border border-white/10 text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions footer */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-elevated border border-white/10 text-xs font-mono text-slate-200 hover:text-lime-neon hover:border-lime-neon/40 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-lime-neon text-background font-mono font-semibold text-xs hover:bg-lime-electric transition-colors shadow-lg shadow-lime-neon/20"
                  >
                    <span>Launch Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="text-xs font-mono text-slate-400 hover:text-white transition-colors ml-auto"
              >
                Close Window [ESC]
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
