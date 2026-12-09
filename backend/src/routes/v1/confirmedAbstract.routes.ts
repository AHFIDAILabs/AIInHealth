import { Router } from 'express';
import * as confirmedAbstractController from '../../controllers/confirmedAbstract.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { presentingCardReadLimiter } from '../../middlewares/rateLimiter.middleware.js';
import { presentingCardParamsSchema } from '../../validations/confirmedAbstract.validation.js';

const router = Router();

router.get('/', confirmedAbstractController.list);
// "I will be presenting" DP card — public magic link, no portal login exists
// for presenters. See confirmedAbstract.controller.ts's getPresentingCard.
router.get('/presenting/:token', presentingCardReadLimiter, validate(presentingCardParamsSchema), confirmedAbstractController.getPresentingCard);

export default router;
