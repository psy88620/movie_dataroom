# 모션 레퍼런스: 팀 소개
- 분류: 발표 › 팀 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 따뜻한 어쿠스틱 · C장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_team.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_team.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
팀원 4명 프로필 카드가 오버슈트로 등장하고 3.2초부터 1초씩 돌아가며 강조된다.

## 이럴 때 쓰기
팀·강사·연사 소개, 프로젝트 구성원, 회사 소개

## 컬러
- #f6f2ec 배경
- #1d2033 잉크
- #ff7a45 / #3d5afe / #12b886 / #a855f7 팀원 컬러

## 타임라인
- 0.1s 제목
- 0.9s부터 0.25s 간격으로 카드 4장 등장
- 3.2–7.2s 1초씩 카드가 위로 18px 올라가며 컬러 테두리 강조

## 모션 규칙
- 카드 easeOutBack 0.7s
- 아바타 이니셜 원형, 역할 칩 배경은 팀원 컬러 13%

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [카드 오버슈트 등장](https://psy88620.github.io/movie_dataroom/motion/specs/d27.md)
- [활성 카드 순환 강조](https://psy88620.github.io/movie_dataroom/motion/specs/d28.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_team(t)` — t초의 한 프레임을 그림)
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
/* ───── 17. 발표 · 팀 소개 (밝은 톤) ───── */
S.deck_team=t=>{
  const ink='#1d2033';bg('#f6f2ec');rv('프로젝트 팀',140,170,96,ink,P(t,.1,.8),{w:900});tx('함께 만드는 사람들',144,255,30,'#8a8576',{w:600,al:P(t,.5,.5)});
  [['김하늘','PM','일정과 우선순위를 책임져요','#ff7a45'],['이도윤','디자인','사용 경험을 설계해요','#3d5afe'],['박서준','개발','안정적으로 구현해요','#12b886'],['최유나','마케팅','고객에게 알려요','#a855f7']].forEach(([n,r,d,col],i)=>{
    const q=eb(P(t,.9+i*.25,.7));if(q<=0)return;const act=t>=3.2&&Math.floor((t-3.2)/1)%4===i&&t<7.2,x=140+i*440,y=340-(act?18:0)+(1-q)*140;
    g.save();g.globalAlpha=cl(q);g.shadowColor='rgba(40,30,10,.14)';g.shadowBlur=36;g.shadowOffsetY=14;rr(x,y,400,580,32,'#fff');g.shadowColor='transparent';if(act)rr(x,y,400,580,32,null,col,6);
    circ(x+200,y+170,95*(act?1.06:1),col);tx(n[0],x+200,y+176,84,'#fff',{a:'center',w:900});tx(n,x+200,y+340,56,ink,{a:'center',w:900});
    rr(x+130,y+385,140,48,24,col+'22');tx(r,x+200,y+410,28,col,{a:'center',w:800});tx(d,x+200,y+490,24,'#7a7566',{a:'center',w:600});g.restore()});
};
```
