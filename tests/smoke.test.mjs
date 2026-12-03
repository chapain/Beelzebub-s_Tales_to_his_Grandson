import { JSDOM } from 'jsdom';
import 'fake-indexeddb/auto';

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: 'http://localhost:5173/',
  pretendToBeVisual: true,
});
const w = dom.window;
for (const k of ['window', 'document', 'navigator', 'localStorage', 'HTMLElement', 'Node', 'Event', 'KeyboardEvent', 'MutationObserver']) {
  try {
    globalThis[k] = w[k];
  } catch {
    Object.defineProperty(globalThis, k, { value: w[k], configurable: true, writable: true });
  }
}
w.scrollTo = () => {};
globalThis.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0);
globalThis.cancelAnimationFrame = clearTimeout;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = (await import('react')).default;
const { createRoot } = await import('react-dom/client');
const { act } = await import('react');
const { createServer } = await import('vite');

const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { default: App } = await server.ssrLoadModule('/src/App.tsx');
const { tales1 } = await server.ssrLoadModule('/src/data/tales1.ts');
const ch1 = tales1.find((c) => c.id === 'tales-1');
const slideCount = ch1.themes.length + ch1.cards.length;

const root = createRoot(document.getElementById('root'));
const text = () => document.body.textContent.replace(/\s+/g, ' ');
const results = [];
const check = (name, ok, extra = '') => { results.push(ok); console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (extra ? '  — ' + extra : '')); };
// The 30 ms this used to sleep was pure waste: the suite walks several
// thousand slides in total, so the sleep alone cost minutes. `act` already
// flushes effects; a zero-delay macrotask turn is enough for the promise
// chains behind the IndexedDB progress writes.
const flush = async () => { await act(async () => { await new Promise((r) => setTimeout(r, 0)); }); };
const go = async (hash) => { await act(async () => { w.location.hash = hash; }); await flush(); };
const key = async (k) => { await act(async () => { w.dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true })); }); await flush(); };

// A through-line term can legitimately live in either field: earlier rounds
// moved quotations out of plain: and into idea:, so these checks must not
// care which field a term landed in.
const carries = (ch, terms) =>
  terms.every((t) => ch.cards.some((c) => c.idea.includes(t) || c.plain.includes(t)));

await act(async () => { root.render(React.createElement(App)); });
await flush();

// --- Library ---
check('library renders', text().includes('All and Everything'));
const slidesMatches = (text().match(/slides ·/g) || []).length;
check('library lists 67 chapters', slidesMatches === 67, 'found ' + slidesMatches);
check('library lists all three series', text().includes('Beelzebub') && text().includes('Meetings with Remarkable Men') && text().includes('Life Is Real Only Then'));

// --- Chapter view ---
await go('#/chapter/tales/1');
check('chapter view shows title', text().includes('The Arousing of Thought'));
check('chapter view shows thematic breakdown', text().includes('Thematic breakdown') && text().includes(ch1.themes[0].title));

// --- Reader ---
await go('#/read/tales/1');
check('reader opens on theme slide', text().includes(`Theme 1 of ${ch1.themes.length}`) && text().includes(`1 / ${slideCount}`));
await key('ArrowRight');
check('next key advances', text().includes(`2 / ${slideCount}`) && text().includes('In plain words'));
await key('p');
check('P hides paraphrase', !text().includes('In plain words') && text().includes('Show the paraphrase'));
await key('p');
await key('ArrowLeft');
check('previous key goes back', text().includes(`1 / ${slideCount}`));
for (let i = 0; i < slideCount + 2; i++) await key('ArrowRight');
check('end of chapter screen', text().includes('End of chapter') && text().includes('marked as read'));

