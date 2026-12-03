import { clamp, ss } from './core';
// ===== LIP SYNC (engine v0.5). Fixed engine file: do not change per story.
// tools/words.py already writes a start and an end for EVERY SPOKEN WORD into src/words_<name>.json. Nothing used to
// read it, which is why mouths never moved. This turns those word times into a jaw opening, and src/Player3.tsx hands
// the value to the set as `v.lip` so a person can be given `talk={v.lip}`.
//
// WHAT IT IS AND IS NOT
// This is JAW TIMING, not phoneme-accurate visemes. The word times themselves are estimated (Kokoro gives sentence
// times, words.py shares each sentence out by letter weight), so aiming for exact mouth shapes would be false
// precision. What it does give - a mouth that opens while a word is spoken, wider on open vowels, closed in the gaps,
// shut on a closing consonant - is what reads as talking at any distance this channel ever frames a face.
//
// LAWS IT KEEPS
//   * SMOOTH: the jaw eases open and closed (smoothstep). It never snaps, and never strobes between words.
//   * CLOSED WHEN SILENT: between sentences the mouth is shut, not left hanging open.
//   * ONE SPEAKER AT A TIME: a unit carries `who`, so only the person with that voice tag moves their mouth.
export type Word = { w: string; s: number; e: number };
export type WordUnit = { s: number; e: number; who?: string; i?: number; words?: Word[] };
export type Words = { units: WordUnit[] } | null | undefined;

// how wide the jaw opens for a word, from the vowels in it.
// 'a' and 'o' are open vowels, 'e'/'u' middling, 'i'/'y' narrow; a word with no vowel at all barely opens.
const openness = (w: string): number => {
  const l = w.toLowerCase().replace(/[^a-z]/g, '');
  if (!l) return 0;
  let best = 0.22, n = 0;
  for (const ch of l) {
    const v = ch === 'a' || ch === 'o' ? 1 : ch === 'e' || ch === 'u' ? 0.72 : ch === 'i' || ch === 'y' ? 0.52 : 0;
    if (v > 0) { n++; best = Math.max(best, v); }
  }
  // a long word is not louder, so cap the gain; a word that ends in a closing consonant finishes shut
  return clamp(best * (n > 2 ? 0.92 : 1), 0, 1);
};
const closesAtEnd = (w: string) => /[mbp]\W*$/i.test(w);
const syllables = (w: string) => Math.max(1, (w.toLowerCase().match(/[aeiouy]+/g) || ['x']).length);

// find the unit covering t (the units are in order, so this is a binary search)
const unitAt = (U: WordUnit[], t: number): WordUnit | null => {
  let lo = 0, hi = U.length - 1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (t < U[m].s) hi = m - 1;
    else if (t > U[m].e) lo = m + 1;
    else return U[m];
  }
  return null;
};

/** Who is speaking at time t, or null in a silence. A set can use this to pick which person to animate. */
export const speakerAt = (W: Words, t: number): string | null => {
  const u = W && W.units && W.units.length ? unitAt(W.units, t) : null;
  return u ? (u.who || 'nar') : null;
};

/** Jaw opening 0..1 at absolute time t (seconds from the start of the video).
 *  `who` limits it to one voice tag: pass the tag of the person you are animating, or leave it out for the narrator. */
export const jawAt = (W: Words, t: number, who?: string): number => {
  if (!W || !W.units || !W.units.length) return 0;
  const u = unitAt(W.units, t);
  if (!u) return 0;                                       // silence between sentences: the mouth is shut
  if (who && (u.who || 'nar') !== who) return 0;           // somebody else is talking
  const ws = u.words;
  if (!ws || !ws.length) {
    // no word breakdown for this unit: fall back to a steady speaking motion across the sentence
    return 0.42 + 0.18 * Math.sin((t - u.s) * 11);
  }
  // the word being said right now (or the gap after the last one)
  let w: Word | null = null;
  for (let i = 0; i < ws.length; i++) {
    if (t >= ws[i].s && t <= ws[i].e) { w = ws[i]; break; }
    if (t < ws[i].s) break;
  }
  if (!w) return 0;                                        // a gap between words: shut
  const len = Math.max(0.06, w.e - w.s);
  const p = clamp((t - w.s) / len);                        // 0..1 through the word
  const amp = openness(w.w);
  // envelope: ease open over the first fifth, hold, ease shut over the last quarter (or fully shut on m/b/p)
  const open = ss(p / 0.2);
  const shut = 1 - ss((p - 0.75) / 0.25) * (closesAtEnd(w.w) ? 1 : 0.72);
  // syllable wobble, so a long word does not hold one static gape
  const syl = syllables(w.w);
  const wob = syl > 1 ? 0.78 + 0.22 * Math.cos(p * Math.PI * 2 * (syl - 1)) : 1;
  return clamp(amp * open * shut * wob, 0, 1);
};
