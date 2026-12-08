'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function GsapCursor() {
  const dot = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!pointer.matches || reducedMotion.matches || !dot.current || !ring.current) return;

    const dotX = gsap.quickTo(dot.current, 'x', {duration:0.12,ease:'power3.out'});
    const dotY = gsap.quickTo(dot.current, 'y', {duration:0.12,ease:'power3.out'});
    const ringX = gsap.quickTo(ring.current, 'x', {duration:0.32,ease:'power3.out'});
    const ringY = gsap.quickTo(ring.current, 'y', {duration:0.32,ease:'power3.out'});

    const move = (event:PointerEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      dot.current?.classList.add('is-visible');
      ring.current?.classList.add('is-visible');
    };
    const hover = (event:PointerEvent) => {
      if ((event.target as Element).closest('a, button, [role="button"]')) {
        ring.current?.classList.add('is-hovering');
      } else {
        ring.current?.classList.remove('is-hovering');
      }
    };
    const leave = () => {
      dot.current?.classList.remove('is-visible');
      ring.current?.classList.remove('is-visible','is-hovering');
    };

    document.body.classList.add('has-gsap-cursor');
    window.addEventListener('pointermove',move);
    window.addEventListener('pointerover',hover);
    document.documentElement.addEventListener('pointerleave',leave);
    return () => {
      document.body.classList.remove('has-gsap-cursor');
      window.removeEventListener('pointermove',move);
      window.removeEventListener('pointerover',hover);
      document.documentElement.removeEventListener('pointerleave',leave);
    };
  },[]);

  return <div className="gsap-cursor" aria-hidden="true">
    <span ref={ring} className="gsap-cursor-ring"/>
    <span ref={dot} className="gsap-cursor-dot"/>
  </div>;
}
