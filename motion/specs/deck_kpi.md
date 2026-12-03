# 모션 레퍼런스: KPI 숫자 강조
- 분류: 발표 › 성과 지표 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 테크 하우스 · A단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_kpi.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_kpi.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
핵심 지표 4개 카드. 숫자가 카운트업되고 증감 칩과 스파크라인이 이어서 그려진다.

## 이럴 때 쓰기
성과 보고, 결산, 대시보드형 요약 장표

## 컬러
- #0e1117 배경
- #151b26 카드
- #2de2c6 틸
- #9aa7bd 라벨

## 타임라인
- 0.1s 제목 리빌
- 0.9s부터 0.25s 간격으로 카드 4장 오버슈트 등장
- 1.2–2.8s 숫자 카운트업(128 / 12,480 / 68 / 72)
- 2.4–3.8s 스파크라인 그리기, 2.6s 증감 칩 팝

## 모션 규칙
- 카운트 easeOutCubic 1.6s
- 카드 easeOutBack 0.7s, stagger 0.25s

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [카운트업 숫자](https://psy88620.github.io/movie_dataroom/motion/specs/d13.md)
- [라인 차트](https://psy88620.github.io/movie_dataroom/motion/specs/d23.md)
- [카드 오버슈트 등장](https://psy88620.github.io/movie_dataroom/motion/specs/d27.md)
- [스파크라인 + 증감 칩](https://psy88620.github.io/movie_dataroom/motion/specs/d45.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_kpi(t)` — t초의 한 프레임을 그림)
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
/* ───── 12. 발표 · KPI 숫자 강조 (다크) ───── */
S.deck_kpi=t=>{
  const tl='#2de2c6';bg('#0e1117');rv('2026 핵심 성과',140,180,96,'#fff',P(t,.1,.8),{w:900});tx('KEY PERFORMANCE INDICATORS',144,265,28,tl,{ls:8,w:700,al:P(t,.5,.5)});
  [['매출',128,'억원',24],['신규 고객',12480,'명',18],['재구매율',68,'%',9],['NPS',72,'점',12]].forEach(([n,v,u,d],i)=>{
    const q=eb(P(t,.9+i*.25,.7));if(q<=0)return;const x=140+i*440,y=360;g.save();g.globalAlpha=cl(q);g.translate(0,(1-q)*120);
    rr(x,y,400,560,28,'#151b26','rgba(255,255,255,.08)',2);tx(n,x+36,y+70,36,'#9aa7bd',{w:700});
    const c=eo(P(t,1.2+i*.25,1.6));tx(money(v*c),x+36,y+190,i==1?96:120,'#fff',{w:900});tx(u,x+36,y+280,36,tl,{w:800});
    const ch=eb(P(t,2.6+i*.25,.5));g.save();g.translate(x+36,y+350);g.scale(ch,ch);rr(0,-26,170,52,26,'rgba(45,226,198,.15)');tx('▲ '+d+'%',85,2,28,tl,{a:'center',w:800});g.restore();
    const sp=P(t,2.4+i*.25,1.4);g.strokeStyle=tl;g.lineWidth=5;g.lineJoin='round';g.beginPath();
    for(let k=0;k<=12;k++){const pp=k/12;if(pp>sp)break;const xx=x+36+pp*328,yy=y+500-(pp*70+rnd(i*20+k)*28);k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();g.restore()});
};
```
