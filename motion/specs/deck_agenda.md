# 모션 레퍼런스: 아젠다(목차)
- 분류: 발표 › 아젠다 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 밝은 코퍼레이트 · C장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/deck_agenda.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/deck_agenda.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
안건 4개가 차례로 들어오고, 3초부터 1초마다 활성 행이 파란 하이라이트로 바뀌는 목차 영상.

## 이럴 때 쓰기
발표 목차, 회의 안건 소개, 강의 커리큘럼

## 컬러
- #f5f6fa 배경
- #151a2d 잉크
- #3d5afe 강조

## 타임라인
- 0.1 / 0.3s 제목 "오늘의 안건" 리빌
- 0.8s부터 0.25s 간격으로 4행 우측에서 슬라이드 인
- 3.0 / 4.0 / 5.0 / 6.0s 행이 차례로 활성(파란 배경, 글자 흰색)

## 모션 규칙
- 행 슬라이드 200px → 0, easeOutCubic 0.6s
- 활성 전환 0.35s

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [활성 카드 순환 강조](https://psy88620.github.io/movie_dataroom/motion/specs/d28.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.deck_agenda(t)` — t초의 한 프레임을 그림)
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
/* ───── 10. 발표 · 아젠다 (밝은 톤) ───── */
S.deck_agenda=t=>{
  const ink='#151a2d',ac='#3d5afe';bg('#f5f6fa');
  rv('오늘의',140,260,130,ink,P(t,.1,.7),{w:900});rv('안건',140,400,130,ac,P(t,.3,.7),{w:900});
  tx('AGENDA · 40분',144,520,34,'#7b8199',{ls:8,w:700,al:P(t,.8,.5)});
  const it=[['01','시장 환경 분석','2026 결산과 시장 변화'],['02','핵심 전략 3가지','우선순위와 실행 방향'],['03','분기별 로드맵','일정 · 담당 · 목표'],['04','질의응답','자유 토론']];
  const a=Math.floor(cl((t-3)/1,0,3.99+ (t>=7?0:0)));const act=t>=3?Math.min(3,Math.floor(t-3)):-1;
  it.forEach((r,i)=>{const q=eo(P(t,.8+i*.25,.6));if(q<=0)return;const y=170+i*205,on=i===act;
    g.save();g.globalAlpha=q;g.translate((1-q)*200,0);
    if(on){const h=eo(P(t,3+i,.35));rr(780,y,1000,170,28,ac);g.globalAlpha=q*h}else rr(780,y,1000,170,28,'#fff','rgba(21,26,45,.08)',2);
    g.globalAlpha=q;if(on)g.globalAlpha=q*eo(P(t,3+i,.35))+0;
    g.restore();
    g.save();g.globalAlpha=q;g.translate((1-q)*200,0);const col=on&&P(t,3+i,.35)>.4;
    tx(r[0],830,y+85,64,col?'#fff':ac,{w:900});tx(r[1],960,y+66,56,col?'#fff':ink,{w:900});tx(r[2],962,y+120,28,col?'rgba(255,255,255,.8)':'#7b8199',{w:600});g.restore()});
};
```
