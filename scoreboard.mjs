// Draws the pixel pond scoreboard for the profile README -> dist/scoreboard.svg
import { mkdirSync, writeFileSync } from 'node:fs';

const USER = process.env.GITHUB_USER;
const TOKEN = process.env.GITHUB_TOKEN;
if (!USER || !TOKEN) throw new Error('GITHUB_USER and GITHUB_TOKEN are required');

// ---------- data ----------
async function gql(query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors || !json.data?.user) {
    throw new Error(`GitHub API error: ${JSON.stringify(json.errors ?? json)}`);
  }
  return json.data.user;
}

const info = await gql(
  `query($u:String!){user(login:$u){createdAt
    repositories(ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false){totalCount}}}`,
  { u: USER },
);

const now = new Date();
let total = 0;
const days = new Map();
for (let y = new Date(info.createdAt).getUTCFullYear(); y <= now.getUTCFullYear(); y++) {
  const end = new Date(`${y}-12-31T23:59:59Z`);
  const user = await gql(
    `query($u:String!,$from:DateTime!,$to:DateTime!){user(login:$u){
      contributionsCollection(from:$from,to:$to){contributionCalendar{
        totalContributions weeks{contributionDays{date contributionCount}}}}}}`,
    { u: USER, from: `${y}-01-01T00:00:00Z`, to: (end < now ? end : now).toISOString() },
  );
  const cal = user.contributionsCollection.contributionCalendar;
  total += cal.totalContributions;
  for (const w of cal.weeks) for (const d of w.contributionDays) days.set(d.date, d.contributionCount);
}
let best = 0;
let run = 0;
for (const date of [...days.keys()].sort()) {
  run = days.get(date) > 0 ? run + 1 : 0;
  best = Math.max(best, run);
}

// ---------- pixel drawing ----------
const W = 264;
const H = 62;
const C = {
  deep: '#0b3a5c', mid: '#0e4f70', teal: '#14697f', light: '#2b8a94', foam: '#5fb0b4',
  ink: '#06243b', white: '#f1f6ff', label: '#b9d2f7', gold: '#f4c653', amber: '#c98f35',
  petal: '#dfe9ff', petal2: '#9db4e6', branch: '#0a1c33', leaf: '#3f9c86',
};
const px = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

// each character in a row is one pixel, looked up in `key`
function sprite(rows, x, y, key, s = 1) {
  let out = '';
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; ) {
      let n = 1;
      while (row[i + n] === row[i]) n++;
      if (key[row[i]]) out += px(x + i * s, y + j * s, n * s, s, key[row[i]]);
      i += n;
    }
  });
  return out;
}

const DIGITS = {
  0: ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'],
  1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  3: ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
  4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
};
const LETTERS = {
  A: ['.##.', '#..#', '####', '#..#', '#..#'], B: ['###.', '#..#', '###.', '#..#', '###.'],
  C: ['.###', '#...', '#...', '#...', '.###'], D: ['###.', '#..#', '#..#', '#..#', '###.'],
  E: ['####', '#...', '###.', '#...', '####'], I: ['###', '.#.', '.#.', '.#.', '###'],
  K: ['#..#', '#.#.', '##..', '#.#.', '#..#'], L: ['#...', '#...', '#...', '#...', '####'],
  N: ['#..#', '##.#', '#.##', '#..#', '#..#'], O: ['.##.', '#..#', '#..#', '#..#', '.##.'],
  P: ['###.', '#..#', '###.', '#...', '#...'], R: ['###.', '#..#', '###.', '#.#.', '#..#'],
  S: ['.###', '#...', '.##.', '...#', '###.'], T: ['###', '.#.', '.#.', '.#.', '.#.'],
  U: ['#..#', '#..#', '#..#', '#..#', '.##.'], Y: ['#.#', '#.#', '.#.', '.#.', '.#.'],
  ' ': ['..', '..', '..', '..', '..'],
};
const width = (str, font, s = 1) => [...str].reduce((n, c) => n + (font[c][0].length + 1) * s, -s);
function text(str, x, y, font, color, s = 1) {
  let out = '';
  for (const c of str) {
    out += sprite(font[c], x + s, y + s, { '#': C.ink }, s) + sprite(font[c], x, y, { '#': color }, s);
    x += (font[c][0].length + 1) * s;
  }
  return out;
}
function stat(label, value, unit, cx) {
  const lw = width(label, LETTERS);
  const num = String(value);
  const nw = width(num, DIGITS, 2);
  const uw = unit ? width(unit, LETTERS) + 4 : 0;
  const nx = Math.round(cx - (nw + uw) / 2);
  return text(label, Math.round(cx - lw / 2), 17, LETTERS, C.label)
    + text(num, nx, 26, DIGITS, C.white, 2)
    + (unit ? text(unit, nx + nw + 4, 35, LETTERS, C.gold) : '');
}

// fixed seed, so the water looks the same every day
let seed = 9;
const rnd = (n) => ((seed = (seed * 16807) % 2147483647) % n);

