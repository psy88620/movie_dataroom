# 모션 레퍼런스: moa coffee 브랜드 아이덴티티
- 분류: 홍보 › 브랜드 · 톤: 밝은 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 따뜻한 어쿠스틱 · D장조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/brand.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/brand.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
로고 마크 조립 → 컬러 팔레트 → 타이포 스페시멘 → 패턴 → 최종 락업 순서로 보여주는 브랜드 아이덴티티 영상.

## 이럴 때 쓰기
브랜드 소개, 리브랜딩 발표, 가이드라인 요약 영상

## 컬러
- #f3ece0 배경
- #3b2a20 에스프레소 브라운
- #c8843a 카라멜
- #d9694a 테라코타
- #7a8f6a 세이지
- #fff8ec 크림

## 타임라인
- 0–2.8s 3개 원이 흩어진 곳에서 겹쳐 로고 마크 형성(multiply) → "moa" 리빌 → 서브 타이틀
- 2.8s 브라운 와이프: 팔레트 원 5개가 순차 팝 + 이름 리빌
- 4.6s 크림: 거대한 "Aa" + 한글 타이포 3줄
- 6.2s 테라코타: 로고 패턴 8×4가 대각 stagger로 팝
- 7.2s 브라운: 최종 락업(크림 마크 + moa)

## 모션 규칙
- 마크: 3원 120° 배치, globalCompositeOperation=multiply
- 와이프 0.4s easeInOutCubic
- 팝: easeOutBack 0.4~0.6s, stagger 0.05~0.18s
- 자간 넓은 소문자 서브타이틀

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [스태거 그리드](https://psy88620.github.io/movie_dataroom/motion/specs/d08.md)
- [로고 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d17.md)
- [로고 조립](https://psy88620.github.io/movie_dataroom/motion/specs/d18.md)
- [와이프 전환](https://psy88620.github.io/movie_dataroom/motion/specs/d19.md)
- [겹침 마크 조립](https://psy88620.github.io/movie_dataroom/motion/specs/d36.md)
- [팔레트 스와치 팝](https://psy88620.github.io/movie_dataroom/motion/specs/d37.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.brand(t)` — t초의 한 프레임을 그림)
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
/* ───── 5. 브랜드 · moa coffee (밝은 톤) ───── */
const mark=(x,y,r,p,cols)=>{g.save();g.globalCompositeOperation='multiply';cols.forEach((cc,i)=>{const a=-Math.PI/2+i*2.094,d=r*.62*eo(p),s=(1-p)*500*(i?1:-1);
  circ(x+Math.cos(a)*(d+(1-p)*(i-1)*400),y+Math.sin(a)*d+s*.2,r*.78,cc)});g.restore()};
S.brand=t=>{
  const br='#3b2a20',ca='#c8843a',tc='#d9694a',sg='#7a8f6a',cr='#fff8ec',bgc='#f3ece0';
  layers(t,[
    {a:0,bg:bgc,fn:l=>{mark(960,400,150,P(l,.1,1.3),[ca,tc,sg]);rv('moa',960,730,230,br,P(l,1.5,.7),{a:'center',w:900});
      tx('coffee · 모아',960,860,46,ca,{a:'center',ls:14,w:600,al:P(l,2,.5)})}},
    {a:2.8,bg:br,fn:l=>{tx('COLOR',140,110,34,ca,{ls:12,w:700});[['카라멜',ca],['테라코타',tc],['세이지',sg],['크림',cr],['에스프레소','#1e130d']].forEach(([n,cc],i)=>{
      const q=eb(P(l,.2+i*.18,.6));circ(260+i*350,500,130*q,cc,cr,3);rv(n,260+i*350,720,44,cr,P(l,.5+i*.18,.5),{a:'center',w:700})})}},
    {a:4.6,bg:cr,fn:l=>{tx('Aa',380,520,560,br,{a:'center',w:900,sc:eb(P(l,0,.6))});
      [['모아 커피 한 잔의 여유',72,900],['오늘도 천천히, 따뜻하게',52,700],['Slow mornings, warm cups',44,500]].forEach(([s,z,w],i)=>rv(s,760,380+i*130,z,i?ca:br,P(l,.3+i*.2,.5),{w}))}},
    {a:6.2,bg:tc,fn:l=>{for(let r=0;r<4;r++)for(let q=0;q<8;q++){const p=eb(P(l,(r+q)*.05,.4));if(p>0){g.save();g.globalAlpha=cl(p);mark(140+q*234,170+r*250,55*p,1,[cr,cr,cr]);g.restore()}}}},
    {a:7.2,bg:br,fn:l=>{mark(960,400,150,1,[cr,ca,sg]);tx('moa',960,730,230,cr,{a:'center',w:900});tx('coffee · 모아',960,860,46,ca,{a:'center',ls:14,w:600})}}
  ],.4);
};
```
