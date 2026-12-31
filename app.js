// ==========================================
// OPIc Green Lite 앱 로직 (5문항 / 15문항 전환 + 질문 선낭독)
// ==========================================
let currentMode = "15"; // '5' | '15'
let currentQIndex = 0;
let speechRate = 0.75; // 초급자 추천 기본 배속
let sentenceRepeatCount = 2;
let shadowDelaySec = 3;
let playScope = "all_loop"; // 'all_loop' | 'single_loop' | 'single_once'

let completedMap = {};
let isPlayingAll = false;
let isPausedAll = false;
let pausedSentenceIdx = -1; // -1이면 질문, 0 이상이면 해당 문장 번호
let currentPlayingSentenceIdx = -1;
let playSessionId = 0;
let shadowIntervalId = null;
window.activeUtterance = null;

function getQuestions() {
  return currentMode === "5" ? QUESTIONS_5 : QUESTIONS_15;
}

function getCompletedStorageKey() {
  return currentMode === "5" ? "opic_green5_completed_v1" : "opic_green15_completed_v1";
}

function loadModeState() {
  try {
    const savedMode = localStorage.getItem("opic_green_mode_v1");
    if (savedMode === "5" || savedMode === "15") {
      currentMode = savedMode;
    }
  } catch (e) {}
}

function saveModeState() {
  try {
    localStorage.setItem("opic_green_mode_v1", currentMode);
  } catch (e) {}
}

function loadCompletedState() {
  try {
    const raw = localStorage.getItem(getCompletedStorageKey());
    completedMap = raw ? (JSON.parse(raw) || {}) : {};
  } catch (e) {
    completedMap = {};
  }
}

function saveCompletedState() {
  try {
    localStorage.setItem(getCompletedStorageKey(), JSON.stringify(completedMap));
  } catch (e) {}
}

function updateModeButtonsUI() {
  const btn5 = document.getElementById("mode-btn-5");
  const btn15 = document.getElementById("mode-btn-15");
  const scopeOpt = document.getElementById("scope-all-option");

  if (btn5) btn5.classList.toggle("active", currentMode === "5");
  if (btn15) btn15.classList.toggle("active", currentMode === "15");
  if (scopeOpt) {
    scopeOpt.innerText = currentMode === "5" ? "Q01~Q05 전체 순환" : "Q01~Q15 전체 순환";
  }
}

function switchMode(mode) {
  if (mode !== "5" && mode !== "15") return;
  if (currentMode === mode) return;

  stopAllAudio();
  currentMode = mode;
  currentQIndex = 0;
  saveModeState();
  loadCompletedState();
  updateModeButtonsUI();
  renderTabs();
  renderQuestion();
}

function initApp() {
  loadModeState();
  loadCompletedState();
  updateModeButtonsUI();
  renderTabs();
  renderQuestion();
  setupMediaSessionHandlers();
}

// 암기 완료 체크
function toggleQuestionCompleted() {
  const list = getQuestions();
  const qId = list[currentQIndex].id;
  completedMap[qId] = !completedMap[qId];
  saveCompletedState();
  renderTabs();
  updateCompleteButtonUI();
}

function updateCompleteButtonUI() {
  const list = getQuestions();
  const qId = list[currentQIndex].id;
  const isDone = !!completedMap[qId];
  const btn = document.getElementById("complete-toggle-btn");
  if (btn) {
    btn.innerText = isDone ? "✅ 암기 완료됨" : "⬜ 암기 완료";
    btn.classList.toggle("done", isDone);
  }

  const doneCount = list.filter(q => !!completedMap[q.id]).length;
  const badge = document.getElementById("completed-count-badge");
  if (badge) {
    badge.innerText = `✅ 완료 ${doneCount} / ${list.length}`;
  }
}

// 탭 렌더링
function renderTabs() {
  const container = document.getElementById("question-tabs");
  if (!container) return;

  const list = getQuestions();
  container.innerHTML = list.map((q, idx) => {
    const isActive = idx === currentQIndex;
    const isDone = !!completedMap[q.id];
    const cls = ["tab-btn", isDone ? "done" : "", isActive ? "active" : ""].join(" ");
    const mark = isDone ? " ✅" : "";
    return `<button type="button" id="q-tab-${idx}" class="${cls}" onclick="selectQuestion(${idx})">${q.title}${mark}</button>`;
  }).join("");

  const badge = document.getElementById("progress-badge");
  if (badge) {
    badge.innerText = `${list[currentQIndex].id} (${currentQIndex + 1} / ${list.length})`;
  }

  updateCompleteButtonUI();

  const activeTab = document.getElementById(`q-tab-${currentQIndex}`);
  if (activeTab && activeTab.scrollIntoView) {
    try {
      activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    } catch (e) {}
  }
}

