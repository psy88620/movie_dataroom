# 모션 레퍼런스: 로드맵 타임라인
- 분류: 발표 › 로드맵 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 테크 · G장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_roadmap.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_roadmap.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
가로 타임라인이 채워지며 5개 마일스톤 노드가 점등되고 카드가 위·아래 번갈아 붙는다.

## 이럴 때 쓰기
연간·분기 계획, 제품 로드맵, 프로젝트 일정

## 컬러
- #140d2b 배경
- #34e0a1 진행선
- #a78bfa 분기 라벨
- #ffffff 제목

## 타임라인
- 0.1s 제목
- 1.0–6.0s 진행선이 좌→우로 채워짐(easeInOut)
- 1.0 / 2.25 / 3.5 / 4.75 / 6.0s 노드 점등 + 카드 등장(위·아래 교차)

## 모션 규칙
- 카드 등장 시 위/아래 60px 이동
- 진행선 shadowBlur 18 발광

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [진행 라인 + 노드 점등](https://psy88620.github.io/movie_dataroom/motion/specs/d43.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_roadmap(t)` — t초의 한 프레임을 그림)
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
/* ───── 14. 발표 · 로드맵 타임라인 (다크) ───── */
S.deck_roadmap=t=>{
  const pu='#a78bfa',mt='#34e0a1';bg('#140d2b');rv('2027 로드맵',140,170,96,'#fff',P(t,.1,.8),{w:900});
  const N=[['Q1','기획 · 설계','요구사항 확정'],['Q2','베타 출시','핵심 고객 100곳'],['Q3','정식 출시','전국 확대'],['Q4','해외 진출','동남아 2개국'],['2028','확장 단계','신규 사업 검토']];
  const X0=280,X1=1640,Y=600,pr=eio(P(t,1,5));g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(X0,Y);g.lineTo(X1,Y);g.stroke();
  g.strokeStyle=mt;g.shadowColor=mt;g.shadowBlur=18;g.beginPath();g.moveTo(X0,Y);g.lineTo(X0+(X1-X0)*pr,Y);g.stroke();g.shadowBlur=0;
  N.forEach((n,i)=>{const x=X0+i*(X1-X0)/4,on=pr>=i/4-.001&&t>1+i*1.25-.1,q=eb(P(t,1+i*1.25,.6)),up=i%2==0;
    circ(x,Y,on?22:16,on?mt:'#2a2050',on?'#fff':null,4);if(q<=0)return;g.save();g.globalAlpha=cl(q);g.translate(0,(up?-1:1)*(1-q)*60);
    const cy=up?Y-230:Y+110;rr(x-180,cy,360,160,24,'rgba(255,255,255,.06)',on?mt:'rgba(255,255,255,.14)',3);
    tx(n[0],x-150,cy+38,28,pu,{w:900,ls:4});tx(n[1],x-150,cy+88,48,'#fff',{w:900});tx(n[2],x-150,cy+132,26,'#b7aee0',{w:600});
    g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=3;g.beginPath();g.moveTo(x,Y+(up?-26:26));g.lineTo(x,up?cy+160:cy);g.stroke();g.restore()});
};
```
