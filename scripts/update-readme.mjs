import { readFileSync, writeFileSync } from 'node:fs';

const README = new URL('../README.md', import.meta.url);

async function get(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res;
}

const unescapeXml = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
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

let md = readFileSync(README, 'utf8');
for (const [name, value, block] of [['cases', cases], ['chapters', chapters], ['latest', latest, true]]) {
  const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
  if (!re.test(md)) throw new Error(`README has no <!-- ${name} --> marker`);
  md = md.replace(re, (_, open, close) => (block ? `${open}\n${value}\n${close}` : `${open}${value}${close}`));
}
writeFileSync(README, md);
console.log(`cases=${cases} chapters=${chapters} feed=${feed.items.length} posts=${posts.length}`);
