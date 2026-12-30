import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Smartphone, X } from 'lucide-react';
import { LarplyWordmark } from './LarplyBrand';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[32px] bg-[#14151B] border border-[#D7E2EA]/20 p-7 sm:p-8 text-[#F2F4F7] shadow-2xl relative"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close download dialog"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#D7E2EA] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <LarplyWordmark size="sm" className="mb-5" />

            {submitted ? (
              <div className="py-4 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[#FF6200] text-white flex items-center justify-center mb-4">
                  <Check className="w-7 h-7 stroke-[2.8]" />
                </div>
                <h3
                  id="download-modal-title"
                  className="text-2xl font-bold tracking-tight"
                >
                  Link on its way
                </h3>
                <p className="text-sm text-[#D7E2EA]/70 mt-2 max-w-xs leading-relaxed">
                  We saved <span className="text-white font-medium">{email}</span> for the
                  Android release link and update notes.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 px-8 py-2.5 rounded-full bg-[#F2F4F7] text-[#0C0C0C] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#FF6200] font-medium mb-2">
                  <Smartphone className="w-3.5 h-3.5" />
                  Available on Android
                </div>
                <h3
                  id="download-modal-title"
                  className="text-2xl sm:text-3xl font-black tracking-tight leading-tight"
                >
                  Get Larply on your phone
                </h3>
                <p className="text-sm text-[#D7E2EA]/65 mt-2 leading-relaxed">
                  Offline-first storage, distraction-free workspace, and optional Google
                  Sign-In. Enter your email to receive the Android download link.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3">
                  <div>
                    <label htmlFor="larply-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="larply-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@university.edu"
                      className="w-full rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/25 focus:border-[#FF6200] focus:outline-none px-5 py-3 text-sm text-white placeholder:text-[#D7E2EA]/40 transition-colors"
                    />
                    {error && (
                      <p className="text-xs text-[#FF8C42] mt-1.5 px-3" role="alert">
                        {error}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="larply-cta-btn w-full rounded-full text-white font-medium uppercase tracking-widest text-xs sm:text-sm py-3.5 transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    Send Android Link
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
