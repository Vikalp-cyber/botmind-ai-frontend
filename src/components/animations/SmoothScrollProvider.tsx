import { type ReactNode, useEffect } from 'react';
import Lenis from 'lenis';

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const isTouch = window.matchMedia('(max-width: 768px)').matches;
    const lenis = new Lenis({
      duration: isTouch ? 0.85 : 1.1,
      smoothWheel: true,
      gestureOrientation: 'vertical',
      wheelMultiplier: isTouch ? 0.9 : 1,
      touchMultiplier: 1,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
