// 문법(Level 2): [토픽, 문장(____ = 빈칸), [정답, 오답1, 오답2, 오답3], 해설, 난이도1-3]
window.DATA = window.DATA || {};
DATA.topics = {
  tense: '시제·진행', perfect: '완료시제', aux: '조동사', passive: '수동태', verbal: '부정사·동명사',
  part: '분사·분사구문', comp: '비교 구문', prep: '전치사', conj: '접속사·연결어', rel: '관계사', cond: '가정법·조건', agree: '수일치·도치',
};
DATA.grammarRaw = [
// tense
['tense','By the time we arrived, the movie ____.',['had already started','has already started','already starts','was already starting'],'도착한 시점(과거)보다 먼저 시작 → 과거완료.',2],
['tense','I ____ for the bus for 30 minutes when it finally came.',['had been waiting','have waited','was wait','am waiting'],'과거 시점까지 계속된 동작 → 과거완료진행.',3],
['tense','Next year, she ____ in this company for ten years.',['will have worked','has worked','will work','worked'],'미래 시점까지의 기간 → 미래완료.',3],
['tense','Don\'t call me at 8. I ____ dinner with my clients then.',['will be having','will have','have had','had'],'미래의 특정 시점에 진행 중 → 미래진행.',3],
['tense','The meeting ____ at 9 a.m. tomorrow, so don\'t be late.',['starts','started','has started','is started'],'공식 일정은 현재형으로 미래 표현.',2],
['tense','While I ____ the report, the power went out.',['was typing','typed','have typed','am typing'],'while + 과거진행, 중간에 일어난 일은 과거.',2],
['tense','I will call you as soon as I ____ at the hotel.',['arrive','will arrive','arrived','am arriving to'],'시간 부사절은 현재형으로 미래를 나타낸다.',2],
// perfect
['perfect','She ____ in this city since she graduated.',['has lived','lived','had lived','is living'],'since + 과거 시점 → 현재완료.',2],
['perfect','I ____ him yesterday, so I know he is back.',['saw','have seen','had seen','see'],'yesterday 같은 명확한 과거 시점은 현재완료와 쓰지 않는다.',2],
['perfect','Scientists ____ working on this vaccine for years, and they are close to success.',['have been','were','had','are'],'기간 + 지금도 계속 → 현재완료진행 have been -ing.',3],
['perfect','If you ____ the report by Friday, you can take the weekend off.',['have finished','finish to','will finish','had finishing'],'조건절에서 완료를 나타낼 때 현재완료 가능.',3],
['perfect','Mr. Han ____ for three companies so far.',['has worked','worked','works','had worked'],'so far → 현재완료.',2],
['perfect','By next June, the company ____ its new headquarters.',['will have built','will build','has built','is building'],'미래 시점까지 완료 → 미래완료.',3],
// aux
['aux','You ____ have told me earlier. Now it is too late.',['should','must','may','will'],'should have p.p. = ~했어야 했는데(하지 않았다).',2],
['aux','The streets are wet. It ____ last night.',['must have rained','should rain','can rain','would rain'],'과거에 대한 강한 추측 → must have p.p.',3],
['aux','He ____ be at the office. I just saw him at the airport.',['can\'t','must','should','need'],'~일 리가 없다 → can\'t.',3],
['aux','I suggest that he ____ a doctor right away.',['see','sees','saw','will see'],'제안·요구 동사 + that절은 (should) + 동사원형.',3],
['aux','We ____ hurry; the train doesn\'t leave for another hour.',['needn\'t','mustn\'t','can\'t','shouldn\'t'],'needn\'t = ~할 필요가 없다.',2],
['aux','You had better ____ your seat belt.',['fasten','to fasten','fastening','fastened'],'had better + 동사원형.',2],
['aux','She ____ have left already; her coat is gone.',['may','shall to','is to','used'],'may have p.p. = ~했을지도 모른다.',3],
// passive
['passive','The new bridge ____ by the end of next year.',['will be completed','will complete','is completing','has completed'],'다리는 "완공되는" 대상 + 미래 → will be p.p.',2],
['passive','The documents ____ at the moment.',['are being checked','are checking','have checked','were check'],'진행 수동 am/is/are being p.p.',3],
['passive','He is said ____ the best chef in the city.',['to be','being','be','to being'],'be said to + 동사원형.',3],
['passive','The suspect ____ by the police for two hours so far.',['has been questioned','has questioned','was questioning','is questioned'],'완료 수동 has been p.p.',3],
['passive','English ____ in many countries around the world.',['is spoken','speaks','is speaking','spoke'],'일반적 사실의 수동.',1],
['passive','I was made ____ the entire room by my boss.',['to clean','clean','cleaning','cleaned'],'make의 수동태에서는 to부정사를 쓴다.',3],
// verbal
['verbal','She suggested ____ the meeting until next week.',['postponing','to postpone','postpone','to postponing'],'suggest + 동명사.',2],
['verbal','I regret ____ you that your application was rejected.',['to tell','telling','tell','told'],'regret to V = 유감스럽지만 ~하다.',3],
['verbal','He can\'t remember ____ the door, so he went back to check.',['locking','to lock','lock','lock to'],'remember -ing = (이미) ~했던 것을 기억하다 / remember to V = 잊지 않고 ~하다.',3],
['verbal','The manager had the assistant ____ the files.',['organize','to organize','organizing','organized by'],'사역동사 have + 목적어 + 동사원형.',3],
['verbal','This machine is easy ____.',['to use','using','used','for using'],'easy + to부정사 (형용사 한정).',2],
['verbal','I am not used to ____ up so early.',['getting','get','got','be getting'],'be used to + 동명사 (~에 익숙하다).',3],
['verbal','She was too tired ____ the heavy bag.',['to carry','carrying','carried','for carry'],'too ~ to V = 너무 ~해서 ~할 수 없다.',2],
['verbal','He denied ____ the money from the company.',['taking','to take','take','having take'],'deny + 동명사.',3],
// part
['part','____ in a hurry, he forgot his wallet.',['Leaving','Left','To leave','Leave'],'분사구문: 능동 의미(그가 떠남) → -ing.',3],
['part','The man ____ at the door is my uncle.',['standing','stands','stood','is stood'],'현재분사의 후치 수식.',2],
['part','The window ____ by the storm has been repaired.',['broken','breaking','broke','to break'],'과거분사의 후치 수식(수동).',2],
['part','____ the instructions carefully, you can assemble it easily.',['Following','Followed','Follow','To following'],'조건의 분사구문, 주어(you)가 직접 행하므로 -ing.',3],
['part','The movie was so ____ that I fell asleep.',['boring','bored','bore','bores'],'감정을 유발하는 대상(영화) → -ing형 형용사.',2],
['part','I was ____ by the long speech.',['bored','boring','bore','to bore'],'사람이 감정을 느낌 → -ed형.',2],
// comp
['comp','The new model is ____ more expensive than the old one.',['much','very','so','too'],'비교급 강조는 much/far/even/still (very 불가).',2],
['comp','This is ____ the most interesting book I have ever read.',['by far','far than','more','very'],'최상급 강조 by far.',3],
['comp','The harder you work, ____ you will get.',['the more money','more money than','the most money','money more'],'the + 비교급, the + 비교급.',3],
['comp','Her English is as good as ____.',['mine','me','my','I am'],'as ~ as 뒤 소유대명사 mine (= my English).',2],
['comp','Of the two options, the second one is ____.',['better','best','the best','more good'],'둘 중 → 비교급.',2],
['comp','Sales this year are three times ____ last year.',['as high as','higher','more than as','the highest'],'배수 + as 원급 as.',3],
// prep
['prep','He was absent from school ____ illness.',['because of','because','despite','although'],'뒤가 명사(illness) → because of.',2],
['prep','____ the heavy rain, the game was not canceled.',['Despite','Although','Because','However'],'뒤가 명사구 → despite.',2],
['prep','The manager is responsible ____ the entire project.',['for','to','of','at'],'responsible for ~.',2],
['prep','She is famous ____ her beautiful voice.',['for','as','with','by'],'famous for = ~로 유명하다 / famous as = ~로서 유명하다.',2],
['prep','Please submit your application ____ Friday at the latest.',['by','until','during','at'],'기한(늦어도) → by.',2],
['prep','We stayed in a hotel ____ the sea.',['overlooking','overlooked','to overlook','overlook'],'분사 수식 "바다를 내려다보는".',3],
['prep','The company will merge ____ its rival next month.',['with','to','at','of'],'merge with ~.',3],
// conj
['conj','____ he studied hard, he failed the exam.',['Although','Because','Since','So'],'양보: ~임에도 불구하고.',2],
['conj','Take an umbrella ____ it rains.',['in case','so that','even if','unless'],'in case = 혹시 ~할지 모르니.',3],
['conj','You won\'t pass the test ____ you study harder.',['unless','if','because','while'],'unless = if ... not.',2],
['conj','She works hard, ____ her sister is lazy.',['whereas','because','so that','unless'],'대조 whereas.',3],
['conj','He spoke slowly ____ everyone could understand.',['so that','so','because of','in spite of'],'목적 so that + 절.',3],
['conj','The flight was delayed. ____, we arrived on time.',['Nevertheless','Therefore','Moreover','For example'],'역접의 연결어 nevertheless.',3],
['conj','Not only ____ the exam but he also got the best score.',['did he pass','he passed','passed he','he did pass'],'Not only가 문두에 오면 도치.',3],
// rel
['rel','The woman ____ car was stolen called the police.',['whose','who','which','whom'],'소유 관계 whose.',2],
['rel','This is the house ____ I grew up.',['where','which','who','what'],'장소 선행사 + 관계부사.',2],
['rel','He gave me a book, ____ I haven\'t read yet.',['which','that','what','who'],'계속적 용법에는 that을 쓰지 않는다.',3],
['rel','Everything ____ he said was true.',['that','which','what','who'],'all/everything 뒤 관계대명사는 that.',3],
['rel','The reason ____ she left is still unknown.',['why','where','what','how'],'reason + why.',2],
['rel','I don\'t understand ____ you are trying to say.',['what','that','which','who'],'what = the thing which (선행사 없음).',3],
['rel','The people with ____ I work are very kind.',['whom','who','that','which'],'전치사 + 관계대명사는 whom/which.',3],
// cond
['cond','If I ____ you, I would accept the offer.',['were','am','was being','will be'],'가정법 과거 If + were.',2],
['cond','If she had studied harder, she ____ the exam.',['would have passed','would pass','will pass','had passed'],'가정법 과거완료 → would have p.p.',3],
['cond','I wish I ____ more time to travel.',['had','have','will have','would have'],'wish + 과거형 = 현재 사실의 반대 소망.',3],
['cond','____ I known the truth, I would have acted differently.',['Had','If','Have','Should'],'if 생략 도치: Had + 주어 + p.p.',3],
['cond','If it rains tomorrow, the picnic ____ canceled.',['will be','would be','would have been','is being'],'가능성 있는 미래 조건 → will.',1],
['cond','He talks as if he ____ everything.',['knew','knows to','known','will know'],'as if + 가정법 과거(사실과 다름).',3],
['cond','Without your help, I ____ the project on time.',['couldn\'t have finished','can\'t finish','didn\'t finish','won\'t have finished'],'Without ~ = If it had not been for ~ → could not have p.p.',3],
// agree
['agree','The number of students ____ increasing every year.',['is','are','have been','were being'],'the number of → 단수.',3],
['agree','A number of students ____ absent today.',['are','is','was','has been'],'a number of → 복수.',3],
['agree','Neither the teacher nor the students ____ ready.',['were','was','is','has been'],'neither A nor B → B에 일치.',3],
['agree','Each of the employees ____ a separate desk.',['has','have','are having','having'],'each of → 단수.',2],
['agree','Rarely ____ such a beautiful sunset.',['have I seen','I have seen','I saw','seen I'],'부정어구 문두 → 도치.',3],
['agree','Economics ____ a difficult subject for many students.',['is','are','were','have been'],'학문명 -ics는 단수.',2],
['agree','The books on the table ____ mine.',['are','is','was','be'],'주어는 books(복수).',1],
];
DATA.notes = [
 { k:'tense', t:'시제·진행 (미래·과거 완료 포함)', body:`<ul>
<li><b>과거완료</b> had p.p.: 과거 기준 시점보다 <u>앞선</u> 일 / <b>과거완료진행</b> had been -ing</li>
<li><b>미래완료</b> will have p.p.: 미래 시점까지 완료·계속 / <b>미래진행</b> will be -ing</li>
<li>시간·조건 부사절(when, as soon as, if, before…)은 <b>현재형</b>으로 미래를 대신</li>
<li>공식 일정·시간표는 현재형 (The train leaves at 7.)</li></ul>` },
 { k:'perfect', t:'완료시제', body:`<ul>
<li>현재완료: 경험·완료·계속·결과. <b>for/since/so far/yet/already/ever</b> 와 함께</li>
<li>현재완료진행 have been -ing: 과거부터 지금까지 <u>계속 진행 중</u>인 동작 강조</li>
<li>⚠ yesterday / last year / ago / in 2019 처럼 <b>명확한 과거 시점 + 현재완료 불가</b></li></ul>` },
 { k:'aux', t:'조동사', body:`<ul>
<li><b>should have p.p.</b> ~했어야 했는데 (후회·비난) / <b>shouldn't have p.p.</b> ~하지 말았어야</li>
<li><b>must have p.p.</b> ~했음에 틀림없다 / <b>can't have p.p.</b> ~했을 리 없다 / <b>may/might have p.p.</b> ~했을지도</li>
<li>제안·요구·주장·명령 동사(suggest, insist, recommend, demand, require) + that절 → <b>(should) + 동사원형</b></li>
<li>need not = don't have to (불필요) / must not = 금지 / had better + 동사원형</li></ul>` },
 { k:'passive', t:'수동태', body:`<ul>
<li>진행 수동 <code>is being p.p.</code> / 완료 수동 <code>has been p.p.</code> / 조동사 수동 <code>will be p.p.</code></li>
<li>be said/believed/known/thought + <b>to V</b> (It is said that ~ 와 같은 의미)</li>
<li>사역·지각동사의 수동태에서는 원형부정사가 <b>to V</b>로 바뀜: He was made to wait.</li></ul>` },
 { k:'verbal', t:'부정사·동명사', body:`<ul>
<li>동명사만: enjoy, finish, mind, avoid, deny, suggest, postpone, consider, give up</li>
<li>to부정사만: want, decide, hope, plan, refuse, afford, manage</li>
<li>의미가 달라지는 동사: <b>remember/forget/regret/stop + to V</b>(앞으로 할 일) vs <b>-ing</b>(이미 한 일)</li>
<li>사역동사 make/let/have + 목적어 + <b>원형</b> / get + 목적어 + <b>to V</b></li>
<li>be used to -ing (~에 익숙하다) vs used to V (~하곤 했다)</li>
<li>too ~ to V / enough to V</li></ul>` },
 { k:'part', t:'분사·분사구문', body:`<ul>
<li>능동·진행 = <b>-ing</b>, 수동·완료 = <b>p.p.</b></li>
<li>감정 형용사: 사람이 느끼면 -ed(bored), 사물이 유발하면 -ing(boring)</li>
<li>분사구문: 접속사+주어 생략 → <code>Leaving early, he missed it.</code> 주어와 분사의 관계가 능동이면 -ing, 수동이면 p.p.</li></ul>` },
 { k:'comp', t:'비교 구문', body:`<ul>
<li>비교급 강조 <b>much, far, even, still, a lot</b> (very ✕) / 최상급 강조 <b>by far, the very</b></li>
<li><code>the 비교급, the 비교급</code> / <code>배수 + as 원급 as</code></li>
<li>비교 대상은 같은 종류: than that of ~, as mine</li></ul>` },
 { k:'prep', t:'전치사', body:`<ul>
<li><b>because of / due to / despite / in spite of</b> + 명사(구) ↔ because / although + 절</li>
<li>숙어: responsible for, famous for/as, depend on, consist of, apologize for, merge with, participate in</li>
<li>by(기한) vs until(지속), during + 명사 vs while + 절</li></ul>` },
 { k:'conj', t:'접속사·연결어', body:`<ul>
<li>양보 although/though/even though/whereas(대조) / 조건 unless, in case, provided that</li>
<li>목적 so that ~ can / 결과 so ~ that, such ~ that</li>
<li>연결부사: however, nevertheless(그럼에도), therefore, moreover(게다가), for example</li>
<li>Not only / Never / Rarely / Hardly 가 문두에 오면 <b>도치</b> (조동사 + 주어)</li></ul>` },
 { k:'rel', t:'관계사', body:`<ul>
<li>who/which/that/whose, 장소 where, 시간 when, 이유 why</li>
<li><b>계속적 용법</b>(콤마)에는 that 불가 / 전치사 + whom/which</li>
<li><b>what</b> = the thing(s) which — 선행사 없이 명사절을 이끎</li>
<li>all, everything, the only, 최상급 뒤에는 보통 that</li></ul>` },
 { k:'cond', t:'가정법·조건', body:`<ul>
<li>현재 사실 반대: <code>If + 과거(were), would + V</code></li>
<li>과거 사실 반대: <code>If + had p.p., would have p.p.</code></li>
<li>혼합 / <code>I wish + 과거</code> / <code>as if + 과거</code> / <code>Without ~ = If it had not been for ~</code></li>
<li>if 생략 도치: <code>Had I known, ... / Were I you, ...</code></li></ul>` },
 { k:'agree', t:'수일치·도치', body:`<ul>
<li>the number of → 단수 / a number of → 복수 / each, every, neither of → 단수</li>
<li>both A and B 복수 / neither A nor B, either A or B, not only A but also B → <b>B에 일치</b></li>
<li>-ics 학문명, news → 단수</li>
<li>부정어구(Never, Rarely, Seldom, Hardly) 문두 → 도치</li></ul>` },
];
