# analyze_bgm.py: measure the BGM's tempo, beat grid and per-bar energy, so shots can be cut on bar lines.
#   pip install librosa
#   ffmpeg -i assets/bgm.aac -ac 1 -ar 22050 assets/bgm.wav
#   python3 tools/analyze_bgm.py assets/bgm.wav > beatmap.txt
import sys
import librosa
import numpy as np

path = sys.argv[1] if len(sys.argv) > 1 else 'assets/bgm.wav'
y, sr = librosa.load(path, sr=22050)

# Beat grid. Autocorrelation shows peaks at 126/94/63 BPM; only the 94 BPM grid puts every section change on a beat,
# so the tracker is seeded there.
oenv = librosa.onset.onset_strength(y=y, sr=sr, hop_length=256)
_, b = librosa.beat.beat_track(onset_envelope=oenv, sr=sr, hop_length=256, start_bpm=94, tightness=400)
bt = librosa.frames_to_time(b, sr=sr, hop_length=256)
period, offset = np.polyfit(np.arange(len(bt)), bt, 1)
bar = 4 * period
print(f'bpm={60 / period:.2f} beat={period:.5f}s bar={bar:.4f}s offset={offset:.4f}s')

# Per-bar energy: low (<150 Hz, kick/bass), mid (300–2000 Hz, lead), high (>5 kHz, hats/risers).
hop = 512
S = np.abs(librosa.stft(y, hop_length=hop))
f = librosa.fft_frequencies(sr=sr)
t = librosa.frames_to_time(np.arange(S.shape[1]), sr=sr, hop_length=hop)
low, mid, high = S[f < 150].mean(0), S[(f > 300) & (f < 2000)].mean(0), S[f > 5000].mean(0)
k = 0
while True:
    a = offset + k * bar
    m = (t >= a) & (t < a + bar)
    if not m.any():
        break
    print(f'bar{k:3d} {a:7.2f}s low={low[m].mean():5.1f} mid={mid[m].mean():5.2f} high={high[m].mean():5.3f}')
    k += 1
