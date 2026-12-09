// Segment timings come from ffmpeg silence detection on the voiceover.
export const FPS = 30;
export const DURATION_S = 30.75;

export type Seg = {
  id: number;
  text: string;
  start: number;
  end: number;
  hot: string[]; // highlighted words
};

export const SEGMENTS: Seg[] = [
  {id: 0, text: 'YOU CAN WAKE UP TWO KILOS HEAVIER WITHOUT GAINING ANY FAT!', start: 0.05, end: 3.7, hot: ['TWO', 'KILOS', 'FAT!']},
  {id: 1, text: 'WHAT?!', start: 3.89, end: 4.59, hot: ['WHAT?!']},
  {id: 2, text: "Your bathroom scale doesn't measure just fat.", start: 4.9, end: 7.35, hot: ['scale', 'fat.']},
  {id: 3, text: 'It measures EVERYTHING.', start: 7.59, end: 9.09, hot: ['EVERYTHING.']},
  {id: 4, text: 'Water, muscle, food in your stomach...', start: 9.43, end: 11.58, hot: ['Water,', 'muscle,', 'food']},
  {id: 5, text: 'ALL OF IT.', start: 11.86, end: 12.45, hot: ['ALL', 'IT.']},
  {id: 6, text: "And here's the crazy part.", start: 12.8, end: 14.11, hot: ['crazy']},
  {id: 7, text: 'A salty meal, eating more carbohydrates, or hormonal changes can make your body hold onto extra water.', start: 14.4, end: 20.41, hot: ['salty', 'carbohydrates,', 'hormonal', 'water.']},
  {id: 8, text: 'So that sudden weight increase?', start: 20.68, end: 22.24, hot: ['sudden', 'weight']},
  {id: 9, text: 'It might have NOTHING to do with fat gain!', start: 22.45, end: 24.56, hot: ['NOTHING', 'fat']},
  {id: 10, text: 'Stop judging your progress by a single weigh-in.', start: 24.82, end: 27.47, hot: ['Stop', 'single']},
  {id: 11, text: 'YOUR BODY IS MUCH MORE COMPLICATED THAN THAT SCALE!', start: 27.75, end: 30.7, hot: ['BODY', 'COMPLICATED']},
];

export type Word = {w: string; s: number; e: number; hot: boolean; seg: number};

// Distribute words across a segment weighted by character count.
export const WORDS: Word[] = SEGMENTS.flatMap((seg) => {
  const words = seg.text.split(' ');
  const weights = words.map((w) => w.replace(/[^\w]/g, '').length + 1.5);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = seg.start;
  return words.map((w, i) => {
    const d = ((seg.end - seg.start) * weights[i]) / total;
    const out = {w, s: t, e: t + d, hot: seg.hot.includes(w), seg: seg.id};
    t += d;
    return out;
  });
});

// Scene boundaries: each scene runs from its segment start until the next segment begins.
export const sceneFrames = (i: number) => {
  const from = i === 0 ? 0 : Math.round(SEGMENTS[i].start * FPS) - 3;
  const to = i === SEGMENTS.length - 1 ? Math.round(DURATION_S * FPS) : Math.round(SEGMENTS[i + 1].start * FPS) - 3;
  return {from, dur: to - from};
};
