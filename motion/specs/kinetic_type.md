# 모션 레퍼런스: 숏폼 훅 키네틱 타이포
- 분류: 홍보 › 타이포 · 톤: 컬러 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 통통 튀는 팝 · A장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/kinetic_type.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/kinetic_type.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
0.5초 박자마다 단어 하나가 배경색과 함께 바뀌며 꽂히는 키네틱 타이포. 원형 마스크로 넘어가 "상식 3가지" 제목과 칩 3개로 마무리.

## 이럴 때 쓰기
숏폼·릴스 첫 3초 훅, 광고 카피 강조, 수업 시작 주의 집중, 이벤트 예고

## 컬러
- #ffe14d 노랑
- #111111 검정
- #ff5a5f 코랄
- #3d5afe 블루
- #ffffff 글자

## 타임라인
- 0.2–3.7s 단어 7개(이거·모르면·손해!·진짜로.·딱·3가지만·기억하세요)가 0.5초 박자마다 교체 — 배경·글자색 반전
- 각 단어: 2.4배→1배 슬램 + 0.12s 화면 흔들림 + 퍼지는 링
- 3.7–4.15s 원형 마스크가 중앙에서 펼쳐지며 검정 장면으로 전환
- 3.9 / 4.15s "반드시 알아야 할" / "상식 3가지" 리빌, 4.6s 코랄 하이라이트 바가 뒤에서 채워짐
- 5.4s~ 칩 3개(돈·건강·안전) 0.25s 간격 팝
- 6.8s~ "끝까지 보세요 ↓" 깜빡임

## 모션 규칙
- 슬램 easeOutBack 0.35s, 기울기 ±0.06rad 교차
- 배경 사선 스트라이프 240px/s 흐름(투명도 .08)
- 원형 마스크 easeInOutCubic 0.45s
- 하이라이트 바 easeInOutCubic 0.5s

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [원형 마스크 전환](https://psy88620.github.io/movie_dataroom/motion/specs/d20.md)
- [키네틱 슬램 타이포](https://psy88620.github.io/movie_dataroom/motion/specs/d34.md)
- [사선 스트라이프 배경](https://psy88620.github.io/movie_dataroom/motion/specs/d42.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.kinetic_type(t)` — t초의 한 프레임을 그림)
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
/* ───── 20. 타이포 · 키네틱 훅 타이포그래피 (컬러 비트 컷) ───── */
S.kinetic_type=t=>{
  const Wd=[['이거',.2,'#ffe14d','#111'],['모르면',.7,'#111','#ffe14d'],['손해!',1.2,'#ff5a5f','#fff'],['진짜로.',1.7,'#ffe14d','#111'],['딱',2.2,'#111','#fff'],['3가지만',2.7,'#3d5afe','#fff'],['기억하세요',3.2,'#ff5a5f','#fff']];
  const A=t=>{let k=Wd.length-1;while(k>0&&t<Wd[k][1])k--;if(t<Wd[0][1]){bg('#ffe14d');return}
    const [w,a,b,f]=Wd[k],p=P(t,a,.35);bg(b);
    g.save();g.globalAlpha=.08;g.fillStyle=f;for(let i=-2;i<24;i++){const x=i*120+(t*240)%120;g.beginPath();g.moveTo(x,0);g.lineTo(x+60,0);g.lineTo(x-440,H);g.lineTo(x-500,H);g.fill()}g.restore();
    const q=P(t,a,.5);if(q<1){g.save();g.globalAlpha=(1-q)*.5;circ(960,540,260+eo(q)*600,null,f,10);g.restore()}
    const sh=t-a<.12?(rnd(Math.floor(t*60))-.5)*24:0;
    tx(w,960+sh,560,230,f,{a:'center',w:900,sc:lerp(2.4,1,eb(p)),rot:(k%2?-1:1)*.06*(1-eo(p)),al:cl(p*3)});
    g.save();g.globalAlpha=.25;tx(String(k+1).padStart(2,'0')+' / 07',1780,980,30,f,{a:'right',w:800,ls:4});g.restore()};
  const B=t=>{bg('#111');
    g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,i*96+(t*30)%96);g.lineTo(W,i*96+(t*30)%96);g.stroke()}
    rv('반드시 알아야 할',960,300,96,'#fff',P(t,3.9,.6),{a:'center',w:800});
    const hb=eio(P(t,4.6,.5));if(hb>0){g.save();g.font=F(900,210);const m=g.measureText('상식 3가지').width;g.restore();g.fillStyle='#ff5a5f';g.fillRect(960-m/2-30,535-20,(m+60)*hb,150)}
    rv('상식 3가지',960,520,210,'#ffe14d',P(t,4.15,.7),{a:'center',w:900});
    ['돈','건강','안전'].forEach((s,i)=>{const p=eb(P(t,5.4+i*.25,.5));if(p<=0)return;const x=560+i*400;
      g.save();g.translate(x,800);g.scale(p,p);rr(-160,-55,320,110,55,i==1?'#ff5a5f':'#fff');tx(`${i+1}. ${s}`,0,3,52,i==1?'#fff':'#111',{a:'center',w:900});g.restore()});
    if(t>6.8){const bl=.55+.45*Math.sin((t-6.8)*10);tx('끝까지 보세요 ↓',960,980,38,`rgba(255,255,255,${bl})`,{a:'center',w:700,ls:4})}};
  if(t<4.1)A(t);
  if(t>=3.7){g.save();g.beginPath();g.arc(960,560,eio(P(t,3.7,.45))*1200,0,7);g.clip();B(t);g.restore()}
};
```
