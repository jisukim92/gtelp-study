// 학습 기록 저장소 (localStorage) — 오답노트는 라이트너 방식 간격 반복
const Store = (() => {
  const KEY = 'gtelp-level2-v1';
  const MIN = 60000, DAY = 86400000;
  const INTERVALS = [10 * MIN, 1 * DAY, 2 * DAY, 4 * DAY];
  const MASTER_BOX = 4;
  const defaults = () => ({
    settings: { rate: 0.9, voice: '', showKo: false, examPlays: 2 },
    stats: {}, wrong: {}, history: {}, plan: { start: null, done: {} }, mocks: [], known: {}, reading: {},
  });
  let s;
  const load = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null'); const d = defaults();
      s = raw ? { ...d, ...raw, settings: { ...d.settings, ...(raw.settings || {}) }, plan: { ...d.plan, ...(raw.plan || {}) } } : d;
    } catch (e) { s = defaults(); }
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { console.warn(e); } };
  load();
  const get = () => s;
  const slim = (q) => ({ id: q.id, type: q.type, inst: q.inst, prompt: q.prompt, opts: q.opts, a: q.a, exp: q.exp, ref: q.ref, d: q.d });

  const record = (q, ok, opts = {}) => {
    s.stats[q.type] = s.stats[q.type] || { c: 0, t: 0 };
    s.stats[q.type].t++; if (ok) s.stats[q.type].c++;
    const dk = U.dayKey(); s.history[dk] = s.history[dk] || { c: 0, t: 0 };
    s.history[dk].t++; if (ok) s.history[dk].c++;
    const now = Date.now(); let msg = ''; const w = s.wrong[q.id];
    if (!ok) {
      const e = w || { n: 0 };
      e.q = slim(q); e.box = 0; e.n = (e.n || 0) + 1; e.due = now + INTERVALS[0]; e.last = now; e.mastered = false;
      s.wrong[q.id] = e; msg = '오답노트에 저장 (10분 뒤 복습)';
    } else if (w && !w.mastered && (now >= w.due - 60000 || opts.review)) {
      w.box = Math.min(w.box + 1, MASTER_BOX);
      if (w.box >= MASTER_BOX) { w.mastered = true; msg = '🎉 이 문제를 완전히 익혔습니다!'; }
      else { w.due = now + INTERVALS[w.box]; msg = `복습 단계 ${w.box}/${MASTER_BOX - 1} → 다음 복습: ${w.box === 1 ? '내일' : INTERVALS[w.box] / DAY + '일 후'}`; }
    }
    save(); return msg;
  };
  const dueList = () => { const now = Date.now(); return Object.values(s.wrong).filter(w => !w.mastered && w.due <= now).sort((a, b) => a.due - b.due); };
  const activeWrong = () => Object.values(s.wrong).filter(w => !w.mastered);
  const removeWrong = (id) => { delete s.wrong[id]; save(); };
  const areaStats = () => {
    const out = {};
    Object.entries(s.stats).forEach(([t, v]) => { const a = (QTYPES[t] || {}).area; if (!a) return; out[a] = out[a] || { c: 0, t: 0 }; out[a].c += v.c; out[a].t += v.t; });
    return out;
  };
  const today = () => s.history[U.dayKey()] || { c: 0, t: 0 };
  const streak = () => { let n = 0; const d = new Date(); if (!s.history[U.dayKey(d)]) d.setDate(d.getDate() - 1); while (s.history[U.dayKey(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
  const planDay = () => s.plan.start ? Math.min(7, Math.max(1, U.daysBetween(s.plan.start, U.dayKey()) + 1)) : 0;
  const startPlan = () => { s.plan = { start: U.dayKey(), done: {} }; save(); };
  const resetPlan = () => { s.plan = { start: null, done: {} }; save(); };
  const toggleTask = (k) => { s.plan.done[k] = !s.plan.done[k]; save(); };
  const completeRoute = (route) => {
    const cur = planDay(); if (!cur) return; let marked = false;
    DATA.plan.forEach(day => { if (day.day > cur) return; day.tasks.forEach((t, i) => { const k = `d${day.day}-${i}`; if (t.route === route && !s.plan.done[k] && !marked) { s.plan.done[k] = true; marked = true; } }); });
    if (marked) save();
  };
  const addMock = (m) => { s.mocks.push(m); save(); };
  const setSetting = (k, v) => { s.settings[k] = v; save(); };
  const toggleKnown = (w) => { s.known[w] = !s.known[w]; save(); return s.known[w]; };
  const exportData = () => JSON.stringify(s, null, 1);
  const importData = (txt) => { const o = JSON.parse(txt); localStorage.setItem(KEY, JSON.stringify(o)); load(); };
  const reset = () => { localStorage.removeItem(KEY); load(); };
  return { get, save, record, dueList, activeWrong, removeWrong, areaStats, today, streak, planDay, startPlan, resetPlan, toggleTask, completeRoute, addMock, setSetting, toggleKnown, exportData, importData, reset };
})();
