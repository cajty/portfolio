'use client';

import { useEffect, useRef, useState } from 'react';

const THEME_STORAGE_KEY = 'portfolio-theme';

export function useDarkMode() {
  const [isDark, setIsDark] = useState(false);
  const hasUserChoice = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let stored: string | null = null;

    try {
      stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Storage can be unavailable in private mode; fall back to the system.
    }

    if (stored === 'dark' || stored === 'light') {
      hasUserChoice.current = true;
    }

    const next = stored === 'dark' || (stored !== 'light' && media.matches);
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);

    const handler = (event: MediaQueryListEvent) => {
      if (hasUserChoice.current) return;
      setIsDark(event.matches);
      document.documentElement.classList.toggle('dark', event.matches);
    };

    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    hasUserChoice.current = true;
    document.documentElement.classList.toggle('dark', next);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // Storage can be unavailable in private mode; the toggle still works for this session.
    }
  };

  return { isDark, toggle };
}
