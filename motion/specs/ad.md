# 모션 레퍼런스: FIZZ 레몬 소다 광고
- 분류: 홍보 › 광고 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 통통 튀는 팝 · G장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/ad.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/ad.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
컬러 와이프 컷으로 전환하는 키네틱 타이포 광고. "한 모금에 / 터지는 / 상큼!" 후 제품·프로모션·로고 락업으로 마무리.

## 이럴 때 쓰기
식음료·소비재 숏폼 광고, 프로모션(1+1 등), SNS 릴스

## 컬러
- #ffe94d 노랑
- #ff4f81 핑크
- #1fb36b 초록
- #111111 잉크
- #fff6c2 연노랑

## 타임라인
- 0–1.2s 노랑: "한 모금에" 슬램 + 기포
- 1.2s 핑크 와이프: "터지는" + 원형 파편 폭발
- 2.4s 초록: "상큼!" + 레몬 슬라이스 4개 회전
- 3.6s 연노랑: 캔이 올라오며 "레몬 소다"/"0 칼로리" 리빌
- 5.2s 검정: "1+1" 스탬프 슬램(회전 −8°) + "지금 편의점에서"
- 6.4s 노랑: FIZZ 로고 락업 + 입점 배지

## 모션 규칙
- 컷 전환: 좌→우 와이프 0.35s easeInOutCubic (컷 간격 1.2s ≈ 비트)
- 텍스트 슬램: easeOutBack 0.45s
- 기포: 의사난수 시드로 위로 상승 루프
- 큰 글자 크기 260~520px, 굵기 900

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [파티클 버스트](https://psy88620.github.io/movie_dataroom/motion/specs/d12.md)
- [와이프 전환](https://psy88620.github.io/movie_dataroom/motion/specs/d19.md)
- [키네틱 슬램 타이포](https://psy88620.github.io/movie_dataroom/motion/specs/d34.md)
- [기포 상승](https://psy88620.github.io/movie_dataroom/motion/specs/d35.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.ad(t)` — t초의 한 프레임을 그림)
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
/* ───── 4. 광고 · FIZZ 레몬 소다 (밝은 톤, 비트 컷) ───── */
S.ad=t=>{
  const ink='#111',ye='#ffe94d',pk='#ff4f81',gn='#1fb36b';
  const bub=(lt,col,n)=>{for(let i=0;i<n;i++){const x=120+rnd(i)*1680,sp=160+rnd(i+9)*240,y=H+60-((lt*sp+rnd(i+3)*900)%1200);circ(x,y,10+rnd(i+5)*26,null,col,5)}};
  layers(t,[
    {a:0,bg:ye,fn:l=>{bub(l,ink,14);tx('FIZZ',90,80,40,ink,{w:900,ls:6});tx('한 모금에',960,540,300,ink,{a:'center',w:900,sc:eb(P(l,0,.45))})}},
    {a:1.2,bg:pk,fn:l=>{for(let k=0;k<18;k++){const a=k/18*6.283,d=eo(P(l,.2,.6))*(380+rnd(k)*320);circ(960+Math.cos(a)*d,540+Math.sin(a)*d,28*(1-P(l,.2,.9)),'#fff')}
      tx('터지는',960,540,340,'#fff',{a:'center',w:900,sc:eb(P(l,0,.45)),rot:-.05})}},
    {a:2.4,bg:gn,fn:l=>{[[250,230],[1670,250],[330,860],[1600,840]].forEach(([x,y],i)=>lemon(x,y,150*eb(P(l,i*.08,.5)),l*(i%2?-1:1)*1.5));
      tx('상큼!',960,540,380,ye,{a:'center',w:900,sc:eb(P(l,0,.45)),rot:.04})}},
    {a:3.6,bg:'#fff6c2',fn:l=>{bub(l,'#e6c200',16);const p=eb(P(l,.1,.7)),y=170+(1-p)*500;g.save();g.shadowColor='rgba(0,0,0,.2)';g.shadowBlur=50;g.shadowOffsetY=24;
      rr(810,y,300,640,70,ye,ink,8);g.restore();rr(840,y+80,240,480,50,'#fff');tx('FIZZ',960,y+230,92,ink,{a:'center',w:900});lemon(960,y+400,76,l*2);
      rv('레몬 소다',200,430,100,ink,P(l,.7,.6),{w:900});rv('0 칼로리',1230,640,100,gn,P(l,1.0,.6),{w:900})}},
    {a:5.2,bg:ink,fn:l=>{const s=eb(P(l,0,.4));tx('1+1',960,500,520,ye,{a:'center',w:900,sc:s,rot:-.14*s});tx('지금 편의점에서',960,860,70,'#fff',{a:'center',w:800,al:P(l,.3,.3)})}},
    {a:6.4,bg:ye,fn:l=>{rv('FIZZ',960,440,330,ink,P(l,0,.6),{a:'center',w:900});rv('LEMON SODA',960,640,110,ink,P(l,.2,.6),{a:'center',w:900,ls:10});
      const q=eb(P(l,.6,.5));g.save();g.translate(960,830);g.scale(q,q);rr(-250,-50,500,100,50,ink);tx('전 편의점 입점',0,3,42,ye,{a:'center'});g.restore()}}
  ]);
};
```
