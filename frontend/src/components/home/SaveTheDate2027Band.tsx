import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '../ui/Button';

// A strategic, hard-to-miss placement for the newly-confirmed 2027 dates —
// deliberately bright orange (every other section on this page is navy or
// white) so it reads as a distinct, unmissable milestone rather than another
// navy block blending into the rest of the recap page. Sits late on the
// page, right before the partners/footer, as the last conversion moment
// before a visitor leaves.
export const SaveTheDate2027Band = () => (
  <section className="w-full bg-orange px-4 py-16 text-center sm:px-8 sm:py-20">
    <div className="mx-auto max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-navy/70">Save the Date</p>
      <h2 className="mt-3 font-display text-2xl font-black text-navy sm:text-3xl">AI in Health Summit 2027</h2>

      <div className="mx-auto mt-6 inline-flex flex-col items-center rounded-3xl bg-white px-8 py-5 shadow-xl shadow-navy/10 sm:flex-row sm:gap-4 sm:px-10">
        <span className="font-display text-4xl font-black leading-none text-navy sm:text-5xl">25&ndash;26</span>
        <span className="mt-1 text-sm font-bold uppercase tracking-[0.25em] text-navy/60 sm:mt-0">October 2027</span>
      </div>

      <p className="mx-auto mt-6 max-w-md text-sm font-medium leading-relaxed text-navy/80 sm:text-base">
        Join the list to be first to hear about registration, speakers and the theme for next year.
      </p>

      <ButtonLink to="/2027" className="!mt-7 !bg-navy !text-white !shadow-navy/30 hover:!bg-navy/90">
        Join the 2027 List <ArrowRight size={16} className="ml-1" />
      </ButtonLink>
    </div>
  </section>
);
