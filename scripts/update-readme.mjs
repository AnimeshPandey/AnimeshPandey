import { readFileSync, writeFileSync } from 'node:fs';

const README = new URL('../README.md', import.meta.url);

async function get(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res;
}

const unescapeXml = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n))
    .replace(/&amp;/g, '&');
const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escapeMd = (s) => s.replace(/([\\`*_[\]<>#|])/g, '\\$1');
const link = (title, url) => `- [${title.replace(/([[\]])/g, '\\$1')}](${url})`;

const feed = await (await get('https://frontendcasebook.com/feed.json')).json();
const stats = await (await get('https://frontendcasebook.com/casebook-stats.json')).json();
const rss = await (await get('https://anmshpndy.com/feed.xml')).text();
const auth = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const book = await (await get('https://api.github.com/repos/AnimeshPandey/frontend-design-mastery/git/trees/HEAD?recursive=1', auth)).json();

const cases = stats.liveCases;
const chapters = book.tree.filter((e) => e.type === 'tree' && /^chapters\/part-[^/]+\/\d+-[^/]+$/.test(e.path)).length;
const posts = [...rss.matchAll(/<item>\s*<title>([^<]+)<\/title>\s*<link>([^<]+)<\/link>/g)];
if (!(cases > 0) || !(chapters > 0) || !feed.items?.length || !posts.length) {
  throw new Error(`refusing to write: cases=${cases} chapters=${chapters} feed=${feed.items?.length} posts=${posts.length}`);
}

const latest = [
  '**New on The Frontend Casebook**',
  '',
  ...feed.items.slice(0, 5).map((i) => link(i.title, i.url)),
  '',
  '**Writing**',
  '',
  ...posts.slice(0, 3).map(([, t, u]) => link(unescapeXml(t), u)),
].join('\n');

// Same case all day; the multiplier scatters neighbouring days across the list.
async function pickSymptom(date = new Date()) {
  const pool = feed.items.filter((i) => !i.url.includes('/writing/')).sort((a, b) => (a.url < b.url ? -1 : 1));
  const day = Math.floor(date.getTime() / 864e5);
  for (let k = 0; k < 10; k++) {
    const item = pool[(day * 2654435761 + k * 40503) % pool.length];
    const html = await (await get(item.url)).text();
    const list = html.match(/class="case-symptoms__list"[^>]*>([\s\S]*?)<\/ul>/)?.[1];
    const symptom = list?.match(/<li>([\s\S]*?)<\/li>/)?.[1];
    const cause = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    if (symptom && cause) {
      return { title: item.title, url: item.url, symptom: unescapeXml(symptom.replace(/<[^>]+>/g, '').trim()), cause: unescapeXml(cause) };
    }
  }
  throw new Error('refusing to write: no case page with a symptom list in 10 tries');
}

const s = await pickSymptom();
const symptom = [
  `> ${escapeMd(s.symptom)}`,
  '',
  '<details>',
  "<summary>What's going on?</summary>",
  '',
  escapeMd(s.cause),
  '',
  `Read the case and try both demos: **[${escapeMd(s.title)}](${s.url})**`,
  '',
  '</details>',
].join('\n');

const SHORT = {
  performance: 'Performance',
  react: 'React',
  javascript: 'JS & TS',
  'css-layout': 'CSS',
  accessibility: 'Accessibility',
  'ux-patterns': 'UX',
  motion: 'Motion',
  networking: 'Network',
  'state-arch': 'State',
  testing: 'Testing',
  tooling: 'Tooling',
  security: 'Security',
  'ai-agents': 'AI UI',
};
// ponytail: "industry" counts reading-list articles, not cases, so it stays off the shelf.
const shelf = Object.entries(stats.categories)
  .filter(([key, c]) => key !== 'industry' && c.count > 0)
  .map(([key, c]) => ({ name: SHORT[key] ?? c.label.split(/[ &]/)[0], count: c.count }))
  .sort((a, b) => b.count - a.count);
if (shelf.length < 3) throw new Error(`refusing to write: ${shelf.length} shelf categories`);

const SPINES = [
  ['#9C4A2C', '#FBF7F0'],
  ['#B9D6C9', '#1F2A25'],
  ['#2B2724', '#F3EDE3'],
  ['#E4D5BB', '#3A2D20'],
  ['#4F7A6C', '#F6F2EA'],
];
const THEMES = {
  light: { ink: '#3A332D', plank: '#C9B89E', swap: null },
  dark: { ink: '#E6DED2', plank: '#5A4E44', swap: ['#7A6A5C', '#F6F2EA'] },
};

function shelfSvg(theme) {
  const t = THEMES[theme];
  const w = 34, gap = 4, floor = 262, max = shelf[0].count;
  const width = shelf.length * (w + gap) - gap + 16;
  const books = shelf
    .map((b, i) => {
      let [fill, label] = SPINES[i % SPINES.length];
      if (t.swap && fill === '#2B2724') [fill, label] = t.swap;
      const h = Math.round(130 + 100 * (b.count / max));
      const x = 8 + i * (w + gap), y = floor - h, cx = x + w / 2;
      return `<g class="b" style="animation-delay:${i * 45}ms">
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}"/>
<rect x="${x}" y="${y + 10}" width="${w}" height="3" fill="${label}" opacity=".35"/>
<text x="${cx}" y="${y - 8}" text-anchor="middle" class="n">${b.count}</text>
<text transform="translate(${cx + 6} ${floor - 12}) rotate(-90)" class="l" fill="${label}">${escapeXml(b.name)}</text>
</g>`;
    })
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 278" width="${width}" height="278" role="img">
<title>Casebook cases by topic</title>
<style>
text{font-family:Georgia,'Times New Roman',serif}
.n{font-size:17px;fill:${t.ink}}
.l{font-size:17px;letter-spacing:.5px}
@media (prefers-reduced-motion:no-preference){.b{animation:drop .6s cubic-bezier(.2,.8,.2,1) both}}
@keyframes drop{from{opacity:0;transform:translateY(-14px)}}
</style>
${books}
<rect x="0" y="${floor}" width="${width}" height="10" rx="2" fill="${t.plank}"/>
</svg>
`;
}

for (const theme of Object.keys(THEMES)) writeFileSync(new URL(`../img/shelf-${theme}.svg`, import.meta.url), shelfSvg(theme));
// GitHub leaves a relative srcset unrewritten, so both sources are absolute.
const RAW = 'https://github.com/AnimeshPandey/AnimeshPandey/raw/main/img';
const alt = `Bookshelf chart of Casebook topics. ${shelf.map((b) => `${b.name} ${b.count}`).join(', ')}.`;
// Each tag on its own line so CommonMark parses an HTML block, not inline HTML.
const picture = `<a href="https://frontendcasebook.com/cases/">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="${RAW}/shelf-dark.svg">
<img src="${RAW}/shelf-light.svg" width="480" alt="${escapeXml(alt)}">
</picture>
</a>`;

let md = readFileSync(README, 'utf8');
for (const [name, value, block] of [
  ['cases', cases],
  ['chapters', chapters],
  ['latest', latest, true],
  ['symptom', symptom, true],
  ['shelf', picture, true],
]) {
  const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
  if (!re.test(md)) throw new Error(`README has no <!-- ${name} --> marker`);
  md = md.replace(re, (_, open, close) => (block ? `${open}\n${value}\n${close}` : `${open}${value}${close}`));
}
writeFileSync(README, md);
console.log(`cases=${cases} chapters=${chapters} feed=${feed.items.length} posts=${posts.length} symptom=${s.url} shelf=${shelf.length}`);
