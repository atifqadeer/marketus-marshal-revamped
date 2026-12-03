import {ArrowUpRight, ChevronDown, Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {SERVICES} from '../../data/services';

interface NavbarProps {
  darkHero?: boolean;
}

export function Navbar({darkHero = false}: NavbarProps) {
  const {pathname} = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const useLightText = darkHero && !scrolled && !mobileOpen;

  const handleOpenDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setServicesOpen(true);
  };

  const handleCloseDropdown = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  const handleGetStarted = () => {
    setMobileOpen(false);
    if (pathname === '/') {
      const target = document.getElementById('consultation');
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    navigate('/#consultation');
  };

  const isActive = (targetPath: string) => {
    if (targetPath === '/') return pathname === '/';
    return pathname.startsWith(targetPath);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useLightText
          ? 'bg-transparent border-b border-white/10'
          : 'bg-white/92 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Lockup */}
        <Link
          to="/"
          className={`flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#046BD2] rounded-md ${
            useLightText ? 'text-white' : 'text-[#1E2265]'
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1 shadow-sm ring-1 ring-slate-900/5">
            <img
              src="/assets/brand/logo-alt.png"
              alt="Marketus Marshal"
              className="h-full w-full object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display text-[17px] font-bold tracking-[-0.02em] whitespace-nowrap">
            Marketus Marshal
          </span>
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          <Link
            to="/"
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              useLightText
                ? isActive('/')
                  ? 'text-white'
                  : 'text-slate-200 hover:text-white'
                : isActive('/')
                  ? 'text-[#046BD2]'
                  : 'text-slate-700 hover:text-[#1E2265]'
            }`}
          >
            Home
            {isActive('/') && (
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                  useLightText ? 'bg-[#60A5FA]' : 'bg-[#046BD2]'
                }`}
              />
            )}
          </Link>

          <Link
            to="/about-us"
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              useLightText
                ? isActive('/about')
                  ? 'text-white'
                  : 'text-slate-200 hover:text-white'
                : isActive('/about')
                  ? 'text-[#046BD2]'
                  : 'text-slate-700 hover:text-[#1E2265]'
            }`}
          >
            About Us
            {isActive('/about') && (
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                  useLightText ? 'bg-[#60A5FA]' : 'bg-[#046BD2]'
                }`}
              />
            )}
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleOpenDropdown}
            onMouseLeave={handleCloseDropdown}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative flex items-center gap-1.5 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                useLightText
                  ? isActive('/services')
                    ? 'text-white'
                    : 'text-slate-200 hover:text-white'
                  : isActive('/services')
                    ? 'text-[#046BD2]'
                    : 'text-slate-700 hover:text-[#1E2265]'
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
              {isActive('/services') && (
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                    useLightText ? 'bg-[#60A5FA]' : 'bg-[#046BD2]'
                  }`}
                />
              )}
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{opacity: 0, y: 10, scale: 0.98}}
                  animate={{opacity: 1, y: 0, scale: 1}}
                  exit={{opacity: 0, y: 8, scale: 0.98}}
                  transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute left-1/2 top-full mt-3 w-[560px] -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,0.14)]"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="text-xs font-semibold tracking-wide text-slate-500">
                      Digital Marketing &amp; Technology Suite
                    </span>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#046BD2] hover:text-[#045CB4] whitespace-nowrap"
                    >
                      View All Services
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="group flex items-start gap-2.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F4F7FB]"
                      >
                        <span className="font-mono-index mt-0.5 text-[11px] font-semibold text-[#046BD2]">
                          {service.number}
                        </span>
                        <span className="text-sm font-medium text-slate-800 transition-colors group-hover:text-[#1E2265]">
                          {service.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact-us"
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              useLightText
                ? isActive('/contact')
                  ? 'text-white'
                  : 'text-slate-200 hover:text-white'
                : isActive('/contact')
                  ? 'text-[#046BD2]'
                  : 'text-slate-700 hover:text-[#1E2265]'
            }`}
          >
            Contact Us
            {isActive('/contact') && (
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                  useLightText ? 'bg-[#60A5FA]' : 'bg-[#046BD2]'
                }`}
              />
            )}
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleGetStarted}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#046BD2] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#045CB4] hover:shadow-md active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get Started
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors lg:hidden cursor-pointer ${
              useLightText
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-slate-200 text-slate-800 hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="mx-auto max-w-[1280px] space-y-1 px-5 py-5">
              <Link
                to="/"
                className={`block rounded-lg px-3.5 py-2.5 text-base font-semibold ${
                  isActive('/') ? 'bg-[#F4F7FB] text-[#046BD2]' : 'text-slate-800'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about-us"
                className={`block rounded-lg px-3.5 py-2.5 text-base font-semibold ${
                  isActive('/about') ? 'bg-[#F4F7FB] text-[#046BD2]' : 'text-slate-800'
                }`}
              >
                About Us
              </Link>
              <div className="rounded-xl bg-[#F4F7FB] p-3">
                <Link
                  to="/services"
                  className="mb-2 flex items-center justify-between px-1 text-base font-semibold text-[#1E2265]"
                >
                  Services
                  <ArrowUpRight className="h-4 w-4 text-[#046BD2]" />
                </Link>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-700 hover:bg-white hover:text-[#046BD2]"
                    >
                      <span className="font-mono-index text-[11px] font-semibold text-[#046BD2]">
                        {service.number}
                      </span>
                      <span>{service.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                to="/contact-us"
                className={`block rounded-lg px-3.5 py-2.5 text-base font-semibold ${
                  isActive('/contact') ? 'bg-[#F4F7FB] text-[#046BD2]' : 'text-slate-800'
                }`}
              >
                Contact Us
              </Link>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleGetStarted}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#046BD2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#045CB4] cursor-pointer"
                >
                  Get Started
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
