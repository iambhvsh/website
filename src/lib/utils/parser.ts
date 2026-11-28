const LRC_META_RE = /^\[(?:ti|ar|al|au|length|by|offset|re|ve):/i;
const LRC_TIMESTAMP_RE = /\[(?:\d{1,3}:)?\d{1,2}:\d{2}(?:[.:]\d{1,3})?\]/g;
const ENHANCED_TIMESTAMP_RE = /<(?:\d{1,3}:)?\d{1,2}:\d{2}(?:[.:]\d{1,3})?>/g;

export function parsePlainLyrics(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function parseLrcLyrics(raw: string): string[] {
  const lines: string[] = [];

  for (const rawLine of raw.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || LRC_META_RE.test(trimmed)) continue;

    const text = trimmed
      .replace(LRC_TIMESTAMP_RE, '')
      .replace(ENHANCED_TIMESTAMP_RE, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (text) lines.push(text);
  }

  return lines;
}

function stripXmlTags(raw: string): string {
  let out = '';
  let inTag = false;

  for (const ch of raw) {
    if (ch === '<') {
      inTag = true;
    } else if (ch === '>' && inTag) {
      inTag = false;
      out += ' ';
    } else if (!inTag) {
      out += ch;
    }
  }

  return out;
}

function readTtmlChild(node: ChildNode): { main: string; bg: string } {
  if (node.nodeType === 3) {
    return { main: node.textContent ?? '', bg: '' };
  }
  if (node.nodeType !== 1) {
    return { main: '', bg: '' };
  }

  const el = node as Element;
  const role = el.getAttribute('ttm:role') ?? el.getAttribute('role') ?? '';
  if (role === 'x-translation' || role === 'x-roman') {
    return { main: '', bg: '' };
  }

  const chunk = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
  if (!chunk) return { main: '', bg: '' };

  return role === 'x-bg' ? { main: '', bg: chunk } : { main: chunk, bg: '' };
}

function readTtmlParagraphText(p: Element): string {
  const mainParts: string[] = [];
  const bgParts: string[] = [];

  for (const node of Array.from(p.childNodes)) {
    const part = readTtmlChild(node);
    if (part.main) mainParts.push(part.main);
    if (part.bg) bgParts.push(part.bg);
  }

  const cleanMain = mainParts.join('').replace(/\s+/g, ' ').trim();
  const cleanBg = bgParts.join(' ').trim();
  if (cleanMain && cleanBg) return `${cleanMain} (${cleanBg})`;
  return cleanMain || (cleanBg ? `(${cleanBg})` : '');
}

function parseTtmlLyrics(raw: string): string[] {
  if (typeof DOMParser === 'undefined') {
    return parsePlainLyrics(stripXmlTags(raw));
  }

  const doc = new DOMParser().parseFromString(raw, 'application/xml');
  if (doc.getElementsByTagName('parsererror').length > 0) {
    return parsePlainLyrics(stripXmlTags(raw));
  }

  const lines: string[] = [];
  for (const p of Array.from(doc.getElementsByTagName('p'))) {
    const text = readTtmlParagraphText(p);
    if (text) lines.push(text);
  }

  return lines;
}

export function parseLyricsContent(raw: unknown, format: unknown): string[] {
  if (typeof raw !== 'string' || !raw.trim()) return [];
  if (format === 'ttml') return parseTtmlLyrics(raw);
  if (format === 'lrc') return parseLrcLyrics(raw);
  return parsePlainLyrics(raw);
}
