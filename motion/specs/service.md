# 모션 레퍼런스: LINKO 실시간 배달 추적
- 분류: 소개·설명 › 서비스 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 테크 하우스 · E단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/service.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/service.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
지도 위에 경로가 그려지고 배달원이 이동하며, 우측 카드에서 남은 시간·진행 단계·거리가 갱신되는 서비스 소개 영상.

## 이럴 때 쓰기
앱/서비스 핵심 기능 시연, 물류·배달·모빌리티 소개

## 컬러
- #0f1722 배경
- #142030 지도
- #3ddc97 민트(경로)
- #ff5a6e 목적지 핀
- #182638 패널

## 타임라인
- 0.1–0.9s 타이틀 LINKO · 실시간 배달 추적
- 0.6s 목적지 핀이 떨어지며 바운스, 0.8s 우측 패널 슬라이드 인
- 1.0–6.5s 경로가 그려지며 배달원 점이 이동(easeInOutCubic), 펄스 링
- 우측: 남은 시간 12→1분, 단계 체크(접수→조리→배달→도착), 거리 0→3.2km
- 6.9s "도착 완료 ✓" 배너 팝

## 모션 규칙
- 경로 진행도 p로 모든 수치 동기화(단일 시계)
- 민트 shadowBlur 24로 경로 발광
- 패널 슬라이드 0.7s easeOutCubic

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [라인 드로잉](https://psy88620.github.io/movie_dataroom/motion/specs/d05.md)
- [펄스 링](https://psy88620.github.io/movie_dataroom/motion/specs/d07.md)
- [경로 그리기 + 이동 점](https://psy88620.github.io/movie_dataroom/motion/specs/d30.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.service(t)` — t초의 한 프레임을 그림)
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
/* ───── 6. 서비스 · LINKO 실시간 배달 추적 (다크) ───── */
S.service=t=>{
  const mt='#3ddc97',bl='#4aa3ff';bg('#0f1722');rr(100,170,1080,780,36,'#142030','rgba(255,255,255,.08)',2);
  g.save();g.beginPath();g.roundRect(100,170,1080,780,36);g.clip();g.translate(100,170);
  g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=14;for(let k=0;k<9;k++){g.beginPath();g.moveTo(k*140+60,0);g.lineTo(k*140+60,780);g.stroke()}
  for(let k=0;k<6;k++){g.beginPath();g.moveTo(0,k*150+40);g.lineTo(1080,k*150+40);g.stroke()}
  const R=[[180,640],[180,430],[480,430],[480,210],[860,210],[860,110],[1000,110]],L=[];let tot=0;
  for(let i=1;i<R.length;i++){const d=Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);L.push(d);tot+=d}
  g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=10;g.lineJoin='round';g.beginPath();R.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();
  const pr=eio(P(t,1,5.5));let rem=pr*tot,pos=R[0];g.strokeStyle=mt;g.lineWidth=12;g.shadowColor=mt;g.shadowBlur=24;g.beginPath();g.moveTo(...R[0]);
  for(let i=1;i<R.length&&rem>0;i++){const d=L[i-1],u=Math.min(1,rem/d);pos=[lerp(R[i-1][0],R[i][0],u),lerp(R[i-1][1],R[i][1],u)];g.lineTo(...pos);rem-=d}g.stroke();g.shadowBlur=0;
  circ(...R[0],22,'#fff');tx('🍜',R[0][0],R[0][1]+2,26,'#000',{a:'center'});
  const pp=eb(P(t,.6,.7)),dd=R[6];circ(dd[0],dd[1]+40,16*pp,'rgba(0,0,0,.4)');g.save();g.translate(dd[0],dd[1]-30*pp);circ(0,0,34*pp,'#ff5a6e');circ(0,0,12*pp,'#fff');g.restore();
  const pu=(t*1.2)%1;circ(...pos,40*pu+24,null,`rgba(61,220,151,${.6*(1-pu)})`,4);circ(...pos,22,mt);circ(...pos,9,'#06231b');g.restore();
  rv('LINKO',100,90,70,mt,P(t,.1,.6),{w:900,ls:4});rv('실시간 배달 추적',390,92,52,'#fff',P(t,.3,.6),{w:700});
  const sp=eo(P(t,.8,.7));g.save();g.translate((1-sp)*700,0);rr(1240,170,580,780,36,'#182638','rgba(255,255,255,.08)',2);
  tx('배달 중',1290,250,36,'#9fb3cc',{w:700});tx(String(Math.max(1,Math.ceil(12*(1-pr)))),1290,370,170,'#fff',{w:900});tx('분 후 도착',1440+(String(Math.max(1,Math.ceil(12*(1-pr)))).length-1)*45,400,44,mt,{w:800});
  [['주문 접수',0],['조리 중',.2],['배달 시작',.4],['도착',1]].forEach(([s,th],i)=>{const y=520+i*90,on=pr>=th&&(i<3||pr>=.995)||(i<2&&t>1);
    circ(1320,y,22,on?mt:'rgba(255,255,255,.12)');if(on)tx('✓',1320,y+1,28,'#06231b',{a:'center',w:900});tx(s,1370,y,40,on?'#fff':'#6c7f99',{w:700})});
  tx('거리',1290,890,26,'#9fb3cc',{w:600});tx((3.2*pr).toFixed(1)+' km',1540,888,42,'#fff',{w:900,a:'left'});g.restore();
  const ar=eb(P(t,6.9,.5));if(ar>0){g.save();g.translate(640,560);g.scale(ar,ar);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=40;rr(-260,-60,520,120,60,mt);g.shadowBlur=0;tx('도착 완료 ✓',0,4,56,'#06231b',{a:'center',w:900});g.restore()}
};
```
