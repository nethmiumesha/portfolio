import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Download, RotateCcw, LogOut, Plus } from 'lucide-react';
import { useOwner } from '../context/OwnerContext';

export const OwnerBar: React.FC = () => {
  const { isOwner, lock, downloadProjectsFile, resetProjects, openNewProjectModal } = useOwner();

  if (!isOwner) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      className="fixed bottom-6 right-6 z-[9990] flex items-center gap-2 p-2 rounded-2xl bg-surface-elevated/95 border border-lime-neon/40 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-lime-neon/15 border border-lime-neon/30 text-[11px] font-mono text-lime-neon font-semibold select-none">
        <span className="w-2 h-2 rounded-full bg-lime-neon animate-pulse" />
        <span>Owner Studio</span>
      </div>

      <button
        onClick={openNewProjectModal}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lime-neon text-background font-mono font-bold text-xs hover:bg-lime-electric transition-colors shadow-md shadow-lime-neon/20"
      >
        <Plus className="w-3.5 h-3.5 stroke-[3]" />
        <span>New Project</span>
      </button>

      <button
        onClick={downloadProjectsFile}
        title="Download updated projects.ts to replace in your code"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface border border-white/10 hover:border-lime-neon/40 text-slate-300 hover:text-white font-mono text-xs transition-colors"
      >
        <Download className="w-3.5 h-3.5 text-lime-neon" />
        <span>Export projects.ts</span>
      </button>

      <button
        onClick={() => {
          if (window.confirm('Reset all edited projects back to original code defaults?')) {
            resetProjects();
          }
        }}
        title="Reset to default code items"
        className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-surface transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={lock}
        title="Exit Owner Mode"
        className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-surface transition-colors"
      >
        <LogOut className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
};
