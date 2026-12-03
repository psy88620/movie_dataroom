# 모션 레퍼런스: Pocket 3.0 업데이트 새소식
- 분류: 소개·설명 › 새소식 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 긴박한 펄스 · C단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/news.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/news.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
뉴스 방송 스타일(태그·헤드라인·속보 하단 자막·티커)로 업데이트 소식을 전하는 영상. 버전 숫자가 1.0→3.0으로 올라간다.

## 이럴 때 쓰기
업데이트·릴리즈 노트, 공지, 이벤트·보도자료형 안내

## 컬러
- #0a0f1f 배경
- #ff3b4e 속보 레드
- #2e6bff 포인트 블루
- #8fb0ff 서브 텍스트
- #ffffff 자막 바

## 타임라인
- 0.2s "NEW UPDATE" 태그 슬라이드
- 0.5–1.6s 헤드라인 "Pocket 3.0" 리빌 + 버전 숫자 1.0→3.0 카운트(외곽선 거대 글자)
- 1.5s 하단 속보 자막 바가 왼쪽에서 진입
- 2.8 / 3.4 / 4.0s 기능 체크리스트 3줄 순차 슬라이드
- 5.2s 다운로드 100만 칩 카운트업
- 내내 하단 티커 스크롤 + LIVE 점 깜빡임, 배경 사선 스트라이프 이동

