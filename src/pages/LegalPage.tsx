import {Link} from 'react-router-dom';
import {Footer} from '../components/layout/Footer';
import {Navbar} from '../components/layout/Navbar';
import {SeoHead} from '../components/seo/SeoHead';
import {COOKIE_POLICY, type LegalDocument, PRIVACY_POLICY, TERMS_OF_SERVICE} from '../data/legal';
import {FOOTER_LEGAL_LINKS} from '../data/navigation';
import {SITE_INFO} from '../data/siteContent';

type LegalType = 'privacy' | 'terms' | 'cookie';

const DOC_MAP: Record<LegalType, LegalDocument> = {
  privacy: PRIVACY_POLICY,
  terms: TERMS_OF_SERVICE,
  cookie: COOKIE_POLICY,
};

interface LegalPageProps {
  type: LegalType;
}

export function LegalPage({type}: LegalPageProps) {
  const doc = DOC_MAP[type];

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <SeoHead
        title={`${doc.title} — Marketus Marshal`}
        description={`${doc.title} for Marketus Marshal (${SITE_INFO.legalEntityName}) — ${SITE_INFO.location}`}
      />
      <Navbar />

      <main className="pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
            {FOOTER_LEGAL_LINKS.map((link, idx) => (
              <span key={link.to} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <Link to={link.to} className="hover:text-[#046BD2]">
                  {link.label}
                </Link>
              </span>
            ))}
          </div>

          <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-12">
            <header className="border-b border-slate-200 pb-8">
              <p className="text-xs font-semibold tracking-wider text-[#046BD2]">
                Legal Documentation
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {doc.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{doc.intro}</p>
            </header>

            <div className="mt-8 space-y-8">
              {doc.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      {p}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <footer className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
              For questions regarding this policy, please contact{' '}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-semibold text-[#046BD2] hover:underline"
              >
                {SITE_INFO.email}
              </a>
              .
            </footer>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
