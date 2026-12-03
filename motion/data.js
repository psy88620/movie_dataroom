// 레퍼런스 원본 데이터. 수정 후 `node tools/build.js` 실행 → specs/*.md, specs.js 갱신
// ① 내 mp4/완성 영상: file, title, cat(분류), tone(다크|밝은), tags, summary, use, palette, timeline, motion
const VIDEOS = [
{id:'explain',file:'videos/explain.mp4',title:'클라우드 동기화 3단계',cat:'소개·설명',sub:'설명',music:'120BPM · 밝은 팝 · C장조',tone:'밝은',tags:['설명','밝은','아이콘','카드'],
 summary:'복잡한 기능을 3장의 카드로 풀어 설명하는 설명(Explainer) 영상. 카드가 차례로 활성화되며 하단 진행바가 채워진다.',
 use:'기능 소개, 온보딩, 튜토리얼 도입, 서비스 사용법 안내',
 palette:['#f6f1e7 배경(크림)','#1d1b16 글자·잉크','#ff6a3d 강조(주황)','#2f6bff 보조(파랑)','#ffffff 카드'],
 timeline:['0.2–1.0s 제목 두 줄이 마스크 아래에서 위로 리빌(검정→주황)','1.2 / 1.7 / 2.2s 카드 3장(업로드·동기화·공유)이 아래에서 오버슈트로 등장','3.0–7.5s 카드가 1.5초씩 차례로 활성(16px 상승 + 주황 테두리) — 아이콘은 계속 루프(화살표 상승, 회전 호, 노드 전송 점)','3.0–7.5s 하단 진행바가 0→100% 채워짐','7.0s 우상단 CTA 버튼 "무료로 시작하기" 등장'],
 motion:['등장: easeOutBack(1.70158) 0.7s, 카드 간 stagger 0.5s','텍스트: 마스크 리빌(아래→위, easeOutCubic 0.8s)','아이콘 루프 1.1s, 그림자는 blur 40 / offsetY 16','배경: 96px 간격 점 패턴(투명도 .07)']},
{id:'product',file:'videos/product.mp4',title:'ORBIT S1 스피커',cat:'홍보',sub:'제품',music:'120BPM · 시네마틱 패드 · A단조',tone:'다크',tags:['제품','다크','콜아웃','글로우'],
 summary:'어두운 배경에서 제품이 올라오고 음파 링이 퍼지며, 스펙 콜아웃이 좌우로 번갈아 붙는 제품 소개 영상.',
 use:'신제품 티저, 스펙 소개, 하드웨어·가전·디바이스 홍보',
 palette:['#0b0c10 배경','#5ef2c8 민트(강조·글로우)','#15161b 제품 본체','#ffffff 글자'],
 timeline:['0–1.5s 민트 라디얼 글로우가 커지며 배경이 밝아짐','0.2–1.4s 제품 본체가 240px 아래에서 올라오며 페이드인','0.6s 태그 "새로운 소리의 기준"(자간 넓게) → 2.8s 사라짐','1.2s~ 음파 링 4겹이 0.25s 간격으로 퍼짐, 그릴 도트가 박자에 맞춰 맥동','3.0 / 4.0 / 5.0s 콜아웃(선이 그어지고 → 텍스트) 좌·우·좌 교차','6.2–7.1s 본체가 왼쪽으로 이동, 6.6s 제품명 마스크 리빌, 7.2s 가격 버튼'],
 motion:['선 그리기 0.6s easeOutCubic 후 텍스트 페이드','본체 이동 easeInOutCubic 0.9s','링 확장: 반지름 210→670, 투명도 .55→0','민트 shadowBlur 30~70으로 네온 느낌']},
{id:'game',file:'videos/game.mp4',title:'NEON RUNNER 게임 트레일러',cat:'홍보',sub:'게임',music:'120BPM · 신스웨이브 · F#단조',tone:'다크',tags:['게임','다크','네온','패럴랙스'],
 summary:'레트로 네온 도시를 달리는 러너 게임 티저. 점프 타이밍에 장애물·코인·콤보 팝업이 맞물리고 매 비트마다 화면이 흔들린다.',
 use:'게임 트레일러·스토어 소개, 이벤트 티저, 레트로/사이버펑크 무드',
 palette:['#0d0626 배경','#3a0f63 하늘 중간','#ff3d9a 핑크(네온)','#27e6ff 시안(플레이어)','#ffe34d 노랑(코인·태양)'],
 timeline:['0–1.4s 타이틀 "NEON RUNNER"(RGB 분리) → 페이드아웃','1.6 / 2.7 / 3.9 / 5.0 / 6.0s 점프(0.7s, 높이 230px, 90° 회전) — 장애물 통과 시 COMBO x1~x5 팝업','코인이 아치로 배치, 플레이어 x(480) 지나면 수집(COINS 증가)','매 0.5s 비트마다 카메라 흔들림(감쇠 3차)','SCORE는 초당 1530씩 증가, HUD(점수·코인·라이프·LV)','6.8s 엔딩 타이틀 + PLAY NOW 버튼 펄스'],
 motion:['3겹 패럴랙스 건물(속도 60/150), 그리드 바닥 원근','점프: 포물선 4u(1−u), 잔상 3개','엔딩 오버레이 .82 알파로 딤 처리','shadowBlur 20~40로 네온 발광']},
{id:'ad',file:'videos/ad.mp4',title:'FIZZ 레몬 소다 광고',cat:'홍보',sub:'광고',music:'120BPM · 통통 튀는 팝 · G장조',tone:'밝은',tags:['광고','밝은','키네틱','타이포'],
 summary:'컬러 와이프 컷으로 전환하는 키네틱 타이포 광고. "한 모금에 / 터지는 / 상큼!" 후 제품·프로모션·로고 락업으로 마무리.',
 use:'식음료·소비재 숏폼 광고, 프로모션(1+1 등), SNS 릴스',
 palette:['#ffe94d 노랑','#ff4f81 핑크','#1fb36b 초록','#111111 잉크','#fff6c2 연노랑'],
 timeline:['0–1.2s 노랑: "한 모금에" 슬램 + 기포','1.2s 핑크 와이프: "터지는" + 원형 파편 폭발','2.4s 초록: "상큼!" + 레몬 슬라이스 4개 회전','3.6s 연노랑: 캔이 올라오며 "레몬 소다"/"0 칼로리" 리빌','5.2s 검정: "1+1" 스탬프 슬램(회전 −8°) + "지금 편의점에서"','6.4s 노랑: FIZZ 로고 락업 + 입점 배지'],
 motion:['컷 전환: 좌→우 와이프 0.35s easeInOutCubic (컷 간격 1.2s ≈ 비트)','텍스트 슬램: easeOutBack 0.45s','기포: 의사난수 시드로 위로 상승 루프','큰 글자 크기 260~520px, 굵기 900']},
{id:'brand',file:'videos/brand.mp4',title:'moa coffee 브랜드 아이덴티티',cat:'홍보',sub:'브랜드',music:'120BPM · 따뜻한 어쿠스틱 · D장조',tone:'밝은',tags:['브랜드','밝은','로고','팔레트'],
 summary:'로고 마크 조립 → 컬러 팔레트 → 타이포 스페시멘 → 패턴 → 최종 락업 순서로 보여주는 브랜드 아이덴티티 영상.',
 use:'브랜드 소개, 리브랜딩 발표, 가이드라인 요약 영상',
 palette:['#f3ece0 배경','#3b2a20 에스프레소 브라운','#c8843a 카라멜','#d9694a 테라코타','#7a8f6a 세이지','#fff8ec 크림'],
 timeline:['0–2.8s 3개 원이 흩어진 곳에서 겹쳐 로고 마크 형성(multiply) → "moa" 리빌 → 서브 타이틀','2.8s 브라운 와이프: 팔레트 원 5개가 순차 팝 + 이름 리빌','4.6s 크림: 거대한 "Aa" + 한글 타이포 3줄','6.2s 테라코타: 로고 패턴 8×4가 대각 stagger로 팝','7.2s 브라운: 최종 락업(크림 마크 + moa)'],
 motion:['마크: 3원 120° 배치, globalCompositeOperation=multiply','와이프 0.4s easeInOutCubic','팝: easeOutBack 0.4~0.6s, stagger 0.05~0.18s','자간 넓은 소문자 서브타이틀']},
{id:'service',file:'videos/service.mp4',title:'LINKO 실시간 배달 추적',cat:'소개·설명',sub:'서비스',music:'120BPM · 테크 하우스 · E단조',tone:'다크',tags:['서비스','다크','지도','UI'],
 summary:'지도 위에 경로가 그려지고 배달원이 이동하며, 우측 카드에서 남은 시간·진행 단계·거리가 갱신되는 서비스 소개 영상.',
 use:'앱/서비스 핵심 기능 시연, 물류·배달·모빌리티 소개',
 palette:['#0f1722 배경','#142030 지도','#3ddc97 민트(경로)','#ff5a6e 목적지 핀','#182638 패널'],
 timeline:['0.1–0.9s 타이틀 LINKO · 실시간 배달 추적','0.6s 목적지 핀이 떨어지며 바운스, 0.8s 우측 패널 슬라이드 인','1.0–6.5s 경로가 그려지며 배달원 점이 이동(easeInOutCubic), 펄스 링','우측: 남은 시간 12→1분, 단계 체크(접수→조리→배달→도착), 거리 0→3.2km','6.9s "도착 완료 ✓" 배너 팝'],
 motion:['경로 진행도 p로 모든 수치 동기화(단일 시계)','민트 shadowBlur 24로 경로 발광','패널 슬라이드 0.7s easeOutCubic']},
{id:'app',file:'videos/app.mp4',title:'Pocket 가계부 앱 소개',cat:'소개·설명',sub:'앱',music:'120BPM · 밝은 팝 · A장조',tone:'밝은',tags:['앱','밝은','목업','UI'],
 summary:'폰 목업 안에서 금액 카운트업·도넛 차트·리스트·지출 추가 시트가 연속 시연되고 좌우 기능 라벨이 붙는 앱 소개 영상.',
 use:'앱 출시 소개, 스토어 프리뷰, 기능 하이라이트',
 palette:['#e9efff→#f7f1ff 배경 그라디언트','#4a6cff 메인','#ff8a4a / #2fc39a / #a06bff 카테고리','#16182a 잉크'],
 timeline:['0–0.9s 폰이 아래에서 올라옴','1.0–2.4s 지출 금액 카운트업(1,284,500원) + 도넛 차트 채움','2.2–3.2s 내역 4행이 오른쪽에서 stagger 슬라이드','2.6 / 3.6 / 4.6s 좌·우·좌 기능 라벨(자동 분류·월간 리포트·예산 알림)','5.55s + 버튼 탭 리플 → 5.8s 지출 추가 시트 상승, 6.2s 금액 타이핑, 7.0s 저장, 토스트','7.2–7.9s 폰이 오른쪽으로 이동, "Pocket 가계부" 타이틀 리빌'],
 motion:['카운트업 easeOutCubic','도넛: arc 각도 진행, 세그먼트 사이 0.03rad 간격','탭 리플: 반지름 38→128, 투명도 .5→0','폰 그림자 blur 70 / offsetY 30']},
{id:'news',file:'videos/news.mp4',title:'Pocket 3.0 업데이트 새소식',cat:'소개·설명',sub:'새소식',music:'120BPM · 긴박한 펄스 · C단조',tone:'다크',tags:['새소식','다크','방송','타이포'],
 summary:'뉴스 방송 스타일(태그·헤드라인·속보 하단 자막·티커)로 업데이트 소식을 전하는 영상. 버전 숫자가 1.0→3.0으로 올라간다.',
 use:'업데이트·릴리즈 노트, 공지, 이벤트·보도자료형 안내',
 palette:['#0a0f1f 배경','#ff3b4e 속보 레드','#2e6bff 포인트 블루','#8fb0ff 서브 텍스트','#ffffff 자막 바'],
 timeline:['0.2s "NEW UPDATE" 태그 슬라이드','0.5–1.6s 헤드라인 "Pocket 3.0" 리빌 + 버전 숫자 1.0→3.0 카운트(외곽선 거대 글자)','1.5s 하단 속보 자막 바가 왼쪽에서 진입','2.8 / 3.4 / 4.0s 기능 체크리스트 3줄 순차 슬라이드','5.2s 다운로드 100만 칩 카운트업','내내 하단 티커 스크롤 + LIVE 점 깜빡임, 배경 사선 스트라이프 이동'],
 motion:['티커: 160px/s 무한 스크롤(텍스트 3회 반복 이음)','카운터 easeOutCubic','LIVE 점 0.5s 간격 점멸','사선 스트라이프 투명도 .06']},
{id:'deck_open',file:'videos/deck_open.mp4',title:'오프닝 타이틀',cat:'발표',sub:'오프닝',tone:'다크',tags:['발표','다크'],music:'120BPM · 시네마틱 패드 · D단조',
 summary:'동심 링이 그려지며 발표 제목이 마스크 리빌되는 첫 장 영상. 날짜·발표자 칩과 하단 진행선으로 마무리.',
 use:'발표·보고·킥오프 첫 장, 행사 오프닝, 웨비나 시작 화면',
 palette:['#0b1020 배경','#6c8cff 블루','#ffd166 골드','#ffffff 제목'],
 timeline:['0.1–1.4s 우측 동심 링 5겹이 회전하며 그려짐 + 라디얼 글로우','0.2s 골드 라인, 0.4s 영문 타이틀(자간 넓게)','0.6 / 0.85s 제목 두 줄 마스크 리빌(흰색 → 블루)','2.2s 날짜·발표자 칩 팝','0–8s 하단 진행선이 천천히 채워짐'],
 motion:['링: 반지름 130→510, 각 링 회전 방향 교차','리빌 easeOutCubic 0.8s','칩 easeOutBack 0.6s']},
{id:'deck_agenda',file:'videos/deck_agenda.mp4',title:'아젠다(목차)',cat:'발표',sub:'아젠다',tone:'밝은',tags:['발표','밝은'],music:'120BPM · 밝은 코퍼레이트 · C장조',
 summary:'안건 4개가 차례로 들어오고, 3초부터 1초마다 활성 행이 파란 하이라이트로 바뀌는 목차 영상.',
 use:'발표 목차, 회의 안건 소개, 강의 커리큘럼',
 palette:['#f5f6fa 배경','#151a2d 잉크','#3d5afe 강조'],
 timeline:['0.1 / 0.3s 제목 "오늘의 안건" 리빌','0.8s부터 0.25s 간격으로 4행 우측에서 슬라이드 인','3.0 / 4.0 / 5.0 / 6.0s 행이 차례로 활성(파란 배경, 글자 흰색)'],
 motion:['행 슬라이드 200px → 0, easeOutCubic 0.6s','활성 전환 0.35s']},
{id:'deck_chapter',file:'videos/deck_chapter.mp4',title:'챕터 구분',cat:'발표',sub:'챕터',tone:'컬러',tags:['발표','컬러'],music:'120BPM · 시네마틱 · G단조',
 summary:'어두운 화면을 코랄 패널이 우→좌로 덮으며 챕터 번호와 제목이 나오는 섹션 구분 영상.',
 use:'발표 섹션 사이 전환, 챕터 타이틀, 강의 단원 구분',
 palette:['#1b1b2b 다크','#ff5d3a 코랄','#fff3e6 크림'],
 timeline:['0s 다크 배경 + 외곽선 "02"','0.5–1.3s 코랄 패널이 오른쪽에서 덮음(easeInOutCubic)','1.4s 제목 "시장 분석" 리빌, 1.9s 영문 서브','2.2s 밑줄 그어짐, 2.6s 하단 진행 점·"02 / 05"'],
 motion:['패널 와이프 0.8s','거대 숫자 640px 외곽선 → 반투명 채움']},
{id:'deck_kpi',file:'videos/deck_kpi.mp4',title:'KPI 숫자 강조',cat:'발표',sub:'성과 지표',tone:'다크',tags:['발표','다크','데이터'],music:'120BPM · 테크 하우스 · A단조',
 summary:'핵심 지표 4개 카드. 숫자가 카운트업되고 증감 칩과 스파크라인이 이어서 그려진다.',
 use:'성과 보고, 결산, 대시보드형 요약 장표',
 palette:['#0e1117 배경','#151b26 카드','#2de2c6 틸','#9aa7bd 라벨'],
 timeline:['0.1s 제목 리빌','0.9s부터 0.25s 간격으로 카드 4장 오버슈트 등장','1.2–2.8s 숫자 카운트업(128 / 12,480 / 68 / 72)','2.4–3.8s 스파크라인 그리기, 2.6s 증감 칩 팝'],
 motion:['카운트 easeOutCubic 1.6s','카드 easeOutBack 0.7s, stagger 0.25s']},
{id:'deck_chart',file:'videos/deck_chart.mp4',title:'성장 차트',cat:'발표',sub:'차트',tone:'밝은',tags:['발표','밝은','데이터'],music:'120BPM · 밝은 팝 · D장조',
 summary:'6분기 막대가 차례로 자라고 추세선이 그려진 뒤 마지막 막대에 "+42%" 말풍선이 붙는 성장 차트.',
 use:'매출·성과 추이, 성장 강조, 분기 보고',
 palette:['#fbfbfd 배경','#3d5afe 막대','#ff7a45 강조(마지막 막대·말풍선)','#171b2e 잉크'],
 timeline:['0.1s 제목, 0.6s 그리드','1.0s부터 0.2s 간격으로 막대 6개 성장 + 값 라벨','2.4–4.2s 검정 추세선이 막대 위를 따라 그려짐','5.0s "+42%" 말풍선 팝'],
 motion:['막대 easeOutBack 0.8s','말풍선 그림자 blur 30']},
{id:'deck_roadmap',file:'videos/deck_roadmap.mp4',title:'로드맵 타임라인',cat:'발표',sub:'로드맵',tone:'다크',tags:['발표','다크','데이터'],music:'120BPM · 테크 · G장조',
 summary:'가로 타임라인이 채워지며 5개 마일스톤 노드가 점등되고 카드가 위·아래 번갈아 붙는다.',
 use:'연간·분기 계획, 제품 로드맵, 프로젝트 일정',
 palette:['#140d2b 배경','#34e0a1 진행선','#a78bfa 분기 라벨','#ffffff 제목'],
 timeline:['0.1s 제목','1.0–6.0s 진행선이 좌→우로 채워짐(easeInOut)','1.0 / 2.25 / 3.5 / 4.75 / 6.0s 노드 점등 + 카드 등장(위·아래 교차)'],
 motion:['카드 등장 시 위/아래 60px 이동','진행선 shadowBlur 18 발광']},
{id:'deck_compare',file:'videos/deck_compare.mp4',title:'전후 비교',cat:'발표',sub:'비교',tone:'밝은',tags:['발표','밝은','데이터'],music:'120BPM · 통통 튀는 팝 · F장조',
 summary:'기존 72시간 vs 새 방식 4시간. 오른쪽 숫자가 내려가고 "-94%" 배지가 중앙에 팝.',
 use:'개선 효과 비교, Before/After, 도입 효과 강조',
 palette:['#f1f3f9 배경','#3d5afe AFTER 패널','#ff7a45 배지','#b9bfd1 BEFORE 숫자'],
 timeline:['0.5s 왼쪽 패널, 1.2s 오른쪽 패널 슬라이드 인','1.3 / 2.0s 각 3개 항목 순차 등장','3.0–5.2s 오른쪽 숫자 72→4 감소','5.4s "-94%" 배지 팝'],
 motion:['숫자 easeInOutCubic 2.2s','배지 easeOutBack 0.6s']},
{id:'deck_quote',file:'videos/deck_quote.mp4',title:'인용구',cat:'발표',sub:'인용',tone:'다크',tags:['발표','다크'],music:'120BPM · 앰비언트 · G단조',
 summary:'큰 따옴표 아래 문장이 줄별로 리빌되고 인물 정보가 뒤따르는 인용구 장표. 배경에 작은 입자가 떠오른다.',
 use:'핵심 메시지, 명언·후기 인용, 챕터 마무리',
 palette:['#17120f 배경','#f4e9d8 크림','#ff8a5b 코랄'],
 timeline:['0.1s 따옴표','0.8 / 1.3s 문장 두 줄 리빌(크림 → 코랄)','2.6s 구분선','3.2–3.5s 인물·직함 페이드'],
 motion:['입자 26개 상승 루프(속도 20–60px/s)','리빌 easeOutCubic 0.8s']},
{id:'deck_team',file:'videos/deck_team.mp4',title:'팀 소개',cat:'발표',sub:'팀',tone:'밝은',tags:['발표','밝은'],music:'120BPM · 따뜻한 어쿠스틱 · C장조',
 summary:'팀원 4명 프로필 카드가 오버슈트로 등장하고 3.2초부터 1초씩 돌아가며 강조된다.',
 use:'팀·강사·연사 소개, 프로젝트 구성원, 회사 소개',
 palette:['#f6f2ec 배경','#1d2033 잉크','#ff7a45 / #3d5afe / #12b886 / #a855f7 팀원 컬러'],
 timeline:['0.1s 제목','0.9s부터 0.25s 간격으로 카드 4장 등장','3.2–7.2s 1초씩 카드가 위로 18px 올라가며 컬러 테두리 강조'],
 motion:['카드 easeOutBack 0.7s','아바타 이니셜 원형, 역할 칩 배경은 팀원 컬러 13%']},
{id:'deck_thanks',file:'videos/deck_thanks.mp4',title:'감사 / Q&A',cat:'발표',sub:'엔딩',tone:'다크',tags:['발표','다크'],music:'120BPM · 밝은 팝 · G장조',
 summary:'컨페티가 터지며 "감사합니다"가 리빌되고 Q&A 말풍선과 연락처가 나오는 마지막 장 영상.',
 use:'발표 마무리, 감사 인사, 질의응답 안내',
 palette:['#1b1040→#0e2a5c 배경 그라디언트','#ffd166 말풍선','#ffffff 제목','#9fb4ff 서브'],
 timeline:['0.2s 컨페티 110개가 아래에서 터져 올라가 중력으로 떨어짐','0.5s "감사합니다" 리빌, 1.4s THANK YOU','2.2s Q&A 말풍선 팝(살짝 흔들림)','3.2s 연락처(예시 주소)'],
 motion:['컨페티: 초기 속도 700–1700, 중력 1300, 회전 랜덤','말풍선 easeOutBack 0.7s']},
{id:'logo_reveal',file:'videos/logo_reveal.mp4',title:'HEXA labs 로고 리빌',cat:'홍보',sub:'로고',tone:'다크',tags:['로고','다크','조립','글로우'],music:'120BPM · 시네마틱 패드 · E단조',
 summary:'흩어진 삼각형 6조각이 날아와 육각형 로고로 조립되고, 버스트·라인 드로잉·빛 스윕을 거쳐 워드마크가 한 글자씩 올라오는 로고 인트로.',
 use:'유튜브·영상 인트로, 브랜드 오프닝, 행사 타이틀, 동아리·팀 로고 소개',
 palette:['#07080d 배경','#7cf5ff 시안(강조·글로우)','#9b7bff 보라(그라디언트 끝)','#ffffff 워드마크'],
 timeline:['0.2–1.9s 삼각형 6조각이 화면 밖 무작위 위치에서 회전하며 날아와 육각형으로 조립(0.12s 간격)','1.35s 조립 순간 링 + 입자 28개 버스트','1.9–2.7s 안쪽 육각형 라인 드로잉, 2.4s "H" 팝','2.8s~ 워드마크 9글자가 0.07s 간격으로 마스크 아래에서 상승','3.9s 밑줄 확장, 4.2s 태그라인 리빌','5.2–6.1s 로고 위로 사선 빛 스윕','6.6–8s 전체가 4% 천천히 확대(홀드)'],
 motion:['조각 비행 easeOutCubic 1.1s, 회전 최대 ±3.5rad','버스트: 반지름 +420, 투명도 1→0, 0.7s','라인 드로잉 setLineDash로 길이 0→100%','워드마크 stagger 0.07s, 굵기 대비(900 / 300)']},
{id:'kinetic_type',file:'videos/kinetic_type.mp4',title:'숏폼 훅 키네틱 타이포',cat:'홍보',sub:'타이포',tone:'컬러',tags:['타이포','컬러','비트 컷','숏폼'],music:'120BPM · 통통 튀는 팝 · A장조',
 summary:'0.5초 박자마다 단어 하나가 배경색과 함께 바뀌며 꽂히는 키네틱 타이포. 원형 마스크로 넘어가 "상식 3가지" 제목과 칩 3개로 마무리.',
 use:'숏폼·릴스 첫 3초 훅, 광고 카피 강조, 수업 시작 주의 집중, 이벤트 예고',
 palette:['#ffe14d 노랑','#111111 검정','#ff5a5f 코랄','#3d5afe 블루','#ffffff 글자'],
 timeline:['0.2–3.7s 단어 7개(이거·모르면·손해!·진짜로.·딱·3가지만·기억하세요)가 0.5초 박자마다 교체 — 배경·글자색 반전','각 단어: 2.4배→1배 슬램 + 0.12s 화면 흔들림 + 퍼지는 링','3.7–4.15s 원형 마스크가 중앙에서 펼쳐지며 검정 장면으로 전환','3.9 / 4.15s "반드시 알아야 할" / "상식 3가지" 리빌, 4.6s 코랄 하이라이트 바가 뒤에서 채워짐','5.4s~ 칩 3개(돈·건강·안전) 0.25s 간격 팝','6.8s~ "끝까지 보세요 ↓" 깜빡임'],
 motion:['슬램 easeOutBack 0.35s, 기울기 ±0.06rad 교차','배경 사선 스트라이프 240px/s 흐름(투명도 .08)','원형 마스크 easeInOutCubic 0.45s','하이라이트 바 easeInOutCubic 0.5s']},
{id:'info_timeline',file:'videos/info_timeline.mp4',title:'정보 혁명 타임라인',cat:'소개·설명',sub:'인포그래픽',tone:'밝은',tags:['인포그래픽','밝은','타임라인','역사'],music:'120BPM · 밝은 코퍼레이트 · F장조',
 summary:'종이 질감 위 가로 타임라인을 카메라가 한 칸씩 이동하며 1450년 인쇄기부터 2022년 생성형 AI까지 6개 사건을 짚는다. 오른쪽 위 연도가 함께 올라간다.',
 use:'역사·발전 과정 설명, 상식 콘텐츠, 회사 연혁, 수업 단원 도입',
 palette:['#f4efe4 배경(종이)','#22201b 글자','#e8553d 강조(주황빨강)','#ffffff 활성 카드'],
 timeline:['0.1 / 0.35s 제목·부제 리빌, 0.5s 큰 연도 숫자 페이드인','0.6–1.5s 축 선이 그려지고 노드 카드들이 오버슈트로 등장','1.3–6.2s 카메라가 1.05초마다 한 칸(560px)씩 이동 — 이동 0.7s, 멈춤 0.35s','이동하는 동안 연도 숫자가 다음 사건 연도까지 카운트','중앙에 온 노드만 확대(1.08배)·주황 테두리, 나머지는 흐리게','하단 진행바 1.3–6.9s 채움'],
 motion:['카메라 이동 easeInOutCubic 0.7s (구간별 정지)','카드 위·아래 교차 배치, 연결선 3px','활성 판정: 화면 중앙 ±150px','배경 종이 노이즈(점 300개, 투명도 .035)']},
{id:'ba_slider',file:'videos/ba_slider.mp4',title:'작업대 정리 비포·애프터',cat:'소개·설명',sub:'비포·애프터',tone:'밝은',tags:['비교','밝은','슬라이더','정리'],music:'120BPM · 밝은 팝 · D장조',
 summary:'한 화면을 세로 핸들로 나눠 왼쪽은 어질러진 작업대, 오른쪽은 타공판에 정리된 공구를 보여준다. 핸들이 좌우로 쓸고 지나간 뒤 "찾는 시간 300초→30초" 칩이 뜬다.',
 use:'개선 전후 비교, 정리정돈·5S 교육, 리모델링·보정 전후, 서비스 도입 효과',
 palette:['#d9d2c5 BEFORE 배경(바랜 베이지)','#eef3f8 AFTER 배경(타공판)','#1b2233 글자·핸들 버튼','#2f6bff AFTER 라벨','#ffd166 숫자 강조'],
 timeline:['0.1s 상단 제목 바, 0.4s BEFORE / AFTER 라벨','0.9–2.0s 핸들이 오른쪽 끝으로 → 어질러진 쪽이 거의 다 보임','2.4–3.9s 핸들이 왼쪽 끝으로 → 정리된 쪽이 다 보임','4.4–5.3s 핸들이 가운데로 복귀','5.6s 하단 칩 팝, 6.0–7.0s 숫자 300→30 감소'],
 motion:['핸들 이동 easeInOutCubic, 두 장면을 clip으로 겹쳐 그림','BEFORE는 채도 45%·무작위 회전, AFTER는 4×3 격자 + 라벨','칩 easeOutBack 0.6s','핸들: 흰 선 8px + 지름 104px 버튼, 그림자 blur 20']},
{id:'countdown',file:'videos/countdown.mp4',title:'TOP 5 랭킹 카운트다운',cat:'콘텐츠·교육',sub:'랭킹',tone:'다크',tags:['랭킹','다크','와이프','숫자'],music:'120BPM · 신스웨이브 · C단조',
 summary:'5위부터 1위까지 1.25초마다 색이 다른 장면이 가로 와이프로 넘어오며 큰 숫자가 꽂힌다. 1위에서는 금빛 방사선이 돌고 컨페티가 쏟아진다.',
 use:'TOP N 랭킹 숏폼, 상식·퀴즈 콘텐츠, 시상·발표, 학급 투표 결과',
 palette:['#0a0a0f 바탕','순위별 배경 #1f2a6b · #5b1f6b · #6b2a1f · #1f5b4a · #2a2208','순위별 강조 #7aa2ff · #e08cff · #ff9a7a · #5ef2c8 · #ffd166','#ffffff 글자'],
 timeline:['0–0.5s 상단 "TOP 5" 라벨 칩, 우측 진행 점 5개','0.3 / 1.55 / 2.8 / 4.05 / 5.3s 순위 장면 와이프 인(0.3s)','각 장면: 숫자 2.6배→1배 슬램 + 흔들림, 뒤에 외곽선 숫자 3겹이 천천히 흐름','+0.35s 정보 카드 오른쪽에서 슬라이드, +0.6s 설명 줄 리빌','5.3s~ 1위: 방사선 16줄 회전 + 컨페티 70개 낙하'],
 motion:['와이프 easeInOutCubic 0.3s (layers 도구)','숫자 easeOutCubic 0.35s, 흔들림 ±15px 0.15s','외곽선 숫자 투명도 .12, 40px/s 이동','컨페티: 낙하 260–560px/s, 좌우 흔들림 sin']},
{id:'lathe_process',file:'videos/lathe_process.mp4',title:'CNC 선반 외경 가공 과정',cat:'콘텐츠·교육',sub:'공정 설명',tone:'다크',tags:['교육','다크','공정','블루프린트'],music:'120BPM · 테크 · D단조',
 summary:'블루프린트 배경에서 Ø40 봉재를 척에 물리고, 주축 회전·공구 접근·외경 절삭(G01)·복귀까지 5단계를 보여준다. 오른쪽 단계 패널에 NC 코드가 타자기처럼 찍히고 마지막에 치수선이 그려진다.',
 use:'기계·공정 수업 자료, 장비 작동 원리 설명, 작업 순서 안내, 제조 공정 소개',
 palette:['#0e2a47 배경(블루프린트)','#4fd2ff 시안(진행·회전)','#ffb03b 주황(공구·NC 코드·칩)','#dfe8f1 소재(금속 그라디언트)','#ffffff 치수선'],
 timeline:['0.4–1.3s 봉재가 오른쪽에서 척으로 들어옴, 1.2–1.7s 조(jaw)가 물림','1.8–2.5s 주축 회전 시작, S0→1200rpm 카운트, 표면 줄무늬가 회전','2.6–3.2s 공구 급속 접근(G00), 3.3–3.65s X30까지 절입','3.7–6.0s Z-60까지 이송 절삭 — 공구 뒤로 지름이 Ø40→Ø30으로 바뀌고 칩이 튐','6.0–6.6s 공구 복귀, 6.4s~ 주축 감속','6.5–7.2s Ø40·Ø30·60 치수선 표시, 하단 진행바 0→100%'],
 motion:['단계 패널: 현재 단계 시안 테두리, 끝난 단계 ✓','NC 코드 타자기 0.6s + 커서 깜빡임','공구 경로 점선(12/10) 미리 표시','소재 회전: 6줄 하이라이트를 cos로 투영, 축척 1mm=6px']},
];

