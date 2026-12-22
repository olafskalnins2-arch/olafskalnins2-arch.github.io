/* Swiss lever escapement in its own frame: pallet pivot at (0,0), escape wheel centre at (0,-3),
   balance centre at (0,3.9). The wheel turns anticlockwise. Its position is not animated by hand:
   for each fork angle it advances until a tooth touches a pallet stone. */
const D = Math.PI / 180, R = 2.6, CY = -3;
export const PIN = .7, PINR = .11, BY = 3.9, SWING = 28.5;
const at = (r, a) => [r * Math.cos(a * D), CY + r * Math.sin(a * D)];
// one tooth, as [radius, degrees from its locking corner]
export const TOOTH = [[1.95, -13], [2.02, -9], [2.34, -6.6], [2.66, -4.4], [2.6, 0], [2.3, -2.4], [2, -5]];
// stones: locking corner, let-off corner (deeper, so the end face slopes and takes the push), then the back
const stone = a => [at(R + .082, a), at(R - .048, a + 5.9), at(R + .85, a + 4.6), at(R + .85, a + .2)];
export const STONES = [stone(60), stone(120)];
const arc = (r, a, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => at(r, a + (b - a) * i / n));
export const FORK = [...arc(2.93, 132, 57), ...arc(3.42, 57, 82, 8), [.15, 1], [.12, 2.55], [.4, 2.8], [.4, 3.14], [.32, 3.25], [.19, 3.25], [.17, 3.02], [-.17, 3.02], [-.19, 3.25], [-.32, 3.25], [-.4, 3.14], [-.4, 2.8], [-.12, 2.55], [-.15, 1], ...arc(3.42, 98, 132, 8)];
export const forkAngle = th => { const t = Math.max(-SWING, Math.min(SWING, th)) * D; return -Math.atan(PIN * Math.sin(t) / (BY - PIN * Math.cos(t))); };
export const rot = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return p.map(([x, y]) => [x * c - y * s, x * s + y * c]); };
export const tooth = (i, deg) => TOOTH.map(([r, a]) => at(r, 60 + i * 24 + deg + a));
const side = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const inside = (p, q) => { let r = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i][1] > p[1]) !== (q[j][1] > p[1]) && p[0] < (q[j][0] - q[i][0]) * (p[1] - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) r = !r; return r; };
export function hit(A, B) { for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) { const a = A[i], b = A[(i + 1) % A.length], c = B[j], d = B[(j + 1) % B.length]; if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0) return true; } return inside(A[0], B) || inside(B[0], A); }
export function blocked(alpha, deg) { const s = STONES.map(p => rot(p, alpha)); for (let i = -2; i <= 5; i++) { const t = tooth(i, deg % 24); if (s.some(q => hit(t, q))) return true; } return false; }

// Wheel angle (degrees) against fork angle, for the two halves of the cycle
const A = -forkAngle(SWING), N = 1200, FINE = .02, GAP = .12, FASTEST = .09;
function half(from, start) { const out = []; let w = start; for (let i = 0; i <= N; i++) { const a = from * A * (1 - 2 * i / N); let go = 0; while (go < FASTEST && !blocked(a, w + go + GAP)) go += FINE; if (!go) while (blocked(a, w + GAP / 2) && go > -1) { w -= FINE; go -= FINE; } else w += go; out.push(w); } return out; }
let first = half(-1, -.1), second = half(1, first[N]); first = half(-1, second[N] - 24); second = half(1, first[N]);
const read = (t, i) => { const k = Math.min(N - 1, Math.max(0, Math.floor(i))); return t[k] + (t[k + 1] - t[k]) * Math.min(1, Math.max(0, i - k)); };
// steps of the escape wheel (12 degrees each) at balance swing m, given the fork angle
export const wheelSteps = (m, alpha) => m % 2 ? m - 1 + read(first, (alpha / A + 1) / 2 * N) / 12 : m - 2 + read(second, (1 - alpha / A) / 2 * N) / 12;
export const tables = { first, second };
