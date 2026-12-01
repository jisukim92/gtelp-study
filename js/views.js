// 페이지 렌더링
const Views = (() => {
  const S = () => Store.get();
  const posLabel = { n: '명사', v: '동사', adj: '형용사', adv: '부사', conj: '접속사' };
  const areaBars = () => { const a = Store.areaStats(); return Object.entries(AREAS).map(([k, l]) => { const v = a[k] || { c: 0, t: 0 }; return Quiz.bar(l, v.c, v.t); }).join(''); };
  const ttsBtn = (t) => `<button class="icon-btn tts" data-say="${U.esc(t)}" title="발음 듣기">🔊</button>`;
  const bindTTS = (root) => U.$$('[data-say]', root).forEach(b => b.onclick = (e) => { e.stopPropagation(); TTS.say(b.dataset.say); });

  const dashboard = (root) => {
    const t = Store.today(), due = Store.dueList().length, mocks = S().mocks, last = mocks[mocks.length - 1];
    const pd = Store.planDay();
    root.innerHTML = `
      <section class="hero"><h1>G-TELP <b>Level 2</b> 학습 시스템</h1><p>문법 · 청취 · 독해/어휘 3영역을 7일 동안 집중 대비합니다.</p>
        <div class="btn-row"><a class="btn primary big" href="#/plan">${pd ? `오늘의 학습 (Day ${pd})` : '7일 플랜 시작하기'}</a><a class="btn big" href="#/run/diag">진단 테스트</a><a class="btn big" href="#/mock">모의시험</a></div></section>
      <div class="grid3">
        <div class="card stat"><div class="muted">오늘 푼 문제</div><div class="v">${t.t}</div><div class="muted sm">정답률 ${U.pct(t.c, t.t)}%</div></div>
        <div class="card stat"><div class="muted">연속 학습일</div><div class="v">${Store.streak()}<small>일</small></div></div>
        <div class="card stat"><div class="muted">복습할 오답</div><div class="v">${due}</div><a class="btn sm" href="#/review">복습하기</a></div>
      </div>
      <div class="grid2">
        <div class="card"><h3>영역별 정답률</h3>${areaBars()}${Object.keys(Store.areaStats()).length ? '' : '<p class="muted">문제를 풀면 여기에 통계가 표시됩니다.</p>'}</div>
        <div class="card"><h3>바로 시작</h3><div class="btn-col">
          <a class="btn" href="#/run/grammar">문법 종합 26문제</a><a class="btn" href="#/run/vocab">어휘 퀴즈 25문제</a>
          <a class="btn" href="#/run/listen-1">청취 Part 1</a><a class="btn" href="#/run/read-mid">독해 지문 (이메일·보고서)</a><a class="btn" href="#/run/weak">약점 집중 퀴즈</a></div></div>
      </div>
      <div class="card"><h3>최근 모의시험</h3>${last ? `<p>${new Date(last.date).toLocaleDateString('ko-KR')} · <b>${last.total}점</b> (문법 ${last.sc.grammar} / 청취 ${last.sc.listening} / 독해·어휘 ${last.sc.reading})</p>` : '<p class="muted">아직 응시한 모의시험이 없습니다.</p>'}</div>
      <div class="card info"><b>G-TELP Level 2 시험 구성</b><p class="muted sm">시험 시간 약 ${CONFIG.full.minutes}분 · 문법 / 청취 / 독해·어휘 (4지선다). 이 앱의 영역별 문항 수(${CONFIG.full.grammar}/${CONFIG.full.listening}/${CONFIG.full.reading})와 시간 배분은 일부 자료(블로그)를 참고한 값이라 공식 안내와 다를 수 있으며 <code>js/config.js</code>에서 바꿀 수 있습니다. 환산 점수는 정답률 기준이며 공식 점수가 아닙니다.</p></div>`;
  };

  const plan = (root) => {
    const cur = Store.planDay();
    const draw = () => {
      root.innerHTML = `<div class="card"><h2>7일 집중 플랜</h2>
        ${cur ? `<p>시작일 ${S().plan.start} · 오늘은 <b>Day ${cur}</b></p>` : '<p>버튼을 눌러 오늘부터 시작하세요. 과제를 끝내면 자동으로 체크됩니다.</p>'}
        <div class="btn-row">${cur ? '<button class="btn ghost" id="resetPlan">플랜 초기화</button>' : '<button class="btn primary" id="startPlan">플랜 시작</button>'}</div></div>
        ${DATA.plan.map(d => `<div class="card day ${cur === d.day ? 'today' : ''}"><h3>Day ${d.day}. ${d.title}${cur === d.day ? ' <span class="badge warn">오늘</span>' : ''}</h3>
          <ul class="tasks">${d.tasks.map((t, i) => { const k = `d${d.day}-${i}`; return `<li><label><input type="checkbox" data-k="${k}" ${S().plan.done[k] ? 'checked' : ''}> ${t.t}</label> <a class="btn sm" href="${t.route}">시작</a></li>`; }).join('')}</ul></div>`).join('')}`;
      const sp = U.$('#startPlan', root); if (sp) sp.onclick = () => { Store.startPlan(); location.reload(); };
      const rp = U.$('#resetPlan', root); if (rp) rp.onclick = () => { if (confirm('플랜 진행 기록을 초기화할까요?')) { Store.resetPlan(); location.reload(); } };
      U.$$('input[data-k]', root).forEach(c => c.onchange = () => Store.toggleTask(c.dataset.k));
    };
    draw();
  };

  const grammar = (root) => {
    root.innerHTML = `<div class="card"><h2>문법 (Grammar)</h2><p class="muted">토픽별 핵심 정리를 읽고, 바로 아래 버튼으로 해당 토픽 퀴즈를 풀어보세요.</p>
      <div class="btn-row"><a class="btn primary" href="#/run/grammar">종합 26문제</a></div></div>
      ${DATA.notes.map(n => { const cnt = Gen.G.filter(g => g.topic === n.k).length; return `<details class="card note"><summary><b>${n.t}</b> <span class="muted sm">(문제 ${cnt})</span></summary>${n.body}<a class="btn sm primary" href="#/run/gt-${n.k}">${n.t} 퀴즈</a></details>`; }).join('')}`;
  };

  const vocab = (root) => {
    let q = '', onlyUnknown = false;
    const draw = () => {
      const list = Gen.V.filter(v => (!q || v.w.includes(q.toLowerCase()) || v.m.includes(q)) && (!onlyUnknown || !S().known[v.w]));
      U.$('#vlist', root).innerHTML = list.map(v => `<div class="vcard ${S().known[v.w] ? 'known' : ''}"><div class="vtop"><b class="vw">${v.w}</b> <span class="badge">${posLabel[v.p] || v.p}</span> ${ttsBtn(v.w)}
        <label class="known-chk"><input type="checkbox" data-w="${v.w}" ${S().known[v.w] ? 'checked' : ''}> 알아요</label></div>
        <div>${v.m}${v.syn ? ` <span class="muted sm">≒ ${v.syn}</span>` : ''}</div><div class="ex">${U.esc(v.ex)} ${ttsBtn(v.ex)}<div class="ko">${v.ek}</div></div></div>`).join('') || '<p class="muted">검색 결과가 없습니다.</p>';
      bindTTS(root); U.$$('input[data-w]', root).forEach(c => c.onchange = () => { Store.toggleKnown(c.dataset.w); draw(); });
      U.$('#vcount', root).textContent = `${list.length}개 / 아는 단어 ${Object.values(S().known).filter(Boolean).length}개`;
    };
    root.innerHTML = `<div class="card"><h2>어휘 (Vocabulary)</h2><div class="filter-bar"><input id="vq" placeholder="단어/뜻 검색"><label><input type="checkbox" id="vunk"> 모르는 단어만</label><span class="muted" id="vcount"></span></div>
      <div class="btn-row"><a class="btn primary" href="#/run/vocab">어휘 퀴즈 25문제</a><a class="btn" href="#/run/synonym">유의어 퀴즈</a></div></div><div id="vlist" class="vgrid"></div>`;
    U.$('#vq', root).oninput = (e) => { q = e.target.value.trim(); draw(); };
    U.$('#vunk', root).onchange = (e) => { onlyUnknown = e.target.checked; draw(); };
    draw();
  };

  const reading = (root) => {
    root.innerHTML = `<div class="card"><h2>독해 (Reading)</h2><p class="muted">지문을 고르면 해당 지문의 문제를 풀 수 있습니다. 풀이 후 근거 문단이 강조됩니다.</p>
      <div class="card info"><b>독해 전략</b><ul class="sm"><li>질문을 먼저 읽고 키워드(숫자·요일·장소)를 표시한 뒤 지문에서 찾기</li><li>NOT 문제는 보기 하나씩 지문과 대조해 지우기</li><li>어휘 문제는 해당 단어가 있는 문장 전체의 뜻으로 판단</li><li>첫 문단과 마지막 문단에 주제·목적이 자주 나타남</li></ul></div></div>
      <div class="grid2">${Gen.R.map(p => { const r = (S().reading || {})[p.id]; return `<div class="card"><h3>${U.esc(p.title)} <span class="badge">${p.type}</span></h3><div class="muted sm">${U.stars(p.d)} · ${p.qs.length}문제${r ? ` · 최고 ${r.best}/${r.total}` : ''}</div><a class="btn primary sm" href="#/run/rp-${p.id}">풀기</a></div>`; }).join('')}</div>`;
  };

  const listening = (root) => {
    const parts = [[1, '짧은 대화', 'listen-1'], [2, '긴 대화', 'listen-2'], [3, '안내방송·담화', 'listen-3']];
    root.innerHTML = `<div class="card"><h2>청취 (Listening)</h2><p class="muted">브라우저 TTS로 영어 음성을 재생합니다 (Chrome/Edge 권장). 문제를 푼 뒤 스크립트와 해석을 확인하세요.</p>
      ${TTS.supported ? '' : '<div class="warn-box">이 브라우저는 음성 합성을 지원하지 않습니다.</div>'}</div>
      <div class="grid3">${parts.map(([n, l, k]) => `<div class="card"><h3>Part ${n}</h3><p>${l}</p><div class="muted sm">${Gen.L.filter(x => x.part === n).length}문제</div><a class="btn primary" href="#/run/${k}">시작</a></div>`).join('')}</div>
      <div class="card"><h3>청취 팁</h3><ul class="sm"><li>들으면서 장소·시간·숫자를 메모하세요.</li><li>질문(Question)을 먼저 읽으면 들을 포인트가 정해집니다.</li><li>대화 후반부의 결정·약속(“I'll ~”, “Let's ~”)이 정답 단서인 경우가 많습니다.</li></ul></div>`;
  };

  const mock = (root) => {
    const f = CONFIG.full, m = CONFIG.mini, hist = S().mocks.slice(-5).reverse();
    root.innerHTML = `<div class="card"><h2>모의시험</h2><p class="muted">시험 모드: 정답·해설 비공개, 영역별 타이머, 청취 음성 재생 횟수 제한.</p>
      <div class="grid2"><div class="card"><h3>실전형</h3><p>문법 ${f.grammar} · 청취 ${f.listening} · 독해·어휘 ${f.reading}<br><span class="muted sm">약 ${f.minutes}분</span></p><button class="btn primary" id="mFull">시작</button></div>
        <div class="card"><h3>미니</h3><p>문법 ${m.grammar} · 청취 ${m.listening} · 독해·어휘 ${m.reading}<br><span class="muted sm">약 ${m.minutes}분</span></p><button class="btn" id="mMini">시작</button></div></div></div>
      <div class="card"><h3>최근 기록</h3>${hist.length ? `<table class="tbl"><tr><th>날짜</th><th>종류</th><th>총점</th><th>문법</th><th>청취</th><th>독해·어휘</th></tr>${hist.map(h => `<tr><td>${new Date(h.date).toLocaleDateString('ko-KR')}</td><td>${h.kind === 'full' ? '실전' : '미니'}</td><td><b>${h.total}</b></td><td>${h.sc.grammar}</td><td>${h.sc.listening}</td><td>${h.sc.reading}</td></tr>`).join('')}</table>` : '<p class="muted">기록이 없습니다.</p>'}</div>`;
    U.$('#mFull', root).onclick = () => Quiz.exam(root, Gen.mock('full'), { kind: 'full', title: '실전 모의시험' });
    U.$('#mMini', root).onclick = () => Quiz.exam(root, Gen.mock('mini'), { kind: 'mini', title: '미니 모의시험' });
  };

  const review = (root) => {
    const due = Store.dueList(), all = Store.activeWrong();
    root.innerHTML = `<div class="card"><h2>오답노트</h2><p>복습 시기가 된 문제 <b>${due.length}</b>개 / 전체 오답 <b>${all.length}</b>개</p>
      <p class="muted sm">틀리면 10분 뒤 → 1일 → 2일 → 4일 간격으로 복습하고, 단계마다 맞히면 '마스터'됩니다.</p>
      <div class="btn-row"><button class="btn primary" id="rDue" ${due.length ? '' : 'disabled'}>복습 시작 (${due.length})</button><button class="btn" id="rAll" ${all.length ? '' : 'disabled'}>전체 오답 풀기</button></div></div>
      ${all.length ? `<div class="card"><h3>오답 목록</h3><div class="wrong-list">${all.sort((a, b) => b.last - a.last).map(w => `<div class="rw">${Quiz.wrongItem(w.q, null)}<div class="muted sm">틀린 횟수 ${w.n} · 단계 ${w.box} <button class="btn sm ghost" data-del="${U.esc(w.q.id)}">삭제</button></div></div>`).join('')}</div></div>` : ''}`;
    U.$('#rDue', root).onclick = () => Quiz.run(root, due.map(w => w.q), { title: '오답 복습', review: true });
    U.$('#rAll', root).onclick = () => Quiz.run(root, all.map(w => w.q), { title: '전체 오답 복습', review: true });
    U.$$('[data-del]', root).forEach(b => b.onclick = () => { Store.removeWrong(b.dataset.del); review(root); });
  };

  const settings = (root) => {
    const s = S().settings, voices = TTS.enVoices();
    root.innerHTML = `<div class="card"><h2>설정</h2>
      <p><label>음성 속도 <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${s.rate}"> <span id="rateV">${s.rate}</span></label></p>
      <p><label>음성 <select id="voice"><option value="">자동</option>${voices.map(v => `<option ${s.voice === v.name ? 'selected' : ''}>${U.esc(v.name)}</option>`).join('')}</select></label> <button class="btn sm" id="testV">테스트</button></p>
      <p><label>모의시험 음성 재생 횟수 <select id="plays">${[1, 2, 3].map(n => `<option ${s.examPlays === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></p>
      <p><label><input type="checkbox" id="showKo" ${s.showKo ? 'checked' : ''}> 독해 지문 번역을 기본으로 표시</label></p></div>
      <div class="card"><h3>데이터</h3><div class="btn-row"><button class="btn" id="exp">내보내기</button><button class="btn" id="imp">가져오기</button><button class="btn ghost danger" id="rst">전체 초기화</button></div><textarea id="io" rows="4" placeholder="내보낸 JSON을 여기에 붙여넣고 가져오기" hidden></textarea></div>`;
    U.$('#rate', root).oninput = (e) => { Store.setSetting('rate', +e.target.value); U.$('#rateV', root).textContent = e.target.value; };
    U.$('#voice', root).onchange = (e) => { Store.setSetting('voice', e.target.value); TTS.pickVoices(); };
    U.$('#testV', root).onclick = () => TTS.say('Hello! Welcome to the G-TELP level four listening test.');
    U.$('#plays', root).onchange = (e) => Store.setSetting('examPlays', +e.target.value);
    U.$('#showKo', root).onchange = (e) => Store.setSetting('showKo', e.target.checked);
    const io = U.$('#io', root);
    U.$('#exp', root).onclick = () => { io.hidden = false; io.value = Store.exportData(); io.select(); };
    U.$('#imp', root).onclick = () => { if (io.hidden) { io.hidden = false; io.value = ''; U.toast('JSON을 붙여넣고 다시 누르세요'); return; } try { Store.importData(io.value); U.toast('가져왔습니다'); location.hash = '#/'; } catch (e) { U.toast('올바른 JSON이 아닙니다'); } };
    U.$('#rst', root).onclick = () => { if (confirm('모든 학습 기록을 삭제할까요?')) { Store.reset(); location.hash = '#/'; location.reload(); } };
  };

  // #/run/<key> — 프리셋, 토픽(gt-xxx), 지문(rp-xxx)
  const runPreset = (root, key) => {
    let preset = Gen.PRESETS[key], route = `#/run/${key}`;
    if (!preset && key && key.startsWith('gt-')) {
      const k = key.slice(3);
      preset = { title: `${DATA.topics[k] || k} 퀴즈`, make: () => U.shuffle(Gen.pools.gram({}, [k])).slice(0, 15) };
    }
    if (!preset && key && key.startsWith('rp-')) {
      const p = Gen.byId(Gen.R, key.slice(3));
      if (p) preset = { title: `독해: ${p.title}`, make: () => Gen.readingQs(p) };
    }
    if (!preset) { root.innerHTML = '<div class="card"><p>알 수 없는 퀴즈입니다.</p><a class="btn" href="#/">홈으로</a></div>'; return; }
    Quiz.run(root, preset.make(), { title: preset.title, route, again: preset.make });
  };

  return { dashboard, plan, grammar, vocab, reading, listening, mock, review, settings, runPreset };
})();