// ② 코드 모션 샘플(코드 그대로 복사해서 사용)
const DEMOS = [
{title:'궤도 로더',tags:['로딩'],code:`<div class=o><i></i><i></i><i></i></div>
<style>.o{position:relative;width:90px;height:90px}
.o i{position:absolute;inset:0;border-radius:50%;border:3px solid transparent;border-top-color:var(--ac);animation:s 1.2s linear infinite}
.o i:nth-child(2){inset:14px;border-top-color:var(--fg);animation-duration:.9s;animation-direction:reverse}
.o i:nth-child(3){inset:28px;animation-duration:.6s}
@keyframes s{to{transform:rotate(360deg)}}</style>`},
{title:'텍스트 마스크 리빌',tags:['타이포'],code:`<div class=t><span>MOTION</span></div><div class=t><span style="animation-delay:.2s">GRAPHICS</span></div>
<style>.t{overflow:hidden;font:900 44px/1.1 system-ui;color:var(--fg)}
.t span{display:block;animation:u 1.6s cubic-bezier(.2,.8,.2,1) infinite alternate}
.t:nth-child(2) span{color:var(--ac)}
@keyframes u{from{transform:translateY(110%)}to{transform:none}}</style>`},
{title:'모핑 블롭',tags:['쉐이프'],code:`<div class=b></div>
<style>.b{width:130px;height:130px;background:linear-gradient(135deg,var(--ac),var(--fg));animation:m 6s ease-in-out infinite}
@keyframes m{0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%}50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:rotate(90deg) scale(1.1)}}</style>`},
{title:'이퀄라이저 바',tags:['리듬'],code:`<div class=e><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<style>.e{display:flex;gap:7px;align-items:center;height:100px}
.e i{width:10px;height:100%;background:var(--ac);border-radius:5px;animation:q .9s ease-in-out infinite alternate}
.e i:nth-child(2n){background:var(--fg)}
.e i:nth-child(2){animation-delay:.1s}.e i:nth-child(3){animation-delay:.25s}.e i:nth-child(4){animation-delay:.4s}.e i:nth-child(5){animation-delay:.15s}.e i:nth-child(6){animation-delay:.3s}.e i:nth-child(7){animation-delay:.05s}
@keyframes q{from{transform:scaleY(.15)}to{transform:scaleY(1)}}</style>`},
{title:'라인 드로잉',tags:['SVG','라인'],code:`<svg width=160 height=160 viewBox="0 0 100 100" fill=none stroke-width=4 stroke-linecap=round>
<circle cx=50 cy=50 r=40 stroke="var(--fg)"/><path d="M28 52l16 16 30-34" stroke="var(--ac)"/></svg>
<style>circle,path{stroke-dasharray:260;animation:d 2.4s ease-in-out infinite}
@keyframes d{0%{stroke-dashoffset:260}50%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-260}}</style>`},
{title:'무한 마퀴',tags:['타이포','루프'],code:`<div class=mq><p>MOTION ✦ DESIGN ✦ MOTION ✦ DESIGN ✦ MOTION ✦ DESIGN ✦ MOTION ✦ DESIGN ✦ </p></div>
<style>.mq{width:100%;overflow:hidden;white-space:nowrap}
.mq p{display:inline-block;margin:0;font:900 54px system-ui;color:transparent;-webkit-text-stroke:2px var(--fg);animation:x 8s linear infinite}
@keyframes x{to{transform:translateX(-50%)}}</style>`},
{title:'펄스 링',tags:['쉐이프','루프'],code:`<div class=p><i></i><i></i><i></i><b></b></div>
<style>.p{position:relative;width:60px;height:60px;display:grid;place-items:center}
.p b{width:26px;height:26px;border-radius:50%;background:var(--ac)}
.p i{position:absolute;inset:0;border-radius:50%;border:2px solid var(--ac);animation:r 2.4s ease-out infinite}
.p i:nth-child(2){animation-delay:.8s}.p i:nth-child(3){animation-delay:1.6s}
@keyframes r{from{transform:scale(.4);opacity:1}to{transform:scale(3.2);opacity:0}}</style>`},
{title:'스태거 그리드',tags:['쉐이프','리듬'],code:`<div class=g></div>
<script>for(let i=0;i<25;i++){const d=document.createElement('i');d.style.animationDelay=((i%5)+Math.floor(i/5))*.1+'s';document.querySelector('.g').append(d)}<\/script>
<style>.g{display:grid;grid-template-columns:repeat(5,22px);gap:8px}
.g i{height:22px;border-radius:6px;background:var(--ac);animation:k 1.4s ease-in-out infinite}
@keyframes k{0%,100%{transform:scale(.3);background:var(--fg)}50%{transform:scale(1) rotate(90deg);background:var(--ac)}}</style>`},
{title:'타자기',tags:['타이포'],code:`<h1 class=ty>Motion Reference</h1>
<style>.ty{margin:0;font:700 30px ui-monospace,monospace;color:var(--fg);white-space:nowrap;overflow:hidden;width:0;border-right:3px solid var(--ac);animation:w 3s steps(16) infinite alternate,c .6s step-end infinite}
@keyframes w{to{width:16ch}}@keyframes c{50%{border-color:transparent}}</style>`},
{title:'글리치 텍스트',tags:['타이포','이펙트'],code:`<h1 class=gl data-t="GLITCH">GLITCH</h1>
<style>.gl{position:relative;margin:0;font:900 64px system-ui;color:var(--fg)}
.gl::before,.gl::after{content:attr(data-t);position:absolute;inset:0;animation:g 1.8s infinite steps(1)}
.gl::before{color:var(--ac);transform:translate(-3px,0);clip-path:inset(0 0 60% 0)}
.gl::after{color:#09f;transform:translate(3px,0);clip-path:inset(60% 0 0 0);animation-delay:.3s}
@keyframes g{0%,100%{clip-path:inset(0 0 80% 0)}20%{clip-path:inset(40% 0 30% 0)}40%{clip-path:inset(70% 0 5% 0)}60%{clip-path:inset(10% 0 60% 0)}80%{clip-path:inset(50% 0 20% 0)}}</style>`},
{title:'3D 회전 큐브',tags:['3D','쉐이프'],code:`<div class=sc><div class=cu><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div></div>
<style>.sc{perspective:500px}.cu{width:90px;height:90px;position:relative;transform-style:preserve-3d;animation:r 8s linear infinite}
.cu i{position:absolute;inset:0;display:grid;place-items:center;font:700 28px system-ui;color:var(--bg);background:var(--ac);border:2px solid var(--bg);opacity:.9}
.cu i:nth-child(2n){background:var(--fg)}
.cu i:nth-child(1){transform:translateZ(45px)}.cu i:nth-child(2){transform:rotateY(180deg) translateZ(45px)}
.cu i:nth-child(3){transform:rotateY(90deg) translateZ(45px)}.cu i:nth-child(4){transform:rotateY(-90deg) translateZ(45px)}
.cu i:nth-child(5){transform:rotateX(90deg) translateZ(45px)}.cu i:nth-child(6){transform:rotateX(-90deg) translateZ(45px)}
@keyframes r{to{transform:rotateX(360deg) rotateY(360deg)}}</style>`},
{title:'파티클 버스트',tags:['이펙트','루프'],code:`<div class=bs></div>
<script>const b=document.querySelector('.bs');for(let i=0;i<20;i++){const d=document.createElement('i');d.style.setProperty('--a',i*18+'deg');d.style.setProperty('--d',60+Math.random()*30+'px');d.style.animationDelay=Math.random()*.2+'s';b.append(d)}<\/script>
<style>.bs{position:relative;width:0;height:0}
.bs i{position:absolute;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--ac);animation:p 1.6s ease-out infinite}
.bs i:nth-child(3n){background:var(--fg)}
@keyframes p{0%{transform:rotate(var(--a)) translateX(0);opacity:1}100%{transform:rotate(var(--a)) translateX(var(--d)) scale(.2);opacity:0}}</style>`},
{title:'카운트업 숫자',tags:['타이포','데이터'],code:`<div class=n></div>
<style>@property --v{syntax:'<integer>';initial-value:0;inherits:false}
.n{font:900 80px system-ui;color:var(--fg);counter-reset:v var(--v);animation:u 3s ease-out infinite alternate}
.n::before{content:counter(v)}.n::after{content:'%';color:var(--ac)}
@keyframes u{to{--v:100}}</style>`},
{title:'그라디언트 메쉬',tags:['배경'],code:`<div class=ms><i></i><i></i><i></i></div>
<style>.ms{position:fixed;inset:0;overflow:hidden;filter:blur(40px)}
.ms i{position:absolute;width:55vmin;height:55vmin;border-radius:50%;background:var(--ac);animation:f 9s ease-in-out infinite alternate}
.ms i:nth-child(2){background:var(--fg);opacity:.6;right:0;bottom:0;animation-duration:12s}
.ms i:nth-child(3){background:#2bd;left:30%;top:40%;animation-duration:7s;opacity:.7}
@keyframes f{to{transform:translate(40vmin,20vmin) scale(1.3)}}</style>`},
{title:'바운스 & 스쿼시',tags:['캐릭터','루프'],code:`<div class=bl></div><div class=sh></div>
<style>.bl{width:60px;height:60px;border-radius:50%;background:var(--ac);animation:b .9s cubic-bezier(.3,0,.7,1) infinite alternate;transform-origin:bottom}
.sh{position:absolute;bottom:22%;width:60px;height:8px;border-radius:50%;background:var(--fg);opacity:.25;animation:s .9s cubic-bezier(.3,0,.7,1) infinite alternate}
@keyframes b{0%{transform:translateY(-70px) scale(.92,1.1)}85%{transform:translateY(0) scale(1,1)}100%{transform:translateY(0) scale(1.3,.7)}}
@keyframes s{0%{transform:scale(.5);opacity:.1}100%{transform:scale(1.2);opacity:.3}}</style>`},
{title:'웨이브 텍스트',tags:['타이포','루프'],code:`<h1 class=wv></h1>
<script>const w=document.querySelector('.wv');[...'WAVE MOTION'].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c==' '?'\u00a0':c;s.style.animationDelay=i*.08+'s';w.append(s)})<\/script>
<style>.wv{margin:0;font:900 40px system-ui;color:var(--fg);display:flex}
.wv span{animation:v 1.2s ease-in-out infinite}.wv span:nth-child(odd){color:var(--ac)}
@keyframes v{50%{transform:translateY(-18px)}}</style>`},
{title:'로고 리빌',tags:['로고'],code:`<div class=lg><i></i><span>BRAND</span></div>
<style>.lg{display:flex;align-items:center;gap:14px}
.lg i{width:46px;height:46px;border-radius:50%;background:var(--ac);animation:o 3.6s cubic-bezier(.2,.8,.2,1) infinite}
.lg span{font:900 38px system-ui;color:var(--fg);animation:t 3.6s cubic-bezier(.2,.8,.2,1) infinite}
@keyframes o{0%{transform:scale(0) rotate(-180deg)}25%,85%{transform:none}100%{transform:scale(0)}}
@keyframes t{0%,15%{clip-path:inset(0 100% 0 0);transform:translateX(-20px)}40%,85%{clip-path:inset(0);transform:none}100%{clip-path:inset(0 0 0 100%)}}</style>`},
{title:'로고 조립',tags:['로고','쉐이프'],code:`<div class=as><i></i><i></i><i></i><i></i></div>
<style>.as{display:grid;grid-template-columns:repeat(2,48px);gap:6px}
.as i{height:48px;background:var(--ac);border-radius:10px;animation:a 3s cubic-bezier(.2,.9,.3,1.2) infinite}
.as i:nth-child(1){--x:-90px;--y:-70px}.as i:nth-child(2){--x:90px;--y:-70px;background:var(--fg)}
.as i:nth-child(3){--x:-90px;--y:70px;background:var(--fg)}.as i:nth-child(4){--x:90px;--y:70px}
@keyframes a{0%{transform:translate(var(--x),var(--y)) rotate(120deg) scale(.3);opacity:0}35%,80%{transform:none;opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}</style>`},
{title:'와이프 전환',tags:['전환'],code:`<div class=wp><i></i><i></i><i></i><b>NEXT</b></div>
<style>.wp{position:fixed;inset:0;display:flex;overflow:hidden}
.wp b{position:absolute;inset:0;display:grid;place-items:center;font:900 54px system-ui;color:var(--fg);z-index:0}
.wp i{flex:1;background:var(--ac);z-index:1;animation:w 2.8s cubic-bezier(.7,0,.3,1) infinite}
.wp i:nth-child(2){background:var(--fg);animation-delay:.12s}.wp i:nth-child(3){animation-delay:.24s}
@keyframes w{0%{transform:translateY(-101%)}30%,55%{transform:none}85%,100%{transform:translateY(101%)}}</style>`},
{title:'원형 마스크 전환',tags:['전환'],code:`<div class=cm><b>A</b><b class=t>B</b></div>
<style>.cm{position:fixed;inset:0}.cm b{position:absolute;inset:0;display:grid;place-items:center;font:900 90px system-ui;background:var(--bg);color:var(--fg)}
.cm .t{background:var(--ac);color:var(--bg);animation:c 3s cubic-bezier(.7,0,.3,1) infinite alternate}
@keyframes c{from{clip-path:circle(0% at 50% 50%)}to{clip-path:circle(75% at 50% 50%)}}</style>`},
{title:'바 차트 성장',tags:['차트','데이터'],code:`<div class=bc><i style="--h:60%"></i><i style="--h:85%"></i><i style="--h:45%"></i><i style="--h:100%"></i><i style="--h:70%"></i></div>
<style>.bc{display:flex;gap:12px;align-items:flex-end;height:120px;padding-bottom:4px;border-bottom:2px solid var(--fg)}
.bc i{width:24px;height:var(--h);background:var(--ac);border-radius:6px 6px 0 0;transform-origin:bottom;animation:g 3s cubic-bezier(.2,.8,.2,1) infinite}
.bc i:nth-child(2n){background:var(--fg)}
.bc i:nth-child(2){animation-delay:.1s}.bc i:nth-child(3){animation-delay:.2s}.bc i:nth-child(4){animation-delay:.3s}.bc i:nth-child(5){animation-delay:.4s}
@keyframes g{0%{transform:scaleY(0)}30%,85%{transform:none}100%{transform:scaleY(0)}}</style>`},
{title:'도넛 차트',tags:['차트','데이터'],code:`<svg width=150 height=150 viewBox="0 0 100 100" fill=none stroke-width=14 transform="rotate(-90)">
<circle cx=50 cy=50 r=38 stroke="var(--fg)" opacity=.2 /><circle class=d cx=50 cy=50 r=38 stroke="var(--ac)" stroke-linecap=round pathLength=100 /></svg>
<style>.d{stroke-dasharray:0 100;animation:d 3s cubic-bezier(.3,.7,.3,1) infinite alternate}
@keyframes d{to{stroke-dasharray:72 100}}</style>`},
{title:'라인 차트',tags:['차트','데이터','SVG'],code:`<svg width=240 height=120 viewBox="0 0 240 120" fill=none>
<path class=ar d="M0 100 L40 70 L80 85 L120 40 L160 55 L200 15 L240 25 V120 H0Z" fill="var(--ac)" stroke=none />
<path class=ln d="M0 100 L40 70 L80 85 L120 40 L160 55 L200 15 L240 25" stroke="var(--ac)" stroke-width=3 stroke-linejoin=round pathLength=1 /></svg>
<style>.ln{stroke-dasharray:1;animation:l 3.4s ease-in-out infinite}.ar{opacity:0;animation:f 3.4s ease-in-out infinite}
@keyframes l{0%{stroke-dashoffset:1}50%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes f{0%,30%{opacity:0}60%,85%{opacity:.25}100%{opacity:0}}</style>`},
{title:'스크롤 연동 리빌',tags:['스크롤'],code:`<div class=sv><p>01</p><p>02</p><p>03</p><p>04</p><p>05</p><p>06</p><p>07</p></div>
<style>.sv{width:70%;height:80vh;overflow:auto;scrollbar-width:none}
.sv p{margin:0 0 18px;height:84px;display:grid;place-items:center;font:900 34px system-ui;background:var(--ac);color:var(--bg);border-radius:12px;animation:r linear both;animation-timeline:view();animation-range:entry 0% cover 40%}
.sv p:nth-child(2n){background:var(--fg)}
@keyframes r{from{opacity:0;transform:translateY(60px) scale(.8)}to{opacity:1;transform:none}}</style>
<script>const s=document.querySelector('.sv');setInterval(()=>{s.scrollTop=(Math.sin(Date.now()/1200)+1)/2*(s.scrollHeight-s.clientHeight)},16)<\/script>`},
{title:'플로우필드 (캔버스)',tags:['캔버스','배경'],code:`<canvas></canvas>
<script>const c=document.querySelector('canvas'),x=c.getContext('2d'),R=getComputedStyle(document.documentElement),ac=R.getPropertyValue('--ac'),bg=R.getPropertyValue('--bg');
let w=c.width=innerWidth,h=c.height=innerHeight,t=0;const P=Array.from({length:200},()=>({x:Math.random()*w,y:Math.random()*h}));
x.fillStyle=bg;x.fillRect(0,0,w,h);
(function f(){x.globalAlpha=.06;x.fillStyle=bg;x.fillRect(0,0,w,h);x.globalAlpha=1;x.fillStyle=ac;t+=.004;
P.forEach(p=>{const a=Math.sin(p.x*.01+t)*Math.cos(p.y*.01-t)*6.28;p.x+=Math.cos(a)*1.5;p.y+=Math.sin(a)*1.5;
if(p.x<0||p.x>w||p.y<0||p.y>h){p.x=Math.random()*w;p.y=Math.random()*h}x.fillRect(p.x,p.y,2,2)});requestAnimationFrame(f)})()<\/script>
<style>canvas{position:fixed;inset:0}</style>`},
{title:'네트워크 파티클 (캔버스)',tags:['캔버스','배경'],code:`<canvas></canvas>
<script>const c=document.querySelector('canvas'),x=c.getContext('2d'),R=getComputedStyle(document.documentElement),ac=R.getPropertyValue('--ac').trim(),fg=R.getPropertyValue('--fg').trim();
let w=c.width=innerWidth,h=c.height=innerHeight;const N=Array.from({length:45},()=>({x:Math.random()*w,y:Math.random()*h,vx:Math.random()-.5,vy:Math.random()-.5}));
(function f(){x.clearRect(0,0,w,h);N.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
x.fillStyle=ac;x.beginPath();x.arc(p.x,p.y,2.5,0,6.28);x.fill();
for(let j=i+1;j<N.length;j++){const q=N[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<90){x.globalAlpha=1-d/90;x.strokeStyle=fg;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();x.globalAlpha=1}}});
requestAnimationFrame(f)})()<\/script>
<style>canvas{position:fixed;inset:0}</style>`},
{title:'카드 오버슈트 등장',tags:['UI'],code:`<div class=r><i></i><i></i><i></i></div>
<style>.r{display:flex;gap:16px}.r i{width:70px;height:96px;border-radius:14px;background:var(--fg);box-shadow:0 10px 24px #0004;animation:p 2.4s cubic-bezier(.34,1.56,.64,1) infinite}
.r i:nth-child(2){background:var(--ac);animation-delay:.2s}.r i:nth-child(3){animation-delay:.4s}
@keyframes p{0%{transform:translateY(90px);opacity:0}30%,80%{transform:none;opacity:1}100%{opacity:0;transform:translateY(-20px)}}</style>`},
{title:'활성 카드 순환 강조',tags:['UI'],code:`<div class=r><i></i><i></i><i></i></div>
<style>.r{display:flex;gap:16px}.r i{width:80px;height:100px;border-radius:14px;background:var(--fg);opacity:.85;outline:3px solid transparent;animation:a 3s ease-in-out infinite}
.r i:nth-child(2){animation-delay:1s}.r i:nth-child(3){animation-delay:2s}
@keyframes a{0%,30%{transform:translateY(-14px);outline-color:var(--ac);opacity:1}36%,100%{transform:none;outline-color:transparent}}</style>`},
{title:'진행바 채움',tags:['UI'],code:`<div class=b><i></i></div>
<style>.b{width:340px;height:12px;border-radius:6px;background:color-mix(in srgb,var(--fg) 15%,transparent);overflow:hidden}
.b i{display:block;height:100%;background:var(--ac);border-radius:6px;animation:f 3.5s cubic-bezier(.6,0,.3,1) infinite}
@keyframes f{0%{width:0}70%,100%{width:100%}}</style>`},
{title:'경로 그리기 + 이동 점',tags:['UI','지도'],code:`<svg width=260 height=140 viewBox="0 0 260 140" fill=none stroke-linecap=round stroke-linejoin=round>
<path d="M20 120 H90 V70 H170 V30 H240" stroke="var(--fg)" opacity=.18 stroke-width=8 /><path class=p d="M20 120 H90 V70 H170 V30 H240" stroke="var(--ac)" stroke-width=8 pathLength=1 />
<circle r=9 fill="var(--bg)" stroke="var(--ac)" stroke-width=5 style="offset-path:path('M20 120 H90 V70 H170 V30 H240');animation:m 3s ease-in-out infinite" /></svg>
<style>.p{stroke-dasharray:1;animation:d 3s ease-in-out infinite}@keyframes d{0%{stroke-dashoffset:1}80%,100%{stroke-dashoffset:0}}@keyframes m{0%{offset-distance:0%}80%,100%{offset-distance:100%}}</style>`},
{title:'패럴랙스 도시 스크롤',tags:['배경'],code:`<div class=c><i></i><i></i><i></i></div>
<style>.c{position:fixed;inset:0;overflow:hidden}.c i{position:absolute;left:0;right:0;bottom:0;background-repeat:repeat-x}
.c i:nth-child(1){height:60%;background-image:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ac) 25%,var(--bg)) 0 60px,transparent 60px 100px);animation:s 14s linear infinite;background-size:100px 100%}
.c i:nth-child(2){height:40%;background-image:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ac) 55%,var(--bg)) 0 90px,transparent 90px 150px);animation:s 8s linear infinite;background-size:150px 100%}
.c i:nth-child(3){height:18%;background:var(--ac);animation:none}
@keyframes s{to{background-position-x:-300px}}</style>`},
{title:'포물선 점프 + 회전',tags:['캐릭터'],code:`<div class=j></div><div class=g></div>
<style>.j{position:absolute;bottom:34%;width:56px;height:56px;border-radius:10px;background:var(--ac);animation:j 1.4s infinite}
.g{position:absolute;bottom:34%;left:0;right:0;height:3px;background:var(--fg);opacity:.4;transform:translateY(3px)}
@keyframes j{0%{transform:translateY(0) rotate(0);animation-timing-function:cubic-bezier(.2,.7,.4,1)}45%{transform:translateY(-120px) rotate(45deg);animation-timing-function:cubic-bezier(.6,0,.8,.3)}90%,100%{transform:translateY(0) rotate(90deg)}}</style>`},
{title:'콤보 팝업 텍스트',tags:['텍스트','게임'],code:`<div class=cb>COMBO x3</div>
<style>.cb{font:900 58px system-ui;color:var(--ac);-webkit-text-stroke:3px var(--fg);paint-order:stroke fill;animation:u 1.6s ease-out infinite}
@keyframes u{0%{transform:translateY(40px) scale(.5);opacity:0}20%{transform:translateY(0) scale(1.15);opacity:1}35%{transform:scale(1)}80%{transform:translateY(-50px);opacity:1}100%{transform:translateY(-80px);opacity:0}}</style>`},
{title:'키네틱 슬램 타이포',tags:['텍스트'],code:`<h1 class=s>SLAM!</h1>
<style>.s{margin:0;font:900 110px system-ui;color:var(--fg);animation:s 1.8s cubic-bezier(.2,1.5,.4,1) infinite}
@keyframes s{0%{transform:scale(3) rotate(-12deg);opacity:0}25%{transform:scale(1) rotate(-4deg);opacity:1;color:var(--ac)}70%{transform:scale(1) rotate(-4deg);color:var(--ac)}100%{transform:scale(1) rotate(-4deg);opacity:0}}</style>`},
{title:'기포 상승',tags:['배경'],code:`<div class=bb></div>
<script>const b=document.querySelector('.bb');for(let i=0;i<16;i++){const d=document.createElement('i');const s=10+Math.random()*28;d.style.cssText='left:'+Math.random()*100+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+(3+Math.random()*4)+'s;animation-delay:-'+Math.random()*6+'s';b.append(d)}<\/script>
<style>.bb{position:fixed;inset:0;overflow:hidden}.bb i{position:absolute;bottom:-40px;border:3px solid var(--ac);border-radius:50%;animation:r linear infinite}
@keyframes r{to{transform:translateY(-110vh) translateX(20px)}}</style>`},
{title:'겹침 마크 조립',tags:['로고'],code:`<div class=m><i></i><i></i><i></i></div>
<style>.m{position:relative;width:200px;height:200px}.m i{position:absolute;left:50px;top:50px;width:100px;height:100px;border-radius:50%;mix-blend-mode:multiply;animation:a 3s cubic-bezier(.2,.8,.2,1) infinite}
.m i:nth-child(1){background:#c8843a;--x:0px;--y:-34px;--sx:-160px;--sy:-120px}.m i:nth-child(2){background:#d9694a;--x:34px;--y:26px;--sx:170px;--sy:60px}.m i:nth-child(3){background:#7a8f6a;--x:-34px;--y:26px;--sx:-120px;--sy:130px}
@keyframes a{0%{transform:translate(var(--sx),var(--sy)) scale(.4);opacity:0}45%,85%{transform:translate(var(--x),var(--y));opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.4);opacity:0}}</style>`},
{title:'팔레트 스와치 팝',tags:['로고'],code:`<div class=p><i></i><i></i><i></i><i></i><i></i></div>
<style>.p{display:flex;gap:14px}.p i{width:54px;height:54px;border-radius:50%;animation:p 2.6s cubic-bezier(.34,1.56,.64,1) infinite}
.p i:nth-child(1){background:#c8843a}.p i:nth-child(2){background:#d9694a;animation-delay:.12s}.p i:nth-child(3){background:#7a8f6a;animation-delay:.24s}.p i:nth-child(4){background:var(--fg);animation-delay:.36s}.p i:nth-child(5){background:var(--ac);animation-delay:.48s}
@keyframes p{0%{transform:scale(0)}25%,80%{transform:scale(1)}100%{transform:scale(0)}}</style>`},
{title:'탭 리플',tags:['UI'],code:`<div class=t><b>+</b><i></i></div>
<style>.t{position:relative;width:76px;height:76px}.t b{position:absolute;inset:0;border-radius:50%;background:var(--ac);color:#fff;font:700 44px/76px system-ui;text-align:center;animation:p 1.8s infinite}
.t i{position:absolute;inset:0;border-radius:50%;border:5px solid var(--ac);animation:r 1.8s ease-out infinite}
@keyframes p{0%,20%{transform:scale(1)}28%{transform:scale(.88)}40%,100%{transform:scale(1)}}@keyframes r{0%,25%{transform:scale(1);opacity:0}30%{opacity:.6}100%{transform:scale(3);opacity:0}}</style>`},
{title:'하단 시트 슬라이드업',tags:['UI'],code:`<div class=ph><div class=sh><b>지출 추가</b><u>12,000원</u><s>저장</s></div></div>
<style>.ph{position:relative;width:150px;height:260px;border-radius:26px;border:6px solid var(--fg);overflow:hidden;background:var(--bg)}
.sh{position:absolute;left:0;right:0;bottom:0;height:62%;border-radius:20px 20px 0 0;background:var(--ac);color:#fff;padding:14px;display:grid;gap:8px;font:700 14px system-ui;animation:u 3s cubic-bezier(.2,.8,.2,1) infinite}
.sh u{text-decoration:none;font-size:24px}.sh s{text-decoration:none;background:#fff;color:var(--ac);border-radius:99px;padding:6px;text-align:center}
@keyframes u{0%{transform:translateY(100%)}30%,80%{transform:none}100%{transform:translateY(100%)}}</style>`},
{title:'뉴스 티커 스크롤',tags:['텍스트'],code:`<div class=tk><b>LIVE</b><div><p>● 새 버전 3.0 출시 ● 자동 분류 정확도 2배 ● 다크 모드 지원 ● 가족 공유 가계부 ● 새 버전 3.0 출시 ● 자동 분류 정확도 2배 ● 다크 모드 지원 ● 가족 공유 가계부 </p></div></div>
<style>.tk{position:fixed;left:0;right:0;bottom:30%;display:flex;align-items:center;background:var(--fg);color:var(--bg);height:54px;font:700 22px system-ui}
.tk b{background:#ff3b4e;color:#fff;padding:0 18px;height:100%;display:grid;place-items:center;animation:k 1s steps(1) infinite;z-index:1}.tk div{overflow:hidden;flex:1}
.tk p{margin:0;white-space:nowrap;display:inline-block;animation:s 12s linear infinite}@keyframes s{to{transform:translateX(-50%)}}@keyframes k{50%{background:#a82332}}</style>`},
{title:'속보 하단 자막 바',tags:['텍스트'],code:`<div class=lt><b>속보</b><span>가계부 앱 3.0 대규모 개편… 자동 분류·가족 공유 추가</span></div>
<style>.lt{position:fixed;left:0;right:0;bottom:28%;display:flex;height:64px;font:800 24px/64px system-ui;animation:s 3.2s cubic-bezier(.2,.8,.2,1) infinite}
.lt b{background:#ff3b4e;color:#fff;padding:0 28px}.lt span{flex:1;background:#fff;color:#111;padding:0 20px}
@keyframes s{0%{transform:translateX(-100%)}25%,80%{transform:none}100%{transform:translateX(-100%)}}</style>`},
{title:'사선 스트라이프 배경',tags:['배경'],code:`<div class=st></div>
<style>.st{position:fixed;inset:0;background:repeating-linear-gradient(120deg,transparent 0 60px,color-mix(in srgb,var(--fg) 10%,transparent) 60px 110px);background-size:220px 220px;animation:m 3s linear infinite}
@keyframes m{to{background-position:220px 0}}</style>`},
{title:'진행 라인 + 노드 점등',tags:['차트'],code:`<div class=tl><i class=ln></i><b></b><b></b><b></b><b></b></div>
<style>.tl{position:relative;width:320px;height:40px;display:flex;justify-content:space-between;align-items:center}
.ln{position:absolute;left:0;right:0;top:18px;height:6px;border-radius:3px;background:linear-gradient(var(--ac),var(--ac)) 0/0 100% no-repeat,color-mix(in srgb,var(--fg) 15%,transparent);animation:g 4s ease-in-out infinite}
.tl b{position:relative;width:26px;height:26px;border-radius:50%;background:var(--bg);border:4px solid color-mix(in srgb,var(--fg) 25%,transparent);animation:n 4s infinite}
.tl b:nth-of-type(2){animation-delay:1.1s}.tl b:nth-of-type(3){animation-delay:2.2s}.tl b:nth-of-type(4){animation-delay:3.3s}.tl b:nth-of-type(1){animation-delay:0s}
@keyframes g{0%{background-size:0 100%}85%,100%{background-size:100% 100%}}@keyframes n{0%,5%{background:var(--bg);border-color:color-mix(in srgb,var(--fg) 25%,transparent)}10%,100%{background:var(--ac);border-color:var(--fg)}}</style>`},
{title:'컨페티 폭죽',tags:['배경'],code:`<div class=cf></div>
<script>const c=document.querySelector('.cf'),C=['#ffd166','#ff6b9d','#6c8cff','#2de2c6','#fff'];for(let i=0;i<60;i++){const d=document.createElement('i');d.style.cssText='--x:'+((Math.random()-.5)*340)+'px;--y:'+(-(120+Math.random()*160))+'px;--r:'+(Math.random()*720)+'deg;background:'+C[i%5]+';animation-delay:'+Math.random()*.15+'s';c.append(d)}<\/script>
<style>.cf{position:fixed;left:50%;bottom:20%}.cf i{position:absolute;width:10px;height:6px;animation:b 2.4s cubic-bezier(.1,.7,.3,1) infinite}
@keyframes b{0%{transform:translate(0,0) rotate(0);opacity:1}45%{transform:translate(var(--x),var(--y)) rotate(var(--r))}100%{transform:translate(calc(var(--x)*1.2),160px) rotate(calc(var(--r)*1.5));opacity:0}}</style>`},
{title:'스파크라인 + 증감 칩',tags:['차트'],code:`<svg width=240 height=110 viewBox="0 0 240 110" fill=none><polyline class=l points="0,90 40,72 80,80 120,50 160,58 200,24 240,30" stroke="var(--ac)" stroke-width=5 stroke-linejoin=round stroke-linecap=round pathLength=1 />
<g class=c><rect x=160 y=70 width=76 height=30 rx=15 fill="var(--ac)" opacity=.2 /><text x=198 y=91 text-anchor=middle font-size=17 font-weight=800 fill="var(--ac)" font-family=system-ui>▲ 24%</text></g></svg>
<style>.l{stroke-dasharray:1;animation:d 3s ease-in-out infinite}.c{transform-origin:198px 85px;animation:p 3s infinite}
@keyframes d{0%{stroke-dashoffset:1}60%,100%{stroke-dashoffset:0}}@keyframes p{0%,55%{transform:scale(0)}68%{transform:scale(1.15)}75%,100%{transform:scale(1)}}</style>`},
{title:'숫자 감소 + 배지 팝 (전후 비교)',tags:['차트','숫자'],code:`<div class=cp><span class=n></span><em>-94%</em></div>
<style>@property --v{syntax:'<integer>';initial-value:72;inherits:false}
.cp{position:relative;font:900 110px system-ui;color:var(--fg)}.n{counter-reset:v var(--v);animation:d 3.2s cubic-bezier(.6,0,.3,1) infinite}.n::before{content:counter(v)}.n::after{content:'시간';font-size:34px;color:var(--ac);margin-left:8px}
.cp em{position:absolute;right:-70px;top:-10px;font:900 24px system-ui;font-style:normal;background:var(--ac);color:#fff;border-radius:99px;padding:6px 14px;animation:p 3.2s infinite}
@keyframes d{0%,10%{--v:72}70%,100%{--v:4}}@keyframes p{0%,65%{transform:scale(0)}78%{transform:scale(1.2)}85%,100%{transform:scale(1)}}</style>`},
{title:'거대 외곽선 숫자',tags:['텍스트'],code:`<div class=bn>02</div>
<style>.bn{font:900 240px system-ui;color:transparent;-webkit-text-stroke:4px var(--ac);animation:f 3.2s ease-in-out infinite}
@keyframes f{0%{color:transparent;transform:translateX(60px);opacity:0}30%{opacity:1;transform:none}60%,85%{color:color-mix(in srgb,var(--ac) 35%,transparent)}100%{opacity:0}}</style>`},
{title:'인용부호 + 떠다니는 입자',tags:['배경','텍스트'],code:`<div class=q>“</div><div class=pt></div>
<script>const p=document.querySelector('.pt');for(let i=0;i<22;i++){const d=document.createElement('i');d.style.cssText='left:'+Math.random()*100+'%;width:'+(3+Math.random()*5)+'px;height:'+(3+Math.random()*5)+'px;animation-duration:'+(4+Math.random()*6)+'s;animation-delay:-'+Math.random()*8+'s';p.append(d)}<\/script>
<style>.q{position:fixed;left:40px;top:-20px;font:900 200px/1 Georgia,serif;color:var(--ac);opacity:.35;animation:s 3s ease-out infinite alternate}.pt{position:fixed;inset:0;overflow:hidden}.pt i{position:absolute;bottom:-10px;border-radius:50%;background:var(--ac);opacity:.5;animation:u linear infinite}
@keyframes u{to{transform:translateY(-110vh)}}@keyframes s{from{transform:scale(.6);opacity:0}}</style>`},
];
DEMOS.forEach((d,i)=>d.id='d'+String(i+1).padStart(2,'0'));

