# 모션 레퍼런스: Pocket 가계부 앱 소개
- 분류: 소개·설명 › 앱 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 밝은 팝 · A장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/app.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/app.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
폰 목업 안에서 금액 카운트업·도넛 차트·리스트·지출 추가 시트가 연속 시연되고 좌우 기능 라벨이 붙는 앱 소개 영상.

## 이럴 때 쓰기
앱 출시 소개, 스토어 프리뷰, 기능 하이라이트

## 컬러
- #e9efff→#f7f1ff 배경 그라디언트
- #4a6cff 메인
- #ff8a4a / #2fc39a / #a06bff 카테고리
- #16182a 잉크

## 타임라인
- 0–0.9s 폰이 아래에서 올라옴
- 1.0–2.4s 지출 금액 카운트업(1,284,500원) + 도넛 차트 채움
- 2.2–3.2s 내역 4행이 오른쪽에서 stagger 슬라이드
- 2.6 / 3.6 / 4.6s 좌·우·좌 기능 라벨(자동 분류·월간 리포트·예산 알림)
- 5.55s + 버튼 탭 리플 → 5.8s 지출 추가 시트 상승, 6.2s 금액 타이핑, 7.0s 저장, 토스트
- 7.2–7.9s 폰이 오른쪽으로 이동, "Pocket 가계부" 타이틀 리빌

## 모션 규칙
- 카운트업 easeOutCubic
- 도넛: arc 각도 진행, 세그먼트 사이 0.03rad 간격
- 탭 리플: 반지름 38→128, 투명도 .5→0
- 폰 그림자 blur 70 / offsetY 30

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [카운트업 숫자](https://psy88620.github.io/movie_dataroom/motion/specs/d13.md)
- [도넛 차트](https://psy88620.github.io/movie_dataroom/motion/specs/d22.md)
- [탭 리플](https://psy88620.github.io/movie_dataroom/motion/specs/d38.md)
- [하단 시트 슬라이드업](https://psy88620.github.io/movie_dataroom/motion/specs/d39.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.app(t)` — t초의 한 프레임을 그림)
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
/* ───── 7. 앱 · Pocket 가계부 (밝은 톤) ───── */
S.app=t=>{
  const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#e9efff');gr.addColorStop(1,'#f7f1ff');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const ac='#4a6cff',ox=330*eio(P(t,7.2,.7)),cx=960+ox,px=cx-220,py=90,ink='#16182a';
  const fade=1-P(t,6.8,.3);
  [[2.6,-1,380,'자동 분류','영수증 한 장으로 끝'],[3.6,1,520,'월간 리포트','내 소비를 한눈에'],[4.6,-1,690,'예산 알림','넘기 전에 먼저 알려줘요']].forEach(([a,sd,y,h,s])=>{
    const q=eo(P(t,a,.6))*fade;if(q<=0)return;g.save();g.globalAlpha=q;const x0=cx+sd*230,x1=cx+sd*(230+110),al=sd>0?'left':'right';
    g.strokeStyle=ac;g.lineWidth=3;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();circ(x0,y,7,ac);
    tx(h,x1+sd*20,y-18,54,ink,{a:al,w:900});tx(s,x1+sd*20,y+34,30,'#6a7088',{a:al,w:600});g.restore()});
  const pp=eo(P(t,0,.9));g.save();g.globalAlpha=pp;g.translate(0,(1-pp)*120);
  g.shadowColor='rgba(40,50,120,.28)';g.shadowBlur=70;g.shadowOffsetY=30;rr(px,py,440,900,64,'#15161c');g.shadowColor='transparent';
  const sx=px+14,sy=py+14;rr(sx,sy,412,872,52,'#fff');g.save();g.beginPath();g.roundRect(sx,sy,412,872,52);g.clip();g.translate(sx,sy);
  tx('9:41',40,44,24,ink,{w:800});rr(166,22,80,24,12,'#15161c');
  tx('이번 달 지출',40,120,28,'#7b8196',{w:600});tx(money(1284500*eo(P(t,1,1.4)))+'원',40,180,56,ink,{w:900});
  const seg=[[.45,'#4a6cff'],[.3,'#ff8a4a'],[.25,'#2fc39a']],dp=eo(P(t,1.6,1.4));let a0=-Math.PI/2;g.lineWidth=34;g.lineCap='butt';
  seg.forEach(([f,col])=>{g.strokeStyle=col;g.beginPath();g.arc(206,370,105,a0,a0+f*6.283*dp-.03*(dp>0));g.stroke();a0+=f*6.283});
  tx('예산 72%',206,370,34,ink,{a:'center',w:900});
  [['식비','#4a6cff','-42,000'],['교통','#ff8a4a','-18,500'],['쇼핑','#2fc39a','-96,000'],['카페','#a06bff','-12,000']].forEach(([n,cc,v],i)=>{
    const q=eo(P(t,2.2+i*.25,.5));g.save();g.globalAlpha=q;g.translate((1-q)*160,0);const y=520+i*84;circ(70,y,26,cc);tx(n,118,y,32,ink,{w:700});tx(v,372,y,32,ink,{a:'right',w:800});g.restore()});
  rr(0,780,412,92,0,'#fff');g.fillStyle='#eceef6';g.fillRect(0,780,412,2);
  const tp=P(t,5.55,.4);circ(206,780,38*(1+.1*Math.sin(tp*3.14)),ac);tx('+',206,778,52,'#fff',{a:'center',w:700});
  if(tp>0&&tp<1)circ(206,780,38+tp*90,null,`rgba(74,108,255,${.5*(1-tp)})`,6);
  const sh=eo(P(t,5.8,.5));if(sh>0){g.fillStyle=`rgba(0,0,0,${.3*sh})`;g.fillRect(0,0,412,872);const y=872-520*sh;rr(0,y,412,560,40,'#fff');
    tx('지출 추가',40,y+60,34,ink,{w:900});const s='12,000',n=Math.floor(cl((t-6.2)/.6)*s.length);tx(s.slice(0,n)+(t%.6<.3?'|':''),40,y+170,86,ac,{w:900});tx('원 · 카페',40,y+250,30,'#7b8196',{w:600});
    const pr=t>7&&t<7.15?.95:1;g.save();g.translate(206,y+400);g.scale(pr,pr);rr(-170,-44,340,88,44,ac);tx('저장',0,2,36,'#fff',{a:'center'});g.restore()}
  const to=eb(P(t,7.2,.4));if(to>0){g.save();g.translate(206,120);g.scale(to,to);rr(-130,-34,260,68,34,ink);tx('저장됐어요 ✓',0,2,28,'#fff',{a:'center'});g.restore()}
  g.restore();g.restore();
  const tp2=P(t,7.4,.6);rv('Pocket',200,430,200,ink,tp2,{w:900});rv('가계부',204,590,90,ac,P(t,7.6,.5),{w:900});
};
```
