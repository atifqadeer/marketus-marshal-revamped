import {zodResolver} from '@hookform/resolvers/zod';
import {AlertCircle, ArrowUpRight, CheckCircle2, Globe, Loader2, Mail, MapPin} from 'lucide-react';
import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {ScrollReveal} from '../components/animations/ScrollReveal';
import {TextReveal} from '../components/animations/TextReveal';
import {Footer} from '../components/layout/Footer';
import {Navbar} from '../components/layout/Navbar';
import {ConsultationSection} from '../components/sections/ConsultationSection';
import {SeoHead} from '../components/seo/SeoHead';
import {SITE_INFO} from '../data/siteContent';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  company: z.string().trim().optional(),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(2, 'Please enter a subject.'),
  message: z.string().trim().min(10, 'Please enter a message of at least 10 characters.'),
  website_hp: z.string().max(0).optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      company: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
      website_hp: '',
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {ok?: boolean; message?: string; error?: string};

      if (!response.ok || !data.ok) {
        setStatus('error');
        setServerMessage(data.error || 'Unable to send message right now.');
        return;
      }

      setStatus('success');
      setServerMessage(data.message || 'Your message has been sent.');
      reset();
    } catch {
      setStatus('error');
      setServerMessage('Network error while sending message. Please email connect@marketusmarshal.com.');
    }
  };

  const inputBase =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#046BD2] focus:outline-none focus:ring-2 focus:ring-[#046BD2]/20 transition-colors';

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <SeoHead
        title="Contact Us — Marketus Marshal | Doha, Qatar"
        description="Contact Marketus Marshal in Doha, Qatar for digital marketing, web solutions, SEO, PPC, and AI automation inquiries worldwide."
      />
      <Navbar darkHero />

      <main>
        <section className="relative overflow-hidden bg-[#080B1C] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-[#046BD2]/20 blur-[130px]"
          />
          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#60A5FA]">
                Contact Us
              </p>
              <TextReveal
                as="h1"
                text="Start the Conversation with Marketus Marshal"
                className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              />
              <p className="text-lg leading-relaxed text-slate-300">
                {SITE_INFO.location} Reach our strategy and engineering desk directly.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Contact Channels */}
              <ScrollReveal variant="fade-right" className="lg:col-span-5 space-y-8">
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Direct Channels
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Connect with our Doha team for project scoping, ongoing retainers, or technical partnerships worldwide.
                  </p>
                </div>

                <div className="space-y-5 border-t border-slate-200 pt-6 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#046BD2]" />
                    <div>
                      <p className="font-display font-semibold text-slate-900">Location</p>
                      <p className="text-slate-600">Doha, Qatar</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#046BD2]" />
                    <div>
                      <p className="font-display font-semibold text-slate-900">Service Coverage</p>
                      <p className="text-slate-600">Providing digital services worldwide</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#046BD2]" />
                    <div>
                      <p className="font-display font-semibold text-slate-900">Email</p>
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="font-medium text-[#046BD2] hover:underline"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <p className="mb-3 font-display text-sm font-semibold text-slate-900">
                    Official Social Channels
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {SITE_INFO.socialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F7FB] px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#046BD2] hover:text-[#046BD2]"
                      >
                        {social.name}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Contact Message Form */}
              <ScrollReveal variant="fade-left" className="lg:col-span-7">
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-9">
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Share your inquiry and our team will reply promptly.
                  </p>

                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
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
                        <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Name *
                        </label>
                        <input id="c-name" type="text" placeholder="Your name" className={inputBase} {...register('name')} />
                        {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="c-company" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Company
                        </label>
                        <input id="c-company" type="text" placeholder="Company name" className={inputBase} {...register('company')} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Phone *
                        </label>
                        <input id="c-phone" type="tel" placeholder="+974 / international phone" className={inputBase} {...register('phone')} />
                        {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Email *
                        </label>
                        <input id="c-email" type="email" placeholder="you@company.com" className={inputBase} {...register('email')} />
                        {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-subject" className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Subject *
                      </label>
                      <input id="c-subject" type="text" placeholder="How can we help?" className={inputBase} {...register('subject')} />
                      {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Message *
                      </label>
                      <textarea id="c-message" rows={4} placeholder="Tell us about your project..." className={inputBase} {...register('message')} />
                      {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#046BD2] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#045CB4] disabled:opacity-60 cursor-pointer"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    {status === 'success' && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900" role="status">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                        <span>{serverMessage}</span>
                      </div>
                    )}

                    {status === 'error' && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900" role="alert">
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

        <ConsultationSection />
      </main>

      <Footer />
    </div>
  );
}
