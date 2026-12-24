import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

const SEEN_KEY = 'aihs2027_savedate_seen';

// A one-time announcement for the newly-confirmed 2027 dates — shows once per
// browser session (sessionStorage, not localStorage: it should greet a
// visitor again on their next visit, just not re-interrupt the one they're
// already on), a beat after the page settles rather than instantly on paint.
// Mounted globally in PublicLayout so it can greet a visitor on whichever
// page they land on first, not just the homepage.
export const SaveTheDate2027Popup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const timer = setTimeout(() => setOpen(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setOpen(false);
    sessionStorage.setItem(SEEN_KEY, '1');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
          onClick={dismiss}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button
              onClick={dismiss}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={18} />
            </button>

            <div className="bg-navy px-7 pb-8 pt-10 text-center">
              <span className="inline-block rounded-full bg-orange px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                Save the Date
              </span>
              <p className="mt-4 font-display text-lg font-bold text-white">AI in Health Summit 2027</p>
              <p className="mt-3 font-display text-6xl font-black leading-none text-orange">25&ndash;26</p>
              <p className="mt-2.5 text-sm font-bold uppercase tracking-[0.25em] text-slate-300">October 2027</p>
            </div>

            <div className="px-7 py-6 text-center">
              <p className="text-sm leading-relaxed text-slate-600">
                Be the first to hear about registration, speakers and the theme for next year.
              </p>
              <Link
                to="/2027"
                onClick={dismiss}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange/25 transition-all hover:scale-[1.02] hover:bg-orange-hover"
              >
                Join the 2027 List <ArrowRight size={16} />
              </Link>
              <button onClick={dismiss} className="mt-3 text-xs font-medium text-slate-400 hover:text-slate-600">
                Maybe later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
