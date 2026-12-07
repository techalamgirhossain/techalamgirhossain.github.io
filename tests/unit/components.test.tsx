// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { matches } from '@/components/interactive/CommandPalette';
import { CopyButton, copyText } from '@/components/interactive/CopyButton';
import { ThemeCycleButton, ThemeRadioGroup } from '@/components/interactive/ThemeControls';
import { nextTheme } from '@/components/interactive/theme-store';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { toProjectCard } from '@/lib/content/cards';
import { getProject } from '@/lib/content/projects';
import { isThemePreference, resolveTheme } from '@/lib/theme';

const themeLabels = { legend: 'Colour theme', light: 'Light', dark: 'Dark', system: 'System', cycle: 'Colour theme: {current}. Switch to {next}.' };

beforeEach(() => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: vi.fn().mockImplementation(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  });
  document.documentElement.dataset.themePreference = 'system';
  document.documentElement.dataset.theme = 'light';
  localStorage.clear();
});

afterEach(() => cleanup());

describe('theme', () => {
  it('validates and resolves preferences', () => {
    expect(isThemePreference('dark')).toBe(true);
    expect(isThemePreference('blue')).toBe(false);
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('light', true)).toBe('light');
    expect(nextTheme('system')).toBe('light');
    expect(nextTheme('dark')).toBe('system');
  });

  it('cycles the theme from the header button and saves it', () => {
    render(<ThemeCycleButton labels={themeLabels} />);
    const button = screen.getByRole('button', { name: 'Colour theme: System. Switch to Light.' });
    fireEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('ah-theme')).toBe('light');
    fireEvent.click(screen.getByRole('button', { name: /Switch to Dark/ }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('offers all three options as radio buttons', () => {
    render(<ThemeRadioGroup labels={themeLabels} />);
    expect(screen.getByRole('group', { name: 'Colour theme' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Dark' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
  });
});

describe('copy to clipboard', () => {
  it('copies and announces success', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    render(<CopyButton text="alamgir.hsrw@gmail.com" label="Copy email address" copiedLabel="Copied" failedLabel="Copy failed" />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Copy email address/ }));
    });
    expect(writeText).toHaveBeenCalledWith('alamgir.hsrw@gmail.com');
    expect(screen.getByRole('status')).toHaveTextContent('Copied');
  });

  it('reports failure when no clipboard is available', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    document.execCommand = vi.fn().mockReturnValue(false);
    expect(await copyText('x')).toBe(false);
  });
});

describe('command palette search', () => {
  it('matches words in any order, ignoring case and accents', () => {
    expect(matches('', 'Projects')).toBe(true);
    expect(matches('proj', 'Projects')).toBe(true);
    expect(matches('uber', 'Über mich')).toBe(true);
    expect(matches('theft ai', 'AI-Based Retail Theft Detection')).toBe(true);
    expect(matches('theft zzz', 'AI-Based Retail Theft Detection')).toBe(false);
    expect(matches('yolo', 'Thesis', 'Python YOLO DeepSORT')).toBe(true);
  });
});

describe('project card', () => {
  it('shows status, contribution and a single main link', () => {
    render(<ProjectCard project={toProjectCard(getProject('web-app-test-automation')!, 'en')} />);
    expect(screen.getByRole('heading', { name: 'Test automation for web applications' })).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText(/My contribution/)).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
    // next/link adds the trailing slash from next.config at build time; outside Next it may be dropped.
    expect(screen.getByRole('link').getAttribute('href')).toMatch(/^\/projects\/web-app-test-automation\/?$/);
  });

  it('opens external links in a new tab safely', () => {
    render(<ProjectCard project={toProjectCard(getProject('movement-stimulation-through-social-media')!, 'en')} />);
    const external = screen.getByRole('link', { name: /IEEE Xplore/ });
    expect(external).toHaveAttribute('target', '_blank');
    expect(external).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
