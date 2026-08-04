import { modules } from './data/modules.js';
import { questions } from './data/questions.js';
import { playCorrectSound, playIncorrectSound } from './audio.js';

// ---------- ALTERNADOR DE TEMA ----------
const btnTheme = document.getElementById('btn-theme');
const root = document.documentElement;

// Verifica se o usuário já escolheu um tema antes e salvou no navegador
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  root.setAttribute('data-theme', 'light');
  btnTheme.textContent = '🌙';
}

// Alterna o tema ao clicar no botão
btnTheme.addEventListener('click', () => {
  const isLight = root.getAttribute('data-theme') === 'light';
  
  if (isLight) {
    root.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
    btnTheme.textContent = '☀️';
  } else {
    root.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
    btnTheme.textContent = '🌙';
  }
});

// ---------- ESTADO ----------
const moduleProgress = modules.map(()=>false);
let currentModule = 0;
let currentSlide = 0;

let order = [];
let idx = 0;
let score = 0;
let timer = null;
let timeLeft = 15;
let answered = false;
const QTIME = 15;
const CIRC = 2 * Math.PI * 21;
let jogoEmAndamento = false;

// ---------- NAVEGAÇÃO ----------
const screens = {
  start: document.getElementById('screen-start'),
  tutorial: document.getElementById('screen-tutorial'),
  learn: document.getElementById('screen-learn'),
  module: document.getElementById('screen-module'),
  quiz: document.getElementById('screen-quiz'),
  result: document.getElementById('screen-result')
};
function show(name){
  Object.values(screens).forEach(s=>s.classList.remove('active'));
  screens[name].classList.add('active');
}

document.getElementById('btn-play').onclick = startGame;
document.getElementById('btn-howto').onclick = () => show('tutorial');
document.getElementById('btn-back-start').onclick = () => show('start');
document.getElementById('btn-start-from-tutorial').onclick = startGame;
document.getElementById('btn-again').onclick = startGame;
document.getElementById('btn-exit').onclick = () => show('start');
document.getElementById('btn-next').onclick = nextQuestion;

document.getElementById('btn-learn').onclick = () => { show('learn'); renderModuleList(); };
document.getElementById('btn-learn-back').onclick = () => show('start');
document.getElementById('btn-goto-quiz-from-learn').onclick = startGame;
document.getElementById('btn-module-back').onclick = () => { show('learn'); renderModuleList(); };
document.getElementById('btn-slide-prev').onclick = () => changeSlide(-1);
document.getElementById('btn-slide-next').onclick = () => changeSlide(1);
document.getElementById('btn-quiz-back').onclick = () => { clearInterval(timer); show('start');};

// ---------- APRENDA: HUB DE MÓDULOS ----------
function renderModuleList(){
  const list = document.getElementById('module-list');
  list.innerHTML = '';
  modules.forEach((m, i)=>{
    const card = document.createElement('button');
    card.className = 'module-card' + (moduleProgress[i] ? ' done' : '');
    card.innerHTML = `
      <div class="module-icon" style="background:${m.color}33;">${m.icon}</div>
      <div class="module-info">
        <strong>Módulo ${i+1} · ${m.title}</strong>
        <span>${m.summary}</span>
      </div>
      <div class="module-check">✓</div>
    `;
    card.onclick = () => openModule(i);
    list.appendChild(card);
  });
  const done = moduleProgress.filter(Boolean).length;
  document.getElementById('learn-progress-count').textContent = `${done}/${modules.length} módulos`;
  document.getElementById('learn-progress-bar').style.width = (done / modules.length * 100) + '%';
}

function openModule(i){
  currentModule = i;
  currentSlide = 0;
  show('module');
  renderSlide();
}

function renderSlide(){
  const m = modules[currentModule];
  const s = m.slides[currentSlide];

  document.getElementById('module-eyebrow').textContent = `Módulo ${currentModule+1} de ${modules.length}`;
  document.getElementById('module-title').textContent = m.title;
  document.getElementById('slide-title').textContent = s.title;
  document.getElementById('slide-text').innerHTML = s.text;
  document.getElementById('module-visual').innerHTML = s.visual();

  const dots = document.getElementById('slide-dots');
  dots.innerHTML = '';
  m.slides.forEach((_, i)=>{
    const dot = document.createElement('div');
    dot.className = 'slide-dot' + (i===currentSlide ? ' active' : i<currentSlide ? ' done' : '');
    dots.appendChild(dot);
  });

  document.getElementById('btn-slide-prev').style.visibility = currentSlide===0 ? 'hidden' : 'visible';
  document.getElementById('btn-slide-next').textContent =
    currentSlide === m.slides.length-1 ? 'Concluir módulo' : 'Próximo';
}

