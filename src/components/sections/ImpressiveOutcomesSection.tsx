import {BarChart3, Compass, Crosshair, Layers} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import {IMPRESSIVE_OUTCOMES} from '../../data/siteContent';
import {ensureGsapRegistered, prefersReducedMotion, ScrollTrigger} from '../animations/gsapRegistry';
import {TextReveal} from '../animations/TextReveal';
import {ResilientImage} from '../ui/ResilientImage';

const OUTCOME_ICONS = [BarChart3, Layers, Crosshair, Compass];
const OUTCOME_IMAGES = [
  '/src/assets/images/service_ppc_analytics_1796311389154.jpg',
  '/src/assets/images/work_fincorp_strategy_1796310762770.jpg',
  '/src/assets/images/service_social_media_1796311389416.jpg',
  '/src/assets/images/service_ai_automation_1796311388741.jpg',
];

export function ImpressiveOutcomesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !containerRef.current) return;

    const triggers: ScrollTrigger[] = [];
    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => setActiveIndex(idx),
        onEnterBack: () => setActiveIndex(idx),
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const activeItem = IMPRESSIVE_OUTCOMES[activeIndex];
  const ActiveIcon = OUTCOME_ICONS[activeIndex % OUTCOME_ICONS.length];
  const activeImage = OUTCOME_IMAGES[activeIndex % OUTCOME_IMAGES.length];

  return (
    <section ref={containerRef} className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Storytelling Visual */}
          <div className="lg:sticky lg:top-28 lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
                Strategic Intelligence
              </p>
              <TextReveal
                as="h2"
                text="Impressive Outcomes"
                triggerOnScroll
                className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl"
              />
              <p className="text-base leading-relaxed text-slate-600">
                Experience impressive outcomes with our digital services, delivering transformative solutions that drive significant growth, efficiency, and customer satisfaction.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#080B1C] p-6 text-white shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#046BD2]/25 text-[#60A5FA]">
                    <ActiveIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono-index text-[11px] text-[#60A5FA]">
                      Stage {activeItem.number} of 04
                    </p>
                    <p className="font-display text-base font-bold text-white">
                      {activeItem.title}
                    </p>
                  </div>
                </div>
                <span className="hidden text-xs text-slate-400 sm:inline">
                  {activeItem.focusArea}
                </span>
              </div>

              <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#101531]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{opacity: 0, scale: 1.02}}
                    animate={{opacity: 1, scale: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={activeImage}
                      alt={activeItem.title}
                      fallbackLabel={activeItem.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-slate-300">
                <span>{activeItem.description}</span>
                <div className="flex shrink-0 items-center gap-1.5">
                  {IMPRESSIVE_OUTCOMES.map((item, idx) => (
                    <button
                      key={item.number}
                      type="button"
                      aria-label={`Select ${item.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex ? 'w-6 bg-[#60A5FA]' : 'w-2 bg-white/25 hover:bg-white/45'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Scroll-Controlled Breakdown */}
          <div className="lg:col-span-6 space-y-5 lg:pt-8">
            {IMPRESSIVE_OUTCOMES.map((outcome, idx) => {
              const Icon = OUTCOME_ICONS[idx % OUTCOME_ICONS.length];
              const isActive = idx === activeIndex;

              return (
                <button
                  key={outcome.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full rounded-2xl border p-6 text-left transition-all duration-300 cursor-pointer sm:p-8 ${
                    isActive
                      ? 'border-[#046BD2] bg-[#F4F7FB] shadow-[0_14px_34px_rgba(4,107,210,0.08)]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? 'bg-[#046BD2] text-white'
                            : 'bg-slate-100 text-[#1E2265]'
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-slate-500">{outcome.focusArea}</p>
                        <h3 className="font-display text-xl font-bold text-slate-900">
                          {outcome.number}. {outcome.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {outcome.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
