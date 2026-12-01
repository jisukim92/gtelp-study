// 문제 유형 정의 · 문제 생성기 · 학습 프리셋 · 모의시험 구성
const AREAS = { grammar: '문법', listening: '청취', reading: '독해·어휘' };
const QTYPES = {};
Object.entries(DATA.topics).forEach(([k, ko]) => { QTYPES['g-' + k] = { area: 'grammar', label: ko, ko }; });
Object.assign(QTYPES, {
  vmean: { area: 'reading', label: '단어 뜻', ko: '단어 뜻' },
  vctx: { area: 'reading', label: '문맥 어휘', ko: '문맥 어휘' },
  vsyn: { area: 'reading', label: '유의어', ko: '유의어(독해 어휘)' },
  rmain: { area: 'reading', label: '주제·요지', ko: '주제·요지' },
  rpurpose: { area: 'reading', label: '글의 목적', ko: '글의 목적' },
  rdetail: { area: 'reading', label: '세부 정보', ko: '세부 정보' },
  rinfer: { area: 'reading', label: '추론', ko: '추론' },
  rvocab: { area: 'reading', label: '지문 속 어휘', ko: '지문 속 어휘' },
  lp1: { area: 'listening', label: 'Part 1', ko: '짧은 대화' },
  lp2: { area: 'listening', label: 'Part 2', ko: '긴 대화' },
  lp3: { area: 'listening', label: 'Part 3', ko: '안내방송·담화' },
});
const RKIND = { main: 'rmain', purpose: 'rpurpose', detail: 'rdetail', infer: 'rinfer', vocab: 'rvocab' };