function selectQuestion(idx) {
  stopAllAudio();
  currentQIndex = idx;
  renderTabs();
  renderQuestion();
}

// 질문 + 문장 렌더링 (가리기 없음, 한글 발음 항상 표시)
function renderQuestion() {
  const list = getQuestions();
  const q = list[currentQIndex];

  const bundleEl = document.getElementById("q-bundle-badge");
  const typeEl = document.getElementById("q-type-badge");
  const sitEl = document.getElementById("q-situation-ko");
  const kwWrap = document.getElementById("q-catch-keywords");
  const tipEl = document.getElementById("q-strategy-tip");
  const enEl = document.getElementById("q-en");
  const pronEl = document.getElementById("q-pron");
  const koEl = document.getElementById("q-ko");

  if (bundleEl) bundleEl.innerText = q.bundle;
  if (typeEl) typeEl.innerText = q.type;
  if (sitEl) sitEl.innerText = `"${q.situationKo}"`;
  if (kwWrap) {
    kwWrap.innerHTML = q.catchKeywords.map(kw => `<span class="keyword-chip">🔑 ${kw}</span>`).join("");
  }
  if (tipEl) tipEl.innerText = q.strategyTip;
  if (enEl) enEl.innerText = `Eva: "${q.qEn}"`;
  if (pronEl) pronEl.innerText = `🗣️ ${q.qPron || ""}`;
  if (koEl) koEl.innerText = q.qKo;

  renderSentences();
  updateCarPlayMetadata();
}

function getRoleClass(roleText) {
  if (roleText.indexOf("서론") !== -1) return "intro";
  if (roleText.indexOf("결론") !== -1) return "outro";
  return "";
}

function renderSentences() {
  const list = getQuestions();
  const q = list[currentQIndex];
  const container = document.getElementById("sentence-list");
  if (!container) return;

  container.innerHTML = q.sentences.map((s, idx) => {
    const isPlayingThis = currentPlayingSentenceIdx === idx && !isPausedAll;
    const isPausedThis = currentPlayingSentenceIdx === idx && isPausedAll;
    const roleCls = getRoleClass(s.role);

    return `
      <div id="sentence-card-${idx}" class="sentence-card ${isPlayingThis ? "playing" : ""} ${isPausedThis ? "paused-card" : ""}">
        <div class="s-card-top">
          <div class="s-meta">
            <span class="s-num">#${idx + 1}</span>
            <span class="role-badge ${roleCls}">${s.role}</span>
          </div>
          <button type="button" class="btn-listen-s" onclick="speakSingleSentence(${idx})">🔊 듣기 (${sentenceRepeatCount}회)</button>
        </div>
        <p class="s-en">${s.en}</p>
        <p class="s-pron">🗣️ ${s.pron}</p>
        <p class="s-ko">${s.ko}</p>
        <div id="shadow-prompt-${idx}" class="shadow-prompt">🗣️ 지금 소리 내어 따라 말해 보세요!</div>
        <div class="shadow-bar-wrap">
          <div id="shadow-bar-${idx}" class="shadow-bar-fill"></div>
        </div>
      </div>
    `;
  }).join("");
}

// CarPlay / 블루투스 미디어 브릿지
function setupMediaSessionHandlers() {
  try {
    if ("mediaSession" in navigator) {
      navigator.mediaSession.setActionHandler("play", () => {
        if (!isPlayingAll) handlePlayPause();
      });
      navigator.mediaSession.setActionHandler("pause", () => {
        if (isPlayingAll) pausePlayAll();
      });
      navigator.mediaSession.setActionHandler("previoustrack", () => {
        const list = getQuestions();
        const prevIdx = (currentQIndex - 1 + list.length) % list.length;
        selectQuestion(prevIdx);
        startPlayAllFrom(-1);
      });
      navigator.mediaSession.setActionHandler("nexttrack", () => {
        const list = getQuestions();
        const nextIdx = (currentQIndex + 1) % list.length;
        selectQuestion(nextIdx);
        startPlayAllFrom(-1);
      });
    }
  } catch (e) {}
}

