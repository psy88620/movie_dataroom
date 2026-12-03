"""배경음 합성(샘플 없음, numpy) + mp4에 입히기. 120BPM 4마디 = 8초 = 영상 길이.
사용: python tools/music.py            -> 모든 영상에 배경음 입히기(기존 오디오는 교체)
      python tools/music.py game ad    -> 일부만
"""
import numpy as np, subprocess, sys, wave, pathlib, tempfile

SR, DUR, BPM = 44100, 8.0, 120
BEAT = 60 / BPM; STEP = BEAT / 4          # 16분음표
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
Q = {'M': [0, 4, 7], 'm': [0, 3, 7], 'M7': [0, 4, 7, 11], 'm7': [0, 3, 7, 10], 'sus': [0, 2, 7]}

def put(buf, t0, x, vol=1.0):
    i = int(t0 * SR)
    if i >= len(buf): return
    x = x[:len(buf) - i]; buf[i:i + len(x)] += x * vol

def osc(kind, f, n):
    t = np.arange(n) / SR; ph = (f * t) % 1
    if kind == 'sine': return np.sin(2 * np.pi * ph)
    if kind == 'tri': return 4 * np.abs(ph - .5) - 1
    if kind == 'saw': return 2 * ph - 1
    if kind == 'sq': return np.sign(np.sin(2 * np.pi * ph)) * .6
    if kind == 'bell': return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for k, a, d in [(1, 1, 3), (2.76, .5, 5), (5.4, .25, 8)])
    raise ValueError(kind)

def lp(x, k):  # 이동평균 저역통과(거칠기 줄이기)
    return np.convolve(x, np.ones(k) / k, mode='same') if k > 1 else x

def note(kind, f, dur, vol, a=.01, decay=None, rel=.08, smooth=1):
    n = int(dur * SR); x = osc(kind, f, n); t = np.arange(n) / SR
    e = np.minimum(t / a, 1) * np.minimum((dur - t) / rel, 1).clip(0, 1)
    if decay: e *= np.exp(-t / decay)
    return lp(x, smooth) * e * vol

def kick(vol=1):
    n = int(.32 * SR); t = np.arange(n) / SR; f = 42 + 110 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * vol
def hat(vol=1, open_=False):
    n = int((.25 if open_ else .05) * SR); t = np.arange(n) / SR; x = np.diff(rng.standard_normal(n + 1))
    return x * np.exp(-t * (14 if open_ else 70)) * vol * .5
def clap(vol=1):
    n = int(.22 * SR); t = np.arange(n) / SR; x = lp(rng.standard_normal(n), 3)
    return x * (np.exp(-t * 24) + .6 * np.exp(-((t - .012) ** 2) * 9e4)) * vol * .7

# 스타일 프리셋: 16스텝 패턴('x'=소리) · 악기 종류 · 음량
PRE = {
 'corp':  dict(kick='x.......x.......', hat='..x...x...x...x.', clap='', bass='x.......x.......', bassk='sine', arp='x.x.x.x.x.x.x.x.', arpk='tri', pad=.5, vol=dict(kick=.5, hat=.25, bass=.55, arp=.28)),
 'upbeat':dict(kick='x...x...x...x...', hat='..x...x...x...x.', clap='....x.......x...', bass='x..x..x.x..x..x.', bassk='sine', arp='x.x.x.x.x.x.x.x.', arpk='tri', pad=.4, vol=dict(kick=.55, hat=.25, bass=.5, arp=.3, clap=.4)),
 'tech':  dict(kick='x...x...x...x...', hat='.x.x.x.x.x.x.x.x', clap='....x.......x...', bass='.x..x.x..x..x.x.', bassk='saw', arp='xxxxxxxxxxxxxxxx', arpk='sine', pad=.25, vol=dict(kick=.65, hat=.25, bass=.4, arp=.18, clap=.35)),
 'synth': dict(kick='x...x...x...x...', hat='x.x.x.x.x.x.x.x.', clap='....x.......x...', bass='x.x.x.x.x.x.x.x.', bassk='saw', arp='xxxxxxxxxxxxxxxx', arpk='saw', pad=.4, vol=dict(kick=.7, hat=.25, bass=.4, arp=.2, clap=.5)),
 'pop':   dict(kick='x...x...x...x...', hat='..x...x...x...x.', clap='....x.......x...', bass='x..x..x.x..x....', bassk='sq', arp='.x..x..x.x..x.x.', arpk='tri', pad=.3, vol=dict(kick=.6, hat=.3, bass=.4, arp=.35, clap=.5)),
 'warm':  dict(kick='', hat='..x...x...x...x.', clap='', bass='x.......x.......', bassk='sine', arp='x.x.x.x.x.x.x.x.', arpk='tri', pad=.55, vol=dict(hat=.12, bass=.5, arp=.38)),
 'cine':  dict(kick='x...............', hat='', clap='', bass='x...............', bassk='sine', arp='x.......x.......', arpk='bell', pad=.8, vol=dict(kick=.9, bass=.7, arp=.3)),
 'news':  dict(kick='x..x..x.x..x..x.', hat='x.x.x.x.x.x.x.x.', clap='', bass='x.x.x.x.x.x.x.x.', bassk='saw', arp='x..x..x.x..x..x.', arpk='saw', pad=.2, vol=dict(kick=.6, hat=.2, bass=.35, arp=.25)),
 'amb':   dict(kick='', hat='', clap='', bass='x...............', bassk='sine', arp='x.....x...x.....', arpk='bell', pad=.7, vol=dict(bass=.5, arp=.3)),
}
# 이름: (프리셋, 으뜸음 MIDI, 코드진행[(반음 오프셋, 종류)×4])
MIN = [(0, 'm'), (-4, 'M'), (3, 'M'), (-2, 'M')]      # i–VI–III–VII
MAJ = [(0, 'M'), (7, 'M'), (9, 'm'), (5, 'M')]        # I–V–vi–IV
MAJ2 = [(0, 'M'), (9, 'm'), (5, 'M'), (7, 'M')]       # I–vi–IV–V
CFG = {
 'explain': ('upbeat', 60, MAJ), 'product': ('cine', 57, MIN), 'game': ('synth', 54, MIN), 'ad': ('pop', 55, MAJ),
 'brand': ('warm', 62, MAJ2), 'service': ('tech', 52, [(0, 'm'), (-2, 'M'), (-4, 'M'), (-2, 'M')]),
 'app': ('upbeat', 57, [(0, 'M'), (5, 'M'), (9, 'm'), (7, 'M')]), 'news': ('news', 48, [(0, 'm'), (0, 'm'), (-4, 'M'), (-5, 'M')]),
 'deck_open': ('cine', 50, MIN), 'deck_agenda': ('corp', 60, MAJ), 'deck_chapter': ('cine', 55, MIN), 'deck_kpi': ('tech', 57, MIN),
 'deck_chart': ('upbeat', 62, MAJ2), 'deck_roadmap': ('tech', 59, MAJ), 'deck_compare': ('pop', 53, MAJ),
 'logo_reveal': ('cine', 52, MIN), 'kinetic_type': ('pop', 57, MAJ), 'info_timeline': ('corp', 53, MAJ2),
 'ba_slider': ('upbeat', 62, MAJ), 'countdown': ('synth', 48, MIN), 'lathe_process': ('tech', 50, MIN),
 'deck_quote': ('amb', 55, [(0, 'm7'), (-4, 'M7'), (3, 'M7'), (-2, 'M')]), 'deck_team': ('warm', 60, MAJ), 'deck_thanks': ('upbeat', 55, MAJ),
}

