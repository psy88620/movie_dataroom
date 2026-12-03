# 모션 레퍼런스: HEXA labs 로고 리빌
- 분류: 홍보 › 로고 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 시네마틱 패드 · E단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/logo_reveal.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/logo_reveal.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
흩어진 삼각형 6조각이 날아와 육각형 로고로 조립되고, 버스트·라인 드로잉·빛 스윕을 거쳐 워드마크가 한 글자씩 올라오는 로고 인트로.

## 이럴 때 쓰기
유튜브·영상 인트로, 브랜드 오프닝, 행사 타이틀, 동아리·팀 로고 소개

## 컬러
- #07080d 배경
- #7cf5ff 시안(강조·글로우)
- #9b7bff 보라(그라디언트 끝)
- #ffffff 워드마크

## 타임라인
- 0.2–1.9s 삼각형 6조각이 화면 밖 무작위 위치에서 회전하며 날아와 육각형으로 조립(0.12s 간격)
- 1.35s 조립 순간 링 + 입자 28개 버스트
- 1.9–2.7s 안쪽 육각형 라인 드로잉, 2.4s "H" 팝
- 2.8s~ 워드마크 9글자가 0.07s 간격으로 마스크 아래에서 상승
- 3.9s 밑줄 확장, 4.2s 태그라인 리빌
- 5.2–6.1s 로고 위로 사선 빛 스윕
- 6.6–8s 전체가 4% 천천히 확대(홀드)

## 모션 규칙
- 조각 비행 easeOutCubic 1.1s, 회전 최대 ±3.5rad
- 버스트: 반지름 +420, 투명도 1→0, 0.7s
- 라인 드로잉 setLineDash로 길이 0→100%
- 워드마크 stagger 0.07s, 굵기 대비(900 / 300)

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [텍스트 마스크 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d02.md)
- [파티클 버스트](https://psy88620.github.io/movie_dataroom/motion/specs/d12.md)
- [로고 리빌](https://psy88620.github.io/movie_dataroom/motion/specs/d17.md)
- [로고 조립](https://psy88620.github.io/movie_dataroom/motion/specs/d18.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.logo_reveal(t)` — t초의 한 프레임을 그림)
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
/* ───── 19. 로고 · HEXA labs 로고 리빌 (다크) ───── */
function hexPath(x,y,r,rot=0){g.beginPath();for(let k=0;k<6;k++){const a=-Math.PI/2+rot+k*Math.PI/3;k?g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a)):g.moveTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.closePath()}
S.logo_reveal=t=>{
  const ac='#7cf5ff',ac2='#9b7bff',cx=960,cy=430,R=170;bg('#07080d');
  const gp=eo(P(t,1.5,1.2)),gr=g.createRadialGradient(cx,cy,0,cx,cy,760);gr.addColorStop(0,`rgba(124,245,255,${.16*gp})`);gr.addColorStop(1,'rgba(124,245,255,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<60;i++){const x=rnd(i)*W,y=(rnd(i+70)*H-t*20*(1+rnd(i+5)))%H;circ(x,(y+H)%H,1.5+rnd(i+3)*2,'rgba(255,255,255,.12)')}
  const sc=1+.04*eo(P(t,6.6,1.4));g.save();g.translate(cx,cy);g.scale(sc,sc);g.translate(-cx,-cy);
  for(let i=0;i<6;i++){const a0=-Math.PI/2+i*Math.PI/3,a1=a0+Math.PI/3,p=eo(P(t,.2+i*.12,1.1));if(p<=0)continue;
    const an=rnd(i+1)*6.28,d=1000*(1-p);g.save();g.translate(cx+Math.cos(an)*d,cy+Math.sin(an)*d);g.rotate((1-p)*(rnd(i+9)-.5)*7);g.globalAlpha=cl(p*2);
    g.beginPath();g.moveTo(0,0);g.lineTo(R*Math.cos(a0),R*Math.sin(a0));g.lineTo(R*Math.cos(a1),R*Math.sin(a1));g.closePath();
    const gg=g.createLinearGradient(-R,-R,R,R);gg.addColorStop(0,ac);gg.addColorStop(1,ac2);g.fillStyle=gg;g.fill();
    g.strokeStyle='#07080d';g.lineWidth=p>=1?3:6;g.stroke();g.restore()}
  const lp=P(t,1.9,.8);if(lp>0){g.save();hexPath(cx,cy,R*.52);g.setLineDash([6*R*.52*eo(lp),9999]);g.strokeStyle='#07080d';g.lineWidth=22;g.lineJoin='round';g.stroke();g.setLineDash([]);g.restore();
    const hp=eb(P(t,2.4,.5));if(hp>0){g.save();g.translate(cx,cy);g.scale(hp,hp);tx('H',0,6,120,'#07080d',{a:'center',w:900});g.restore()}}
  const sw=P(t,5.2,.9);if(sw>0&&sw<1){g.save();hexPath(cx,cy,R);g.clip();const x=lerp(cx-R*2,cx+R*2,eio(sw));
    const lg=g.createLinearGradient(x-80,0,x+80,0);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,255,255,.7)');lg.addColorStop(1,'rgba(255,255,255,0)');
    g.fillStyle=lg;g.transform(1,0,-.4,1,cy*.4,0);g.fillRect(x-80,cy-R,160,R*2);g.restore()}
  g.restore();
  const fl=P(t,1.35,.7);if(fl>0&&fl<1){g.save();g.globalAlpha=1-fl;circ(cx,cy,R+eo(fl)*420,null,ac,6);
    for(let k=0;k<28;k++){const a=k/28*6.28+rnd(k),r=R+eo(fl)*(260+rnd(k+40)*260);circ(cx+Math.cos(a)*r,cy+Math.sin(a)*r,4+rnd(k)*5,k%2?ac:ac2)}g.restore()}
  const word='HEXA labs';g.save();g.font=F(900,120);g.letterSpacing='8px';const ww=g.measureText(word).width;g.restore();
  let x0=cx-ww/2;[...word].forEach((ch,i)=>{g.save();g.font=F(900,120);g.letterSpacing='8px';const cw=g.measureText(ch).width;g.restore();
    const p=eo(P(t,2.8+i*.07,.6));if(p>0){g.save();g.beginPath();g.rect(x0-10,700,cw+20,150);g.clip();tx(ch,x0,775+(1-p)*120,120,i<4?'#fff':ac,{w:i<4?900:300,ls:8});g.restore()}x0+=cw});
  const lw=eo(P(t,3.9,.7));if(lw>0){g.fillStyle=ac;g.fillRect(cx-220*lw,870,440*lw,3)}
  rv('생각을 형태로 만드는 연구소',cx,925,36,'#9aa3b8',P(t,4.2,.8),{a:'center',w:600,ls:6});
};
```
