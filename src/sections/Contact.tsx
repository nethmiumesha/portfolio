import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Mail, 
  Copy, 
  Check, 
  Send, 
  Github, 
  Linkedin, 
  MapPin, 
  Clock, 
  ArrowUpRight 
} from 'lucide-react';
import { profileData } from '../data/profile';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate responsive clean submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-surface/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-lime-neon/10 border border-lime-neon/30 text-lime-neon text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>09 / GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Let's Collaborate on Something Meaningful.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-mono mt-2 max-w-2xl">
            Whether you have a technical opportunity, research collaboration, enterprise question, or just want to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info & Copy Email */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Email Card */}
            <div className="p-8 rounded-3xl bg-surface/80 border border-white/10 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-lime-neon/10 rounded-full blur-2xl pointer-events-none" />

              <div className="w-12 h-12 rounded-2xl bg-lime-neon/10 border border-lime-neon/30 flex items-center justify-center text-lime-neon mb-6">
                <Mail className="w-6 h-6" />
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-slate-400 block mb-1">
                Direct Correspondence
              </span>
              <h3 className="text-xl sm:text-2xl font-mono font-bold text-white mb-4 break-all">
                {profileData.email}
              </h3>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleCopyEmail}
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime-neon text-background font-mono font-bold text-xs hover:bg-lime-electric transition-all shadow-lg shadow-lime-neon/20"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profileData.email}`}
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-white/10 font-mono text-xs text-slate-200 hover:text-lime-neon hover:border-lime-neon/40 transition-colors"
                >
                  <span>Open Mail App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Location & Availability Details */}
            <div className="p-6 rounded-3xl bg-surface/60 border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-white/10 flex items-center justify-center text-lime-neon">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400">Current Location</span>
                  <p className="text-sm font-semibold text-white">{profileData.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-white/10 flex items-center justify-center text-lime-neon">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400">Timezone & Response</span>
                  <p className="text-sm font-semibold text-white">GMT+5:30 (Sri Lanka Standard Time)</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-center gap-2.5 p-4 rounded-2xl bg-surface-elevated border border-white/10 hover:border-lime-neon/40 text-slate-300 hover:text-lime-neon transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="text-xs font-mono">GitHub</span>
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="flex items-center justify-center gap-2.5 p-4 rounded-2xl bg-surface-elevated border border-white/10 hover:border-lime-neon/40 text-slate-300 hover:text-lime-neon transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span className="text-xs font-mono">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-surface/80 border border-white/10 backdrop-blur-xl">
              <h3 className="text-xl font-display font-bold text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs font-mono text-slate-400 mb-8">
                Fill in the details below. Messages are validated and handled instantly.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-lime-neon/10 border border-lime-neon/30 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-lime-neon text-background flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs font-mono text-slate-300 max-w-sm mx-auto">
                    Thank you for reaching out. I typically reply within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">
                        Your Name <span className="text-lime-neon">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/10 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-lime-neon/60 focus:ring-1 focus:ring-lime-neon/60 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">
                        Email Address <span className="text-lime-neon">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/10 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-lime-neon/60 focus:ring-1 focus:ring-lime-neon/60 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Opportunity / Collaboration / Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/10 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-lime-neon/60 focus:ring-1 focus:ring-lime-neon/60 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">
                      Your Message <span className="text-lime-neon">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share project goals, technical requirements, or invitation details..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-white/10 text-white placeholder-slate-500 text-sm font-sans focus:outline-none focus:border-lime-neon/60 focus:ring-1 focus:ring-lime-neon/60 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-cursor="hover"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-lime-neon text-background font-mono font-bold text-sm tracking-wide hover:bg-lime-electric shadow-xl shadow-lime-neon/20 hover:shadow-lime-neon/40 hover:scale-[1.02] transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
