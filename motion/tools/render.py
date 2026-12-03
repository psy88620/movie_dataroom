"""scenes.html의 장면을 mp4로 렌더링 (1920x1080 30p).
사용: python tools/render.py            -> 전부 videos/에 저장
      python tools/render.py game ad    -> 일부만
      python tools/render.py --still game 1.0 3.5 -> 프레임 PNG 확인용(이 폴더 stills/)
"""
import base64, subprocess, sys, pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).parent
out = root.parent / "videos"
FPS, DUR = 30, 8
args = sys.argv[1:]
still = args and args[0] == "--still"

with sync_playwright() as p:
    try: b = p.chromium.launch(channel="msedge")
    except Exception: b = p.chromium.launch(channel="chrome")  # Edge가 없으면 Chrome
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.goto((root / "scenes.html").as_uri())
    names = pg.evaluate("SCENES")
    if still:
        n, ts = args[1], args[2:]
        d = root / "stills"; d.mkdir(exist_ok=True)
        for t in ts:
            (d / f"{n}_{t}.jpg").write_bytes(base64.b64decode(pg.evaluate("([n,t])=>renderFrame(n,t)", [n, float(t)])))
    else:
        for n in (args or names):
            f = out / f"{n}.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS),
                                   "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24",
                                   "-preset", "medium", "-movflags", "+faststart", "-an", str(f)], stdin=subprocess.PIPE)
            for i in range(FPS * DUR):
                ff.stdin.write(base64.b64decode(pg.evaluate("([n,t])=>renderFrame(n,t)", [n, i / FPS])))
            ff.stdin.close(); ff.wait()
            print(n, f.stat().st_size // 1024, "KB")
    b.close()
