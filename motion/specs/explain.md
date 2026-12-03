# 모션 레퍼런스: 클라우드 동기화 3단계
- 분류: 소개·설명 › 설명 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 밝은 팝 · C장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/explain.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/explain.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
복잡한 기능을 3장의 카드로 풀어 설명하는 설명(Explainer) 영상. 카드가 차례로 활성화되며 하단 진행바가 채워진다.

## 이럴 때 쓰기
기능 소개, 온보딩, 튜토리얼 도입, 서비스 사용법 안내

## 컬러
- #f6f1e7 배경(크림)
- #1d1b16 글자·잉크
- #ff6a3d 강조(주황)
- #2f6bff 보조(파랑)
- #ffffff 카드

## 타임라인
- 0.2–1.0s 제목 두 줄이 마스크 아래에서 위로 리빌(검정→주황)
- 1.2 / 1.7 / 2.2s 카드 3장(업로드·동기화·공유)이 아래에서 오버슈트로 등장
- 3.0–7.5s 카드가 1.5초씩 차례로 활성(16px 상승 + 주황 테두리) — 아이콘은 계속 루프(화살표 상승, 회전 호, 노드 전송 점)
- 3.0–7.5s 하단 진행바가 0→100% 채워짐
- 7.0s 우상단 CTA 버튼 "무료로 시작하기" 등장

## 모션 규칙
- 등장: easeOutBack(1.70158) 0.7s, 카드 간 stagger 0.5s
- 텍스트: 마스크 리빌(아래→위, easeOutCubic 0.8s)
- 아이콘 루프 1.1s, 그림자는 blur 40 / offsetY 16
- 배경: 96px 간격 점 패턴(투명도 .07)

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [카드 오버슈트 등장](https://psy88620.github.io/movie_dataroom/motion/specs/d27.md)
- [활성 카드 순환 강조](https://psy88620.github.io/movie_dataroom/motion/specs/d28.md)
- [진행바 채움](https://psy88620.github.io/movie_dataroom/motion/specs/d29.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.explain(t)` — t초의 한 프레임을 그림)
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
/* ───── 1. 설명 · 클라우드 동기화 3단계 (밝은 톤) ───── */
S.explain=t=>{
  const ink='#1d1b16',ac='#ff6a3d',bl='#2f6bff';bg('#f6f1e7');
  g.fillStyle='rgba(29,27,22,.07)';for(let i=0;i<20;i++)for(let j=0;j<11;j++){g.beginPath();g.arc(60+i*96,60+j*96,3,0,7);g.fill()}
  rv('클라우드 동기화,',140,170,100,ink,P(t,.2,.8),{w:900});
  rv('3단계면 끝.',140,290,100,ac,P(t,.5,.8),{w:900});
  const st=[['업로드','파일을 올리면 자동으로 저장돼요'],['동기화','모든 기기에 같은 파일이 보여요'],['공유','링크 하나로 팀과 함께 봐요']];
  st.forEach((s,i)=>{
    const x=140+i*560,p=eb(P(t,1.2+i*.5,.7));if(p<=0)return;
    const act=t>=3+i*1.5&&t<4.5+i*1.5,y=480+(1-p)*160-(act?16:0),cx=x+260,cy=y+190;
    g.save();g.globalAlpha=cl(p*1.4);g.shadowColor='rgba(0,0,0,.12)';g.shadowBlur=40;g.shadowOffsetY=16;
    rr(x,y,520,420,36,'#fff');g.shadowColor='transparent';rr(x,y,520,420,36,null,act?ac:'rgba(29,27,22,.1)',act?6:2);
    circ(x+70,y+70,34,act?ac:ink);tx(String(i+1),x+70,y+72,38,'#fff',{a:'center',w:900});
    if(i==0){cloud(cx,cy+10,150,'#dfe8ff');const o=(t*1.1%1),al=Math.sin(o*Math.PI);g.globalAlpha=cl(p*1.4)*al;
      g.strokeStyle=bl;g.lineWidth=14;g.lineCap='round';g.lineJoin='round';const ay=cy+50-o*70;
      g.beginPath();g.moveTo(cx,ay+50);g.lineTo(cx,ay-20);g.moveTo(cx-30,ay+10);g.lineTo(cx,ay-20);g.lineTo(cx+30,ay+10);g.stroke()}
    if(i==1){const r=t*2.2;g.strokeStyle=ac;g.lineWidth=16;g.lineCap='round';
      [0,Math.PI].forEach(o=>{g.beginPath();g.arc(cx,cy,64,r+o,r+o+2.3);g.stroke();
        const e=r+o+2.3;circ(cx+64*Math.cos(e),cy+64*Math.sin(e),14,ac)})}
    if(i==2){const n=[[cx-80,cy+40],[cx+70,cy-50],[cx+80,cy+70]];g.strokeStyle='#cdd6ee';g.lineWidth=8;
      g.beginPath();g.moveTo(...n[0]);g.lineTo(...n[1]);g.moveTo(...n[0]);g.lineTo(...n[2]);g.stroke();
      const u=(t*.8)%1;n.slice(1).forEach(q=>circ(lerp(n[0][0],q[0],u),lerp(n[0][1],q[1],u),9,bl));
      n.forEach((q,k)=>circ(q[0],q[1],k?26:34,k?bl:ac))}
    g.globalAlpha=cl(p*1.4);tx(s[0],x+40,y+322,48,ink,{w:900});tx(s[1],x+40,y+376,26,'#7b7568',{w:600});g.restore()});
  g.fillStyle='rgba(29,27,22,.1)';rr(140,985,1640,12,6,'rgba(29,27,22,.1)');
  const f=cl((t-3)/4.5);if(f>0)rr(140,985,1640*f,12,6,ac);
  const bp=eb(P(t,7,.5));if(bp>0){g.save();g.globalAlpha=cl(bp);rr(1340+(1-bp)*60,70,440,96,48,ink);
    tx('무료로 시작하기 →',1560+(1-bp)*60,119,34,'#fff',{a:'center'});g.restore()}
};
```
