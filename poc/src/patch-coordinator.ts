import type { Finding, RuleScanner } from './audit-worker.ts';

export type Patch = { selector: string; op: 'setAttribute' | 'removeAttribute' | 'setText' | 'removeElement'; name?: string; value?: string };

const OPS = ['setAttribute', 'removeAttribute', 'setText', 'removeElement'];
// Allow-list: anything not named here (event handlers, href, src, style) is rejected.
const ATTRS = /^(alt|title|lang|role|id|for|type|aria-[a-z]+)$/;

export class PatchValidator {
  validate(p: any): string[] {
    const errors: string[] = [];
    if (!p || typeof p !== 'object') return ['patch is not an object'];
    if (Object.keys(p).some(k => !['selector', 'op', 'name', 'value'].includes(k))) errors.push('unknown field');
    if (typeof p.selector !== 'string' || !p.selector.trim()) errors.push('missing selector');
    if (!OPS.includes(p.op)) errors.push('unknown operation');
    if (/Attribute$/.test(p.op) && (typeof p.name !== 'string' || !ATTRS.test(p.name))) errors.push('attribute not allowed');
    if (/^set/.test(p.op) && typeof p.value !== 'string') errors.push('missing value');
    if (typeof p.value === 'string' && /<\s*\/?\s*script|javascript:/i.test(p.value)) errors.push('script content');
    return errors;
  }
}

export class CandidateApplier {
  private scanner: RuleScanner;
  constructor(scanner: RuleScanner) { this.scanner = scanner; }
  async apply(html: string, patch: Patch) {
    const candidate = await this.scanner.apply(html, patch);
    return { candidate, diff: diff(await this.scanner.apply(html, { selector: 'html', op: 'removeAttribute', name: 'data-none' }), candidate) };
  }
}

/** Line diff for single-element patches: common prefix and suffix are skipped. */
export function diff(before: string, after: string): string {
  const a = before.split('\n'), b = after.split('\n');
  let s = 0; while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let e = 0; while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
  return [...a.slice(s, a.length - e).map(l => '- ' + l), ...b.slice(s, b.length - e).map(l => '+ ' + l)].join('\n');
}

const SEVERE = ['serious', 'critical'];
const key = (f: Finding) => `${f.ruleId}|${f.selector}`;

export class RescanVerifier {
  private scanner: RuleScanner;
  constructor(scanner: RuleScanner) { this.scanner = scanner; }
  /** Accept only if the targeted rule finding count drops and no new serious or critical finding appears. */
  async verify(original: string, candidate: string, targetRule: string) {
    const before = await this.scanner.scan(original), after = await this.scanner.scan(candidate);
    const known = new Set(before.map(key));
    const regressions = after.filter(f => SEVERE.includes(f.impact) && !known.has(key(f)));
    const count = (l: Finding[]) => l.filter(f => f.ruleId === targetRule).length;
    const resolved = count(after) < count(before);
    return { accepted: resolved && regressions.length === 0, resolved, regressions };
  }
}
