'use client';

import { useSyncExternalStore } from 'react';
import { THEME_STORAGE_KEY, type ThemePreference, isThemePreference, resolveTheme } from '@/lib/theme';

const EVENT = 'ah:themechange';

function readPreference(): ThemePreference {
  if (typeof document === 'undefined') return 'system';
  const value = document.documentElement.dataset.themePreference;
  return isThemePreference(value) ? value : 'system';
}

function systemPrefersDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function apply(preference: ThemePreference) {
  const root = document.documentElement;
  root.dataset.themePreference = preference;
  root.dataset.theme = resolveTheme(preference, systemPrefersDark());
}

export function setThemePreference(preference: ThemePreference) {
  apply(preference);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Storage can be unavailable (private mode, sandboxed frame). The choice
    // still applies to this page view.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemChange = () => {
    if (readPreference() === 'system') apply('system');
    callback();
  };
  window.addEventListener(EVENT, callback);
  media.addEventListener('change', onSystemChange);
  return () => {
    window.removeEventListener(EVENT, callback);
    media.removeEventListener('change', onSystemChange);
  };
}

export function useThemePreference(): ThemePreference {
  return useSyncExternalStore(subscribe, readPreference, () => 'system');
}

export const themeOrder: ThemePreference[] = ['system', 'light', 'dark'];

export function nextTheme(current: ThemePreference): ThemePreference {
  const index = themeOrder.indexOf(current);
  return themeOrder[(index + 1) % themeOrder.length]!;
}
