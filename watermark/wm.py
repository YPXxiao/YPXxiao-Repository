#!/usr/bin/env python3
"""wm.py: the channel's invisible, keyed watermark — who made a film, which film, which version (watermark/README.md).

Spread spectrum on the luma: the frame is cut into C×C px cells (C = 32 at the film's own size); each cell carries one
small smooth pattern, sin 2πu · sin 2πv (four lobes, nothing at its edges, nothing on average), its sign (the chip)
keyed by the channel's key, the film (its folder name) and its version. Peak amplitude 1.5 levels of Y (8 bit), none in
the blacks and whites (masked by the picture's own luma). The same pattern in every frame: reading it back sums every
frame of a clip, so a few seconds are enough even after a platform's re-encode (zhengzhao2016/README.md has the tests).

Two ways to put it into a film (the same pattern either way):
  - ffmpeg (any engine): `python3 watermark/wm.py pattern --film=<folder> --ver=<n> --size=1080x1920 --out=<png>` writes
    the pattern as an 8-bit grey PNG (128 ± 127); `python3 watermark/wm.py filter` prints the -filter_complex that adds
    it to the Y plane (lut2, the luma mask inside the expression). Put it in the render's ffmpeg command(s).
  - in the page's own YUV conversion (the kokang-line engines that hand ffmpeg yuv420p): zhengzhao2016's src/main.js
    (WM, wmGrid), src/shaders.js (YUV_FS) and render.mjs (?wmv=).

Reading it back needs no original: each cell's response to the shape (normalised by how busy the picture is in that
cell, clipped), summed over the frames, against every known film × version's chips; the best match's z (with no mark,
every candidate stays within about ±4; 6 or more: marked). Mirrored pictures are tried too.

  python3 watermark/wm.py detect <video> [--films=a,b:1920x1080] [--vmax=60]
  python3 watermark/wm.py pattern --film=… --ver=… [--size=WxH] --out=wm.png
  python3 watermark/wm.py filter [--amp=1.5]                     the ffmpeg filter (inputs: [0:v] the film, [1:v] the png)
  python3 watermark/wm.py embed <in.mp4> <out.mp4> --film=… --ver=…  (tests: add it to a finished clip)
"""
import sys, subprocess, json, os, re, glob
import numpy as np

# the channel's key (changing it changes every pattern): watermark/key.json, or WM_KEY in the environment (a public
# repository must not hold the key: copy key.json in from this private one, keep it out of git)
def _key():
    if os.environ.get('WM_KEY'): return int(os.environ['WM_KEY'], 0)
    f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'key.json')
    if os.path.exists(f): return int(json.load(open(f))['key'], 0)
    sys.exit('watermark key not found: watermark/key.json (from the private YPXxiao/clawtest) or WM_KEY')
KEY = _key()
CELL, AMP = 32, 1.5
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# films and their frame sizes (the cell grid is laid on the film's own pixels); folders in this repository with a VERSION
# file are found by themselves (films()), this list is for the ones made elsewhere or not checked out here
KNOWN = {'zhengzhao2016': (1080, 1920)}


def films():
    """every film this checkout knows: KNOWN, plus each folder next to this one with a VERSION file (its size from
    src/util.js's `const W = …, H = …`, or the first src/*.js that has it; else 1080×1920)"""
    out = dict(KNOWN)
    for v in glob.glob(os.path.join(ROOT, '*', 'VERSION')):
        d = os.path.dirname(v); name = os.path.basename(d)
        size = (1080, 1920)
        srcs = sorted(glob.glob(os.path.join(d, 'src', '*.js')), key=lambda f: not f.endswith('util.js'))
        for u in srcs:
            m = re.search(r'\bW\s*=\s*(\d{3,4})\s*,\s*H\s*=\s*(\d{3,4})', open(u, encoding='utf-8', errors='ignore').read())
            if m: size = (int(m[1]), int(m[2])); break
        out.setdefault(name, size)
    return out


def mulberry32(seed):
    s = seed & 0xFFFFFFFF
    while True:
        s = (s + 0x6D2B79F5) & 0xFFFFFFFF
        t = s
        t = ((t ^ (t >> 15)) * (t | 1)) & 0xFFFFFFFF
        t ^= (t + (((t ^ (t >> 7)) * (t | 61)) & 0xFFFFFFFF)) & 0xFFFFFFFF
        yield ((t ^ (t >> 14)) & 0xFFFFFFFF)


def crc16(data: bytes):
    c = 0xFFFF
    for b in data:
        c ^= b << 8
        for _ in range(8):
            c = ((c << 1) ^ 0x1021) & 0xFFFF if c & 0x8000 else (c << 1) & 0xFFFF
    return c


