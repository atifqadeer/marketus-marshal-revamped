import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {FEATURED_WORK} from '../../data/clients';
import {ScrollReveal} from '../animations/ScrollReveal';
import {TextReveal} from '../animations/TextReveal';
import {ResilientImage} from '../ui/ResilientImage';

export function FeaturedWorkSection() {
  return (
    <section className="bg-[#080B1C] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#60A5FA]">
              Featured Digital Work
            </p>
            <TextReveal
              as="h2"
              text="Selected Brand & Digital Capabilities in Action"
              triggerOnScroll
              className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Showcasing real client engagements across web engineering, brand positioning, e-commerce performance, and multimedia production.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {FEATURED_WORK.map((work, idx) => (
            <ScrollReveal key={work.id} variant="clip-reveal" delay={idx * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#101531] transition-colors duration-300 hover:border-[#60A5FA]/45">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0D1128]">
                  <ResilientImage
                    src={work.image}
                    alt={`${work.client} — ${work.title}`}
                    fallbackLabel={work.client}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101531] via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2 shadow-md">
                    <img
                      src={work.clientLogo}
                      alt={work.client}
                      className="h-7 w-7 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-display text-xs font-bold text-[#1E2265]">
                      {work.client}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#60A5FA]">{work.category}</p>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {work.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">{work.summary}</p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <Link
                      to={`/services/${work.serviceSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#60A5FA]"
                    >
                      Explore Related Service
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
