'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useId } from 'react';
import type { ThemePreference } from '@/lib/theme';
import { nextTheme, setThemePreference, themeOrder, useThemePreference } from './theme-store';

export interface ThemeLabels {
  legend: string;
  light: string;
  dark: string;
  system: string;
  cycle: string;
}

const icons = { light: Sun, dark: Moon, system: Monitor } satisfies Record<ThemePreference, typeof Sun>;

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');
}

/** Compact header button: cycles system, light, dark. */
export function ThemeCycleButton({ labels }: { labels: ThemeLabels }) {
  const preference = useThemePreference();
  const next = nextTheme(preference);
  const Icon = icons[preference];
  const label = fill(labels.cycle, { current: labels[preference], next: labels[next] });
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={() => setThemePreference(next)}
      aria-label={label}
      title={label}
      data-testid="theme-toggle"
      data-theme-preference={preference}
    >
      <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
    </button>
  );
}

/** Full control with all three options, used in the mobile menu and the footer. */
export function ThemeRadioGroup({ labels, className = '' }: { labels: ThemeLabels; className?: string }) {
  const preference = useThemePreference();
  const name = useId();
  return (
    <fieldset className={`min-w-0 ${className}`}>
      <legend className="mb-2 text-sm text-muted">{labels.legend}</legend>
      <div className="inline-flex max-w-full flex-wrap rounded-3xl border border-line p-1">
        {themeOrder.map((option) => {
          const Icon = icons[option];
          const id = `${name}-${option}`;
          return (
            <span key={option} className="relative">
              <input
                type="radio"
                id={id}
                name={name}
                value={option}
                checked={preference === option}
                onChange={() => setThemePreference(option)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className="flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm text-muted transition-colors peer-checked:bg-card peer-checked:text-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-qa"
              >
                <Icon aria-hidden="true" size={15} strokeWidth={1.75} />
                {labels[option]}
              </label>
            </span>
          );
        })}
      </div>
    </fieldset>
  );
}
