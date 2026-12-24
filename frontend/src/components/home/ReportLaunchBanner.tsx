import { ButtonLink } from '../ui/Button';
import reportMockup from '../../assets/images/report-2026-mockup.jpg';

interface ReportLaunchBannerProps {
  // Omit on the Reports Library page itself — the banner already sits on
  // top of the documents it's advertising, so a CTA back to the same page
  // would be redundant.
  cta?: { label: string; to: string };
  // Home's hero section cancels PublicLayout's own padding-top with a
  // negative margin, so its background runs full-bleed behind the navbar
  // all the way to the true viewport top. This banner now sits in front of
  // it (and, on the Reports page, replaces that page's own header outright),
  // so it owns that same trick — same navy family as the navbar, so the
  // seam stays invisible.
  bleedToTop?: boolean;
  // Home already has its own <h1> (the event title) above this banner, so
  // this renders as an <h2> there by default. The Reports Library page uses
  // this banner as its entire header now, so it needs the real page <h1>.
  titleAs?: 'h1' | 'h2';
}

// A real hero section for the published 2026 Summit Report (Executive
// Edition + Full Report) — same two-column pattern as the site's own event
// hero (HomeRecap.tsx): badge, headline, subtitle, stat pills and a CTA on
// the left, a visual on the right. The visual is cropped straight from the
// report's own cover artwork (report-2026-mockup.jpg) rather than embedding
// the whole flyer as one flat image, so the copy stays real, responsive text
// instead of being baked into a picture with dead space around it.
export const ReportLaunchBanner = ({ cta, bleedToTop, titleAs = 'h2' }: ReportLaunchBannerProps) => {
  const Title = titleAs;
  return (
  <section
    className="relative w-full overflow-hidden bg-navy px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
    style={
      bleedToTop
        ? { marginTop: 'calc(var(--header-height, 4rem) * -1)', paddingTop: 'calc(var(--header-height, 4rem) + 4rem)' }
        : undefined
    }
  >
    <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 lg:flex-row lg:gap-16">
      <div className="w-full max-w-xl text-left">
        <span className="inline-block rounded-full bg-orange px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
          Now Available
        </span>
        <Title className="mt-5 font-display text-3xl font-black leading-[1.1] text-white sm:text-4xl lg:text-5xl">
          The AI in Health Summit 2026 <span className="text-orange text-italic">Report</span>
        </Title>
        <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-slate-300 sm:text-lg">
          Ten findings, twelve priority actions and 200 action points for AI in Africa&rsquo;s health systems.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <div className="rounded-tl-2xl rounded-br-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
            <p className="text-[11px] font-bold uppercase tracking-wide text-orange">Executive Edition</p>
            <p className="mt-0.5 text-sm font-semibold text-white">10 pages &middot; the findings &amp; priorities</p>
          </div>
          <div className="rounded-tl-2xl rounded-br-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
            <p className="text-[11px] font-bold uppercase tracking-wide text-orange">Full Report</p>
            <p className="mt-0.5 text-sm font-semibold text-white">110 pages &middot; all 35 sessions</p>
          </div>
        </div>

        {cta && (
          <ButtonLink to={cta.to} variant="primary" className="mt-8">
            {cta.label}
          </ButtonLink>
        )}
      </div>

      <div className="w-full max-w-md lg:max-w-lg">
        <img
          src={reportMockup}
          alt="Cover artwork for the AI in Health Summit 2026 Report, Executive Edition and Full Report"
          className="w-full rounded-2xl shadow-2xl shadow-black/50"
        />
      </div>
    </div>
  </section>
  );
};
