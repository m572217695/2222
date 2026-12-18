import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
const THEME_KEY = 'pixel-supply-theme';

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // 无法读取本机偏好时，跟随系统主题。
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#17151d' : '#f3eddc');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // 主题在当前页面仍然生效。
    }
  }, [theme]);

  return {
    theme,
    toggleTheme: () => setTheme((current) => current === 'light' ? 'dark' : 'light'),
  };
}
