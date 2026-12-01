// 퀴즈 실행기 (연습 모드) + 모의시험 실행기 (시험 모드) + 지문/청취 렌더링
const Ref = (() => {
  const passage = (p, o = {}) => {
    const showKo = o.ko ?? Store.get().settings.showKo;
    const paras = p.p.map((t, i) => {
      const ev = o.ev === i ? ' ev' : '';
      return `<p class="${ev.trim()}">${U.esc(t).replace(/\n/g, '<br>')}${showKo ? `<span class="tr">${U.esc(p.ko[i])}</span>` : ''}</p>`;
    }).join('');
    return `<div class="passage"><div class="p-title">${U.esc(p.title)} <span class="badge">${p.type}</span></div>${paras}</div>`;
  };
  const listenSegs = (l) => {
    const segs = l.lines.map(([sp, t]) => ({ text: t, sp, gap: 450 }));
    return segs;
  };
  const script = (l) => `<div class="script">${l.lines.map(([sp, t, ko]) =>
    `<div class="line"><b class="sp sp-${sp}">${{ M: 'Man', F: 'Woman', N: 'Narr.' }[sp]}</b><div>${U.esc(t)}<div class="ko">${U.esc(ko)}</div></div></div>`).join('')}</div>`;
  return { passage, listenSegs, script };
})();

