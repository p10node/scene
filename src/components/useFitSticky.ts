import { type RefObject, useEffect } from 'react';

/** A sticky box that always fits the screen: if it is taller than the screen, it scrolls with the page until its bottom shows, then sticks. */
export function useFitSticky(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const hdr = document.querySelector('.hdr')?.getBoundingClientRect().height ?? 56;
      el.style.top = `${Math.round(Math.min(hdr + 16, window.innerHeight - el.offsetHeight - 16))}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener('resize', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [ref]);
}
