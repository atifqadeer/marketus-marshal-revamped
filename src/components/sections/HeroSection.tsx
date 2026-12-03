import {ArrowDown, ArrowRight, ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {Link} from 'react-router-dom';
import {SITE_INFO} from '../../data/siteContent';
import {DigitalGlobeVisual} from '../animations/DigitalGlobeVisual';
import {Parallax} from '../animations/Parallax';
import {TextReveal} from '../animations/TextReveal';
import {ResilientImage} from '../ui/ResilientImage';

export function HeroSection() {
  const scrollToConsultation = () => {
    const el = document.getElementById('consultation');
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#080B1C] pt-24 pb-16 text-white lg:pt-28 lg:pb-24">
      {/* Background Architectural Layer */}
      <div className="pointer-events-none absolute inset-0">
        <Parallax speed={40} className="h-full w-full">
          <ResilientImage
            src="/src/assets/images/hero_doha_agency_1796310762335.jpg"
            alt="Marketus Marshal digital strategy studio overlooking Doha, Qatar skyline"
            loading="eager"
            className="h-full w-full object-cover opacity-28 scale-105"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B1C] via-[#080B1C]/90 to-[#080B1C]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B1C] via-transparent to-[#080B1C]/60" />
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#6D2C91]/24 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#046BD2]/22 blur-[150px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-7">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-slate-300"
          >
            <span className="text-[#60A5FA]">Marketus Marshal</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>Doha, Qatar</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>Serving Businesses Worldwide</span>
          </motion.div>

          <TextReveal
            as="h1"
            text={SITE_INFO.tagline}
            className="font-display text-[clamp(2.35rem,4.6vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
          />

          <motion.p
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {SITE_INFO.heroDescription}
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, delay: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={scrollToConsultation}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#046BD2] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(4,107,210,0.35)] transition-all duration-200 hover:bg-[#045CB4] hover:shadow-[0_14px_34px_rgba(4,107,210,0.48)] active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/[0.1] whitespace-nowrap"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.7, delay: 0.7}}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-400"
          >
            <span>Strategic Marketing Planning</span>
            <span aria-hidden="true">·</span>
            <span>Web &amp; Digital Products</span>
            <span aria-hidden="true">·</span>
            <span>SEO, SEM &amp; PPC</span>
            <span aria-hidden="true">·</span>
            <span>AI Receptionist &amp; Automation</span>
          </motion.div>
        </div>

        {/* Right Visual Anchor: Orbital Global Network + Studio Frame */}
        <motion.div
          initial={{opacity: 0, scale: 0.96}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-white/12 bg-[#101531]/80 p-6 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 text-xs text-slate-300">
              <span className="font-medium text-white">Global Digital Reach</span>
              <span className="font-mono-index text-slate-400">Doha HQ → Worldwide</span>
            </div>

            <div className="py-4">
              <DigitalGlobeVisual />
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-xs">
              <div>
                <p className="text-slate-400">Client Base</p>
                <p className="mt-1 font-display text-sm font-semibold text-white">
                  150+ Businesses Trusted
                </p>
              </div>
              <div>
                <p className="text-slate-400">Core Disciplines</p>
                <p className="mt-1 font-display text-sm font-semibold text-white">
                  Marketing, Web &amp; AI
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#who-we-are"
        aria-label="Scroll to Who We Are"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium tracking-wide text-slate-400 transition-colors hover:text-white md:inline-flex"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{y: [0, 5, 0]}}
          transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </a>
    </section>
  );
}
