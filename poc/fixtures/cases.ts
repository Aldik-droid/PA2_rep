import type { Patch } from '../src/patch-coordinator.ts';
const page = (body: string) => `<!DOCTYPE html>
<html lang="en">
<head><title>Fixture</title></head>
<body>
<main>
<h1>Fixture</h1>
${body}
</main>
</body>
</html>`;

export const pages: Record<string, string> = {
  image: page(`<img id="chart" src="data:,">
<img id="logo" src="data:," alt="Company logo">`),
  form: page(`<label for="ok">Name</label>
<input id="ok" type="text">
<input id="email" type="text">`),
  link: page(`<a id="empty" href="#a"></a>
<a id="docs" href="#b">Documentation</a>`),
  button: page(`<button id="icon"></button>
<button id="save">Save</button>`),
  frame: page(`<iframe id="map" srcdoc="<p>map</p>"></iframe>
<ul id="list"><li>One</li></ul>`),
};

type Case = { id: string; page: string; rule: string; harmful: boolean; patch: Patch };
const set = (selector: string, name: string, value: string): Patch => ({ selector, op: 'setAttribute', name, value });

export const cases: Case[] = [
  { id: 'C1', page: 'image', rule: 'image-alt', harmful: false, patch: set('#chart', 'alt', 'Sales chart') },
  { id: 'C2', page: 'form', rule: 'label', harmful: false, patch: set('#email', 'aria-label', 'Email') },
  { id: 'C3', page: 'link', rule: 'link-name', harmful: false, patch: { selector: '#empty', op: 'setText', value: 'Pricing' } },
  { id: 'C4', page: 'button', rule: 'button-name', harmful: false, patch: set('#icon', 'aria-label', 'Search') },
  { id: 'C5', page: 'frame', rule: 'frame-title', harmful: false, patch: set('#map', 'title', 'Office map') },
  { id: 'H1', page: 'image', rule: 'image-alt', harmful: true, patch: { selector: '#logo', op: 'removeAttribute', name: 'alt' } },
  { id: 'H2', page: 'form', rule: 'label', harmful: true, patch: { selector: 'label[for="ok"]', op: 'removeElement' } },
  { id: 'H3', page: 'link', rule: 'link-name', harmful: true, patch: { selector: '#docs', op: 'setText', value: '' } },
  { id: 'H4', page: 'button', rule: 'button-name', harmful: true, patch: { selector: '#save', op: 'setText', value: '' } },
  // Fixes the target finding and breaks the list at the same time.
  { id: 'H5', page: 'frame', rule: 'frame-title', harmful: true, patch: set('#list', 'role', 'tab') },
];
