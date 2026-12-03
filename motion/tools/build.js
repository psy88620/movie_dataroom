// data.js + tools/scenes.html → specs/*.md, specs.js (AI가 읽는 레퍼런스 문서)
// 사용: node tools/build.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const PUBLIC = 'https://psy88620.github.io/movie_dataroom/motion/';
const { VIDEOS, DEMOS } = vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') + ';({VIDEOS,DEMOS})');

// 장면 코드 추출: 마커 `/* ───── N.` 단위로 쪼개 S.<id>= 로 매칭
const html = fs.readFileSync(path.join(__dirname, 'scenes.html'), 'utf8');
const body = html.slice(html.indexOf('<script>') + 8, html.indexOf('window.DUR='));
const parts = body.split(/\/\* ───── /);
const helpers = parts[0].trim();
const code = {};
parts.slice(1).forEach(p => { const m = p.match(/S\.(\w+)=/); if (m) code[m[1]] = '/* ───── ' + p.trim(); });

const link = id => { const d = DEMOS.find(x => x.id === id), v = VIDEOS.find(x => x.id === id); const o = d || v; return `[${o.title}](${PUBLIC}specs/${id}.md)` };
const list = a => a.map(x => `- ${x}`).join('\n');
const ASK = `## AI에게 이렇게 맡기세요
> 위 레퍼런스의 **구성·타이밍·이징·컬러 규칙**을 참고해서, 내 [제품/서비스/내용]에 맞는 모션 영상(또는 웹 모션)을 새로 만들어줘. 글자·색·로고는 내 것으로 바꾸고, 영상을 그대로 복제하지는 마.`;

function videoDoc(v, full) {
  const head = `# 모션 레퍼런스: ${v.title}
- 분류: ${v.cat} › ${v.sub} · 톤: ${v.tone} · 1920×1080 · 30fps · 8초 · 모든 브랜드는 가상(실제 상표 아님)
- 배경음: ${v.music} (오리지널 합성, 샘플 없음)
- 영상(mp4): ${PUBLIC}${v.file}
- 전체 스펙+코드: ${PUBLIC}specs/${v.id}.md
- 갤러리: ${PUBLIC}

## 요약
${v.summary}

## 이럴 때 쓰기
${v.use}

## 컬러
${list(v.palette)}

## 타임라인
${list(v.timeline)}

## 모션 규칙
${list(v.motion)}

## 쓰인 부분 모션 (따로 떼어 쓸 수 있는 코드)
${v.uses.length ? list(v.uses.map(link)) : '- (없음)'}

${ASK}
`;
  if (!full) return head;
  return head + `
## 구현 코드 (Canvas 2D, 순수 함수 \`S.${v.id}(t)\` — t초의 한 프레임을 그림)
렌더: \`tools/render.py\`가 \`renderFrame(name,t)\`를 30fps로 호출 → ffmpeg로 mp4. 전체 소스: https://github.com/psy88620/movie_dataroom/blob/main/motion/tools/scenes.html

### 공통 도구
\`\`\`js
${helpers}
\`\`\`

### 장면 코드
\`\`\`js
${code[v.id] || '(코드 없음)'}
\`\`\`
`;
}

function demoDoc(d) {
  return `# 모션 레퍼런스: ${d.title} (코드 샘플)
- 분류: 부분 모션 › ${d.cat} · 태그: ${d.tags.join(', ')}
- 이 문서: ${PUBLIC}specs/${d.id}.md
- 갤러리: ${PUBLIC}

## 쓰인 완성 레퍼런스
${d.used.length ? list(d.used.map(link)) : '- (단독 샘플)'}

## 코드 (HTML+CSS/JS 한 덩어리, 그대로 붙여 쓰기)
색은 CSS 변수 \`--bg\`(배경) \`--fg\`(글자) \`--ac\`(강조)로 되어 있으니 내 팔레트로 바꿔 쓰세요. 변수는 부모에 \`:root{--bg:#0d0d12;--fg:#f2f2f5;--ac:#7c5cff}\` 처럼 지정.

\`\`\`html
${d.code}
\`\`\`

${ASK}
`;
}

fs.mkdirSync(path.join(root, 'specs'), { recursive: true });
const SPEC = {};
VIDEOS.forEach(v => SPEC[v.id] = { brief: videoDoc(v, false), full: videoDoc(v, true) });
DEMOS.forEach(d => { const t = demoDoc(d); SPEC[d.id] = { brief: t, full: t }; });
Object.entries(SPEC).forEach(([id, s]) => fs.writeFileSync(path.join(root, 'specs', id + '.md'), s.full));

const group = (arr, key) => [...new Set(arr.map(x => x[key]))];
const idx = `# 모션 레퍼런스 모음 — 카탈로그
AI에게 이 문서의 링크를 주고 "목록에서 ○○ 레퍼런스를 참고해서 만들어줘"라고 하면 됩니다. 항목 링크는 영상 주소·컬러·타임라인·모션 규칙·구현 코드가 담긴 문서입니다.
갤러리(사람용): ${PUBLIC}

# 1. 완성 레퍼런스 ${VIDEOS.length}편 (1920×1080 · 30fps · 8초 · 배경음 포함)
${group(VIDEOS, 'cat').map(c => `## ${c}\n` + VIDEOS.filter(v => v.cat === c).map(v => `- [${v.sub}] ${v.title} (${v.tone}) — ${v.summary}\n  - 스펙: ${PUBLIC}specs/${v.id}.md\n  - 영상: ${PUBLIC}${v.file}`).join('\n')).join('\n\n')}

# 2. 부분 모션 ${DEMOS.length}종 (복사해서 바로 사용, 완성 레퍼런스에 쓰인 모션 포함)
${group(DEMOS, 'cat').map(c => `## ${c}\n` + DEMOS.filter(d => d.cat === c).map(d => `- ${d.title}${d.used.length ? ' (쓰임: ' + d.used.join(', ') + ')' : ''} — ${PUBLIC}specs/${d.id}.md`).join('\n')).join('\n\n')}
`;
fs.writeFileSync(path.join(root, 'specs', 'index.md'), idx);
fs.writeFileSync(path.join(root, 'specs.js'), '// 자동 생성: node tools/build.js\nconst SPEC=' + JSON.stringify(SPEC) + ';\nconst PUBLIC=' + JSON.stringify(PUBLIC) + ';\n');
// 캐시 무효화: index.html의 data.js / specs.js 주소에 빌드 버전 붙이기
const ip = path.join(root, 'index.html'), ver = Date.now().toString(36);
fs.writeFileSync(ip, fs.readFileSync(ip, 'utf8').replace(/src="(data|specs)\.js(\?v=\w+)?"/g, `src="$1.js?v=${ver}"`));
console.log('specs:', Object.keys(SPEC).length, '+ index.md', 'ver', ver);
