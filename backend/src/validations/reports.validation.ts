import { z } from 'zod';

export const registerReportAccessSchema = z.object({
  body: z.object({
    email: z.string().trim().toLowerCase().email('Enter a valid email'),
    firstName: z.string().trim().min(1, 'Enter your first name').max(100),
    formMeta: z.string().max(0).optional(), // honeypot — mirrors newsletter.validation.ts
  }),
});
export type RegisterReportAccessInput = z.infer<typeof registerReportAccessSchema>['body'];

export const redeemReportMagicLinkSchema = z.object({
  body: z.object({
    token: z.string().trim().min(1, 'token is required'),
  }),
});
export type RedeemReportMagicLinkInput = z.infer<typeof redeemReportMagicLinkSchema>['body'];

export const viewReportSchema = z.object({
  body: z.object({
    reportId: z.string().trim().min(1, 'reportId is required'),
  }),
});
export type ViewReportInput = z.infer<typeof viewReportSchema>['body'];

export const listReportAccessEventsQuerySchema = z.object({
  action: z.enum(['view', 'download']).optional(),
  reportId: z.string().trim().max(200).optional(),
  q: z.string().trim().max(200).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
export type ListReportAccessEventsQuery = z.infer<typeof listReportAccessEventsQuerySchema>;
