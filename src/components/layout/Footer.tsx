import {Globe, Mail, MapPin} from 'lucide-react';
import {Link} from 'react-router-dom';
import {FOOTER_COMPANY_LINKS, FOOTER_LEGAL_LINKS, FOOTER_SERVICE_LINKS} from '../../data/navigation';
import {SITE_INFO} from '../../data/siteContent';
import {NewsletterForm} from '../sections/NewsletterForm';

function SocialGlyph({id}: {id: string}) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.4" cy="6.6" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.5 8.5A1.75 1.75 0 1 1 6.5 5a1.75 1.75 0 0 1 0 3.5zM5 10h3v9H5v-9zm5 0h2.9v1.3h.04c.4-.76 1.4-1.56 2.88-1.56C18.9 9.74 19.5 11.7 19.5 14.3V19h-3v-4.2c0-1-.02-2.3-1.4-2.3-1.4 0-1.62 1.1-1.62 2.23V19h-3v-9z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M16.6 5.8A4.8 4.8 0 0 1 15 2.5h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.2a5.7 5.7 0 1 0 4.9 5.7V8.7a7.8 7.8 0 0 0 4.5 1.4V7a4.7 4.7 0 0 1-2.9-1.2z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3.5c-2.6 0-4.4 1.8-4.4 4.5 0 .9.1 1.8.2 2.6-.7.2-1.4.4-1.8.8-.3.3-.2.9.4 1.1.8.2 1.4.5 1.4 1.1 0 1.2-1.7 2.4-3.3 2.9-.5.2-.6.8-.1 1.1 1.2.6 2.4.8 3.6.9.4.5.8 1.4 2.1 1.4.8 0 1.3-.3 1.9-.3.6 0 1.1.3 1.9.3 1.3 0 1.7-.9 2.1-1.4 1.2-.1 2.4-.3 3.6-.9.5-.3.4-.9-.1-1.1-1.6-.5-3.3-1.7-3.3-2.9 0-.6.6-.9 1.4-1.1.6-.2.7-.8.4-1.1-.4-.4-1.1-.6-1.8-.8.1-.8.2-1.7.2-2.6 0-2.7-1.8-4.5-4.4-4.5z" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#080B1C] text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#046BD2]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-0 h-80 w-80 rounded-full bg-[#6D2C91]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#046BD2]/14 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src="/assets/brand/logo-alt.png"
                  alt="Marketus Marshal"
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {SITE_INFO.brandName}
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE_INFO.brandName}, {SITE_INFO.tagline.charAt(0).toLowerCase() + SITE_INFO.tagline.slice(1)}.
            </p>

            <div className="space-y-2.5 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>{SITE_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>Worldwide Digital Delivery</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-slate-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-[#60A5FA]"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              {SITE_INFO.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Marketus Marshal on ${social.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:border-[#60A5FA]/50 hover:bg-[#046BD2]/20 hover:text-white"
                >
                  <SocialGlyph id={social.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Newsletter
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              {SITE_INFO.newsletterHeadline}
            </p>
            <NewsletterForm variant="dark" compact />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{SITE_INFO.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
