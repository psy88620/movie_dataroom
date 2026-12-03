# 모션 레퍼런스: 전후 비교
- 분류: 발표 › 비교 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 통통 튀는 팝 · F장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_compare.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_compare.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
기존 72시간 vs 새 방식 4시간. 오른쪽 숫자가 내려가고 "-94%" 배지가 중앙에 팝.

## 이럴 때 쓰기
개선 효과 비교, Before/After, 도입 효과 강조

## 컬러
- #f1f3f9 배경
- #3d5afe AFTER 패널
- #ff7a45 배지
- #b9bfd1 BEFORE 숫자

## 타임라인
- 0.5s 왼쪽 패널, 1.2s 오른쪽 패널 슬라이드 인
- 1.3 / 2.0s 각 3개 항목 순차 등장
- 3.0–5.2s 오른쪽 숫자 72→4 감소
- 5.4s "-94%" 배지 팝

## 모션 규칙
- 숫자 easeInOutCubic 2.2s
- 배지 easeOutBack 0.6s

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [카운트업 숫자](https://psy88620.github.io/movie_dataroom/motion/specs/d13.md)
- [숫자 감소 + 배지 팝 (전후 비교)](https://psy88620.github.io/movie_dataroom/motion/specs/d46.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_compare(t)` — t초의 한 프레임을 그림)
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
/* ───── 15. 발표 · 전후 비교 (밝은 톤) ───── */
S.deck_compare=t=>{
  const ink='#171b2e',bl='#3d5afe';bg('#f1f3f9');rv('보고서 작성 시간',140,140,76,ink,P(t,.1,.7),{w:900});
  const l=eo(P(t,.5,.7));g.save();g.translate((1-l)*-200,0);g.globalAlpha=l;rr(140,230,820,720,36,'#fff','rgba(23,27,46,.08)',2);
  tx('BEFORE · 기존 방식',190,300,32,'#9aa1b8',{w:800,ls:3});tx('72',190,500,260,'#b9bfd1',{w:900});tx('시간',560,560,64,'#b9bfd1',{w:800});
  ['자료를 수동으로 취합','부서마다 다른 양식','매번 처음부터 다시 작성'].forEach((s,i)=>{const q=eo(P(t,1.3+i*.25,.5));g.globalAlpha=l*q;circ(200,690+i*80,10,'#c9ceda');tx(s,230,690+i*80,36,'#7b8199',{w:600})});g.restore();
  const r=eo(P(t,1.2,.7));g.save();g.translate((1-r)*200,0);g.globalAlpha=r;rr(1000,230,780,720,36,bl);
  tx('AFTER · 새 방식',1050,300,32,'rgba(255,255,255,.75)',{w:800,ls:3});tx(String(Math.round(lerp(72,4,eio(P(t,3,2.2))))),1050,500,260,'#fff',{w:900});tx('시간',1050+(String(Math.round(lerp(72,4,eio(P(t,3,2.2))))).length>1?340:190),560,64,'rgba(255,255,255,.85)',{w:800});
  ['데이터 자동 연동','통일된 템플릿','클릭 한 번으로 생성'].forEach((s,i)=>{const q=eo(P(t,2+i*.25,.5));g.globalAlpha=r*q;circ(1060,690+i*80,10,'#fff');tx(s,1090,690+i*80,36,'#fff',{w:700})});g.restore();
  const b=eb(P(t,5.4,.6));if(b>0){g.save();g.translate(980,590);g.scale(b,b);g.shadowColor='rgba(0,0,0,.25)';g.shadowBlur=30;circ(0,0,92,'#ff7a45');g.shadowBlur=0;tx('-94%',0,4,52,'#fff',{a:'center',w:900});g.restore()}
};
```
