'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const SUBJECTS={
  english:{name:'English',full:'Use of English',color:'#3367c1',bg:'#e3ecfb',icon:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" fill="none" stroke="COLOR" stroke-width="2"/><path d="M4 19a2 2 0 0 1 2-2h13" fill="none" stroke="COLOR" stroke-width="2"/>'},
  biology:{name:'Biology',full:'Biology',color:'#15803d',bg:'#dcfce7',icon:'<path d="M12 21c-4 0-7-3-7-8V5h8c4 0 6 2 6 6 0 6-3 10-7 10Z" fill="none" stroke="COLOR" stroke-width="2"/><path d="M5 21c1-6 4-10 9-13" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round"/>'},
  chemistry:{name:'Chemistry',full:'Chemistry',color:'#0d9488',bg:'#ccfbf1',icon:'<path d="M10 3h4M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 15h9" stroke="COLOR" stroke-width="2" stroke-linecap="round"/>'},
  physics:{name:'Physics',full:'Physics',color:'#7c3aed',bg:'#ede9fe',icon:'<circle cx="12" cy="12" r="2.2" fill="COLOR"/><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="COLOR" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" fill="none" stroke="COLOR" stroke-width="1.8"/>'},
  mathematics:{name:'Mathematics',full:'Mathematics',color:'#b45309',bg:'#fef3c7',icon:'<path d="M4 20L20 4M4 4h6M4 4v6M20 20h-6M20 20v-6" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  'agricultural-science':{name:'Agric Science',full:'Agricultural Science',color:'#65a30d',bg:'#ecfccb',icon:'<path d="M12 21v-8M12 13c0-4 3-7 8-7 0 5-3 8-8 7ZM12 13c0-4-3-7-8-7 0 5 3 8 8 7Z" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  geography:{name:'Geography',full:'Geography',color:'#0284c7',bg:'#e0f2fe',icon:'<circle cx="12" cy="12" r="9" fill="none" stroke="COLOR" stroke-width="2"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" fill="none" stroke="COLOR" stroke-width="1.8"/>'},
  'computer-studies':{name:'Computer',full:'Computer Studies',color:'#0891b2',bg:'#cffafe',icon:'<path d="M4 5h16v11H4zM2 20h20M12 16v4" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  literature:{name:'Literature',full:'Literature in English',color:'#be185d',bg:'#fce7f3',icon:'<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2Zm0 0v14" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  government:{name:'Government',full:'Government',color:'#1e40af',bg:'#dbeafe',icon:'<path d="M3 21h18M5 21v-9M10 21v-9M15 21v-9M20 21v-9M2 12l10-8 10 8H2Z" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  crs:{name:'CRS',full:'Christian Religious Studies',color:'#9333ea',bg:'#f3e8ff',icon:'<path d="M12 3v18M7 8h10" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  irs:{name:'IRS',full:'Islamic Religious Studies',color:'#059669',bg:'#d1fae5',icon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10Z" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  yoruba:{name:'Yoruba',full:'Yoruba',color:'#c2410c',bg:'#ffedd5',icon:'<path d="M5 21c4-8 10-14 14-16-1 5-5 12-11 16M5 21c-1-4 1-8 4-10" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  economics:{name:'Economics',full:'Economics',color:'#0f766e',bg:'#ccfbf1',icon:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  commerce:{name:'Commerce',full:'Commerce',color:'#0369a1',bg:'#e0f2fe',icon:'<path d="M4 7h16l-1.5 12h-13L4 7ZM8 7a4 4 0 0 1 8 0" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'},
  accounting:{name:'Accounting',full:'Accounting',color:'#4d7c0f',bg:'#ecfccb',icon:'<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" fill="none" stroke="COLOR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'}

};
const BANK_COUNTS={english:610,biology:610,chemistry:610,physics:610,mathematics:610,'agricultural-science':300,geography:610,'computer-studies':210,literature:610,government:610,crs:610,irs:380,yoruba:210,economics:610,commerce:610,accounting:610};
const DEPARTMENTS={
 science:['english','biology','chemistry','physics','mathematics','agricultural-science','geography','computer-studies'],
 arts:['english','literature','government','crs','irs','yoruba'],
 commercial:['english','mathematics','economics','commerce','accounting','geography','government','crs']
};
const DEPT_DEFAULT={science:['english','biology','chemistry','physics'],arts:['english','literature','government','crs'],commercial:['english','mathematics','economics','commerce']};
const BANTER={
  start:['Ready when you are. No pressure… small pressure.','I have done this before sha.','May the fastest brain win.'],
  youRight:['Okay okay, that one enter.','Sharp. I see you.','Hmm. Lucky guess? We shall see.','You dey hot o.'],
  youWrong:['Ouch. That one pain small.','No wahala, next one na your own.','I go pretend say I no see that.','Shake am off, champion.'],
  botRight:['Maverick no dey miss that kind.','That one na my territory.','That one na my own.'],
  timeout:['Time don go! Speed na part of the game.','Clock no dey wait anybody.']
};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cleanName=s=>String(s||'').replace(/[<>"'`\\]/g,'').trim().slice(0,20)||'Champion';
function hashSeed(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(arr,r){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,2800)}
function show(id){$$('.screen').forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo(0,0)}
const fmtWAT=ts=>new Intl.DateTimeFormat('en-NG',{timeZone:'Africa/Lagos',weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(ts))+' WAT';
const fmtLocal=ts=>new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(ts));
const subjectsLabel=subs=>subs.map(s=>SUBJECTS[s].name).join(' + ');

/* ---------- state ---------- */
let department=localStorage.getItem('jba_dept')||'science';
if(!DEPARTMENTS[department])department='science';
let selectedSubjects=new Set((localStorage.getItem('jba_subjects')||'').split(',').filter(id=>DEPARTMENTS[department].includes(id)));
if(!selectedSubjects.size)selectedSubjects=new Set(DEPT_DEFAULT[department]);
let qCount=10, mode='bot', whenChoice='now', difficulty=localStorage.getItem('jba_difficulty')||'hard';
let battle=null, challenge=null, match=null;
const params=new URLSearchParams(location.search);
const myId='p'+Math.random().toString(36).slice(2,10);

/* ---------- subjects UI (multi-select) ---------- */
function renderSubjects(){
  $('#subjects').innerHTML=DEPARTMENTS[department].map(id=>[id,SUBJECTS[id]]).map(([id,s])=>`
    <button class="subject ${selectedSubjects.has(id)?'selected':''}" data-subject="${id}" aria-pressed="${selectedSubjects.has(id)}">
      <span class="check">${selectedSubjects.has(id)?'✓':''}</span>
      <span class="s-icon" style="background:${s.bg}"><svg viewBox="0 0 24 24" width="19" height="19">${s.icon.replaceAll('COLOR',s.color)}</svg></span>
      <span class="s-text"><strong>${s.name}</strong><small>${BANK_COUNTS[id]} questions</small></span>
    </button>`).join('');
  const n=selectedSubjects.size;
  $('#subject-count').textContent=`${n} of 4 subject${n>1?'s':''} selected`;
  $$('#dept-seg .seg').forEach(x=>x.classList.toggle('active',x.dataset.dept===department));
  localStorage.setItem('jba_dept',department);
  localStorage.setItem('jba_subjects',[...selectedSubjects].join(','));
}
renderSubjects();
$('#subjects').addEventListener('click',e=>{
  const b=e.target.closest('[data-subject]');if(!b)return;
  const id=b.dataset.subject;
  if(selectedSubjects.has(id)){
    if(selectedSubjects.size===1){toast('Pick at least 1 subject');return}
    selectedSubjects.delete(id);
  }else{
    if(selectedSubjects.size>=4){toast('Maximum 4 subjects — remove one first');return}
    selectedSubjects.add(id);
  }
  renderSubjects();
});
$('#preset-single').addEventListener('click',()=>{selectedSubjects=new Set([DEPARTMENTS[department][1]]);renderSubjects()});
$('#preset-utme').addEventListener('click',()=>{selectedSubjects=new Set(DEPT_DEFAULT[department]);renderSubjects()});
$('#dept-seg').addEventListener('click',e=>{
  const b=e.target.closest('[data-dept]');if(!b||b.dataset.dept===department)return;
  department=b.dataset.dept;
  selectedSubjects=new Set(DEPT_DEFAULT[department]);
  renderSubjects();
  toast(department==='arts'?'Arts subjects loaded':department==='commercial'?'Commercial subjects loaded':'Science subjects loaded');
});
$$('#difficulty-seg .seg').forEach(x=>x.classList.toggle('active',x.dataset.difficulty===difficulty));
$('#difficulty-seg').addEventListener('click',e=>{
  const b=e.target.closest('[data-difficulty]');if(!b)return;
  difficulty=b.dataset.difficulty;localStorage.setItem('jba_difficulty',difficulty);
  $$('#difficulty-seg .seg').forEach(x=>x.classList.toggle('active',x===b));
  toast(difficulty==='hard'?'JAMB Hard: complex past-question style':'Standard level');
});
$('#count-seg').addEventListener('click',e=>{
  const b=e.target.closest('[data-count]');if(!b)return;
  qCount=Number(b.dataset.count);
  $$('#count-seg .seg').forEach(x=>x.classList.toggle('active',x===b));
});

/* ---------- mode + schedule ---------- */
$('#mode-seg').addEventListener('click',e=>{
  const b=e.target.closest('[data-mode]');if(!b)return;
  mode=b.dataset.mode;
  $$('#mode-seg .seg').forEach(x=>x.classList.toggle('active',x===b));
  $('#schedule').hidden=mode!=='challenge';
  updateStartBtn();updateWhenSummary();
});
function lagosAt(dayOffset,hour){
  const lagos=new Date(Date.now()+60*60*1000);
  return Date.UTC(lagos.getUTCFullYear(),lagos.getUTCMonth(),lagos.getUTCDate()+dayOffset,hour-1,0,0);
}
function chosenTime(){
  const now=Date.now();
  if(whenChoice==='now')return now;
  if(whenChoice==='hour')return now+60*60*1000;
  if(whenChoice==='today7'){const t=lagosAt(0,19);return t>now?t:lagosAt(1,19)}
  if(whenChoice==='tom7')return lagosAt(1,19);
  if(whenChoice==='custom'){const v=$('#when-custom').value;return v?new Date(v).getTime():NaN}
  return now;
}
function updateWhenSummary(){
  if(mode!=='challenge')return;
  const t=chosenTime();
  $('#when-summary').textContent=!t||isNaN(t)?'Pick a date and time above.':
    whenChoice==='now'?'Your friend can start as soon as they open the link.':
    `Battle time: ${fmtWAT(t)} — link unlocks then, 30-minute grace to join.`;
}
$('#when-chips').addEventListener('click',e=>{
  const b=e.target.closest('[data-when]');if(!b)return;
  whenChoice=b.dataset.when;
  $$('.when-chip').forEach(x=>x.classList.toggle('active',x===b));
  $('#when-custom').hidden=whenChoice!=='custom';
  if(whenChoice==='custom'&&!$('#when-custom').value){
    const d=new Date(Date.now()+60*60*1000);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());
    $('#when-custom').value=d.toISOString().slice(0,16);
  }
  updateWhenSummary();
});
$('#when-custom').addEventListener('change',updateWhenSummary);
function updateStartBtn(){
  $('#btn-start').firstChild.textContent=
    mode==='challenge'?'Create challenge link ':mode==='match'?'Find match ':'Start battle ';
}

/* ---------- name ---------- */
const savedName=localStorage.getItem('jba_name')||'';
$('#player-name').value=savedName;$('#lobby-name').value=savedName;
function playerName(fromLobby){
  const v=cleanName((fromLobby?$('#lobby-name'):$('#player-name')).value);
  localStorage.setItem('jba_name',v);return v;
}

/* ---------- question bank / set building ---------- */
const loaded={};
function loadSubject(id){
  if(window.JBA_Q&&window.JBA_Q[id])return Promise.resolve(window.JBA_Q[id]);
  if(loaded[id])return loaded[id];
  loaded[id]=new Promise((res,rej)=>{
    const s=document.createElement('script');s.src=`data/${id}.js`;
    s.onload=()=>res(window.JBA_Q[id]);s.onerror=()=>rej(new Error('load'));
    document.head.appendChild(s);
  });
  return loaded[id];
}
// Distribute count across subjects as evenly as possible, interleaved order.
// Returns [{subject,id}] — deterministic when seedStr given.
async function buildSet(subjects,count,seedStr){
  const r=seedStr?rng(hashSeed(seedStr)):Math.random;
  const base=Math.floor(count/subjects.length), extra=count%subjects.length;
  let items=[];
  for(let i=0;i<subjects.length;i++){
    const sub=subjects[i], take=base+(i<extra?1:0);
    const bank=await loadSubject(sub);
    let pool=[...bank.keys()];
    if(difficulty==='hard'){
      const score=q=>q.q.length+ (q.q.match(/\d/g)||[]).length*8 +
        (/calculate|except|not correct|most likely|best|deduce|infer|therefore|ratio|percentage/i.test(q.q)?45:0) +
        q.o.join('').length/4;
      pool=pool.sort((a,b)=>score(bank[b])-score(bank[a])).slice(0,Math.max(60,Math.floor(bank.length*0.4)));
    }
    const ids=shuffle(pool,seedStr?rng(hashSeed(seedStr+':'+sub)):Math.random).slice(0,take);
    items.push(...ids.map(id=>({subject:sub,id})));
  }
  return shuffle(items,r);
}
async function materialize(items,seedBase){
  const banks={};
  for(const sub of [...new Set(items.map(i=>i.subject))])banks[sub]=await loadSubject(sub);
  return items.map(({subject,id})=>{
    const q=banks[subject][id];
    const r=rng(hashSeed((seedBase||'solo')+':'+subject+':'+id));
    const order=shuffle([0,1,2,3],r);
    return{subject,id,topic:q.t,text:q.q,options:order.map(i=>q.o[i]),answer:order.indexOf(q.a),explanation:q.e};
  });
}

/* ---------- AI (server-side, graceful fallback) ---------- */
async function aiAsk(kind,payload,timeoutMs=6000){
  try{
    const ctl=new AbortController();const h=setTimeout(()=>ctl.abort(),timeoutMs);
    const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({kind,...payload}),signal:ctl.signal});
    clearTimeout(h);
    if(!r.ok)return null;
    const d=await r.json();
    return d&&d.text?String(d.text).slice(0,600):null;
  }catch{return null}
}

/* ---------- battle engine ---------- */
// opp: null = Maverick Bot; {name,score} = known score; {name,live:true} = random match
async function startBattle({subjects,items,name,opp,seedBase}){
  const questions=await materialize(items,seedBase);
  battle={subjects,items,name,opp:opp||null,questions,i:0,score:0,oppScore:opp&&opp.score?opp.score:0,
    oppAnswered:0,oppFinished:false,oppGone:false,correct:0,streak:0,bestStreak:0,fastest:null,
    missed:[],perSubject:{},timer:null,deadline:0,answered:false,botPlan:null,botTimer:null,finished:false};
  subjects.forEach(s=>battle.perSubject[s]={correct:0,total:0});
  questions.forEach(q=>battle.perSubject[q.subject].total++);
  $('#duel-you-name').textContent=name;
  $('#duel-you-avatar').textContent=name.charAt(0).toUpperCase();
  document.querySelector('.duel-side.right strong').textContent=opp?opp.name:'Maverick Bot';
  show('screen-battle');
  setBanter(opp&&opp.live?`${opp.name} don enter arena. No mercy!`:pick(BANTER.start),!!opp);
  nextQuestion();
}
function setBanter(t,human){
  $('#banter').textContent=(human?'Arena: ':'Maverick: ')+t;
}
function updateDuel(){
  const b=battle;
  $('#duel-you-score').textContent=b.correct+' correct · '+b.score+' pts';
  $('#duel-bot-score').textContent=b.oppScore+' pts';
  const total=b.score+b.oppScore;
  const you=total?Math.round(b.score/total*100):50;
  $('#duel-bar-you').style.width=you+'%';$('#duel-bar-bot').style.width=(100-you)+'%';
}
function nextQuestion(){
  const b=battle;
  if(b.i>=b.questions.length)return finishBattle();
  b.answered=false;
  const q=b.questions[b.i];
  $('#duel-q').textContent=`Q${b.i+1}/${b.questions.length}`;
  $('#q-subject').textContent=SUBJECTS[q.subject].name;
  $('#q-topic').textContent=q.topic;
  $('#q-text').textContent=q.text;
  $('#feedback').hidden=true;
  updateStreak();updateDuel();
  $('#options').innerHTML=q.options.map((o,i)=>`
    <button class="option" data-i="${i}"><span class="letter">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('');
  if(!b.opp){ // bot opponent
    b.botPlan={delay:4000+Math.random()*14000,correct:Math.random()<0.65,done:false};
    clearTimeout(b.botTimer);
    b.botTimer=setTimeout(()=>{if(battle===b&&!b.botPlan.done&&!b.answered)resolveBot()},b.botPlan.delay);
  }
  b.deadline=Date.now()+30000;
  clearInterval(b.timer);tickTimer();
  b.timer=setInterval(tickTimer,100);
}
function tickTimer(){
  const left=Math.max(0,battle.deadline-Date.now());
  $('#timer-fill').style.width=(left/300)+'%';
  $('#timer-fill').classList.toggle('low',left<6000);
  $('#timer-num').textContent=Math.ceil(left/1000);
  if(left<=0&&!battle.answered)answer(-1);
}
function updateStreak(){
  const el=$('#streak');
  el.hidden=battle.streak<2;
  el.textContent=battle.streak>=2?`Streak ×${battle.streak}`:'';
}
function resolveBot(){
  const b=battle;if(!b||!b.botPlan||b.botPlan.done)return;
  b.botPlan.done=true;clearTimeout(b.botTimer);
  if(b.botPlan.correct){
    b.oppScore+=100+Math.round(Math.max(0,30-b.botPlan.delay/1000)/30*10);
    if(!b.answered)setBanter(pick(BANTER.botRight));
  }
  updateDuel();
}
$('#options').addEventListener('click',e=>{
  const btn=e.target.closest('.option');if(!btn||!battle||battle.answered)return;
  answer(Number(btn.dataset.i));
});
function answer(choice){
  const b=battle;if(!b||b.answered)return;
  b.answered=true;clearInterval(b.timer);
  const q=b.questions[b.i];
  const timeUsed=(30000-Math.max(0,b.deadline-Date.now()))/1000;
  const right=choice===q.answer;
  $$('#options .option').forEach((el,i)=>{
    el.disabled=true;
    if(i===q.answer)el.classList.add('correct');
    else if(i===choice)el.classList.add('wrong');
  });
  let gained=0;
  if(right){
    b.correct++;b.perSubject[q.subject].correct++;
    b.streak++;b.bestStreak=Math.max(b.bestStreak,b.streak);
    gained=100+Math.round(Math.max(0,30-timeUsed)/30*10);
    b.score+=gained;
    if(b.fastest===null||timeUsed<b.fastest)b.fastest=timeUsed;
    if(!b.opp)setBanter(pick(BANTER.youRight));
  }else{
    b.streak=0;b.missed.push(q);
    if(!b.opp)setBanter(choice===-1?pick(BANTER.timeout):pick(BANTER.youWrong));
  }
  if(!b.opp)resolveBot();
  updateDuel();updateStreak();
  if(match&&b.opp&&b.opp.live)matchSend('progress',{score:b.score,correct:b.correct,answered:b.i+1});
  const fb=$('#feedback');fb.hidden=false;
  $('#feedback-text').innerHTML=(right?`<strong>Correct +${gained} pts.</strong> `:
    choice===-1?`<strong>Time up.</strong> Answer: <strong>${esc(q.options[q.answer])}</strong>. `:
    `<strong>Not quite.</strong> Answer: <strong>${esc(q.options[q.answer])}</strong>. `)+esc(q.explanation||'');
  $('#btn-explain').hidden=right;
  $('#btn-next').textContent=b.i===b.questions.length-1?'See result':'Next';
  clearTimeout(b._auto);
  b._auto=setTimeout(()=>{if(battle===b&&b.answered){b.i++;nextQuestion()}},right?2200:4200);
}
$('#btn-next').addEventListener('click',()=>{if(!battle)return;clearTimeout(battle._auto);battle.i++;nextQuestion()});
$('#btn-quit').addEventListener('click',()=>{
  if(match&&battle&&battle.opp&&battle.opp.live)matchSend('forfeit',{score:battle.score});
  cleanupBattle();leaveMatch();show('screen-home');
});
function cleanupBattle(){
  if(battle){clearInterval(battle.timer);clearTimeout(battle.botTimer);clearTimeout(battle._auto)}
}
$('#btn-explain').addEventListener('click',async e=>{
  const btn=e.currentTarget;const q=battle.questions[battle.i];
  btn.disabled=true;btn.textContent='Maverick dey think…';
  const text=await aiAsk('explain',{subject:SUBJECTS[q.subject].name,question:q.text,
    correct:q.options[q.answer],explanation:q.explanation});
  $('#feedback-text').innerHTML=`<strong>Answer: ${esc(q.options[q.answer])}.</strong> `+esc(text||q.explanation||'');
  btn.textContent=text?'AI explanation':'Built-in explanation';btn.disabled=false;
  clearTimeout(battle._auto);
});

/* ---------- finish / result ---------- */
function challengeURL({subjects,items,name,score,correct,time,room}){
  const p=new URLSearchParams({c:'1',s:subjects.join(','),
    q:items.map(i=>i.subject+':'+i.id).join(','),k:String(items.length),n:name});
  if(room)p.set('room',room);
  if(time)p.set('t',String(time));
  if(score!==undefined&&score!==null){p.set('score',String(score));p.set('correct',String(correct))}
  return `${location.origin}${location.pathname}?${p}`;
}
function finishBattle(){
  const b=battle;if(b.finished)return;b.finished=true;
  cleanupBattle();
  if(match&&b.opp&&b.opp.live){
    matchSend('finished',{score:b.score,correct:b.correct});
    if(!b.oppFinished&&!b.oppGone){
      // wait briefly for opponent to finish, then show result with live score
      setBanter('You don finish! Waiting for '+b.opp.name+'…',true);
      show('screen-battle');
      $('#q-text').textContent='Battle complete — waiting for '+b.opp.name+' to finish…';
      $('#options').innerHTML='';$('#feedback').hidden=true;
      b._wait=setTimeout(()=>renderResult(),45000);
      return;
    }
  }
  renderResult();
}
function renderResult(){
  const b=battle;if(!b)return;clearTimeout(b._wait);
  try{
    const board=JSON.parse(localStorage.getItem('jba_board')||'[]');
    board.push({name:b.name,subject:subjectsLabel(b.subjects),score:b.score,correct:b.correct,
      total:b.questions.length,date:Date.now()});
    board.sort((x,y)=>(y.correct-x.correct)||(y.score-x.score));
    localStorage.setItem('jba_board',JSON.stringify(board.slice(0,30)));
  }catch{}
  const opp=b.opp,total=b.questions.length;
  let verdict;
  if(opp){
    verdict=b.oppGone&&b.score>=b.oppScore?'You win — opponent left':
      b.score>b.oppScore?'You win':b.score<b.oppScore?`${opp.name} wins`:'Draw';
    $('#versus').textContent=`${b.name} ${b.correct}/${total} correct (${b.score} pts) vs ${opp.name} ${b.oppScore} pts · ${subjectsLabel(b.subjects)}`;
  }else{
    verdict=b.score>b.oppScore?'You beat Maverick':b.score<b.oppScore?'Maverick wins':'Draw with Maverick';
    $('#versus').textContent=`${b.name} ${b.correct}/${total} correct (${b.score} pts) vs Maverick Bot ${b.oppScore} pts · ${subjectsLabel(b.subjects)}`;
  }
  $('#verdict').textContent=verdict;
  $('#final-score').textContent=b.score;
  $('#st-correct').textContent=`${b.correct}/${total}`;
  $('#st-acc').textContent=Math.round(b.correct/total*100)+'%';
  $('#st-fast').textContent=b.fastest===null?'—':b.fastest.toFixed(1)+'s';
  $('#st-streak').textContent=b.bestStreak;
  $('#breakdown').innerHTML=b.subjects.map(s=>{
    const p=b.perSubject[s];const pct=p.total?Math.round(p.correct/p.total*100):0;
    return `<div class="bd-row"><strong>${SUBJECTS[s].name}</strong>
      <span class="bd-bar"><i style="width:${pct}%"></i></span>
      <span class="bd-score">${p.correct}/${p.total}</span></div>`;
  }).join('');
  const weak=[...new Set(b.missed.map(q=>SUBJECTS[q.subject].name+': '+q.topic))];
  $('#weak-chips').innerHTML=weak.length?weak.map(t=>`<span>${esc(t)}</span>`).join('')
    :'<span class="ok">Clean sheet — no weak topic this battle</span>';
  $('#coach').textContent=weak.length
    ?`Coach: ${weak[0]} chop you pass. Small focused practice there go raise your score quick.`
    :'Coach: Perfect accuracy. Challenge a friend and defend the crown.';
  const isInvite=!!challenge, isMatch=!!(match&&opp&&opp.live);
  const backURL=challengeURL({subjects:b.subjects,items:b.items,name:b.name,score:b.score,correct:b.correct,
    time:challenge?challenge.time:null,room:challenge?challenge.room:null});
  const freshURL=challengeURL({subjects:b.subjects,items:b.items,name:b.name});
  $('#result-note').hidden=false;
  $('#result-note').textContent=isMatch?'Rematch needs both of you to accept.':
    isInvite?'Send your result back — your opponent go see the head-to-head when they open am.':
    'Challenge a friend with these same questions.';
  $('#btn-whatsapp').textContent=isInvite?'Send result on WhatsApp':'Challenge on WhatsApp';
  const shareText=isInvite
    ?`I don finish our JAMB Battle Arena challenge: ${b.correct}/${total} correct (${b.score} pts) for ${subjectsLabel(b.subjects)}. Open am make you see who win: ${backURL}`
    :`I score ${b.correct}/${total} correct (${b.score} pts) for ${subjectsLabel(b.subjects)} on JAMB Battle Arena. Beat me on the same questions: ${freshURL}`;
  $('#btn-whatsapp').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(shareText),'_blank');
  $('#btn-copy').onclick=async()=>{
    const url=isInvite?backURL:freshURL;
    try{await navigator.clipboard.writeText(url);toast('Link copied')}
    catch{prompt('Copy your link:',url)}
  };
  const rematchBtn=$('#btn-rematch');
  rematchBtn.textContent=isMatch?'Request rematch':'Rematch';
  rematchBtn.disabled=false;
  rematchBtn.onclick=async()=>{
    if(isMatch){
      match.rematchMine=true;matchSend('rematch',{accept:true});
      rematchBtn.textContent='Waiting for '+opp.name+'…';rematchBtn.disabled=true;
      checkRematch();
    }else{
      const items=await buildSet(b.subjects,total);
      challenge=null;startBattle({subjects:b.subjects,items,name:b.name,opp:null});
    }
  };
  show('screen-result');
  if(weak.length)aiAsk('coach',{subject:subjectsLabel(b.subjects),score:b.score,correct:b.correct,
    weak:weak.slice(0,5)}).then(t=>{if(t&&battle===b)$('#coach').textContent='Coach: '+t});
}
$('#btn-home').addEventListener('click',()=>{
  challenge=null;leaveMatch();history.replaceState(null,'',location.pathname);show('screen-home');
});

/* ---------- random online matchmaking (Supabase Realtime) ---------- */
// Minimal Phoenix-protocol client for Supabase Realtime presence+broadcast.
// Avoids shipping the 216KB supabase-js bundle to phones on weak internet.
const RT=(()=>{
  let ws=null,ref=0;const channels=new Map();let heartbeat=null;
  function endpoint(){
    const override=params.get('rt');
    if(override&&/^ws:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(override))return override;
    return window.JBA_CONFIG.supabaseUrl.replace('https://','wss://')
      +'/realtime/v1/websocket?apikey='+window.JBA_CONFIG.supabaseAnonKey+'&vsn=1.0.0';
  }
  function ensureSocket(){
    if(ws&&(ws.readyState===0||ws.readyState===1))return ws;
    ws=new WebSocket(endpoint());
    ws.onmessage=e=>{
      let msg;try{msg=JSON.parse(e.data)}catch{return}
      const ch=channels.get(msg.topic);if(!ch)return;
      ch._handle(msg);
    };
    ws.onclose=()=>{clearInterval(heartbeat);channels.forEach(c=>c._closed())};
    heartbeat=setInterval(()=>{
      if(ws.readyState===1)ws.send(JSON.stringify({topic:'phoenix',event:'heartbeat',payload:{},ref:String(++ref)}));
    },25000);
    return ws;
  }
  function send(topic,event,payload){
    const s=ensureSocket();const r=String(++ref);
    const data=JSON.stringify({topic,event,payload,ref:r});
    if(s.readyState===1)s.send(data);
    else s.addEventListener('open',()=>s.send(data),{once:true});
    return r;
  }
  class Channel{
    constructor(name,presenceKey){
      this.topic='realtime:'+name;this.presenceKey=presenceKey;
      this.presence={};this.handlers={presence:[],broadcast:[]};
      this.joinRef=null;this.subCb=null;this.joined=false;
      channels.set(this.topic,this);
    }
    on(type,filter,cb){this.handlers[type].push({event:filter.event,cb});return this}
    presenceState(){return this.presence}
    subscribe(cb){
      this.subCb=cb;
      this.joinRef=send(this.topic,'phx_join',{config:{
        broadcast:{self:false,ack:false},
        presence:{key:this.presenceKey,enabled:true},
        postgres_changes:[]},
        access_token:window.JBA_CONFIG.supabaseAnonKey});
      const s=ensureSocket();
      s.addEventListener('error',()=>{if(this.subCb)this.subCb('CHANNEL_ERROR')},{once:true});
      return this;
    }
    track(payload){send(this.topic,'presence',{type:'presence',event:'track',payload})}
    send(msg){send(this.topic,msg.type,msg)}
    _closed(){if(this.subCb&&!this.joined)this.subCb('CHANNEL_ERROR')}
    _handle(msg){
      if(msg.event==='phx_reply'&&msg.ref===this.joinRef){
        if(msg.payload&&msg.payload.status==='ok'){this.joined=true;if(this.subCb)this.subCb('SUBSCRIBED')}
        else if(this.subCb)this.subCb('CHANNEL_ERROR');
        return;
      }
      if(msg.event==='presence_state'){
        this.presence=msg.payload||{};
        this.handlers.presence.filter(h=>h.event==='sync').forEach(h=>h.cb());
        return;
      }
      if(msg.event==='presence_diff'){
        const {joins={},leaves={}}=msg.payload||{};
        Object.entries(joins).forEach(([k,v])=>{this.presence[k]=v});
        Object.keys(leaves).forEach(k=>{
          delete this.presence[k];
          this.handlers.presence.filter(h=>h.event==='leave').forEach(h=>h.cb({key:k}));
        });
        this.handlers.presence.filter(h=>h.event==='sync').forEach(h=>h.cb());
        return;
      }
      if(msg.event==='broadcast'){
        const p=msg.payload||{};
        this.handlers.broadcast.filter(h=>h.event===p.event)
          .forEach(h=>h.cb({payload:p.payload}));
      }
    }
    leave(){
      send(this.topic,'phx_leave',{});
      channels.delete(this.topic);
    }
  }
  return{
    channel:(name,opts)=>new Channel(name,opts&&opts.config&&opts.config.presence&&opts.config.presence.key||myId),
    removeChannel:ch=>{if(ch)ch.leave()}
  };
})();
let sbClient=RT;
function loadSupabase(){return Promise.resolve(RT)}
let lastQueueJoin=0;
async function findMatch(name){
  if(Date.now()-lastQueueJoin<3000){toast('Small small — wait 3 seconds');return}
  lastQueueJoin=Date.now();
  const subjects=[...selectedSubjects].sort(), count=qCount;
  const setupKey=subjects.join('-')+'-'+count;
  match={name,subjects,count,setupKey,queueChannel:null,matchChannel:null,room:null,
    opp:null,started:false,rematchMine:false,rematchTheirs:false,searchStart:Date.now(),timers:[]};
  $('#search-avatar').textContent=name.charAt(0).toUpperCase();
  $('#search-title').textContent='Finding your opponent…';
  $('#search-meta').textContent=`${subjectsLabel(subjects)} · ${count} questions · real player, same setup`;
  $('#search-waiting').textContent='Connecting…';
  $('#search-actions').hidden=true;
  show('screen-search');
  const elapsedTimer=setInterval(()=>{
    const s=Math.floor((Date.now()-match.searchStart)/1000);
    $('#search-elapsed').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    if(s>=50&&!match.started)$('#search-actions').hidden=false;
  },500);
  match.timers.push(elapsedTimer);
  let sb;
  try{sb=await loadSupabase()}
  catch{
    $('#search-waiting').textContent='Online pairing no connect — check internet.';
    $('#search-actions').hidden=false;return;
  }
  if(!match||match.started)return;
  const ch=sb.channel('jba-queue-'+setupKey,{config:{presence:{key:myId},broadcast:{self:false}}});
  match.queueChannel=ch;
  ch.on('presence',{event:'sync'},()=>{
    if(!match||match.started)return;
    const state=ch.presenceState();
    const waiting=Object.entries(state).map(([id,v])=>({id,...((v&&v.metas&&v.metas[0])||(Array.isArray(v)?v[0]:{})||{})}))
      .filter(p=>p.setupKey===setupKey)
      .sort((a,b)=>(a.joinedAt-b.joinedAt)||a.id.localeCompare(b.id));
    $('#search-waiting').textContent=waiting.length<=1?'You be first for queue — waiting for opponent…'
      :waiting.length+' players waiting for this setup';
    if(waiting.length>=2&&waiting.slice(0,2).some(p=>p.id===myId)){
      const [first,second]=waiting;
      const partner=first.id===myId?second:first;
      if(first.id===myId){
        // I am host: create the match
        const room='m'+Math.random().toString(36).slice(2,10);
        const payload={room,hostId:myId,guestId:partner.id,hostName:name,guestName:partner.name,
          subjects,count,startAt:Date.now()+4500};
        ch.send({type:'broadcast',event:'match',payload});
        joinMatchRoom(payload,partner.name);
      }
      // guest waits for broadcast (also handles host broadcast racing presence)
    }
  });
  ch.on('broadcast',{event:'match'},({payload})=>{
    if(!match||match.started)return;
    if(payload.guestId===myId)joinMatchRoom(payload,payload.hostName);
  });
  ch.subscribe(async status=>{
    if(status==='SUBSCRIBED'&&match&&!match.started){
      await ch.track({name,setupKey,joinedAt:Date.now()});
    }else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'){
      $('#search-waiting').textContent='Online pairing no connect — check internet.';
      $('#search-actions').hidden=false;
    }
  });
}
async function joinMatchRoom(payload,oppName){
  if(!match||match.started)return;
  match.started=true;match.room=payload.room;
  match.opp={name:cleanName(oppName),live:true};
  match.subjects=payload.subjects;match.count=payload.count;
  match.isHost=payload.hostId===myId;
  match.timers.forEach(clearInterval);
  $('#search-title').textContent='Opponent found: '+match.opp.name;
  $('#search-actions').hidden=true;
  const sb=await loadSupabase();
  const ch=sb.channel('jba-match-'+payload.room,{config:{presence:{key:myId},broadcast:{self:false}}});
  match.matchChannel=ch;
  ch.on('broadcast',{event:'progress'},({payload:p})=>{
    if(!battle||p.id===myId)return;
    battle.oppScore=p.score;battle.oppAnswered=p.answered;
    updateDuel();
    setBanter(`${match.opp.name} don answer ${p.answered}/${battle.questions.length} — ${p.correct} correct (${p.score} pts)`,true);
  });
  ch.on('broadcast',{event:'finished'},({payload:p})=>{
    if(!battle||p.id===myId)return;
    battle.oppScore=p.score;battle.oppFinished=true;updateDuel();
    if(battle.finished)renderResult();
  });
  ch.on('broadcast',{event:'forfeit'},({payload:p})=>{
    if(p.id===myId)return;
    if(battle){battle.oppGone=true;battle.oppScore=p.score??battle.oppScore;
      setBanter(match.opp.name+' don comot. Finish your battle to claim the win.',true);
      if(battle.finished)renderResult();}
  });
  ch.on('broadcast',{event:'rematch'},({payload:p})=>{
    if(p.id===myId)return;
    match.rematchTheirs=true;checkRematch();
  });
  ch.on('broadcast',{event:'rematch-start'},({payload:p})=>{
    if(p.id===myId)return;
    startRematch(p.seed);
  });
  ch.on('presence',{event:'leave'},({key})=>{
    if(key===myId||!battle||battle.finished)return;
    battle.oppGone=true;
    setBanter(match.opp.name+' disconnect. Finish to claim the win.',true);
  });
  ch.subscribe(async status=>{
    if(status==='SUBSCRIBED')await ch.track({name:match.name});
  });
  if(match.queueChannel){sb.removeChannel(match.queueChannel);match.queueChannel=null}
  // synchronized 3-2-1
  const items=await buildSet(payload.subjects,payload.count,payload.room);
  const countdown=setInterval(()=>{
    const left=payload.startAt-Date.now();
    if(left<=0){
      clearInterval(countdown);
      startBattle({subjects:payload.subjects,items,name:match.name,opp:match.opp,seedBase:payload.room});
    }else{
      $('#search-waiting').textContent='Battle starts in '+Math.ceil(left/1000)+'…';
    }
  },200);
  match.timers.push(countdown);
}
function matchSend(event,payload){
  if(match&&match.matchChannel)
    match.matchChannel.send({type:'broadcast',event,payload:{id:myId,...payload}});
}
function checkRematch(){
  if(!match||!match.rematchMine||!match.rematchTheirs)return;
  if(match.isHost){
    const seed=match.room+'-r'+Date.now().toString(36);
    matchSend('rematch-start',{seed});
    startRematch(seed);
  }
}
async function startRematch(seed){
  match.rematchMine=false;match.rematchTheirs=false;
  const items=await buildSet(match.subjects,match.count,seed);
  startBattle({subjects:match.subjects,items,name:match.name,opp:{name:match.opp.name,live:true},seedBase:seed});
}
function leaveMatch(){
  if(!match)return;
  match.timers.forEach(clearInterval);
  if(sbClient){
    if(match.queueChannel)sbClient.removeChannel(match.queueChannel);
    if(match.matchChannel)sbClient.removeChannel(match.matchChannel);
  }
  match=null;
}
$('#btn-search-cancel').addEventListener('click',()=>{leaveMatch();show('screen-home')});
$('#btn-search-bot').addEventListener('click',async()=>{
  const name=match?match.name:playerName(false);
  const subjects=match?match.subjects:[...selectedSubjects],count=match?match.count:qCount;
  leaveMatch();
  const items=await buildSet(subjects,count);
  startBattle({subjects,items,name,opp:null});
});
$('#btn-search-keep').addEventListener('click',()=>{
  $('#search-actions').hidden=true;
  if(match)match.searchStart=Date.now();
});
$('#btn-search-challenge').addEventListener('click',()=>{
  leaveMatch();show('screen-home');
  document.querySelector('[data-mode="challenge"]').click();
});

/* ---------- home start ---------- */
$('#btn-start').addEventListener('click',async()=>{
  const name=playerName(false);
  const subjects=[...selectedSubjects];
  if(mode==='match'){findMatch(name);return}
  const btn=$('#btn-start');btn.disabled=true;
  try{
    if(mode==='bot'){
      challenge=null;
      const items=await buildSet(subjects,qCount);
      startBattle({subjects,items,name,opp:null});
    }else{
      const t=chosenTime();
      if(!t||isNaN(t)){toast('Pick a valid date and time');return}
      if(whenChoice!=='now'&&t<Date.now()-60000){toast('That time don pass — pick a future time');return}
      const room=Math.random().toString(36).slice(2,9);
      const items=await buildSet(subjects,qCount,room);
      challenge={room,subjects,items,host:name,time:t,hostScore:null,hostCorrect:null,isHost:true};
      history.replaceState(null,'',challengeURL({subjects,items,name,time:t,room}));
      saveWaiting(challenge);
      openLobby();
    }
  }catch{toast('Questions no load — check connection, try again.')}
  finally{btn.disabled=false}
});

/* ---------- lobby / invite ---------- */
let lobbyTimer=null, lobbyChannel=null, lobbyPeers={};
function lobbyName(){return playerName(true)}
function joinLobbyChannel(){
  const c=challenge;if(!c||!c.room)return;
  if(lobbyChannel){sbClient.removeChannel(lobbyChannel);lobbyChannel=null}
  lobbyPeers={};
  const ch=sbClient.channel('jba-challenge-'+c.room,{config:{presence:{key:myId},broadcast:{self:false}}});
  lobbyChannel=ch;
  ch.on('presence',{event:'sync'},()=>{
    lobbyPeers=ch.presenceState();tickLobby();
  });
  ch.on('broadcast',{event:'start'},({payload})=>{
    if(payload.from===myId)return;
    startLiveChallenge(payload);
  });
  ch.on('broadcast',{event:'hello'},({payload})=>{
    if(payload.id===myId)return;
    lobbyPeers[payload.id]={metas:[{name:payload.name,role:payload.role}]};
    ch.send({type:'broadcast',event:'hello-ack',payload:{id:myId,name:lobbyName(),role:c.isHost?'host':'guest'}});
    tickLobby();
  });
  ch.on('broadcast',{event:'hello-ack'},({payload})=>{
    if(payload.id===myId)return;
    lobbyPeers[payload.id]={metas:[{name:payload.name,role:payload.role}]};
    tickLobby();
  });
  ch.on('broadcast',{event:'accepted'},({payload})=>{
    if(c.isHost)toast(payload.name+' don accept your challenge ✓');
  });
  ch.subscribe(status=>{
    if(status==='SUBSCRIBED'){
      ch.track({name:lobbyName(),role:c.isHost?'host':'guest',accepted:hasAccepted(c)});
      ch.send({type:'broadcast',event:'hello',payload:{id:myId,name:lobbyName(),role:c.isHost?'host':'guest'}});
      [800,2000,4000].forEach(ms=>setTimeout(()=>{
        if(lobbyChannel===ch)ch.send({type:'broadcast',event:'hello',payload:{id:myId,name:lobbyName(),role:c.isHost?'host':'guest'}});
      },ms));
    }
  });
}
function lobbyPeerList(){
  return Object.entries(lobbyPeers).map(([id,v])=>({id,...((v&&v.metas&&v.metas[0])||{})}));
}
function startLiveChallenge(payload){
  const c=challenge;if(!c)return;
  clearInterval(lobbyTimer);
  match={name:lobbyName(),subjects:c.subjects,count:c.items.length,started:false,timers:[],
    rematchMine:false,rematchTheirs:false,queueChannel:null,matchChannel:null};
  show('screen-search');
  $('#search-title').textContent='Both players connected ✓';
  $('#search-meta').textContent=subjectsLabel(c.subjects)+' · '+c.items.length+' questions';
  $('#search-actions').hidden=true;
  joinMatchRoom({room:c.room,hostId:payload.hostId,guestId:payload.guestId,
    subjects:c.subjects,count:c.items.length,startAt:payload.startAt},
    payload.from===myId?payload.oppName:payload.fromName);
}
function inviteURL(){return challengeURL({subjects:challenge.subjects,items:challenge.items,name:challenge.host,
  score:challenge.hostScore,correct:challenge.hostCorrect,time:challenge.time,room:challenge.room})}
function openLobby(){
  const c=challenge;
  if(!$('#lobby-name').value)$('#lobby-name').value=$('#player-name').value||'';
  $('#lobby-eyebrow').textContent=c.isHost?'Your challenge is ready':`${c.host} challenged you`;
  $('#lobby-title').textContent=`${subjectsLabel(c.subjects)} Battle`;
  $('#lobby-meta').textContent=c.hostScore!==null&&c.hostScore!==undefined
    ?`${c.host} scored ${c.hostCorrect}/${c.items.length} correct (${c.hostScore} pts). Same questions — beat am.`
    :`${c.items.length} questions · 30 seconds each · same questions for both players.`;
  const localTz=Intl.DateTimeFormat().resolvedOptions().timeZone;
  $('#lobby-when').innerHTML=c.time
    ?`Battle time: <strong>${esc(fmtWAT(c.time))}</strong>`+(localTz!=='Africa/Lagos'?`<br>Your time: ${esc(fmtLocal(c.time))}`:'')
    :'Play anytime — link is open now.';
  const start=c.time||Date.now(),end=start+15*60*1000;
  const gcal=new URLSearchParams({action:'TEMPLATE',text:`JAMB Battle Arena vs ${c.host}`,
    dates:`${new Date(start).toISOString().replace(/[-:]/g,'').split('.')[0]}Z/${new Date(end).toISOString().replace(/[-:]/g,'').split('.')[0]}Z`,
    details:`${subjectsLabel(c.subjects)} challenge — join here: ${inviteURL()}`});
  $('#btn-gcal').href='https://calendar.google.com/calendar/render?'+gcal;
  if(c.isHost)saveWaiting(c);
  updateAcceptBtn();joinLobbyChannel();
  show('screen-lobby');
  clearInterval(lobbyTimer);tickLobby();lobbyTimer=setInterval(tickLobby,500);
}
function hasAccepted(c){return c.isHost||localStorage.getItem('jba_accepted_'+c.room)==='1'}
function updateAcceptBtn(){
  const c=challenge,b=$('#btn-lobby-accept');if(!c||!b)return;
  if(c.isHost){b.hidden=true;return}
  b.hidden=false;
  if(hasAccepted(c)){b.disabled=true;b.textContent='Challenge accepted ✓'}
  else{b.disabled=false;b.textContent='Accept challenge'}
}
function tickLobby(){
  const c=challenge;if(!c)return;
  const now=Date.now(),btn=$('#btn-lobby-start');
  if(!c.time||c.time<=now){
    const graceEnd=c.time?c.time+30*60*1000:Infinity;
    if(now<=graceEnd){
      $('#cd-num').textContent='LIVE';$('#cd-label').textContent='battle don open';
      const peers=lobbyPeerList();
      const both=peers.length>=2;
      const others=peers.filter(p=>p.id!==myId).map(p=>p.name||'Opponent');
      $('#lobby-live').textContent=both?'Connected: You vs '+others.join(', ')+' ✓ — una fit start now'
        :'Waiting for your friend to open the link and connect… ('+peers.length+'/2 connected)';
      btn.disabled=!(hasAccepted(c)&&both);
      btn.textContent=!hasAccepted(c)?'Accept challenge first':both?'Start battle — connect us':'Waiting for friend to connect…';
    }else{
      $('#cd-num').textContent='—';$('#cd-label').textContent='challenge time don pass';
      btn.disabled=false;btn.textContent='Play am as practice';
      $('#lobby-when').innerHTML=`This challenge time (${esc(fmtWAT(c.time))}) don pass. You fit still play the questions as practice, or create a fresh challenge.`;
    }
    return;
  }
  const peers=lobbyPeerList();
  const others=peers.filter(p=>p.id!==myId).map(p=>p.name||'Opponent');
  $('#lobby-live').textContent=peers.length>=2?'Connected: You vs '+others.join(', ')+' ✓ — battle go start for the time above'
    :'Waiting for your friend to open the link and connect… ('+peers.length+'/2 connected)';
  const diff=c.time-now;
  const h=Math.floor(diff/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
  $('#cd-num').textContent=(h>0?h+':':'')+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  $('#cd-label').textContent='until battle time';
  btn.disabled=true;btn.textContent=hasAccepted(c)?'Waiting for battle time…':'Accept challenge first';
}
$('#btn-lobby-accept').addEventListener('click',()=>{
  const c=challenge;if(!c||c.isHost)return;
  localStorage.setItem('jba_accepted_'+c.room,'1');
  saveWaiting(c);broadcastAccepted(c);updateAcceptBtn();joinLobbyChannel();tickLobby();
  toast('Challenge accepted — '+c.host+' go see say you don accept');
  if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().then(updateNotifyBtn);
});
$('#btn-lobby-start').addEventListener('click',()=>{
  const c=challenge;if(!c)return;
  if(c.time&&Date.now()<c.time){toast('Battle never open — wait for the time');return}
  const peers=lobbyPeerList().filter(p=>p.id!==myId);
  if(!peers.length){toast('Your friend never connect yet — make dem open the link');return}
  const opp=peers[0];
  const payload={from:myId,fromName:lobbyName(),oppName:opp.name||'Opponent',
    hostId:c.isHost?myId:opp.id,guestId:c.isHost?opp.id:myId,startAt:Date.now()+3500};
  if(lobbyChannel)lobbyChannel.send({type:'broadcast',event:'start',payload});
  startLiveChallenge(payload);
});
$('#btn-lobby-copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(inviteURL());toast('Invite link copied')}
  catch{prompt('Copy your invite link:',inviteURL())}
});
$('#btn-lobby-whatsapp').addEventListener('click',()=>{
  const c=challenge;
  const when=c.time&&c.time>Date.now()?` We go meet ${fmtWAT(c.time)}.`:'';
  const text=`${c.isHost?'I challenge you':c.host+' challenge us'} to a ${subjectsLabel(c.subjects)} battle on JAMB Battle Arena — ${c.items.length} questions, 30 seconds each.${when} Join here: ${inviteURL()}`;
  window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
});
$('#btn-ics').addEventListener('click',()=>{
  const c=challenge;const start=c.time||Date.now();
  const dt=ts=>new Date(ts).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Official Darax//JAMB Battle Arena//EN','BEGIN:VEVENT',
    `UID:${c.room||'challenge'}@jambattlearena.vercel.app`,`DTSTAMP:${dt(Date.now())}`,
    `DTSTART:${dt(start)}`,`DTEND:${dt(start+15*60*1000)}`,
    `SUMMARY:JAMB Battle Arena vs ${c.host}`,
    `DESCRIPTION:${subjectsLabel(c.subjects)} challenge: ${inviteURL()}`,
    'BEGIN:VALARM','TRIGGER:-PT10M','ACTION:DISPLAY','DESCRIPTION:Battle in 10 minutes','END:VALARM',
    'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
  a.download='jamb-battle-arena.ics';a.click();URL.revokeObjectURL(a.href);
});
$('#btn-lobby-home').addEventListener('click',()=>{
  challenge=null;clearInterval(lobbyTimer);
  history.replaceState(null,'',location.pathname);renderWaiting();show('screen-home');
});

/* ---------- leaderboard ---------- */
function renderBoard(){
  let board=[];try{board=JSON.parse(localStorage.getItem('jba_board')||'[]')}catch{}
  $('#board-empty').hidden=board.length>0;
  $('#board-list').innerHTML=board.slice(0,10).map((r,i)=>`
    <li><span class="rank">${i+1}</span><div class="who"><strong>${esc(r.name)}</strong>
    <small>${esc(r.subject)} · ${r.correct}/${r.total||10} · ${new Date(r.date).toLocaleDateString()}</small></div>
    <span class="pts">${r.correct}/${r.total||10} · ${r.score}pts</span></li>`).join('');
}
$('#btn-board').addEventListener('click',()=>{renderBoard();$('#overlay-board').hidden=false});
$('#btn-board-close').addEventListener('click',()=>$('#overlay-board').hidden=true);
$('#overlay-board').addEventListener('click',e=>{if(e.target.id==='overlay-board')e.currentTarget.hidden=true});

/* ---------- install prompt ---------- */
let deferredInstall=null;
const standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const dismissedAt=Number(localStorage.getItem('jba_install_dismissed')||0);
const installSnoozed=Date.now()-dismissedAt<7*24*3600*1000;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();deferredInstall=e;
  if(!standalone&&!installSnoozed)$('#install-banner').hidden=false;
});
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
if(isIOS&&!standalone&&!installSnoozed){
  $('#install-text').textContent='Tap Share, then “Add to Home Screen” to install.';
  $('#btn-install').textContent='How?';
  $('#install-banner').hidden=false;
}
async function doInstall(){
  if(standalone){toast('Battle Arena is already installed on this phone.');return}
  if(deferredInstall){deferredInstall.prompt();const r=await deferredInstall.userChoice;
    if(r.outcome==='accepted'){$('#install-banner').hidden=true;const t=$('#btn-install-top');if(t)t.hidden=true}deferredInstall=null;}
  else if(isIOS)toast('Tap the Share button below, then “Add to Home Screen”.');
  else toast('Tap the ⋮ menu in Chrome, then “Add to Home screen” / “Install app”.');
}
$('#btn-install').addEventListener('click',doInstall);
const installTop=$('#btn-install-top');
if(installTop){if(standalone)installTop.hidden=true;installTop.addEventListener('click',doInstall)}
if(!standalone&&!installSnoozed)$('#install-banner').hidden=false;
$('#btn-install-dismiss').addEventListener('click',()=>{
  localStorage.setItem('jba_install_dismissed',String(Date.now()));
  $('#install-banner').hidden=true;
});
window.addEventListener('appinstalled',()=>{$('#install-banner').hidden=true;const t=$('#btn-install-top');if(t)t.hidden=true;toast('Battle Arena installed')});


/* ---------- waiting challenges + notifications ---------- */
function loadWaiting(){try{return JSON.parse(localStorage.getItem('jba_waiting')||'[]')}catch{return[]}}
function storeWaiting(list){localStorage.setItem('jba_waiting',JSON.stringify(list.slice(0,20)))}
function saveWaiting(c){
  if(!c||!c.room)return;
  const list=loadWaiting();
  const url=challengeURL({subjects:c.subjects,items:c.items,name:c.host,time:c.time,room:c.room});
  const existing=list.find(w=>w.room===c.room);
  const entry={room:c.room,subjects:c.subjects,items:c.items,host:c.host,time:c.time||null,
    isHost:!!c.isHost,url,acceptedBy:existing?existing.acceptedBy:null,
    notified:existing?existing.notified:false,createdAt:existing?existing.createdAt:Date.now()};
  storeWaiting([entry,...list.filter(w=>w.room!==c.room)]);
  renderWaiting();watchWaiting();
}
function waitStatus(w){
  const now=Date.now();
  if(w.time&&now>w.time+30*60*1000)return['expired','Time don pass'];
  if(!w.time||w.time<=now)return['live','Live now — you can start'];
  if(w.acceptedBy)return['accepted','Accepted by '+w.acceptedBy+' — waiting for time'];
  return['waiting',w.isHost?'Waiting for opponent to accept':'Accepted — waiting for time'];
}
function renderWaiting(){
  const list=loadWaiting();
  const box=$('#waiting-list');if(!box)return;
  $('#waiting-empty').hidden=list.length>0;
  box.innerHTML=list.map(w=>{
    const [cls,label]=waitStatus(w);
    const when=w.time?fmtWAT(w.time):'Open now';
    return `<article class="wait-card">
      <strong>${esc(subjectsLabel(w.subjects))} Battle</strong>
      <small>${w.isHost?'You challenged a friend':esc(w.host)+' challenged you'} · ${w.items.length} questions<br>Battle time: ${esc(when)}</small>
      ${w.time&&w.time>Date.now()?`<div class="wait-countdown" data-countdown="${w.time}">Starts in …</div>`:''}
      <span class="wait-status ${cls}">${esc(label)}</span>
      <div class="wait-actions">
        <button class="btn btn-teal btn-sm" data-wait-open="${esc(w.room)}">Open</button>
        <button class="btn btn-ghost btn-sm" data-wait-share="${esc(w.room)}">Share</button>
        <button class="btn btn-ghost btn-sm" data-wait-remove="${esc(w.room)}">Remove</button>
      </div></article>`;
  }).join('');
  updateNotifyBtn();
  const badge=$('#bell-badge');
  if(badge){
    const active=list.filter(w=>waitStatus(w)[0]!=='expired');
    badge.hidden=active.length===0;
    badge.textContent=active.length>9?'9+':String(active.length);
    badge.classList.toggle('live',active.some(w=>waitStatus(w)[0]==='live'));
  }
  if(typeof tickCountdowns==='function')tickCountdowns();
}
function updateNotifyBtn(){
  const b=$('#btn-notify');if(!b)return;
  if(!('Notification' in window)){b.textContent='Notifications no supported';b.disabled=true;return}
  b.textContent=Notification.permission==='granted'?'Notifications on ✓':
    Notification.permission==='denied'?'Notifications blocked':'Turn on notifications';
}
async function notifyUser(title,body,url){
  toast(title);
  if(navigator.vibrate)navigator.vibrate([120,60,120]);
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  try{
    const reg=await navigator.serviceWorker.ready;
    await reg.showNotification(title,{body,icon:'icons/icon-192.png',badge:'icons/icon-192.png',
      tag:'jba-'+url,data:{url}});
  }catch{try{new Notification(title,{body,icon:'icons/icon-192.png'})}catch{}}
}
function checkWaitingTimes(){
  const list=loadWaiting();let changed=false;
  for(const w of list){
    if(w.time&&Date.now()>=w.time&&Date.now()<=w.time+30*60*1000&&!w.notified){
      w.notified=true;changed=true;
      notifyUser('Challenge accepted — battle don open!',
        subjectsLabel(w.subjects)+' battle time don reach. Tap to start now.',w.url);
    }
  }
  if(changed)storeWaiting(list);
  renderWaiting();
}
const waitingChannels={};
function watchWaiting(){
  if(typeof sb==='undefined')return;
  for(const w of loadWaiting().filter(x=>x.isHost&&!x.acceptedBy).slice(0,5)){
    if(waitingChannels[w.room])continue;
    try{
      const ch=sb.channel('jba-challenge-'+w.room,{config:{presence:{key:myId},broadcast:{self:false}}});
      waitingChannels[w.room]=ch;
      ch.on('broadcast',{event:'hello'},({payload})=>{
    if(payload.id===myId)return;
    lobbyPeers[payload.id]={metas:[{name:payload.name,role:payload.role}]};
    ch.send({type:'broadcast',event:'hello-ack',payload:{id:myId,name:lobbyName(),role:c.isHost?'host':'guest'}});
    tickLobby();
  });
  ch.on('broadcast',{event:'hello-ack'},({payload})=>{
    if(payload.id===myId)return;
    lobbyPeers[payload.id]={metas:[{name:payload.name,role:payload.role}]};
    tickLobby();
  });
  ch.on('broadcast',{event:'accepted'},({payload})=>{
        const list=loadWaiting();const entry=list.find(x=>x.room===w.room);
        if(entry&&!entry.acceptedBy){
          entry.acceptedBy=cleanName(payload.name||'Your friend');storeWaiting(list);renderWaiting();
          notifyUser('Challenge accepted!',
            entry.acceptedBy+' don accept your '+subjectsLabel(entry.subjects)+' challenge.'+
            (entry.time&&entry.time>Date.now()?' Battle time: '+fmtWAT(entry.time):' You fit start now.'),entry.url);
        }
      });
      ch.subscribe();
    }catch{}
  }
}
function broadcastAccepted(c){
  if(!c||c.isHost||typeof sb==='undefined')return;
  try{
    const ch=sb.channel('jba-challenge-'+c.room,{config:{presence:{key:myId},broadcast:{self:false}}});
    ch.subscribe(()=>{setTimeout(()=>ch.send({type:'broadcast',event:'accepted',
      payload:{name:playerName(true)}}),600)});
  }catch{}
}
$('#waiting-list').addEventListener('click',async e=>{
  const open=e.target.closest('[data-wait-open]');
  const share=e.target.closest('[data-wait-share]');
  const remove=e.target.closest('[data-wait-remove]');
  const list=loadWaiting();
  if(open){const w=list.find(x=>x.room===open.dataset.waitOpen);if(w)location.href=w.url}
  if(share){const w=list.find(x=>x.room===share.dataset.waitShare);if(!w)return;
    const text='I challenge you to a '+subjectsLabel(w.subjects)+' battle on JAMB Battle Arena — join here: '+w.url;
    if(navigator.share){try{await navigator.share({title:'JAMB Battle Arena',text,url:w.url})}catch{}}
    else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');}
  if(remove){storeWaiting(list.filter(x=>x.room!==remove.dataset.waitRemove));renderWaiting();toast('Challenge removed')}
});
$('#btn-notify').addEventListener('click',async()=>{
  if(!('Notification' in window)){toast('This browser no support notifications');return}
  const perm=await Notification.requestPermission();
  updateNotifyBtn();
  toast(perm==='granted'?'Notifications on — we go alert you at battle time':
    'Notifications blocked — allow am for browser settings');
  if(perm==='granted')checkWaitingTimes();
});
renderWaiting();watchWaiting();checkWaitingTimes();
$('#btn-bell').addEventListener('click',()=>{$('#sidebar-overlay').hidden=false;renderWaiting()});
$('#btn-sidebar-close').addEventListener('click',()=>{$('#sidebar-overlay').hidden=true});
$('#sidebar-overlay').addEventListener('click',e=>{if(e.target.id==='sidebar-overlay')e.currentTarget.hidden=true});
setInterval(checkWaitingTimes,15000);
function tickCountdowns(){
  $$('[data-countdown]').forEach(el=>{
    const diff=Number(el.dataset.countdown)-Date.now();
    if(diff<=0){el.textContent='Battle don open — start now';return}
    const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),
      m=Math.floor(diff%3600000/60000),sec=Math.floor(diff%60000/1000);
    el.textContent='Starts in '+(d>0?d+'d ':'')+(h>0||d>0?h+'h ':'')+m+'m '+String(sec).padStart(2,'0')+'s';
  });
}
tickCountdowns();setInterval(tickCountdowns,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkWaitingTimes();watchWaiting()}});

/* ---------- boot: invite link? ---------- */
(function boot(){
  if(params.get('c')==='1'){
    const subjects=(params.get('s')||'').split(',').filter(s=>SUBJECTS[s]);
    const items=(params.get('q')||'').split(',').map(part=>{
      const [subject,id]=part.includes(':')?part.split(':'):[subjects[0],part];
      return{subject,id:Number(id)};
    }).filter(i=>SUBJECTS[i.subject]&&Number.isInteger(i.id)&&i.id>=0&&i.id<(BANK_COUNTS[i.subject]||1000));
    if(subjects.length&&items.length>=5){
      challenge={room:params.get('room')||'invite',subjects,items,
        host:cleanName(params.get('n')||'A friend'),
        time:params.get('t')?Number(params.get('t')):null,
        hostScore:params.get('score')!==null?Number(params.get('score')):null,
        hostCorrect:params.get('correct')!==null?Number(params.get('correct')):null,
        isHost:false};
      selectedSubjects=new Set(subjects);qCount=items.length;renderSubjects();
      openLobby();
      return;
    }
  }
  show('screen-home');
})();

if('serviceWorker' in navigator){
  const hadController=!!navigator.serviceWorker.controller;
  let reloading=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(hadController&&!reloading){reloading=true;location.reload()}
  });
  window.addEventListener('load',async()=>{
    try{
      const reg=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
      reg.update();
      setInterval(()=>reg.update(),30*60*1000);
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update()});
    }catch{}
  });
}