## 모션 규칙
- 티커: 160px/s 무한 스크롤(텍스트 3회 반복 이음)
- 카운터 easeOutCubic
- LIVE 점 0.5s 간격 점멸
- 사선 스트라이프 투명도 .06

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [무한 마퀴](https://psy88620.github.io/movie_dataroom/motion/specs/d06.md)
- [카운트업 숫자](https://psy88620.github.io/movie_dataroom/motion/specs/d13.md)
- [뉴스 티커 스크롤](https://psy88620.github.io/movie_dataroom/motion/specs/d40.md)
- [속보 하단 자막 바](https://psy88620.github.io/movie_dataroom/motion/specs/d41.md)
- [사선 스트라이프 배경](https://psy88620.github.io/movie_dataroom/motion/specs/d42.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.news(t)` — t초의 한 프레임을 그림)
렌더: `tools/render.py`가 `renderFrame(name,t)`를 30fps로 호출 → ffmpeg로 mp4. 전체 소스: https://github.com/psy88620/movie_dataroom/blob/main/motion/tools/scenes.html

### 공통 도구
```js
// 코드로 그리는 모션 영상 24편 — renderFrame(name, t)로 한 프레임씩 그린다. 전부 가상 브랜드.
const c=document.getElementById('c'),g=c.getContext('2d'),W=1920,H=1080;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=(t,a,d)=>cl((t-a)/d);
const eo=x=>1-(1-x)**3, eio=x=>x<.5?4*x**3:1-(-2*x+2)**3/2;
const eb=x=>{const k=1.70158;return 1+(k+1)*(x-1)**3+k*(x-1)**2};
const lerp=(a,b,x)=>a+(b-a)*x;
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const F=(w,s)=>`${w} ${s}px "Segoe UI","Malgun Gothic",sans-serif`;
const S={}, DUR=8;

function tx(s,x,y,sz,col,o={}){g.save();g.globalAlpha*=o.al??1;g.font=F(o.w||800,sz);g.fillStyle=col;
  g.textAlign=o.a||'left';g.textBaseline='middle';if(o.ls)g.letterSpacing=o.ls+'px';
  g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.sc)g.scale(o.sc,o.sc);
  if(o.stroke){g.strokeStyle=o.stroke;g.lineWidth=o.lw||4;g.strokeText(s,0,0)}
  if(!o.nofill)g.fillText(s,0,0);g.restore()}
function rv(s,x,y,sz,col,p,o={}){if(p<=0)return;g.save();g.font=F(o.w||800,sz);if(o.ls)g.letterSpacing=o.ls+'px';
  const m=g.measureText(s).width,a=o.a||'left',l=a=='center'?x-m/2:a=='right'?x-m:x;
  g.beginPath();g.rect(l-30,y-sz*.7,m+60,sz*1.4);g.clip();tx(s,x,y+(1-eo(p))*sz*1.1,sz,col,o);g.restore()}
function rr(x,y,w,h,r,fill,stroke,lw=2){g.beginPath();g.roundRect(x,y,w,h,r);
  if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function circ(x,y,r,fill,stroke,lw=2){g.beginPath();g.arc(x,y,r,0,7);
  if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function bg(col){g.fillStyle=col;g.fillRect(0,0,W,H)}
function layers(t,list,wipe=.35){list.forEach(L=>{if(t<L.a)return;g.save();
  const p=eio(P(t,L.a,wipe));g.beginPath();g.rect(0,0,W*p,H);g.clip();bg(L.bg);L.fn(t-L.a);g.restore()})}
function lemon(x,y,r,rot){g.save();g.translate(x,y);g.rotate(rot);circ(0,0,r,'#ffd93b');circ(0,0,r*.88,'#fff3a8');
  g.strokeStyle='#ffd93b';g.lineWidth=r*.05;for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,0);g.lineTo(r*.86,0);g.stroke()}g.restore()}
function cloud(x,y,s,col){g.fillStyle=col;[[-.5,.1,.32],[0,-.12,.44],[.5,.1,.3]].forEach(([a,b,r])=>{g.beginPath();g.arc(x+a*s,y+b*s,r*s,0,7);g.fill()});
  rr(x-.5*s,y+.1*s-.02*s,s,.4*s,.2*s,col)}
function money(n){return Math.round(n).toLocaleString('en-US')}
```

### 장면 코드
```js
/* ───── 8. 새소식 · Pocket 3.0 출시 (다크) ───── */
S.news=t=>{
  const rd='#ff3b4e',bl='#2e6bff';bg('#0a0f1f');g.save();g.globalAlpha=.06;g.fillStyle='#fff';
  for(let k=-4;k<20;k++){g.save();g.translate(k*140+(t*40)%140,0);g.transform(1,0,-.5,1,0,0);g.fillRect(0,0,50,H);g.restore()}g.restore();
  const tp=eo(P(t,.2,.5));g.save();g.translate((1-tp)*-400,0);rr(120,150,330,70,12,rd);tx('NEW UPDATE',285,186,34,'#fff',{a:'center',w:900,ls:4});g.restore();
  rv('Pocket 3.0',120,340,170,'#fff',P(t,.5,.8),{w:900});rv('업데이트 정식 출시',124,480,84,'#8fb0ff',P(t,.8,.8),{w:800});
  const v=1+2*eo(P(t,.8,1.6));tx(v.toFixed(1),1780,430,480,'rgba(46,107,255,.25)',{a:'right',w:900,al:eo(P(t,.6,.8))});
  tx(v.toFixed(1),1780,430,480,'#fff',{a:'right',w:900,nofill:true,stroke:'#2e6bff',lw:5,al:eo(P(t,.6,.8))});
  ['자동 분류 정확도 2배','다크 모드 지원','가족 공유 가계부'].forEach((s,i)=>{const q=eo(P(t,2.8+i*.6,.5));if(q<=0)return;
    g.save();g.globalAlpha=q;g.translate((1-q)*-60,0);const y=640+i*80;circ(145,y,26,bl);tx('✓',145,y+1,30,'#fff',{a:'center',w:900});tx(s,200,y,48,'#fff',{w:700});g.restore()});
  const cp=eb(P(t,5.2,.6));if(cp>0){g.save();g.translate(1500,700);g.scale(cp,cp);rr(-260,-70,520,140,28,'#13203f',bl,3);
    tx(money(1000000*eo(P(t,5.4,1.2))),-230,-8,64,'#fff',{w:900});tx('다운로드 돌파',-230,40,30,'#8fb0ff',{w:700});g.restore()}
  const lt=eo(P(t,1.5,.6));g.save();g.translate((1-lt)*-1400,0);rr(0,850,W,100,0,'#fff');rr(0,850,300,100,0,rd);tx('속보',150,902,52,'#fff',{a:'center',w:900});
  tx('가계부 앱 Pocket, 3.0으로 대규모 개편… 자동 분류·가족 공유 추가',340,902,44,'#0a0f1f',{w:800});g.restore();
  rr(0,980,W,100,0,'#050814');const tk='  ● Pocket 3.0 정식 출시  ● 자동 분류 정확도 2배  ● 다크 모드·가족 공유 지원  ● 앱스토어·구글플레이에서 업데이트';
  g.save();g.beginPath();g.rect(270,980,1430,100);g.clip();g.font=F(700,36);const m=g.measureText(tk).width;
  for(let k=0;k<3;k++)tx(tk,270-((t*160)%m)+k*m,1030,36,'#cfd8ee',{w:700});g.restore();
  circ(120,1030,12,Math.floor(t*2)%2?rd:'#7a1c26');tx('LIVE',150,1030,30,'#fff',{w:900});tx('09:41',1800,1030,32,'#8fb0ff',{a:'right',w:700});
};
```
