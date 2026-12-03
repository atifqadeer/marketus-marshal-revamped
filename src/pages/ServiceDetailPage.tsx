import {ArrowLeft, ArrowUpRight, CheckCircle2} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import {ScrollReveal} from '../components/animations/ScrollReveal';
import {TextReveal} from '../components/animations/TextReveal';
import {Footer} from '../components/layout/Footer';
import {Navbar} from '../components/layout/Navbar';
import {ConsultationSection} from '../components/sections/ConsultationSection';
import {SeoHead} from '../components/seo/SeoHead';
import {ResilientImage} from '../components/ui/ResilientImage';
import {getServiceBySlug, SERVICES} from '../data/services';

export function ServiceDetailPage() {
  const {slug} = useParams<{slug: string}>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <div className="min-h-screen bg-[#F4F7FB]">
        <SeoHead
          title="Service Not Found — Marketus Marshal"
          description="Explore all digital marketing, web development, and AI automation services offered by Marketus Marshal."
        />
        <Navbar />
        <main className="mx-auto max-w-[900px] px-5 pt-36 pb-24 text-center sm:px-8">
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Service Page Not Found
          </h1>
          <p className="mt-3 text-base text-slate-600">
            The service you requested could not be found. Browse our complete digital service catalog below.
          </p>
          <div className="mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#046BD2] px-6 py-3 text-sm font-semibold text-white hover:bg-[#045CB4]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Services
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <SeoHead
        title={`${service.title} — Marketus Marshal`}
        description={service.description}
      />
      <Navbar darkHero />

      <main>
        {/* Dark Hero */}
        <section className="relative overflow-hidden bg-[#080B1C] pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#046BD2]/22 blur-[140px]"
          />
          <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
            <Link
              to="/services"
              className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Services
            </Link>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3 text-xs font-medium text-[#60A5FA]">
                  <span className="font-mono-index">{service.number}.</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.category}</span>
                </div>
                <TextReveal
                  as="h1"
                  text={service.title}
                  className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
                />
                <p className="max-w-2xl text-lg leading-relaxed text-slate-300">
                  {service.description}
                </p>
                <div className="pt-2">
                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#046BD2] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#045CB4]"
                  >
                    Book a Free Consultation
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#101531]">
                  <ResilientImage
                    src={service.image}
                    alt={service.title}
                    fallbackLabel={service.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities & Deliverables */}
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <ScrollReveal variant="fade-up" className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
                  Overview
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                  How We Deliver {service.title}
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  {service.extendedOverview}
                </p>
              </ScrollReveal>

              <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <ScrollReveal variant="fade-up" delay={0.08}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Core Capabilities
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#046BD2]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal variant="fade-up" delay={0.16}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Key Deliverables
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D2C91]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="border-t border-slate-200 bg-[#F4F7FB] py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Explore More Services
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#046BD2]/45 hover:shadow-md"
                >
                  <div>
                    <span className="font-mono-index text-xs font-semibold text-[#046BD2]">
                      {item.number}.
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900 group-hover:text-[#046BD2]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E2265] group-hover:text-[#046BD2]">
                    Explore Service
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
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
