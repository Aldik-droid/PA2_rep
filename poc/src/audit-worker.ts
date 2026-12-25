import { chromium, type Browser } from 'playwright';
import { createRequire } from 'node:module';
const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

export type Finding = { ruleId: string; impact: string; selector: string; scannerVersion: string };

/** Renders HTML in a fresh, offline browser context. */
export class PageRenderer {
  async render(browser: Browser, html: string, javaScriptEnabled = true) {
    const context = await browser.newContext({ offline: true, javaScriptEnabled });
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    return { context, page };
  }
}

/** Runs axe-core on a rendered page. */
export class RuleScanner {
  private browser!: Browser;
  private renderer = new PageRenderer();
  async start() { this.browser = await chromium.launch(); }
  async stop() { await this.browser.close(); }

  async scan(html: string): Promise<Finding[]> {
    const { context, page } = await this.renderer.render(this.browser, html);
    try {
      await page.addScriptTag({ path: axePath });
      return await page.evaluate(async () => {
        const r = await (window as any).axe.run(document);
        return r.violations.flatMap((v: any) => v.nodes.map((n: any) => ({
          ruleId: v.id, impact: v.impact, selector: n.target.join(' '), scannerVersion: r.testEngine.version,
        })));
      });
    } finally { await context.close(); }
  }

  /** Applies an already validated patch to a copy of the DOM and returns the new HTML. */
  async apply(html: string, p: { selector: string; op: string; name?: string; value?: string }) {
    const { context, page } = await this.renderer.render(this.browser, html, false);
    try {
      const count = await page.locator(p.selector).count();
      if (count !== 1) throw new Error(`selector matches ${count} elements`);
      await page.locator(p.selector).evaluate((el, q) => {
        if (q.op === 'setAttribute') el.setAttribute(q.name!, q.value!);
        else if (q.op === 'removeAttribute') el.removeAttribute(q.name!);
        else if (q.op === 'setText') el.textContent = q.value!;
        else el.remove();
      }, p);
      return await page.content();
    } finally { await context.close(); }
  }
}
