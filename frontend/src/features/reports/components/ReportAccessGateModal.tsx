import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import { X, FileLock2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LightField } from '../../../components/ui/LightField';
import { Button } from '../../../components/ui/Button';
import { useToast } from '../../../contexts/ToastContext';
import { getReportErrorMessage } from '../services/reportsErrorMessage';

type FormValues = { email: string; firstName: string };

interface ReportAccessGateModalProps {
  open: boolean;
  onClose: () => void;
  onVerified: () => void;
  register: (email: string, firstName: string) => Promise<void>;
}

// Single-step email gate for the Reports Library — overlay structure copied
// from SessionRsvpModal.tsx. Submitting name + email grants access on this
// same request (reports.controller.ts's register) — no second "enter your
// code" step; a welcome email goes out afterward with a magic link back in
// for other devices, never a requirement on this one (see
// ReportAccess.model.ts's own comment on why this replaced the earlier
// two-step access-code flow).
export const ReportAccessGateModal = ({ open, onClose, onVerified, register }: ReportAccessGateModalProps) => {
  const { t } = useTranslation();
  const toast = useToast();
  const [error, setError] = useState<string | null>(null);

  const schema = z.object({
    email: z.string().trim().toLowerCase().email(t('reportsGate.emailInvalid', 'Enter a valid email')),
    firstName: z.string().trim().min(1, t('reportsGate.firstNameRequired', 'Enter your first name')),
  });

  const form = useForm<FormValues>({ resolver: zodResolver(schema) });

  const reset = () => {
    setError(null);
    form.reset();
  };

  const close = () => {
    onClose();
    setTimeout(reset, 200);
  };

  const onSubmit = async (values: FormValues) => {
    setError(null);
    try {
      await register(values.email, values.firstName);
      onVerified();
      reset();
    } catch (err) {
      const message = getReportErrorMessage(err, t('reportsGate.genericError', "That didn't work. Please try again."));
      setError(message);
      toast('error', message);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              onClick={close}
              aria-label={t('common.close', 'Close')}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-slate-400 hover:bg-offwhite hover:text-navy"
            >
              <X size={18} />
            </button>

            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-orange/10 text-orange">
              <FileLock2 size={20} />
            </span>

            <h3 className="mt-3.5 font-compendium-serif text-lg font-bold text-compendium-ink">
              {t('reportsGate.requestTitle', 'Download this report')}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {t(
                'reportsGate.requestIntro',
                "Enter your name and email to get instant access to the Reports Library. We'll also email you a link to jump back in from any other device, any time — no need to re-enter your details there either."
              )}
            </p>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
              <LightField
                label={t('reportsGate.firstNameLabel', 'First name')}
                error={form.formState.errors.firstName?.message}
                {...form.register('firstName')}
              />
              <LightField
                label={t('reportsGate.emailLabel', 'Email')}
                type="email"
                error={form.formState.errors.email?.message}
                {...form.register('email')}
              />
              {error && <p className="text-sm text-danger">{error}</p>}
              <Button type="submit" variant="primary" loading={form.formState.isSubmitting} className="!w-full">
                {t('reportsGate.getAccess', 'Get access')}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
