# 모션 레퍼런스: ORBIT S1 스피커
- 분류: 홍보 › 제품 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 시네마틱 패드 · A단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/product.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/product.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
어두운 배경에서 제품이 올라오고 음파 링이 퍼지며, 스펙 콜아웃이 좌우로 번갈아 붙는 제품 소개 영상.

## 이럴 때 쓰기
신제품 티저, 스펙 소개, 하드웨어·가전·디바이스 홍보

## 컬러
- #0b0c10 배경
- #5ef2c8 민트(강조·글로우)
- #15161b 제품 본체
- #ffffff 글자

## 타임라인
- 0–1.5s 민트 라디얼 글로우가 커지며 배경이 밝아짐
- 0.2–1.4s 제품 본체가 240px 아래에서 올라오며 페이드인
- 0.6s 태그 "새로운 소리의 기준"(자간 넓게) → 2.8s 사라짐
- 1.2s~ 음파 링 4겹이 0.25s 간격으로 퍼짐, 그릴 도트가 박자에 맞춰 맥동
- 3.0 / 4.0 / 5.0s 콜아웃(선이 그어지고 → 텍스트) 좌·우·좌 교차
- 6.2–7.1s 본체가 왼쪽으로 이동, 6.6s 제품명 마스크 리빌, 7.2s 가격 버튼

## 모션 규칙
- 선 그리기 0.6s easeOutCubic 후 텍스트 페이드
- 본체 이동 easeInOutCubic 0.9s
- 링 확장: 반지름 210→670, 투명도 .55→0
- 민트 shadowBlur 30~70으로 네온 느낌

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [펄스 링](https://psy88620.github.io/movie_dataroom/motion/specs/d07.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.product(t)` — t초의 한 프레임을 그림)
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
/* ───── 2. 제품 · ORBIT S1 스피커 (다크) ───── */
S.product=t=>{
  const mint='#5ef2c8';bg('#0b0c10');const ox=-330*eio(P(t,6.2,.9)),cx=960+ox,gp=eo(P(t,0,1.5));
  const gr=g.createRadialGradient(cx,560,0,cx,560,640*gp+1);gr.addColorStop(0,'rgba(94,242,200,.30)');gr.addColorStop(1,'rgba(94,242,200,0)');
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(t>1.2)for(let k=0;k<4;k++){const ph=(((t-1.2)*.8-k*.25)%1+1)%1;g.strokeStyle=`rgba(94,242,200,${.55*(1-ph)})`;g.lineWidth=3;
    g.beginPath();g.arc(cx,560,210+ph*460,0,7);g.stroke()}
  const p=eo(P(t,.2,1.2)),by=280+(1-p)*240,bx=cx-170;g.save();g.globalAlpha=p;
  g.shadowColor='rgba(94,242,200,.35)';g.shadowBlur=70;rr(bx,by,340,560,170,'#15161b');g.shadowColor='transparent';
  const bgr=g.createLinearGradient(bx,0,bx+340,0);bgr.addColorStop(0,'#2d3039');bgr.addColorStop(.35,'#14151a');bgr.addColorStop(.65,'#0e0f13');bgr.addColorStop(1,'#2d3039');
  rr(bx,by,340,560,170,bgr);g.save();g.beginPath();g.roundRect(bx,by,340,560,170);g.clip();
  for(let r=0;r<20;r++)for(let q=0;q<11;q++){const dx=bx+30+q*28+(r%2)*14,dy=by+150+r*21,d=Math.hypot(dx-cx,dy-(by+420))/200;
    circ(dx,dy,3.2+2.2*Math.max(0,Math.sin(t*6-d*5)),`rgba(255,255,255,${.12+.1*Math.sin(t*6-d*5)})`)}g.restore();
  g.shadowColor=mint;g.shadowBlur=30;g.strokeStyle=mint;g.lineWidth=6;g.lineCap='round';
  g.globalAlpha=p*(.6+.4*Math.sin(t*5));g.beginPath();g.moveTo(cx-70,by+70);g.lineTo(cx+70,by+70);g.stroke();g.restore();
  tx('새로운 소리의 기준',960,110,42,mint,{a:'center',ls:14,w:600,al:P(t,.6,.6)*(1-P(t,2.8,.4))});
  [[3,-1,430,'30시간 재생'],[4,1,560,'IPX7 방수'],[5,-1,690,'360° 공간 음향']].forEach(([a,sd,y,s])=>{
    const q=eo(P(t,a,.6)),fo=1-P(t,6,.4);if(q<=0||fo<=0)return;const x0=cx+sd*170,x1=cx+sd*(170+170*q);
    g.save();g.globalAlpha=fo;g.strokeStyle=mint;g.lineWidth=3;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();
    circ(x0,y,7,mint);tx(s,x1+sd*24,y,48,'#fff',{a:sd>0?'left':'right',al:P(t,a+.3,.4),w:700});g.restore()});
  const ro=P(t,6.6,.8);rv('ORBIT S1',1080,440,170,'#fff',ro,{w:900});rv('새로운 소리의 기준',1084,570,48,mint,P(t,6.9,.7),{w:600,ls:6});
  if(t>7.2){g.save();g.globalAlpha=P(t,7.2,.4);rr(1080,650,400,86,43,mint);tx('249,000원 · 지금 만나보세요',1280,694,28,'#06231b',{a:'center'});g.restore()}
};
```
