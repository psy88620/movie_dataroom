"""효과음·배경음악 합성(샘플 없음, numpy/scipy) → sound/files/*.mp3 + sound/sounds.js 목록
사용: python sound/tools/make_sounds.py          -> 전부 다시 만들기
      python sound/tools/make_sounds.py whoosh   -> 일부만
배경음악은 모션 영상과 같은 악기·프리셋(motion/tools/music.py)을 써서 16초(8마디) 이음매 없는 루프로 만듭니다.
"""
import json, pathlib, subprocess, sys, tempfile, wave
import numpy as np
from scipy.signal import butter, sosfilt

root = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root.parent / 'motion' / 'tools'))
import music as M  # noqa: E402  (osc, note, kick, hat, clap, PRE, Q, hz ...)

SR = M.SR
rng = np.random.default_rng(11)
T = lambda d: np.arange(int(d * SR)) / SR
env = lambda t, a, d: np.minimum(t / max(a, 1e-4), 1) * np.exp(-t / d)

def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x)
def lpf(x, f, order=2): return sosfilt(butter(order, f, 'low', fs=SR, output='sos'), x)
def hpf(x, f, order=2): return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x)
def noise(d): return rng.standard_normal(int(d * SR))
def sweep_bp(x, f0, f1, q=.35, n=40):
    """시간에 따라 중심 주파수가 바뀌는 대역 필터(구간별로 나눠 크로스페이드)."""
    out = np.zeros_like(x); L = len(x); seg = L // n
    for i in range(n):
        f = f0 * (f1 / f0) ** (i / (n - 1)); a, b = max(0, i * seg - seg), min(L, (i + 2) * seg)
        y = bp(x[a:b], f * (1 - q), min(f * (1 + q), SR / 2 - 100))
        w = np.hanning(b - a); out[a:b] += y * w
    return out
def tone(f, d, kind='sine', a=.005, dec=.3, vol=1.0):
    t = T(d); fx = f(t) if callable(f) else f
    ph = np.cumsum(np.full(len(t), fx) if np.isscalar(fx) else fx) / SR
    w = {'sine': np.sin(2 * np.pi * ph), 'sq': np.sign(np.sin(2 * np.pi * ph)) * .5,
         'saw': 2 * (ph % 1) - 1, 'tri': 4 * np.abs(ph % 1 - .5) - 1}[kind]
    return w * env(t, a, dec) * vol
def bell(f, d=1.5, dec=.6, vol=1.0):
    t = T(d); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * r / dec) for k, a, r in [(1, 1, 1), (2.76, .45, 1.8), (5.4, .2, 3), (8.9, .08, 5)]) * vol * np.minimum(t / .002, 1)
def mix(d, parts):
    buf = np.zeros(int(d * SR))
    for t0, x in parts:
        i = int(t0 * SR); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += x
    return buf

# ───── 효과음 ─────
def sfx_click(): return mix(.12, [(0, hpf(noise(.012), 2500) * env(T(.012), .0005, .003) * .9), (0, tone(2200, .03, dec=.006, vol=.5))])
def sfx_pop(): return tone(lambda t: 300 + 700 * np.exp(-t * 45), .16, dec=.05)
def sfx_toggle(): return mix(.2, [(0, tone(1600, .04, dec=.008, vol=.6)), (.07, tone(2400, .04, dec=.008, vol=.6))])
def sfx_ding(): return bell(1318.5, 1.6, .7)
def sfx_success(): return mix(.9, [(i * .08, tone(M.hz(m), .6, 'tri', dec=.25, vol=.6)) for i, m in enumerate([72, 76, 79, 84])])
def sfx_error(): return mix(.5, [(0, lpf(tone(220, .18, 'sq', dec=.2), 1800)), (.2, lpf(tone(170, .25, 'sq', dec=.25), 1800))])
def sfx_coin(): return mix(.5, [(0, tone(988, .08, 'sq', dec=1, vol=.5)), (.08, tone(1319, .4, 'sq', dec=.15, vol=.5))])
def sfx_typing():
    parts = []; t = 0
    for i in range(14):
        t += .06 + rng.random() * .07; parts.append((t, bp(noise(.03), 1500, 5000) * env(T(.03), .0005, .006) * (.6 + rng.random() * .4)))
    return mix(t + .1, parts)
