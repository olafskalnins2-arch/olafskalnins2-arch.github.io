"""Evens out broad brightness jumps between frames of one shot and leaves the detail alone. For fast parts without motion blur, whose reflections flash.
python deflicker.py <graded dir> <first> <last> <out dir>"""
import sys, os, cv2, numpy as np
d, a, b, o = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; os.makedirs(o, exist_ok=True); I = [cv2.imread(f'{d}/f{f:04d}.png').astype('f4') for f in range(a, b+1)]; h, w = I[0].shape[:2]
L = np.stack([np.log(cv2.GaussianBlur(cv2.resize(i.mean(2), (w//8, h//8), interpolation=cv2.INTER_AREA), (0, 0), w/8/11)+4) for i in I]); n = len(L); k = np.arange(n)
for i in range(n):   # a straight line through the frames around, so slow changes of light stay
    j = np.arange(max(0, i-4), min(n, i+5)); q = np.exp(-((j-i)/2.2)**2); q /= q.sum(); x = j-(q*j).sum(); s = np.tensordot(q, L[j], 1)+(i-(q*j).sum())*np.tensordot(q*x, L[j], 1)/(q*x*x).sum()
    g = cv2.resize(np.exp(np.clip(s-L[i], -.2, .2)), (w, h), interpolation=cv2.INTER_CUBIC); cv2.imwrite(f'{o}/f{a+i:04d}.png', np.clip(I[i]*g[..., None]+np.random.default_rng(i).random((h, w, 1))-.5, 0, 255).round().astype('u1'))
