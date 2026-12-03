import {ArrowUpRight, Globe, Mail, MapPin} from 'lucide-react';
import {Link} from 'react-router-dom';
import {ScrollReveal} from '../components/animations/ScrollReveal';
import {TextReveal} from '../components/animations/TextReveal';
import {Footer} from '../components/layout/Footer';
import {Navbar} from '../components/layout/Navbar';
import {ClientShowcaseSection} from '../components/sections/ClientShowcaseSection';
import {ConsultationSection} from '../components/sections/ConsultationSection';
import {WhyChooseUsSection} from '../components/sections/WhyChooseUsSection';
import {SeoHead} from '../components/seo/SeoHead';
import {ResilientImage} from '../components/ui/ResilientImage';
import {IMPRESSIVE_OUTCOMES, SITE_INFO} from '../data/siteContent';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <SeoHead
        title="About Us — Marketus Marshal | Doha, Qatar & Worldwide"
        description="Learn about Marketus Marshal, a forward-thinking digital marketing, web solutions, and AI automation agency based in Doha, Qatar serving clients worldwide."
      />
      <Navbar darkHero />

      <main>
        {/* Dark Editorial Page Header */}
        <section className="relative overflow-hidden bg-[#080B1C] pt-32 pb-20 text-white lg:pt-40 lg:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#046BD2]/20 blur-[140px]"
          />
          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#60A5FA]">
                About Marketus Marshal
              </p>
              <TextReveal
                as="h1"
                text="Piloting Brands Through the Modern Digital Landscape"
                className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
              />
              <p className="text-lg leading-relaxed text-slate-300">
                {SITE_INFO.whoWeAreDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Who We Are Narrative + Team Visual */}
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
              <ScrollReveal variant="fade-right" className="lg:col-span-6 space-y-6">
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                  Strategy, Engineering &amp; Automation Under One Roof
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  {SITE_INFO.whoWeAreExtended}
                </p>
                <p className="text-base leading-relaxed text-slate-600">
                  {SITE_INFO.heroDescription}
                </p>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                  <div className="space-y-1">
                    <MapPin className="h-5 w-5 text-[#046BD2]" />
                    <p className="font-display text-sm font-bold text-slate-900">Doha, Qatar</p>
                    <p className="text-xs text-slate-600">Agency Headquarters</p>
                  </div>
                  <div className="space-y-1">
                    <Globe className="h-5 w-5 text-[#046BD2]" />
                    <p className="font-display text-sm font-bold text-slate-900">Worldwide</p>
                    <p className="text-xs text-slate-600">Global Client Delivery</p>
                  </div>
                  <div className="space-y-1">
                    <Mail className="h-5 w-5 text-[#046BD2]" />
                    <p className="font-display text-sm font-bold text-slate-900">Direct Access</p>
                    <p className="text-xs text-slate-600">{SITE_INFO.email}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#046BD2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#045CB4]"
                  >
                    Explore Our Services
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="clip-reveal" className="lg:col-span-6 flex items-center">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <ResilientImage
                    src="/src/assets/images/about_agency_team_1796311389801.jpg"
                    alt="Marketus Marshal team collaborating in Doha"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <WhyChooseUsSection />

        {/* Research & Strategy Methodology */}
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
                Our Methodology
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Built on Research, Positioning &amp; Measurable Execution
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {IMPRESSIVE_OUTCOMES.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
                >
                  <span className="font-mono-index text-xs font-semibold text-[#046BD2]">
                    {item.number}.
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ClientShowcaseSection />
        <ConsultationSection />
      </main>

      <Footer />
    </div>
  );
}
