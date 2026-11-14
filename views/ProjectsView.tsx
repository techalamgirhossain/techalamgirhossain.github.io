import { projects, type Locale } from '@/content/site';
import { ui } from '@/lib/i18n';
import PageHeader from '@/components/PageHeader';
import ProjectGrid from '@/components/ProjectGrid';
import { Rule } from '@/components/Section';

export default function ProjectsView({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <PageHeader title={t.projects}>
        <p>{t.projectsIntro}</p>
      </PageHeader>
      <div className="container-page pt-12">
        <Rule />
        <div className="pt-12">
          <ProjectGrid projects={projects} locale={locale} />
        </div>
      </div>
    </>
  );
}