def sfx_whoosh():
    d = 1.0; t = T(d); e = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    return sweep_bp(noise(d), 300, 3500) * e * 1.4
def sfx_swoosh():
    d = .35; t = T(d); e = np.sin(np.pi * t / d) ** 1.5
    return sweep_bp(noise(d), 1200, 6000, n=16) * e * 1.4
def sfx_swipe():
    d = .2; t = T(d); return sweep_bp(noise(d), 2500, 8000, n=10) * np.sin(np.pi * t / d) * 1.2
def sfx_riser():
    d = 3.0; t = T(d); r = (t / d) ** 2
    n = sweep_bp(noise(d), 400, 7000, n=60) * r
    s = lpf(tone(lambda t: 150 * 8 ** (t / d), d, 'saw', a=.5, dec=99), 4000) * r * .35
    return n + s
def sfx_impact():
    d = 2.0; t = T(d); k = np.sin(2 * np.pi * np.cumsum(38 + 90 * np.exp(-t * 18)) / SR) * np.exp(-t * 2.2)
    return k * 1.2 + lpf(noise(d), 1500) * np.exp(-t * 6) * .5
def sfx_glitch():
    parts = []
    for i in range(16):
        t0 = i * .035; k = rng.integers(3)
        x = tone(200 + rng.random() * 2000, .03, 'sq', dec=1, vol=.4) if k == 0 else bp(noise(.03), 500, 6000) * .6 if k == 1 else tone(60 + rng.random() * 80, .03, 'saw', dec=1, vol=.6)
        parts.append((t0, x))
    return mix(.7, parts)
def sfx_sparkle(): return mix(1.4, [(i * .06 + rng.random() * .03, bell(M.hz(84 + [0, 4, 7, 11, 12, 16, 19][i % 7]), .9, .25, .35)) for i in range(10)])
def sfx_tada():
    ch = lambda root, t0, d, v: [(t0, lpf(tone(M.hz(root + i), d, 'saw', a=.01, dec=d * .8, vol=v), 3500)) for i in (0, 4, 7, 12)]
    return mix(1.8, ch(60, 0, .14, .25) + ch(60, .16, .14, .25) + ch(65, .32, 1.4, .3))
def sfx_countdown(): return mix(3.9, [(i, tone(880, .25, dec=.2, vol=.6)) for i in range(3)] + [(3, tone(1760, .8, dec=.5, vol=.7))])
def sfx_tick(): return mix(2.0, [(i * .5, bp(noise(.02), 2000 if i % 2 == 0 else 1500, 6000) * env(T(.02), .0005, .004) * 1.2) for i in range(4)])
def sfx_schoolbell():
    seq = [79, 76, 77, 72, 72, 77, 79, 76]
    return mix(4.6, [(i * .5, bell(M.hz(m), 1.4, .55, .5)) for i, m in enumerate(seq)])
def sfx_drumroll():
    d = 2.6; parts = [(i * .045, bp(noise(.06), 150, 3000) * env(T(.06), .001, .03) * (.5 + 1.2 * i / 45)) for i in range(45)]
    t = T(1.6); crash = hpf(noise(1.6), 3000) * np.exp(-t * 2.4) * .6
    return mix(d + 1.6, parts + [(2.05, crash), (2.05, M.kick(1))])
def sfx_shutter(): return mix(.3, [(0, bp(noise(.03), 1000, 7000) * env(T(.03), .0005, .006)), (.08, bp(noise(.05), 800, 5000) * env(T(.05), .0005, .012) * .8)])
def sfx_heartbeat():
    th = lambda v: lpf(tone(lambda t: 55 + 40 * np.exp(-t * 30), .25, dec=.08, vol=v), 400)
    return mix(1.6, [(0, th(1)), (.22, th(.7)), (.8, th(1)), (1.02, th(.7))])
def sfx_alarm(): return mix(2.0, [(i * .25, tone(1046 if i % 2 == 0 else 1318, .2, 'sq', a=.005, dec=1, vol=.35)) for i in range(8)])

