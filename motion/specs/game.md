# 모션 레퍼런스: NEON RUNNER 게임 트레일러
- 분류: 홍보 › 게임 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 신스웨이브 · F#단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/game.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/game.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
레트로 네온 도시를 달리는 러너 게임 티저. 점프 타이밍에 장애물·코인·콤보 팝업이 맞물리고 매 비트마다 화면이 흔들린다.

## 이럴 때 쓰기
게임 트레일러·스토어 소개, 이벤트 티저, 레트로/사이버펑크 무드

## 컬러
- #0d0626 배경
- #3a0f63 하늘 중간
- #ff3d9a 핑크(네온)
- #27e6ff 시안(플레이어)
- #ffe34d 노랑(코인·태양)

## 타임라인
- 0–1.4s 타이틀 "NEON RUNNER"(RGB 분리) → 페이드아웃
- 1.6 / 2.7 / 3.9 / 5.0 / 6.0s 점프(0.7s, 높이 230px, 90° 회전) — 장애물 통과 시 COMBO x1~x5 팝업
- 코인이 아치로 배치, 플레이어 x(480) 지나면 수집(COINS 증가)
- 매 0.5s 비트마다 카메라 흔들림(감쇠 3차)
- SCORE는 초당 1530씩 증가, HUD(점수·코인·라이프·LV)
- 6.8s 엔딩 타이틀 + PLAY NOW 버튼 펄스

