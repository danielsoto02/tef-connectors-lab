const GROUPS = {
  chronology: {label:"Chronology / sequence", desc:"Shows when something happens or moves the story forward.", connectors:["À ce moment-là","Ensuite","Puis","Aussitôt","Peu après","Quelques instants plus tard","Soudain","Pendant ce temps","Une fois sur place"]},
  addition: {label:"Addition / further information", desc:"Adds another detail, fact or reaction.", connectors:["De plus","Par ailleurs","En outre","Également"]},
  explanation: {label:"Explanation / cause", desc:"Explains why something happened or gives a reason.", connectors:["En effet","Car","Puisque","Étant donné que"]},
  contrast: {label:"Contrast / opposition", desc:"Introduces a different, unexpected or opposing idea.", connectors:["Cependant","Pourtant","Toutefois","Malgré cela","En revanche"]},
  consequence: {label:"Consequence / result", desc:"Introduces the result or consequence of an event.", connectors:["Alors","Ainsi","Par conséquent","C'est pourquoi","Grâce à cela","À la suite de cet événement"]},
  conclusion: {label:"Conclusion / outcome", desc:"Brings the story to a close or summarizes the final outcome.", connectors:["Finalement","Heureusement","En fin de compte","Pour terminer"]}
};

const QUESTIONS = [
 {group:"chronology",target:"Ensuite",sentence:"<mark>Ensuite</mark>, le médecin a fermé la clinique, car il était déjà tard.",translation:"Next, the doctor closed the clinic because it was already late.",equiv:["Puis","Peu après"],options:["Puis","Peu après","Cependant","De plus"],functions:["chronology"]},
 {group:"chronology",target:"Soudain",sentence:"<mark>Soudain</mark>, un jeune homme est entré dans la salle d'attente alors que le docteur rangeait ses dossiers.",translation:"Suddenly, a young man entered the waiting room while the doctor was putting away his files.",equiv:["Tout à coup"],options:["Tout à coup","Peu après","En effet","Par conséquent"],functions:["chronology"]},
 {group:"chronology",target:"À ce moment-là",sentence:"<mark>À ce moment-là</mark>, les enfants ont aperçu le fromager qui préparait ses produits.",translation:"At that moment, the children spotted the cheesemonger, who was preparing his products.",equiv:["À cet instant"],options:["À cet instant","Cependant","De plus","Grâce à cela"],functions:["chronology"]},
 {group:"chronology",target:"Peu après",sentence:"<mark>Peu après</mark>, les pompiers sont arrivés tandis que les voisins attendaient devant l'immeuble.",translation:"Shortly afterwards, the firefighters arrived while the neighbours were waiting outside the building.",equiv:["Quelques instants plus tard"],options:["Quelques instants plus tard","En revanche","En effet","Finalement"],functions:["chronology"]},
 {group:"chronology",target:"Pendant ce temps",sentence:"<mark>Pendant ce temps</mark>, les parents discutaient avec le commerçant pendant que les enfants visitaient la ferme.",translation:"Meanwhile, the parents were talking with the shopkeeper while the children were visiting the farm.",equiv:["Dans le même temps"],options:["Dans le même temps","Par conséquent","Toutefois","Heureusement"],functions:["chronology"]},
 {group:"addition",target:"De plus",sentence:"<mark>De plus</mark>, plusieurs habitants ont proposé leur aide alors que les bénévoles nettoyaient la rivière.",translation:"Furthermore, several residents offered to help while the volunteers were cleaning the river.",equiv:["En outre","Par ailleurs"],options:["En outre","Par ailleurs","Cependant","Finalement"],functions:["addition"]},
 {group:"addition",target:"Par ailleurs",sentence:"<mark>Par ailleurs</mark>, la mairie a annoncé qu'elle organiserait une nouvelle journée de nettoyage au printemps.",translation:"Moreover, the town hall announced that it would organize another clean-up day in the spring.",equiv:["En outre","De plus"],options:["En outre","De plus","Soudain","À cause de"],functions:["addition"]},
 {group:"addition",target:"Également",sentence:"Le directeur a également remercié les employés qui avaient travaillé toute la nuit.",translation:"The director also thanked the employees who had worked all night.",equiv:["Aussi","De même"],options:["Aussi","De même","Pourtant","Dès lors"],functions:["addition"]},
 {group:"explanation",target:"En effet",sentence:"<mark>En effet</mark>, la route était devenue impraticable après les fortes pluies qui avaient commencé la veille.",translation:"Indeed, the road had become impassable after the heavy rain that had started the day before.",equiv:["Effectivement"],options:["Effectivement","Car","Cependant","Ensuite"],functions:["explanation"]},
 {group:"explanation",target:"Puisque",sentence:"<mark>Puisque</mark> le magasin était déjà fermé, les clients ont décidé de revenir le lendemain.",translation:"Since the shop was already closed, the customers decided to come back the next day.",equiv:["Étant donné que","Comme"],options:["Étant donné que","Comme","Pourtant","Finalement"],functions:["explanation"]},
 {group:"explanation",target:"Grâce à",sentence:"<mark>Grâce à</mark> l'intervention rapide des voisins, la famille a pu sortir de la maison qui se remplissait de fumée.",translation:"Thanks to the neighbours' quick intervention, the family was able to leave the house that was filling with smoke.",equiv:["Avec l'aide de"],options:["Avec l'aide de","À cause de","En revanche","Peu après"],functions:["explanation"]},
 {group:"explanation",target:"À cause de",sentence:"<mark>À cause de</mark> la panne d'électricité, les commerçants ont dû fermer leurs boutiques plus tôt que prévu.",translation:"Because of the power outage, the shopkeepers had to close their stores earlier than expected.",equiv:["En raison de"],options:["En raison de","Grâce à","De plus","Ainsi"],functions:["explanation"]},
 {group:"contrast",target:"Cependant",sentence:"Le jeune homme semblait très calme. <mark>Cependant</mark>, ses mains tremblaient tandis qu'il expliquait ce qui s'était passé.",translation:"The young man seemed very calm. However, his hands were trembling as he explained what had happened.",equiv:["Toutefois","Pourtant"],options:["Toutefois","Pourtant","Ensuite","En effet"],functions:["contrast"]},
 {group:"contrast",target:"Malgré cela",sentence:"La pluie ne s'arrêtait pas. <mark>Malgré cela</mark>, les bénévoles ont continué leur travail jusqu'à la fin de la journée.",translation:"The rain wouldn't stop. Despite that, the volunteers continued working until the end of the day.",equiv:["Néanmoins","Toutefois"],options:["Néanmoins","Toutefois","Par conséquent","De plus"],functions:["contrast"]},
 {group:"contrast",target:"En revanche",sentence:"Le premier trajet était assez long. <mark>En revanche</mark>, le retour s'est déroulé rapidement, car la circulation était fluide.",translation:"The first journey was quite long. By contrast, the return trip went quickly because traffic was flowing smoothly.",equiv:["À l'inverse"],options:["À l'inverse","Cependant","Grâce à cela","Peu après"],functions:["contrast"]},
 {group:"consequence",target:"Par conséquent",sentence:"Le pont était endommagé depuis plusieurs semaines. <mark>Par conséquent</mark>, les autorités ont décidé de fermer la route.",translation:"The bridge had been damaged for several weeks. Consequently, the authorities decided to close the road.",equiv:["Ainsi","C'est pourquoi"],options:["Ainsi","C'est pourquoi","Cependant","En outre"],functions:["consequence"]},
 {group:"consequence",target:"C'est pourquoi",sentence:"Le docteur avait reconnu le nom de son ancienne amie. <mark>C'est pourquoi</mark>, il a invité le jeune homme à entrer dans son bureau.",translation:"The doctor had recognized his old friend's name. That's why he invited the young man into his office.",equiv:["Voilà pourquoi","Par conséquent"],options:["Voilà pourquoi","Par conséquent","Pourtant","Soudain"],functions:["consequence"]},
 {group:"consequence",target:"À la suite de cet événement",sentence:"<mark>À la suite de cet événement</mark>, la municipalité a décidé d'améliorer la sécurité autour de la rivière.",translation:"Following this event, the municipality decided to improve safety around the river.",equiv:["Après cet incident"],options:["Après cet incident","En raison de cet événement","De plus","Heureusement"],functions:["consequence"]},
 {group:"conclusion",target:"Finalement",sentence:"<mark>Finalement</mark>, les enfants ont pu visiter la ferme et leurs parents ont découvert les différentes étapes de fabrication du fromage.",translation:"In the end, the children were able to visit the farm and their parents discovered the different stages of cheese-making.",equiv:["En fin de compte"],options:["En fin de compte","Pour terminer","Cependant","Aussitôt"],functions:["conclusion"]},
 {group:"conclusion",target:"Heureusement",sentence:"<mark>Heureusement</mark>, personne n'a été blessé lorsque la branche est tombée pendant l'orage.",translation:"Fortunately, no one was injured when the branch fell during the storm.",equiv:["Par chance","Fort heureusement"],options:["Par chance","Fort heureusement","En revanche","Ensuite"],functions:["conclusion"]}
];

