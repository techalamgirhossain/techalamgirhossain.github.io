import { contact, site } from '@/content/site';
import { socialLinks } from './social';

export default function Footer() {
  const links = socialLinks();
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-col gap-4 py-10 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-display text-xl text-ink">{site.name}</span>
          <br />
          {site.role}, {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="link" href={`mailto:${contact.email}`}>
              Email
            </a>
          </li>
          {links.map((l) => (
            <li key={l.label}>
              <a className="link" href={l.href} rel="me noopener">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
