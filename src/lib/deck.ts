import type { Chapter, Slide } from '../types';

/**
 * Turns a chapter's thematic breakdown into a deck of slides.
 * Each theme gets a title slide, followed by one slide per idea.
 */
export function buildDeck(chapter: Chapter): Slide[] {
  const slides: Slide[] = [];
  chapter.themes.forEach((theme, themeIndex) => {
    slides.push({ kind: 'theme', index: slides.length, themeIndex, title: theme.title, summary: theme.summary });
    chapter.cards.forEach((card, cardIndex) => {
      if (card.theme === themeIndex) {
        slides.push({ kind: 'card', index: slides.length, cardIndex, themeIndex, idea: card.idea, plain: card.plain });
      }
    });
  });
  return slides;
}

/** One slide per sentence of an imported chapter. */
export function buildSentenceDeck(sentences: string[]): Slide[] {
  return sentences.map((text, sentenceIndex) => ({ kind: 'sentence', index: sentenceIndex, sentenceIndex, text }));
}

export function deckIndexOfCard(chapter: Chapter, cardIndex: number): number {
  return buildDeck(chapter).findIndex((s) => s.kind === 'card' && s.cardIndex === cardIndex);
}
