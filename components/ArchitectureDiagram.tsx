/**
 * Architecture of the thesis system, drawn with HTML and CSS so it reflows:
 * a column on phones, a row on wide screens, and readable by screen readers.
 */

function Arrow() {
  return (
    <div className="flex items-center justify-center text-gold" aria-hidden="true">
      <svg className="rotate-90 lg:rotate-0" width="36" height="16" viewBox="0 0 36 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M0 8h33M27 2l7 6-7 6" />
      </svg>
    </div>
  );
}

function Block({ title, items, emphasis = false }: { title: string; items: string[]; emphasis?: boolean }) {
  return (
    <div className={`flex-1 p-5 ${emphasis ? 'gilt' : 'border border-line bg-surface'}`}>
      <p className="font-display text-2xl text-ink">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="border-t border-line pt-2 text-base text-muted first:border-0 first:pt-0">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ArchitectureDiagram() {
  return (
    <figure>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch" role="group" aria-label="System architecture, from cameras to alert">
        <Block title="Store cameras" items={['Live surveillance video', 'Frames decoded with OpenCV']} />
        <Arrow />
        <Block
          emphasis
          title="Edge device"
          items={['Person detection (YOLO)', 'Tracking (DeepSORT)', 'Behaviour recognition (3D-CNN)', 'Optimised for real-time inference']}
        />
        <Arrow />
        <Block title="Store staff" items={['Real-time alert when behaviour looks suspicious']} />
      </div>
      <figcaption className="mt-4 text-base text-muted">
        Inference runs on an edge device close to the cameras, so an alert can reach staff while the person is still in the store.
      </figcaption>
    </figure>
  );
}
