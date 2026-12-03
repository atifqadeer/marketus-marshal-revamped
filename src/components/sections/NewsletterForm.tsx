import {zodResolver} from '@hookform/resolvers/zod';
import {AlertCircle, ArrowRight, CheckCircle2, Loader2} from 'lucide-react';
import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {z} from 'zod';

const newsletterSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  website_hp: z.string().max(0).optional(),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

interface NewsletterFormProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function NewsletterForm({variant = 'dark', compact = false}: NewsletterFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {name: '', email: '', website_hp: ''},
  });

  const onSubmit = async (values: NewsletterValues) => {
    setStatus('submitting');
    setServerMessage('');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {ok?: boolean; message?: string; error?: string};
      if (!response.ok || !data.ok) {
        setStatus('error');
        setServerMessage(data.error || 'Could not complete your subscription. Please try again.');
        return;
      }
      setStatus('success');
      setServerMessage(data.message || 'Subscribed successfully.');
      reset();
    } catch {
      setStatus('error');
      setServerMessage('Network error while subscribing. Please try again.');
    }
  };

  const inputClasses =
    variant === 'dark'
      ? 'w-full rounded-lg border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#046BD2]/40 transition-colors'
      : 'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#046BD2] focus:outline-none focus:ring-2 focus:ring-[#046BD2]/20 transition-colors';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
      {/* Honeypot anti-spam trap */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('website_hp')}
      />

      <div className={compact ? 'space-y-2.5' : 'grid grid-cols-1 gap-3 sm:grid-cols-2'}>
        <div>
          <label className="sr-only" htmlFor={`nl-name-${variant}-${compact}`}>
            Name
          </label>
          <input
            id={`nl-name-${variant}-${compact}`}
            type="text"
            placeholder="Name"
            aria-invalid={Boolean(errors.name)}
            className={inputClasses}
            {...register('name')}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-400" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="sr-only" htmlFor={`nl-email-${variant}-${compact}`}>
            Email
          </label>
          <input
            id={`nl-email-${variant}-${compact}`}
            type="email"
            placeholder="Email"
            aria-invalid={Boolean(errors.email)}
            className={inputClasses}
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-400" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#046BD2] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#045CB4] disabled:opacity-60 cursor-pointer"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing Up...
          </>
        ) : (
          <>
            Sign Up
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>

      {status === 'success' && (
        <div
          className="flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
          role="status"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <span>{serverMessage}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{serverMessage}</span>
        </div>
      )}
    </form>
  );
}
