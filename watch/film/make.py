# /// script
# requires-python = "==3.13.*"
# dependencies = ["bpy==5.3.1", "numpy", "scipy", "opencv-python-headless", "openexr", "imageio-ffmpeg"]
# ///
"""The whole film on one computer with an NVIDIA card (Windows or Linux), at real 1080p. Needs uv, Node and: npm i playwright, npx playwright install chromium
  uv run make.py time    three frames, how long the film will take, and whether anything still moves that should not
  uv run make.py clip    one second of the blurriest shot, finished
  uv run make.py film    everything; stop and start it as you like, finished frames are kept
Options after the word: --cpu, --work <folder> (default ~/watch-film). Environment: W=1080, SPP=128"""
import os, sys, subprocess, re, imageio_ffmpeg
here = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[1:]; job = a[0] if a else 'time'; work = os.path.abspath(os.path.expanduser(a[a.index('--work')+1] if '--work' in a else '~/watch-film')); os.makedirs(work, exist_ok=True); os.chdir(work)
W, SPP = int(os.environ.get('W', 1080)), int(os.environ.get('SPP', 128)); E = dict(os.environ, W=str(W), SPP=str(SPP), NOISE=os.environ.get('NOISE', '.008'), MIN=str(min(SPP, 64)), DQ='HIGH', PF='ACCURATE', DEVICE='CPU' if '--cpu' in a else 'GPU', THREADS=str(os.cpu_count()), PYTHONUTF8='1'); E.pop('FR', None)
def run(*c, **e): subprocess.run([str(x) for x in c], env={**E, **e}, check=True)
def trace(out, a=0, b=0, **e):
    t = []; p = subprocess.Popen([sys.executable, f'{here}/trace.py', 'ex', out, str(a), str(b)], env={**E, **e}, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, errors='replace'); tail = []
    for l in p.stdout:
        tail = (tail+[l])[-25:]; m = re.match(r'FRAME (\d+) (\w+) ([\d.]+)', l)
        if m: t.append(float(m[3])); print(l.strip(), flush=True)
        elif l.startswith('GPU'): print(l.strip(), flush=True)
    if p.wait(): sys.exit('render stopped:\n'+''.join(tail))
    return t
def encode(folder, first, n, out, sound=None):
    run(imageio_ffmpeg.get_ffmpeg_exe(), '-v', 'error', '-y', '-framerate', 30, '-start_number', first, '-i', f'{folder}/f%04d.png', *(['-i', sound] if sound else []), '-frames:v', n, '-c:v', 'libx264', '-preset', 'slow', '-crf', 16, '-maxrate', '30M', '-bufsize', '60M', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', *(['-c:a', 'aac', '-b:a', '320k'] if sound else []), '-movflags', '+faststart', out); print('wrote', os.path.join(work, out))
grade = lambda src, out, a, b: run(sys.executable, f'{here}/grade.py', 'ex', src, out, a, b, P=str(max(1, min(12, os.cpu_count()-2))), OUTW=str(W))
if __name__ == '__main__':
    if not os.path.exists('ex/meta.json'): print('exporting the watch, a few minutes'); run('node', f'{here}/export.cjs', os.path.join(work, 'ex'))
    tag = f'{W}_{SPP}'
    if job == 'time':
        import cv2, numpy as np; fr = [232, 590, 760]; t = trace(f'a_{tag}', FR=' '.join(map(str, fr))); trace(f'b_{tag}', FR=' '.join(map(str, fr)), SEED='7000'); sys.argv = ['', 'ex', '.', '.', '0', '0']; sys.path.insert(0, here); import grade as G; g = lambda x, s: cv2.GaussianBlur(x.astype('f4'), (0, 0), s*W/720)
        def rd(d, f): G.src = d; x = G.rd(f)[..., :3].mean(2)*1.5; return (x/(1+x))**.45*255
        for f in fr: A, B = rd(f'a_{tag}', f), rd(f'b_{tag}', f); M = (g(A, 3)+g(B, 3))/2; det = g(np.abs(cv2.Laplacian(g(M, 1), cv2.CV_32F)), 6); gr = np.hypot(cv2.Sobel(M, 5, 1, 0), cv2.Sobel(M, 5, 0, 1))*W/720; k = (det < np.percentile(det, 75)) & (M > 12) & (gr > 1.5); print(f'frame {f}: blurred edges crawl {np.median(np.abs(g(A, 2)-g(B, 2))[k]/(gr[k]/8)):.2f} px (first film: about 1 to 1.7)')
        if t: print(f'about {sum(t[1:] or t)/len(t[1:] or t)*1200/3600:.1f} hours for the film')
    elif job == 'clip': trace(f'r_{tag}', 745, 774); grade(f'r_{tag}', 'clip', 745, 774); encode('clip', 745, 30, 'clip.mp4')
    else:
        trace(f'r_{tag}', 0, 1199); gone = [f for f in range(1200) if not os.path.exists(f'r_{tag}/f{f:04d}.exr')]
        if gone: sys.exit(f'{len(gone)} frames missing, run it again')
        grade(f'r_{tag}', 'graded', 0, 1199); run(sys.executable, f'{here}/sound.py', 'sound.wav'); encode('graded', 0, 1200, 'watch-film.mp4', 'sound.wav')
