import { Router } from 'express';
import * as scholarshipApplicationController from '../../controllers/scholarshipApplication.controller.js';
import * as scholarshipSettingsController from '../../controllers/scholarshipSettings.controller.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { scholarshipLimiter, scholarshipUploadLimiter, rsvpRedeemLimiter } from '../../middlewares/rateLimiter.middleware.js';
import { uploadDocument } from '../../middlewares/upload.middleware.js';
import { submitScholarshipApplicationSchema, scholarshipRsvpParamsSchema } from '../../validations/scholarshipApplication.validation.js';

const router = Router();

router.get('/applications-status', scholarshipSettingsController.status);
router.post('/', scholarshipLimiter, validate(submitScholarshipApplicationSchema), scholarshipApplicationController.submit);
router.post('/upload-document', scholarshipUploadLimiter, uploadDocument, scholarshipApplicationController.uploadSupportingDocument);
// Same rsvpRedeemLimiter as masterclass.routes.ts/registration.routes.ts's
// own /rsvp/:token — this one actually mints a real AccessCode with no
// admin review step, so it's the least-affordable of the three to leave
// unthrottled, not the most.
router.post('/rsvp/:token', rsvpRedeemLimiter, validate(scholarshipRsvpParamsSchema), scholarshipApplicationController.rsvp);

export default router;
