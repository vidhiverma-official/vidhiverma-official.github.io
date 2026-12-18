/*
 * REWIND — Vidhi Verma portfolio
 * Cassette controls, Side A / Side B switching, case drawer, Intro Mix player.
 * Case-study copy lives in index.html; no content is generated here except
 * the tape counter and audio status messages.
 */
"use strict";

document.getElementById("year").textContent = new Date().getFullYear();
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

var cassette = document.getElementById("cassette");
var sideA = document.getElementById("sideA");
var sideB = document.getElementById("sideB");
var sideIndicator = document.getElementById("sideIndicator");
var currentSide = "a";

/* ---------- Side A / Side B ---------- */
function showSide(side, instant) {
  if (side === currentSide && !instant) {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    return;
  }
  function swap() {
    currentSide = side;
    sideA.hidden = side !== "a";
    sideB.hidden = side !== "b";
    sideIndicator.textContent = side === "a" ? "SIDE A" : "SIDE B";
    document.querySelectorAll("[data-go-side]").forEach(function (btn) {
      var target = side === "a" ? "b" : "a";
      btn.setAttribute("data-go-side", target);
      btn.textContent = side === "a" ? "Flip to Side B →" : "← Flip to Side A";
    });
    document.querySelectorAll(".side-link").forEach(function (btn) {
      var active = btn.getAttribute("data-side") === side;
      btn.classList.toggle("is-active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    try { history.replaceState(null, "", side === "b" ? "#side-b" : "#side-a"); } catch (e) {}
    cassette.classList.remove("is-flipping");
  }
  if (instant || reducedMotion) { swap(); return; }
  cassette.classList.add("is-flipping");
  setTimeout(swap, 280);
}

document.querySelectorAll(".side-link").forEach(function (btn) {
  btn.addEventListener("click", function () {
    showSide(btn.getAttribute("data-side"));
    document.getElementById("top").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
});
document.querySelectorAll("[data-go-side]").forEach(function (btn) {
  btn.addEventListener("click", function () { showSide(btn.getAttribute("data-go-side")); });
});
document.getElementById("flipSideBtn").addEventListener("click", function () {
  showSide(currentSide === "a" ? "b" : "a");
});
document.getElementById("logoHome").addEventListener("click", function (e) {
  e.preventDefault();
  showSide("a");
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});
if (window.location.hash.indexOf("side-b") !== -1 || window.location.hash.indexOf("story") !== -1) {
  showSide("b", true);
}

/* ---------- Play / pause + tape counter ---------- */
var playing = false;
var seconds = 0;
var timer = null;
var tapeTime = document.getElementById("tapeTime");
var playBtn = document.getElementById("playToggleBtn");
var heroPlayBtn = document.getElementById("heroPlayBtn");

function formatTime(totalSeconds) {
  var m = Math.floor(totalSeconds / 60);
  var s = totalSeconds % 60;
  return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
}
function setPlaying(on) {
  playing = on;
  cassette.classList.toggle("is-playing", on);
  playBtn.textContent = on ? "❚❚" : "▶";
  playBtn.setAttribute("aria-pressed", String(on));
  playBtn.setAttribute("aria-label", on ? "Pause tape" : "Play tape");
  heroPlayBtn.textContent = on ? "❚❚ Pause the tape" : "▶ Press play — hear the reels";
  if (on) {
    timer = setInterval(function () {
      seconds += 1;
      tapeTime.textContent = formatTime(seconds);
    }, 1000);
  } else {
    clearInterval(timer);
  }
}
function togglePlayWithAudio() {
  var turnOn = !playing;
  setPlaying(turnOn);
  if (turnOn) {
    if (typeof startAudio === "function") startAudio();
  } else if (typeof audio !== "undefined" && audio) {
    audio.pause();
  }
}
playBtn.addEventListener("click", togglePlayWithAudio);
heroPlayBtn.addEventListener("click", togglePlayWithAudio);

/* ---------- Track navigation (prev / next / drag) ---------- */
var trackRows = Array.prototype.slice.call(document.querySelectorAll(".track-row"));
var activeTrack = 0;

function goTrack(index, open) {
  activeTrack = ((index % trackRows.length) + trackRows.length) % trackRows.length;
  trackRows.forEach(function (row, i) { row.classList.toggle("is-next", i === activeTrack); });
  if (currentSide !== "a") showSide("a", true);
  trackRows[activeTrack].scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "center"
  });
  if (open) openDrawer(trackRows[activeTrack].getAttribute("data-case"));
}
document.getElementById("nextTrackBtn").addEventListener("click", function () { goTrack(activeTrack + 1, false); });
document.getElementById("prevTrackBtn").addEventListener("click", function () { goTrack(activeTrack - 1, false); });

var reelWindow = document.getElementById("reelWindow");
var dragStartX = null;
reelWindow.addEventListener("pointerdown", function (e) {
  dragStartX = e.clientX;
  try { reelWindow.setPointerCapture(e.pointerId); } catch (err) {}
});
reelWindow.addEventListener("pointerup", function (e) {
  if (dragStartX === null) return;
  var dx = e.clientX - dragStartX;
  dragStartX = null;
  if (dx < -45) goTrack(activeTrack + 1, false);
  else if (dx > 45) goTrack(activeTrack - 1, false);
  else togglePlayWithAudio();
});
reelWindow.addEventListener("pointercancel", function () { dragStartX = null; });

/* ---------- Case drawer ---------- */
var drawer = document.getElementById("caseDrawer");
var backdrop = document.getElementById("drawerBackdrop");
var drawerClose = document.getElementById("drawerClose");
var lastFocused = null;

function openDrawer(caseId) {
  document.querySelectorAll(".case-detail").forEach(function (detail) {
    detail.hidden = detail.getAttribute("data-detail") !== caseId;
  });
  lastFocused = document.activeElement;
  backdrop.hidden = false;
  drawer.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(function () {
    backdrop.classList.add("is-open");
    drawer.classList.add("is-open");
  });
  drawerClose.focus({ preventScroll: true });
}
function closeDrawer() {
  backdrop.classList.remove("is-open");
  drawer.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(function () {
    backdrop.hidden = true;
    drawer.hidden = true;
  }, reducedMotion ? 0 : 340);
  if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
}
trackRows.forEach(function (row, i) {
  row.addEventListener("click", function () {
    activeTrack = i;
    trackRows.forEach(function (r, j) { r.classList.toggle("is-next", j === i); });
    openDrawer(row.getAttribute("data-case"));
  });
});
drawerClose.addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !drawer.hidden) closeDrawer();
});

