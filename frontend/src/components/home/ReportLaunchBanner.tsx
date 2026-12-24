import { ButtonLink } from '../ui/Button';
import reportBanner from '../../assets/images/report-2026-banner.jpg';

interface ReportLaunchBannerProps {
  // Omit on the Reports Library page itself — the banner already sits on
  // top of the documents it's advertising, so a CTA back to the same page
  // would be redundant.
  cta?: { label: string; to: string };
  // Home's hero section used to cancel PublicLayout's own padding-top with a
  // negative margin, so its background ran full-bleed behind the navbar all
  // the way to the true viewport top. Now that this banner sits in front of
  // it, that job moves here — same navy family as the navbar, so the seam
  // stays invisible. The Reports page's own top section never did this (it
  // just takes the normal padding-top), so it leaves this false.
  bleedToTop?: boolean;
}

// Announces the published 2026 Summit Report (Executive Edition + Full
// Report) ahead of everything else on both the homepage and the Reports
// Library — per direct request, the first thing a visitor sees, without
// displacing either page's existing hero section underneath it. The source
// image is a portrait flyer (1129x1600), not a wide hero banner, so it's
// shown at its own aspect ratio, centered on a full-bleed navy band that
// matches the flyer's own background rather than stretched edge-to-edge.
export const ReportLaunchBanner = ({ cta, bleedToTop }: ReportLaunchBannerProps) => (
  <section
    className="w-full bg-navy"
    style={
      bleedToTop
        ? { marginTop: 'calc(var(--header-height, 4rem) * -1)', paddingTop: 'var(--header-height, 4rem)' }
        : undefined
    }
  >
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-10 sm:py-14">
      <img
        src={reportBanner}
        alt="Now available: The AI in Health Summit 2026 Report — ten findings, twelve priority actions and 200 action points for AI in Africa's health systems. Executive edition (10 pages) and full report (110 pages)."
        className="w-full max-w-sm rounded-lg shadow-2xl shadow-black/40 sm:max-w-md"
      />
      {cta && (
        <ButtonLink to={cta.to} variant="primary" className="mt-7">
          {cta.label}
        </ButtonLink>
      )}
    </div>
  </section>
);
