import {SEGMENTS, WORDS, FPS, sceneFrames} from './timeline';

export type Hit = {f: number; s: string; v?: number};
const S = (i: number) => sceneFrames(i).from;
const W = (seg: number, w: string) => {
  const x = WORDS.find((k) => k.seg === seg && k.w.toLowerCase().startsWith(w.toLowerCase()));
  return x ? Math.round(x.s * FPS) : 0;
};
const range = (a: number, b: number, step: number) => Array.from({length: Math.floor((b - a) / step) + 1}, (_, i) => a + i * step);

const hits: Hit[] = [];
const h = (f: number, s: string, v = 0.5) => hits.push({f: Math.max(0, Math.round(f)), s, v});

// scene transitions: alternating whip / whoosh
SEGMENTS.forEach((_, i) => {
  if (i > 0) h(S(i) - 2, i % 2 ? 'whip' : 'whoosh', 0.45);
});
// 0 — wake up on scale
h(0, 'pop_up', 0.5); h(10, 'boing', 0.35);
range(20, 54, 3).forEach((f) => h(f, 'tick', 0.25));
h(45, 'impact', 0.6); h(47, 'kaching', 0.4); h(82, 'stamp', 0.5); h(83, 'buzzer', 0.25);
// 1 — WHAT?!
h(S(1), 'scratch', 0.6); h(S(1) + 1, 'impact', 0.5); h(S(1) + 3, 'boing', 0.4);
// 2 — scale != fat meter
h(S(2) + 2, 'pop_up', 0.45); h(S(2) + 6, 'pop', 0.4); h(S(2) + 14, 'ding', 0.25); h(W(2, 'fat'), 'stamp', 0.35);
// 3 — everything (6 items burst)
h(S(3), 'sparkle', 0.4);
range(0, 5, 1).forEach((i) => h(S(3) + 4 + i * 4, i % 2 ? 'pop' : 'pop_up', 0.4));
// 4 — water / muscle / food
h(W(4, 'water'), 'drop', 0.55); h(W(4, 'water') + 2, 'bubble', 0.35);
h(W(4, 'muscle'), 'stamp', 0.45); h(W(4, 'muscle') + 2, 'pop', 0.35);
h(W(4, 'food'), 'pop_up', 0.45); h(W(4, 'stomach'), 'bubble', 0.3);
// 5 — ALL OF IT slam
h(S(5) + 8, 'impact', 0.7); h(S(5) + 10, 'stamp', 0.4); h(S(5) + 12, 'kick', 0.4); h(S(5) + 14, 'ding', 0.2);
// 6 — crazy part
h(S(6), 'thud', 0.6); h(S(6) + 4, 'glitch', 0.3); h(S(6) + 18, 'riser', 0.2);
// 7 — salt / carbs / hormones / water
const s7 = S(7);
h(s7 + 3, 'pop_up', 0.4); h(s7 + 5, 'rattle', 0.45); h(s7 + 9, 'pop', 0.35);
h(W(7, 'eating') - 1, 'whoosh', 0.35); h(W(7, 'eating') + 2, 'pop_up', 0.4); h(W(7, 'eating') + 7, 'pop_up', 0.35); h(W(7, 'carbohydrates'), 'boing', 0.25);
h(W(7, 'hormonal') - 5, 'whip', 0.35); h(W(7, 'hormonal') - 3, 'glitch', 0.25); h(W(7, 'hormonal'), 'sparkle', 0.4);
h(W(7, 'can') - 1, 'whoosh', 0.35); h(W(7, 'can'), 'pop', 0.4);
range(W(7, 'can') + 4, SEGMENTS[7].end * FPS - 4, 9).forEach((f, i) => h(f, i % 2 ? 'drop' : 'bubble', 0.3));
range(W(7, 'can') + 2, SEGMENTS[7].end * FPS - 4, 4).forEach((f) => h(f, 'tick', 0.15));
h(W(7, 'water'), 'ding', 0.3);
// 8 — sudden increase
h(S(8) + 2, 'impact', 0.4);
range(S(8) + 4, S(8) + 22, 2).forEach((f) => h(f, 'tick', 0.25));
h(S(8) + 8, 'rise_short', 0.5); h(S(8) + 22, 'kaching', 0.4);
// 9 — NOT fat
h(S(9) + 2, 'pop_up', 0.4); h(S(9) + 6, 'boing', 0.25);
h(W(9, 'nothing'), 'stamp', 0.65); h(W(9, 'nothing') + 1, 'buzzer', 0.35); h(W(9, 'fat'), 'pop', 0.35);
// 10 — stop judging
h(S(10), 'stamp', 0.55); h(S(10) + 8, 'kick', 0.6); h(S(10) + 10, 'whoosh', 0.4);
h(S(10) + 22, 'pop_up', 0.4);
range(S(10) + 24, S(10) + 62, 3).forEach((f) => h(f, 'pop', 0.18));
h(S(10) + 62, 'ding', 0.35);
// 11 — finale
h(S(11) - 39, 'riser', 0.35);
h(S(11), 'impact', 0.65); h(S(11) + 2, 'horn', 0.35); h(S(11) + 4, 'sparkle', 0.45);
h(S(11) + 20, 'pop', 0.45); h(S(11) + 38, 'stamp', 0.45); h(S(11) + 40, 'kaching', 0.35);
h(S(11) + 55, 'sparkle', 0.35); h(S(11) + 70, 'horn', 0.25);
// soft pop on every highlighted caption word
WORDS.filter((w) => w.hot).forEach((w) => h(w.s * FPS, 'pop', 0.15));

export const HITS = hits;
