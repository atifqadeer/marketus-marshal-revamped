import {zodResolver} from '@hookform/resolvers/zod';
import {AlertCircle, ArrowUpRight, CheckCircle2, Clock, Globe, Loader2, Mail, MapPin} from 'lucide-react';
import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {SITE_INFO} from '../../data/siteContent';
import {ScrollReveal} from '../animations/ScrollReveal';
import {TextReveal} from '../animations/TextReveal';

const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  businessName: z.string().trim().min(2, 'Please enter your business name.'),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  availabilityDate: z.string().trim().min(1, 'Please select a date of availability.'),
  availabilityTime: z.string().trim().min(1, 'Please select a time of availability.'),
  details: z.string().trim().min(5, 'Please describe your business details or requirements.'),
  website_hp: z.string().max(0).optional(),
});

type ConsultationValues = z.infer<typeof consultationSchema>;

export function ConsultationSection() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      name: '',
      businessName: '',
      phone: '',
      email: '',
      availabilityDate: '',
      availabilityTime: '',
      details: '',
      website_hp: '',
    },
  });

  const onSubmit = async (values: ConsultationValues) => {
    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {ok?: boolean; message?: string; error?: string};

      if (!response.ok || !data.ok) {
        setStatus('error');
        setServerMessage(data.error || 'Could not submit your booking request. Please try again.');
        return;
      }

      setStatus('success');
      setServerMessage(
        data.message ||
          'Your 20-minute free consultation call request has been submitted successfully.',
      );
      reset();
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error submitting consultation request. Please email connect@marketusmarshal.com directly.',
      );
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const inputBase =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#046BD2] focus:outline-none focus:ring-2 focus:ring-[#046BD2]/20 transition-colors';

  return (
    <section id="consultation" className="bg-[#F4F7FB] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Guidance Column */}
          <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
              Free Discovery Session
            </p>

            <TextReveal
              as="h2"
              text={SITE_INFO.consultationHeading}
              triggerOnScroll
              className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl"
            />

            <p className="text-base leading-relaxed text-slate-600">
              {SITE_INFO.consultationSubcopy}
            </p>

            <div className="space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#046BD2]" />
                <div>
                  <p className="font-display font-semibold text-slate-900">20-Minute Focused Review</p>
                  <p className="text-slate-600">
                    Walk through your website, marketing channels, or automation needs with a senior strategist.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#046BD2]" />
                <div>
                  <p className="font-display font-semibold text-slate-900">Doha HQ · Worldwide Delivery</p>
                  <p className="text-slate-600">{SITE_INFO.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#046BD2]" />
                <div>
                  <p className="font-display font-semibold text-slate-900">Direct Inquiries</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="inline-flex items-center gap-1.5 text-[#046BD2] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Form Column */}
          <ScrollReveal variant="fade-left" className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)] sm:p-9">
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  {...register('website_hp')}
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cons-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Name *
                    </label>
                    <input
                      id="cons-name"
                      type="text"
                      placeholder="Your full name"
                      className={inputBase}
                      {...register('name')}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-600" role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cons-business"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Business Name *
                    </label>
                    <input
                      id="cons-business"
                      type="text"
                      placeholder="Company or brand name"
                      className={inputBase}
                      {...register('businessName')}
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs text-rose-600" role="alert">
                        {errors.businessName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cons-phone"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="cons-phone"
                      type="tel"
                      placeholder="+974 / international phone"
                      className={inputBase}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-600" role="alert">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cons-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Email *
                    </label>
                    <input
                      id="cons-email"
                      type="email"
                      placeholder="you@company.com"
                      className={inputBase}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-600" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cons-date"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Date of Availability *
                    </label>
                    <input
                      id="cons-date"
                      type="date"
                      min={todayIso}
                      className={inputBase}
                      {...register('availabilityDate')}
                    />
                    {errors.availabilityDate && (
                      <p className="mt-1 text-xs text-rose-600" role="alert">
                        {errors.availabilityDate.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cons-time"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Time of Availability *
                    </label>
                    <input
                      id="cons-time"
                      type="time"
                      className={inputBase}
                      {...register('availabilityTime')}
                    />
                    {errors.availabilityTime && (
                      <p className="mt-1 text-xs text-rose-600" role="alert">
                        {errors.availabilityTime.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cons-details"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Business Details or Custom Requirements *
                  </label>
                  <textarea
                    id="cons-details"
                    rows={4}
                    placeholder="Share your goals, target markets, or services of interest (e.g., Web Solutions, SEO, PPC, AI Receptionist)..."
                    className={inputBase}
                    {...register('details')}
                  />
                  {errors.details && (
                    <p className="mt-1 text-xs text-rose-600" role="alert">
                      {errors.details.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#046BD2] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#045CB4] disabled:opacity-60 cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      Book Free Consultation Call
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <div
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                    role="status"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{serverMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
                    role="alert"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    <span>{serverMessage}</span>
                  </div>
                )}
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
