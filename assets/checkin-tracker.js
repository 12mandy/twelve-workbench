/* ============================================================
   十二 · 跨页面打卡追踪器
   每个模块页面加载时自动追踪对应的打卡模块，
   离开时累积时间到 localStorage。
   与首页 workbench.html 中的日历打卡完全联动。
   ============================================================ */

(function () {
  "use strict";

  var CHECKIN_TARGET = 300; // 5分钟 = 300秒
  var CK_STORE = "twelve_checkin_v2";

  var activeKey = null;
  var activeStart = 0;
  var tickTimer = null;

  function loadCkData() {
    try { var raw = localStorage.getItem(CK_STORE); return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
  }
  function saveCkData(data) { try { localStorage.setItem(CK_STORE, JSON.stringify(data)); } catch (e) {} }

  function dateStr(y, m, d) {
    return y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  }

  function accumActive() {
    if (!activeKey || activeStart === 0) return;
    var elapsed = Math.floor((Date.now() - activeStart) / 1000);
    if (elapsed <= 0) return;
    var now = new Date();
    var today = dateStr(now.getFullYear(), now.getMonth(), now.getDate());
    var data = loadCkData();
    if (!data[today]) data[today] = {};
    data[today][activeKey] = (data[today][activeKey] || 0) + elapsed;
    saveCkData(data);
    activeStart = Date.now();
  }

  // moduleKey: "readaloud" | "quotes" | "articles" | "hotspots"
  function startTracking(moduleKey) {
    activeKey = moduleKey;
    activeStart = Date.now();
    // 通知首页当前追踪的模块
    try { sessionStorage.setItem("twelve_active_ck_key", moduleKey); } catch (e) {}
  }

  // 多模块追踪：每10秒轮换一次，确保所有模块都能累积时间
  function startMultiTracking(moduleKeys) {
    if (!moduleKeys || moduleKeys.length === 0) return;

    var idx = 0;
    activeKey = moduleKeys[0];
    activeStart = Date.now();

    tickTimer = setInterval(function () {
      accumActive();
      idx = (idx + 1) % moduleKeys.length;
      activeKey = moduleKeys[idx];
      activeStart = Date.now();
      try { sessionStorage.setItem("twelve_active_ck_key", activeKey); } catch (e) {}
    }, 10000); // 每10秒轮换
  }

  // 初始化：从页面 data-checkin-module 属性读取要追踪的模块
  function init() {
    var scriptEl = document.querySelector('script[data-checkin-module]');
    if (!scriptEl) return;

    var moduleAttr = scriptEl.getAttribute('data-checkin-module');
    if (!moduleAttr) return;

    var keys = moduleAttr.split(",").map(function (k) { return k.trim(); }).filter(Boolean);
    if (keys.length === 0) return;

    if (keys.length === 1) {
      startTracking(keys[0]);
    } else {
      startMultiTracking(keys);
    }
  }

  // 页面隐藏时累积
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      accumActive();
      if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
    } else {
      init();
    }
  });

  // 页面关闭前累积
  window.addEventListener("beforeunload", function () {
    accumActive();
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
  });

  // 启动
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();