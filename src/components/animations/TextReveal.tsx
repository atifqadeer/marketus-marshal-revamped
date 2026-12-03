import {useEffect, useRef} from 'react';
import {ensureGsapRegistered, gsap, prefersReducedMotion} from './gsapRegistry';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  triggerOnScroll?: boolean;
}

export function TextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  triggerOnScroll = false,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const words = text.split(' ');

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const targets = containerRef.current?.querySelectorAll('.mm-word-inner');
      if (!targets || targets.length === 0) return;

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.72,
        stagger: 0.045,
        delay,
        ease: 'power3.out',
      };

      if (triggerOnScroll) {
        animConfig.scrollTrigger = {
          trigger: containerRef.current,
          start: 'top 86%',
          once: true,
        };
      }

      gsap.fromTo(
        targets,
        {yPercent: 100, opacity: 0},
        animConfig,
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, delay, triggerOnScroll]);

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={`text-balance ${className}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
          <span className="mm-word-inner inline-block will-change-transform">
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
