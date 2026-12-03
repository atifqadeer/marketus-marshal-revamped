import {Compass, Palette, ShieldCheck, SlidersHorizontal} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {WHY_CHOOSE_US} from '../../data/siteContent';
import {ensureGsapRegistered, gsap, prefersReducedMotion} from '../animations/gsapRegistry';
import {TextReveal} from '../animations/TextReveal';

const PILLAR_ICONS = [Palette, Compass, SlidersHorizontal, ShieldCheck];

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mm-why-connector',
        {scaleX: 0, transformOrigin: 'left center'},
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.mm-why-card',
        {y: 28, opacity: 0},
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#F4F7FB] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
            Why Choose Us
          </p>
          <TextReveal
            as="h2"
            text="Why Choose Marketus Marshal?"
            triggerOnScroll
            className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl"
          />
          <p className="text-base leading-relaxed text-slate-600">
            Four operating principles that guide every digital strategy, website build, and automated workflow we ship.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Desktop Connecting Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-9 hidden h-px bg-slate-300/80 lg:block"
          >
            <div className="mm-why-connector h-full w-full bg-gradient-to-r from-[#6D2C91] via-[#27266B] to-[#046BD2]" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.number}
                  className="mm-why-card group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:border-[#046BD2]/40 hover:shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E2265] text-white transition-colors duration-300 group-hover:bg-[#046BD2]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono-index text-xs font-semibold text-slate-400">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold tracking-tight text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
