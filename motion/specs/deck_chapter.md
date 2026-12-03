# 모션 레퍼런스: 챕터 구분
- 분류: 발표 › 챕터 · 톤: 컬러 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 시네마틱 · G단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_chapter.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_chapter.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
어두운 화면을 코랄 패널이 우→좌로 덮으며 챕터 번호와 제목이 나오는 섹션 구분 영상.

## 이럴 때 쓰기
발표 섹션 사이 전환, 챕터 타이틀, 강의 단원 구분

## 컬러
- #1b1b2b 다크
- #ff5d3a 코랄
- #fff3e6 크림

## 타임라인
- 0s 다크 배경 + 외곽선 "02"
- 0.5–1.3s 코랄 패널이 오른쪽에서 덮음(easeInOutCubic)
- 1.4s 제목 "시장 분석" 리빌, 1.9s 영문 서브
- 2.2s 밑줄 그어짐, 2.6s 하단 진행 점·"02 / 05"

## 모션 규칙
- 패널 와이프 0.8s
- 거대 숫자 640px 외곽선 → 반투명 채움

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [와이프 전환](https://psy88620.github.io/movie_dataroom/motion/specs/d19.md)
- [거대 외곽선 숫자](https://psy88620.github.io/movie_dataroom/motion/specs/d47.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_chapter(t)` — t초의 한 프레임을 그림)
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
/* ───── 11. 발표 · 챕터 구분 (컬러 풀블리드) ───── */
S.deck_chapter=t=>{
  const cr='#fff3e6';bg('#1b1b2b');tx('02',1780,540,640,'rgba(255,93,58,.35)',{a:'right',w:900,nofill:true,stroke:'#ff5d3a',lw:4});
  const w=eio(P(t,.5,.8));g.save();g.beginPath();g.rect(W*(1-w),0,W*w,H);g.clip();bg('#ff5d3a');
  tx('02',1780,540,640,'rgba(255,243,230,.22)',{a:'right',w:900});
  rv('시장 분석',140,520,170,cr,P(t,1.4,.8),{w:900});rv('Market Analysis',146,690,52,'#1b1b2b',P(t,1.9,.7),{w:700,ls:10});
  g.fillStyle=cr;g.fillRect(146,745,520*eo(P(t,2.2,.8)),8);g.restore();
  let dx=140;for(let k=0;k<5;k++){const on=k===1,q=eb(P(t,2.6+k*.1,.4));if(q>0){g.save();g.globalAlpha=cl(q);
    if(on)rr(dx,950,70*q,20,10,cr);else circ(dx+10,960,10*q,cr);g.restore()}dx+=on?96:46}
  tx('02 / 05',1780,962,34,cr,{a:'right',w:800,ls:6,al:P(t,2.8,.5)});
};
```