function changeSlide(dir){
  const m = modules[currentModule];
  if(dir > 0 && currentSlide === m.slides.length-1){
    moduleProgress[currentModule] = true;
    show('learn');
    renderModuleList();
    return;
  }
  currentSlide = Math.max(0, Math.min(m.slides.length-1, currentSlide+dir));
  renderSlide();
}

function startGame(){
  jogoEmAndamento = true;
  order = questions.map((q,i)=>i).sort(()=>Math.random()-0.5).slice(0, 10);
  idx = 0;
  score = 0;
  buildProgressTrack();
  show('quiz');
  loadQuestion();
}

function buildProgressTrack(){
  const track = document.getElementById('progress-track');
  track.innerHTML = '';
  for(let i=0;i<order.length;i++){
    const seg = document.createElement('div');
    seg.className = 'progress-seg';
    seg.dataset.i = i;
    track.appendChild(seg);
  }
}

function loadQuestion(){
  answered = false;
  const q = questions[order[idx]];
  document.getElementById('q-current').textContent = idx+1;
  document.getElementById('q-total').textContent = order.length;
  document.getElementById('q-score').textContent = score + ' pts';
  document.getElementById('question-visual').innerHTML = q.visual();
  document.getElementById('question-text').textContent = q.text;

  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  q.options.forEach(opt=>{
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.textContent = opt.label;
    btn.onclick = () => selectAnswer(btn, opt, q);
    grid.appendChild(btn);
  });

  document.getElementById('feedback').classList.remove('show','correct','incorrect');
  document.getElementById('btn-next').style.display = 'none';

  startTimer();
}

function startTimer(){
  clearInterval(timer);
  timeLeft = QTIME;
  updateTimerUI();
  timer = setInterval(()=>{
    timeLeft--;
    updateTimerUI();
    if(timeLeft <= 0){
      clearInterval(timer);
      if(!answered) timeUp();
    }
  }, 1000);
}

function updateTimerUI(){
  const bar = document.getElementById('timer-bar');
  const frac = timeLeft / QTIME;
  bar.style.strokeDasharray = CIRC;
  bar.style.strokeDashoffset = CIRC * (1 - frac);
  bar.style.stroke = timeLeft <= 5 ? 'var(--red)' : 'var(--orange)';
  document.getElementById('timer-num').textContent = timeLeft;
}

function timeUp() {
  answered = true;
  playIncorrectSound(); // <- Toca o som de erro por estouro de tempo
  const q = questions[order[idx]];
  const grid = document.getElementById('options-grid');
  [...grid.children].forEach(btn => {
    btn.disabled = true;
    const label = btn.textContent.trim();
    const opt = q.options.find(o => o.label === label);
    if (opt && opt.correct) btn.classList.add('correct');
  });
  showFeedback(false, q, 0, true);
}

function selectAnswer(btn, opt, q) {
  if (answered) return;
  answered = true;
  clearInterval(timer);

  const grid = document.getElementById('options-grid');
  [...grid.children].forEach(b => b.disabled = true);

  let points = 0;
  if (opt.correct) {
    playCorrectSound(); // <- Toca o som de acerto
    points = 10;
    if (timeLeft > (QTIME - 10)) points += 5;
    btn.classList.add('correct');
    score += points;
  } else {
    playIncorrectSound(); // <- Toca o som de erro
    btn.classList.add('incorrect');
    [...grid.children].forEach(b => {
      const label = b.textContent.trim();
      const o = q.options.find(x => x.label === label);
      if (o && o.correct) b.classList.add('correct');
    });
  }
  showFeedback(opt.correct, q, points, false);
}

