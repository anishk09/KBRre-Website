import { useEffect } from 'react';

/** Locks page scrolling while `locked`, padding out the scrollbar so nothing shifts sideways. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const root = document.documentElement;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    root.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      root.style.overflow = '';
      root.style.paddingRight = '';
    };
  }, [locked]);
}
