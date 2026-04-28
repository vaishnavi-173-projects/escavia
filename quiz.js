// ============================================================
// ESCAVIA — Quiz Page Logic
// ============================================================
(function () {
  let teamData = null, db = null, timerInterval = null;
  let solvedState = [], violationCount = 0, challengeEnded = false;
  let currentQ = 0, currentQuestions = [];

  // DOM refs
  const $ = id => document.getElementById(id);
  const $card = $('cardContainer'), $timer = $('timerDisplay');
  const $teamName = $('teamNameDisplay'), $strip = $('progressStrip');
  const $finalClue = $('finalClue'), $finalClueMsg = $('finalClueMsg');
  const $toasts = $('toastContainer'), $errorBox = $('errorBox'), $errorMsg = $('errorMsg');
  const $prevBtn = $('prevBtn'), $nextBtn = $('nextBtn');
  const $fsPrompt = $('fullscreenPrompt'), $enterFs = $('enterFullscreenBtn');
  const $violOverlay = $('violationOverlay'), $violTitle = $('violationTitle');
  const $violDesc = $('violationDesc'), $violDismiss = $('violationDismissBtn');
  const $termOverlay = $('terminationOverlay'), $termCounter = $('terminationCounter');
  const $timeUpOverlay = $('timeUpOverlay'), $timeUpDesc = $('timeUpDesc');

  function showToast(msg, type = 'warn') {
    const t = document.createElement('div');
    t.className = 'toast ' + type; t.textContent = msg;
    $toasts.appendChild(t);
    setTimeout(() => { t.style.animation = 'slideOut .3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3000);
  }

  function showError(msg) {
    $errorBox.style.display = 'block';
    $errorMsg.textContent = msg;
    document.querySelector('.carousel-wrap').style.display = 'none';
    document.querySelector('.nav-bar').style.display = 'none';
    $strip.style.display = 'none';
    $fsPrompt.classList.add('hidden');
  }

  // === Progress strip ===
  function renderStrip() {
    $strip.innerHTML = '';
    currentQuestions.forEach((q, i) => {
      const d = document.createElement('div');
      d.className = 'prog-dot' + (solvedState[i] ? ' solved' : '') + (i === currentQ ? ' active' : '');
      d.textContent = String(i + 1).padStart(2, '0');
      d.title = q.title + (solvedState[i] ? ' ✅' : '');
      d.onclick = () => goTo(i);
      $strip.appendChild(d);
    });
    const lbl = document.createElement('span');
    lbl.className = 'prog-label';
    const solved = solvedState.filter(Boolean).length;
    lbl.textContent = solved + ' / ' + currentQuestions.length + ' solved';
    $strip.appendChild(lbl);
  }

  // === Card rendering (one at a time) ===
  function renderCard() {
    const q = currentQuestions[currentQ];
    const s = solvedState[currentQ];
    $card.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'q-card' + (s ? ' solved' : '');
    card.id = 'activeCard';
    card.innerHTML =
      '<div class="q-card-head"><div class="q-num"><div class="q-num-badge">' +
      String(currentQ + 1).padStart(2, '0') + '</div><span class="q-cat">' + q.icon + ' ' + q.category +
      '</span></div><span class="q-badge ' + (s ? 'done' : 'unsolved') + '">' +
      (s ? '✅ SOLVED' : '🔴 UNSOLVED') + '</span></div>' +
      '<div class="q-title">' + q.title + '</div>' +
      '<div class="q-text">' + q.question + '</div>' +
      (q.code ? '<pre class="q-code">' + escapeHTML(q.code) + '</pre>' : '') +
      '<div class="q-hint">💡 ' + q.hint + '</div>' +
      '<div class="q-form"><input type="text" class="q-input" id="answerInput" placeholder="Type your answer..." ' +
      (s ? 'disabled' : '') + ' autocomplete="off">' +
      '<button class="q-submit" id="submitBtn" ' + (s ? 'disabled' : '') + '>' +
      (s ? '✅' : 'Submit') + '</button></div>' +
      '<div class="q-feedback" id="feedback"></div>';
    $card.appendChild(card);

    // Attach events
    const input = $('answerInput'), btn = $('submitBtn');
    if (!s) {
      btn.onclick = () => submitAnswer();
      input.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submitAnswer(); } };
      setTimeout(() => input.focus(), 100);
    }

    // Nav buttons
    $prevBtn.disabled = currentQ === 0;
    $nextBtn.disabled = currentQ === currentQuestions.length - 1;
    renderStrip();
  }

  function goTo(idx) {
    if (idx < 0 || idx >= currentQuestions.length) return;
    currentQ = idx;
    renderCard();
  }

  $prevBtn.onclick = () => goTo(currentQ - 1);
  $nextBtn.onclick = () => goTo(currentQ + 1);

  // === Submit answer ===
  async function submitAnswer() {
    if (challengeEnded || solvedState[currentQ]) return;
    const input = $('answerInput'), fb = $('feedback'), card = $('activeCard');
    const answer = input.value.trim();
    if (!answer) { fb.textContent = 'Please enter an answer.'; fb.className = 'q-feedback error'; return; }

    if (checkAnswer(currentQuestions, currentQ, answer)) {
      solvedState[currentQ] = true;
      fb.textContent = '✅ Correct!'; fb.className = 'q-feedback success';
      card.classList.add('solved');
      input.disabled = true;
      $('submitBtn').disabled = true;
      $('submitBtn').textContent = '✅';
      renderStrip();

      try {
        const { error } = await db.from('teams').update({ solved: [...solvedState] }).eq('id', teamData.id);
        if (error) console.error('Update failed:', error);
      } catch (e) { console.error(e); }

      if (solvedState.every(Boolean)) {
        $finalClue.classList.add('visible');
        $finalClueMsg.textContent = ESCAVIA_CONFIG.finalClue;
        $finalClue.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Auto-advance to next unsolved after 800ms
        setTimeout(() => {
          const next = solvedState.findIndex((v, i) => !v && i > currentQ);
          const fallback = solvedState.findIndex(v => !v);
          goTo(next !== -1 ? next : (fallback !== -1 ? fallback : currentQ));
        }, 800);
      }
    } else {
      fb.textContent = '❌ Incorrect, try again.'; fb.className = 'q-feedback error';
      card.classList.add('shake');
      setTimeout(() => card.classList.remove('shake'), 400);
      input.value = ''; input.focus();
    }
  }

  // === Finish ===
  $('finishBtn').addEventListener('click', async () => {
    if (challengeEnded) return;
    challengeEnded = true; clearInterval(timerInterval);
    try { await db.from('teams').update({ end_time: new Date().toISOString(), completed: true }).eq('id', teamData.id); } catch (e) {}
    window.location.href = 'result.html';
  });

  // === Timer (called AFTER fetch) ===
  function startTimer() {
    const startMs = new Date(teamData.start_time).getTime();
    const limitMs = ESCAVIA_CONFIG.timeLimitMinutes * 60 * 1000;
    const deadline = startMs + limitMs;

    function tick() {
      if (challengeEnded) return;
      const remaining = deadline - Date.now();
      if (remaining <= 0) { $timer.textContent = '00:00'; clearInterval(timerInterval); handleTimeUp(); return; }
      $timer.textContent = formatTime(remaining);
      $timer.classList.toggle('warning', remaining < 300000);
    }
    tick();
    timerInterval = setInterval(tick, 1000);
  }

  async function handleTimeUp() {
    if (challengeEnded) return;
    challengeEnded = true;
    try { await db.from('teams').update({ end_time: new Date().toISOString(), completed: true }).eq('id', teamData.id); } catch (e) {}
    const solved = solvedState.filter(Boolean).length;
    $timeUpDesc.textContent = 'Your team ran out of time. Questions solved: ' + solved + ' / ' + currentQuestions.length;
    $timeUpOverlay.classList.remove('hidden');
  }
  $('timeUpResultBtn').onclick = () => { window.location.href = 'result.html'; };

  // === Anti-Cheat (registered AFTER fetch in initAntiCheat) ===
  function initAntiCheat() {
    // 1. Tab switching — registered AFTER teamData is set
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !challengeEnded && teamData) recordViolation('You switched tabs! Return immediately.');
    });
    // 2. Copy/Cut/Paste
    ['copy', 'cut', 'paste'].forEach(evt => {
      document.addEventListener(evt, e => { e.preventDefault(); showToast('Copying/pasting is not allowed.', 'error'); });
    });
    // 3. Right-click
    document.addEventListener('contextmenu', e => { e.preventDefault(); showToast('Right-click is disabled.', 'error'); });
    // 4. Keyboard shortcuts
    document.addEventListener('keydown', e => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && 'IJC'.includes((e.key || '').toUpperCase())) ||
        (e.ctrlKey && 'US'.includes((e.key || '').toUpperCase())) ||
        (e.ctrlKey && e.key === 'a' && e.target.tagName !== 'INPUT')) {
        e.preventDefault(); showToast('Developer tools are disabled.', 'error');
      }
    });
    // 5. Fullscreen exit
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && !challengeEnded && teamData) recordViolation('You exited fullscreen. Violation recorded.');
    });
  }

  $enterFs.onclick = () => {
    document.documentElement.requestFullscreen().then(() => $fsPrompt.classList.add('hidden')).catch(() => $fsPrompt.classList.add('hidden'));
  };
  $violDismiss.onclick = () => {
    $violOverlay.classList.add('hidden');
    document.documentElement.requestFullscreen().catch(() => {});
  };

  async function recordViolation(msg) {
    if (challengeEnded || !teamData) return;
    violationCount++;
    try { await db.from('teams').update({ violations: violationCount }).eq('id', teamData.id); } catch (e) {}
    if (violationCount >= ESCAVIA_CONFIG.maxViolations) { handleTermination(); return; }
    $violTitle.textContent = '⚠️ Violation #' + violationCount;
    $violDesc.textContent = msg;
    $violOverlay.classList.remove('hidden');
  }

  async function handleTermination() {
    challengeEnded = true; clearInterval(timerInterval);
    $violOverlay.classList.add('hidden');
    try { await db.from('teams').update({ end_time: new Date().toISOString(), completed: true }).eq('id', teamData.id); } catch (e) {}
    $termOverlay.classList.remove('hidden');
    let sec = 5;
    const iv = setInterval(() => {
      sec--; $termCounter.textContent = 'Redirecting in ' + sec + ' seconds...';
      if (sec <= 0) { clearInterval(iv); clearTeamId(); window.location.href = 'index.html'; }
    }, 1000);
  }

  // === Init ===
  async function init() {
    const teamId = getTeamId();
    if (!teamId) { showError('Session not found. Please start again.'); return; }

    db = initSupabase();
    if (!db) { showError('Cannot connect to database. Check your internet connection.'); return; }

    // Connection test
    try {
      const { error: pingErr } = await db.from('teams').select('id').limit(1);
      if (pingErr) throw pingErr;
    } catch (e) {
      showError('Cannot connect to database. Check your internet connection.');
      return;
    }

    // Fetch team
    try {
      const { data, error } = await db.from('teams').select('*').eq('id', teamId).single();
      if (error || !data) throw error || new Error('Team not found');
      if (data.completed) { window.location.href = 'result.html'; return; }
      teamData = data;
    } catch (e) {
      console.error(e);
      showError('Session not found or expired. Please start again.');
      return;
    }

    // Set up UI — AFTER successful fetch
    $teamName.textContent = teamData.team_name;
    const assignedSet = teamData.question_set || 'A';
    currentQuestions = QUESTION_SETS[assignedSet];
    solvedState = teamData.solved || Array(ESCAVIA_CONFIG.questionCount).fill(false);
    violationCount = teamData.violations || 0;

    renderCard();
    startTimer();       // BUG 3 fix: timer starts AFTER fetch
    initAntiCheat();    // BUG 4 fix: anti-cheat registers AFTER teamData is set

    if (solvedState.every(Boolean)) {
      $finalClue.classList.add('visible');
      $finalClueMsg.textContent = ESCAVIA_CONFIG.finalClue;
    }
  }

  init();
})();
