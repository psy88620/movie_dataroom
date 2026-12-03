# 모션 레퍼런스: 작업대 정리 비포·애프터
- 분류: 소개·설명 › 비포·애프터 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 밝은 팝 · D장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/ba_slider.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/ba_slider.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
한 화면을 세로 핸들로 나눠 왼쪽은 어질러진 작업대, 오른쪽은 타공판에 정리된 공구를 보여준다. 핸들이 좌우로 쓸고 지나간 뒤 "찾는 시간 300초→30초" 칩이 뜬다.

## 이럴 때 쓰기
개선 전후 비교, 정리정돈·5S 교육, 리모델링·보정 전후, 서비스 도입 효과

## 컬러
- #d9d2c5 BEFORE 배경(바랜 베이지)
- #eef3f8 AFTER 배경(타공판)
- #1b2233 글자·핸들 버튼
- #2f6bff AFTER 라벨
- #ffd166 숫자 강조

## 타임라인
- 0.1s 상단 제목 바, 0.4s BEFORE / AFTER 라벨
- 0.9–2.0s 핸들이 오른쪽 끝으로 → 어질러진 쪽이 거의 다 보임
- 2.4–3.9s 핸들이 왼쪽 끝으로 → 정리된 쪽이 다 보임
- 4.4–5.3s 핸들이 가운데로 복귀
- 5.6s 하단 칩 팝, 6.0–7.0s 숫자 300→30 감소

## 모션 규칙
- 핸들 이동 easeInOutCubic, 두 장면을 clip으로 겹쳐 그림
- BEFORE는 채도 45%·무작위 회전, AFTER는 4×3 격자 + 라벨
- 칩 easeOutBack 0.6s
- 핸들: 흰 선 8px + 지름 104px 버튼, 그림자 blur 20

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [스태거 그리드](https://psy88620.github.io/movie_dataroom/motion/specs/d08.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.ba_slider(t)` — t초의 한 프레임을 그림)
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
/* ───── 22. 비포·애프터 · 작업대 정리 슬라이더 (밝은 톤) ───── */
S.ba_slider=t=>{
  const ink='#1b2233',bl='#2f6bff';
  const T=[['#e8553d',260,40],['#2f6bff',200,36],['#f2b134',300,30],['#3cb37a',180,44],['#8a5cf6',240,34],['#e8553d',160,30],['#1b2233',280,38],['#2f6bff',220,28],['#f2b134',170,42],['#3cb37a',260,32],['#8a5cf6',190,36],['#1b2233',230,30]];
  const tool=(x,y,c,l,w,r)=>{g.save();g.translate(x,y);g.rotate(r);rr(-l/2,-w/2,l*.65,w,w/2,c);circ(l*.3,0,w*.95,c);circ(l*.3,0,w*.4,'rgba(255,255,255,.85)');g.restore()};
  const before=()=>{bg('#d9d2c5');g.fillStyle='rgba(0,0,0,.04)';for(let i=0;i<40;i++)g.fillRect(rnd(i)*W,rnd(i+3)*H,rnd(i+6)*300,4);
    T.forEach((o,i)=>{g.save();g.filter='saturate(.45)';g.shadowColor='rgba(0,0,0,.25)';g.shadowBlur=20;g.shadowOffsetY=8;tool(180+rnd(i+11)*1560,300+rnd(i+23)*620,o[0],o[1],o[2],rnd(i+31)*6.28);g.restore()});
    for(let i=0;i<14;i++){g.save();g.translate(200+rnd(i+50)*1520,320+rnd(i+60)*600);g.rotate(rnd(i+70)*3);rr(-30,-8,60,16,8,'#9c958a');g.restore()}};
  const after=()=>{bg('#eef3f8');g.fillStyle='rgba(27,34,51,.12)';for(let i=0;i<30;i++)for(let j=0;j<12;j++)circ(60+i*64,260+j*64,4,'rgba(27,34,51,.12)');
    T.forEach((o,i)=>{const c=i%4,r=Math.floor(i/4),x=380+c*400,y=380+r*210;g.save();g.shadowColor='rgba(27,34,51,.12)';g.shadowBlur=16;g.shadowOffsetY=6;tool(x,y,o[0],o[1],o[2],0);g.restore();
      rr(x-o[1]/2,y+58,120,34,17,'rgba(27,34,51,.07)');tx(`T-${String(i+1).padStart(2,'0')}`,x-o[1]/2+60,y+76,20,'#56607a',{a:'center',w:800})})};
  let sx=960;sx=lerp(sx,1720,eio(P(t,.9,1.1)));sx=lerp(sx,200,eio(P(t,2.4,1.5)));sx=lerp(sx,960,eio(P(t,4.4,.9)));
  before();g.save();g.beginPath();g.rect(sx,0,W-sx,H);g.clip();after();g.restore();
  g.save();g.globalAlpha=eo(P(t,.1,.6));g.fillStyle='rgba(255,255,255,.88)';g.fillRect(0,0,W,190);
  tx('작업대 정리 전 · 후',140,96,64,ink,{w:900});tx('공구를 제자리에 두면 찾는 시간이 줄어요',1780,100,32,'#56607a',{a:'right',w:600});g.restore();
  const lb=eo(P(t,.4,.6));if(lb>0){g.save();g.globalAlpha=lb;rr(60,230,210,70,35,'rgba(27,34,51,.75)');tx('BEFORE',165,267,30,'#fff',{a:'center',w:900,ls:3});
    rr(W-270,230,210,70,35,bl);tx('AFTER',W-165,267,30,'#fff',{a:'center',w:900,ls:3});g.restore()}
  g.save();g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=20;g.fillStyle='#fff';g.fillRect(sx-4,190,8,H-190);circ(sx,620,52,'#fff');g.restore();
  g.strokeStyle=ink;g.lineWidth=7;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(sx-12,600);g.lineTo(sx-28,620);g.lineTo(sx-12,640);g.moveTo(sx+12,600);g.lineTo(sx+28,620);g.lineTo(sx+12,640);g.stroke();
  const cp=eb(P(t,5.6,.6));if(cp>0){g.save();g.translate(960,960);g.scale(cp,cp);g.shadowColor='rgba(0,0,0,.2)';g.shadowBlur=30;rr(-400,-60,800,120,60,ink);g.shadowBlur=0;
    tx('공구 찾는 시간',-340,2,34,'rgba(255,255,255,.7)',{w:700});tx(`${Math.round(lerp(300,30,eio(P(t,6,1))))}초`,330,2,52,'#ffd166',{a:'right',w:900});g.restore()}
};
```
