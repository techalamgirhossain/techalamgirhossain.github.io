/** Sticky list of section links for long pages. Hidden below 1024px, where it would crowd the text. */
export function TableOfContents({ title, items }: { title: string; items: { id: string; label: string; depth?: number }[] }) {
  if (items.length < 3) return null;
  return (
    <nav aria-label={title} className="no-print sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block">
      <p className="text-sm font-medium text-fg">{title}</p>
      <ol className="mt-3 space-y-1 border-l border-line">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`-ml-px block border-l border-transparent py-1 text-sm text-muted transition-colors hover:border-fg hover:text-fg ${item.depth === 3 ? 'pl-7' : 'pl-4'}`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
