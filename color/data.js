// 컬러 팔레트·폰트 조합 원본. 여기에 한 줄 추가하면 페이지에 바로 나옵니다.
// 팔레트: colors 는 [색, 이름]. 첫 번째=배경, 두 번째=글자, 세 번째=강조 로 미리보기를 그립니다.
// (모션 영상 24편에 쓰인 팔레트는 ../motion/data.js 에서 자동으로 불러와 따로 보여줍니다)
const PALETTES = [
 {id:'blueprint',name:'기계 블루프린트',tags:['다크','교육','기계'],colors:[['#0e2a47','배경'],['#ffffff','글자'],['#4fd2ff','강조'],['#ffb03b','공구·경고'],['#dfe8f1','금속']],use:'도면·공정 설명, CNC 수업 자료'},
 {id:'chalk',name:'교실 칠판',tags:['다크','교육'],colors:[['#1f3b2d','칠판'],['#f3f1e7','분필'],['#ffd166','노랑 분필'],['#ef8a7a','빨강 분필'],['#9fd3c7','하늘 분필']],use:'수업 슬라이드, 문제 풀이 화면'},
 {id:'safety',name:'안전 표지',tags:['밝은','교육','기계'],colors:[['#ffffff','바탕'],['#111111','글자'],['#ffd400','주의(노랑)'],['#e30613','금지(빨강)'],['#00843d','안내(초록)'],['#005baa','지시(파랑)']],use:'안전 교육, 실습실 규칙 안내문'},
 {id:'pastel',name:'파스텔 수업',tags:['밝은','교육'],colors:[['#fdf6f0','배경'],['#3d405b','글자'],['#e07a5f','강조'],['#b5ead7','민트'],['#c7ceea','라벤더'],['#ffdac1','살구']],use:'활동지, 학부모 안내, 부드러운 발표'},
 {id:'mono',name:'모노 미니멀',tags:['밝은','브랜드'],colors:[['#fafafa','배경'],['#121212','글자'],['#ff3b30','포인트'],['#8e8e93','보조'],['#e5e5ea','선']],use:'깔끔한 보고서, 포트폴리오'},
 {id:'neon',name:'네온 사이버펑크',tags:['다크','게임'],colors:[['#0a0118','배경'],['#f5f0ff','글자'],['#ff2bd6','핑크 네온'],['#00f0ff','시안 네온'],['#f7ff00','레몬']],use:'게임 트레일러, e스포츠, 이벤트'},
 {id:'forest',name:'숲속 아침',tags:['밝은','자연'],colors:[['#f1efe6','배경'],['#24352b','글자'],['#4f7942','잎'],['#c2a878','나무'],['#e9b44c','햇살']],use:'환경·생태 수업, 차분한 브랜드'},
 {id:'sunset',name:'선셋 그라데이션',tags:['컬러','브랜드'],colors:[['#2b1055','배경'],['#ffffff','글자'],['#ff7e5f','주황'],['#feb47b','살구'],['#d53369','자홍']],use:'인트로, 감성 숏폼, 행사 포스터'},
 {id:'coffee',name:'커피 브라운',tags:['밝은','브랜드'],colors:[['#f6efe6','배경'],['#2e1f17','글자'],['#a0522d','시나몬'],['#d9b38c','라떼'],['#5b3a29','에스프레소']],use:'카페·음식, 따뜻한 브랜드'},
 {id:'ocean',name:'깊은 바다',tags:['다크','자연'],colors:[['#03122b','배경'],['#e6f4ff','글자'],['#1fb6ff','파도'],['#7ae7c7','산호초'],['#0b3c6e','심해']],use:'과학 설명, 데이터 대시보드'},
 {id:'retro',name:'레트로 80s',tags:['컬러','게임'],colors:[['#fff4d6','배경'],['#1b1b3a','글자'],['#ff6b6b','레드'],['#4ecdc4','민트'],['#ffd93d','옐로']],use:'레트로 게임, 포스터, 레크리에이션'},
 {id:'contrast',name:'고대비 (읽기 쉬움)',tags:['다크','교육'],colors:[['#000000','배경'],['#ffffff','글자'],['#ffde00','강조'],['#00e5ff','링크'],['#ff6b6b','경고']],use:'교실 프로젝터, 멀리서 보는 화면, 접근성'},
 {id:'steel',name:'스틸 & 오렌지',tags:['밝은','기계'],colors:[['#eef1f4','배경'],['#1e2730','글자'],['#ff6a13','강조'],['#5b6b7a','스틸'],['#c9d1d9','알루미늄']],use:'공학 보고서, 기계 동아리 홍보'},
 {id:'mint',name:'민트 클린',tags:['밝은','브랜드'],colors:[['#f4fbf8','배경'],['#163029','글자'],['#12b886','민트'],['#4dabf7','하늘'],['#ffd43b','포인트']],use:'앱·서비스 소개, 건강·생활'},
];

