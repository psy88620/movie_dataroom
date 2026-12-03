# 모션 레퍼런스: CNC 선반 외경 가공 과정
- 분류: 콘텐츠·교육 › 공정 설명 · 톤: 다크 · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: 120BPM · 테크 · D단조 (오리지널 합성, 샘플 없음)
- 영상(mp4): https://psy88620.github.io/movie_dataroom/motion/videos/lathe_process.mp4
- 전체 스펙+코드: https://psy88620.github.io/movie_dataroom/motion/specs/lathe_process.md
- 갤러리: https://psy88620.github.io/movie_dataroom/motion/

## 요약
블루프린트 배경에서 Ø40 봉재를 척에 물리고, 주축 회전·공구 접근·외경 절삭(G01)·복귀까지 5단계를 보여준다. 오른쪽 단계 패널에 NC 코드가 타자기처럼 찍히고 마지막에 치수선이 그려진다.

## 이럴 때 쓰기
기계·공정 수업 자료, 장비 작동 원리 설명, 작업 순서 안내, 제조 공정 소개

## 컬러
- #0e2a47 배경(블루프린트)
- #4fd2ff 시안(진행·회전)
- #ffb03b 주황(공구·NC 코드·칩)
- #dfe8f1 소재(금속 그라디언트)
- #ffffff 치수선

## 타임라인
- 0.4–1.3s 봉재가 오른쪽에서 척으로 들어옴, 1.2–1.7s 조(jaw)가 물림
- 1.8–2.5s 주축 회전 시작, S0→1200rpm 카운트, 표면 줄무늬가 회전
- 2.6–3.2s 공구 급속 접근(G00), 3.3–3.65s X30까지 절입
- 3.7–6.0s Z-60까지 이송 절삭 — 공구 뒤로 지름이 Ø40→Ø30으로 바뀌고 칩이 튐
- 6.0–6.6s 공구 복귀, 6.4s~ 주축 감속
- 6.5–7.2s Ø40·Ø30·60 치수선 표시, 하단 진행바 0→100%

