import type { NextFunction, Request, Response } from 'express';
import { verifyReviewerSessionToken } from '../services/reviewerToken.service.js';
import { Reviewer } from '../models/Reviewer.model.js';
import { ApiError } from '../utils/ApiError.js';

// A valid JWT alone isn't enough — the token can outlive
// `env.REVIEWER_SESSION_TTL_DAYS` (default 60 days) past whatever happened
// to the reviewer since sign-in. Same gap delegate.middleware.ts's
// requireDelegateAuth was fixed for: without this, deactivating a reviewer
// (Reviewer.isActive) only blocks a NEW sign-in, while anyone already signed
// in keeps full portal access — including live abstract assignments and
// their scoring form — for up to 60 days.
export const requireReviewerAuth = async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
  const token = req.cookies?.reviewer_token as string | undefined;
  if (!token) {
    next(new ApiError(401, 'Please sign in to the reviewer portal.', 'UNAUTHENTICATED'));
    return;
  }
  try {
    const { reviewerId } = verifyReviewerSessionToken(token);
    const reviewer = await Reviewer.findById(reviewerId).select('isActive').lean();
    if (!reviewer || !reviewer.isActive) {
      next(new ApiError(401, 'Your reviewer access has been deactivated. Contact the organizing team.', 'UNAUTHENTICATED'));
      return;
    }
    req.reviewer = { reviewerId };
    next();
  } catch (err) {
    next(err);
  }
};
