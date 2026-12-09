import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

// --- Session token (long-lived JWT, no rotation) ---
//
// Doubles as the Reports Library's magic-link token (reports.controller.ts's
// buildMagicLinkUrl/magicLink) — the same signed {reportAccessId} that sets
// the report_token cookie on first submission is embedded in the welcome
// email's link, so clicking it on another device sets that SAME cookie
// there, no re-entering email/name required. This is deliberately a single
// mechanism, not two: a magic link is just "a session token delivered as a
// URL," so there's no separate token type or expiry to keep in sync with the
// cookie's own.

export interface ReportSessionPayload {
  reportAccessId: string;
}

export const signReportSessionToken = (reportAccessId: string): string =>
  jwt.sign({ reportAccessId } satisfies ReportSessionPayload, env.REPORT_TOKEN_SECRET, {
    expiresIn: `${env.REPORT_SESSION_TTL_DAYS}d`,
  });

export const verifyReportSessionToken = (token: string): ReportSessionPayload => {
  try {
    return jwt.verify(token, env.REPORT_TOKEN_SECRET) as ReportSessionPayload;
  } catch {
    throw new ApiError(401, 'That link has expired. Please enter your email again.', 'INVALID_REPORT_TOKEN');
  }
};

// Points at a frontend route (not the API directly) carrying the token as a
// query param — the SPA reads it and POSTs it to POST /reports/magic-link
// itself (useReportAccess's own redemption effect), same as every other
// token-bearing email link in this app resolves through a frontend page
// rather than the API setting a cross-origin cookie via a raw redirect.
export const buildReportMagicLinkUrl = (reportAccessId: string): string => {
  const token = signReportSessionToken(reportAccessId);
  return `${env.FRONTEND_ORIGIN}/2026/reports?magicToken=${encodeURIComponent(token)}`;
};