let water = px(0, 0, W, H, C.deep) + px(0, 24, W, H - 24, C.mid) + px(0, 46, W, H - 46, C.teal);
for (const [y0, y1, count, color] of [
  [3, 26, 26, C.mid], [20, 30, 16, C.deep], [38, 50, 30, C.teal], [44, 52, 14, C.mid], [50, 60, 22, C.light],
]) {
  for (let i = 0; i < count; i++) {
    const w = 8 + rnd(20);
    const x = rnd(W);
    const y = y0 + rnd(y1 - y0);
    water += px(x, y, w, 1, color) + px(x + 2, y + 1, w - 5, 1, color);
  }
}
for (let i = 0; i < 10; i++) water += px(rnd(W), 53 + rnd(6), 3 + rnd(5), 1, C.foam);

const BLOOM = ['.oo.', 'oo*o', 'o*oo', '.oO.'];
const bloomKey = { o: C.petal, O: C.petal2, '*': C.petal2 };
const branch = (flip) => {
  let b = px(0, 5, 14, 2, C.branch) + px(14, 6, 14, 1, C.branch) + px(28, 7, 13, 1, C.branch)
    + px(41, 8, 9, 1, C.branch) + px(8, 7, 1, 5, C.branch) + px(9, 11, 1, 5, C.branch)
    + px(22, 3, 1, 3, C.branch) + px(12, 8, 2, 1, C.leaf) + px(33, 6, 2, 1, C.leaf) + px(18, 5, 2, 1, C.leaf);
  for (const [x, y] of [[2, 2], [6, 5], [10, 2], [16, 6], [20, 2], [25, 5], [31, 7], [36, 4], [42, 7], [48, 7], [3, 9], [7, 13], [10, 9]]) {
    b += sprite(BLOOM, x, y, bloomKey);
  }
  return `<g transform="${flip ? `translate(${W} 0) scale(-1 1)` : 'translate(0 0)'}">${b}</g>`;
};

const FISH_A = ['a......gg....', 'aa...gggggg..', '.aagggggggwg.', '..aggggggggk.', '.aaagggggggg.', 'aa...aggga...', '......aa.....'];
const FISH_B = ['.......gg....', '.a...gggggg..', '.aagggggggwg.', 'aaaggggggggk.', '.aaagggggggg.', '.a...aggga...', '.....aa......'];
const fishKey = { g: C.gold, a: C.amber, w: C.white, k: C.ink };

const petals = [[60, 0], [128, 5], [190, 9], [236, 3]]
  .map(([x, delay], i) => `<g class="petal" style="animation-delay:-${delay}s">${px(x, 12 + i * 11, 2, 1, C.petal)}${px(x + 1, 13 + i * 11, 1, 1, C.petal2)}</g>`)
  .join('');

const frame = px(2, 0, W - 4, 2, C.ink) + px(2, H - 2, W - 4, 2, C.ink) + px(0, 2, 2, H - 4, C.ink) + px(W - 2, 2, 2, H - 4, C.ink)
  + px(4, 2, W - 8, 1, C.foam) + px(4, H - 3, W - 8, 1, C.foam) + px(2, 4, 1, H - 8, C.foam) + px(W - 3, 4, 1, H - 8, C.foam)
  + [[2, 2], [W - 4, 2], [2, H - 4], [W - 4, H - 4]].map(([x, y]) => px(x, y, 2, 2, C.gold)).join('');

const repos = info.repositories.totalCount;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 4}" height="${H * 4}" shape-rendering="crispEdges" role="img" aria-label="${total} contributions, best streak ${best} days, ${repos} public repos">
<style>
.fish{transform:translateX(150px);animation:swim 26s steps(290) infinite}
.f1{animation:flap .8s steps(1) infinite}
.f2{opacity:0;animation:flap .8s steps(1) -.4s infinite}
.petal{animation:drift 14s steps(28) infinite}
@keyframes swim{from{transform:translateX(-20px)}to{transform:translateX(270px)}}
@keyframes flap{0%{opacity:1}50%,100%{opacity:0}}
@keyframes drift{0%{transform:translate(0,0);opacity:0}15%,80%{opacity:1}100%{transform:translate(-28px,14px);opacity:0}}
@media (prefers-reduced-motion:reduce){.fish,.f1,.f2,.petal{animation:none}}
</style>
<clipPath id="c"><path d="M2 0H${W - 2}V2H${W}V${H - 2}H${W - 2}V${H}H2V${H - 2}H0V2H2Z"/></clipPath>
<g clip-path="url(#c)">
${water}
<g class="fish"><g class="f1">${sprite(FISH_A, 0, 48, fishKey)}</g><g class="f2">${sprite(FISH_B, 0, 48, fishKey)}</g></g>
${petals}
${branch(false)}${branch(true)}
${stat('CONTRIBUTIONS', total, '', 50)}
${stat('BEST STREAK', best, best === 1 ? 'DAY' : 'DAYS', 132)}
${stat('PUBLIC REPOS', repos, '', 214)}
${frame}
</g>
</svg>
`;
mkdirSync('dist', { recursive: true });
writeFileSync('dist/scoreboard.svg', svg);
console.log(`scoreboard: ${total} contributions, best streak ${best}, ${repos} repos`);
