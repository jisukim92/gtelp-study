// 공통 유틸 + 영어 TTS
const U = (() => {
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dayKey = (d = new Date()) => { const z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
  const fmtTime = (sec) => { sec = Math.max(0, Math.round(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
  const pct = (c, t) => t ? Math.round(c / t * 100) : 0;
  const stars = (d) => '★'.repeat(d) + '☆'.repeat(3 - d);
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const toast = (msg) => {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2200);
  };
  return { shuffle, sample, pick, esc, dayKey, daysBetween, fmtTime, pct, stars, $, $$, toast };
})();

// 영어 음성 (Web Speech API)
const TTS = (() => {
  const supported = 'speechSynthesis' in window;
  let voices = { M: null, F: null, N: null }, queue = [], playing = false, token = 0;
  const enVoices = () => supported ? speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : [];
  const pickVoices = () => {
    if (!supported) return;
    const vs = enVoices(); const pref = Store.get().settings.voice;
    const us = vs.filter(v => /en[-_]US/i.test(v.lang));
    const base = vs.find(v => v.name === pref) || us.find(v => /Google/.test(v.name)) || us[0] || vs[0] || null;
    const female = us.find(v => /(Zira|Samantha|Jenny|Aria|Female)/i.test(v.name));
    const male = us.find(v => /(David|Mark|Guy|Alex|Male)/i.test(v.name));
    voices = { N: base, F: female || base, M: male || base };
  };
  if (supported) { speechSynthesis.onvoiceschanged = pickVoices; setTimeout(pickVoices, 100); }
  const stop = () => { token++; queue = []; playing = false; if (supported) speechSynthesis.cancel(); };
  // segs: [{text, sp, gap}] 순서대로 재생
  const play = (segs, onend) => {
    if (!supported) { U.toast('이 브라우저는 음성 합성을 지원하지 않습니다.'); onend && onend(); return; }
    stop(); if (!voices.N) pickVoices();
    const rate = Store.get().settings.rate || 0.9, my = token;
    segs.forEach(s => { queue.push({ text: s.text, sp: s.sp || 'N' }); if (s.gap) queue.push({ pause: s.gap }); });
    playing = true;
    const next = () => {
      if (my !== token || !playing) return;
      const it = queue.shift();
      if (!it) { playing = false; onend && onend(); return; }
      if (it.pause) { setTimeout(next, it.pause); return; }
      const u = new SpeechSynthesisUtterance(it.text);
      u.lang = 'en-US'; u.rate = rate;
      const v = voices[it.sp] || voices.N; if (v) u.voice = v;
      // 음성이 하나뿐일 때를 대비해 피치로 화자 구분
      if (voices.M === voices.F) u.pitch = it.sp === 'M' ? 0.7 : it.sp === 'F' ? 1.3 : 1;
      u.onend = () => setTimeout(next, 200); u.onerror = () => setTimeout(next, 50);
      speechSynthesis.speak(u);
    };
    next();
  };
  const say = (text) => play([{ text }]);
  return { play, say, stop, enVoices, pickVoices, get supported() { return supported; } };
})();
