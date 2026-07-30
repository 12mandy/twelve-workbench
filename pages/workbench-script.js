(function () {
  "use strict";

  var WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  var CIRCUMFERENCE = 2 * Math.PI * 30;
  var CHECKIN_TARGET = 300;
  var CHECKIN_KEYS = ["readaloud", "quotes", "articles", "hotspots"];

  var BLESSINGS = [
    "每一天都是新的开始，愿你满怀希望出发。",
    "生活不会辜负每一个努力的人，加油！",
    "心中有光，脚下有路，未来可期。",
    "今天也是充满希望的一天，微笑面对吧。",
    "你现在的努力，是为了将来更好的自己。",
    "愿你所求皆如愿，所行化坦途。",
    "不念过往，不畏将来，活在当下。",
    "每一个认真生活的日子，都值得被铭记。",
    "坚持很难，但坚持下来一定很酷。",
    "世界很大，愿你永远保持热爱与好奇。",
    "星光不问赶路人，时光不负有心人。",
    "人生没有白走的路，每一步都算数。",
    "做自己的太阳，无需凭借谁的光。",
    "种一棵树最好的时间是十年前，其次是现在。",
    "你不必生来勇敢，但你可以选择坚强。"
  ];

  function $(id) { return document.querySelector('[data-dom-id="' + id + '"]'); }

  function greetingByHour() {
    var h = new Date().getHours();
    if (h < 11) return "早上好，十二";
    if (h < 14) return "中午好，十二";
    if (h < 18) return "下午好，十二";
    return "晚上好，十二";
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  var CHECKIN_STORE_KEY = "twelve_checkin_v1";

  function loadCheckinData() {
    try {
      var raw = localStorage.getItem(CHECKIN_STORE_KEY);
      var data = raw ? JSON.parse(raw) : {};
      if (data.date !== todayStr()) { data = { date: todayStr(), modules: {} }; }
      CHECKIN_KEYS.forEach(function (k) { if (!data.modules[k]) { data.modules[k] = { seconds: 0, lastActive: 0 }; } });
      return data;
    } catch (e) { return { date: todayStr(), modules: {} }; }
  }

  function saveCheckinData(data) { try { localStorage.setItem(CHECKIN_STORE_KEY, JSON.stringify(data)); } catch (e) {} }

  var activeCheckinKey = null;
  var activeStartTime = 0;

  function startTracking(key) {
    accumulateCurrent();
    activeCheckinKey = key;
    activeStartTime = Date.now();
    try { sessionStorage.setItem("twelve_active_checkin_key", key); } catch (e) {}
  }

  function accumulateCurrent() {
    if (!activeCheckinKey || activeStartTime === 0) return;
    var elapsed = Math.floor((Date.now() - activeStartTime) / 1000);
    if (elapsed <= 0) return;
    var data = loadCheckinData();
    if (!data.modules[activeCheckinKey]) { data.modules[activeCheckinKey] = { seconds: 0, lastActive: 0 }; }
    data.modules[activeCheckinKey].seconds += elapsed;
    data.modules[activeCheckinKey].lastActive = Date.now();
    saveCheckinData(data);
    activeStartTime = Date.now();
  }

  function resumeTracking() {
    try {
      var key = sessionStorage.getItem("twelve_active_checkin_key");
      if (key && CHECKIN_KEYS.indexOf(key) >= 0) { activeCheckinKey = key; activeStartTime = Date.now(); }
    } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    var card = e.target.closest(".module-card");
    if (card) { var key = card.getAttribute("data-checkin-key"); if (key) startTracking(key); }
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { accumulateCurrent(); } else { resumeTracking(); }
  });

  window.addEventListener("beforeunload", function () { accumulateCurrent(); });

  function updateSyncChip() {
    var chip = $("sync-chip"); var text = $("sync-text");
    var st = TwelveStore.getSyncState(); var online = (typeof st.online === "boolean") ? st.online : navigator.onLine;
    var status = st.status;
    chip.classList.remove("synced", "offline", "syncing");
    if (!online) { chip.classList.add("offline"); text.textContent = "未连接"; }
    else if (status === "syncing") { chip.classList.add("syncing"); text.textContent = "同步中"; }
    else if (status === "synced") { chip.classList.add("synced"); text.textContent = "已同步"; }
    else { chip.classList.add("offline"); text.textContent = "未连接"; }
  }

  function renderDateHeader() {
    var now = new Date();
    $("date-big").textContent = (now.getMonth() + 1) + "月" + now.getDate() + "日";
    $("date-week").textContent = WEEKDAYS[now.getDay()];
    $("greeting").textContent = greetingByHour();
  }

  function renderBlessing() {
    var idx = new Date().getDate() % BLESSINGS.length;
    $("blessing-quote").textContent = BLESSINGS[idx];
  }

  function renderModuleCounts(data) {
    var todayReadAloud = (data.readAloud || []).filter(function (r) { return r.date === todayStr(); });
    var raCount = (data.readAloudArticles || []).length || todayReadAloud.length;
    $("count-readaloud").textContent = "今日" + raCount + "篇";
    $("count-reading").textContent = (data.quotes || []).length + "条";
    $("count-excerpt").textContent = (data.excerpts || []).length + "条";
    $("count-news").textContent = (data.news || []).length + "条";
  }

  function computeProgress() {
    var checkinData = loadCheckinData();
    var modules = CHECKIN_KEYS.map(function (k) {
      var m = checkinData.modules[k] || { seconds: 0 };
      return { name: k === "readaloud" ? "跟读" : k === "quotes" ? "金句" : k === "articles" ? "网评" : "热点", done: m.seconds >= CHECKIN_TARGET };
    });
    var doneCount = modules.filter(function (m) { return m.done; }).length;
    return { done: doneCount, total: 4, modules: modules };
  }

  function renderProgress() {
    var p = computeProgress();
    var pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
    $("progress-percent").textContent = pct + "%";
    $("progress-count").textContent = p.done + "/" + p.total;
    var indicator = $("progress-indicator");
    indicator.setAttribute("stroke-dasharray", CIRCUMFERENCE.toFixed(2));
    var offset = CIRCUMFERENCE * (1 - pct / 100);
    indicator.setAttribute("stroke-dashoffset", offset.toFixed(2));
    var chipsEl = $("progress-chips"); chipsEl.innerHTML = "";
    p.modules.forEach(function (m) {
      var span = document.createElement("span");
      span.className = "module-chip" + (m.done ? " done" : "");
      span.textContent = m.name;
      chipsEl.appendChild(span);
    });
  }

  function renderCheckin() {
    var checkinData = loadCheckinData();
    CHECKIN_KEYS.forEach(function (k) {
      var m = checkinData.modules[k] || { seconds: 0 };
      var minutes = Math.floor(m.seconds / 60);
      var pct = Math.min(100, Math.round((m.seconds / CHECKIN_TARGET) * 100));
      var done = m.seconds >= CHECKIN_TARGET;
      var fillEl = $("checkin-fill-" + k);
      var timeEl = $("checkin-time-" + k);
      var statusEl = $("checkin-status-" + k);
      if (fillEl) fillEl.style.width = pct + "%";
      if (timeEl) timeEl.textContent = minutes + "分钟";
      if (statusEl) {
        statusEl.classList.toggle("done", done);
        if (done) { statusEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'; }
      }
    });
    var allDone = CHECKIN_KEYS.every(function (k) { return (checkinData.modules[k] || {}).seconds >= CHECKIN_TARGET; });
    var hintEl = $("checkin-hint");
    if (hintEl) { hintEl.textContent = allDone ? "今日全部打卡完成！" : "每个板块停留5分钟即打卡成功"; }
  }

  function renderAll() {
    var data = TwelveStore.load();
    renderDateHeader();
    renderBlessing();
    renderModuleCounts(data);
    renderProgress();
    renderCheckin();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    updateSyncChip();
    resumeTracking();
    try { TwelveStore.fetchFromBackend().then(function() { renderAll(); }); } catch(e) {}
    window.addEventListener("twelve:sync-change", updateSyncChip);
    window.addEventListener("online", updateSyncChip);
    window.addEventListener("offline", updateSyncChip);
    setInterval(function () { accumulateCurrent(); renderProgress(); renderCheckin(); }, 30000);
  });
})();
