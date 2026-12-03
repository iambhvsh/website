export class ScroxyFetchError extends Error {
  readonly rateLimited: boolean;

  constructor(message: string, rateLimited = false) {
    super(message);
    this.rateLimited = rateLimited;
  }
}

const MAX_FIELD_LENGTH = 300;

export function readSafeText(value: unknown, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, MAX_FIELD_LENGTH) : fallback;
}

function stripBrackets(value: string): string {
  let out = '';
  let depth = 0;

  for (const ch of value) {
    if (ch === '(' || ch === '[') {
      depth += 1;
    } else if ((ch === ')' || ch === ']') && depth > 0) {
      depth -= 1;
    } else if (depth === 0) {
      out += ch;
    }
  }

  return out;
}

export function cleanTrackText(value: string): string {
  if (!value) return value;
  const withoutBrackets = stripBrackets(value);
  const lower = withoutBrackets.toLowerCase();

  let cutoff = withoutBrackets.length;
  for (const marker of [' feat.', ' feat ', ' ft.', ' ft ', ' featuring ']) {
    const idx = lower.indexOf(marker);
    if (idx > 0 && idx < cutoff) {
      cutoff = idx;
    }
  }

  const cleaned = withoutBrackets.slice(0, cutoff).split(' ').filter(Boolean).join(' ').trim();

  return cleaned || value;
}
