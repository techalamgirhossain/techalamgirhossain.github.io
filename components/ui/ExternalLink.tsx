import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

/** Opens in a new tab with rel="noopener noreferrer" and tells screen readers so. */
export function ExternalLink({
  href,
  children,
  className = 'text-link',
  newTabLabel,
  icon = true,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  newTabLabel: string;
  icon?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'className' | 'target' | 'rel'>) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
      <span className="sr-only"> {newTabLabel}</span>
      {icon ? <ArrowUpRight aria-hidden="true" size={15} className="ml-0.5 inline-block shrink-0 align-[-0.125em] opacity-70" /> : null}
    </a>
  );
}