SFX = [  # id, 이름, 분류, 설명
 ('click', '클릭', 'UI', '버튼 누를 때 짧은 딸깍'), ('pop', '팝', 'UI', '말풍선·아이콘이 톡 튀어나올 때'), ('toggle', '토글', 'UI', '스위치 켜고 끌 때'),
 ('swipe', '스와이프', 'UI', '화면·카드 넘길 때'), ('typing', '타자', 'UI', '자막이 타자기처럼 찍힐 때'), ('shutter', '카메라 셔터', 'UI', '캡처·사진 장면'),
 ('ding', '알림 딩', '알림', '메시지·알림 도착'), ('success', '성공', '알림', '정답·완료·체크'), ('error', '오류', '알림', '오답·실패·경고'), ('coin', '코인', '알림', '점수·포인트 획득'),
 ('whoosh', '휘익', '전환', '장면 전환(1초)'), ('swoosh', '슉', '전환', '짧고 빠른 전환·글자 등장'), ('riser', '라이저', '전환', '긴장감이 올라가다 터지기 전(3초)'),
 ('impact', '쿵 임팩트', '전환', '제목·로고가 꽂힐 때'), ('glitch', '글리치', '전환', '디지털 깨짐 효과'),
 ('sparkle', '반짝', '강조', '마법·완성·반짝이는 순간'), ('tada', '짜잔', '강조', '공개·발표·축하'), ('drumroll', '드럼롤 + 심벌', '강조', '순위 발표 직전 → 1위 공개'),
 ('heartbeat', '두근두근', '강조', '긴장·두근거림'),
 ('countdown', '3·2·1 카운트다운', '수업', '시작 신호'), ('tick', '째깍째깍', '수업', '시간 제한·타이머'), ('schoolbell', '학교 종 딩동댕동', '수업', '수업 시작·끝'), ('alarm', '타이머 알람', '수업', '시간 종료'),
]

# ───── 배경음악 루프 (motion/tools/music.py 프리셋 재사용, 8마디 순환) ─────
BGM = [  # id, 이름, 프리셋, 으뜸음, 코드진행, 어울리는 곳
 ('bright_pop', '밝은 팝', 'upbeat', 60, M.MAJ, '설명·브이로그·튜토리얼'), ('corporate', '코퍼레이트', 'corp', 60, M.MAJ2, '발표·회사 소개·기관 홍보'),
 ('tech', '테크 하우스', 'tech', 52, [(0, 'm'), (-2, 'M'), (-4, 'M'), (-2, 'M')], 'IT·서비스·데이터'), ('synthwave', '신스웨이브', 'synth', 54, M.MIN, '게임·네온·레트로'),
 ('bouncy', '통통 팝', 'pop', 55, M.MAJ, '광고·숏폼·이벤트'), ('acoustic', '따뜻한 어쿠스틱', 'warm', 62, M.MAJ2, '브랜드·일상·감성'),
 ('cinematic', '시네마틱', 'cine', 57, M.MIN, '오프닝·트레일러·로고'), ('news', '긴박한 뉴스', 'news', 48, [(0, 'm'), (0, 'm'), (-4, 'M'), (-5, 'M')], '속보·랭킹·긴장'),
 ('ambient', '잔잔한 앰비언트', 'amb', 55, [(0, 'm7'), (-4, 'M7'), (3, 'M7'), (-2, 'M')], '인용·명상·집중 시간'),
]

