# 모션 레퍼런스: 인용구
- 분류: 발표 › 인용 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 앰비언트 · G단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_quote.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_quote.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
큰 따옴표 아래 문장이 줄별로 리빌되고 인물 정보가 뒤따르는 인용구 장표. 배경에 작은 입자가 떠오른다.

## 이럴 때 쓰기
핵심 메시지, 명언·후기 인용, 챕터 마무리

## 컬러
- #17120f 배경
- #f4e9d8 크림
- #ff8a5b 코랄

## 타임라인
- 0.1s 따옴표
- 0.8 / 1.3s 문장 두 줄 리빌(크림 → 코랄)
- 2.6s 구분선
- 3.2–3.5s 인물·직함 페이드

## 모션 규칙
- 입자 26개 상승 루프(속도 20–60px/s)
- 리빌 easeOutCubic 0.8s

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [인용부호 + 떠다니는 입자](https://psy88620.github.io/movie_dataroom/motion/specs/d48.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_quote(t)` — t초의 한 프레임을 그림)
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
/* ───── 16. 발표 · 인용구 (다크 웜) ───── */
S.deck_quote=t=>{
  const cr='#f4e9d8',cl2='#ff8a5b';bg('#17120f');
  for(let i=0;i<26;i++){const x=rnd(i)*W,y=(H+40-((t*(20+rnd(i+3)*40)+rnd(i+7)*H)%(H+80))),r=2+rnd(i+5)*5;g.globalAlpha=.15+.25*rnd(i+9);circ(x,y,r,cl2);g.globalAlpha=1}
  tx('“',150,330,640,'rgba(255,138,91,.28)',{w:900,al:eo(P(t,.1,.8))});
  rv('좋은 발표는 정보가 아니라',260,470,92,cr,P(t,.8,.8),{w:800});rv('이야기를 남긴다.',260,600,92,cl2,P(t,1.3,.8),{w:900});
  g.fillStyle=cr;g.globalAlpha=.5;g.fillRect(264,720,200*eo(P(t,2.6,.7)),4);g.globalAlpha=1;
  tx('김서연',264,790,44,cr,{w:800,al:P(t,3.2,.6)});tx('디자인 디렉터 · 스토리텔링 워크숍',264,840,28,'#b9a995',{w:600,al:P(t,3.5,.6)});
};
```
