import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// A secondary, always-on conversion surface distinct from the navbar's own CTA —
// stays pinned to the viewport as the page grows longer, so the next step is never
// more than a thumb's reach away, however far a visitor has scrolled. Dismissible
// per session. Originally pointed at the (now closed) 2026 registration form;
// repurposed to carry the confirmed 2027 dates once management announced them.
export const FloatingCTA = () => {
  const [dismissed, setDismissed] = useState(false);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, delay: 1.2 }}
          // bottom-20 on mobile clears AskWidget's own bottom-5 pill (it sits
          // in the opposite corner, but at narrow widths — under ~400px —
          // the two pills' widths overlap horizontally, so vertical
          // clearance is needed too); sm+ has room for both side by side.
          className="fixed bottom-20 right-5 z-40 flex items-center gap-1 rounded-full bg-navy py-1.5 pl-4 pr-1.5 shadow-xl shadow-navy/25 ring-1 ring-white/10 sm:bottom-5"
        >
          <Link
            to="/2027"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-white transition-colors hover:text-orange"
          >
            <CalendarDays size={14} className="text-orange" />
            2027 Summit: 25&ndash;26 Oct <ArrowRight size={14} />
          </Link>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
