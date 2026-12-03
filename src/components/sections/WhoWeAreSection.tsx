import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {SITE_INFO} from '../../data/siteContent';
import {ScrollReveal} from '../animations/ScrollReveal';
import {TextReveal} from '../animations/TextReveal';
import {ResilientImage} from '../ui/ResilientImage';

export function WhoWeAreSection() {
  return (
    <section id="who-we-are" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <ScrollReveal variant="clip-reveal" className="lg:col-span-6 flex items-center">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
              <ResilientImage
                src="/src/assets/images/about_agency_team_1796311389801.jpg"
                alt="Marketus Marshal digital marketing and technology team collaborating in Doha"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B1C]/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm">
                <img
                  src="/assets/hero/about-visual.png"
                  alt="Marketus Marshal Seal"
                  className="h-9 w-9 object-contain"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs">
                  <p className="font-display font-bold text-[#1E2265]">Marketus Marshal</p>
                  <p className="text-slate-600">Doha, Qatar · Worldwide</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Editorial Narrative */}
          <div className="flex flex-col justify-center lg:col-span-6 space-y-6">
            <ScrollReveal variant="fade-up">
              <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
                About the Agency
              </p>
            </ScrollReveal>

            <TextReveal
              as="h2"
              text={SITE_INFO.whoWeAreHeading}
              triggerOnScroll
              className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-4xl"
            />

            <ScrollReveal variant="fade-up" delay={0.1}>
              <p className="text-lg font-medium leading-relaxed text-[#1E2265]">
                {SITE_INFO.whoWeAreDescription}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.18}>
              <p className="text-base leading-relaxed text-slate-600">
                {SITE_INFO.whoWeAreExtended}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.24}>
              <div className="grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-2">
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Integrated Under One Roof
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Strategy, web engineering, SEO/SEM, paid media, creative production, and AI automation.
                  </p>
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Global Execution
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Built in Doha, Qatar and scaled for regional and international organizations.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.3}>
              <div className="pt-1">
                <Link
                  to="/about-us"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#1E2265] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#046BD2]"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