// 폰트 조합: 전부 무료(구글 폰트 / Pretendard). css 는 <head>에 넣을 링크.
const FONTS = [
 {id:'pretendard',name:'Pretendard 하나로',title:['Pretendard',800],body:['Pretendard',400],tags:['만능','깔끔'],use:'발표·웹·앱 어디든 무난한 기본'},
 {id:'impact',name:'임팩트 썸네일',title:['Black Han Sans',400],body:['Noto Sans KR',500],tags:['숏폼','썸네일'],use:'유튜브 썸네일, 숏폼 자막, 포스터 제목'},
 {id:'friendly',name:'친근한 수업',title:['Do Hyeon',400],body:['Gowun Dodum',400],tags:['교육','친근'],use:'활동지, 수업 슬라이드, 안내문'},
 {id:'trust',name:'신뢰 보고서',title:['Noto Serif KR',700],body:['Noto Sans KR',400],tags:['문서','격식'],use:'보고서, 계획서, 기관 문서'},
 {id:'mood',name:'감성 인용',title:['Nanum Myeongjo',800],body:['Pretendard',400],tags:['감성','인용'],use:'명언·인용 카드, 감성 숏폼'},
 {id:'cute',name:'귀여운 어린이',title:['Jua',400],body:['Gowun Dodum',400],tags:['어린이','귀여움'],use:'어린이 학습 게임, 초대장'},
 {id:'tech',name:'테크 게임',title:['Orbit',400],body:['IBM Plex Sans KR',400],tags:['게임','테크'],use:'게임 UI, IT 서비스, 대시보드'},
 {id:'magazine',name:'매거진',title:['Hahmlet',700],body:['Gothic A1',400],tags:['문서','브랜드'],use:'뉴스레터, 브랜드 소개, 잡지풍 레이아웃'},
 {id:'hand',name:'손글씨 필기',title:['Gaegu',700],body:['Gowun Dodum',400],tags:['친근','교육'],use:'필기 노트 느낌, 일기, 손편지'},
 {id:'code',name:'코드·NC 프로그램',title:['Pretendard',700],body:['Nanum Gothic Coding',400],tags:['코드','기계'],use:'NC 코드, 프로그래밍 수업, 기술 문서'},
];
const PRETENDARD_CSS = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css';
function fontCss(pairs) {  // [[폰트, 굵기], ...] → 불러올 <link> 주소들 (구글 폰트는 있는 굵기만 요청해야 함)
  const out = [], g = {};
  pairs.forEach(([n, w]) => { if (n === 'Pretendard') { if (!out.includes(PRETENDARD_CSS)) out.push(PRETENDARD_CSS) } else (g[n] = g[n] || new Set()).add(w) });
  const fam = Object.entries(g).map(([n, ws]) => 'family=' + n.replace(/ /g, '+') + ([...ws].join() === '400' ? '' : ':wght@' + [...ws].sort((a, b) => a - b).join(';')));
  if (fam.length) out.push('https://fonts.googleapis.com/css2?' + fam.join('&') + '&display=swap');
  return out;
}