## 모션 규칙
- 단계 패널: 현재 단계 시안 테두리, 끝난 단계 ✓
- NC 코드 타자기 0.6s + 커서 깜빡임
- 공구 경로 점선(12/10) 미리 표시
- 소재 회전: 6줄 하이라이트를 cos로 투영, 축척 1mm=6px

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
- [타자기](https://psy88620.github.io/movie_dataroom/motion/specs/d09.md)
- [활성 카드 순환 강조](https://psy88620.github.io/movie_dataroom/motion/specs/d28.md)
- [진행바 채움](https://psy88620.github.io/movie_dataroom/motion/specs/d29.md)
- [경로 그리기 + 이동 점](https://psy88620.github.io/movie_dataroom/motion/specs/d30.md)

## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.

## 구현 코드 (Canvas 2D, 순수 함수 `S.lathe_process(t)` — t초의 한 프레임을 그림)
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
/* ───── 24. 교육 · CNC 선반 외경 가공 과정 (다크 블루프린트) ───── */
S.lathe_process=t=>{
  const bp='#0e2a47',ln='rgba(160,210,255,.12)',cy='#4fd2ff',or='#ffb03b',CY=560,SC=6,FX=1060,R0=20*SC,R1=15*SC,ZE=FX-60*SC;bg(bp);
  g.strokeStyle=ln;g.lineWidth=1;for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<H;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  rv('CNC 선반 · 외경 가공 과정',100,110,60,'#fff',P(t,.1,.7),{w:900});rv('Ø40 소재를 Ø30으로 깎기 (길이 60mm)',100,180,30,'#9cc4e8',P(t,.3,.7),{w:600});
  const step=t<1.8?0:t<2.6?1:t<3.7?2:t<6?3:4;
  const ins=eo(P(t,.4,.9)),jaw=eo(P(t,1.2,.5)),barX=(1-ins)*700;
  const rpm=t<1.8?0:t<6.4?Math.min(1,(t-1.8)/.7):Math.max(0,1-(t-6.4)/.6);let ang=0;{const a1=Math.min(t,6.4)-1.8;ang=t<1.8?0:(a1>0?a1:0)*20+(t>6.4?(t-6.4-(t-6.4)**2/1.2)*20:0)}
  // 공구 위치
  let tx0=1260,ty0=190,tX=tx0,tY=ty0;const ap=eio(P(t,2.6,.6)),pl=eo(P(t,3.3,.35)),ct=P(t,3.7,2.3),rt=eio(P(t,6,.6));
  tX=lerp(tx0,FX+12,ap);tY=lerp(ty0,CY-R0-6,ap);tY=lerp(tY,CY-R1,pl);tX=lerp(tX,ZE,ct);if(rt>0){tX=lerp(ZE,tx0,rt);tY=lerp(CY-R1,ty0,rt)}
  const cutX=ct>=1?ZE:ct>0?Math.max(ZE,Math.min(FX,tX)):FX+1,cutDone=t>=3.7;
  // 척
  g.fillStyle='#22364f';rr(120,300,180,520,16,'#22364f','#5c7fa6',3);tx('척',210,860,28,'#9cc4e8',{a:'center',w:700});
  // 소재
  g.save();g.translate(barX,0);const L=300;
  const drawCyl=(x0,x1,r)=>{if(x1<=x0)return;const gg=g.createLinearGradient(0,CY-r,0,CY+r);gg.addColorStop(0,'#5d6f82');gg.addColorStop(.3,'#dfe8f1');gg.addColorStop(.55,'#9fb0c2');gg.addColorStop(1,'#3d4b5b');g.fillStyle=gg;g.fillRect(x0,CY-r,x1-x0,r*2);
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;for(let k=0;k<6;k++){const a=ang+k*Math.PI/3,s=Math.sin(a);if(s<=0)continue;const y=CY-r*Math.cos(a);g.globalAlpha=s*.8;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke()}g.globalAlpha=1};
  drawCyl(L,cutDone?cutX:FX,R0);if(cutDone)drawCyl(cutX,FX,R1);
  g.strokeStyle='#cfe6ff';g.lineWidth=2;g.setLineDash([24,10,4,10]);g.beginPath();g.moveTo(L-60,CY);g.lineTo(FX+80,CY);g.stroke();g.setLineDash([]);g.restore();
  [[-1],[1]].forEach(([s])=>{const y=CY+s*(R0+30+(1-jaw)*90);rr(250,y-(s<0?50:0),80,50,8,'#5c7fa6')});
  // 회전 표시
  if(rpm>0){g.save();g.globalAlpha=rpm;g.strokeStyle=cy;g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(140,250,20,ang*.3,ang*.3+4.6);g.stroke();
    const e=ang*.3+4.6;circ(140+20*Math.cos(e),250+20*Math.sin(e),6,cy);tx(`S${Math.round(1200*rpm)} rpm`,174,252,30,cy,{w:800});g.restore()}
  // 공구 경로(점선)
  if(t>2.6&&t<6.6){g.save();g.globalAlpha=.6;g.strokeStyle=or;g.lineWidth=3;g.setLineDash([12,10]);g.beginPath();g.moveTo(tx0,ty0);g.lineTo(FX+12,CY-R0-6);g.lineTo(FX+12,CY-R1);g.lineTo(ZE,CY-R1);g.stroke();g.setLineDash([]);g.restore()}
  // 칩·불꽃
  if(ct>0&&ct<1)for(let k=0;k<26;k++){const ph=((t*3+rnd(k))%1),a=-.3-rnd(k+5)*1.4;const x=tX+20+Math.cos(a)*ph*160*(1+rnd(k+9)),y=CY-R1-10+Math.sin(a)*ph*160+ph*ph*120;
    g.save();g.globalAlpha=1-ph;g.strokeStyle=k%3?or:'#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,6+rnd(k)*8,0,4);g.stroke();g.restore()}
  // 공구
  g.save();g.translate(tX,tY);g.fillStyle='#6f7f91';g.fillRect(14,-260,70,240);g.beginPath();g.moveTo(0,0);g.lineTo(84,-20);g.lineTo(84,-70);g.lineTo(20,-60);g.closePath();g.fillStyle=or;g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.restore();
  // 치수선
  const dm=eo(P(t,6.5,.7));if(dm>0){g.save();g.globalAlpha=dm;g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=2;
    const dim=(x,r,label)=>{g.beginPath();g.moveTo(x,CY-r);g.lineTo(x,CY+r);g.stroke();[CY-r,CY+r].forEach((y,j)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x-8,y+(j?-16:16));g.lineTo(x+8,y+(j?-16:16));g.fill()});tx(label,x+14,CY+r+40,30,'#fff',{w:800})};
    dim(560,R0,'Ø40');dim(ZE+180,R1,'Ø30');g.beginPath();g.moveTo(ZE,CY+R0+80);g.lineTo(FX,CY+R0+80);g.stroke();tx('60',(ZE+FX)/2,CY+R0+110,30,'#fff',{a:'center',w:800});g.restore()}
  // 단계 패널
  const pp=eo(P(t,.3,.7));g.save();g.globalAlpha=pp;g.translate((1-pp)*80,0);rr(1360,250,460,760,28,'rgba(5,20,38,.75)','rgba(160,210,255,.3)',2);
  const ST=[['소재 물리기','척에 Ø40 봉재 고정',''],['주축 회전','정회전 1200rpm','S1200 M03'],['공구 접근','빠르게 시작점으로','G00 X42. Z2.'],['외경 절삭','이송 0.2로 60mm','G01 X30. F0.2\nG01 Z-60.'],['공구 복귀 · 완성','안전 위치로 후퇴','G00 X100. Z100.']];
  ST.forEach((s,i)=>{const y=290+i*140,on=i==step,done=i<step;rr(1384,y,412,124,18,on?'rgba(79,210,255,.16)':'transparent',on?cy:null,3);
    circ(1424,y+40,20,done?cy:on?or:'rgba(255,255,255,.15)');tx(done?'✓':String(i+1),1424,y+42,22,done||on?'#06213a':'#fff',{a:'center',w:900});
    tx(s[0],1460,y+40,32,on||done?'#fff':'rgba(255,255,255,.45)',{w:900});tx(s[1],1460,y+80,22,on?'#9cc4e8':'rgba(156,196,232,.45)',{w:600});
    if(on&&s[2]){const full=s[2].split('\n').pop(),k=Math.floor(full.length*cl((t-[0,1.8,2.6,3.7,6][i])/.6));tx(full.slice(0,k)+(t*2%1<.5?'▌':''),1460,y+108,20,or,{w:700})}});
  g.restore();
  const f=cl(t/7.4);rr(100,1010,1180,10,5,'rgba(255,255,255,.12)');rr(100,1010,1180*f,10,5,cy);
};
```
