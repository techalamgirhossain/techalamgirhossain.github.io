export type ThemePreference = 'light' | 'dark' | 'system';
export const THEME_STORAGE_KEY = 'ah-theme';

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

export function resolveTheme(preference: ThemePreference, systemPrefersDark: boolean): 'light' | 'dark' {
  if (preference === 'system') return systemPrefersDark ? 'dark' : 'light';
  return preference;
}

/**
 * Runs in <head> before first paint so the page never flashes the wrong
 * theme. Storage can be missing or throw (private modes, sandboxed frames),
 * so every access is guarded and the system setting is the fallback.
 */
export const themeInitScript = `(function(){var d=document.documentElement,p='system';try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');if(s==='light'||s==='dark'||s==='system')p=s}catch(e){}var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;d.dataset.themePreference=p;d.dataset.theme=p==='system'?(m?'dark':'light'):p;d.classList.add('js')})();`;
