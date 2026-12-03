# 모션 레퍼런스: 정보 혁명 타임라인
- 분류: 소개·설명 › 인포그래픽 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 밝은 코퍼레이트 · F장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/info_timeline.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/info_timeline.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
종이 질감 위 가로 타임라인을 카메라가 한 칸씩 이동하며 1450년 인쇄기부터 2022년 생성형 AI까지 6개 사건을 짚는다. 오른쪽 위 연도가 함께 올라간다.

## 이럴 때 쓰기
역사·발전 과정 설명, 상식 콘텐츠, 회사 연혁, 수업 단원 도입

## 컬러
- #f4efe4 배경(종이)
- #22201b 글자
- #e8553d 강조(주황빨강)
- #ffffff 활성 카드

## 타임라인
- 0.1 / 0.35s 제목·부제 리빌, 0.5s 큰 연도 숫자 페이드인
- 0.6–1.5s 축 선이 그려지고 노드 카드들이 오버슈트로 등장
- 1.3–6.2s 카메라가 1.05초마다 한 칸(560px)씩 이동 — 이동 0.7s, 멈춤 0.35s
- 이동하는 동안 연도 숫자가 다음 사건 연도까지 카운트
- 중앙에 온 노드만 확대(1.08배)·주황 테두리, 나머지는 흐리게
- 하단 진행바 1.3–6.9s 채움

## 모션 규칙
- 카메라 이동 easeInOutCubic 0.7s (구간별 정지)
- 카드 위·아래 교차 배치, 연결선 3px
- 활성 판정: 화면 중앙 ±150px
- 배경 종이 노이즈(점 300개, 투명도 .035)

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [카운트업 숫자](https://psy88620.github.io/movie_dataroom/motion/specs/d13.md)
- [진행바 채움](https://psy88620.github.io/movie_dataroom/motion/specs/d29.md)
- [진행 라인 + 노드 점등](https://psy88620.github.io/movie_dataroom/motion/specs/d43.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.info_timeline(t)` — t초의 한 프레임을 그림)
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
/* ───── 21. 인포그래픽 · 정보 혁명 타임라인 (밝은 톤, 가로 스크롤) ───── */
S.info_timeline=t=>{
  const ink='#22201b',ac='#e8553d',paper='#f4efe4';bg(paper);
  g.fillStyle='rgba(34,32,27,.035)';for(let i=0;i<300;i++)g.fillRect(rnd(i)*W,rnd(i+1)*H,2,2);
  const N=[[1450,'인쇄기','책을 대량으로 찍다'],[1876,'전화','목소리를 멀리 보내다'],[1946,'전자 컴퓨터','계산을 기계에 맡기다'],[1969,'인터넷의 시작','컴퓨터끼리 연결되다'],[2007,'스마트폰','손안의 컴퓨터'],[2022,'생성형 AI','기계가 글과 그림을 만들다']];
  const GAP=560,Y=620;let cam=0,seg=0,sp=0;for(let i=0;i<5;i++){const p=eio(P(t,1.3+i*1.05,.7));cam+=p*GAP;if(p>0){seg=i;sp=p}}
  const yr=Math.round(lerp(N[seg][0],N[seg+1][0],sp)),first=t<1.3;
  rv('정보는 어떻게 빨라졌을까',140,140,64,ink,P(t,.1,.7),{w:900});
  rv('인쇄기에서 AI까지, 600년',140,215,32,'#8a8273',P(t,.35,.7),{w:600});
  const yp=eo(P(t,.5,.8));if(yp>0){g.save();g.globalAlpha=yp;tx(String(first?N[0][0]:yr),1780,180,150,ac,{a:'right',w:900});g.restore()}
  const ox=960-cam,dr=eo(P(t,.6,.9));g.strokeStyle='rgba(34,32,27,.15)';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(ox-400,Y);g.lineTo(ox-400+(GAP*5+800)*dr,Y);g.stroke();
  g.strokeStyle=ac;g.beginPath();g.moveTo(ox-400,Y);g.lineTo(Math.min(960,ox-400+(GAP*5+800)*dr),Y);g.stroke();
  for(let i=0;i<N.length*8;i++){const x=ox+i*GAP/8;if(x<-20||x>W+20)continue;g.fillStyle='rgba(34,32,27,.25)';g.fillRect(x-1,Y-(i%8?10:18),2,i%8?20:36)}
  N.forEach((n,i)=>{const x=ox+i*GAP;if(x<-400||x>W+400)return;const on=Math.abs(x-960)<150,q=eb(P(t,.8+i*.12,.6));if(q<=0)return;
    const up=i%2==0,s=on?1.08:.92;g.save();g.globalAlpha=cl(q)*(on?1:.55);g.translate(x,Y);g.scale(s,s);
    circ(0,0,on?26:18,on?ac:paper,on?'#fff':ink,5);const cy=up?-330:70;
    g.strokeStyle=on?ac:'rgba(34,32,27,.3)';g.lineWidth=3;g.beginPath();g.moveTo(0,up?-30:30);g.lineTo(0,up?cy+260:cy);g.stroke();
    rr(-210,cy,420,260,28,on?'#fff':'rgba(255,255,255,.5)',on?ac:'rgba(34,32,27,.12)',on?4:2);
    tx(String(n[0]),-170,cy+70,64,on?ac:ink,{w:900});tx(n[1],-170,cy+150,48,ink,{w:900});tx(n[2],-170,cy+208,28,'#7b7568',{w:600});g.restore()});
  const f=eo(P(t,1.3,5.6));rr(140,1000,1640,10,5,'rgba(34,32,27,.1)');if(f>0)rr(140,1000,1640*f,10,5,ac);
};
```
