/**
 * Splits story HTML into book pages. It lays the text out in a hidden box of
 * the same size and styles as a page and moves on to a new page when the box
 * is full, splitting a paragraph between words when it does not fit whole.
 * Runs in the browser only.
 */

/** Page height divided by page width. */
export const PAGE_RATIO = 1.5;

export interface BookLayout {
  portrait: boolean;
  pageW: number;
  pageH: number;
  fontSize: number;
  padX: number;
  padTop: number;
  padBottom: number;
}

/**
 * Page size for the space available, in the 2 : 3 shape of a novel (and of
 * the cover pictures). `maxH` is the tallest a page may be; `full` allows
 * the larger pages of full-screen reading.
 */
export function bookLayout(available: number, maxH: number, full = false): BookLayout {
  const portrait = available < 720;
  const widest = full ? 1000 : portrait ? 480 : 470;
  let pageW = Math.min(portrait ? available : Math.floor(available / 2), widest);
  let pageH = Math.round(pageW * PAGE_RATIO);
  if (pageH > maxH) {
    pageH = Math.round(maxH);
    pageW = Math.round(pageH / PAGE_RATIO);
  }
  pageW = Math.floor(pageW);
  return {
    portrait,
    pageW,
    pageH,
    fontSize: Math.round(Math.min(22, Math.max(14.5, pageW / 27)) * 10) / 10,
    padX: Math.round(pageW * 0.11),
    padTop: Math.round(pageH * 0.085),
    padBottom: Math.round(pageH * 0.1),
  };
}

export function textBox(l: BookLayout) {
  return { width: l.pageW - 2 * l.padX, height: l.pageH - l.padTop - l.padBottom };
}

const MIN_WORDS_ON_PAGE = 4;

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Words (with their trailing space), line breaks and inline elements of a paragraph. */
function tokens(p: HTMLElement): string[] {
  const out: string[] = [];
  p.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      for (const w of node.textContent?.match(/\S+\s*|\s+/g) ?? []) out.push(escapeHtml(w));
    } else if (node instanceof HTMLElement) {
      out.push(node.tagName === 'BR' ? '<br>' : node.outerHTML);
    }
  });
  return out;
}

function trimBreaks(t: string[]): string[] {
  const a = [...t];
  while (a.length && (a[0] === '<br>' || !a[0].trim())) a.shift();
  while (a.length && (a[a.length - 1] === '<br>' || !a[a.length - 1].trim())) a.pop();
  return a;
}

/**
 * Returns the inner HTML of each page. Paragraphs get the class "cont" when
 * they continue from the previous page and "split" when they continue on the
 * next one; the last paragraph of the story keeps the class "last".
 */
export function paginate(html: string, layout: BookLayout, lang: string, textClass: string): string[] {
  const box = textBox(layout);
  const measure = document.createElement('div');
  measure.className = textClass;
  measure.lang = lang;
  measure.setAttribute('aria-hidden', 'true');
  Object.assign(measure.style, {
    position: 'absolute',
    visibility: 'hidden',
    left: '-10000px',
    top: '0',
    width: `${box.width}px`,
    height: `${box.height}px`,
    fontSize: `${layout.fontSize}px`,
  });
  document.body.appendChild(measure);

  const fits = () => {
    const last = measure.lastElementChild as HTMLElement | null;
    return !last || last.offsetTop + last.offsetHeight <= box.height + 0.5;
  };

  const source = document.createElement('div');
  source.innerHTML = html;
  const queue = Array.from(source.children) as HTMLElement[];
  const lastP = [...queue].reverse().find((el) => el.tagName === 'P');
  lastP?.classList.add('last');
  queue[0]?.classList.add('first');

  const pages: string[] = [];
  const finishPage = () => {
    pages.push(measure.innerHTML);
    measure.innerHTML = '';
  };

  while (queue.length) {
    const block = queue.shift()!;
    measure.appendChild(block);
    if (fits()) continue;
    measure.removeChild(block);

    if (block.tagName === 'P') {
      const words = tokens(block);
      const part = block.cloneNode(false) as HTMLElement;
      measure.appendChild(part);
      let lo = 0;
      let hi = words.length;
      while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        part.innerHTML = words.slice(0, mid).join('');
        if (fits()) lo = mid;
        else hi = mid - 1;
      }
      const head = trimBreaks(words.slice(0, lo));
      const tail = trimBreaks(words.slice(lo));
      if (head.length >= MIN_WORDS_ON_PAGE && tail.length > 0) {
        part.innerHTML = head.join('');
        part.classList.add('split');
        part.classList.remove('last');
        finishPage();
        const rest = block.cloneNode(false) as HTMLElement;
        rest.innerHTML = tail.join('');
        rest.classList.add('cont');
        rest.classList.remove('first');
        queue.unshift(rest);
        continue;
      }
      measure.removeChild(part);
    }

    if (measure.children.length === 0) {
      // Taller than a whole page on its own: give it a page anyway.
      measure.appendChild(block);
      finishPage();
      continue;
    }
    finishPage();
    queue.unshift(block);
  }
  if (measure.children.length) finishPage();
  measure.remove();
  return pages;
}