function showFeedback(correct, q, points){
  const fb = document.getElementById('feedback');
  fb.classList.add('show', correct ? 'correct' : 'incorrect');
  document.getElementById('fb-icon').textContent = correct ? '✔' : '✕';
  document.getElementById('fb-title').textContent = correct ? 'Correto!' : 'Resposta incorreta.';
  document.getElementById('fb-explain').textContent = q.explain;
  document.getElementById('fb-points').textContent = correct ? ('+' + points) : '+0';
  document.getElementById('q-score').textContent = score + ' pts';

  const seg = document.querySelectorAll('.progress-seg')[idx];
  if(seg) seg.classList.add('filled');

  document.getElementById('btn-next').style.display = 'block';
}

function nextQuestion(){
  idx++;
  if(idx >= order.length){
    finishGame();
  } else {
    loadQuestion();
  }
}

function finishGame(){
  jogoEmAndamento = false;
  show('result');
  const maxPossible = order.length * 15;
  const pct = Math.max(0, Math.min(100, Math.round((score / (order.length*10)) * 100)));

  document.getElementById('score-num').textContent = score;

  let title, tag, stars;
  if(pct >= 80){ title='Mestre das Cores'; tag='Você domina os fundamentos da Teoria das Cores.'; stars=5; }
  else if(pct >= 50){ title='Intermediário'; tag='Bom domínio — continue praticando as harmonias de cor.'; stars=3; }
  else { title='Iniciante'; tag='Revise os conceitos básicos de cores primárias e complementares.'; stars=1; }

  document.getElementById('result-title').textContent = title;
  document.getElementById('result-tag').textContent = tag;
  document.getElementById('result-stars').innerHTML =
    '★★★★★'.split('').map((s,i)=> i<stars ? '<span class="lit">★</span>' : '★').join('');

  const bar = document.getElementById('score-bar');
  const circ = 2*Math.PI*76;
  bar.style.strokeDasharray = circ;
  bar.style.strokeDashoffset = circ;
  requestAnimationFrame(()=>{
    bar.style.strokeDashoffset = circ * (1 - pct/100);
  });


  // ==========================================
  // 1. CARREGAR O PROGRESSO (Logo ao abrir a página)
  // ==========================================
  let perguntaAtual = 0;
  let pontuacao = 0;

  function carregarProgresso() {
    const progressoSalvo = localStorage.getItem('meuQuiz_progresso')
    if (progressoSalvo) {
      const progresso = JSON.parse(progressoSalvo);
      perguntaAtual = progresso.perguntaAtual;
      pontuacao = progresso.pontuacao;
      console.log("Progresso recuperado! Voltando para a pergunts: " + perguntaAtual);
    } else {
      console.log("Novo jogo iniciado!");
    }
  }

  function responderPergunta(alternativaEscolhida) {
    const estadoAtual = {   
    perguntaAtual: perguntaAtual,
    pontuacao: pontuacao
    };

    localStorage.setItem('meuQuiz_progresso', JSON.stringify(estadoAtual));
  }

  function finalizarQuiz() {
    localStorage.removeItem('meuQuiz_progresso');

  }

  window.onload = carregarProgresso;

  window.addEventListener('beforeunload', (event) => {
  if (jogoEmAndamento) {
    event.preventDefault();
    event.returnValue = ''; 
  }
});

// ---------- GERENCIAMENTO DE PROGRESSO SALVO ----------
function saveQuizState() {
  const state = {
    order: order,
    idx: idx,
    score: score,
    jogoEmAndamento: true
  };
  localStorage.setItem('colorquest_saved_quiz', JSON.stringify(state));
  checkSavedQuiz();
}

function clearQuizState() {
  localStorage.removeItem('colorquest_saved_quiz');
  jogoEmAndamento = false;
  checkSavedQuiz();
}

function checkSavedQuiz() {
  const saved = localStorage.getItem('colorquest_saved_quiz');
  const btnResume = document.getElementById('btn-resume');
  if (btnResume) {
    btnResume.style.display = saved ? 'block' : 'none';
  }
}

function resumeGame() {
  const saved = localStorage.getItem('colorquest_saved_quiz');
  if (!saved) return;

  const state = JSON.parse(saved);
  order = state.order;
  idx = state.idx;
  score = state.score;
  jogoEmAndamento = true;

  buildProgressTrack();
  
  // Re-preenche as barras do progresso já concluídas
  const segs = document.querySelectorAll('.progress-seg');
  for (let i = 0; i < idx; i++) {
    if (segs[i]) segs[i].classList.add('filled');
  }

  show('quiz');
  loadQuestion();
}


}
