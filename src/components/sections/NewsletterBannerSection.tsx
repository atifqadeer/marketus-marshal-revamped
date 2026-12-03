import {SITE_INFO} from '../../data/siteContent';
import {ScrollReveal} from '../animations/ScrollReveal';
import {NewsletterForm} from './NewsletterForm';

export function NewsletterBannerSection() {
  return (
    <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal variant="fade-up">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl bg-[#101531] p-7 text-white sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6 space-y-2.5">
              <p className="text-xs font-semibold tracking-wider text-[#60A5FA]">
                Newsletter
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {SITE_INFO.newsletterHeadline}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm variant="dark" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
