import { Router } from 'express';
import * as innovationShowcaseEntryController from '../../controllers/innovationShowcaseEntry.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { showcaseCardReadLimiter } from '../../middlewares/rateLimiter.middleware.js';
import { showcaseCardParamsSchema } from '../../validations/innovationShowcaseEntry.validation.js';

const router = Router();

router.get('/', innovationShowcaseEntryController.list);
router.get('/showcase/:token', showcaseCardReadLimiter, validate(showcaseCardParamsSchema), innovationShowcaseEntryController.getShowcaseCard);

export default router;