def seed(film, ver, cell=CELL, key=KEY):
    return (key ^ (crc16(film.encode()) << 12) ^ (ver & 0xFFF) ^ ((cell * 0x9E3779B1) & 0xFFFFFFFF)) & 0xFFFFFFFF


def grid(size, cell=CELL):
    W, H = size
    return -(-W // cell), -(-H // cell)


def chips(film, ver, size=(1080, 1920), cell=CELL, key=KEY):
    """each cell's sign, ±1 (gy × gx), row by row from the top left; the same as zhengzhao2016's wmGrid"""
    gx, gy = grid(size, cell)
    r = mulberry32(seed(film, ver, cell, key))
    return np.array([1 if next(r) & 1 else -1 for _ in range(gx * gy)], np.int8).reshape(gy, gx)


def shape(cell=CELL):
    u = (np.arange(cell) + .5) / cell
    return np.outer(np.sin(2 * np.pi * u), np.sin(2 * np.pi * u))


def pattern(film, ver, size=(1080, 1920), cell=CELL):
    W, H = size
    return np.kron(chips(film, ver, size, cell), shape(cell))[:H, :W]


def mask(Y):
    """how much of the amplitude a pixel takes, from its own luma (Y code values 16–235): none in the blacks/whites"""
    sm = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
    return sm(32, 64, Y) * (1 - sm(215, 232, Y))


def ffmpeg():
    """ffmpeg on the PATH, else one npm installed for a renderer (node_modules/ffmpeg-static) in a film folder"""
    import shutil
    if shutil.which('ffmpeg'): return 'ffmpeg'
    for p in glob.glob(os.path.join(ROOT, '*', 'node_modules', 'ffmpeg-static', 'ffmpeg*')):
        return p
    sys.exit('ffmpeg not found (install it, or run npm install in a film folder first)')


def write_pattern(film, ver, size, out, cell=CELL):
    """the pattern as an 8-bit grey PNG, 128 + 127 × pattern (for ffmpeg's lut2: filter())"""
    from PIL import Image
    P = np.clip(np.round(128 + 127 * pattern(film, ver, size, cell)), 1, 255).astype(np.uint8)
    Image.fromarray(P, 'L').save(out)


def filter_expr(amp=AMP):
    """-filter_complex: [0:v] the film (any pixel format), [1:v] the pattern PNG → [wm], yuv420p. The pattern goes on the
    Y plane only, scaled by the luma mask (smoothstep 32→64 up, 215→232 down), as the page's YUV_FS does; lut2 repeats
    the one-frame PNG for the whole film"""
    up = 'st(0,clip((x-32)/32,0,1))'
    dn = 'st(1,clip((x-215)/17,0,1))'
    m = f'{up}*0+{dn}*0+ld(0)*ld(0)*(3-2*ld(0))*(1-ld(1)*ld(1)*(3-2*ld(1)))'
    lut = f"clip(x+(y-128)*{amp}/127*({m}),0,255)"
    return (f"[0:v]format=yuv420p,extractplanes=y+u+v[wy][wu][wv];[1:v]format=gray[wp];"
            f"[wy][wp]lut2=c0='{lut}'[wy2];[wy2][wu][wv]mergeplanes=0x001020:yuv420p[wm]")


def frames(path, size=(1080, 1920), flip=False):
    w, h = size
    p = subprocess.Popen([ffmpeg(), '-loglevel', 'quiet', '-i', path, '-vf', ('hflip,' if flip else '') + f'scale={w}:{h}:flags=bicubic',
                          '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
    n = w * h
    try:
        while True:
            b = p.stdout.read(n)
            if len(b) < n: break
            yield np.frombuffer(b, np.uint8).reshape(h, w).astype(np.float32)
    finally:
        p.kill(); p.wait()


def embed(src, dst, film, ver, amp=AMP, cell=CELL, enc=('-c:v', 'libx264', '-preset', 'medium', '-crf', '17')):
    """(tests) add the mark to a finished clip, in numpy"""
    probe = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'json', src]))['streams'][0]
    W, H = probe['width'], probe['height']
    P = pattern(film, ver, (W, H), cell).astype(np.float32) * amp
    dec = subprocess.Popen([ffmpeg(), '-loglevel', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], stdout=subprocess.PIPE)
    out = subprocess.Popen([ffmpeg(), '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-framerate', probe['r_frame_rate'], '-i', '-',
                            *enc, '-pix_fmt', 'yuv420p', dst], stdin=subprocess.PIPE)
    n = W * H * 3 // 2
    while True:
        b = dec.stdout.read(n)
        if len(b) < n: break
        f = np.frombuffer(b, np.uint8).copy()
        Y = f[:W * H].reshape(H, W).astype(np.float32)
        f[:W * H] = np.clip(np.round(Y + P * mask(Y)), 0, 255).astype(np.uint8).ravel()
        out.stdin.write(f.tobytes())
    out.stdin.close(); out.wait(); dec.wait()


