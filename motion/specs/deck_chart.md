# 모션 레퍼런스: 성장 차트
- 분류: 발표 › 차트 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 밝은 팝 · D장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_chart.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_chart.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
6분기 막대가 차례로 자라고 추세선이 그려진 뒤 마지막 막대에 "+42%" 말풍선이 붙는 성장 차트.

## 이럴 때 쓰기
매출·성과 추이, 성장 강조, 분기 보고

## 컬러
- #fbfbfd 배경
- #3d5afe 막대
- #ff7a45 강조(마지막 막대·말풍선)
- #171b2e 잉크

## 타임라인
- 0.1s 제목, 0.6s 그리드
- 1.0s부터 0.2s 간격으로 막대 6개 성장 + 값 라벨
- 2.4–4.2s 검정 추세선이 막대 위를 따라 그려짐
- 5.0s "+42%" 말풍선 팝

## 모션 규칙
- 막대 easeOutBack 0.8s
- 말풍선 그림자 blur 30

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [바 차트 성장](https://psy88620.github.io/movie_dataroom/motion/specs/d21.md)
- [라인 차트](https://psy88620.github.io/movie_dataroom/motion/specs/d23.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_chart(t)` — t초의 한 프레임을 그림)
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
/* ───── 13. 발표 · 성장 차트 (밝은 톤) ───── */
S.deck_chart=t=>{
  const ink='#171b2e',bl='#3d5afe',or='#ff7a45';bg('#fbfbfd');rv('분기별 매출 성장',140,170,96,ink,P(t,.1,.8),{w:900});tx('단위: 억원 · 2025 Q1 – 2026 Q2',144,255,28,'#7b8199',{w:600,al:P(t,.5,.5)});
  const X0=200,X1=1760,Y0=900,YH=500,V=[42,51,58,66,80,102],L=["'25 Q1","'25 Q2","'25 Q3","'25 Q4","'26 Q1","'26 Q2"];
  [0,25,50,75,100].forEach((v,k)=>{const y=Y0-v/110*YH;g.strokeStyle='rgba(23,27,46,.08)';g.lineWidth=2;g.beginPath();g.moveTo(X0,y);g.lineTo(X1,y);g.stroke();tx(String(v),X0-24,y,24,'#9aa1b8',{a:'right',w:600,al:P(t,.6,.5)})});
  V.forEach((v,i)=>{const p=eb(P(t,1+i*.2,.8)),bw=150,x=X0+60+i*(bw+90),h=v/110*YH*Math.max(0,p),last=i===5;
    rr(x,Y0-h,bw,h,14,last?or:bl);tx(L[i],x+bw/2,Y0+44,26,'#7b8199',{a:'center',w:700});tx(String(v),x+bw/2,Y0-h-30,38,ink,{a:'center',w:900,al:P(t,1.6+i*.2,.4)})});
  const lp=P(t,2.4,1.8);g.strokeStyle=ink;g.lineWidth=5;g.lineCap='round';g.lineJoin='round';g.beginPath();
  V.forEach((v,i)=>{if(i/5>lp)return;const x=X0+60+i*240+75,y=Y0-v/110*YH-90;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();
  const c=eb(P(t,5,.6));if(c>0){g.save();g.translate(1480,300);g.scale(c,c);g.shadowColor='rgba(0,0,0,.2)';g.shadowBlur=30;g.shadowOffsetY=10;rr(-230,-80,460,160,28,or);g.shadowBlur=0;
    tx('+42%',0,-20,84,'#fff',{a:'center',w:900});tx('전년 대비 · 역대 최고 분기',0,46,28,'rgba(255,255,255,.92)',{a:'center',w:700});g.restore()}
};
```
