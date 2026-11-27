const $ = (id) => document.getElementById(id);
const learned = new Set(JSON.parse(localStorage.getItem("wordbook-learned") || "[]"));
let mode = "cards", flashWords = [...WORDS], flashIndex = 0, flipped = false;
let quizPool = [], quizCurrent = null, quizAnswered = false, quizCorrect = 0, quizCount = 0;

function saveLearned(){localStorage.setItem("wordbook-learned",JSON.stringify([...learned]));updateStats();}
function keyOf(w){return w.section+"|"+w.word+"|"+w.meaning;}
function updateStats(){
  $("totalCount").textContent=WORDS.length;
  $("learnedCount").textContent=learned.size;
  const pct=Math.round(learned.size/WORDS.length*100);
  $("progressPercent").textContent=pct+"%";$("progressBar").style.width=pct+"%";
}
function renderList(){
  const q=$("searchInput").value.trim().toLowerCase(), section=$("sectionFilter").value, sort=$("sortFilter").value;
  let list=WORDS.filter(w=>(section==="all"||w.section===section)&&(!q||(w.word+" "+w.meaning+" "+w.part).toLowerCase().includes(q)));
  if(sort==="az")list.sort((a,b)=>a.word.localeCompare(b.word));
  if(sort==="learned")list.sort((a,b)=>Number(learned.has(keyOf(a)))-Number(learned.has(keyOf(b))));
  $("resultCount").textContent=`${list.length} 件`;
  $("wordList").innerHTML=list.map(w=>`<article class="word-item">
    <div><div class="word-en">${escapeHtml(w.word)}</div><div class="word-ja">${escapeHtml(w.meaning)}</div>
    <div class="word-meta"><span class="pill">${w.section}</span><span class="part-label">${w.part}</span></div></div>
    <button class="learn-toggle ${learned.has(keyOf(w))?"done":""}" data-key="${escapeAttr(keyOf(w))}">${learned.has(keyOf(w))?"✓ 覚えた":"未習得"}</button>
  </article>`).join("");
  $("emptyMessage").classList.toggle("hidden",list.length!==0);
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
function setMode(next){
  mode=next;
  document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.mode===next));
  $("listMode").classList.toggle("hidden",next!=="cards");
  $("flashMode").classList.toggle("hidden",next!=="flash");
  $("quizMode").classList.toggle("hidden",next!=="quiz");
  if(next==="flash")renderFlash();
  if(next==="quiz"&&!quizCurrent)startQuiz();
}
function renderFlash(){
  if(!flashWords.length)return;
  const w=flashWords[flashIndex];$("flashSection").textContent=w.section;
  $("flashCounter").textContent=`${flashIndex+1} / ${flashWords.length}`;
  $("flashPart").textContent=w.part;$("flashWord").textContent=flipped?w.meaning:w.word;
  $("flashMeaning").textContent=flipped?w.word:"タップして答えを見る";
  $("markFlash").textContent=learned.has(keyOf(w))?"✓ 覚えた":"覚えた！";
}
function moveFlash(n){flashIndex=(flashIndex+n+flashWords.length)%flashWords.length;flipped=false;renderFlash();}
function startQuiz(){
  quizPool=[...WORDS].sort(()=>Math.random()-.5);quizCorrect=0;quizCount=0;nextQuiz();
}
function nextQuiz(){
  if(!quizPool.length)quizPool=[...WORDS].sort(()=>Math.random()-.5);
  quizCurrent=quizPool.pop();quizAnswered=false;
  const askMeaning=Math.random()>.25;
  $("quizDirection").textContent=askMeaning?"次の英単語の意味は？":"次の日本語にあたる英単語は？";
  $("quizQuestion").textContent=askMeaning?quizCurrent.word:quizCurrent.meaning;
  $("quizSection").textContent=quizCurrent.section;
  const answer=askMeaning?quizCurrent.meaning:quizCurrent.word;
  const options=[quizCurrent,...WORDS.filter(w=>w!==quizCurrent)].sort(()=>Math.random()-.5).slice(0,4).sort((a,b)=>a===quizCurrent?-1:b===quizCurrent?1:Math.random()-.5);
  $("quizChoices").innerHTML=options.map(w=>`<button class="choice" data-answer="${escapeAttr(askMeaning?w.meaning:w.word)}">${escapeHtml(askMeaning?w.meaning:w.word)}</button>`).join("");
  $("quizChoices").dataset.correct=answer;
  $("quizFeedback").textContent="";$("quizFeedback").className="feedback";
  $("nextQuestion").disabled=true;$("nextQuestion").textContent="次の問題へ";
  $("quizScore").textContent=`正解 ${quizCorrect} / ${quizCount}`;
}
function answerQuiz(button){
  if(quizAnswered)return;quizAnswered=true;quizCount++;
  const correct=$("quizChoices").dataset.correct;
  const isCorrect=button.dataset.answer===correct;
  if(isCorrect){quizCorrect++;learned.add(keyOf(quizCurrent));saveLearned();}
  document.querySelectorAll(".choice").forEach(b=>{b.disabled=true;if(b.dataset.answer===correct)b.classList.add("correct");});
  if(!isCorrect)button.classList.add("wrong");
  $("quizFeedback").textContent=isCorrect?"正解！":"不正解。正解は「"+correct+"」です。";
  $("quizFeedback").classList.add(isCorrect?"good":"bad");
  $("quizScore").textContent=`正解 ${quizCorrect} / ${quizCount}`;
  $("nextQuestion").disabled=false;
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
$("searchInput").addEventListener("input",renderList);
$("sectionFilter").addEventListener("change",renderList);
$("sortFilter").addEventListener("change",renderList);
$("wordList").addEventListener("click",e=>{
  const b=e.target.closest(".learn-toggle");if(!b)return;
  const k=b.dataset.key;learned.has(k)?learned.delete(k):learned.add(k);saveLearned();renderList();
});
$("resetLearned").addEventListener("click",()=>{if(confirm("学習記録をすべてリセットしますか？")){learned.clear();saveLearned();renderList();}});
$("flashCard").addEventListener("click",()=>{flipped=!flipped;renderFlash();});
$("prevFlash").addEventListener("click",()=>moveFlash(-1));
$("nextFlash").addEventListener("click",()=>moveFlash(1));
$("markFlash").addEventListener("click",()=>{const w=flashWords[flashIndex];learned.add(keyOf(w));saveLearned();moveFlash(1);});
$("shuffleFlash").addEventListener("click",()=>{flashWords.sort(()=>Math.random()-.5);flashIndex=0;flipped=false;renderFlash();});
$("quizChoices").addEventListener("click",e=>{const b=e.target.closest(".choice");if(b)answerQuiz(b);});
$("nextQuestion").addEventListener("click",nextQuiz);
$("restartQuiz").addEventListener("click",startQuiz);
updateStats();renderList();renderFlash();