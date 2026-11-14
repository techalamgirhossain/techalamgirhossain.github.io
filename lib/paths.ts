/** Prefixes a file in public/ with the base path (needed on GitHub Pages project sites). */
export function asset(path: string): string {
  if (!path || /^https?:\/\//.test(path)) return path;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}