const $ = id => document.getElementById(id);
const STORE = "tef-connectors-lab-v1";
let state = JSON.parse(localStorage.getItem(STORE) || '{"answered":0,"correct":0,"streak":0,"bestStreak":0,"byGroup":{}}');
let queue = [], index = 0, current = null, checked = false;
let deferredInstall = null;

function save(){localStorage.setItem(STORE,JSON.stringify(state));updateStats();}
function updateStats(){
  $("statDone").textContent=state.answered;
  $("statAccuracy").textContent=state.answered?Math.round(state.correct/state.answered*100)+"%":"—";
  $("statStreak").textContent=state.bestStreak;
  $("overall").textContent=state.answered?Math.round(state.correct/state.answered*100)+"%":"—";
  $("barFill").style.width=(state.answered?state.correct/state.answered*100:0)+"%";
  $("progressText").textContent=state.answered?`${state.correct} fully correct answer(s) out of ${state.answered} completed question(s). Keep practising to improve your accuracy.`:"Complete exercises to build your learning history.";
  const box=$("groupProgress"); box.innerHTML="";
  Object.entries(GROUPS).forEach(([key,g])=>{
    const v=state.byGroup[key]||{answered:0,correct:0}; const pct=v.answered?Math.round(v.correct/v.answered*100):0;
    box.insertAdjacentHTML("beforeend",`<div class="group-row"><div class="group-row-top"><span>${g.label}</span><span>${v.answered?pct+"%":"Not practised"}</span></div><div class="bar"><div style="width:${pct}%"></div></div></div>`);
  });
}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function filteredQuestions(){const f=$("filter").value;return QUESTIONS.filter(q=>f==="all"||q.group===f)}
function startQueue(){queue=shuffle(filteredQuestions());index=0;renderQuestion()}
function fillFilters(){
  Object.entries(GROUPS).forEach(([k,g])=>{
    $("filter").insertAdjacentHTML("beforeend",`<option value="${k}">${g.label}</option>`);
  });
}
function renderQuestion(){
  checked=false; current=queue[index%queue.length];
  $("counter").textContent=`${(index%queue.length)+1} / ${queue.length}`;
  $("groupTag").textContent=GROUPS[current.group].label.toUpperCase();
  $("sentence").innerHTML=current.sentence;
  $("translation").textContent=current.translation;
  $("target").textContent=current.target;
  $("equivalentOptions").innerHTML="";
  shuffle(current.options).forEach(opt=>{
    $("equivalentOptions").insertAdjacentHTML("beforeend",`<label class="choice"><input type="checkbox" value="${opt}"><span>${opt}</span></label>`);
  });
  $("groupOptions").innerHTML="";
  Object.entries(GROUPS).forEach(([key,g])=>{
    $("groupOptions").insertAdjacentHTML("beforeend",`<label class="choice"><input type="checkbox" value="${key}"><span>${g.label}</span></label>`);
  });
  $("feedback").hidden=true;$("check").hidden=false;$("next").hidden=true;
}
function selected(container){return [...$(container).querySelectorAll("input:checked")].map(x=>x.value)}
function sameSet(a,b){return a.length===b.length&&a.every(x=>b.includes(x))}
function markChoices(container,correct){
  $(container).querySelectorAll(".choice").forEach(label=>{
    const input=label.querySelector("input");
    if(correct.includes(input.value))label.classList.add("correct");
    else if(input.checked)label.classList.add("wrong");
    input.disabled=true;
  });
}
function check(){
  if(checked)return;
  const eq=selected("equivalentOptions"), fn=selected("groupOptions");
  if(!eq.length||!fn.length){$("feedback").hidden=false;$("feedback").className="feedback partial";$("feedback").textContent="Choose at least one equivalent and one function group before checking.";return;}
  checked=true;
  const eqOK=sameSet(eq,current.equiv), fnOK=sameSet(fn,current.functions), allOK=eqOK&&fnOK;
  const correct=allOK?1:0;
  state.answered++;state.correct+=correct;state.streak=allOK?state.streak+1:0;state.bestStreak=Math.max(state.bestStreak,state.streak);
  const g=state.byGroup[current.group]||(state.byGroup[current.group]={answered:0,correct:0});g.answered++;g.correct+=correct;save();
  markChoices("equivalentOptions",current.equiv);markChoices("groupOptions",current.functions);
  const f=$("feedback");f.hidden=false;f.className="feedback "+(allOK?"good":"partial");
  const eqText=current.equiv.join(" · "), fnText=current.functions.map(k=>GROUPS[k].label).join(", ");
  f.innerHTML=`<strong>${allOK?"Excellent — both parts are correct!":"Good practice. Review the answers below."}</strong><div><b>Equivalent(s):</b> ${eqText}</div><div><b>Function:</b> ${fnText}</div><div style="margin-top:7px">${GROUPS[current.group].desc}</div>`;
  $("check").hidden=true;$("next").hidden=false;
}
function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.hidden=true);
  $(name).hidden=false;
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.view===name));
  if(name==="progress")updateStats();
}
function renderLibrary(){
  $("libraryContent").innerHTML="";
  Object.entries(GROUPS).forEach(([key,g])=>{
    const chips=g.connectors.map(c=>`<span class="chip">${c}</span>`).join("");
    $("libraryContent").insertAdjacentHTML("beforeend",`<article class="library-group"><h3>${g.label}</h3><p>${g.desc}</p><div class="chips">${chips}</div><button class="small-action" data-group="${key}">Practise this group →</button></article>`);
  });
}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showView(t.dataset.view)));
$("filter").addEventListener("change",startQueue);
$("check").addEventListener("click",check);
$("next").addEventListener("click",()=>{index++;if(index>=queue.length){queue=shuffle(filteredQuestions());index=0;}renderQuestion();});
$("reset").addEventListener("click",()=>{if(confirm("Delete all practice progress saved on this device?")){state={answered:0,correct:0,streak:0,bestStreak:0,byGroup:{}};save();}});
$("libraryContent").addEventListener("click",e=>{const b=e.target.closest("[data-group]");if(!b)return;$("filter").value=b.dataset.group;startQueue();showView("practice");});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").hidden=false;});
$("installBtn").addEventListener("click",async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("installBtn").hidden=true;});
fillFilters();renderLibrary();startQueue();updateStats();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