// 부분 모션 분류(4개) · 쓰인 완성 레퍼런스(video id). 새 모션을 넣으면 여기 한 줄씩만 추가
const CAT = {
 '도형·UI': 'd01 d03 d04 d05 d07 d08 d11 d15 d17 d18 d27 d28 d29 d30 d32 d36 d37 d38 d39',
 '텍스트': 'd02 d06 d09 d10 d16 d33 d34 d40 d41 d47',
 '데이터': 'd13 d21 d22 d23 d43 d45 d46',
 '전환·배경': 'd12 d14 d19 d20 d24 d25 d26 d31 d35 d42 d44 d48'
};
const USED = {
 d02:['logo_reveal','kinetic_type','info_timeline','ba_slider','explain','product','brand','news','deck_open','deck_agenda','deck_chapter','deck_kpi','deck_chart','deck_roadmap','deck_quote','deck_thanks'],
 d05:['service'],d06:['news'],d07:['product','service'],d08:['brand','ba_slider'],d10:['game'],d12:['ad','logo_reveal'],d13:['app','news','deck_kpi','deck_compare','info_timeline'],
 d17:['brand','logo_reveal'],d18:['brand','logo_reveal'],d19:['ad','brand','deck_chapter','countdown'],d21:['deck_chart'],d22:['app'],d23:['deck_chart','deck_kpi'],
 d27:['explain','deck_kpi','deck_team'],d28:['explain','deck_team','deck_agenda','lathe_process'],d29:['explain','deck_open','lathe_process','info_timeline'],d30:['service','lathe_process'],d31:['game'],d32:['game'],d33:['game'],
 d34:['ad','deck_open','kinetic_type','countdown'],d35:['ad'],d36:['brand'],d37:['brand'],d38:['app'],d39:['app'],d40:['news'],d41:['news'],d42:['news','kinetic_type'],d43:['deck_roadmap','info_timeline'],
 d44:['deck_thanks','countdown'],d45:['deck_kpi'],d46:['deck_compare'],d47:['deck_chapter','countdown'],d48:['deck_quote'],
 d20:['kinetic_type'],
 d09:['lathe_process']
};
DEMOS.forEach(d=>{d.cat=Object.keys(CAT).find(k=>CAT[k].split(' ').includes(d.id));d.used=USED[d.id]||[]});
VIDEOS.forEach(v=>{v.uses=DEMOS.filter(d=>d.used.includes(v.id)).map(d=>d.id)});
