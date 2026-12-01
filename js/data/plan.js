// 7일 학습 플랜(Level 2) — route는 해당 과제를 끝내면 자동 체크되는 경로
window.DATA = window.DATA || {};
DATA.plan = [
 { day:1, title:'진단 + 시제·완료시제', tasks:[
   { t:'진단 테스트 (문법·독해·청취 혼합 13문항)', route:'#/run/diag' },
   { t:'문법 노트: 시제·완료시제 읽기', route:'#/grammar' },
   { t:'시제·완료시제 퀴즈', route:'#/run/g-tense' } ] },
 { day:2, title:'조동사·수동태', tasks:[
   { t:'문법 퀴즈: 조동사·수동태', route:'#/run/g-aux-passive' },
   { t:'어휘 단어장 30개 + 어휘 퀴즈', route:'#/run/vocab' },
   { t:'청취 Part 1 (짧은 대화)', route:'#/run/listen-1' } ] },
 { day:3, title:'부정사·동명사·분사', tasks:[
   { t:'문법 퀴즈: 부정사·동명사·분사', route:'#/run/g-verbal-part' },
   { t:'독해: 공지·이메일·보고서 지문', route:'#/run/read-mid' },
   { t:'유의어(독해 어휘) 퀴즈', route:'#/run/synonym' } ] },
 { day:4, title:'비교·전치사·접속사', tasks:[
   { t:'문법 퀴즈: 비교·전치사', route:'#/run/g-comp-prep' },
   { t:'문법 퀴즈: 접속사·관계사', route:'#/run/g-conj-rel' },
   { t:'청취 Part 2 (긴 대화)', route:'#/run/listen-2' } ] },
 { day:5, title:'가정법·수일치·도치', tasks:[
   { t:'문법 퀴즈: 가정법·수일치·도치', route:'#/run/g-cond-agree' },
   { t:'문법 종합 26문제', route:'#/run/grammar' },
   { t:'청취 Part 3 (안내방송·담화)', route:'#/run/listen-3' } ] },
 { day:6, title:'독해·어휘 집중', tasks:[
   { t:'독해: 기사 지문 풀기', route:'#/run/read-hard' },
   { t:'어휘 퀴즈 복습', route:'#/run/vocab' },
   { t:'약점 집중 퀴즈', route:'#/run/weak' } ] },
 { day:7, title:'실전 모의고사', tasks:[
   { t:'실전 모의시험 (약 90분)', route:'#/mock' },
   { t:'오답노트 복습', route:'#/review' },
   { t:'약점 집중 퀴즈', route:'#/run/weak' } ] },
];