/* ---------- Animated counters (drawer metrics) ---------- */
function animateCounter(el) {
  var target = parseFloat(el.getAttribute("data-count"));
  var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
  var duration = reducedMotion ? 0 : 1100;
  if (!duration) {
    el.textContent = decimals ? target.toFixed(decimals) : Math.round(target).toLocaleString("en-IN");
    return;
  }
  var start = null;
  function step(ts) {
    if (!start) start = ts;
    var p = Math.min((ts - start) / duration, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    var value = target * eased;
    el.textContent = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-IN");
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var counterIO = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll(".counter").forEach(function (el) { counterIO.observe(el); });

/* ---------- Intro Mix audio ---------- */
var audio = document.getElementById("introAudio");
var mixPlayBtn = document.getElementById("mixPlayBtn");
var mixStatus = document.getElementById("mixStatus");
var mixFill = document.getElementById("mixProgressFill");
var mixCurrent = document.getElementById("mixCurrent");
var mixDuration = document.getElementById("mixDuration");
var NO_RECORDING_MSG = "Recording in production — transcript below meanwhile. (Drop the final file at audio/intro-mix.mp3 — see README.)";

function mixUi(isPlaying) {
  mixPlayBtn.textContent = isPlaying ? "❚❚" : "▶";
  mixPlayBtn.setAttribute("aria-pressed", String(isPlaying));
  mixPlayBtn.setAttribute("aria-label", isPlaying ? "Pause intro mix" : "Play intro mix");
}
function startAudio() {
  mixStatus.textContent = "Loading intro mix…";
  fetch("audio/status.json")
    .then(function (res) { return res.json(); })
    .then(function (status) {
      if (!status || !status.ready) throw new Error("not-ready");
      return audio.play();
    })
    .catch(function () {
      mixStatus.textContent = NO_RECORDING_MSG;
      mixUi(false);
    });
}
mixPlayBtn.addEventListener("click", function () {
  if (!audio.paused) { audio.pause(); return; }
  startAudio();
});
audio.addEventListener("playing", function () {
  mixUi(true);
  if (!playing) setPlaying(true);
  var transcriptBox = document.querySelector(".transcript");
  if (transcriptBox) transcriptBox.open = true;
  mixStatus.textContent = "Now playing — Side A: The Intro Mix.";
});
audio.addEventListener("pause", function () {
  mixUi(false);
  if (playing) setPlaying(false);
  if (audio.currentTime > 0 && !audio.ended) mixStatus.textContent = "Paused — Side A: The Intro Mix.";
});
audio.addEventListener("loadedmetadata", function () {
  if (isFinite(audio.duration)) {
    mixDuration.textContent = formatTime(Math.round(audio.duration)).replace(/^0/, "");
  }
});
audio.addEventListener("timeupdate", function () {
  if (isFinite(audio.duration) && audio.duration > 0) {
    mixFill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
    mixCurrent.textContent = formatTime(Math.floor(audio.currentTime)).replace(/^0/, "");
  }
});
audio.addEventListener("ended", function () {
  mixUi(false);
  if (playing) setPlaying(false);
  sentenceEls.forEach(function (el) { el.classList.remove("is-active", "is-done"); });
  wordEls.forEach(function (w) { w.classList.remove("is-active", "is-upcoming"); });
  mixStatus.textContent = "Finished — flip to Side B for the liner notes.";
});
var audioSource = audio.querySelector("source");
if (audioSource) {
  audioSource.addEventListener("error", function () {
    mixStatus.textContent = NO_RECORDING_MSG;
    mixUi(false);
  });
}
document.getElementById("introMixBtn").addEventListener("click", function () {
  if (currentSide !== "a") showSide("a", true);
  setTimeout(function () {
    document.getElementById("introMix").scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth", block: "center"
    });
    if (audio.paused) mixPlayBtn.click();
  }, 60);
});

/* ---------- Transcript follow-along highlight ---------- */
/* Sentence start times (seconds) aligned to the natural pauses detected in
   audio/intro-mix.mp3. If the transcript is edited and the counts no longer
   match, timing falls back to a length-proportional estimate. */
var sentenceEls = [];
var SENTENCE_BOUNDS = [0.0, 4.6, 11.0, 23.55, 32.7, 41.0, 48.75, 50.68, 55.05, 59.72, 64.8, 69.8, 71.2, 75.4, 79.8, 86.05, 87.4, 88.65, 91.45, 95.5];
var wordEls = [];
var sentenceWords = [];
(function initTranscript() {
  var el = document.getElementById("transcriptText");
  if (!el) return;
  var parts = el.textContent.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  el.textContent = "";
  parts.forEach(function (part, i) {
    var span = document.createElement("span");
    span.className = "t-sent";
    var words = part.split(/\s+/).filter(Boolean);
    var thisWords = [];
    words.forEach(function (word, wi) {
      var wspan = document.createElement("span");
      wspan.className = "t-word is-upcoming";
      wspan.textContent = word;
      span.appendChild(wspan);
      thisWords.push(wspan);
      wordEls.push(wspan);
      if (wi < words.length - 1) span.appendChild(document.createTextNode(" "));
    });
    sentenceWords.push(thisWords);
    el.appendChild(span);
    sentenceEls.push(span);
    if (i < parts.length - 1) el.appendChild(document.createTextNode(" "));
  });
})();
function updateTranscriptHighlight() {
  if (!sentenceEls.length) return;
  if (!audio.duration || audio.currentTime === 0) {
    sentenceEls.forEach(function (el) { el.classList.remove("is-active", "is-done"); });
    wordEls.forEach(function (w) { w.classList.remove("is-active"); w.classList.add("is-upcoming"); });
    return;
  }
  var bounds = SENTENCE_BOUNDS;
  if (bounds.length !== sentenceEls.length) {
    var total = sentenceEls.reduce(function (sum, el) { return sum + el.textContent.length; }, 0);
    bounds = [0];
    var acc = 0;
    for (var k = 0; k < sentenceEls.length - 1; k++) {
      acc += sentenceEls[k].textContent.length;
      bounds.push(acc / total * audio.duration);
    }
  }
  var t = audio.currentTime;
  var idx = 0;
  for (var i = 0; i < bounds.length; i++) { if (t >= bounds[i]) idx = i; }
  if (idx > sentenceEls.length - 1) idx = sentenceEls.length - 1;
  sentenceEls.forEach(function (el, i) {
    el.classList.toggle("is-active", i === idx);
    el.classList.toggle("is-done", i < idx);
  });
  /* Otter-style word-level highlight within the active sentence */
  var wordsHere = sentenceWords[idx] || [];
  if (wordsHere.length) {
    var start = bounds[idx];
    var end = idx + 1 < bounds.length ? bounds[idx + 1] : audio.duration;
    var frac = (t - start) / Math.max(end - start, 0.001);
    if (frac < 0) frac = 0;
    if (frac > 0.999) frac = 0.999;
    var totalW = wordsHere.reduce(function (sum, w) { return sum + w.textContent.length + 1; }, 0);
    var localIdx = 0;
    var accW = 0;
    for (var wi = 0; wi < wordsHere.length; wi++) {
      accW += wordsHere[wi].textContent.length + 1;
      if (frac * totalW <= accW) { localIdx = wi; break; }
      localIdx = wi;
    }
    var globalIdx = 0;
    for (var si = 0; si < idx; si++) globalIdx += sentenceWords[si].length;
    globalIdx += localIdx;
    wordEls.forEach(function (w, wi2) {
      w.classList.toggle("is-active", wi2 === globalIdx);
      w.classList.toggle("is-upcoming", wi2 > globalIdx);
    });
  }
}
audio.addEventListener("timeupdate", updateTranscriptHighlight);
audio.addEventListener("seeked", updateTranscriptHighlight);
