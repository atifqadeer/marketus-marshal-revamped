import {ArrowUpRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {ScrollReveal} from '../components/animations/ScrollReveal';
import {TextReveal} from '../components/animations/TextReveal';
import {Footer} from '../components/layout/Footer';
import {Navbar} from '../components/layout/Navbar';
import {ConsultationSection} from '../components/sections/ConsultationSection';
import {SeoHead} from '../components/seo/SeoHead';
import {ResilientImage} from '../components/ui/ResilientImage';
import {SERVICES} from '../data/services';

const FILTER_GROUPS = [
  {id: 'all', label: 'All Services'},
  {id: 'marketing', label: 'Marketing & Search'},
  {id: 'web', label: 'Web & Product'},
  {id: 'media', label: 'Content & AR'},
  {id: 'ai', label: 'AI & Automation'},
] as const;

type FilterGroupId = (typeof FILTER_GROUPS)[number]['id'];

function matchesFilter(slug: string, filter: FilterGroupId): boolean {
  if (filter === 'all') return true;
  if (filter === 'marketing') {
    return [
      'strategic-marketing-planning',
      'ppc-pay-per-click',
      'social-media-marketing',
      'seo-sem',
    ].includes(slug);
  }
  if (filter === 'web') {
    return ['web-solutions', 'digital-product-solutions'].includes(slug);
  }
  if (filter === 'media') {
    return ['content-creation', 'voice-over', 'snapchat-lenses-creation'].includes(slug);
  }
  if (filter === 'ai') {
    return slug === 'ai-receptionist-automation';
  }
  return true;
}

export function ServicesPage() {
  const [filter, setFilter] = useState<FilterGroupId>('all');

  const filteredServices = useMemo(
    () => SERVICES.filter((service) => matchesFilter(service.slug, filter)),
    [filter],
  );

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <SeoHead
        title="Services — Marketus Marshal | Digital Marketing, Web & AI Solutions"
        description="Explore Marketus Marshal services: Strategic Marketing Planning, Web Solutions, PPC, Social Media Marketing, SEO/SEM, Digital Products, Content Creation, Voice Over, Snapchat Lenses, and AI Automation."
      />
      <Navbar darkHero />

      <main>
        <section className="relative overflow-hidden bg-[#080B1C] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#6D2C91]/25 blur-[130px]"
          />
          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#60A5FA]">
                Services Suite
              </p>
              <TextReveal
                as="h1"
                text="Integrated Digital Capabilities Under One Roof"
                className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              />
              <p className="text-lg leading-relaxed text-slate-300">
                From Strategic Marketing Planning, Web Solutions, SEO, and SEM to Snapchat Lenses Creation and 24/7 AI Receptionist Automation.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            {/* Interactive Filter Tabs */}
            <div className="mb-10 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 w-fit">
              {FILTER_GROUPS.map((group) => {
                const active = filter === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setFilter(group.id)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#1E2265] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service, idx) => (
                <ScrollReveal key={service.id} variant="fade-up" delay={(idx % 3) * 0.06}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-[#046BD2]/50 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <ResilientImage
                        src={service.image}
                        alt={service.title}
                        fallbackLabel={service.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B1C]/65 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white">
                        <span className="font-mono-index font-semibold">{service.number}.</span>
                        <span>{service.category}</span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div className="space-y-3">
                        <h2 className="font-display text-xl font-bold text-slate-900 group-hover:text-[#046BD2]">
                          {service.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-[#1E2265] group-hover:text-[#046BD2]">
                        <span>View Service Details</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <ConsultationSection />
      </main>

      <Footer />
    </div>
  );
}
