'use client';

import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      return;
    }

    const selector = [
      'main section:not(.hero) .section-heading',
      'main section:not(.hero) [class*="-card"]',
      'main section:not(.hero) [class*="-grid"] > *',
      'main section:not(.hero) .trust-content > *',
      'main section:not(.hero) .commitments-heading',
      'main section:not(.hero) .activity-card'
    ].join(',');

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(selector)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty(
        '--reveal-delay',
        `${(index % 4) * 90}ms`
      );
      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove('scroll-reveal', 'is-visible');
        element.style.removeProperty('--reveal-delay');
      });
    };
  }, [pathname]);

  return null;
}
