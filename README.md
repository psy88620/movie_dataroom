# 📦 나만의 자료실 (movie_dataroom)

모아 두고 꺼내 쓰는 개인 자료실입니다. 주소: https://psy88620.github.io/movie_dataroom/

| 코너 | 폴더 | 내용 | 추가하는 법 |
|---|---|---|---|
| 🎞 모션 그래픽 | `motion/` | 8초 완성 영상 24편 + 부분 모션 48종 (motion-refs에서 옮겨 옴) | `motion/data.js` 수정 → `node motion/tools/build.js` → `python motion/tools/render.py 이름` → `python motion/tools/music.py 이름` |
| 🔊 효과음·배경음악 | `sound/` | 직접 합성한 효과음 23개, 16초 루프 배경음악 9곡 | `sound/tools/make_sounds.py`에 추가 → `python sound/tools/make_sounds.py` |
| 🎨 컬러·폰트 | `color/` | 팔레트 14개 + 모션 영상 팔레트 자동 수집, 무료 폰트 조합 10개 | `color/data.js`에 한 줄 |
| 💬 프롬프트 | `prompts/` | `[칸]`만 채우면 되는 프롬프트 24개 | `prompts/data.js`에 한 덩어리 (`[이름=기본값]`) |
| 🧰 수업 위젯 | `widgets/` | 타이머, 발표자 뽑기, 모둠 나누기, 점수판, 절삭 조건 계산기 + 내 수업 자료 링크 | html 추가 후 `widgets/data.js`에 한 줄 |
| 🖼 썸네일·템플릿 | `thumbs/` | 유튜브·숏폼·발표·인용 카드 틀 6개, PNG 저장 | `thumbs/index.html`의 TPL·DRAW에 추가 |
| ✏️ 아이콘·일러스트 | `icons/` | 기계·공구·장비·안전·수업 아이콘 51개, 일러스트 4점 | `icons/icons.js`에 `{id,name,cat,svg}` |

- 공통 스타일·도구: `assets/common.css`, `assets/common.js` (밝게/어둡게 설정은 모든 코너가 공유)
- 첫 화면 검색은 각 코너의 데이터 파일을 그대로 읽으므로, 데이터만 추가하면 검색에도 자동으로 나옵니다.
- "내 팔레트·내 프롬프트", 명단·점수는 브라우저(localStorage)에만 저장됩니다.
- 소리·영상·아이콘은 모두 코드로 직접 만든 것이라 출처 표시 없이 써도 됩니다. 폰트는 구글 폰트·Pretendard(무료) 링크를 씁니다.