const Quiz = (() => {
  let activeKey = null;
  const detachKey = () => { if (activeKey) document.removeEventListener('keydown', activeKey); activeKey = null; };
  const bar = (label, c, t) => `<div class="bar-row"><div class="bar-l">${label}</div><div class="bar"><div style="width:${U.pct(c, t)}%" class="${U.pct(c, t) >= 70 ? 'good' : U.pct(c, t) >= 50 ? 'mid' : 'bad'}"></div></div><div class="bar-v">${c}/${t} (${U.pct(c, t)}%)</div></div>`;
  const typeBars = (byT) => Object.entries(byT).map(([t, v]) => bar(`${QTYPES[t].ko}`, v.c, v.t)).join('');
  const tally = (list) => { const byT = {}; list.forEach(r => { const t = r.q.type; byT[t] = byT[t] || { c: 0, t: 0 }; byT[t].t++; if (r.ok) byT[t].c++; }); return byT; };

  // 지문·스크립트 HTML (연습/오답 공용)
  const refBlock = (q, o = {}) => {
    if (!q.ref) return '';
    if (q.ref.kind === 'reading') return Ref.passage(Gen.byId(Gen.R, q.ref.id), { ev: o.ev, ko: o.ko });
    if (q.ref.kind === 'listen') return Ref.script(Gen.byId(Gen.L, q.ref.id));
    return '';
  };
  const wrongItem = (q, choice) => {
    const t = QTYPES[q.type] || {};
    let ctx = '';
    if (q.ref) ctx = `<details><summary>${q.ref.kind === 'listen' ? '스크립트 보기' : '지문 보기'}</summary>${refBlock(q, { ev: q.ref.ev, ko: true })}</details>`;
    return `<div class="witem">
      <div class="w-h"><span class="badge area-${t.area}">${t.ko}</span></div>
      <div class="w-q">${q.inst || ''}${q.prompt ? `<div class="qprompt sm">${q.prompt}</div>` : ''}</div>${ctx}
      <div class="w-a">${choice != null && choice >= 0 ? `<span class="ng-t">내 답: ${U.esc(q.opts[choice])}</span> → ` : choice === -1 ? '<span class="ng-t">무응답</span> → ' : ''}<span class="ok-t">정답: ${U.esc(q.opts[q.a])}</span></div>
      <div class="w-e">${q.exp || ''}</div></div>`;
  };

  // ---------- 연습 모드 ----------
  const run = (root, questions, opts = {}) => {
    TTS.stop();
    if (!questions.length) { root.innerHTML = `<div class="card"><h2>${U.esc(opts.title || '퀴즈')}</h2><p>출제할 문제가 없습니다.</p><a class="btn" href="#/">대시보드로</a></div>`; return; }
    const qs = questions.map(q => ({ ...q }));
    const res = []; let idx = 0, answered = false, plays = 0, showKo = false;
    const LETTER = ['A', 'B', 'C', 'D'];

    const refHTML = (q) => {
      if (!q.ref) return '';
      if (q.ref.kind === 'reading') return `<div class="qref"><div class="ref-tools"><label><input type="checkbox" id="koChk" ${showKo ? 'checked' : ''}> 번역 보기</label></div><div class="ref-body">${Ref.passage(Gen.byId(Gen.R, q.ref.id), { ko: showKo })}</div></div>`;
      return `<div class="qref listen"><div class="listen-box">
        <button class="btn primary big-play" id="playBtn">▶ 음성 재생</button><button class="btn ghost" id="stopBtn">■ 정지</button>
        ${!TTS.supported ? '<div class="warn-box">이 브라우저는 음성 합성을 지원하지 않습니다. 스크립트로 학습하세요.</div>' : ''}
        <details class="script-toggle"><summary>스크립트 보기 (정답 확인 후 권장)</summary>${Ref.script(Gen.byId(Gen.L, q.ref.id))}</details></div></div>`;
    };
    const playListen = (q) => {
      plays++; const pb = U.$('#playBtn', root); if (pb) pb.textContent = '🔊 재생 중…';
      TTS.play(Ref.listenSegs(Gen.byId(Gen.L, q.ref.id)), () => { const b = U.$('#playBtn', root); if (b) b.textContent = `▶ 다시 듣기 (${plays}회)`; });
    };
    const render = () => {
      const q = qs[idx]; answered = false; plays = 0; const t = QTYPES[q.type] || {};
      root.innerHTML = `<div class="quiz">
        <div class="qhead"><div class="qtitle">${U.esc(opts.title || '퀴즈')}${opts.review ? ' <span class="badge warn">복습</span>' : ''}</div>
          <div class="qmeta"><span class="badge area-${t.area}">${AREAS[t.area]} · ${t.ko}</span> ${q.d ? `<span class="badge">${U.stars(q.d)}</span>` : ''} <span class="qnum">${idx + 1} / ${qs.length}</span></div>
          <div class="progress"><div style="width:${idx / qs.length * 100}%"></div></div></div>
        <div class="qbody">${refHTML(q)}
          <div class="qmain"><div class="qinst">${q.inst || ''}</div>${q.prompt ? `<div class="qprompt">${q.prompt}</div>` : ''}
            <div class="opts ${q.wide ? 'wide' : ''}">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="n">${LETTER[i]}</span><span class="t">${U.esc(o)}</span></button>`).join('')}</div>
            <div class="feedback"></div>
            <div class="qnav"><button class="btn ghost" id="quitBtn">그만하기</button><button class="btn primary" id="nextBtn" disabled>${idx === qs.length - 1 ? '결과 보기' : '다음 ▶'}</button></div></div></div>
        <div class="kbd-hint">키보드: 1~4(또는 A~D) 선택 · Enter 다음 · Space 음성 재생</div></div>`;
      U.$$('.opt', root).forEach(b => b.onclick = () => choose(+b.dataset.i));
      U.$('#nextBtn', root).onclick = next;
      U.$('#quitBtn', root).onclick = () => { TTS.stop(); if (res.length) summary(); else location.hash = '#/'; };
      const ck = U.$('#koChk', root);
      if (ck) ck.onchange = () => { showKo = ck.checked; U.$('.ref-body', root).innerHTML = Ref.passage(Gen.byId(Gen.R, q.ref.id), { ko: showKo, ev: answered ? q.ref.ev : null }); };
      const pb = U.$('#playBtn', root);
      if (pb) { pb.onclick = () => playListen(q); U.$('#stopBtn', root).onclick = () => TTS.stop(); setTimeout(() => playListen(q), 400); }
    };
    const choose = (i) => {
      if (answered) return; answered = true;
      const q = qs[idx]; const ok = i === q.a;
      const msg = Store.record(q, ok, { review: opts.review }); res.push({ q, choice: i, ok });
      U.$$('.opt', root).forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('correct'); if (j === i && !ok) b.classList.add('wrong'); });
      U.$('.feedback', root).innerHTML = `<div class="fb ${ok ? 'ok' : 'ng'}"><div class="fb-h">${ok ? '⭕ 정답!' : `❌ 오답 — 정답은 ${LETTER[q.a]}`}</div><div class="fb-b">${q.exp || ''}</div>${msg ? `<div class="fb-m">${msg}</div>` : ''}</div>`;
      if (q.ref && q.ref.kind === 'reading') { U.$('.ref-body', root).innerHTML = Ref.passage(Gen.byId(Gen.R, q.ref.id), { ko: showKo, ev: q.ref.ev }); const e = U.$('.passage .ev', root); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      if (q.ref && q.ref.kind === 'listen') { const d = U.$('.script-toggle', root); if (d) d.open = true; }
      const nb = U.$('#nextBtn', root); nb.disabled = false; nb.focus();
    };
    const next = () => { TTS.stop(); if (idx < qs.length - 1) { idx++; render(); window.scrollTo(0, 0); } else summary(); };
    const summary = () => {
      TTS.stop(); detachKey();
      const c = res.filter(r => r.ok).length, wrong = res.filter(r => !r.ok), p = U.pct(c, res.length);
      if (opts.route) Store.completeRoute(opts.route);
      root.innerHTML = `<div class="card summary"><h2>${U.esc(opts.title || '퀴즈')} 결과</h2>
        <div class="score-big ${p >= 70 ? 'good' : p >= 50 ? 'mid' : 'bad'}">${c} / ${res.length} <small>(${p}%)</small></div>
        <p class="muted">${p >= 80 ? '훌륭합니다! 다음 단계로 넘어가세요.' : p >= 60 ? '좋아요. 틀린 문제를 한 번 더 확인하세요.' : '오답노트에 저장되었습니다. 해설을 읽고 다시 도전하세요.'}</p>
        <div class="type-bars">${typeBars(tally(res))}</div>
        <div class="btn-row">${wrong.length ? '<button class="btn primary" id="retryWrong">틀린 문제 다시 풀기</button>' : ''}<button class="btn" id="retryAll">처음부터 다시</button>${opts.again ? '<button class="btn" id="newSet">새 문제로 풀기</button>' : ''}<a class="btn ghost" href="#/">대시보드</a></div>
        ${wrong.length ? `<h3>틀린 문제 해설</h3><div class="wrong-list">${wrong.map(r => wrongItem(r.q, r.choice)).join('')}</div>` : ''}</div>`;
      const rw = U.$('#retryWrong', root); if (rw) rw.onclick = () => run(root, wrong.map(r => r.q), { ...opts, title: (opts.title || '') + ' (오답 재도전)', route: null });
      U.$('#retryAll', root).onclick = () => run(root, questions, opts);
      const ns = U.$('#newSet', root); if (ns) ns.onclick = () => run(root, opts.again(), opts);
    };
    const onKey = (e) => {
      if (!document.body.contains(root.querySelector('.quiz'))) { document.removeEventListener('keydown', onKey); return; }
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const q = qs[idx]; const k = e.key.toLowerCase(); let n = -1;
      if (/^[1-4]$/.test(k)) n = +k - 1; else if (/^[a-d]$/.test(k)) n = k.charCodeAt(0) - 97;
      if (n >= 0 && !answered && n < q.opts.length) choose(n);
      else if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
      else if (e.key === ' ' && q.ref && q.ref.kind === 'listen') { e.preventDefault(); playListen(q); }
    };
    detachKey(); activeKey = onKey; document.addEventListener('keydown', onKey); render();
  };

  // ---------- 모의시험 ----------
  const exam = (root, sections, meta) => {
    TTS.stop(); detachKey();
    let si = 0, qi = 0, timer = null, left = 0, started = 0;
    const LETTER = ['A', 'B', 'C', 'D'];
    const answers = sections.map(s => s.qs.map(() => -1));
    const plays = sections.map(s => s.qs.map(() => 0));
    const spent = sections.map(() => 0);
    const maxPlays = Store.get().settings.examPlays || 2;
    window.__cleanup = () => { clearInterval(timer); TTS.stop(); };

    const intro = () => {
      clearInterval(timer); TTS.stop(); const s = sections[si];
      root.innerHTML = `<div class="card exam-intro"><div class="muted">${meta.title} · 섹션 ${si + 1} / ${sections.length}</div><h2>${s.name}</h2>
        <p>문항 수: <b>${s.qs.length}</b> ${s.time ? `· 권장 제한 시간: <b>${Math.round(s.time / 60)}분</b>` : `· 시간 제한 없음 (음성 재생 문항당 최대 ${maxPlays}회)`}</p>
        <ul class="muted"><li>시험 중에는 정답·해설이 표시되지 않습니다.</li><li>문항 번호를 눌러 자유롭게 이동할 수 있고, 시간이 끝나면 자동 제출됩니다.</li>
        ${s.key === 'listening' ? '<li>청취 문제는 TTS(기계 음성)로 재생됩니다. 실제 시험 음성과 속도·억양이 다를 수 있습니다.</li>' : ''}</ul>
        <button class="btn primary big" id="startSec">시작하기</button></div>`;
      U.$('#startSec', root).onclick = startSec;
    };
    const startSec = () => {
      const s = sections[si]; qi = 0; started = Date.now();
      if (s.time) {
        left = s.time;
        timer = setInterval(() => {
          left--; const el = U.$('#timer', root); if (el) { el.textContent = U.fmtTime(left); el.classList.toggle('danger', left < 60); }
          if (left <= 0) { clearInterval(timer); U.toast('시간 종료! 자동 제출됩니다.'); submitSec(true); }
        }, 1000);
      }
      renderQ();
    };
    const examRef = (q) => {
      if (!q.ref) return '';
      if (q.ref.kind === 'reading') return `<div class="qref"><div class="ref-body">${Ref.passage(Gen.byId(Gen.R, q.ref.id), { ko: false })}</div></div>`;
      return `<div class="qref listen"><div class="listen-box"><button class="btn primary big-play" id="playBtn">▶ 재생 (${plays[si][qi]}/${maxPlays})</button></div></div>`;
    };
    const renderQ = () => {
      const s = sections[si], q = s.qs[qi], t = QTYPES[q.type], ans = answers[si];
      root.innerHTML = `<div class="quiz exam"><div class="qhead"><div class="qtitle">${s.name}</div>
        <div class="qmeta"><span class="badge area-${t.area}">${t.ko}</span> <span class="qnum">${qi + 1} / ${s.qs.length}</span> ${s.time ? `<span class="timer" id="timer">${U.fmtTime(left)}</span>` : ''}</div>
        <div class="palette">${s.qs.map((_, i) => `<button class="pal ${i === qi ? 'cur' : ''} ${ans[i] >= 0 ? 'done' : ''}" data-i="${i}">${i + 1}</button>`).join('')}</div></div>
        <div class="qbody">${examRef(q)}<div class="qmain"><div class="qinst">${q.inst || ''}</div>${q.prompt ? `<div class="qprompt">${q.prompt}</div>` : ''}
          <div class="opts ${q.wide ? 'wide' : ''}">${q.opts.map((o, i) => `<button class="opt ${ans[qi] === i ? 'sel' : ''}" data-i="${i}"><span class="n">${LETTER[i]}</span><span class="t">${U.esc(o)}</span></button>`).join('')}</div>
          <div class="qnav"><button class="btn" id="prevQ" ${qi === 0 ? 'disabled' : ''}>◀ 이전</button>${qi < s.qs.length - 1 ? '<button class="btn primary" id="nextQ">다음 ▶</button>' : '<button class="btn primary" id="subSec">섹션 제출</button>'}</div>
          <div class="muted sm">미응답: ${ans.filter(a => a < 0).length}문항</div></div></div></div>`;
      U.$$('.pal', root).forEach(b => b.onclick = () => { TTS.stop(); qi = +b.dataset.i; renderQ(); });
      U.$$('.opt', root).forEach(b => b.onclick = () => { ans[qi] = +b.dataset.i; U.$$('.opt', root).forEach(x => x.classList.toggle('sel', x === b)); U.$$('.pal', root)[qi].classList.add('done'); });
      U.$('#prevQ', root).onclick = () => { TTS.stop(); qi--; renderQ(); };
      const nx = U.$('#nextQ', root); if (nx) nx.onclick = () => { TTS.stop(); qi++; renderQ(); window.scrollTo(0, 0); };
      const sb = U.$('#subSec', root); if (sb) sb.onclick = () => submitSec(false);
      const pb = U.$('#playBtn', root);
      if (pb) pb.onclick = () => {
        if (plays[si][qi] >= maxPlays) { U.toast(`재생 횟수(${maxPlays}회)를 모두 사용했습니다.`); return; }
        plays[si][qi]++; pb.textContent = '🔊 재생 중…';
        TTS.play(Ref.listenSegs(Gen.byId(Gen.L, q.ref.id)), () => { const b = U.$('#playBtn', root); if (b) b.textContent = `▶ 재생 (${plays[si][qi]}/${maxPlays})`; });
      };
    };
    const submitSec = (auto) => {
      const un = answers[si].filter(a => a < 0).length;
      if (!auto && un && !confirm(`미응답 ${un}문항이 있습니다. 제출할까요?`)) return;
      clearInterval(timer); TTS.stop(); spent[si] = Math.round((Date.now() - started) / 1000); si++;
      if (si < sections.length) intro(); else finish();
    };
    const finish = () => {
      const all = [];
      sections.forEach((s, i) => s.qs.forEach((q, j) => all.push({ q, choice: answers[i][j], ok: answers[i][j] === q.a })));
      all.forEach(r => Store.record(r.q, r.ok));
      const grp = { grammar: { c: 0, t: 0 }, listening: { c: 0, t: 0 }, reading: { c: 0, t: 0 } };
      all.forEach(r => { const g = grp[QTYPES[r.q.type].area]; g.t++; if (r.ok) g.c++; });
      const sc = Object.fromEntries(Object.entries(grp).map(([k, v]) => [k, U.pct(v.c, v.t)]));
      const correct = all.filter(r => r.ok).length;
      const total = U.pct(correct, all.length);
      const m = { date: new Date().toISOString(), kind: meta.kind, sc, total, correct, count: all.length, byT: tally(all), spent };
      Store.addMock(m); Store.completeRoute('#/mock'); result(root, m, all);
    };
    intro();
  };

  const level = (p) => p >= 80 ? '상위권 (목표 달성 수준)' : p >= 65 ? '양호 — 약점만 보완하면 안정권' : p >= 50 ? '보통 — 기본기 보강 필요' : '기초 다지기 필요';
  const result = (root, m, all) => {
    const weakTypes = Object.entries(m.byT).map(([t, v]) => ({ t, acc: v.c / v.t, n: v.t })).sort((a, b) => a.acc - b.acc).slice(0, 3);
    const wrongs = all ? all.filter(r => !r.ok) : [];
    const secRow = (name, v) => `<div class="sec-score ${v < 50 ? 'fail' : ''}"><div>${name}</div><div class="v">${v}<small> / 100</small></div></div>`;
    root.innerHTML = `<div class="card summary"><h2>모의시험 결과 <span class="muted sm">${m.kind === 'full' ? '실전형' : '미니'} · ${new Date(m.date).toLocaleString('ko-KR')}</span></h2>
      <div class="pass-box ${m.total >= 65 ? 'pass' : 'fail'}"><div class="total">${m.total}<small> / 100</small></div><div class="verdict">${level(m.total)}</div>
        <div class="muted sm">정답 ${m.correct} / ${m.count} 문항 · 환산 점수는 정답률 기준 참고용이며 실제 G-TELP 점수와 다를 수 있습니다.</div></div>
      <div class="sec-scores">${secRow('Grammar<br><small>문법</small>', m.sc.grammar)}${secRow('Listening<br><small>청취</small>', m.sc.listening)}${secRow('Reading & Vocab<br><small>독해·어휘</small>', m.sc.reading)}</div>
      <h3>유형별 정답률</h3><div class="type-bars">${typeBars(m.byT)}</div>
      <div class="advice"><h3>📌 분석 & 추천</h3><ul>${weakTypes.map(w => `<li><b>${QTYPES[w.t].ko}</b> 정답률 ${Math.round(w.acc * 100)}% (${w.n}문항) → 해당 유형 집중 복습</li>`).join('')}</ul>
      <div class="btn-row"><a class="btn primary" href="#/run/weak">약점 집중 퀴즈</a><a class="btn" href="#/review">오답노트</a><a class="btn ghost" href="#/mock">모의시험 메뉴</a></div></div>
      ${wrongs.length ? `<h3>틀린 문제 (${wrongs.length})</h3><div class="wrong-list">${wrongs.map(r => wrongItem(r.q, r.choice)).join('')}</div>` : ''}</div>`;
  };
  return { run, exam, result, wrongItem, bar, detachKey };
})();
