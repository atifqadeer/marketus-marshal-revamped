import {type ReactNode, useEffect, useRef} from 'react';
import {ensureGsapRegistered, gsap, prefersReducedMotion} from './gsapRegistry';

interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function Parallax({children, speed = 28, className = ''}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !ref.current) return;
    if (window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        {y: -speed / 2},
        {
          y: speed / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
