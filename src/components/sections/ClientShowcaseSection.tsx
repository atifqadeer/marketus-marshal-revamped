import {CLIENT_LOGOS} from '../../data/clients';
import {SITE_INFO} from '../../data/siteContent';
import {ScrollReveal} from '../animations/ScrollReveal';

export function ClientShowcaseSection() {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="border-y border-slate-200/80 bg-[#F4F7FB] py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
                Client Roster
              </p>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-slate-900 sm:text-3xl">
                Clients Who Believe in Us
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              {SITE_INFO.trustedHeadline}. Partnering across aviation, finance, e-commerce, hospitality, and technology.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Continuous Horizontal Carousel */}
      <div className="relative mt-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F4F7FB] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F4F7FB] to-transparent sm:w-28"
        />

        <div className="animate-marquee items-center gap-6 px-4">
          {repeatedLogos.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              title={client.name}
              className="group flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white px-5 py-3 transition-all duration-300 hover:border-[#046BD2]/40 hover:shadow-md"
            >
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="max-h-14 w-auto object-contain grayscale opacity-75 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
