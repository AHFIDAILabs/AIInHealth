import type { NextFunction, Request, Response } from 'express';
import { verifyAccessToken } from '../services/token.service.js';
import { User } from '../models/User.model.js';
import { ApiError } from '../utils/ApiError.js';
import { catchAsync } from '../utils/catchAsync.js';

// A valid access token alone isn't enough — it can outlive a staff account
// being deactivated by up to its own 15-minute lifetime (a much smaller
// window than the portal-auth middlewares' multi-week sessions, but the same
// gap in kind: requireRootAdmin already re-checks on every call for exactly
// this reason). A single indexed-by-_id lookup is cheap enough to do on
// every authenticated admin request for that bounded a staff roster.
export const requireAuth = catchAsync(async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
  const token = req.cookies?.access_token as string | undefined;
  if (!token) {
    next(new ApiError(401, 'Authentication required', 'UNAUTHENTICATED'));
    return;
  }
  const payload = verifyAccessToken(token);
  const user = await User.findById(payload.sub).select('isActive').lean();
  if (!user || !user.isActive) {
    next(new ApiError(401, 'Your account has been deactivated. Contact an administrator.', 'UNAUTHENTICATED'));
    return;
  }
  req.user = payload;
  next();
});
