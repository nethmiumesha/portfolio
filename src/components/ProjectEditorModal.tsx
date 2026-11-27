import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useOwner } from '../context/OwnerContext';
import { ProjectItem } from '../types/portfolio';

const categories = [
  'Payment Applications',
  'Web Development',
  'Mobile Applications',
  'Enterprise Software',
  'Research Projects',
] as const;

export const ProjectEditorModal: React.FC = () => {
  const { isEditorModalOpen, editingProject, closeEditorModal, saveProject } = useOwner();

  const [formData, setFormData] = useState<Partial<ProjectItem>>({
    title: '',
    subtitle: '',
    category: 'Web Development',
    period: '2026',
    companyOrContext: 'Independent Project',
    imageUrl: '',
    description: '',
    longDescription: '',
    technologies: [],
    highlights: [],
    githubUrl: '',
    liveUrl: '',
    featured: true,
  });

  const [techInput, setTechInput] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');
  const [metric1Label, setMetric1Label] = useState('');
  const [metric1Value, setMetric1Value] = useState('');
  const [metric2Label, setMetric2Label] = useState('');
  const [metric2Value, setMetric2Value] = useState('');

  useEffect(() => {
    if (editingProject) {
      setFormData(editingProject);
      setTechInput(editingProject.technologies.join(', '));
      setHighlightsInput(editingProject.highlights.join('\n'));
      if (editingProject.metrics && editingProject.metrics.length > 0) {
        setMetric1Label(editingProject.metrics[0]?.label || '');
        setMetric1Value(editingProject.metrics[0]?.value || '');
        setMetric2Label(editingProject.metrics[1]?.label || '');
        setMetric2Value(editingProject.metrics[1]?.value || '');
      } else {
        setMetric1Label('');
        setMetric1Value('');
        setMetric2Label('');
        setMetric2Value('');
      }
    } else {
      setFormData({
        title: '',
        subtitle: '',
        category: 'Web Development',
        period: new Date().getFullYear().toString(),
        companyOrContext: 'Independent Project',
        imageUrl: '',
        description: '',
        longDescription: '',
        technologies: [],
        highlights: [],
        githubUrl: '',
        liveUrl: '',
        featured: true,
      });
      setTechInput('React, TypeScript, Tailwind CSS');
      setHighlightsInput('Architected scalable frontend architecture\nIntegrated REST APIs');
      setMetric1Label('');
      setMetric1Value('');
      setMetric2Label('');
      setMetric2Value('');
    }
  }, [editingProject, isEditorModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const techs = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const highlights = highlightsInput
      .split('\n')
      .map((h) => h.trim())
      .filter(Boolean);

    const metrics = [];
    if (metric1Label && metric1Value) {
      metrics.push({ label: metric1Label, value: metric1Value });
    }
    if (metric2Label && metric2Value) {
      metrics.push({ label: metric2Label, value: metric2Value });
    }

    const id =
      editingProject?.id ||
      formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') ||
      `project-${Date.now()}`;

    const projectToSave: ProjectItem = {
      id,
      title: formData.title || 'Untitled Project',
      subtitle: formData.subtitle || '',
      category: (formData.category as any) || 'Web Development',
      featured: formData.featured ?? true,
      period: formData.period || '2026',
      companyOrContext: formData.companyOrContext || 'Independent Project',
      imageUrl: formData.imageUrl?.trim() || undefined,
      description: formData.description || '',
      longDescription: formData.longDescription || formData.description || '',
      technologies: techs.length > 0 ? techs : ['TypeScript'],
      highlights: highlights.length > 0 ? highlights : ['Completed core architecture'],
      githubUrl: formData.githubUrl?.trim() || undefined,
      liveUrl: formData.liveUrl?.trim() || undefined,
      metrics: metrics.length > 0 ? metrics : undefined,
    };

    saveProject(projectToSave);
  };

  return (
    <AnimatePresence>
      {isEditorModalOpen && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEditorModal}
            className="fixed inset-0 bg-background/85 backdrop-blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl z-10"
          >
            <button
              onClick={closeEditorModal}
              className="absolute top-5 right-5 p-2 rounded-xl bg-surface-elevated border border-white/10 text-slate-400 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10 pr-12">
              <div className="w-10 h-10 rounded-2xl bg-lime-neon/10 border border-lime-neon/30 flex items-center justify-center text-lime-neon">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white">
                  {editingProject ? 'Edit Project' : 'Add New Project'}
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Fill in the details below. Saves instantly to your browser.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Project Title <span className="text-lime-neon">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. NextGen POS Switch"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c} className="bg-surface text-white">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Subtitle / One-line Hook
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="e.g. Real-Time Distributed Financial Protocol Switch"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Period / Year
                  </label>
                  <input
                    type="text"
                    value={formData.period}
                    onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                    placeholder="e.g. 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Company or Context
                  </label>
                  <input
                    type="text"
                    value={formData.companyOrContext}
                    onChange={(e) => setFormData({ ...formData, companyOrContext: e.target.value })}
                    placeholder="e.g. Epic Lanka or Independent Project"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon"
                  />
                </div>
              </div>

              {/* Photo Input & Preview */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Photo Path (Optional)
                </label>
                <input
                  type="text"
                  value={formData.imageUrl || ''}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="e.g. /assets/projects/my-screenshot.png"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm font-mono focus:outline-none focus:border-lime-neon"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Leave empty if you don't have a photo yet; the card will display only project details.
                </p>
                {formData.imageUrl && (
                  <div className="mt-2 w-32 h-20 rounded-xl overflow-hidden border border-lime-neon/40 bg-surface-elevated">
                    <img
                      src={formData.imageUrl}
                      alt="preview"
                      className="w-full h-full object-cover"
                      onError={(e) => ((e.target as HTMLElement).style.opacity = '0.3')}
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Card Description (Short Overview)
                </label>
                <textarea
                  rows={2}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="A concise summary displayed on the card..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Deep Dive Description (Modal Full Architecture)
                </label>
                <textarea
                  rows={4}
                  value={formData.longDescription}
                  onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                  placeholder="Comprehensive technical breakdown, architectural highlights, challenges solved..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Technologies (Comma separated)
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="React, TypeScript, Java, Spring Boot, Docker"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm font-mono focus:outline-none focus:border-lime-neon"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Key Highlights (One per line)
                </label>
                <textarea
                  rows={2}
                  value={highlightsInput}
                  onChange={(e) => setHighlightsInput(e.target.value)}
                  placeholder="Integrated payment engine&#10;Reduced processing latency"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm focus:outline-none focus:border-lime-neon resize-none"
                />
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-surface-elevated/40 border border-white/5">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1">
                    Metric 1 (Value & Label)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. <50ms"
                      value={metric1Value}
                      onChange={(e) => setMetric1Value(e.target.value)}
                      className="w-1/2 px-2.5 py-1.5 rounded-lg bg-surface border border-white/10 text-xs font-mono text-lime-neon"
                    />
                    <input
                      type="text"
                      placeholder="e.g. Latency"
                      value={metric1Label}
                      onChange={(e) => setMetric1Label(e.target.value)}
                      className="w-1/2 px-2.5 py-1.5 rounded-lg bg-surface border border-white/10 text-xs text-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1">
                    Metric 2 (Value & Label)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. 99.9%"
                      value={metric2Value}
                      onChange={(e) => setMetric2Value(e.target.value)}
                      className="w-1/2 px-2.5 py-1.5 rounded-lg bg-surface border border-white/10 text-xs font-mono text-lime-neon"
                    />
                    <input
                      type="text"
                      placeholder="e.g. Uptime"
                      value={metric2Label}
                      onChange={(e) => setMetric2Label(e.target.value)}
                      className="w-1/2 px-2.5 py-1.5 rounded-lg bg-surface border border-white/10 text-xs text-slate-300"
                    />
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    GitHub URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.githubUrl || ''}
                    onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    placeholder="https://github.com/nethmiumesha/..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm font-mono focus:outline-none focus:border-lime-neon"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Live Demo URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.liveUrl || ''}
                    onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                    placeholder="https://my-app.vercel.app"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-white text-sm font-mono focus:outline-none focus:border-lime-neon"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditorModal}
                  className="px-5 py-2.5 rounded-xl bg-surface-elevated border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-lime-neon text-background font-mono font-bold text-xs uppercase tracking-wide hover:bg-lime-electric shadow-lg shadow-lime-neon/20 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Project</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