function updateCarPlayMetadata(subTitle) {
  try {
    if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      const list = getQuestions();
      const q = list[currentQIndex];
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `${q.title} (${q.bundle})`,
        artist: subTitle || q.situationKo,
        album: `OPIc Green ${currentMode}`
      });
    }
  } catch (e) {}
}

function startCarPlayStream() {
  try {
    if ("audioSession" in navigator) {
      navigator.audioSession.type = "playback";
    }
  } catch (e) {}

  try {
    const silentEl = document.getElementById("carplay-silent-audio");
    if (silentEl) {
      silentEl.volume = 0.01;
      const p = silentEl.play();
      if (p && p.catch) p.catch(() => {});
    }
  } catch (e) {}

  try {
    if ("mediaSession" in navigator) {
      navigator.mediaSession.playbackState = "playing";
    }
  } catch (e) {}
}

function stopCarPlayStream() {
  try {
    const silentEl = document.getElementById("carplay-silent-audio");
    if (silentEl) silentEl.pause();
  } catch (e) {}

  try {
    if ("mediaSession" in navigator) {
      navigator.mediaSession.playbackState = "paused";
    }
  } catch (e) {}
}

// 음성 및 쉐도잉 타이머
function clearShadowTimers() {
  if (shadowIntervalId) {
    clearInterval(shadowIntervalId);
    shadowIntervalId = null;
  }
}

