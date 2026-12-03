// 자료실 공통 도구: 테마, 토스트, 복사, 파일 저장, 상단 바
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
(function () { try { document.documentElement.dataset.t = localStorage.t || 'dark' } catch (e) { document.documentElement.dataset.t = 'dark' } })();

function toast(msg) {
  let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.append(t) }
  t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1400);
}
async function copy(text, msg = '복사했어요') {
  try { await navigator.clipboard.writeText(text) }
  catch (e) { const a = document.createElement('textarea'); a.value = text; document.body.append(a); a.select(); document.execCommand('copy'); a.remove() }
  toast(msg);
}
function save(name, blob) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function toggleTheme() {
  const r = document.documentElement; r.dataset.t = r.dataset.t === 'light' ? 'dark' : 'light';
  try { localStorage.t = r.dataset.t } catch (e) { }
  window.dispatchEvent(new Event('themechange'));
}
// 상단 바: <header class="top" data-title="🎨 컬러·폰트"></header> 만 두면 채워 줍니다
document.addEventListener('DOMContentLoaded', () => {
  const h = $('header.top[data-title]'); if (!h) return;
  h.insertAdjacentHTML('afterbegin', `<a class="home" href="../">← 자료실</a><h1>${h.dataset.title}</h1>`);
  h.insertAdjacentHTML('beforeend', `<span class="sp"></span><button id="themeBtn" title="밝게/어둡게">☀ / 🌙</button>`);
  $('#themeBtn').onclick = toggleTheme;
});