def make(name):
    pre, root, prog = CFG[name]; p = PRE[pre]; v = p['vol']
    n = int(DUR * SR); buf = np.zeros(n); wet = np.zeros(n)
    for bar in range(4):
        off, qual = prog[bar]; ch = [root + off + i for i in Q[qual]]; t0 = bar * 4 * BEAT
        if p['pad']:  # 패드: 부드러운 화음
            for m in ch: put(wet, t0, note('saw', hz(m), 4 * BEAT + .3, .05 * p['pad'], a=.5, rel=.6, smooth=14), 1)
        for s in range(16):
            ts = t0 + s * STEP; on = lambda k: p[k] and p[k][s] == 'x'
            if on('kick'): put(buf, ts, kick(), v['kick'])
            if on('hat'): put(buf, ts, hat(open_=(s % 8 == 6)), v['hat'])
            if on('clap'): put(buf, ts, clap(), v['clap'])
            if on('bass'):
                long_ = pre in ('warm', 'cine', 'amb', 'corp')
                put(buf, ts, note(p['bassk'], hz(ch[0] - 12), (8 if long_ else 1.6) * STEP, v['bass'] * .6, decay=None if long_ else .25, smooth=6 if p['bassk'] != 'sine' else 1))
            if on('arp'):
                tones = ch + [m + 12 for m in ch]; m = tones[(s // (1 if p['arpk'] in ('saw', 'sine') else 2)) % len(tones)] + 12
                k = p['arpk']; put(wet if k == 'bell' else buf, ts, note(k, hz(m), .5, v['arp'] * .5, a=.004, decay=.35 if k != 'bell' else None, smooth=5 if k == 'saw' else 1), 1)
    # 간단한 리버브(지연 3개)로 공간감
    rv = wet.copy()
    for d, g in [(.07, .35), (.13, .25), (.23, .15)]:
        s_ = int(d * SR); rv[s_:] += wet[:-s_] * g
    mix = buf + rv * .9
    mix *= np.minimum(np.arange(n) / (.03 * SR), 1) * np.minimum((n - np.arange(n)) / (.9 * SR), 1)  # 페이드 인/아웃
    mix = np.tanh(mix * 1.4) / 1.4; mix *= .85 / max(np.abs(mix).max(), 1e-6)
    L = mix; R = np.roll(mix, int(.0006 * SR)) * .98
    return (np.stack([L, R], 1) * 32767).astype('<i2')

def mux(name, root):
    mp4 = root / 'videos' / f'{name}.mp4'
    with tempfile.TemporaryDirectory() as d:
        wav = pathlib.Path(d) / 'a.wav'
        with wave.open(str(wav), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(make(name).tobytes())
        out = pathlib.Path(d) / 'o.mp4'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(mp4), '-i', str(wav), '-map', '0:v:0', '-map', '1:a:0',
                        '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', str(out)], check=True)
        out.replace(mp4)
    print(name, 'audio ok', mp4.stat().st_size // 1024, 'KB')

if __name__ == '__main__':
    root = pathlib.Path(__file__).parent.parent
    for n in (sys.argv[1:] or [k for k in CFG if (root / 'videos' / f'{k}.mp4').exists()]): mux(n, root)
