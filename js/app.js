// 라우터 & 초기화
(() => {
  const root = document.getElementById('app');
  const route = () => {
    if (window.__cleanup) { try { window.__cleanup(); } catch (e) { } window.__cleanup = null; }
    TTS.stop(); Quiz.detachKey();
    const hash = location.hash || '#/';
    const [path] = hash.slice(1).split('?');
    const [page, sub] = path.split('/').filter(Boolean);
    U.$$('nav a').forEach(a => a.classList.toggle('on', (a.getAttribute('href').split('/')[1] || '') === (page || '')));
    window.scrollTo(0, 0); root.innerHTML = '';
    try {
      const map = { plan: Views.plan, grammar: Views.grammar, vocab: Views.vocab, reading: Views.reading, listening: Views.listening, mock: Views.mock, review: Views.review, settings: Views.settings };
      if (!page) Views.dashboard(root);
      else if (page === 'run') Views.runPreset(root, sub);
      else if (map[page]) map[page](root);
      else root.innerHTML = '<div class="card"><p>페이지를 찾을 수 없습니다.</p><a class="btn" href="#/">홈으로</a></div>';
    } catch (e) {
      console.error(e);
      root.innerHTML = `<div class="card"><h3>오류가 발생했습니다</h3><pre>${U.esc(e.stack || e)}</pre><a class="btn" href="#/">홈으로</a></div>`;
    }
    const n = Store.dueList().length, b = document.getElementById('dueBadge');
    if (b) { b.textContent = n; b.hidden = !n; }
    document.querySelector('nav').classList.remove('open');
  };
  window.addEventListener('hashchange', route);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === (location.hash || '#/')) { e.preventDefault(); route(); }
  });
  document.getElementById('menuBtn').onclick = () => document.querySelector('nav').classList.toggle('open');
  route();
})();
