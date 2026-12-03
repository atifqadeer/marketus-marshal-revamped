import {ChevronLeft, ChevronRight, Quote} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {TESTIMONIALS} from '../../data/testimonials';
import {ScrollReveal} from '../animations/ScrollReveal';
import {ResilientImage} from '../ui/ResilientImage';

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActive((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#080B1C] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#60A5FA]">
                Client Voices
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                Testimonials
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono-index text-xs text-slate-400">
                0{active + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#60A5FA] hover:bg-[#046BD2]/20 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#60A5FA] hover:bg-[#046BD2]/20 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Active Quote Display */}
          <div className="lg:col-span-8">
            <div className="relative min-h-[260px] rounded-2xl border border-white/12 bg-[#101531] p-7 sm:p-10">
              <Quote className="mb-5 h-8 w-8 text-[#60A5FA]/75" strokeWidth={1.5} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -12}}
                  transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                  className="space-y-7"
                >
                  <blockquote className="font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
                    “{current.quote}”
                  </blockquote>

                  <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                    <div className="h-14 w-14 overflow-hidden rounded-full border border-white/20 bg-slate-800">
                      <ResilientImage
                        src={current.image}
                        alt={current.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-white">{current.name}</p>
                      <p className="text-sm text-slate-400">{current.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Client Selector Roster */}
          <div className="lg:col-span-4 space-y-2.5">
            {TESTIMONIALS.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#60A5FA] bg-[#1A1E5A]/70 text-white'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/15 bg-slate-800">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-slate-400">{item.role}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
