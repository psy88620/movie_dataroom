# 모션 레퍼런스: TOP 5 랭킹 카운트다운
- 분류: 콘텐츠·교육 › 랭킹 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 신스웨이브 · C단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/countdown.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/countdown.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
5위부터 1위까지 1.25초마다 색이 다른 장면이 가로 와이프로 넘어오며 큰 숫자가 꽂힌다. 1위에서는 금빛 방사선이 돌고 컨페티가 쏟아진다.

## 이럴 때 쓰기
TOP N 랭킹 숏폼, 상식·퀴즈 콘텐츠, 시상·발표, 학급 투표 결과

## 컬러
- #0a0a0f 바탕
- 순위별 배경 #1f2a6b · #5b1f6b · #6b2a1f · #1f5b4a · #2a2208
- 순위별 강조 #7aa2ff · #e08cff · #ff9a7a · #5ef2c8 · #ffd166
- #ffffff 글자

## 타임라인
- 0–0.5s 상단 "TOP 5" 라벨 칩, 우측 진행 점 5개
- 0.3 / 1.55 / 2.8 / 4.05 / 5.3s 순위 장면 와이프 인(0.3s)
- 각 장면: 숫자 2.6배→1배 슬램 + 흔들림, 뒤에 외곽선 숫자 3겹이 천천히 흐름
- +0.35s 정보 카드 오른쪽에서 슬라이드, +0.6s 설명 줄 리빌
- 5.3s~ 1위: 방사선 16줄 회전 + 컨페티 70개 낙하

## 모션 규칙
- 와이프 easeInOutCubic 0.3s (layers 도구)
- 숫자 easeOutCubic 0.35s, 흔들림 ±15px 0.15s
- 외곽선 숫자 투명도 .12, 40px/s 이동
- 컨페티: 낙하 260–560px/s, 좌우 흔들림 sin

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [와이프 전환](https://psy88620.github.io/movie_dataroom/motion/specs/d19.md)
- [키네틱 슬램 타이포](https://psy88620.github.io/movie_dataroom/motion/specs/d34.md)
- [컨페티 폭죽](https://psy88620.github.io/movie_dataroom/motion/specs/d44.md)
- [거대 외곽선 숫자](https://psy88620.github.io/movie_dataroom/motion/specs/d47.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.countdown(t)` — t초의 한 프레임을 그림)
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
/* ───── 23. 랭킹 · TOP 5 카운트다운 (다크, 와이프 전환) ───── */
S.countdown=t=>{
  const R=[['냉장고 적정 온도','냉장 0~4℃, 냉동 -18℃ 이하','#1f2a6b','#7aa2ff'],['소화기 사용법','핀 뽑고 → 호스 겨누고 → 손잡이 꽉','#5b1f6b','#e08cff'],
    ['심폐소생술 순서','반응 확인 → 119 신고 → 가슴 압박','#6b2a1f','#ff9a7a'],['차단기 위치','집 안 분전반이 어디 있는지 알아두기','#1f5b4a','#5ef2c8'],['비상구 확인','건물에 들어가면 먼저 비상구부터','#2a2208','#ffd166']];
  bg('#0a0a0f');
  layers(t,R.map((r,i)=>({a:.3+i*1.25,bg:r[2],fn:lt=>{const rank=5-i,ac=r[3],last=i==4;
    if(last){g.save();g.translate(560,560);g.rotate(lt*.4);for(let k=0;k<16;k++){g.rotate(Math.PI/8);g.fillStyle=k%2?'rgba(255,209,102,.10)':'rgba(255,209,102,.04)';g.beginPath();g.moveTo(0,0);g.lineTo(1400,-120);g.lineTo(1400,120);g.fill()}g.restore()}
    g.save();g.globalAlpha=.12;g.font=F(900,560);for(let k=0;k<3;k++){g.strokeStyle=ac;g.lineWidth=3;g.textAlign='center';g.textBaseline='middle';g.strokeText(String(rank),560+k*30-(lt*40),600)}g.restore();
    const sp=eo(P(lt,0,.35)),sh=lt>.35&&lt<.5?(rnd(Math.floor(lt*90))-.5)*30:0;
    tx(String(rank),560+sh,600,520,ac,{a:'center',w:900,sc:lerp(2.6,1,sp),al:cl(sp*2)});
    tx('위',800,780,90,'#fff',{w:900,al:eo(P(lt,.3,.4))});
    const cp=eo(P(lt,.35,.6));g.save();g.translate((1-cp)*300,0);g.globalAlpha=cp;rr(960,400,820,300,32,'rgba(255,255,255,.08)',ac,3);
    tx(r[0],1010,500,last?76:70,'#fff',{w:900});g.restore();
    rv(r[1],1010,610,34,'rgba(255,255,255,.75)',P(lt,.6,.6),{w:600});
    if(last){for(let k=0;k<70;k++){const x=rnd(k)*W,y=((lt-.4)*(260+rnd(k+3)*300)+rnd(k+7)*-400);if(lt<.4||y<-20||y>H)continue;
      g.save();g.translate(x+Math.sin(lt*3+k)*30,y);g.rotate(lt*4+k);g.fillStyle=['#ffd166','#ff5a5f','#5ef2c8','#7aa2ff','#fff'][k%5];g.fillRect(-9,-5,18,10);g.restore()}}
  }})),.3);
  g.save();g.globalAlpha=eo(P(t,0,.5));rr(140,90,560,76,38,'rgba(255,255,255,.12)');tx('TOP 5 · 꼭 알아야 할 생활 안전 상식',170,129,28,'#fff',{w:800});g.restore();
  for(let i=0;i<5;i++){const on=t>=.3+i*1.25;circ(1560+i*48,128,on?11:8,on?'#fff':'rgba(255,255,255,.25)')}
};
```
