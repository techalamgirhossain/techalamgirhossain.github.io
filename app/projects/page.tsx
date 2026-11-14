import type { Metadata } from 'next';
import { projects } from '@/content/site';
import PageHeader from '@/components/PageHeader';
import ProjectGrid from '@/components/ProjectGrid';
import { Rule } from '@/components/Section';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Testing and AI/ML projects by Md Alamgir Hossain: real-time shoplifting detection, test automation with Playwright and Selenium, and published research.',
  alternates: { canonical: '/projects/' },
  openGraph: { url: '/projects/', title: 'Projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects">
        <p>Work from both sides of my profile. Filter by discipline to see what is relevant to you.</p>
      </PageHeader>
      <div className="container-page pt-12">
        <Rule />
        <div className="pt-12">
          <ProjectGrid projects={projects} />
        </div>
      </div>
    </>
  );
}
