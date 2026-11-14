import Link from 'next/link';
import PageHeader from '@/components/PageHeader';

// A static site has one 404 page for both languages, so it speaks both.
export default function NotFound() {
  return (
    <PageHeader title="Page not found">
      <p>This address does not match any page on the site.</p>
      <p lang="de">Unter dieser Adresse gibt es keine Seite.</p>
      <p className="flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/de/" lang="de" className="btn btn-quiet">
          Zur Startseite
        </Link>
      </p>
    </PageHeader>
  );
}
