import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {CORE_HOME_SERVICES} from '../../data/services';
import {ScrollReveal} from '../animations/ScrollReveal';
import {TextReveal} from '../animations/TextReveal';
import {ResilientImage} from '../ui/ResilientImage';

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
              What We Offer
            </p>
            <TextReveal
              as="h2"
              text="Comprehensive Digital Marketing & Technology Services"
              triggerOnScroll
              className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl"
            />
          </div>
          <div className="max-w-md space-y-3">
            <p className="text-sm leading-relaxed text-slate-600">
              From complete website development, extensive Search Engine Optimisation (SEO), and SEM/PPC campaigns to Snapchat lens creation and automated AI chatbots under one roof.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#046BD2] transition-colors hover:text-[#045CB4]"
            >
              View All Services &amp; Capabilities
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Balanced Asymmetrical Grid (2 + 3 + 3 + 1 full-width spotlight) with 4:3 frame fit */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {CORE_HOME_SERVICES.map((service, idx) => {
            const isTopFeatured = idx === 0 || idx === 1;
            const isSpotlight = idx === 8;

            if (isSpotlight) {
              return (
                <ScrollReveal
                  key={service.id}
                  variant="fade-up"
                  delay={0.08}
                  className="md:col-span-2 lg:col-span-12"
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFC] transition-all duration-300 hover:border-[#046BD2]/50 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)] lg:grid-cols-12"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-200 lg:col-span-5">
                      <ResilientImage
                        src={service.image}
                        alt={service.title}
                        fallbackLabel={service.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B1C]/65 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white">
                        <span className="font-mono-index font-semibold tracking-wide text-white/95">
                          {service.number}.
                        </span>
                        <span className="font-medium text-white/90">{service.category}</span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                      <div className="space-y-3">
                        <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
                          Automated Chatbots &amp; Intelligent Intake
                        </p>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#046BD2]">
                          {service.title}
                        </h3>
                        <p className="text-base leading-relaxed text-slate-600">
                          {service.description}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-500">
                          {service.extendedOverview}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-sm font-semibold text-[#1E2265] group-hover:text-[#046BD2]">
                        <span>Explore Service</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            }

            const spanClass = isTopFeatured ? 'lg:col-span-6' : 'lg:col-span-4';

            return (
              <ScrollReveal
                key={service.id}
                variant="fade-up"
                delay={(idx % 3) * 0.08}
                className={spanClass}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFC] transition-all duration-300 hover:border-[#046BD2]/50 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
                >
                  {/* Exact 4:3 Media Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      fallbackLabel={service.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B1C]/65 via-[#080B1C]/10 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white">
                      <span className="font-mono-index font-semibold tracking-wide text-white/95">
                        {service.number}.
                      </span>
                      <span className="font-medium text-white/90">{service.category}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#046BD2]">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-sm font-semibold text-[#1E2265] group-hover:text-[#046BD2]">
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Dedicated Search & Chatbot Callout Bar */}
        <ScrollReveal variant="fade-up" delay={0.1}>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#046BD2]">
                <span>Search Engine Optimisation (SEO)</span>
                <span aria-hidden="true">·</span>
                <span>Search Engine Marketing (SEM)</span>
                <span aria-hidden="true">·</span>
                <span>Automated Chatbots</span>
              </div>
              <p className="max-w-2xl text-sm text-slate-700">
                Looking specifically for organic search rankings, paid search capture, or 24/7 automated customer intake? Explore our dedicated search and automation playbooks.
              </p>
            </div>
            <Link
              to="/services/seo-sem"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1E2265] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#046BD2] whitespace-nowrap"
            >
              Explore SEO &amp; SEM
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
