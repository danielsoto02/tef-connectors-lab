const D=window.CONNECTOR_DATA;
const $=id=>document.getElementById(id);
let questions=[],index=0,answered=false,streak=0,best=Number(localStorage.getItem("tefV2Best")||0);
let stats=JSON.parse(localStorage.getItem("tefV2Stats")||'{"correct":0,"total":0,"types":{}}');
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const norm=s=>s.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"'").replace(/[.,!?;:]/g,"").trim();
function buildQuestions(){
 const e=D.equiv.map((q,i)=>({type:"equiv",id:"e"+i,data:q}));
 const b=D.blanks.map((q,i)=>({type:"blank",id:"b"+i,data:q}));
 const g=D.groupQuestions.map((q,i)=>({type:"group",id:"g"+i,data:q}));
 return shuffle([...e,...b,...g,...e.map(x=>({...x,id:x.id+"r"})),...b.map(x=>({...x,id:x.id+"r"}))]);
}
function start(){questions=buildQuestions();index=0;renderQuestion();renderStats();}
function groupName(id){return D.groups.find(g=>g.id===id)?.name||""}
function renderQuestion(){
 answered=false;const q=questions[index];$("questionCounter").textContent=`${index+1} / ${questions.length}`;
 $("feedback").hidden=true;$("checkBtn").hidden=false;$("nextBtn").hidden=true;
 $("answerArea").innerHTML="";$("targetLine").textContent="";
 $("difficulty").textContent=q.type==="group"?"MEMORY":"CORE";
 if(q.type==="equiv") renderEquiv(q.data);
 if(q.type==="blank") renderBlank(q.data);
 if(q.type==="group") renderGroup(q.data);
}
function renderEquiv(q){
 $("typeTag").textContent="EQUIVALENT EXPRESSIONS";
 $("prompt").textContent="Choose every expression that could replace the connector without changing the meaning in this sentence.";
 const escaped=q[0].replace(q[1],`<strong>${q[1]}</strong>`);
 $("sentence").innerHTML=escaped;$("targetLine").innerHTML=`Connector to match: <strong>${q[1]}</strong>`;
 const opts=shuffle(q[2].map((v,i)=>({v,ok:q[3].includes(i)})));
 $("answerArea").innerHTML=`<div class="exercise-block"><div class="exercise-title"><span class="step">1</span><div><strong>Find the equivalents</strong><small>Select all correct answers.</small></div></div><div class="option-list">${opts.map((o,i)=>`<label class="choice"><input type="checkbox" data-answer="${o.ok}" value="${o.v}"><span>${o.v}</span></label>`).join("")}</div></div>`;
 $("answerArea").dataset.kind="equiv";
}
function renderBlank(q){
 $("typeTag").textContent="FILL THE BLANK";
 $("prompt").textContent="Write one connector that completes the sentence naturally. Pay attention to meaning and grammar.";
 $("sentence").innerHTML=q.sentence.replace("__________","<strong>__________</strong>");
 $("targetLine").textContent="Type your answer in French. Accents are recommended.";
 $("answerArea").innerHTML=`<div class="exercise-block"><div class="exercise-title"><span class="step">1</span><div><strong>Your connector</strong><small>One answer is enough; accepted alternatives are checked.</small></div></div><input id="blankInput" class="text-answer" autocomplete="off" autocapitalize="sentences" placeholder="Écrivez votre réponse…"><p class="blank-hint">${q.hint}</p></div>`;
 $("answerArea").dataset.kind="blank";
}
function renderGroup(q){
 $("typeTag").textContent="MEMORIZE THE GROUP";
 $("prompt").textContent="This group is shown without its label. Select the missing members that complete the same family.";
 $("sentence").innerHTML=`<div class="group-memory"><div class="given-label">Already in the group</div><div class="chips">${q.given.map(x=>`<span class="chip">${x}</span>`).join("")}</div><div class="missing-label">Find the missing members</div></div>`;
 $("targetLine").textContent="Select all expressions that belong to this same group.";
 const opts=shuffle(q.pool.map(v=>({v,ok:q.missing.includes(v)})));
 $("answerArea").innerHTML=`<div class="exercise-block"><div class="exercise-title"><span class="step">1</span><div><strong>Complete the family</strong><small>Select every missing member.</small></div></div><div class="option-list">${opts.map(o=>`<label class="choice"><input type="checkbox" data-answer="${o.ok}" value="${o.v}"><span>${o.v}</span></label>`).join("")}</div></div>`;
 $("answerArea").dataset.kind="group";
}
function check(){
 if(answered)return;const q=questions[index];let correct=false,detail="";
 if(q.type==="equiv"||q.type==="group"){
  const selected=[...$("answerArea").querySelectorAll('input:checked')];
  const expected=q.type==="equiv"?q.data[3].map(i=>q.data[2][i]):q.data.missing;
  const vals=selected.map(x=>x.value);
  correct=vals.length===expected.length&&expected.every(x=>vals.includes(x));
  selected.forEach(el=>{const label=el.closest("label");const ok=el.dataset.answer==="true";label.classList.add(ok?"correct":"incorrect")});
  $("answerArea").querySelectorAll('input:not(:checked)').forEach(el=>{if(el.dataset.answer==="true")el.closest("label").classList.add("correct")});
  detail=q.type==="equiv"?`Equivalent here: ${expected.join(" · ")}.`:`Missing members: ${expected.join(" · ")}.`;
 }else{
  const val=$("blankInput").value;correct=q.data.answers.some(a=>norm(a)===norm(val));
  $("blankInput").classList.add(correct?"correct":"incorrect");
  detail=`Accepted answer${q.data.answers.length>1?"s":""}: ${q.data.answers.join(" / ")}.`;
 }
 stats.total++;if(correct){stats.correct++;streak++;best=Math.max(best,streak)}else streak=0;
 stats.types[q.type]=stats.types[q.type]||{correct:0,total:0};stats.types[q.type].total++;if(correct)stats.types[q.type].correct++;
 localStorage.setItem("tefV2Stats",JSON.stringify(stats));localStorage.setItem("tefV2Best",best);
 answered=true;
 const fb=$("feedback");fb.hidden=false;fb.className="feedback "+(correct?"good":"bad");
 fb.innerHTML=`<strong>${correct?"Excellent — correct!":"Not quite — keep learning."}</strong>${detail}<br>${q.type==="blank"?q.data.why:q.type==="group"?q.data.why:"Think about whether the alternatives preserve the same relationship in this context."}`;
 $("checkBtn").hidden=true;$("nextBtn").hidden=false;renderStats();
}
function next(){index++;if(index>=questions.length)questions=buildQuestions(),index=0;renderQuestion()}
function renderStats(){
 $("masteredCount").textContent=stats.correct;$("streakCount").textContent=best;
 $("accuracyCount").textContent=stats.total?Math.round(stats.correct/stats.total*100)+"%":"—";
 $("progressAccuracy").textContent=stats.total?Math.round(stats.correct/stats.total*100)+"%":"—";
 $("progressFill").style.width=(stats.total?stats.correct/stats.total*100:0)+"%";
 $("progressSummary").textContent=`${stats.correct} correct answers out of ${stats.total} attempts. Best streak: ${best}.`;
 $("typeProgress").innerHTML=[["equiv","Equivalent expressions"],["blank","Fill the blank"],["group","Complete the group"]].map(([k,n])=>{const s=stats.types[k]||{correct:0,total:0};return `<div class="progress-row"><span>${n}</span><strong>${s.total?Math.round(s.correct/s.total*100)+"%":"Not practised"}</strong></div>`}).join("");
}
function renderLibrary(){
 $("libraryGroups").innerHTML=D.groups.map(g=>`<article class="library-group"><h3>${g.name}</h3><p class="muted">${g.desc}</p><div class="chips">${g.members.map(m=>`<span class="chip">${m}</span>`).join("")}</div></article>`).join("");
}
function switchView(view){
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 document.querySelectorAll(".view").forEach(v=>v.hidden=v.id!==view+"View");
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
$("checkBtn").addEventListener("click",check);$("nextBtn").addEventListener("click",next);
$("shuffleBtn").addEventListener("click",()=>{questions=buildQuestions();index=0;renderQuestion()});
$("typeFilter").addEventListener("change",e=>{const t=e.target.value;questions=buildQuestions().filter(q=>t==="all"||q.type===t);index=0;renderQuestion()});
$("resetBtn").addEventListener("click",()=>{if(confirm("Reset all your practice history on this device?")){stats={correct:0,total:0,types:{}};best=0;localStorage.removeItem("tefV2Stats");localStorage.removeItem("tefV2Best");renderStats()}});
renderLibrary();start();
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").hidden=false});
$("installBtn").addEventListener("click",async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").hidden=true}else alert("On iPhone: open this site in Safari, tap Share, then Add to Home Screen.")});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));