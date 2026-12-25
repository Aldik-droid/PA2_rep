import { RuleScanner } from './audit-worker.ts';
import { PatchValidator, CandidateApplier, RescanVerifier } from './patch-coordinator.ts';
import { pages, cases } from '../fixtures/cases.ts';

export async function runExperiment(runs = 3) {
  const scanner = new RuleScanner(); await scanner.start();
  const applier = new CandidateApplier(scanner), verifier = new RescanVerifier(scanner);
  const table: { id: string; harmful: boolean; decisions: boolean[] }[] = [];
  try {
    for (const c of cases) {
      const errors = new PatchValidator().validate(c.patch);
      if (errors.length) throw new Error(`${c.id}: ${errors}`);
      const decisions: boolean[] = [];
      for (let i = 0; i < runs; i++) {
        const { candidate } = await applier.apply(pages[c.page], c.patch);
        decisions.push((await verifier.verify(pages[c.page], candidate, c.rule)).accepted);
      }
      table.push({ id: c.id, harmful: c.harmful, decisions });
    }
  } finally { await scanner.stop(); }
  return table;
}

if (process.argv[1]?.endsWith('experiment.ts'))
  for (const r of await runExperiment()) console.log(r.id, r.harmful ? 'harmful' : 'correct', r.decisions.map(d => d ? 'accept' : 'reject').join(' '));
