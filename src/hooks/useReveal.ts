import { useRef, useEffect } from 'react';

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    root.querySelectorAll<HTMLElement>('.reveal').forEach(el => el.classList.remove('is-in'));

    if (!('IntersectionObserver' in window)) {
      root.querySelectorAll<HTMLElement>('.reveal').forEach(el => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    root.querySelectorAll<HTMLElement>('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return ref;
}