const Gen = (() => {
  const V = DATA.vocabRaw.map(([w, p, m, ex, ek, d, syn]) => ({ w, p, m, ex, ek, d, syn }));
  const G = DATA.grammarRaw.map(([topic, q, o, exp, d], i) => ({ id: i, topic, q, o, exp, d }));
  const R = DATA.reading;
  const L = DATA.listening;
  const byId = (arr, id) => arr.find(x => x.id === id);
  const blank = '<span class="blank">______</span>';

  // 선택지 섞기 (정답 인덱스 유지). 정답을 첫 번째로 두면 자동으로 섞임
  const fin = (q) => {
    const pairs = q.opts.map((t, i) => ({ t, c: i === q.a }));
    const sh = q.noShuffle ? pairs : U.shuffle(pairs);
    q.opts = sh.map(p => p.t); q.a = sh.findIndex(p => p.c); delete q.noShuffle; return q;
  };
  const uniq = (a) => [...new Set(a)];
  const esc = U.esc;
  const filt = (arr, f = {}) => arr.filter(x => !f.d || +f.d === 0 || x.d === +f.d);

  // 문법
  const gramQ = (g) => fin({
    id: `g-${g.id}`, type: 'g-' + g.topic, d: g.d,
    inst: 'Choose the best answer to complete the sentence.',
    prompt: esc(g.q).replace('____', blank), opts: [g.o[0], ...g.o.slice(1)], a: 0,
    exp: `<b>${esc(g.o[0])}</b> — ${g.exp}<br><span class="muted">완성: ${esc(g.q.replace('____', g.o[0]))}</span>`,
  });
  // 어휘
  const vmeanQ = (v) => {
    // 같은 품사 우선, 부족하면 다른 품사로 보충
    const dis = uniq([...U.shuffle(V.filter(x => x.p === v.p && x.m !== v.m)), ...U.shuffle(V.filter(x => x.p !== v.p))].map(x => x.m)).slice(0, 3);
    return fin({
      id: `vm-${v.w}`, type: 'vmean', d: v.d, inst: '단어의 뜻으로 알맞은 것을 고르세요.',
      prompt: `<span class="big">${esc(v.w)}</span> <span class="muted">(${v.p})</span>`, opts: [v.m, ...dis], a: 0,
      exp: `<b>${esc(v.w)}</b> — ${v.m}<br>${esc(v.ex)}<br><span class="ko">${v.ek}</span>`,
    });
  };
  const vctxQ = (v) => {
    const hit = v.ex.match(new RegExp('\\b' + v.w + '(s|es|ed|d|ing)?\\b', 'i'));
    // 활용형이 다르면 오답과 형태가 어긋나므로 원형 그대로 쓰인 경우만 출제
    if (!hit || hit[0].toLowerCase() !== v.w.toLowerCase()) return null;
    const dis = uniq(U.shuffle(V.filter(x => x.p === v.p && x.w !== v.w && !v.ex.toLowerCase().includes(x.w))).map(x => x.w)).slice(0, 3);
    if (dis.length < 3) return null; // 같은 품사 오답이 부족하면 출제하지 않음
    return fin({
      id: `vc-${v.w}`, type: 'vctx', d: v.d, inst: 'Choose the word that best completes the sentence.',
      prompt: esc(v.ex).replace(new RegExp('\\b' + v.w + '\\b', 'i'), blank), opts: [v.w, ...dis], a: 0,
      exp: `<b>${esc(v.w)}</b> — ${v.m}<br>${esc(v.ex)}<br><span class="ko">${v.ek}</span>`,
    });
  };
  const vsynQ = (s, i) => fin({
    id: `vs-${i}`, type: 'vsyn', d: 2, inst: 'The word in bold is closest in meaning to ____.',
    prompt: esc(s[0]).replace(/\[\[(.+?)\]\]/, '<b><u>$1</u></b>'), opts: [s[1], ...s[2]], a: 0,
    exp: esc(s[3]),
  });
  // 독해
  const readingQs = (p) => p.qs.map((x, i) => fin({
    id: `r-${p.id}-${i}`, type: RKIND[x.k], d: p.d, inst: x.q, prompt: '',
    ref: { kind: 'reading', id: p.id, ev: x.ev }, opts: x.o.slice(), a: x.a, wide: true, noShuffle: true,
    exp: x.exp,
  }));
  // 청취 (선택지는 지문대로 고정)
  const listenQ = (l) => fin({
    id: `l-${l.id}`, type: 'lp' + l.part, d: l.d, inst: l.q, prompt: '',
    ref: { kind: 'listen', id: l.id }, opts: l.o.slice(), a: l.a, wide: true, noShuffle: true, exp: l.exp,
  });

  const pools = {
    gram: (f, topics) => filt(G.filter(g => !topics || topics.includes(g.topic)), f).map(gramQ),
    vmean: (f) => filt(V, f).map(vmeanQ),
    vctx: (f) => filt(V, f).map(vctxQ).filter(Boolean),
    vsyn: () => DATA.synonymRaw.map(vsynQ),
    read: (f) => filt(R, f).flatMap(readingQs),
    listen: (part) => L.filter(l => !part || l.part === part).map(listenQ),
  };
  const takeG = (n, topics, f) => U.sample(pools.gram(f, topics), n);
  const takeVocab = (n) => U.sample([...pools.vmean({}), ...pools.vctx({}), ...pools.vsyn()], n);
  const takePassages = (n, f = {}) => U.sample(filt(R, f), n).flatMap(readingQs);

  // 약점 집중
  const weak = () => {
    const st = Store.get().stats;
    const scored = Object.keys(QTYPES).map(t => ({ t, s: st[t] })).filter(x => x.s && x.s.t >= 3).map(x => ({ t: x.t, acc: x.s.c / x.s.t })).sort((a, b) => a.acc - b.acc);
    const types = scored.filter(x => x.acc < 0.85).slice(0, 4).map(x => x.t);
    ['g-tense', 'g-perfect', 'g-prep', 'rdetail'].forEach(t => { if (types.length < 4 && !types.includes(t)) types.push(t); });
    const all = [...pools.gram({}), ...pools.read({}),...pools.listen(), ...pools.vsyn()];
    const qs = [];
    types.forEach(t => qs.push(...U.sample(all.filter(q => q.type === t), 4)));
    const due = Store.dueList().slice(0, 5).map(w => w.q);
    return { qs: [...due, ...qs].filter((q, i, a) => a.findIndex(x => x.id === q.id) === i), types };
  };

  const gp = (title, topics, n = 15) => ({ title, make: () => takeG(n, topics) });
  const PRESETS = {
    diag: { title: '진단 테스트', make: () => [...takeG(4, null, { d: 2 }), ...takeG(4, null, { d: 3 }), ...takePassages(1, { d: 2 }).slice(0, 3), ...U.sample(pools.listen(1), 2)] },
    'g-tense': gp('시제·완료시제 퀴즈', ['tense', 'perfect'], 13),
    'g-aux-passive': gp('조동사·수동태 퀴즈', ['aux', 'passive'], 13),
    'g-verbal-part': gp('부정사·동명사·분사 퀴즈', ['verbal', 'part'], 14),
    'g-comp-prep': gp('비교·전치사 퀴즈', ['comp', 'prep'], 13),
    'g-conj-rel': gp('접속사·관계사 퀴즈', ['conj', 'rel'], 14),
    'g-cond-agree': gp('가정법·수일치·도치 퀴즈', ['cond', 'agree'], 14),
    grammar: { title: '문법 종합 퀴즈', make: () => takeG(26) },
    vocab: { title: '어휘 퀴즈', make: () => takeVocab(25) },
    synonym: { title: '유의어(독해 어휘) 퀴즈', make: () => U.shuffle(pools.vsyn()) },
    'listen-1': { title: '청취 Part 1: 짧은 대화', make: () => pools.listen(1) },
    'listen-2': { title: '청취 Part 2: 긴 대화', make: () => pools.listen(2) },
    'listen-3': { title: '청취 Part 3: 안내방송·담화', make: () => pools.listen(3) },
    'read-mid': { title: '독해 (공지·이메일·보고서)', make: () => pools.read({}).filter(q => ['r2', 'r4', 'r6'].includes(q.ref.id)) },
    'read-hard': { title: '독해 (기사)', make: () => pools.read({}).filter(q => ['r1', 'r3', 'r5'].includes(q.ref.id)) },
    weak: { title: '약점 집중 퀴즈', make: () => weak().qs },
  };

  // 모의시험: full(설정 문항 수) / mini
  const mock = (kind) => {
    const c = CONFIG[kind];
    const vocabN = Math.round(c.reading * 0.3);
    let rq = []; const ps = U.shuffle(R);
    for (const p of ps) { if (rq.length >= c.reading - vocabN) break; rq.push(...readingQs(p)); }
    rq = rq.slice(0, c.reading - vocabN);
    const reading = [...rq, ...U.sample([...pools.vctx({}), ...pools.vsyn()], c.reading - rq.length)];
    const n1 = Math.round(c.listening * 0.4), n2 = Math.round(c.listening * 0.3), n3 = c.listening - n1 - n2;
    const listen = [...U.sample(pools.listen(1), n1), ...U.sample(pools.listen(2), n2), ...U.sample(pools.listen(3), n3)];
    return [
      { key: 'grammar', name: '문법 (Grammar)', time: CONFIG.secMinutes.grammar * (kind === 'full' ? 60 : 30), qs: takeG(c.grammar) },
      { key: 'listening', name: '청취 (Listening)', time: 0, qs: listen },
      { key: 'reading', name: '독해·어휘 (Reading & Vocabulary)', time: CONFIG.secMinutes.reading * (kind === 'full' ? 60 : 30), qs: reading },
    ];
  };
  return { V, G, R, L, byId, pools, PRESETS, mock, weak, readingQs };
})();
