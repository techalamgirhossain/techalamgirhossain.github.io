import Link from 'next/link';
import PageHeader from '@/components/PageHeader';

export default function NotFound() {
  return (
    <PageHeader title="Page not found">
      <p>This address does not match any page on the site.</p>
      <p>
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
      </p>
    </PageHeader>
  );
}