// --- Chapter 42: the longest chapter in the book ---
const { tales5 } = await server.ssrLoadModule('/src/data/tales5.ts');
const ch42 = tales5.find((c) => c.id === 'tales-42');
check('chapter 42 exists', !!ch42);
const ch42slides = ch42.themes.length + ch42.cards.length;
check('chapter 42 has 22 themes', ch42.themes.length === 22, ch42.themes.length + ' themes');
check('chapter 42 has 218 cards', ch42.cards.length === 218, ch42.cards.length + ' cards');
check(
  'every chapter 42 card points at a real theme',
  ch42.cards.every((c) => c.theme >= 0 && c.theme < ch42.themes.length),
);
check(
  'every chapter 42 theme has at least one card',
  ch42.themes.every((_, ti) => ch42.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 42 themes are balanced',
  Math.max(...ch42.themes.map((_, ti) => ch42.cards.filter((c) => c.theme === ti).length)) <= 20,
);
await go('#/chapter/tales/42');
check('chapter 42 view shows title', text().includes('Beelzebub in America'));
check('chapter 42 view lists its themes', text().includes(ch42.themes[0].title) && text().includes(ch42.themes[21].title));
await go('#/read/tales/42');
check(
  'chapter 42 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch42.themes.length}`) && text().includes(`1 / ${ch42slides}`),
);
// jump to the last card of the last theme
for (let i = 0; i < ch42slides + 2; i++) await key('ArrowRight');
check('chapter 42 reaches its end', text().includes('End of chapter'));

// --- Chapter 30: rebuilt from the Babylonian "art" material ---
const { tales4 } = await server.ssrLoadModule('/src/data/tales4.ts');
const ch30 = tales4.find((c) => c.id === 'tales-30');
check('chapter 30 exists', !!ch30);
const ch30slides = ch30.themes.length + ch30.cards.length;
check('chapter 30 has 27 themes', ch30.themes.length === 27, ch30.themes.length + ' themes');
check('chapter 30 has 259 cards', ch30.cards.length === 259, ch30.cards.length + ' cards');
check(
  'every chapter 30 card points at a real theme',
  ch30.cards.every((c) => c.theme >= 0 && c.theme < ch30.themes.length),
);
check(
  'every chapter 30 theme has at least one card',
  ch30.themes.every((_, ti) => ch30.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 30 themes are balanced',
  Math.max(...ch30.themes.map((_, ti) => ch30.cards.filter((c) => c.theme === ti).length)) <= 25,
);
await go('#/chapter/tales/30');
check('chapter 30 view shows title', text().includes('Art'));
check('chapter 30 view lists its themes', text().includes(ch30.themes[0].title) && text().includes(ch30.themes[26].title));
await go('#/read/tales/30');
check(
  'chapter 30 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch30.themes.length}`) && text().includes(`1 / ${ch30slides}`),
);
for (let i = 0; i < ch30slides + 2; i++) await key('ArrowRight');
check('chapter 30 reaches its end', text().includes('End of chapter'));

// --- Chapter 34: rebuilt from the Russia material ---
const ch34 = tales4.find((c) => c.id === 'tales-34');
check('chapter 34 exists', !!ch34);
const ch34slides = ch34.themes.length + ch34.cards.length;
check('chapter 34 has 19 themes', ch34.themes.length === 19, ch34.themes.length + ' themes');
check('chapter 34 has 163 cards', ch34.cards.length === 163, ch34.cards.length + ' cards');
check(
  'every chapter 34 card points at a real theme',
  ch34.cards.every((c) => c.theme >= 0 && c.theme < ch34.themes.length),
);
check(
  'every chapter 34 theme has at least one card',
  ch34.themes.every((_, ti) => ch34.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 34 themes are balanced',
  Math.max(...ch34.themes.map((_, ti) => ch34.cards.filter((c) => c.theme === ti).length)) <= 19,
);
await go('#/read/tales/34');
check(
  'chapter 34 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch34.themes.length}`) && text().includes(`1 / ${ch34slides}`),
);
for (let i = 0; i < ch34slides + 2; i++) await key('ArrowRight');
check('chapter 34 reaches its end', text().includes('End of chapter'));

// --- Chapter 43: rebuilt from the war material ---
const ch43 = tales5.find((c) => c.id === 'tales-43');
check('chapter 43 exists', !!ch43);
const ch43slides = ch43.themes.length + ch43.cards.length;
check('chapter 43 has 27 themes', ch43.themes.length === 27, ch43.themes.length + ' themes');
check('chapter 43 has 223 cards', ch43.cards.length === 223, ch43.cards.length + ' cards');
check(
  'every chapter 43 card points at a real theme',
  ch43.cards.every((c) => c.theme >= 0 && c.theme < ch43.themes.length),
);
check(
  'every chapter 43 theme has at least one card',
  ch43.themes.every((_, ti) => ch43.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 43 themes are balanced',
  Math.max(...ch43.themes.map((_, ti) => ch43.cards.filter((c) => c.theme === ti).length)) <= 17,
);
await go('#/read/tales/43');
check(
  'chapter 43 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch43.themes.length}`) && text().includes(`1 / ${ch43slides}`),
);
for (let i = 0; i < ch43slides + 2; i++) await key('ArrowRight');
check('chapter 43 reaches its end', text().includes('End of chapter'));

// --- Chapter 48: rebuilt from "From the author" + Lecture I ---
const ch48 = tales5.find((c) => c.id === 'tales-48');
check('chapter 48 exists', !!ch48);
const ch48slides = ch48.themes.length + ch48.cards.length;
check('chapter 48 has 26 themes', ch48.themes.length === 26, ch48.themes.length + ' themes');
check('chapter 48 has 203 cards', ch48.cards.length === 203, ch48.cards.length + ' cards');
check(
  'every chapter 48 card points at a real theme',
  ch48.cards.every((c) => c.theme >= 0 && c.theme < ch48.themes.length),
);
check(
  'every chapter 48 theme has at least one card',
  ch48.themes.every((_, ti) => ch48.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 48 themes are balanced',
  Math.max(...ch48.themes.map((_, ti) => ch48.cards.filter((c) => c.theme === ti).length)) <= 16,
);
await go('#/read/tales/48');
check(
  'chapter 48 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch48.themes.length}`) && text().includes(`1 / ${ch48slides}`),
);
for (let i = 0; i < ch48slides + 2; i++) await key('ArrowRight');
check('chapter 48 reaches its end', text().includes('End of chapter'));

// --- Chapter 40: rebuilt from the history of the Law of Seven ---
const ch40 = tales5.find((c) => c.id === 'tales-40');
check('chapter 40 exists', !!ch40);
const ch40slides = ch40.themes.length + ch40.cards.length;
check('chapter 40 has 33 themes', ch40.themes.length === 33, ch40.themes.length + ' themes');
check('chapter 40 has 221 cards', ch40.cards.length === 221, ch40.cards.length + ' cards');
check(
  'every chapter 40 card points at a real theme',
  ch40.cards.every((c) => c.theme >= 0 && c.theme < ch40.themes.length),
);
check(
  'every chapter 40 theme has at least one card',
  ch40.themes.every((_, ti) => ch40.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 40 themes are balanced',
  Math.max(...ch40.themes.map((_, ti) => ch40.cards.filter((c) => c.theme === ti).length)) <= 13,
);
await go('#/read/tales/40');
check(
  'chapter 40 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch40.themes.length}`) && text().includes(`1 / ${ch40slides}`),
);
for (let i = 0; i < ch40slides + 2; i++) await key('ArrowRight');
check('chapter 40 reaches its end', text().includes('End of chapter'));

// --- Chapter 38: rebuilt from "Religion" ---
const ch38 = tales5.find((c) => c.id === 'tales-38');
check('chapter 38 exists', !!ch38);
const ch38slides = ch38.themes.length + ch38.cards.length;
check('chapter 38 has 40 themes', ch38.themes.length === 40, ch38.themes.length + ' themes');
check('chapter 38 has 261 cards', ch38.cards.length === 261, ch38.cards.length + ' cards');
check(
  'every chapter 38 card points at a real theme',
  ch38.cards.every((c) => c.theme >= 0 && c.theme < ch38.themes.length),
);
check(
  'every chapter 38 theme has at least one card',
  ch38.themes.every((_, ti) => ch38.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 38 themes are balanced',
  Math.max(...ch38.themes.map((_, ti) => ch38.cards.filter((c) => c.theme === ti).length)) <= 13,
);
await go('#/read/tales/38');
check(
  'chapter 38 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch38.themes.length}`) && text().includes(`1 / ${ch38slides}`),
);
for (let i = 0; i < ch38slides + 2; i++) await key('ArrowRight');
check('chapter 38 reaches its end', text().includes('End of chapter'));

// --- Chapter 37: rebuilt from "France" ---
const ch37 = tales5.find((c) => c.id === 'tales-37');
check('chapter 37 exists', !!ch37);
const ch37slides = ch37.themes.length + ch37.cards.length;
check('chapter 37 has 34 themes', ch37.themes.length === 34, ch37.themes.length + ' themes');
check('chapter 37 has 199 cards', ch37.cards.length === 199, ch37.cards.length + ' cards');
check(
  'every chapter 37 card points at a real theme',
  ch37.cards.every((c) => c.theme >= 0 && c.theme < ch37.themes.length),
);
check(
  'every chapter 37 theme has at least one card',
  ch37.themes.every((_, ti) => ch37.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 37 themes are balanced',
  Math.max(...ch37.themes.map((_, ti) => ch37.cards.filter((c) => c.theme === ti).length)) <= 13,
);
await go('#/read/tales/37');
check(
  'chapter 37 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch37.themes.length}`) && text().includes(`1 / ${ch37slides}`),
);
for (let i = 0; i < ch37slides + 2; i++) await key('ArrowRight');
check('chapter 37 reaches its end', text().includes('End of chapter'));

// --- Chapter 31: rebuilt from "The sixth and last sojourn" ---
const ch31 = tales4.find((c) => c.id === 'tales-31');
check('chapter 31 exists', !!ch31);
const ch31slides = ch31.themes.length + ch31.cards.length;
check('chapter 31 has 46 themes', ch31.themes.length === 46, ch31.themes.length + ' themes');
check('chapter 31 has 228 cards', ch31.cards.length === 228, ch31.cards.length + ' cards');
check(
  'every chapter 31 card points at a real theme',
  ch31.cards.every((c) => c.theme >= 0 && c.theme < ch31.themes.length),
);
check(
  'every chapter 31 theme has at least one card',
  ch31.themes.every((_, ti) => ch31.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 31 themes are balanced',
  Math.max(...ch31.themes.map((_, ti) => ch31.cards.filter((c) => c.theme === ti).length)) <= 13,
);
await go('#/read/tales/31');
check(
  'chapter 31 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch31.themes.length}`) && text().includes(`1 / ${ch31slides}`),
);
for (let i = 0; i < ch31slides + 2; i++) await key('ArrowRight');
check('chapter 31 reaches its end', text().includes('End of chapter'));

// --- Chapter 24: rebuilt from the Babylonian "Tower of Babel" material ---
const { tales3 } = await server.ssrLoadModule('/src/data/tales3.ts');
const ch24 = tales3.find((c) => c.id === 'tales-24');
check('chapter 24 exists', !!ch24);
const ch24slides = ch24.themes.length + ch24.cards.length;
check('chapter 24 has 47 themes', ch24.themes.length === 47, ch24.themes.length + ' themes');
check('chapter 24 has 317 cards', ch24.cards.length === 317, ch24.cards.length + ' cards');
check(
  'every chapter 24 card points at a real theme',
  ch24.cards.every((c) => c.theme >= 0 && c.theme < ch24.themes.length),
);
check(
  'every chapter 24 theme has at least one card',
  ch24.themes.every((_, ti) => ch24.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 24 themes are balanced',
  Math.max(...ch24.themes.map((_, ti) => ch24.cards.filter((c) => c.theme === ti).length)) <= 13,
);
check(
  'chapter 24 titles are unique',
  new Set(ch24.themes.map((t) => t.title)).size === ch24.themes.length,
);
check(
  'chapter 24 carries the Babylonian through-line',
  carries(ch24, ['Tower of Babel', 'Hamolinadir', 'Lentrohamsanin']),
);
await go('#/chapter/tales/24');
check('chapter 24 view shows its title', text().includes('Beelzebub’s Flight to the Planet Earth for the Fifth Time'));
await go('#/read/tales/24');
check(
  'chapter 24 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch24.themes.length}`) && text().includes(`1 / ${ch24slides}`),
);
for (let i = 0; i < ch24slides + 2; i++) await key('ArrowRight');
check('chapter 24 reaches its end', text().includes('End of chapter'));

// --- Chapter 41: rebuilt from the Bukharian dervish material ---
const ch41 = tales5.find((c) => c.id === 'tales-41');
check('chapter 41 exists', !!ch41);
const ch41slides = ch41.themes.length + ch41.cards.length;
check('chapter 41 has 65 themes', ch41.themes.length === 65, ch41.themes.length + ' themes');
check('chapter 41 has 363 cards', ch41.cards.length === 363, ch41.cards.length + ' cards');
check(
  'every chapter 41 card points at a real theme',
  ch41.cards.every((c) => c.theme >= 0 && c.theme < ch41.themes.length),
);
check(
  'every chapter 41 theme has at least one card',
  ch41.themes.every((_, ti) => ch41.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 41 themes are balanced',
  Math.max(...ch41.themes.map((_, ti) => ch41.cards.filter((c) => c.theme === ti).length)) <= 11,
);
check(
  'chapter 41 titles are unique',
  new Set(ch41.themes.map((t) => t.title)).size === ch41.themes.length,
);
check(
  'chapter 41 carries the dervish through-line',
  carries(ch41, ['Hadji Asvatz Troov', 'shat-chai-mernis', 'vibrometer']),
);
await go('#/chapter/tales/41');
check('chapter 41 view shows its title', text().includes('The Bokharian Dervish Hadji-Asvatz-Troov'));
await go('#/read/tales/41');
check(
  'chapter 41 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch41.themes.length}`) && text().includes(`1 / ${ch41slides}`),
);
for (let i = 0; i < ch41slides + 2; i++) await key('ArrowRight');
check('chapter 41 reaches its end', text().includes('End of chapter'));

// --- Chapter 39: rebuilt from the Purgatory material ---
const ch39 = tales5.find((c) => c.id === 'tales-39');
check('chapter 39 exists', !!ch39);
const ch39slides = ch39.themes.length + ch39.cards.length;
check('chapter 39 has 156 themes', ch39.themes.length === 156, ch39.themes.length + ' themes');
check('chapter 39 has 572 cards', ch39.cards.length === 572, ch39.cards.length + ' cards');
check(
  'every chapter 39 card points at a real theme',
  ch39.cards.every((c) => c.theme >= 0 && c.theme < ch39.themes.length),
);
check(
  'every chapter 39 theme has at least one card',
  ch39.themes.every((_, ti) => ch39.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 39 themes are balanced',
  Math.max(...ch39.themes.map((_, ti) => ch39.cards.filter((c) => c.theme === ti).length)) <= 12,
);
check(
  'chapter 39 titles are unique',
  new Set(ch39.themes.map((t) => t.title)).size === ch39.themes.length,
);
check(
  'chapter 39 carries the Purgatory through-line',
  carries(ch39, [
    'chootboglitanical period',
    'teshgekdnel',
    'geneotriamazikamnian contact',
    'poisoninoskirian',
  ]),
);
check(
  'chapter 39 keeps the three being-foods',
  carries(ch39, ['amarloos', 'amarkhoodan', 'conscious labor']),
);
await go('#/read/tales/39');
check('chapter 39 view shows its title', text().includes('The Holy Planet “Purgatory”'));
check(
  'chapter 39 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch39.themes.length}`) && text().includes(`1 / ${ch39slides}`),
);
for (let i = 0; i < ch39slides + 2; i++) await key('ArrowRight');
check('chapter 39 reaches its end', text().includes('End of chapter'));

// --- Chapter 29: rebuilt from the fruits-and-blossoms material ---
const { tales4: t4b } = await server.ssrLoadModule('/src/data/tales4.ts');
const ch29 = t4b.find((c) => c.id === 'tales-29');
check('chapter 29 exists', !!ch29);
const ch29slides = ch29.themes.length + ch29.cards.length;
check('chapter 29 has 54 themes', ch29.themes.length === 54, ch29.themes.length + ' themes');
check('chapter 29 has 182 cards', ch29.cards.length === 182, ch29.cards.length + ' cards');
check(
  'every chapter 29 card points at a real theme',
  ch29.cards.every((c) => c.theme >= 0 && c.theme < ch29.themes.length),
);
check(
  'every chapter 29 theme has at least one card',
  ch29.themes.every((_, ti) => ch29.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 29 themes are balanced',
  Math.max(...ch29.themes.map((_, ti) => ch29.cards.filter((c) => c.theme === ti).length)) <= 8,
);
check(
  'chapter 29 titles are unique',
  new Set(ch29.themes.map((t) => t.title)).size === ch29.themes.length,
);
check(
  'chapter 29 carries the two-inheritance through-line',
  ch29.cards.some((c) => c.idea.includes('cinque contra uno')) &&
    ch29.cards.some((c) => c.idea.includes('pouring from the empty into the void')) &&
    ch29.cards.some((c) => c.idea.includes('Latinaki')) &&
    ch29.cards.some((c) => c.idea.includes('Hellenaki')),
);
check(
  'chapter 29 keeps the itoklanotz explanation',
  ch29.cards.some((c) => c.idea.includes('fulasnitamnian')) &&
    ch29.cards.some((c) => c.idea.includes('bobbinkandelnosts')) &&
    ch29.cards.some((c) => c.idea.includes('iransamkeep')) &&
    ch29.cards.some((c) => c.idea.includes('seven exterior factors')),
);
await go('#/read/tales/29');
check(
  'chapter 29 view shows its title',
  text().includes('The Fruits of Former Civilizations and the Blossoms of the Contemporary'),
);
check(
  'chapter 29 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch29.themes.length}`) && text().includes(`1 / ${ch29slides}`),
);
for (let i = 0; i < ch29slides + 2; i++) await key('ArrowRight');
check('chapter 29 reaches its end', text().includes('End of chapter'));

// --- Chapter 23: rebuilt from the fourth-sojourn material ---
const { tales3: t3b } = await server.ssrLoadModule('/src/data/tales3.ts');
const ch23 = t3b.find((c) => c.id === 'tales-23');
check('chapter 23 exists', !!ch23);
const ch23slides = ch23.themes.length + ch23.cards.length;
check('chapter 23 has 59 themes', ch23.themes.length === 59, ch23.themes.length + ' themes');
check('chapter 23 has 205 cards', ch23.cards.length === 205, ch23.cards.length + ' cards');
check(
  'every chapter 23 card points at a real theme',
  ch23.cards.every((c) => c.theme >= 0 && c.theme < ch23.themes.length),
);
check(
  'every chapter 23 theme has at least one card',
  ch23.themes.every((_, ti) => ch23.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 23 themes are balanced',
  Math.max(...ch23.themes.map((_, ti) => ch23.cards.filter((c) => c.theme === ti).length)) <= 10,
);
check(
  'chapter 23 titles are unique',
  new Set(ch23.themes.map((t) => t.title)).size === ch23.themes.length,
);
check(
  'chapter 23 carries the Ape-question through-line',
  ch23.cards.some((c) => c.idea.includes('Gornahoor Harharkh')) &&
    ch23.cards.some((c) => c.idea.includes('teskooano')) &&
    ch23.cards.some((c) => c.idea.includes('exio\u00ebhary')) &&
    ch23.cards.some((c) => c.idea.includes('Menitkel')),
);
check(
  'chapter 23 keeps the Akhldann material',
  ch23.cards.some((c) => c.idea.includes('Society of Akhldanns')) &&
    ch23.cards.some((c) => c.idea.includes('Belcultassi')) &&
    ch23.cards.some((c) => c.idea.includes('korkaptilnian thought-tape')) &&
    ch23.cards.some((c) => c.idea.includes('oblekioonerish')),
);
await go('#/read/tales/23');
check(
  'chapter 23 view shows its title',
  text().includes('The Fourth Personal Sojourn of Beelzebub on the Planet Earth'),
);
check(
  'chapter 23 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch23.themes.length}`) && text().includes(`1 / ${ch23slides}`),
);
for (let i = 0; i < ch23slides + 2; i++) await key('ArrowRight');
check('chapter 23 reaches its end', text().includes('End of chapter'));

// --- Chapter 19: rebuilt from the second-descent material ---
const { tales3: t3c } = await server.ssrLoadModule('/src/data/tales3.ts');
const ch19 = t3c.find((c) => c.id === 'tales-19');
check('chapter 19 exists', !!ch19);
const ch19slides = ch19.themes.length + ch19.cards.length;
check('chapter 19 has 56 themes', ch19.themes.length === 56, ch19.themes.length + ' themes');
check('chapter 19 has 199 cards', ch19.cards.length === 199, ch19.cards.length + ' cards');
check(
  'every chapter 19 card points at a real theme',
  ch19.cards.every((c) => c.theme >= 0 && c.theme < ch19.themes.length),
);
check(
  'every chapter 19 theme has at least one card',
  ch19.themes.every((_, ti) => ch19.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 19 themes are balanced',
  Math.max(...ch19.themes.map((_, ti) => ch19.cards.filter((c) => c.theme === ti).length)) <= 10,
);
check(
  'chapter 19 titles are unique',
  new Set(ch19.themes.map((t) => t.title)).size === ch19.themes.length,
);
check(
  'chapter 19 carries the Koorkalai through-line',
  ch19.cards.some((c) => c.idea.includes('Ashhark')) &&
    ch19.cards.some((c) => c.idea.includes('Abdil')) &&
    ch19.cards.some((c) => c.idea.includes('Koorkalai')) &&
    ch19.cards.some((c) => c.idea.includes('selchanakh')),
);
check(
  'chapter 19 keeps the geography and the second catastrophe',
  ch19.cards.some((c) => c.idea.includes('Grabontzi')) &&
    ch19.cards.some((c) => c.idea.includes('center of gravity')) &&
    ch19.cards.some((c) => c.idea.includes('Oxoseria')) &&
    ch19.cards.some((c) => c.idea.includes('Tikliamish')),
);
check(
  'chapter 19 keeps the argument against sacrifice',
  ch19.cards.some((c) => c.idea.includes('field of hope')) &&
    ch19.cards.some((c) => c.idea.includes('Arhoonilo')) &&
    ch19.cards.some((c) => c.idea.includes('eighteenth commandment')) &&
    ch19.cards.some((c) => c.idea.includes('Setrenotsinarco')),
);
await go('#/read/tales/19');
check(
  'chapter 19 view shows its title',
  text().includes('Beelzebub\u2019s Tales About His Second Descent onto the Planet Earth'),
);
check(
  'chapter 19 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch19.themes.length}`) && text().includes(`1 / ${ch19slides}`),
);
for (let i = 0; i < ch19slides + 2; i++) await key('ArrowRight');
check('chapter 19 reaches its end', text().includes('End of chapter'));

// --- Chapter 27: rebuilt from the Ashiata Shiemash material ---
const { tales4: t4c } = await server.ssrLoadModule('/src/data/tales4.ts');
const ch27 = t4c.find((c) => c.id === 'tales-27');
check('chapter 27 exists', !!ch27);
const ch27slides = ch27.themes.length + ch27.cards.length;
check('chapter 27 has 65 themes', ch27.themes.length === 65, ch27.themes.length + ' themes');
check('chapter 27 has 174 cards', ch27.cards.length === 174, ch27.cards.length + ' cards');
check(
  'every chapter 27 card points at a real theme',
  ch27.cards.every((c) => c.theme >= 0 && c.theme < ch27.themes.length),
);
check(
  'every chapter 27 theme has at least one card',
  ch27.themes.every((_, ti) => ch27.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 27 themes are balanced',
  Math.max(...ch27.themes.map((_, ti) => ch27.cards.filter((c) => c.theme === ti).length)) <= 10,
);
check(
  'chapter 27 titles are unique',
  new Set(ch27.themes.map((t) => t.title)).size === ch27.themes.length,
);
check(
  'chapter 27 carries the Djoolfapal through-line',
  ch27.cards.some((c) => c.idea.includes('Djoolfapal')) &&
    ch27.cards.some((c) => c.idea.includes('Tchaftantoori')) &&
    ch27.cards.some((c) => c.idea.includes('Heeshtvori')) &&
    ch27.cards.some((c) => c.idea.includes('Poundoliro')),
);
check(
  'chapter 27 keeps the kundabuffer and egoism material',
  ch27.cards.some((c) => c.idea.includes('kundabuffer')) &&
    ch27.cards.some((c) => c.idea.includes('transapalnian')) &&
    ch27.cards.some((c) => c.idea.includes('being-obligolnian strivings')) &&
    ch27.cards.some((c) => c.idea.includes('essence-power')),
);
check(
  'chapter 27 keeps the remorse-of-conscience passage',
  ch27.cards.some((c) => c.idea.includes('teskooano')) &&
    ch27.cards.some((c) => c.idea.includes('remorse of conscience')) &&
    ch27.cards.some((c) => c.idea.includes('Trogoautoegocrat')) &&
    ch27.cards.some((c) => c.idea.includes('priest-state')),
);
await go('#/read/tales/27');
check(
  'chapter 27 view shows its title',
  text().includes('The Organization for Man\u2019s Existence Created by the Very Saintly Ashiata Shiemash'),
);
check(
  'chapter 27 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch27.themes.length}`) && text().includes(`1 / ${ch27slides}`),
);
for (let i = 0; i < ch27slides + 2; i++) await key('ArrowRight');
check('chapter 27 reaches its end', text().includes('End of chapter'));

// --- Chapter 21: rebuilt from the Pearl-land / Saint Buddha material ---
const { tales3: t3d } = await server.ssrLoadModule('/src/data/tales3.ts');
const ch21 = t3d.find((c) => c.id === 'tales-21');
check('chapter 21 exists', !!ch21);
const ch21slides = ch21.themes.length + ch21.cards.length;
check('chapter 21 has 58 themes', ch21.themes.length === 58, ch21.themes.length + ' themes');
check('chapter 21 has 198 cards', ch21.cards.length === 198, ch21.cards.length + ' cards');
check(
  'every chapter 21 card points at a real theme',
  ch21.cards.every((c) => c.theme >= 0 && c.theme < ch21.themes.length),
);
check(
  'every chapter 21 theme has at least one card',
  ch21.themes.every((_, ti) => ch21.cards.some((c) => c.theme === ti)),
);
check(
  'chapter 21 themes are balanced',
  Math.max(...ch21.themes.map((_, ti) => ch21.cards.filter((c) => c.theme === ti).length)) <= 10,
);
check(
  'chapter 21 titles are unique',
  new Set(ch21.themes.map((t) => t.title)).size === ch21.themes.length,
);
check(
  'chapter 21 carries the Pearl-land through-line',
  ch21.cards.some((c) => c.idea.includes('Arguenia')) &&
    ch21.cards.some((c) => c.idea.includes('Kaiamon')) &&
    ch21.cards.some((c) => c.idea.includes('Pearl-land')) &&
    ch21.cards.some((c) => c.idea.includes('Hindustan')),
);
check(
  'chapter 21 keeps the kundabuffer and predisposition material',
  ch21.cards.some((c) => c.idea.includes('organ kundabuffer')) &&
    ch21.cards.some((c) => c.idea.includes('predisposition')) &&
    ch21.cards.some((c) => c.idea.includes('saliakooriapi')) &&
    ch21.cards.some((c) => c.idea.includes('transapalnian')),
);
check(
  'chapter 21 keeps the Saint Buddha and Prana material',
  ch21.cards.some((c) => c.idea.includes('Saint Buddha')) &&
    ch21.cards.some((c) => c.idea.includes('Holy Prana')) &&
    ch21.cards.some((c) => c.idea.includes('instincto-titillarian')) &&
    ch21.cards.some((c) => c.idea.includes('kundalina')),
);
check(
  'chapter 21 keeps the wiseacring and monasteries material',
  ch21.cards.some((c) => c.idea.includes('wiseacring')) &&
    ch21.cards.some((c) => c.idea.includes('monasteries')) &&
    ch21.cards.some((c) => c.idea.includes('Saint Kirmininasha')) &&
    ch21.cards.some((c) => c.idea.includes('Tibet')),
);
await go('#/read/tales/21');
check(
  'chapter 21 view shows its title',
  text().includes('The First Visit of Beelzebub to India'),
);
check(
  'chapter 21 reader opens on theme 1',
  text().includes(`Theme 1 of ${ch21.themes.length}`) && text().includes(`1 / ${ch21slides}`),
);
for (let i = 0; i < ch21slides + 2; i++) await key('ArrowRight');
check('chapter 21 reaches its end', text().includes('End of chapter'));

// --- Glossary / settings ---
await go('#/glossary');
check('glossary renders', text().includes('Words and names') && text().includes('Heptaparaparshinokh'));
await go('#/settings');
check('settings renders', text().includes('Reading preferences') && text().includes('Keyboard shortcuts'));

// --- Import own copy ---
const sample = `Mr. Smith arrived at 3 p.m. He was late. "I am not surprised," she said. "You always are." This is a very long sentence that keeps going and going; it has a second clause; and then a third clause which is also long, so the reader would otherwise lose the thread before reaching the end of it. Was it worth the wait? Yes!`;
await go('#/copy/tales/1');
const ta = document.querySelector('textarea');
await act(async () => {
  const setter = Object.getOwnPropertyDescriptor(w.HTMLTextAreaElement.prototype, 'value').set;
  setter.call(ta, sample);
  ta.dispatchEvent(new w.Event('input', { bubbles: true }));
});
await flush();
const m = text().match(/(\d+) sentences ·/);
check('splits pasted text into sentences', !!m && Number(m[1]) >= 6, m ? m[1] + ' sentences' : 'no count');
const save = [...document.querySelectorAll('button')].find((b) => /Save and read/.test(b.textContent));
await act(async () => { save.click(); });
await flush();
// The custom reader reads the chapter back from IndexedDB after the save, so
// the assertions below need that write to have landed first.
await new Promise((r) => setTimeout(r, 400));
await flush();
check('save opens the imported chapter', w.location.hash === '#/read/custom/tales/1', w.location.hash);
check('imported reader shows the first sentence', text().includes('Mr. Smith arrived at 3 p.m.'));
check('imported reader has a paraphrase panel', text().includes('Paraphrase') && !!document.querySelector('textarea[placeholder*="own words"]'));
const total = text().match(/\d+ \/ (\d+)/);
await key('ArrowRight');
check('imported reader advances', text().includes('He was late.') && /2 \/ \d+/.test(text()));
console.log('deck size:', total && total[1]);

await server.close();
const failed = results.filter((r) => !r).length;
console.log(failed === 0 ? '\nALL PASS' : `\n${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
