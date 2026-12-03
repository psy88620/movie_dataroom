# 모션 레퍼런스: 오프닝 타이틀
- 분류: 발표 › 오프닝 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 시네마틱 패드 · D단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_open.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_open.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
동심 링이 그려지며 발표 제목이 마스크 리빌되는 첫 장 영상. 날짜·발표자 칩과 하단 진행선으로 마무리.

## 이럴 때 쓰기
발표·보고·킥오프 첫 장, 행사 오프닝, 웨비나 시작 화면

## 컬러
- #0b1020 배경
- #6c8cff 블루
- #ffd166 골드
- #ffffff 제목

## 타임라인
- 0.1–1.4s 우측 동심 링 5겹이 회전하며 그려짐 + 라디얼 글로우
- 0.2s 골드 라인, 0.4s 영문 타이틀(자간 넓게)
- 0.6 / 0.85s 제목 두 줄 마스크 리빌(흰색 → 블루)
- 2.2s 날짜·발표자 칩 팝
- 0–8s 하단 진행선이 천천히 채워짐

## 모션 규칙
- 링: 반지름 130→510, 각 링 회전 방향 교차
- 리빌 easeOutCubic 0.8s
- 칩 easeOutBack 0.6s

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [진행바 채움](https://psy88620.github.io/movie_dataroom/motion/specs/d29.md)
- [키네틱 슬램 타이포](https://psy88620.github.io/movie_dataroom/motion/specs/d34.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_open(t)` — t초의 한 프레임을 그림)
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
/* ───── 9. 발표 · 오프닝 타이틀 (다크) ───── */
S.deck_open=t=>{
  const bl='#6c8cff',gd='#ffd166';bg('#0b1020');
  const gr=g.createRadialGradient(1500,420,0,1500,420,900);gr.addColorStop(0,'rgba(108,140,255,.35)');gr.addColorStop(1,'rgba(108,140,255,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let k=0;k<5;k++){const p=eo(P(t,.1+k*.12,1.3)),r0=t*.25*(k%2?-1:1),R=130+k*95;g.strokeStyle=`rgba(108,140,255,${.55-k*.09})`;g.lineWidth=2+(k==0)*2;
    g.beginPath();g.arc(1500,540,R,r0,r0+6.283*p);g.stroke();if(p>.99)circ(1500+R*Math.cos(r0),540+R*Math.sin(r0),7,k%2?gd:bl)}
  g.fillStyle=gd;g.fillRect(140,250,150*eo(P(t,.2,.6)),6);
  tx('BUSINESS STRATEGY 2027',140,300,30,bl,{ls:10,w:700,al:P(t,.4,.5)});
  rv('2027 사업 전략',140,470,150,'#fff',P(t,.6,.8),{w:900});rv('킥오프 미팅',140,640,150,bl,P(t,.85,.8),{w:900});
  const c=eb(P(t,2.2,.6));if(c>0){g.save();g.translate(140,790);g.scale(c,c);g.globalAlpha=cl(c);rr(0,-36,640,72,36,'rgba(255,255,255,.08)','rgba(255,255,255,.2)',2);circ(36,0,14,gd);
    tx('2027. 01. 15  ·  전략기획팀 발표',70,2,30,'#dfe6ff',{w:600});g.restore()}
  rr(0,1066,W*P(t,0,8),14,0,bl);
};
```
