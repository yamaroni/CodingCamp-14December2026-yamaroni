// === STORAGE MODULE ===

const KEYS = {
  TASKS: "tld_tasks",
  LINKS: "tld_links",
};

const storageModule = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? [];
    } catch {
      return [];
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // silently swallow errors
    }
  },
};

// === CLOCK MODULE ===

const clockModule = {
  getGreeting(h) {
    if (h >= 5 && h <= 11) return "Good Morning ☀️";
    if (h >= 12 && h <= 17) return "Good Afternoon 🌤️";
    if (h >= 18 && h <= 20) return "Good Evening 🌆";
    return "Good Night 🌙"; // 21–23 and 0–4
  },
  formatTime(d) {
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  },
  formatDate(d) {
    return new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(d);
  },
  tick() {
    const d = new Date();
    document.getElementById("greeting").textContent = this.getGreeting(d.getHours());
    document.getElementById("clock").textContent = this.formatTime(d);
    document.getElementById("date").textContent = this.formatDate(d);
  },
  start() {
    this.tick();
    setInterval(() => this.tick(), 1000);
  },
};

// === TIMER MODULE ===

const TOTAL_SECONDS = 1500;
let remaining;
let intervalId = null;
remaining = TOTAL_SECONDS;

const timerModule = {
  formatTime(s) {
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  },
  updateDisplay() {
    document.getElementById("timer-display").textContent = this.formatTime(remaining);
    const degrees = (remaining / TOTAL_SECONDS) * 360;
    document.querySelector(".timer-ring").style.setProperty("--timer-progress", `${degrees}deg`);
  },
  start() {
    intervalId = setInterval(() => this.tick(), 1000);
    document.getElementById("btn-start").disabled = true;
    document.getElementById("btn-stop").disabled = false;
  },
  stop() {
    clearInterval(intervalId);
    intervalId = null;
    document.getElementById("btn-start").disabled = false;
    document.getElementById("btn-stop").disabled = true;
  },
  reset() {
    this.stop();
    remaining = TOTAL_SECONDS;
    this.updateDisplay();
  },
};

// === TODO MODULE ===

// === LINKS MODULE ===

// === INIT ===