## 모션 규칙
- 3겹 패럴랙스 건물(속도 60/150), 그리드 바닥 원근
- 점프: 포물선 4u(1−u), 잔상 3개
- 엔딩 오버레이 .82 알파로 딤 처리
- shadowBlur 20~40로 네온 발광

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [글리치 텍스트](https://psy88620.github.io/movie_dataroom/motion/specs/d10.md)
- [패럴랙스 도시 스크롤](https://psy88620.github.io/movie_dataroom/motion/specs/d31.md)
- [포물선 점프 + 회전](https://psy88620.github.io/movie_dataroom/motion/specs/d32.md)
- [콤보 팝업 텍스트](https://psy88620.github.io/movie_dataroom/motion/specs/d33.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.game(t)` — t초의 한 프레임을 그림)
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
/* ───── 3. 게임 · NEON RUNNER (다크) ───── */
S.game=t=>{
  const J=[1.6,2.7,3.9,5.0,6.0],cy='#27e6ff',pk='#ff3d9a',yl='#ffe34d',GY=800;
  const am=3*(1-(t%.5)/.5)**3;g.save();g.translate(0,am*Math.sin(t*90));
  const sk=g.createLinearGradient(0,0,0,GY);sk.addColorStop(0,'#0d0626');sk.addColorStop(.55,'#3a0f63');sk.addColorStop(1,'#ff3d9a');g.fillStyle=sk;g.fillRect(0,-20,W,GY+20);
  g.save();g.beginPath();g.arc(960,560,230,0,7);g.clip();const sg=g.createLinearGradient(0,330,0,790);sg.addColorStop(0,yl);sg.addColorStop(1,pk);g.fillStyle=sg;g.fillRect(700,320,520,480);
  for(let k=0;k<7;k++){g.fillStyle='#3a0f63';g.fillRect(700,560+k*34,520,3+k*3)}g.restore();
  [[60,'#2a0e55',260,90,1],[150,'#1c0a3d',390,120,7]].forEach(([sp,col,h,w,sd])=>{const span=W+w*2;
    for(let i=0;i<18;i++){const x=(((i*w*1.25-t*sp)%span)+span)%span-w,hh=h*(.45+.55*rnd(i+sd));
      g.fillStyle=col;g.fillRect(x,GY-hh,w,hh);for(let k=0;k<12;k++)if(rnd(i*13+k+sd)>.6){g.fillStyle=rnd(k+i)>.5?cy:pk;g.globalAlpha=.7;g.fillRect(x+14+(k%3)*26,GY-hh+20+Math.floor(k/3)*38,12,16);g.globalAlpha=1}}});
  g.fillStyle='#0d0626';g.fillRect(0,GY,W,H-GY);g.strokeStyle=cy;g.shadowColor=cy;g.shadowBlur=24;g.lineWidth=5;g.beginPath();g.moveTo(0,GY);g.lineTo(W,GY);g.stroke();g.shadowBlur=0;
  g.strokeStyle='rgba(39,230,255,.4)';g.lineWidth=2;for(let k=-14;k<=14;k++){g.beginPath();g.moveTo(960+k*30,GY);g.lineTo(960+k*190,H);g.stroke()}
  for(let d=0;d<8;d++){const y=GY+((d/8+t*.5)%1)**2*280;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  let jy=0,jr=0;J.forEach(j=>{if(t>=j&&t<j+.7){const u=(t-j)/.7;jy=4*u*(1-u)*230;jr=u*Math.PI/2}});
  let coins=0;J.forEach((j,i)=>{const ox=480+(j+.35-t)*1000;
    if(ox>-120&&ox<2100){g.fillStyle=pk;g.shadowColor=pk;g.shadowBlur=20;g.beginPath();g.moveTo(ox-40,GY);g.lineTo(ox,GY-80);g.lineTo(ox+40,GY);g.fill();g.shadowBlur=0}
    for(let k=0;k<5;k++){const x=ox+(k-2)*90,y=GY-150-Math.sin(k/4*Math.PI)*110;if(x<480-20){coins++;continue}if(x<2000){g.shadowColor=yl;g.shadowBlur=18;circ(x,y,22,yl);g.shadowBlur=0;circ(x,y,12,null,'#c9a800',4)}}
    const cu=t-(j+.35);if(cu>0&&cu<.9){g.globalAlpha=1-cu/.9;tx('COMBO x'+(i+1),480,GY-260-cu*120,64,yl,{a:'center',w:900,stroke:pk,lw:8});g.globalAlpha=1}});
  for(let k=3;k>=1;k--){g.save();g.globalAlpha=.12*(4-k);g.translate(480-k*34,GY-40-jy);g.rotate(jr);rr(-40,-40,80,80,12,cy);g.restore()}
  g.save();g.translate(480,GY-40-jy);g.rotate(jr);g.shadowColor=cy;g.shadowBlur=34;rr(-40,-40,80,80,14,cy);g.shadowBlur=0;rr(4,-18,26,16,5,'#0d0626');g.restore();
  g.restore();
  tx('SCORE',80,70,28,'#b9a6ff',{ls:6,w:700});tx(String(Math.floor(t*1530)).padStart(6,'0'),80,122,70,'#fff',{w:900});
  tx('COINS x'+coins,80,190,34,yl,{w:800});for(let k=0;k<3;k++)circ(1800-k*54,84,18,pk);tx('LV 3',1640,84,40,cy,{a:'right',w:900});
  const ti=1-P(t,.9,.5);if(ti>0){g.fillStyle=`rgba(13,6,38,${ti*.85})`;g.fillRect(0,0,W,H);
    tx('NEON RUNNER',950,540,170,cy,{a:'center',w:900,al:ti,ls:6});tx('NEON RUNNER',970,540,170,pk,{a:'center',w:900,al:ti*.8,ls:6});tx('NEON RUNNER',960,540,170,'#fff',{a:'center',w:900,al:ti,ls:6})}
  const eP=P(t,6.8,.5);if(eP>0){g.fillStyle=`rgba(13,6,38,${.82*eP})`;g.fillRect(0,0,W,H);
    tx('NEON RUNNER',960,430,170,'#fff',{a:'center',w:900,al:eP,ls:6});const pu=1+.05*Math.sin(t*9);
    g.save();g.translate(960,640);g.scale(pu,pu);g.globalAlpha=eP;g.shadowColor=pk;g.shadowBlur=40;rr(-200,-52,400,104,52,pk);g.shadowBlur=0;tx('PLAY NOW',0,2,50,'#fff',{a:'center',w:900,ls:4});g.restore()}
};
```
