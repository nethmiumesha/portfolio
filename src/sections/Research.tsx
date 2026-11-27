import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  GitBranch, 
  FileText, 
  CheckCircle2, 
  TrendingUp 
} from 'lucide-react';
import { researchData } from '../data/research';

export const Research: React.FC = () => {
  return (
    <section id="research" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-surface/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>05 / ACADEMIC RESEARCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Multilingual Smart Contract Vulnerability Detection.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
            Honours research project at University of Ruhuna utilizing Hybrid Deep Learning and Abstract Syntax Tree (AST) semantic representations.
          </p>
        </div>

        {/* Main Research Card */}
        <div className="rounded-3xl bg-surface/80 border border-white/10 p-6 sm:p-10 backdrop-blur-xl relative overflow-hidden space-y-12">
          {/* Top Banner / Meta */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-lime-neon/15 text-lime-neon border border-lime-neon/40">
                  {researchData.status}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {researchData.institution}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-xs font-mono text-slate-400">
                  {researchData.period}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                {researchData.title}
              </h3>
              <p className="text-sm font-mono text-lime-neon mt-1">
                {researchData.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="px-3.5 py-1.5 rounded-full bg-surface-elevated border border-white/10 text-xs font-mono text-slate-300">
                Peer Review Pipeline
              </span>
            </div>
          </div>

          {/* Research Overview & Problem Statement */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-surface-elevated/40 border border-white/5 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <FileText className="w-4 h-4 text-lime-neon" />
                Executive Summary
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {researchData.overview}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface-elevated/40 border border-white/5 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-lime-neon" />
                Problem Statement & Research Gap
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {researchData.problemStatement}
              </p>
            </div>
          </div>

          {/* Evaluation Metrics Grid */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-lime-neon" />
              Empirical Performance & Evaluation Metrics
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {researchData.evaluationMetrics.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-surface-elevated/70 border border-white/5 hover:border-lime-neon/40 transition-colors"
                >
                  <span className="text-xs font-mono text-slate-400 block mb-1">
                    {item.metric}
                  </span>
                  <span className="text-2xl sm:text-3xl font-mono font-bold text-lime-neon">
                    {item.value}
                  </span>
                  <p className="text-[11px] text-slate-400 mt-2 leading-tight">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Methodology Phases */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-lime-neon" />
              Four-Phase Research Methodology
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {researchData.methodology.map((phase) => (
                <div
                  key={phase.phase}
                  className="p-5 rounded-2xl bg-surface-elevated/50 border border-white/5 flex flex-col justify-between"
                >
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-lime-neon/10 text-lime-neon border border-lime-neon/30">
                      {phase.phase}
                    </span>
                    <h5 className="text-sm font-display font-bold text-white mt-3 mb-2">
                      {phase.title}
                    </h5>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {phase.description}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-3 border-t border-white/5">
                    {phase.keyPoints.map((pt, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                        <CheckCircle2 className="w-3 h-3 text-lime-neon mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Models & Key Findings */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            <div className="lg:col-span-5 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-lime-neon" />
                Models & Architectural Techniques
              </h4>
              <div className="flex flex-wrap gap-2">
                {researchData.modelsAndApproaches.map((model) => (
                  <span
                    key={model}
                    className="px-3 py-1.5 rounded-xl text-xs font-mono bg-surface-elevated border border-white/10 text-slate-200"
                  >
                    {model}
                  </span>
                ))}
              </div>

              <div className="pt-4">
                <h5 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                  Dataset Languages
                </h5>
                <div className="flex flex-wrap gap-2">
                  {['Solidity (EVM)', 'Rust (Solana / Near)', 'Vyper', 'Wasm Bytecode'].map((lang) => (
                    <span key={lang} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-surface border border-white/5 text-slate-300">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-lime-neon" />
                Validated Empirical Findings
              </h4>
              <div className="space-y-2">
                {researchData.keyFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-elevated/40 border border-white/5 text-xs text-slate-300 leading-relaxed"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-lime-neon mt-1.5 shrink-0" />
                    <span>{finding}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Publication Metadata Strip */}
          <div className="p-6 rounded-2xl bg-surface-elevated/70 border border-lime-neon/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lime-neon animate-pulse"></span>
                <span className="text-xs font-mono text-lime-neon uppercase font-semibold">
                  {researchData.publicationInfo.statusText}
                </span>
                <span className="text-xs text-slate-500">•</span>
                <span className="text-xs font-mono text-slate-300">
                  {researchData.publicationInfo.targetVenue}
                </span>
              </div>
              <h5 className="text-sm font-semibold text-white">
                "{researchData.publicationInfo.manuscriptTitle}"
              </h5>
              <p className="text-xs text-slate-400">
                Authors: {researchData.publicationInfo.authors.join(', ')}
              </p>
            </div>

            <div className="text-xs font-mono text-slate-400 bg-surface px-4 py-2 rounded-xl border border-white/5 shrink-0">
              {researchData.publicationInfo.note}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