def responses(path, size=(1080, 1920), cell=CELL, limit=None, clip=3., flip=False):
    """per cell, summed over the frames: the picture's response to the (zero-mean) shape, divided by what the picture's
    own busyness in that cell would give by chance, clipped (a hard edge counts no more than a few flat cells)"""
    W, H = size
    gx, gy = grid(size, cell)
    T = shape(cell); T = (T - T.mean()).astype(np.float32); sT2 = float((T ** 2).sum())
    Rsum = np.zeros((gy, gx)); nf = 0
    for Y in frames(path, size, flip):
        pad = np.zeros((gy * cell, gx * cell), np.float32); pad[:H, :W] = Y
        cells = pad.reshape(gy, cell, gx, cell)
        R = np.einsum('aibj,ij->ab', cells, T)
        Rsum += np.clip(R / np.sqrt(sT2 * (cells.var(axis=(1, 3)) + 1.)), -clip, clip)
        nf += 1
        if limit and nf >= limit: break
    return Rsum, nf


def scores(Rsum, cands, size, cell=CELL):
    """z of each (film, ver) candidate: Σ chip·R / √ΣR² (with no mark: about normal, mean 0, sd 1)"""
    C = np.stack([chips(f, v, size, cell).ravel() for f, v in cands]).astype(np.float32)
    r = Rsum.ravel()
    return C @ r / np.sqrt((r ** 2).sum() + 1e-9)


def detect(path, only=None, vmax=60, cell=CELL, limit=None, quiet=False):
    """the best (film, version) and its z, over every known film at its own frame size; as it is, and mirrored"""
    F = films()
    if only:
        F = {}
        for s in only:
            n, _, wh = s.partition(':')
            F[n] = tuple(map(int, wh.split('x'))) if wh else films().get(n, (1080, 1920))
    bysize = {}
    for n, sz in F.items(): bysize.setdefault(sz, []).append(n)
    best = None
    for sz, names in bysize.items():
        cands = [(f, v) for f in names for v in range(vmax + 1)]
        for flip in (False, True):
            Rsum, nf = responses(path, sz, cell, limit, flip=flip)
            z = scores(Rsum, cands, sz, cell)
            o = np.argsort(-z)
            r = dict(frames=nf, size=f'{sz[0]}x{sz[1]}', mirrored=flip, film=cands[o[0]][0], ver=cands[o[0]][1], z=round(float(z[o[0]]), 1),
                     runner_up=f'{cands[o[1]][0]} v{cands[o[1]][1]} z {z[o[1]]:.1f}' if len(o) > 1 else None, candidates=len(cands))
            if best is None or r['z'] > best['z']: best = r
            if r['z'] >= 6: break
        if best['z'] >= 6: break
    best['verdict'] = '有水印' if best['z'] >= 6 else ('可能有（片段太短或压得太狠）' if best['z'] >= 4.5 else '没有检出')
    if not quiet: print(json.dumps(best, ensure_ascii=False))
    return best


if __name__ == '__main__':
    a = sys.argv[1:]
    opt = {k[2:]: v for k, _, v in (x.partition('=') for x in a if x.startswith('--'))}
    pos = [x for x in a if not x.startswith('--')]
    cell = int(opt.get('cell', CELL))
    size = tuple(map(int, opt.get('size', '1080x1920').split('x')))
    if not pos: print(__doc__); sys.exit()
    if pos[0] == 'embed':
        embed(pos[1], pos[2], opt['film'], int(opt['ver']), float(opt.get('amp', AMP)), cell)
    elif pos[0] == 'pattern':
        write_pattern(opt['film'], int(opt['ver']), size, opt.get('out', f"wm_{opt['film']}_v{opt['ver']}.png"), cell)
    elif pos[0] == 'filter':
        print(filter_expr(float(opt.get('amp', AMP))))
    elif pos[0] == 'detect':
        detect(pos[1], opt['films'].split(',') if 'films' in opt else None, int(opt.get('vmax', 60)), cell,
               int(opt['limit']) if 'limit' in opt else None)
    elif pos[0] == 'films':
        for n, (w, h) in sorted(films().items()): print(f'{n}  {w}x{h}')