def bgm(pre, rootm, prog, bars=8):
    p = M.PRE[pre]; v = p['vol']; BEAT = M.BEAT; STEP = M.STEP
    d = bars * 4 * BEAT; n = int(d * SR); tail = int(1.5 * SR)
    buf = np.zeros(n + tail); wet = np.zeros(n + tail)
    for bar in range(bars):
        off, qual = prog[bar % 4]; ch = [rootm + off + i for i in M.Q[qual]]; t0 = bar * 4 * BEAT; second = bar >= 4
        if p['pad']:
            for m in ch: M.put(wet, t0, M.note('saw', M.hz(m), 4 * BEAT + .3, .05 * p['pad'], a=.5, rel=.6, smooth=14), 1)
        for s in range(16):
            ts = t0 + s * STEP; on = lambda k: p[k] and p[k][s] == 'x'
            if on('kick'): M.put(buf, ts, M.kick(), v['kick'])
            if on('hat') or (second and pre in ('warm', 'cine', 'amb') and s % 4 == 2): M.put(buf, ts, M.hat(open_=(s % 8 == 6)), v.get('hat', .12))
            if on('clap'): M.put(buf, ts, M.clap(), v['clap'])
            if on('bass'):
                long_ = pre in ('warm', 'cine', 'amb', 'corp')
                M.put(buf, ts, M.note(p['bassk'], M.hz(ch[0] - 12), (8 if long_ else 1.6) * STEP, v['bass'] * .6, decay=None if long_ else .25, smooth=6 if p['bassk'] != 'sine' else 1))
            if on('arp'):
                tones = ch + [m + 12 for m in ch]; idx = (s // (1 if p['arpk'] in ('saw', 'sine') else 2)) % len(tones)
                m = tones[idx] + (24 if second and s % 4 == 0 and pre not in ('amb', 'cine') else 12)  # 후반 4마디는 살짝 높게 변주
                k = p['arpk']; M.put(wet if k == 'bell' else buf, ts, M.note(k, M.hz(m), .5, v['arp'] * .5, a=.004, decay=.35 if k != 'bell' else None, smooth=5 if k == 'saw' else 1), 1)
    rv = wet.copy()
    for dl, g in [(.07, .35), (.13, .25), (.23, .15)]:
        s_ = int(dl * SR); rv[s_:] += wet[:-s_] * g
    x = buf + rv * .9
    x[:tail] += x[n:n + tail]; x = x[:n]  # 꼬리를 앞으로 접어서 이음매 없는 루프
    x = np.tanh(x * 1.4) / 1.4
    return x

GAIN = {'alarm': .45, 'coin': .5, 'error': .5, 'shutter': 1.0}  # 사각파처럼 귀에 크게 들리는 소리는 줄임

def write_mp3(x, path, stereo=False, kbps=128, gain=1.0):
    x = x / max(np.abs(x).max(), 1e-6) * .89 * gain
    if stereo: x = np.stack([x, np.roll(x, int(.0006 * SR)) * .98], 1)
    else: x = x[:, None]
    with tempfile.TemporaryDirectory() as d:
        w = pathlib.Path(d) / 'a.wav'
        with wave.open(str(w), 'wb') as f:
            f.setnchannels(x.shape[1]); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(w), '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', str(path)], check=True)

def main(only):
    out = root / 'files'; out.mkdir(exist_ok=True); items = []
    for sid, name, cat, desc in SFX:
        f = out / f'sfx_{sid}.mp3'
        if not only or sid in only:
            x = globals()['sfx_' + sid](); x = np.concatenate([x, np.zeros(int(.05 * SR))]); fade = min(len(x), int(.02 * SR)); x[-fade:] *= np.linspace(1, 0, fade)
            write_mp3(x, f, kbps=128, gain=GAIN.get(sid, 1.0))
        items.append(dict(id=sid, kind='sfx', name=name, cat=cat, desc=desc, file=f'files/{f.name}'))
    for bid, name, pre, rm, prog, use in BGM:
        f = out / f'bgm_{bid}.mp3'
        if not only or bid in only: write_mp3(bgm(pre, rm, prog), f, stereo=True, kbps=160)
        items.append(dict(id=bid, kind='bgm', name=name, cat='배경음악', desc=f'120BPM · 16초 루프 · {use}', file=f'files/{f.name}'))
    for it in items:
        it['sec'] = round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(root / it['file'])], capture_output=True, text=True).stdout or 0), 2)
        it['kb'] = (root / it['file']).stat().st_size // 1024
    (root / 'sounds.js').write_text('// 자동 생성: python sound/tools/make_sounds.py\nconst SOUNDS=' + json.dumps(items, ensure_ascii=False, indent=0) + ';\n', encoding='utf-8')
    print(len(items), 'sounds')

if __name__ == '__main__':
    main(sys.argv[1:])
