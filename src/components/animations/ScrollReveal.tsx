import {type ReactNode, useEffect, useRef} from 'react';
import {ensureGsapRegistered, gsap, prefersReducedMotion} from './gsapRegistry';

type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'clip-reveal';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.75,
  className = '',
}: ScrollRevealProps) {
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !elRef.current) return;

    const ctx = gsap.context(() => {
      const el = elRef.current;
      if (!el) return;

      const fromVars: gsap.TweenVars = {opacity: 0};
      const toVars: gsap.TweenVars = {
        opacity: 1,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      };

      if (variant === 'fade-up') {
        fromVars.y = 28;
        toVars.y = 0;
      } else if (variant === 'fade-left') {
        fromVars.x = 32;
        toVars.x = 0;
      } else if (variant === 'fade-right') {
        fromVars.x = -32;
        toVars.x = 0;
      } else if (variant === 'clip-reveal') {
        fromVars.clipPath = 'inset(8% 0% 12% 0%)';
        fromVars.scale = 1.03;
        toVars.clipPath = 'inset(0% 0% 0% 0%)';
        toVars.scale = 1;
      }

      gsap.fromTo(el, fromVars, toVars);
    }, elRef);

    return () => ctx.revert();
  }, [variant, delay, duration]);

  return (
    <div ref={elRef} className={className}>
      {children}
    </div>
  );
}
