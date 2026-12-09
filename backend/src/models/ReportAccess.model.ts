import { Schema, model, type InferSchemaType } from 'mongoose';

// Gate for the public Reports Library (55 session reports/briefs/papers from
// the Summit). Deliberately NOT a verify-before-access flow (that was this
// model's original shape, with accessCode/accessCodeExpiresAt fields — see
// git history) — submitting email+firstName grants access on that same
// request, same reasoning delegate.controller.ts's own login() gives for why
// it dropped its own request-code/verify-code flow: the friction of a
// round-trip through email was stopping people from bothering to finish.
// `emailVerifiedAt` is the resulting compromise — access is never gated on
// it, but it gives the admin a real signal of which emails are demonstrably
// reachable (the visitor actually opened the welcome email and clicked back
// in) versus merely self-reported, for anything that needs a genuinely
// certified list rather than just a complete one.
const reportAccessSchema = new Schema(
  {
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    firstName: { type: String, required: true, trim: true },
    // Set the first time this email's magic link (reportAccess.service.ts's
    // buildReportMagicLink) is actually clicked — null until then. Checking
    // this is optional everywhere; it's read-only signal, never enforced.
    emailVerifiedAt: { type: Date },
  },
  { timestamps: true }
);

export type ReportAccessDoc = InferSchemaType<typeof reportAccessSchema>;
export const ReportAccess = model('ReportAccess', reportAccessSchema);
