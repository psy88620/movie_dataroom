# 모션 레퍼런스: 감사 / Q&A
- 분류: 발표 › 엔딩 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 밝은 팝 · G장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_thanks.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_thanks.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
컨페티가 터지며 "감사합니다"가 리빌되고 Q&A 말풍선과 연락처가 나오는 마지막 장 영상.

## 이럴 때 쓰기
발표 마무리, 감사 인사, 질의응답 안내

## 컬러
- #1b1040→#0e2a5c 배경 그라디언트
- #ffd166 말풍선
- #ffffff 제목
- #9fb4ff 서브

## 타임라인
- 0.2s 컨페티 110개가 아래에서 터져 올라가 중력으로 떨어짐
- 0.5s "감사합니다" 리빌, 1.4s THANK YOU
- 2.2s Q&A 말풍선 팝(살짝 흔들림)
- 3.2s 연락처(예시 주소)

## 모션 규칙
- 컨페티: 초기 속도 700–1700, 중력 1300, 회전 랜덤
- 말풍선 easeOutBack 0.7s

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [컨페티 폭죽](https://psy88620.github.io/movie_dataroom/motion/specs/d44.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_thanks(t)` — t초의 한 프레임을 그림)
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
/* ───── 18. 발표 · 감사 / Q&A (다크 그라디언트) ───── */
S.deck_thanks=t=>{
  const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#1b1040');gr.addColorStop(1,'#0e2a5c');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const cs=['#ffd166','#ff6b9d','#6c8cff','#2de2c6','#fff'];
  for(let i=0;i<110;i++){const u=t-.2;if(u<0)break;const x=960+(rnd(i)-.5)*1900*u*.9,y=820+(-(700+rnd(i+1)*1000))*u+1300*u*u*.5;
    g.save();g.globalAlpha=cl(1.2-u/3.2);g.translate(x,y);g.rotate(u*(rnd(i+2)*10-5));g.fillStyle=cs[i%5];g.fillRect(-8,-4,16,8);g.restore()}
  rv('감사합니다',960,470,230,'#fff',P(t,.5,.9),{a:'center',w:900});tx('THANK YOU',960,640,40,'#9fb4ff',{a:'center',ls:20,w:700,al:P(t,1.4,.6)});
  const q=eb(P(t,2.2,.7));if(q>0){g.save();g.translate(960,790);g.scale(q,q);g.rotate(Math.sin(t*3)*.02);rr(-170,-60,340,120,60,'#ffd166');g.beginPath();g.moveTo(-30,56);g.lineTo(-60,100);g.lineTo(10,58);g.fillStyle='#ffd166';g.fill();tx('Q & A',0,4,64,'#1b1040',{a:'center',w:900});g.restore()}
  tx('hello@company.example  ·  02-0000-0000',960,960,32,'#cfd8ff',{a:'center',w:600,al:P(t,3.2,.6)});
};
```