function getBestEnglishVoice() {
  try {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    return (
      voices.find(v => (v.lang === "en-US" || v.lang === "en_US") && (v.name.includes("Samantha") || v.name.includes("Enhanced") || v.name.includes("Premium"))) ||
      voices.find(v => (v.lang === "en-US" || v.lang === "en_US") && (v.name.includes("Google") || v.name.includes("Natural"))) ||
      voices.find(v => v.lang === "en-US" || v.lang === "en_US") ||
      voices.find(v => v.lang && v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  } catch (e) {
    return null;
  }
}

function updateAudioUI(statusText, state) {
  const dot = document.getElementById("audio-status-dot");
  const text = document.getElementById("audio-status-text");
  const btn = document.getElementById("play-pause-btn");

  if (text) text.innerText = statusText;
  if (dot) {
    if (state === "playing") dot.style.backgroundColor = "#10b981";
    else if (state === "paused") dot.style.backgroundColor = "#f59e0b";
    else dot.style.backgroundColor = "#cbd5e1";
  }

  if (btn) {
    if (isPlayingAll) {
      btn.innerHTML = "⏸️ 일시정지";
      btn.style.backgroundColor = "#f59e0b";
    } else if (isPausedAll) {
      btn.innerHTML = pausedSentenceIdx === -1
        ? "▶️ 이어듣기 (질문부터)"
        : `▶️ 이어듣기 (#${pausedSentenceIdx + 1}번부터)`;
      btn.style.backgroundColor = "#2563eb";
    } else {
      btn.innerHTML = "▶️ 전체 연속 낭독";
      btn.style.backgroundColor = "#059669";
    }
  }
}

function highlightQuestionCard(mode) {
  const qCard = document.querySelector(".question-card");
  if (!qCard) return;

  if (mode === "playing") {
    qCard.style.backgroundColor = "#ecfdf5";
    qCard.style.borderColor = "#059669";
    qCard.style.boxShadow = "0 4px 14px rgba(5, 150, 105, 0.2)";
    try {
      qCard.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (e) {}
  } else if (mode === "paused") {
    qCard.style.backgroundColor = "#fffbeb";
    qCard.style.borderColor = "#f59e0b";
    qCard.style.boxShadow = "0 4px 14px rgba(245, 158, 11, 0.18)";
  } else {
    qCard.style.backgroundColor = "#ffffff";
    qCard.style.borderColor = "#10b981";
    qCard.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.08)";
  }
}

function highlightSentenceCard(idx, mode) {
  currentPlayingSentenceIdx = idx;
  const list = getQuestions();
  const q = list[currentQIndex];
  q.sentences.forEach((_, i) => {
    const card = document.getElementById(`sentence-card-${i}`);
    if (!card) return;
    card.classList.remove("playing", "shadowing-card", "paused-card");
    if (i === idx) {
      if (mode === "paused") card.classList.add("paused-card");
      else if (mode === "shadowing") card.classList.add("shadowing-card");
      else if (mode === "playing") card.classList.add("playing");
      try {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (e) {}
    }
  });
}

function speakSingleText(text, onFinish, forceCancel) {
  if (!("speechSynthesis" in window)) {
    alert("이 브라우저는 음성 합성을 지원하지 않습니다.");
    return;
  }

  startCarPlayStream();

  try {
    if (forceCancel) window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
  } catch (e) {}

  const utterance = new SpeechSynthesisUtterance(text);
  window.activeUtterance = utterance;

  const voice = getBestEnglishVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = "en-US";
  utterance.rate = speechRate;

  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    if (onFinish) onFinish();
  };

  utterance.onend = done;
  utterance.onerror = done;

  window.speechSynthesis.speak(utterance);
}

function speakSentenceWithRepeat(text, totalRepeats, onStepStatus, onAllDone, mySession) {
  let currentRep = 1;

  function doNextRep() {
    if (mySession !== playSessionId) return;
    if (onStepStatus) onStepStatus(currentRep, totalRepeats);

    speakSingleText(text, () => {
      if (mySession !== playSessionId) return;
      if (currentRep < totalRepeats) {
        currentRep++;
        setTimeout(() => {
          if (mySession === playSessionId) doNextRep();
        }, 350);
      } else {
        if (onAllDone) onAllDone();
      }
    }, currentRep === 1);
  }

  doNextRep();
}

function runShadowingWait(idx, mySession, onComplete) {
  if (shadowDelaySec <= 0) {
    onComplete();
    return;
  }

  highlightSentenceCard(idx, "shadowing");
  const barEl = document.getElementById(`shadow-bar-${idx}`);
  const promptEl = document.getElementById(`shadow-prompt-${idx}`);
  const totalMs = shadowDelaySec * 1000;
  const startTime = Date.now();

  if (barEl) barEl.style.width = "100%";

  clearShadowTimers();
  shadowIntervalId = setInterval(() => {
    if (mySession !== playSessionId) {
      clearShadowTimers();
      return;
    }
    const elapsed = Date.now() - startTime;
    const remainMs = Math.max(0, totalMs - elapsed);
    const remainSec = Math.ceil(remainMs / 1000);
    const pct = Math.max(0, (remainMs / totalMs) * 100);

    if (barEl) barEl.style.width = pct + "%";
    if (promptEl) promptEl.innerText = `🗣️ 지금 소리 내어 따라 말해 보세요! (${remainSec}초 남음)`;
    updateAudioUI(`🗣️ 따라 말하기 대기 중... (${remainSec}초)`, "playing");

    if (remainMs <= 0) {
      clearShadowTimers();
      onComplete();
    }
  }, 100);
}

function stopAllAudio() {
  playSessionId++;
  clearShadowTimers();
  isPlayingAll = false;
  isPausedAll = false;
  pausedSentenceIdx = -1;
  currentPlayingSentenceIdx = -1;
  try {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch (e) {}
  stopCarPlayStream();
  highlightQuestionCard("none");
  highlightSentenceCard(-1, "none");
  updateAudioUI("차량/블루투스 오디오 대기 중", "idle");
}

function pausePlayAll() {
  if (!isPlayingAll) return;
  playSessionId++;
  clearShadowTimers();
  isPlayingAll = false;
  isPausedAll = true;
  pausedSentenceIdx = currentPlayingSentenceIdx;

  try {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch (e) {}
  stopCarPlayStream();

  if (pausedSentenceIdx === -1) {
    highlightSentenceCard(-1, "none");
    highlightQuestionCard("paused");
    updateAudioUI("⏸️ 질문에서 일시정지됨", "paused");
  } else {
    highlightQuestionCard("none");
    highlightSentenceCard(pausedSentenceIdx, "paused");
    updateAudioUI(`⏸️ #${pausedSentenceIdx + 1}번 문장에서 일시정지됨`, "paused");
  }
}

function handlePlayPause() {
  if (isPlayingAll) pausePlayAll();
  else if (isPausedAll) startPlayAllFrom(pausedSentenceIdx);
  else startPlayAllFrom(-1);
}

function startPlayAllFrom(startIdx) {
  playSessionId++;
  clearShadowTimers();
  isPlayingAll = true;
  isPausedAll = false;
  const mySession = playSessionId;

  startCarPlayStream();

  function playStep(idx) {
    if (!isPlayingAll || mySession !== playSessionId) return;
    const list = getQuestions();
    const q = list[currentQIndex];

    // 1단계: 질문을 먼저 읽어준 뒤 0.6초 호흡 후 #1번 답변으로 이동
    if (idx === -1) {
      pausedSentenceIdx = -1;
      currentPlayingSentenceIdx = -1;
      highlightSentenceCard(-1, "none");
      highlightQuestionCard("playing");
      updateCarPlayMetadata(`[${q.id}] 질문 듣기`);
      updateAudioUI(`🚗 ${q.id} 질문 낭독 중...`, "playing");

      speakSingleText(q.qEn, () => {
        if (!isPlayingAll || mySession !== playSessionId) return;
        setTimeout(() => {
          if (isPlayingAll && mySession === playSessionId) {
            playStep(0);
          }
        }, 600);
      }, true);
      return;
    }

    // 모든 답변 문장이 끝난 뒤 처리
    if (idx >= q.sentences.length) {
      highlightQuestionCard("none");
      if (playScope === "all_loop") {
        currentQIndex = (currentQIndex + 1) % list.length;
        pausedSentenceIdx = -1;
        renderTabs();
        renderQuestion();
        playStep(-1);
      } else if (playScope === "single_loop") {
        pausedSentenceIdx = -1;
        playStep(-1);
      } else {
        isPlayingAll = false;
        isPausedAll = false;
        pausedSentenceIdx = -1;
        stopCarPlayStream();
        highlightSentenceCard(-1, "none");
        updateAudioUI("현재 문항 낭독 완료!", "idle");
      }
      return;
    }

    // 2단계: 답변 문장 순차 낭독
    highlightQuestionCard("none");
    pausedSentenceIdx = idx;
    highlightSentenceCard(idx, "playing");

    speakSentenceWithRepeat(
      q.sentences[idx].en,
      sentenceRepeatCount,
      (rep, total) => {
        const repLabel = total > 1 ? ` (${rep}/${total}회)` : "";
        updateCarPlayMetadata(`[${q.id}] #${idx + 1}/${q.sentences.length}${repLabel}`);
        updateAudioUI(`🚗 ${q.id} #${idx + 1}/${q.sentences.length} 낭독 중${repLabel}`, "playing");
      },
      () => {
        if (!isPlayingAll || mySession !== playSessionId) return;
        runShadowingWait(idx, mySession, () => {
          if (isPlayingAll && mySession === playSessionId) {
            playStep(idx + 1);
          }
        });
      },
      mySession
    );
  }

  playStep(startIdx);
}

function speakQuestion() {
  stopAllAudio();
  const mySession = ++playSessionId;
  const list = getQuestions();
  const q = list[currentQIndex];
  highlightQuestionCard("playing");
  updateCarPlayMetadata("질문 듣기: " + q.situationKo);
  updateAudioUI("🚗 CarPlay로 에바 질문 낭독 중...", "playing");
  speakSingleText(q.qEn, () => {
    if (mySession === playSessionId) {
      highlightQuestionCard("none");
      stopCarPlayStream();
      updateAudioUI("차량/블루투스 오디오 대기 중", "idle");
    }
  }, true);
}

function speakSingleSentence(idx) {
  stopAllAudio();
  const mySession = ++playSessionId;
  const list = getQuestions();
  const q = list[currentQIndex];
  highlightSentenceCard(idx, "playing");

  speakSentenceWithRepeat(
    q.sentences[idx].en,
    sentenceRepeatCount,
    (rep, total) => {
      const repLabel = total > 1 ? ` (${rep}/${total}회)` : "";
      updateCarPlayMetadata(`문장 #${idx + 1}${repLabel}`);
      updateAudioUI(`🚗 #${idx + 1}번 문장 낭독 중${repLabel}`, "playing");
    },
    () => {
      if (mySession !== playSessionId) return;
      runShadowingWait(idx, mySession, () => {
        if (mySession === playSessionId) {
          stopCarPlayStream();
          highlightSentenceCard(-1, "none");
          updateAudioUI("차량/블루투스 오디오 대기 중", "idle");
        }
      });
    },
    mySession
  );
}

// 옵션 변경 핸들러
function changeSpeed(val) {
  speechRate = parseFloat(val);
}

function changeSentenceRepeat(val) {
  sentenceRepeatCount = parseInt(val, 10) || 1;
  renderSentences();
}

function changeShadowDelay(val) {
  shadowDelaySec = parseInt(val, 10) || 0;
}

function changePlayScope(val) {
  playScope = val;
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    getBestEnglishVoice();
  };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
