# All and Everything — a reader

A calm, slide-style reader and study guide for G. I. Gurdjieff's *All and Everything* (ten books in three series):

1. **Beelzebub's Tales to His Grandson** — 48 chapters
2. **Meetings with Remarkable Men** — 11 chapters
3. **Life Is Real Only Then, When "I Am"** — 8 chapters

## About the text

The three books are still under copyright (published 1950, 1963 and 1975), so **the text itself is not included in this app**. What is included is original material written for this reader:

- a **thematic breakdown** of every chapter (3–5 themes, each with a short summary);
- **idea slides**: one sentence per slide stating one idea from the chapter in plain words, each with a **paraphrase**;
- a **glossary** of Gurdjieff's terms and names.

To read the actual text one sentence at a time, use **My copy**: paste a chapter from an edition you own (or upload a `.txt` file) and the app splits it into sentences and shows them one per slide. Imported text is stored only in your browser (IndexedDB).

## Features

- **One sentence per slide.** Next with the arrow key, Space, the button, or a swipe.
- **Paraphrase panel** under each idea; toggle with `P`.
- **Themes**: every chapter opens with theme slides; the chapter page lists all themes and lets you jump to any idea.
- **Glossary**: terms are underlined in the reader; click one to see its meaning.
- **Progress, bookmarks, three reading themes** (light, sepia, dark), five text sizes, focus mode.
- **AI paraphrase for imported text** (optional): bring your own OpenAI-compatible endpoint and key. The key stays in your browser and is sent only to the endpoint you configure. Without it, you can write your own paraphrase for each sentence.
- **Phone-friendly**: bottom navigation, swipe between slides, large touch targets, text-size buttons in the reader, safe-area padding for notched screens.
- **Installable (PWA)**: add it to your home screen and it opens full screen. A service worker caches the app and every chapter guide, so it works offline. No account, no tracking.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `→` `Space` `J` | Next slide |
| `←` `K` | Previous slide |
| `P` | Show or hide the paraphrase |
| `B` | Bookmark the slide |
| `F` | Focus mode |
| `Esc` | Leave the reader |

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # static site in dist/
npm run preview  # serve the build locally
npm test         # headless smoke test (jsdom)
```

The build uses a relative base path, so `dist/` can be hosted from any folder or sub-path (for example GitHub Pages). It must be served over HTTP; opening `index.html` straight from disk will not load the modules.

After `vite build`, `scripts/inject-sw.mjs` writes the list of built files into `dist/sw.js`. The service worker is only registered in production builds, so `npm run dev` never caches anything.

The manifest deliberately has no `id`. A relative `id` such as `./` is resolved against the origin of `start_url`, not the app's folder, so two apps hosted under the same domain (for example two GitHub Pages project sites) would share one identity and Chrome would mix up their names, icons and content. Without an `id`, the identity is `start_url`, which is unique per app.

## Project layout

```
src/
  data/            chapter guides (themes + idea slides), glossary, book metadata
    tales1..5.ts   Beelzebub's Tales, chapters 1–48
    meetings.ts    Meetings with Remarkable Men
    life.ts        Life Is Real Only Then, When "I Am"
  components/      Library, ChapterView, Reader, CustomPage, CustomReader, Glossary, Settings
  lib/             sentence splitter, slide deck builder, storage, optional AI paraphrase, install prompt
public/            manifest.webmanifest, sw.js (service worker), icons
scripts/           inject-sw.mjs: adds the built file list to the service worker
tests/             smoke test that renders the app and walks the main flows
```

## Editing the guides

Each chapter is a plain object:

```ts
{
  id: 'tales-1', book: 'tales', n: 1, label: 'Chapter 1', part: 'First Book',
  title: 'The Arousing of Thought',
  gist: 'One or two sentences on what the chapter is about.',
  themes: [{ title: '…', summary: '…' }],
  cards: [{ theme: 0, idea: 'One sentence stating one idea.', plain: 'The paraphrase.' }],
}
```

`theme` is the index of the theme the card belongs to. The reader builds the slide deck from this: one title slide per theme, then its cards.

## Note on sources

The guides were written from a general knowledge of the books and checked against publicly available chapter outlines and synopses. They are summaries and paraphrases in new words, not quotations. If you spot an error in a summary, please open an issue or edit the file.
