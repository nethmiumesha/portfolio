import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, KeyRound, X, Check, ShieldAlert } from 'lucide-react';
import { useOwner } from '../context/OwnerContext';

export const OwnerAuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, unlock } = useOwner();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = unlock(pin);
    if (!success) {
      setError(true);
      setTimeout(() => setError(false), 2500);
    } else {
      setPin('');
      setError(false);
    }
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="fixed inset-0 bg-background/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-sm bg-surface border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl z-10"
          >
            <button
              onClick={closeAuthModal}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-surface-elevated transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-lime-neon/10 border border-lime-neon/30 flex items-center justify-center text-lime-neon">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-display font-bold text-white">Owner Verification</h3>
                <p className="text-[11px] font-mono text-slate-400">Enter private passkey to edit content</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  autoFocus
                  required
                  placeholder="Enter Owner Passkey..."
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    if (error) setError(false);
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-surface-elevated border text-white font-mono text-sm placeholder-slate-500 focus:outline-none transition-all ${
                    error
                      ? 'border-red-500/80 focus:border-red-500'
                      : 'border-white/10 focus:border-lime-neon/60 focus:ring-1 focus:ring-lime-neon/60'
                  }`}
                />
                {error && (
                  <p className="text-[11px] font-mono text-red-400 mt-1.5 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Incorrect passkey. Please try again.</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-lime-neon text-background font-mono font-bold text-xs uppercase tracking-wider hover:bg-lime-electric shadow-lg shadow-lime-neon/20 transition-all"
              >
                Unlock Studio
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
