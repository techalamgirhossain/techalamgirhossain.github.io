import { thesis } from '@/content/projects/thesis';
import { ReadingProgress } from '@/components/interactive/ReadingProgress';
import { PipelineExplorer, type PipelineStageView } from '@/components/research/PipelineExplorer';
import { ContactCta } from '@/components/sections/ContactCta';
import { TableOfContents } from '@/components/ui/TableOfContents';
import { Breadcrumbs, Facts } from '@/components/ui/primitives';
import type { CapabilityStatus } from '@/content/projects/thesis';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';

export function ThesisView({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const tt = t.thesis;
  const statusLabel: Record<CapabilityStatus, string> = {
    designed: tt.statusDesigned,
    'in-development': tt.statusInDevelopment,
    implemented: tt.statusImplemented,
    validated: tt.statusValidated,
  };
  const stages: PipelineStageView[] = thesis.pipeline.map((stage) => ({
    id: stage.id,
    name: stage.name[locale],
    tool: stage.tool,
    detail: stage.detail[locale],
    status: stage.status,
    statusLabel: statusLabel[stage.status],
  }));

  const toc = [
    { id: 'details', label: tt.academicDetails },
    { id: 'motivation', label: tt.motivation },
    { id: 'questions', label: tt.questions },
    { id: 'pipeline', label: tt.pipeline },
    { id: 'technologies', label: tt.technologies },
    { id: 'evaluation', label: tt.evaluation },
    { id: 'literature', label: tt.literature },
    { id: 'dataset', label: tt.dataset },
    { id: 'considerations', label: tt.considerations },
    { id: 'limitations', label: tt.limitations },
    { id: 'status', label: tt.status },
  ];

  const sectionTitle = 'heading-2';

  return (
    <>
      <ReadingProgress />
      <Breadcrumbs
        locale={locale}
        items={[
          { name: t.projects.title, path: '/projects/' },
          { name: thesis.shortTitle[locale], path: `/projects/${thesis.slug}/` },
        ]}
      />
      <article id="article">
        {/* Header */}
        <header className="relative overflow-hidden border-b border-line">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="container-page relative pb-16 pt-12 md:pb-24 md:pt-16">
            <p className="kicker flex items-center gap-2.5">
              <span aria-hidden="true" className="h-2 w-2 bg-ai" />
              {tt.kicker}
            </p>
            <h1 className="display-xl mt-6 max-w-5xl">{thesis.shortTitle[locale]}</h1>
            <p className="lede mt-7 max-w-3xl">{thesis.summary[locale]}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="chip border-ai/40 text-ai">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                {thesis.details.at(-1)!.value[locale]}
              </span>
              {['Python', 'OpenCV', 'YOLO', 'DeepSORT', '3D-CNN', 'PyTorch', 'TensorFlow'].map((tech) => (
                <span key={tech} className="chip font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Pipeline, full width */}
        <section id="pipeline" aria-labelledby="pipeline-title" className="section-tight border-b border-line bg-bg-2">
          <div className="container-page">
            <h2 id="pipeline-title" className={sectionTitle}>
              {tt.pipeline}
            </h2>
            <p className="lede mt-4">{tt.pipelineLede}</p>
            <div className="mt-10">
              <PipelineExplorer stages={stages} stageLabel={tt.stage} label={tt.pipeline} />
              <noscript>
                <ol className="mt-6 space-y-3">
                  {stages.map((stage) => (
                    <li key={stage.id}>
                      <strong>{stage.name}</strong> ({stage.tool}): {stage.detail} {stage.statusLabel}.
                    </li>
                  ))}
                </ol>
              </noscript>
            </div>
            <div className="mt-8">
              <p className="text-sm font-medium">{tt.statusLegend}</p>
              <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-muted" />
                  {tt.statusDesigned}
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ai" />
                  {tt.statusInDevelopment}
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-qa" />
                  {tt.statusImplemented}
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-research" />
                  {tt.statusValidated}
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div className="container-page grid-12 gap-y-10 py-14 md:py-20">
          <aside className="col-span-4 md:col-span-12 lg:col-span-3">
            <TableOfContents title={t.a11y.onThisPage} items={toc} />
          </aside>
          <div className="article col-span-4 md:col-span-12 lg:col-span-8 lg:col-start-5">
            <section id="details" aria-labelledby="details-title">
              <h2 id="details-title" className="!mt-0">
                {tt.academicDetails}
              </h2>
              <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
                <p className="text-sm text-muted">{tt.officialTitle}</p>
                <p className="mt-2 font-display text-lg font-semibold leading-snug" lang="en">
                  {thesis.officialTitle}
                </p>
                {thesis.titleTranslation[locale] ? <p className="mt-2 text-[0.9375rem] text-muted">{thesis.titleTranslation[locale]}</p> : null}
              </div>
              <Facts className="mt-6" items={thesis.details.map((d) => ({ label: d.label[locale], value: d.value[locale] }))} />
            </section>

            <section id="motivation" aria-labelledby="motivation-title">
              <h2 id="motivation-title">{tt.motivation}</h2>
              {thesis.motivation[locale].map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </section>

            <section id="questions" aria-labelledby="questions-title">
              <h2 id="questions-title">{tt.questions}</h2>
              <ol className="!list-none !pl-0 space-y-4">
                {thesis.researchQuestions[locale].map((question, index) => (
                  <li key={question} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
                    <span className="font-mono text-sm text-ai">RQ{index + 1}</span>
                    <span>{question}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section id="technologies" aria-labelledby="technologies-title">
              <h2 id="technologies-title">{tt.technologies}</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {thesis.technologies.map((tech) => (
                  <div key={tech.name} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                    <dt className="font-mono text-sm text-ai">{tech.name}</dt>
                    <dd className="text-muted">{tech.role[locale]}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="evaluation" aria-labelledby="evaluation-title">
              <h2 id="evaluation-title">{tt.evaluation}</h2>
              <p className="text-muted">{tt.evaluationLede}</p>
              <ul className="!mt-6 !list-none !pl-0 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2" data-testid="evaluation-dashboard">
                {thesis.metrics.map((metric) => (
                  <li key={metric.id} className="!mt-0 flex flex-col gap-2 bg-surface p-5">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-medium">{metric.label[locale]}</span>
                      <span className={`font-mono text-sm ${metric.value ? 'text-fg' : 'text-muted'}`} data-testid="metric-value">
                        {metric.value ?? t.common.evaluationPending}
                      </span>
                    </span>
                    <span className="text-sm leading-relaxed text-muted">{metric.explains[locale]}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="literature" aria-labelledby="literature-title">
              <h2 id="literature-title">{tt.literature}</h2>
              <ul>
                {thesis.literature[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="dataset" aria-labelledby="dataset-title">
              <h2 id="dataset-title">{tt.dataset}</h2>
              <ul>
                {thesis.datasetChallenges[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="considerations" aria-labelledby="considerations-title">
              <h2 id="considerations-title">{tt.considerations}</h2>
              <p className="text-muted">{thesis.considerations.note[locale]}</p>
              <div className="!mt-6 grid gap-4">
                {thesis.considerations.groups.map((group) => (
                  <div key={group.id} className="!mt-0 rounded-2xl border border-line bg-surface p-6">
                    <h3 className="!mt-0 font-display">{group.title[locale]}</h3>
                    <ul>
                      {group.points[locale].map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section id="limitations" aria-labelledby="limitations-title">
              <h2 id="limitations-title">{tt.limitations}</h2>
              <ul>
                {thesis.limitations[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="status" aria-labelledby="status-title">
              <h2 id="status-title">{tt.status}</h2>
              <p>{thesis.statusNote[locale]}</p>
            </section>
          </div>
        </div>
      </article>
      <ContactCta locale={locale} />
    </>
  );
}
