/* ============================================================
   十二 · 个人工作台 — Shared Data Store
   localStorage-first persistence with simulated cloud sync.
   All four pages import this file. Single source of truth.
   ============================================================ */

(function (global) {
  "use strict";

  var STORAGE_KEY = "twelve_workbench_v1";
  var SYNC_KEY = "twelve_workbench_sync_v1";

  /* ---------- Default seed data (first run only) ---------- */
  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function seedData() {
    var today = todayStr();
    var yesterday = new Date(Date.now() - 86400000);
    var yStr = yesterday.getFullYear() + "-" +
      String(yesterday.getMonth() + 1).padStart(2, "0") + "-" +
      String(yesterday.getDate()).padStart(2, "0");

    return {
      version: 12,
      lastUpdated: Date.now(),
      lastFetchAt: 0,
      sync: { online: navigator.onLine, lastSyncAt: Date.now(), status: "synced" },
      // 每日跟读：朗读练习记录（手动打卡）
      readAloud: [
        { id: "ra1", date: today, articleId: "raa1", done: false, minutes: 0 },
        { id: "ra2", date: yStr, articleId: "raa0", done: true, minutes: 8 }
      ],
      // 每日跟读文章：从网络抓取，带来源标注（对标人民日报夜读/新华社夜读，500-800字）
      readAloudArticles: [
        { id: "raa1", title: "把每一件小事做到极致", source: "人民日报夜读", sourceType: "people-night", link: "https://mp.weixin.qq.com/s?__biz=MjM5MjAxMDM2MA==&search=" + encodeURIComponent("把每一件小事做到极致"), content: "生活中，我们常常忽略那些看似微不足道的小事。然而，正是这些小事，构成了我们日常的全部。\n\n把每一件小事做到极致，不是苛求完美，而是一种态度。当你用心对待手边的每一件小事，你会发现，大事也在悄然成形。日本经营之圣稻盛和夫曾提出一个著名的观点：认真过好每一天，比什么都重要。他在创办京瓷时，坚持把每一件产品做到极致，把每一道工序精益求精，最终将一家小作坊做成了世界500强。这种对小事的执着，不是迂腐，而是一种深沉的智慧。\n\n很多人渴望做大事，觉得小事不值得认真对待。于是敷衍手边的工作，应付眼前的任务，总想着等遇到真正重要的事情再全力以赴。然而，一个连小事都做不好的人，凭什么让人相信他能做好大事？能力是在一件件小事中磨练出来的，习惯是在一次次敷衍或认真中养成的。当你习惯了敷衍，遇到大事时也会不自觉地掉链子；当你习惯了认真，大事来临时自然能稳稳接住。\n\n坚持是一种力量，它不会立刻给你回报，但会在未来的某一天，让你看到积累的意义。航天工程师拧紧每一颗螺丝，医生核对每一项检查指标，教师批改每一道作业题——这些看似重复的小事，却关乎生命的安危与未来的走向。小事做到极致，便是大事；平凡做到极致，便是不凡。\n\n认真对待每一件小事，其实就是认真对待自己的人生。当你把日常的每一件小事都当作磨砺心性的道场，日积月累，终会蜕变成一个连自己都钦佩的自己。", fetchedAt: Date.now() - 3600000 * 2 },
        { id: "raa0", title: "慢下来，才能看见生活的细节", source: "新华社夜读", sourceType: "xinhua-night", link: "https://xinhuanet.com/search/index.html?search=" + encodeURIComponent("慢下来，才能看见生活的细节"), content: "我们总是匆忙赶路，却忘了停下来看看沿途的风景。\n\n慢下来，不是停滞，而是为了更好地感受。当你放慢脚步，会发现生活中有太多被忽略的美好：清晨的第一缕阳光，街角飘来的饭香，陌生人善意的微笑。这些被快节奏生活过滤掉的细节，恰恰是幸福感最真实的来源。心理学家米哈里·契克森米哈赖提出「心流」概念，指出人在全神贯注于当下时，会获得最深层次的满足。而这种专注，只有在慢下来的时刻才能真正发生。\n\n快，是现代生活的默认设置。我们追求效率，讲究产出，把日程排得满满当当，连吃饭都要刷手机，走路都要戴耳机。速度成了衡量一切的标尺，却很少有人停下来问一问：我们到底在赶什么？赶向哪里？当生活变成一条永不停歇的流水线，感受力便会钝化，幸福感便会稀释。很多看似高效的人，其实内心空虚——他们跑得很快，却不知道为什么而跑。\n\n慢下来，才能真正看见。看见一朵花绽放的过程，看见一杯茶升腾的热气，看见孩子眼中闪烁的好奇，看见父母鬓角悄然增添的白发。这些看见，是快节奏生活无法给予的礼物。它们让生命有了质感，让记忆有了温度。法国作家普鲁斯特曾说：真正的发现之旅，不在于寻找新的风景，而在于拥有新的眼光。慢下来，就是给自己一双新的眼光。\n\n生活不是一场赛跑，而是一次旅行。慢下来，才能看见细节，才能品味过程。当你学会在忙碌中给自己留一点慢的空间，会发现生活远比你以为的丰富。那些被速度遮蔽的美好，正等待着被你重新发现。", fetchedAt: Date.now() - 86400000 * 1 }
      ],
      // 每日阅读：每日金句（来源学习强国）
      quotes: [
        { id: "q1", title: "奋斗是青春最亮丽的底色", source: "学习强国", content: "奋斗是青春最亮丽的底色，行动是青年最有效的磨砺。有责任有担当，青春才会闪光。\n\n新时代的中国青年，生逢其时、重任在肩，施展才干的舞台无比广阔，实现梦想的前景无比光明。\n\n广大青年要厚植家国情怀、涵养进取品格，以奋斗姿态激扬青春，不负时代，不负华年。", fetchedAt: Date.now() - 3600000 * 2 },
        { id: "q2", title: "把人民放在心中最高位置", source: "学习强国", content: "江山就是人民，人民就是江山。打江山、守江山，守的是人民的心。\n\n中国共产党根基在人民、血脉在人民、力量在人民。中国共产党始终代表最广大人民根本利益，与人民休戚与共、生死相依。\n\n全党要牢记，中国共产党是什么、要干什么这个根本问题，把握历史发展大势，坚定理想信念，牢记初心使命。", fetchedAt: Date.now() - 86400000 * 1 }
      ],
      readings: [],
      // 网评文章（来源人民网人民锐评 / 观察者网时评）— 已归入每日动态板块
      commentaryArticles: [
        { id: "ca1", title: "以人民为中心，把改革推向前进", author: "人民网评", sourceType: "people-ruiping", sourceLabel: "人民网锐评", link: "http://www.people.com.cn/GB/32306/33254/index.html", content: "改革千头万绪，归根到底是一个\"人\"字。让人民群众有更多获得感、幸福感、安全感，是检验改革成效的试金石。\n\n抓改革、促发展，归根到底就是为了让人民过上更好的日子。把以人民为中心的发展思想贯穿改革全过程，才能让改革红利真正落到群众身上。\n\n人民群众的获得感，是改革最深沉的动力，也是改革最根本的归宿。\n\n改革成效最终要由人民群众来评判。就业稳不稳、收入涨没涨、教育公不公平、看病贵不贵、环境好不好——这些实实在在的民生指标，远比任何华丽的数据更有说服力。当老百姓的钱包鼓了、笑容多了、烦心事少了，改革才算真正到位。\n\n当前，改革已进入深水区，剩下的都是难啃的硬骨头。越是艰难，越要站稳人民立场。户籍制度改革让进城务工人员享受同城待遇，医疗改革破解看病难看病贵，教育改革促进公平而有质量的教育——这些改革之所以赢得民心，正是因为它们回应了人民最关切的诉求。\n\n推进改革，要有\"功成不必在我\"的境界，也要有\"功成必定有我\"的担当。不搞花架子，不做表面文章，把每一项改革举措都落到实处，让群众看得见、摸得着、感受得到。\n\n人民群众的获得感，是改革最深沉的动力，也是改革最根本的归宿。以人民为中心，把改革推向前进，我们必将汇聚起实现民族复兴的磅礴力量。", fetchedAt: Date.now() - 86400000 * 1 },
        { id: "ca2", title: "在变局中开新局，于责任中见担当", author: "观察者网时评", sourceType: "guancha-shiping", sourceLabel: "观察者网时评", link: "https://www.guancha.cn/Search?q=" + encodeURIComponent("在变局中开新局，于责任中见担当"), content: "百年变局加速演进，世界进入新的动荡变革期。面对复杂严峻的外部环境，保持战略定力、办好自己的事，是我们应对一切不确定性的最大确定性。\n\n担当不是口号，而是行动。在关键时刻敢于亮剑、在原则问题上寸步不让、在民生福祉上持续用力，这才是负责任的态度。\n\n变局之中有机遇，责任之中有未来。\n\n当今世界正经历百年未有之大变局。国际格局深刻调整，全球治理体系加速变革，科技革命和产业变革风起云涌。在这样一个充满不确定性的时代，一个国家、一个民族要立于不败之地，关键在于能否在变局中开新局、在危机中育新机。\n\n开新局，首先要认清大势、把握规律。经济全球化虽有曲折，但各国利益深度交融的基本面没有改变；多边主义虽受冲击，但合作共赢仍是国际社会的主流共识。认清这些大势，才能在变局中保持清醒，不被短期的迷雾所干扰。\n\n开新局，核心在于办好自己的事。无论外部环境如何变化，只要我们把经济发展的根基扎牢、把科技创新的关键突破、把民生保障的底线守好，就有了应对一切风浪的底气。扩大内需、建设现代化产业体系、推进高水平科技自立自强——这些战略举措，正是在变局中开新局的关键落子。\n\n担当，是开新局的保障。面对困难不回避，面对矛盾不绕道，面对风险不退缩。改革进入深水区，每推进一步都需要啃硬骨头的勇气；发展进入新阶段，每提升一步都需要破旧立新的魄力。唯有以\"明知山有虎、偏向虎山行\"的担当，才能在变局中蹚出一条新路。\n\n变局之中有机遇，责任之中有未来。以确定的努力应对不确定的挑战，以自身的确定性应对外部的不确定性，我们必将在百年变局中开辟发展新局。", fetchedAt: Date.now() - 86400000 * 2 }
      ],
      // 摘抄：书籍 / 网评 / 不定时
      excerpts: [
        { id: "e1", board: "book", source: "《活着》", quote: "人是为了活着本身而活着，而不是为了活着之外的任何事物所活着。", date: Date.now() - 86400000 * 2 },
        { id: "e2", board: "article", source: "为什么我们需要慢阅读", quote: "慢阅读不是退缩，而是一种主动的选择——选择在一页文字前停留。", date: Date.now() - 86400000 * 1 },
        { id: "e3", board: "sporadic", source: "随手记", quote: "不必追赶，时间自有它的节奏。", date: Date.now() - 3600000 * 5 }
      ],
      // 每日新闻动态
      news: [
        { id: "n1", title: "神舟十九号航天员完成第三次出舱任务", summary: "航天员在轨完成了空间站机械臂维护与外部设备升级，全程约8小时。", content: "据中国载人航天工程办公室消息，北京时间今日凌晨，神舟十九号航天员乘组顺利完成第三次出舱活动。\n\n此次出舱任务历时约8小时，航天员完成了空间站机械臂的例行维护、外部实验设备的升级更换，以及对舱外关键部件的状态检查。地面科研团队同步进行了多项数据监测。\n\n这是中国空间站进入应用与发展阶段后的又一次重要在轨任务，标志着我国航天员常态化出舱能力进一步成熟。", source: "新华社", time: Date.now() - 3600000 * 3, link: "https://xinhuanet.com/search/index.html?search=" + encodeURIComponent("神舟十九号航天员完成第三次出舱任务") },
        { id: "n2", title: "教育部发布新一轮基础课程方案修订", summary: "强调科学素养与人文精神并重，新增跨学科实践课时。", content: "教育部今日正式发布《义务教育课程方案（2026年版）》。新方案明确，将科学素养与人文精神并重作为核心目标，新增不少于10%课时的跨学科主题实践活动。\n\n方案同时优化了综合评价机制，弱化单一笔试比重，鼓励过程性评价与表现性评价相结合。秋季新学期起在部分省份试点，2027年全面推开。", source: "人民日报“, time: Date.now() - 3600000 * 6, link: ”http://www.people.com.cn/GB/32306/33254/index.html" },
        { id: "n3", title: "国产大模型在权威推理评测中刷新纪录", summary: "在数学与代码双榜单上超越同量级国际模型。", content: "今日，国产大模型在权威推理评测榜单 SuperReason 上刷新纪录，在数学推理与代码生成两个子榜单上均超越同参数量级的国际模型。\n\n评测涵盖多项高难度任务，包括竞赛级数学证明与复杂算法实现。研发团队表示，本轮提升主要得益于强化学习与思维链训练方法的改进。", source: "科技日报", time: Date.now() - 3600000 * 9, link: "https://www.stdaily.com/search/index.shtml?keyword=" + encodeURIComponent("国产大模型在权威推理评测中刷新纪录") }
      ],
      // 历史记录：按日期归档的完成任务
      history: [
        { id: "h1", date: yStr, items: [
          { type: "readAloud", title: "《面朝大海，春暖花开》", done: true },
          { type: "reading", title: "《活着》第3-5章", done: true },
          { type: "excerpt", title: "新增1条书籍摘抄", done: true }
        ]}
      ]
    };
  }

  /* ---------- Core load / save ---------- */
  // 版本升级迁移：v1 → v2 把 readings 中的 article 类型迁移到 commentaryArticles
  function migrate(data) {
    if (!data) return data;
    if (data.version < 2) {
      data.commentaryArticles = data.commentaryArticles || [];
      if (Array.isArray(data.readings)) {
        var migrated = [];
        data.readings.forEach(function (r) {
          if (r.type === "article") {
            r.fetchedAt = r.fetchedAt || r.addedAt || Date.now();
            data.commentaryArticles.unshift(r);
          } else {
            migrated.push(r);
          }
        });
        data.readings = migrated;
      }
      data.version = 2;
    }
    // v3: 清除旧的 example.com 链接
    if (data.version < 3) {
      (data.readAloudArticles || []).forEach(function (a) {
        if (a.link && a.link.indexOf("example.com") >= 0) a.link = "";
      });
      (data.commentaryArticles || []).forEach(function (a) {
        if (a.link && a.link.indexOf("example.com") >= 0) a.link = "";
      });
      (data.news || []).forEach(function (n) {
        if (n.link && n.link.indexOf("example.com") >= 0) n.link = "";
      });
      data.version = 3;
    }
    // v4: 清理旧 bug 产生的全文摘抄（article 板块中超长的摘抄）
    if (data.version < 4) {
      if (Array.isArray(data.excerpts)) {
        data.excerpts = data.excerpts.filter(function (e) {
          // 保留书籍、不定时摘抄；article 摘抄超过 80 字的视为全文/整段，移除
          if (e.board === "article" && e.quote && e.quote.length > 80) return false;
          return true;
        });
      }
      data.version = 4;
    }
    // v5: 同 v4 规则再次清理（调低阈值后的补扫）
    if (data.version < 5) {
      if (Array.isArray(data.excerpts)) {
        data.excerpts = data.excerpts.filter(function (e) {
          if (e.board === "article" && e.quote && e.quote.length > 80) return false;
          return true;
        });
      }
      data.version = 5;
    }
    // v6: 为已有文章补充来源链接（旧数据 link 为空或 example.com）
    if (data.version < 6) {
      (data.readAloudArticles || []).forEach(function (a) {
        if (!a.link || a.link.indexOf("example.com") >= 0) {
          a.link = buildSourceLink(a.source, a.sourceType, a.title);
        }
      });
      (data.commentaryArticles || []).forEach(function (a) {
        if (!a.link || a.link.indexOf("example.com") >= 0) {
          a.link = buildSourceLink(a.sourceLabel || a.author, a.sourceType, a.title);
        }
      });
      (data.news || []).forEach(function (n) {
        if (!n.link || n.link.indexOf("example.com") >= 0) {
          n.link = buildSourceLink(n.source, null, n.title);
        }
      });
      data.version = 6;
    }
    // v7: 刷新旧的短篇跟读文章，用扩充后的模拟数据池替换（内容<300字视为旧数据）
    if (data.version < 7) {
      (data.readAloudArticles || []).forEach(function (a) {
        var contentLen = (a.content || "").length;
        if (contentLen < 300) {
          var match = SIMULATED_READALOUD.filter(function (s) { return s.title === a.title; })[0];
          if (match) {
            a.content = match.content;
            if (!a.link || a.link.indexOf("example.com") >= 0) {
              a.link = buildSourceLink(a.source, a.sourceType, a.title);
            }
          }
        }
      });
      // 同样刷新旧的短篇网评文章
      (data.commentaryArticles || []).forEach(function (a) {
        var contentLen = (a.content || "").length;
        if (contentLen < 300) {
          var match = SIMULATED_COMMENTARY.filter(function (s) { return s.title === a.title; })[0];
          if (match) {
            a.content = match.content;
          }
        }
      });
      data.version = 7;
    }
    if (data.version < 8) {
      // 新增 entertainment 数组
      if (!data.entertainment) data.entertainment = [];
      data.version = 8;
    }
    if (data.version < 9) {
      // 清空旧的短内容娱乐数据，重新填充
      data.entertainment = [];
      data.version = 9;
    }
    if (data.version < 10) {
      // 清理网评文章中混入的娱乐内容（按标题/来源特征过滤）
      if (Array.isArray(data.commentaryArticles)) {
        var entTitleKeys = {};
        (data.entertainment || []).forEach(function (e) { entTitleKeys[e.title] = true; });
        data.commentaryArticles = data.commentaryArticles.filter(function (a) {
          if (!a) return false;
          // 标题与娱乐数据重复
          if (entTitleKeys[a.title]) return false;
          // 来源包含"微博"或"热搜"标记的，不属于网评文章
          var src = (a.sourceLabel || a.author || a.source || "").toLowerCase();
          if (src.indexOf("微博") >= 0 || src.indexOf("热搜") >= 0) return false;
          // sourceType 不是网评类型的（people-shiping / people-comment 等）
          if (a.sourceType && a.sourceType.indexOf("ent") === 0) return false;
          return true;
        });
      }
      data.version = 10;
    }
    if (data.version < 11) {
      // v11: 彻底清理网评文章中的娱乐残留 + 重置娱乐热点为百度热搜数据
      var COMM_WHITELIST = ["people-shiping","people-comment","guancha-shiping","xinhua-comment","xinhua-shiping","sunbird-shiping"];
      if (Array.isArray(data.commentaryArticles)) {
        data.commentaryArticles = data.commentaryArticles.filter(function (a) {
          if (!a || !a.sourceType || COMM_WHITELIST.indexOf(a.sourceType) < 0) return false;
          var src = (a.sourceLabel || a.author || a.source || "").toLowerCase();
          if (src.indexOf("微博") >= 0 || src.indexOf("热搜") >= 0 || src.indexOf("百度") >= 0 || src.indexOf("娱乐") >= 0) return false;
          return true;
        });
      }
      // 清空旧娱乐数据，下次刷新从百度热搜重新获取
      data.entertainment = [];
      data.version = 11;
    }
    if (data.version < 12) {
      // v12: 彻底清空网评文章（确保无任何百度热搜残留），下次刷新从后端/模拟数据重新填充
      data.commentaryArticles = [];
      data.version = 12;
    }
    return data;
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var seed = seedData();
        save(seed);
        return seed;
      }
      var parsed = JSON.parse(raw);
      return migrate(parsed);
    } catch (e) {
      console.error("[TwelveStore] load failed", e);
      return seedData();
    }
  }

  function save(data) {
    if (!data) data = load();
    data.lastUpdated = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      // 模拟云同步：写入同步标记
      markSyncing(data);
    } catch (e) {
      console.error("[TwelveStore] save failed", e);
    }
    return data;
  }

  /* ---------- Simulated cloud sync ---------- */
  function markSyncing(data) {
    data.sync = data.sync || {};
    data.sync.status = "syncing";
    data.sync.lastSyncAt = Date.now();
    try { localStorage.setItem(SYNC_KEY, JSON.stringify({ status: "syncing", at: Date.now() })); } catch (e) {}
    // 模拟网络延迟后完成
    setTimeout(function () {
      data.sync.status = "synced";
      data.sync.lastSyncAt = Date.now();
      data.sync.online = navigator.onLine;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        localStorage.setItem(SYNC_KEY, JSON.stringify({ status: "synced", at: Date.now(), online: navigator.onLine }));
      } catch (e) {}
      // 通知所有页面同步状态变化
      try { global.dispatchEvent(new CustomEvent("twelve:sync-change", { detail: data.sync })); } catch (e) {}
    }, 1200);
  }

  function getSyncState() {
    try {
      var raw = localStorage.getItem(SYNC_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { status: "offline", at: 0, online: navigator.onLine };
  }

  /* ---------- Autosave helper ---------- */
  var saveTimer = null;
  function autosave(mutator) {
    var data = load();
    if (typeof mutator === "function") mutator(data);
    save(data);
    // 防抖式即时保存，并触发全局更新事件
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { global.dispatchEvent(new CustomEvent("twelve:data-change", { detail: data })); } catch (e) {}
    }, 150);
    return data;
  }

  /* ---------- Date helpers ---------- */
  function fmtDate(ts) {
    var d = new Date(ts);
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return m + "月" + day + "日";
  }
  function fmtDateFull(ts) {
    var d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fmtTime(ts) {
    var d = new Date(ts);
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function uid(prefix) {
    return (prefix || "id") + "_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  }

  /* ---------- Source link builder ---------- */
  // 根据来源名称/类型 + 标题，生成真实媒体网站的搜索链接，让用户可跳转阅读全文
  function buildSourceLink(source, sourceType, title) {
    var q = encodeURIComponent(title || "");
    // 按 sourceType 精确匹配
    var stMap = {
      "people-night": "http://mp.weixin.qq.com/s?__biz=MjM5MjAxMDM2MA==&search=" + q,
      "people-ruiping": "http://search.people.cn/s?keyword=" + q,
      "xinhua-night": "https://xinhuanet.com/search/index.html?search=" + q,
      "cctv-night": "https://search.cctv.com/search.php?qtext=" + q,
      "guancha-shiping": "https://www.guancha.cn/Search?q=" + q
    };
    if (sourceType && stMap[sourceType]) return stMap[sourceType];
    // 按 source 名称匹配
    var s = (source || "").trim();
    var sMap = {
      "人民日报": "http://search.people.cn/s?keyword=" + q,
      "人民日报夜读": "https://mp.weixin.qq.com/s?__biz=MjM5MjAxMDM2MA==&search=" + q,
      "新华社": "https://xinhuanet.com/search/index.html?search=" + q,
      "新华社夜读": "https://xinhuanet.com/search/index.html?search=" + q,
      "央视夜读": "https://search.cctv.com/search.php?qtext=" + q,
      "科技日报": "https://www.stdaily.com/search/index.shtml?keyword=" + q,
      "光明日报": "https://www.gmw.cn/search.htm?keyword=" + q,
      "经济日报": "http://www.ce.cn/search1/index.html?keyword=" + q,
      "健康报": "https://www.jkb.com.cn/search?keyword=" + q,
      "中国教育报": "https://www.jyb.cn/search/index.html?keyword=" + q,
      "中国旅游报": "https://www.ctnews.com.cn/search?keyword=" + q,
      "农民日报": "http://www.farmer.com.cn/search?keyword=" + q,
      "法治日报": "http://www.legaldaily.com.cn/search/index.html?keyword=" + q,
      "人民网评": "http://search.people.cn/s?keyword=" + q,
      "人民日报评论员": "http://search.people.cn/s?keyword=" + q,
      "观察者网时评": "https://www.guancha.cn/Search?q=" + q,
      "人民网锐评": "http://search.people.cn/s?keyword=" + q,
      "观察者网": "https://www.guancha.cn/Search?q=" + q
    };
    if (s && sMap[s]) return sMap[s];
    // 兜底：百度搜索
    return "https://www.baidu.com/s?wd=" + encodeURIComponent((s ? s + " " : "") + (title || ""));
  }

  /* ---------- Fetched data merge (from local backend / fetch script) ---------- */
  // 将抓取脚本产出的数据合并进本地存储；只合并指定板块，保留用户手动数据
  // 每次刷新时，新文章前置，旧文章自动滚动淘汰
  function mergeFetchedData(fetched) {
    var data = load();
    if (!fetched) return data;
    data.lastFetchAt = Date.now();
    // 确保数组存在
    data.news = data.news || [];
    data.readAloudArticles = data.readAloudArticles || [];
    data.commentaryArticles = data.commentaryArticles || [];
    data.readings = data.readings || [];
    data.entertainment = data.entertainment || [];

    // 刷新时：将本批次获取的文章作为"最新"显示，旧的相同标题移除
    // 这样每次刷新都能看到新内容在前
    var makeMerger = function(existingArr, fetchedArr, idPrefix, timeField) {
      if (!fetchedArr || !fetchedArr.length) return existingArr;
      var newTitles = {};
      fetchedArr.forEach(function (item) {
        newTitles[item.title] = true;
      });
      // 移除旧数据中与新获取重复的标题
      var filtered = existingArr.filter(function (old) {
        return !newTitles[old.title];
      });
      // 新数据前置
      fetchedArr.forEach(function (item) {
        item.id = item.id || uid(idPrefix);
        item[timeField] = item[timeField] || Date.now();
      });
      return fetchedArr.concat(filtered).slice(0, 30);
    };

    data.news = makeMerger(data.news, fetched.news, "n", "time");
    // 网评文章合并：白名单过滤 — 仅保留已知网评来源，彻底排除娱乐/热搜/未知来源
    var COMMENTARY_WHITELIST = ["people-shiping","people-comment","people-ruiping","guancha-shiping","xinhua-comment","xinhua-shiping","sunbird-shiping"];
    var cleanArticles = (fetched.articles || []).filter(function (a) {
      if (!a) return false;
      // sourceType 必须在白名单内
      if (!a.sourceType || COMMENTARY_WHITELIST.indexOf(a.sourceType) < 0) return false;
      // 双重保险：来源文本不能包含娱乐/热搜关键词
      var src = (a.sourceLabel || a.author || a.source || "").toLowerCase();
      if (src.indexOf("微博") >= 0 || src.indexOf("热搜") >= 0 || src.indexOf("百度") >= 0 || src.indexOf("娱乐") >= 0) return false;
      return true;
    });
    data.commentaryArticles = makeMerger(data.commentaryArticles, cleanArticles, "ca", "fetchedAt");
    // 同时清理已存储的网评文章中可能残留的娱乐内容
    // 构建娱乐标题索引，跨板块去重
    var entTitleSet = {};
    (fetched.entertainment || []).forEach(function (e) { entTitleSet[e.title] = true; });
    (data.entertainment || []).forEach(function (e) { entTitleSet[e.title] = true; });
    data.commentaryArticles = data.commentaryArticles.filter(function (a) {
      if (!a) return false;
      if (!a.sourceType || COMMENTARY_WHITELIST.indexOf(a.sourceType) < 0) return false;
      var src = (a.sourceLabel || a.author || a.source || "").toLowerCase();
      if (src.indexOf("微博") >= 0 || src.indexOf("热搜") >= 0 || src.indexOf("百度") >= 0 || src.indexOf("娱乐") >= 0) return false;
      // 跨板块去重：标题与娱乐热点重复的，不属于网评文章
      if (entTitleSet[a.title]) return false;
      // 内容包含百度热搜标记的，也排除
      if (a.content && a.content.indexOf("百度热搜") >= 0) return false;
      return true;
    });
    data.readAloudArticles = makeMerger(data.readAloudArticles, fetched.readAloudArticles, "raa", "fetchedAt");
    // 娱乐热点：替换式更新 — 每次刷新全部显示新内容，不保留旧数据
    if (fetched.entertainment && fetched.entertainment.length) {
      data.entertainment = fetched.entertainment.map(function (e) {
        e.id = e.id || uid("ent");
        e.time = e.time || Date.now();
        return e;
      });
    }
    // 阅读书籍：来源微信读书，按 title 去重
    if (fetched.books && fetched.books.length) {
      var existingBookTitles = {};
      data.readings.filter(function (r) { return r.type === "book"; }).forEach(function (b) { existingBookTitles[b.title] = true; });
      fetched.books.forEach(function (b) {
        if (!existingBookTitles[b.title]) {
          b.id = b.id || uid("r");
          b.type = "book";
          b.sourceType = b.sourceType || "weread";
          b.sourceLabel = b.sourceLabel || "微信读书";
          b.progress = b.progress || 0;
          b.addedAt = b.addedAt || Date.now();
          data.readings.unshift(b);
        }
      });
    }
    // 每日金句：来源学习强国，按 title 去重
    data.quotes = data.quotes || [];
    if (fetched.quotes && fetched.quotes.length) {
      var existingQuoteTitles = {};
      data.quotes.forEach(function (q) { existingQuoteTitles[q.title] = true; });
      fetched.quotes.forEach(function (q) {
        if (!existingQuoteTitles[q.title]) {
          q.id = q.id || uid("q");
          q.source = q.source || "学习强国";
          q.fetchedAt = q.fetchedAt || Date.now();
          data.quotes.unshift(q);
        }
      });
      data.quotes = data.quotes.slice(0, 30);
    }
    save(data);
    try { global.dispatchEvent(new CustomEvent("twelve:data-change", { detail: data })); } catch (e) {}
    return data;
  }

  // 前端尝试从本地抓取后端拉取最新数据（后端由 fetch-sources.mjs 启动）
  var BACKEND_FETCH_URL = "/api/fetch-all";

  // 模拟数据池：后端不可用时，每次刷新从中随机抽取新文章
  // 数据池足够大，确保多次刷新都能产生不重复的新内容
  var SIMULATED_NEWS = [
    { title: "新能源汽车出口量再创历史新高", summary: "上半年我国新能源汽车出口同比增长42%，东南亚和欧洲市场增速最快。", content: "据海关总署最新数据，今年上半年我国新能源汽车出口达到82.3万辆，同比增长42%。\n\n其中，东南亚市场增速最快，同比增长超过60%；欧洲市场紧随其后，同比增长38%。业内人士分析，价格优势和持续提升的产品竞争力是出口增长的主要驱动力。\n\n多家车企表示，下半年将进一步加大海外建厂力度，深化本地化运营策略。", source: "经济日报" },
    { title: "全国多地推进城市公园绿地开放共享", summary: "住建部鼓励各地开放公园绿地供市民露营、运动、休闲。", content: "住建部近日印发《关于开展城市公园绿地开放共享试点工作的通知》，鼓励各地因地制宜开放公园绿地。\n\n目前已有超过200个城市启动试点，开放共享区域超过5000个。市民可以在指定区域进行露营、飞盘、瑜伽等户外活动。\n\n专家指出，城市绿地开放共享是提升市民幸福感和获得感的重要举措，但也需要配套管理措施来维护绿地生态。", source: "光明日报" },
    { title: "我国科学家在量子计算领域取得突破", summary: "新型量子芯片实现100+量子比特稳定操控，纠错性能大幅提升。", content: "中国科学技术大学潘建伟团队今日宣布，在量子计算纠错领域取得重要进展。\n\n团队研制的新型量子芯片成功实现了超过100个量子比特的稳定操控，量子纠错码的逻辑错误率降低了一个数量级。这一成果为构建实用化量子计算机奠定了关键基础。\n\n相关论文已在线发表于国际顶级学术期刊《自然》。", source: "科技日报" },
    { title: "教育部：2026年高考报名人数再创新高", summary: "全国高考报名人数预计突破1400万，多省出台招录新政策。", content: "教育部发言人今日在新闻发布会上透露，2026年全国高考报名人数预计将突破1400万，再创历史新高。\n\n为应对考生人数持续增长，多省份已出台新的招录政策，包括扩大优质高校招生计划、优化志愿填报机制、增加综合评价录取比例等。\n\n同时，教育部强调将严控考试安全，确保高考公平公正。", source: "中国教育报" },
    { title: "全国碳交易市场年度成交量突破亿吨", summary: "碳配额累计成交量突破1亿吨大关，碳价稳中有升。", content: "据全国碳排放权交易市场最新数据，截至本周，全国碳市场年度累计成交量已突破1亿吨。\n\n碳排放配额(CEA)价格维持在每吨85元附近，较年初上涨约15%。市场活跃度显著提升，参与者数量持续增加。\n\n生态环境部表示，将进一步扩大碳市场覆盖行业范围，预计明年将纳入钢铁、水泥等重点行业。", source: "人民日报" },
    { title: "数字人民币试点范围进一步扩大", summary: "新增12个城市纳入试点，累计覆盖超过50个城市。", content: "中国人民银行今日宣布，数字人民币试点范围将进一步扩大，新增12个试点城市。\n\n截至目前，数字人民币试点已覆盖全国超过50个城市，交易场景涵盖餐饮、购物、交通、政务缴费等多个领域。累计交易笔数突破200亿笔，交易金额超过万亿元。\n\n央行表示，将继续稳妥推进数字人民币研发试点，探索更多应用场景。", source: "新华社" },
    { title: "国产大飞机C919新航线密集开通", summary: "C919商业运营满三年，累计交付超过50架，新开国际航线。", content: "中国商飞今日宣布，C919国产大飞机累计交付量已突破50架，新一批国际航线正式开通。\n\n自首架交付以来，C919已完成超过10万小时安全飞行，运送旅客超过300万人次。多条东南亚航线和欧洲航线的开通标志着国产大飞机开始走向国际市场。\n\n民航专家表示，C919的成功运营对提升我国航空工业竞争力具有重要意义。", source: "人民日报" },
    { title: "人工智能辅助诊断系统获准进入临床应用", summary: "首个AI影像诊断系统通过国家药监局审批，可在基层医院使用。", content: "国家药品监督管理局近日正式批准首个人工智能辅助影像诊断系统的医疗器械注册申请。\n\n该系统基于深度学习技术，能够对胸部CT、眼底照片等医学影像进行智能分析，辅助医生识别肺结节、糖尿病视网膜病变等疾病。\n\n获批后，该系统将在全国基层医疗机构推广应用，有助于缓解基层医疗资源不足的问题。", source: "健康报" },
    { title: "全国铁路暑运拉开帷幕，日发送旅客超两千万", summary: "暑运期间铁路部门加开大量临客，热门方向一票难求。", content: "全国铁路暑运今日正式拉开帷幕，预计62天暑运期间将发送旅客8.6亿人次，日均发送超过1400万人次。\n\n铁路部门表示，将在热门方向加开大量临时旅客列车，重点增开旅游城市、避暑胜地方向的运力。京津冀、长三角、珠三角等地区客流尤为集中。\n\n提醒广大旅客提前购票，错峰出行。", source: "新华社" },
    { title: "国际空间站迎来中国科学实验载荷", summary: "我国与多国合作的太空科学实验载荷成功运抵国际空间站。", content: "据中国载人航天工程办公室消息，我国与多个国家联合开展的太空科学实验载荷已成功运抵国际空间站。\n\n这批载荷涵盖微重力材料科学、空间生命科学和空间天文观测等领域，将由宇航员在轨安装并开展实验。这是我国空间科学国际合作的重要里程碑。\n\n实验数据将通过国际共享机制向全球科研机构开放。", source: "科技日报" },
    { title: "深海载人潜水器完成万米级海试", summary: "我国自主研发的载人潜水器在马里亚纳海沟完成深潜试验。", content: "我国自主研发的\"奋斗者\"号全海深载人潜水器今日在马里亚纳海沟成功完成万米级海试任务。\n\n本次海试中，潜水器最大下潜深度达到10909米，在水下作业时间超过6小时，完成了海底地形测绘、生物样品采集和深海环境监测等多项科学任务。\n\n这一成果标志着我国在大深度载人深潜技术领域达到国际领先水平，为后续深海科学研究奠定了坚实基础。", source: "新华社" },
    { title: "我国成功发射新一代通信卫星", summary: "长征五号B运载火箭成功将通信技术试验卫星送入预定轨道。", content: "今日凌晨，长征五号B运载火箭在我国文昌航天发射场成功发射，将新一代通信技术试验卫星准确送入预定轨道。\n\n该卫星将在轨开展高速激光通信、星间链路等关键技术验证，为未来空间宽带互联网建设提供技术支撑。这是长征五号B火箭今年第4次成功发射。\n\n卫星由中国航天科技集团研制，预计在轨寿命15年。", source: "人民日报" },
    { title: "我国发现超大稀土矿藏储量突破千万吨", summary: "内蒙古新探明一处超大稀土矿，远景储量预计超过1200万吨。", content: "自然资源部今日通报，内蒙古白云鄂博矿区新探明一处超大型稀土矿藏，远景储量预计超过1200万吨，为我国稀土资源保障再添重要储备。\n\n新发现的矿藏富含镨、钕等高价值稀土元素，开采条件良好。这将进一步巩固我国在全球稀土产业链中的核心地位。\n\n自然资源部表示，将统筹开发与生态保护，推动稀土资源绿色高效利用。", source: "经济日报" },
    { title: "国家医保药品目录新一轮调整完成", summary: "新增91种药品纳入医保，覆盖肿瘤、罕见病等多个治疗领域。", content: "国家医保局今日公布2026年版国家基本医疗保险药品目录，新增91种药品纳入医保支付范围。\n\n本次目录调整重点覆盖恶性肿瘤、罕见病、慢性病等治疗领域，其中包括多款全球首次纳入医保的创新药。谈判药品平均降价幅度达61.7%。\n\n新版目录将于9月1日起正式实施，预计每年可为患者减负超过500亿元。", source: "健康报" },
    { title: "全国一体化算力网络初步建成", summary: "八大枢纽节点全面投运，算力总规模跃居全球第二。", content: "国家发改委今日宣布，全国一体化算力网络已初步建成，八大国家算力枢纽节点全部投入运营。\n\n目前全国算力总规模达到280 EFLOPS，位居全球第二，其中智能算力占比超过30%。\"东数西算\"工程成效显著，西部地区数据中心机架规模年均增速超过30%。\n\n下一步将重点推进算力调度平台建设，实现跨区域算力资源的智能调配。", source: "经济日报" },
    { title: "我国水稻亩产再创世界纪录", summary: "超级稻新品种示范田亩产突破1300公斤，刷新世界纪录。", content: "中国工程院院士袁隆平团队培育的超级稻新品种在湖南示范基地实测亩产达到1306.7公斤，再次刷新世界纪录。\n\n该品种采用分子标记辅助育种技术，兼具高产、抗病、抗倒伏等优良性状。示范基地连续三年亩产稳定在1200公斤以上。\n\n团队表示，下一步将加速品种推广，为保障国家粮食安全作出更大贡献。", source: "光明日报" },
    { title: "全球首条无人驾驶跨海地铁开通运营", summary: "厦门地铁4号线全线开通，实现全自动驾驶与跨海运行。", content: "今日，全球首条无人驾驶跨海地铁线路——厦门地铁4号线正式开通运营。\n\n该线路全长68.2公里，其中跨海段8.6公里，全线采用GoA4级全自动无人驾驶系统，列车最高运行时速120公里。运营初期日均客流预计达到35万人次。\n\n该项目的建成标志着我国城市轨道交通在智能化和跨海工程技术方面达到世界领先水平。", source: "新华社" },
    { title: "我国首个海上风电制氢项目投产", summary: "海上风电直接制氢一体化项目成功并网产氢。", content: "我国首个海上风电制氢一体化项目今日在江苏盐城正式投产，标志着海上绿氢规模化生产迈出关键一步。\n\n该项目依托海上风电平台，年制氢能力达到3600吨，所产绿氢通过海底管道输送至陆地工业用户，可减少二氧化碳排放约4万吨。\n\n项目为我国新能源综合利用提供了可复制的技术路径。", source: "科技日报" },
    { title: "国务院发布优化营商环境新举措", summary: "推出28条措施进一步降低制度性交易成本。", content: "国务院今日发布《关于进一步优化营商环境的若干措施》，推出28条具体举措，重点降低制度性交易成本，激发市场活力。\n\n措施涵盖市场准入、审批改革、知识产权保护、跨境贸易等多个领域。其中明确全面推行\"一网通办\"，实现更多政务服务事项跨省通办。\n\n相关部门将制定配套实施细则，确保各项措施落地见效。", source: "人民日报" },
    { title: "全国文明城市评选结果揭晓", summary: "30个城市获评新一届全国文明城市，覆盖东中西部。", content: "中央文明办今日公布第七届全国文明城市评选结果，30个城市获评新一届全国文明城市。\n\n本次评选覆盖东中西部地区，既有省会城市，也有地级市和县级市。评选标准包括城市基础设施建设、公共服务水平、市民文明素质等多个维度。\n\n获评城市将在未来三年发挥示范引领作用，带动全国城市文明程度整体提升。", source: "光明日报" },
    { title: "我国短道速滑队世锦赛斩获三金", summary: "中国短道速滑队在世锦赛中夺得3枚金牌，创造近年最佳战绩。", content: "在今日结束的世界短道速滑锦标赛中，中国队共斩获3枚金牌、2枚银牌和1枚铜牌，创造近五年最佳战绩。\n\n其中，女子1500米和男子5000米接力项目实现卫冕，小将李雨涵首次参加世锦赛即夺得女子1000米冠军，展现出中国短道速滑新生代的实力。\n\n教练组表示，将以此为契机继续加强梯队建设，为冬奥会储备人才。", source: "新华社" },
    { title: "全国乡村旅游接待人数突破20亿人次", summary: "上半年乡村旅游持续升温，带动就业超过500万人。", content: "文化和旅游部数据显示，今年上半年全国乡村旅游接待游客突破20亿人次，同比增长25%。\n\n乡村旅游已成为促进城乡融合和农民增收的重要引擎，带动就业超过500万人。各地因地制宜发展民宿、采摘、非遗体验等业态，形成了差异化竞争格局。\n\n文旅部将加大政策支持力度，推动乡村旅游高质量发展。", source: "中国旅游报" },
    { title: "我国首个深地核废料处置实验室启用", summary: "地下实验室深度达560米，标志着高放废物处置研究迈入新阶段。", content: "我国首个高放废物地质处置地下实验室今日在甘肃北山正式启用，实验室位于地下560米深处，标志着我国高放废物地质处置研究迈入新阶段。\n\n实验室将开展花岗岩介质中核素迁移、岩体力学等关键科学问题研究，为未来高放废物最终处置库选址和设计提供数据支撑。\n\n该项目填补了我国在深地工程领域的空白，具有重大战略意义。", source: "科技日报" },
    { title: "第五代移动通信全面商用三周年", summary: "5G基站总数突破420万个，用户规模超过9亿，应用场景持续丰富。", content: "今日，我国第五代移动通信（5G）迎来全面商用三周年。工信部数据显示，全国5G基站总数已突破420万个，5G用户规模超过9亿。\n\n5G应用已覆盖工业、医疗、教育、交通等多个领域，5G+工业互联网项目超过1万个。5G-A（增强版5G）商用部署已启动，峰值速率提升10倍。\n\n下一步将推进6G研发，构建下一代通信技术领先优势。", source: "经济日报" },
    { title: "全球最大自由贸易协定实施满两年", summary: "RCEP实施两周年，区域内贸易额增长8.6%，中国企业受益显著。", content: "《区域全面经济伙伴关系协定》（RCEP）今日迎来全面实施两周年。海关总署数据显示，两年来区域内贸易额增长8.6%，中国企业享受关税优惠超过200亿元。\n\nRCEP生效以来，15个成员国间90%以上的货物贸易实现零关税，贸易便利化水平显著提升。我国对RCEP其他成员国进出口占外贸总值比重提升至33%。\n\n商务部表示将推动高质量实施RCEP，深化区域经济一体化。", source: "人民日报" },
    { title: "我国成功研制首款脑机接口芯片", summary: "国产脑机接口芯片实现突破，性能达到国际先进水平。", content: "我国科研团队今日宣布，成功研制首款全国产化脑机接口专用芯片，在信号采集精度和功耗控制方面达到国际先进水平。\n\n该芯片采用128通道设计，功耗仅为进口产品的60%，可广泛应用于神经康复、辅助医疗等领域。团队已在非人灵长类动物上完成验证实验，计划于明年开展临床试验。\n\n这一成果为我国脑科学和类脑研究提供了关键技术支撑。", source: "科技日报" },
    { title: "全国城市更新行动惠及千万居民", summary: "老旧小区改造累计开工22万个，惠及居民超过3500万户。", content: "住建部今日通报，全国城市更新行动深入推进，老旧小区改造累计开工22万个，惠及居民超过3500万户。\n\n改造内容涵盖加装电梯、更新管网、完善配套设施、增设停车位等多个方面。各地创新融资机制，引入社会资本参与改造，形成多元化投入格局。\n\n住建部表示，将继续推进城市更新行动，持续改善人居环境。", source: "光明日报" },
    { title: "我国新能源装机容量突破12亿千瓦", summary: "风电、光伏装机总量超过火电，能源结构绿色转型加速。", content: "国家能源局今日发布数据，截至6月底，我国新能源装机容量突破12亿千瓦，风电和光伏装机总量首次超过火电。\n\n其中，风电装机4.2亿千瓦，光伏装机7.8亿千瓦，分别同比增长18%和32%。新能源发电量占全社会用电量比重提升至22%。\n\n这标志着我国能源结构绿色转型进入新阶段，为实现双碳目标奠定坚实基础。", source: "经济日报" },
    { title: "全国首条跨省磁悬浮试验线开工建设", summary: "成渝磁悬浮试验线正式动工，设计时速600公里。", content: "我国首条跨省磁悬浮交通试验线——成渝磁悬浮试验线今日正式开工建设。\n\n该线路全长约280公里，设计时速600公里，建成后成都至重庆通行时间将缩短至半小时以内。项目采用我国自主研发的高温超导磁悬浮技术，具有能耗低、噪音小等优势。\n\n项目预计2028年建成通车，将引领我国高速交通新变革。", source: "新华社" },
    { title: "我国海洋经济总量突破10万亿元", summary: "上半年海洋生产总值达5.2万亿元，同比增长7.8%。", content: "自然资源部今日发布数据，上半年我国海洋生产总值达到5.2万亿元，同比增长7.8%，全年有望突破10万亿元。\n\n海洋经济结构持续优化，海洋工程装备、海洋生物医药、海水淡化等新兴产业增速超过15%。海上风电装机容量持续领跑全球，深远海养殖规模不断扩大。\n\n下一步将加快建设海洋强国，推动海洋经济高质量发展。", source: "经济日报" },
    { title: "全国粮食总产量预计再创新高", summary: "夏粮产量达到1.46亿吨，秋粮丰收在望，全年产量有望突破7亿吨。", content: "农业农村部今日发布消息，今年全国夏粮产量达到1.46亿吨，同比增长2.5%，再创历史新高。\n\n目前秋粮长势良好，丰收在望，全年粮食产量有望突破7亿吨。高标准农田建设累计完成超过10亿亩，农业科技进步贡献率超过63%。\n\n农业农村部表示将全力抓好秋粮生产，确保粮食安全。", source: "光明日报" },
    { title: "我国成功发射可重复使用试验航天器", summary: "可重复使用航天器再次发射成功，在轨运行26天后返回。", content: "今日，我国在酒泉卫星发射中心成功发射可重复使用试验航天器，这是该型航天器第三次在轨飞行试验。\n\n航天器在轨运行26天后成功返回预定着陆场，期间开展了可重复使用技术验证、空间科学实验和空间技术试验等项目。该型航天器可降低航天发射成本，提升空间进出能力。\n\n标志着我国可重复使用航天运输系统技术日趋成熟。", source: "新华社" }
  ];

  var SIMULATED_COMMENTARY = [
    { title: "这份信任票，见证中国定力与担当", author: "和音", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "好感度从来不是凭空而来的舆论转向，而是中国长期以实际行动积累形成的国际认同。\n\n美国皮尤研究中心最新发布的一项全球态度调查，引发国际舆论广泛关注。这份覆盖36个国家和地区、4.2万名受访者的调查显示，27个国家和地区的民众对中国的好感度超过美国，西班牙、意大利、加拿大等西方国家的对华观感正向转变尤为突出。这是该中心自2002年启动中美全球观感追踪以来，首次出现中国在超七成受调查国家的民众好感度评价中领先。\n\n数据背后，是世界「向东看」的浪潮。不少国际媒体认为，这样的变化并不意外——好感度从来不是凭空而来的舆论转向，而是中国长期以实际行动积累形成的国际认同。\n\n发展成色，是中国最有说服力的国家名片。2025年中国国内生产总值首次突破140万亿元，2026年上半年延续「稳、韧、新、优」的发展态势，高质量发展的含金量不断提升。越来越多国家认识到，中国走的是一条兼顾效率与公平、发展与共享的现代化路径，为全球探索现代化模式提供了全新选择。从人工智能、电动汽车领域的开源普惠，到绿色能源、数字经济的前瞻性布局，中国式现代化的生动实践，既持续增进民生福祉，也为全球发展提供了可资借鉴的治理思路。如今，不少海外学者主动研究中国五年规划、探寻中国治理逻辑，「读懂中国」正日益成为全球发展议题中的「必修课」。\n\n开放举措，是中国连接世界的桥梁纽带。中国始终坚持以开放促合作、以合作谋共赢，持续向世界传递开放包容的明确信号，与部分国家筑墙设垒、脱钩断链的做法形成鲜明对比。作为全球首个对所有非洲建交国、所有建交的最不发达国家实现单方面、全覆盖零关税待遇的主要经济体，中国切实为发展中国家敞开市场大门；面向55个国家实施的240小时过境免签政策，大幅便利了外国公民赴华旅行，让「说来就来」成为常态，也催生了海外平台上大量中国文旅内容的自发传播；中欧班列年开行量10年间增长10.8倍，2026年以来累计开行已突破万列，再创历史同期新高。促进交流、共享机遇，中国以务实行动，践行着赋能全球共同发展的担当。\n\n政策定力，是中国赢得信任的宝贵资产。当前，单边主义抬头、地缘冲突加剧、全球经济复苏乏力，不确定性成为国际社会的高频词。面对地区冲突，中国坚持劝和促谈，不拱火、不递刀，始终站在和平一边；开展国际合作，中国坚持敞开大门，不筑墙、不断链，始终秉持互利共赢原则。这种言必行、行必果的大国风范，让各国民众愈发感到，与中国打交道，意味着可预期的未来，不必因政策摇摆而心存顾虑。此次调查亦显示，中国极少被受访国民众视为「干涉内政」的国家——这份信任弥足珍贵，折射出国际社会对真诚、可靠合作伙伴的深切渴求。\n\n这份来自全球的「信任票」，其深远意义不在于国家间分值的高低，而是映照出世界各国对和平发展、合作共赢的共同向往。在风云激荡中锚定航向，在纷繁变局中携手并进，以中国的确定性为世界注入更多正能量——这是中国始终不渝的坚守，亦是构建人类命运共同体的应有之义。", link: "" },
    { title: "锤炼穿越风雨的能力", author: "人民时评", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "农业现代化的价值，不只在于顺境中提高效率，更在于能在逆境中减少损失、稳定产出。从「看天吃饭」到更加注重「知天而作」，科技正不断为粮食生产赋能。\n\n今年全国夏粮产量达到3014.9亿斤，首次突破3000亿斤，比上年增长0.7%——沉甸甸的数字，为「十五五」开局写下浓重一笔。\n\n丰收，并不意味着风调雨顺。去年秋季，黄淮海地区连阴雨导致冬小麦大面积晚播；今年麦收期间，部分地区又遭遇强降水。与此同时，国际农资市场波动等因素也给粮食生产带来压力。从播种时的苗情偏弱，到收获时的「龙口夺粮」，这一季夏粮闯过一道道关口。\n\n中国粮食产量在自然条件不利情况下逆势增长，展现出抵御风险、适应变化、稳定产出的坚强韧性。\n\n韧性，是风雨袭来时有能力稳住阵脚、有效应对。「中国要靠自力更生，自己养活自己」「咱们这个国家再现代化，粮食主要还是要靠自己」，习近平总书记为保障粮食安全敲警钟。从落实粮食安全党政同责，到强化价格、补贴、保险等政策协同，再到把播种面积分解落实，各方面形成完整责任链条，时刻绷紧安全之弦。可以说，筑牢粮食安全的压舱石，先要有「时时放心不下」的责任感。\n\n韧性，体现为因时因地灵活应变的能力。应对大面积晚播，关键在于及时找到补救办法。「以种补晚、以密补晚、以好补晚、以肥补晚」，促弱转壮、「一喷三防」，一项项适用技术落到田间，把局面一步步扳了回来。收获窗口缩短，农机跨区调度、烘干设备衔接、气象预警跟进，努力把不利天气影响降到最低。农业现代化的价值，不只在于顺境中提高效率，更在于能在逆境中减少损失、稳定产出。从「看天吃饭」到更加注重「知天而作」，科技正不断为粮食生产赋能。\n\n韧性，更来自制度优势与治理效能的充分发挥。粮食从种到收，要经过耕地、种子、农资、农技、农机、仓储等多个环节。任何一处梗阻，都可能影响最终收成。面对风险挑战，既需要高标准农田和水利设施增强基础支撑，也需要良田、良种、良机、良法集成增效；既要发挥市场配置资源的作用，也要提高跨区域、跨部门组织调度能力。单项技术可以解决一个难题，体系协同才能对冲各种风险。中国粮食生产的「稳」，正是一个个主体、一项项政策、一道道环节共同托举的结果。\n\n越是连年丰收，越不能把丰收当作理所当然；越是面对不确定性，越要以确定的责任守住底线。连续的「稳」，不是简单重复，而是在一次次应对风险中积累能力、完善机制。当前，秋粮生产仍在推进，极端天气多发频发，资源环境约束趋紧，保障粮食安全任何时候都不能轻言过关，还需要继续以坚强韧性迎接大战大考。\n\n粮食生产的韧性，检验的是农业应对不确定性的能力，折射的是「三农」高质量发展的成色。把粮食安全责任落得更实，把防灾减灾的关口移得更前，把农民种粮的账算得更好，才能把更多不可预知的风险，转化为可以应对的挑战。来之不易的丰收，告诉我们一个朴素道理：中国饭碗端得稳，靠的不是运气，而是我们不断锤炼穿越风雨的能力。", link: "" },
    { title: "告别以价换量，共促优质优价", author: "人民时评", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "当优质优价成为共识，核心技术创新、供应链自主等受到更多重视，新的价值蓝海会不断涌现。\n\n一段时间以来，汽车行业整车利润率持续承压。破解产业竞争困局，让「卖得更多」的繁荣结出「赚得也多」的果实，成为中国汽车产业高质量发展的一道必答题。\n\n不久前，工业和信息化部召开重点汽车生产企业座谈会，部署规范行业竞争秩序等工作；中国汽车工业协会发布国内首套整车成本测算规则，从源头约束非理性低价竞争。从政策引导到行业自律，信号密集且清晰：「价格战」危害甚大、不可持续，国内车企必须告别以价换量的低价策略，奔赴优质优价的价值高地。\n\n谁也不愿深陷泥潭，问题的关键在于怎么跳出泥潭。自2025年17家车企作出60天账期承诺以来，制度监管与行业自律持续同向发力，汽车领域「反内卷」的共识和合力一直在凝聚。从「内卷式」竞争的泥潭中实现关键一跃，车企需要破解产品同质化、竞争维度单一化等问题。\n\n从消费者角度看，除了价格，购车还有很多参考因素。购买日用车，考虑更多的是安全可靠、续航真实，智驾辅助是加分项；购买越野车，讨论最多的是「短轴距好还是长轴距好」「能爬多大倾角的坡」「分动箱有没有金属油底壳」。只有聚焦差异化需求，精准定位细分领域，才能赢得消费者青睐。\n\n健康的市场竞争，应该是技术、产品、服务、品牌、生态的多维较量，其中技术是一个关键因子。打破「下沉螺旋」，实现「向上突围」，要争取更多技术溢价。人工智能重构人车关系，让智驾更加「懂你」；分钟级闪充续航，重新定义电动出行的效率；一套模型适配各类路况，智驾方案在更多场景实现落地……一家企业的「护城河」可能有多条，但最可靠管用的一条始终是技术领先。\n\n从智能驾驶处理器到车规级存储再到高端变速箱，车企陷入同质化竞争的一个深层症结，在于部分核心零部件仍受制于人，供应链自主可控能力仍存短板。外部成本波动传导至整车，削弱了整车企业的定价自主权。努力掌控关键核心技术和零部件，引领产品功能实现代际跨越，有助于国内车企实现品质与成本的再平衡，从而掌握市场竞争主动权。\n\n向「外」拓展，在全球市场中寻找「第二曲线」，是车企获得更大发展空间的突破口。今年上半年，我国汽车出口509.6万辆，同比增长65.3%。国际市场竞争激烈，为什么不少车企的出海步伐从容而稳健？其中既有供应链垂直整合强化成本优势的原因，更有新能源叠加智能驾驶带来优越体验的因素。以技术创新定义产品独特性和吸引力，深度参与全球质量体系顶层设计，推动品牌、运营国际化，国内车企将获得更多发展机遇。\n\n转型不可能一蹴而就，汽车业仍需在多重挑战中苦练内功。没有一场风雨不会过去，没有一个春天不会到来。当优质优价成为共识，核心技术创新、供应链自主等受到更多重视，新的价值蓝海会不断涌现。踩好差异化、品质化、智能化、国际化的加速踏板，中国汽车将在高质量发展轨道上驶向更辽阔的远方。", link: "" },
    { title: "攻克无人区，更要有定力", author: "人民时评", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "当下的产业突围和科技突破，多大程度上回应了那些长周期的基础、关键问题，往往决定了它们能走多远、能产生多大影响和价值。\n\n当一些领域从跟跑、并跑转向领跑，更多的「无人区」，已横亘在科技创新的前进道路上。\n\n看产业端，我国首次成功实施运载火箭一子级可控回收，首条第8.6代AMOLED生产线实现量产，在全球半导体领域首次提出指导产业发展的新原则……产业创新提出的科学问题越来越多，我们不仅要在已知领域守住阵地，更要在「无人区」里闯出新路。\n\n看科研端，前不久发布的自然指数2026科研领导者榜单显示，中国继续位居全球科研产出榜首。在自然指数追踪的7个学科领域中，中国在5个学科领域位居全球第一。身处这样的科研生态位，已很难从别人的「博物馆」里找到答案，更多时候需要拿着自己的「罗盘」寻找突破口。\n\n步入创新的「无人区」，自主提出科学问题、定义前沿方向的能力变得至关重要。这不仅需要持之以恒的努力和拼搏，更考验着静待花开的耐心与智慧。\n\n前不久，中国科学院院士、中国科学院大连化学物理研究所研究员张涛团队凭借「单原子催化」成果，获得国家自然科学奖一等奖。长期以来，催化微观机理晦涩难解，被视作科研「黑匣子」。团队立足国家战略需求，付出近20年的努力，将催化研究尺度从纳米级推进至原子级。\n\n20年沉潜，周期不可谓不长，但这样的久久为功，必不可少，极其值得。催化技术作为现代工业核心支撑，广泛应用于粮食生产、能源转化、精细化工等领域。张涛团队的这一成果，开创了全新研究范式，有望破解催化机理模糊的行业难题，吸引了百余个国家、数千个课题组跟进研究，今后可能会产生难以估量的巨大价值。\n\n放眼整个人类科技文明的发展史，重大原始创新、颠覆性创新、引领式创新始终是至关重要的变量，能带来经济结构和产业形态的重大变革。\n\n由此而言，当下的产业突围和科技突破，多大程度上回应了那些长周期的基础、关键问题，往往决定了它们能走多远、能产生多大影响和价值。\n\n也要看到，在科技「无人区」跋涉，难度高、不确定性大。涵养着眼长周期的历史耐心，不能寄望于少数人的远见和决心，而要依托系统化的制度设计。从经费分配、成果评价到人才培养、资源支持等，每一个环节都要留出接口和「气口」，让科研人员心无旁骛研究真问题、大问题、深问题。\n\n比如，完善长周期评价机制，以代表作和科学贡献的「里程碑」为标尺，包容「十年不鸣」，静待「一鸣惊人」；创新重大非共识项目遴选和资助机制，支持高风险、高价值基础研究；发展耐心资本，为周期长、投入大的科创领域注入活力……今日之中国，越来越多创新主体触及科学研究的边界，要进一步强化政策协同、资源统筹、评价联动，以更长远视野、更灵活机制，加大对「从0到1」科研的支持，为经济社会发展注入更多源头活水。\n\n自主创新没有捷径，注定是一场漫长的跋涉。放眼长远、保持定力，前方有无限风光，前行是辽阔天地。", link: "" },
    { title: "在区域协同中激发经济活力", author: "人民时评", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "从战略叠加中捕捉机遇、从区域联动中寻找空间、从扬长补短中强化优势，各地就能找到差异化发展之路，不断积累发展胜势。\n\n三江交汇处，转型引深思。四川宜宾，一度「化工围江、污染绕城」，如今切入新能源赛道，全世界每10块动力电池，就有1块是宜宾造。今年上半年，当地动力电池产业增加值同比增长37.8%，经济发展量质齐升。\n\n宜宾为什么能实现蝶变？\n\n从全国发展一盘棋的视角来观察，能洞悉发展密码。作为区域经济的重要支点，宜宾积极参与成渝地区双城经济圈汽车产业高质量协同发展，与成渝两地形成产业链深度协作。同时，立足长江经济带高质量发展，充分运用长江黄金水道降低物流成本。在主动融入国家区域发展战略中夯实产业基础、加速要素流动，宜宾抓住了转型升级的机遇。\n\n新时代以来，以习近平同志为核心的党中央不断丰富完善区域协调发展的理念、战略和政策体系，推动经济发展空间格局持续向纵深拓展，我国逐步构建起主体功能明显、优势互补、高质量发展的区域经济布局。随着全国统一大市场加快建设，各区域间相互赋能，激发区域协调发展新的化学反应，为各地发展带来新活力、新机遇。\n\n区域协调，加速要素自由流通，为创新聚合势能。比如长三角一体化之于长江经济带，在科技创新上，从G60科创走廊城市携手打造创新策源地，到上海加强对沿江城市科技辐射，「研发在长三角、转化在长江经济带」的协同创新格局加快形成；在要素流动上，通过区域之间的制度创新和产业承接，长江经济带「聚产业、强节点」的作用更加凸显。各个区域既各美其美，又美美与共，才能协同提升发展效能。\n\n破壁联通，重塑区位优势，为发展拓宽空间。比如西部陆海新通道连接「一带一路」，让内陆变成开放前沿，让腹地打开增量空间。又如珠江—西江经济带规划建设，为广西梧州承接粤港澳大湾区产业转移创造有利条件，研发在深圳、制造在梧州、物流走西江水运到珠三角出海，不仅激活了欠发达地区的发展潜力，也为粤港澳大湾区打开了新的发展空间。\n\n以跨区域跨流域大通道为基础，以城市群联动发展为载体，统筹推进区域内发展战略实施和区域间联动发展，有利于发挥战略叠加效应。\n\n放眼全国，广东深圳既锚定建设中国特色社会主义先行示范区锐意改革，又以粤港澳大湾区国际科技创新中心为引擎矢志创新，成为全国创新高地；湖北武汉依托中部崛起战略和长江经济带发展战略，在光电子信息等新兴产业赛道锻造长板；重庆凭借新时代西部大开发和西部陆海新通道，让新能源汽车畅销海外……融入全国发展大局，从战略叠加中捕捉机遇、从区域联动中寻找空间、从扬长补短中强化优势，各地就能找到差异化发展之路，不断积累发展胜势。\n\n中国经济高质量发展，既需要发挥重点区域增长极作用，也需要跨区域经济带穿针引线、贯通经纬。为各地发挥比较优势创造条件，让发展的增长极更加稳固，让循环的大通道愈发畅通，将推动中国号巨轮劈波斩浪、一往无前。", link: "" },
{ title: "共建网络空间命运共同体的中国方案", author: "人民网评", sourceType: "guancha-shiping", sourceLabel: "观察者网时评", content: "互联网是人类共同的精神家园。面对网络安全、数据治理、数字鸿沟等全球性挑战，没有哪个国家能够独善其身。\n\n中国提出的构建网络空间命运共同体理念，为全球互联网治理提供了中国方案。从推动数字经济合作到参与制定国际规则，中国始终是网络空间国际合作的积极推动者。\n\n携手共建，才能让互联网这个最大变量转化为最大增量。当今世界，互联网已经深度融入经济社会发展的各个领域，全球网民数量突破50亿，数字经济占全球经济比重超过四分之一。然而，网络空间治理面临的挑战也日益严峻：网络攻击频发，数据安全形势复杂，个人信息泄露事件层出不穷，不同国家之间的数字鸿沟正在加剧。一些国家出于地缘政治考量，试图将互联网割裂成一个个封闭的“信息孤岛”，这无疑是开历史的倒车。\n\n中国始终是网络空间国际秩序的坚定维护者和积极建设者。自2015年提出构建网络空间命运共同体理念以来，中国连续举办世界互联网大会，搭建国际互联网治理交流平台。中国积极参与联合国、二十国集团、亚太经合组织等多边机制下的数字议程讨论，推动制定《全球数据安全倡议》，为完善全球数字治理规则贡献中国智慧。在技术合作方面，中国帮助发展中国家建设通信基础设施，推广数字支付、电子商务等应用，助力缩小全球数字鸿沟。\n\n构建网络空间命运共同体，关键在于坚持多边主义，反对网络霸权。互联网不应成为大国博弈的战场，而应成为促进共同发展的平台。要在尊重各国网络主权的前提下，通过对话协商建立公平合理的全球互联网治理体系。中国提出的“四项原则”和“五点主张”，即尊重网络主权、维护和平安全、促进开放合作、构建良好秩序，为全球互联网治理提供了重要指引。\n\n网络空间前途命运应由世界各国共同掌握。唯有摒弃零和思维，坚持共商共建共享，才能让互联网更好造福各国人民，让数字时代的发展成果惠及全人类。", link: "" },
{ title: "让绿色发展成为高质量发展的底色", author: "人民日报评论员", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "绿水青山就是金山银山。绿色不是发展的负担，而是发展的方向和动力。\n\n从新能源装机突破12亿千瓦，到全国碳市场成交量过亿吨，我国绿色转型正在加速推进。绿色低碳产业已成为经济增长新引擎，创造了大量就业机会。\n\n把绿色发展贯穿经济社会发展全过程，才能实现人与自然和谐共生的现代化。从数据来看，我国绿色发展成效显著。2025年，全国单位GDP二氧化碳排放较2005年下降超过50%，非化石能源消费比重提升至22%左右。新能源汽车产销量连续多年位居世界第一，保有量突破3000万辆。全国地级及以上城市PM2.5平均浓度较2015年下降超过40%，重污染天数大幅减少。这些数据背后，是发展理念的深刻变革，是生产方式和生活方式的系统性重塑。\n\n推动绿色发展，能源结构调整是重中之重。我国已明确“碳达峰、碳中和”时间表和路线图，正在构建清洁低碳安全高效的能源体系。风电、光伏、水电、核电等清洁能源装机规模持续扩大，新型储能技术快速发展，智能电网建设稳步推进。与此同时，传统化石能源的清洁高效利用也在加快推进，CCUS（碳捕集利用与封存）技术示范项目陆续落地，为能源转型提供了更多技术选择。\n\n绿色发展带来的不仅是生态效益，更是实实在在的经济效益。2025年，我国节能环保产业产值超过10万亿元，新能源相关产业链创造了超过500万个就业岗位。光伏组件、动力电池、新能源汽车等绿色产品出口快速增长，成为外贸新亮点。“东数西算”工程在西部布局数据中心，既利用了西部丰富的可再生能源，又带动了当地经济发展，实现了生态保护与经济增长的双赢。\n\n当然，绿色转型绝非一朝一夕之功。要警惕运动式“减碳”，防止“一刀切”关停企业，避免影响经济合理增长和产业链供应链稳定。要坚持先立后破、通盘谋划，在确保能源安全的前提下稳妥有序推进碳达峰碳中和。把绿色发展贯穿经济社会发展全过程，以高水平保护支撑高质量发展，才能实现人与自然和谐共生的现代化。", link: "" },
{ title: "在高质量发展中扎实推进共同富裕", author: "经济日报评论", sourceType: "guancha-shiping", sourceLabel: "观察者网时评", content: "共同富裕是中国式现代化的重要特征。它不是平均主义，而是在高质量发展中做大蛋糕、分好蛋糕。\n\n近年来，城乡居民收入差距持续缩小，基本公共服务均等化水平稳步提升。但从长远看，实现共同富裕仍需持续努力，特别是要缩小区域差距和收入差距。\n\n发展是基础，公平是保障。在高质量发展中促进共同富裕，需要兼顾效率与公平。从现实数据看，我国已经取得了来之不易的进展。2025年，城乡居民人均可支配收入比值缩小至2.35:1，较十年前下降了约0.3。全国居民人均可支配收入实际增长与GDP增速基本同步。基本养老保险覆盖超过10.5亿人，基本医疗保险覆盖超过13.6亿人，建成了世界上规模最大的社会保障体系。这些成就为扎实推进共同富裕奠定了坚实基础。\n\n然而，必须清醒地认识到，当前我国发展不平衡不充分问题仍然突出。区域发展差距方面，东部沿海省份人均GDP与西部部分省份之间存在明显落差；收入分配方面，国民收入中劳动报酬占比仍有提升空间，中等收入群体规模需要进一步扩大；城乡差距方面，农村基础设施和公共服务水平与城市相比还有差距。这些问题不可能一蹴而就解决，需要通过持续的高质量发展来逐步化解。\n\n促进共同富裕，首要任务仍是推动经济高质量发展。做大蛋糕是分好蛋糕的前提。要坚持创新驱动，培育壮大新质生产力，为居民收入增长提供源源不断的物质基础。同时，要深化收入分配制度改革，提高劳动报酬在初次分配中的比重，健全再分配调节机制，发挥第三次分配的积极作用。要实施就业优先战略，促进重点群体就业，拓宽居民增收渠道。\n\n共同富裕是一个长期的历史过程，既要尽力而为，又要量力而行。不能脱离发展阶段搞福利主义，也不能因困难而无所作为。要鼓励勤劳致富、创新致富，为各类市场主体创造公平竞争环境。在高质量发展中扎实推进共同富裕，让发展成果更多更公平惠及全体人民，这是中国式现代化的题中应有之义。", link: "" },
{ title: "以新质生产力推动产业升级", author: "科技日报评论", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "新质生产力是推动高质量发展的核心动力。以科技创新为引领，以新兴产业为载体，新质生产力正在重塑产业格局。\n\n从人工智能到量子计算，从生物制造到商业航天，一批未来产业加速涌现，为经济注入新动能。关键是要打通科技成果转化\"最后一公里\"，让创新成果更快落地。\n\n培育新质生产力是一场持久战，需要耐心和定力。当前，新一轮科技革命和产业变革加速演进，以人工智能为代表的新一代信息技术正在深度重塑产业生态。2025年，我国战略性新兴产业增加值占GDP比重已超过15%，其中新一代信息技术、高端装备制造、新材料等产业增速持续高于整体经济增速。数字经济规模突破60万亿元，居世界第二，工业互联网平台连接设备超过8000万台套，数字化研发设计工具普及率达到78%。\n\n新质生产力的核心特征在于“新”和“质”。“新”体现在新技术、新模式、新产业、新业态的涌现，打破了传统生产要素的组合方式。比如，人工智能大模型正在重构内容创作、软件开发、产品设计等知识密集型工作流程；合成生物学正在开辟全新的药物研发和材料制造路径。“质”体现在对全要素生产率的提升，通过技术进步和效率改善实现经济增长质量的跃升。以新能源汽车为例，中国品牌凭借电池技术、智能驾驶等核心优势，不仅在国内市场占据主导，更在全球市场上攻城略地，这正是新质生产力赋能产业升级的生动写照。\n\n培育新质生产力，需要构建与之相适应的生产关系。要深化科技体制改革，完善科技成果评价和转化机制，打通从基础研究到应用研究的全链条。要强化企业创新主体地位，支持领军企业牵头组建创新联合体，促进大中小企业融通创新。要加快新型基础设施建设，为新技术应用提供坚实底座。同时，要注重传统产业的数字化转型和绿色升级，用新质生产力赋能传统产业提质增效。\n\n培育新质生产力绝非一日之功，既要抢抓机遇、积极作为，也要尊重规律、稳步推进。要从各地资源禀赋和产业基础出发，因地制宜发展适合本地的新兴产业，避免一哄而上、重复建设。以长远眼光和战略定力，持续夯实科技根基，优化创新生态，才能让新质生产力真正成为推动产业升级和高质量发展的强大引擎。", link: "" },
{ title: "让乡村振兴的底色更亮成色更足", author: "农民日报评论", sourceType: "guancha-shiping", sourceLabel: "观察者网时评", content: "乡村振兴是实现共同富裕的重要途径。产业兴旺是基础，人才回流是关键，生态宜居是底色。\n\n当前，越来越多的年轻人选择返乡创业，数字技术正在改变传统农业，乡村旅游让绿水青山变成金山银山。但要看到，城乡发展不平衡问题仍然突出，农村基础设施和公共服务仍有短板。\n\n乡村振兴需要久久为功，让乡村成为安居乐业的美丽家园。据农业农村部最新统计，2025年全国返乡入乡创业人员累计超过1400万人，带动就业超过3000万人。农村电商蓬勃发展，农产品网络零售额突破7000亿元。“手机成为新农具、直播成为新农活、数据成为新农资”正在成为广大农村的生动现实。数字农业、智慧农业的推广，让传统农业从“靠天吃饭”向“知天而作”转变，精准灌溉、无人机植保、智能温室等技术的应用，大幅提升了农业生产效率。\n\n产业振兴是乡村振兴的重中之重。要立足农村资源禀赋，因地制宜发展特色产业，做好“土特产”文章。近年来，各地涌现出一批成功的实践案例：浙江安吉依托竹产业和白茶产业打造“两山”转化样板，贵州依托气候优势发展刺梨、蓝莓等特色水果种植，云南利用立体气候发展多种高原特色农业。这些案例表明，只要找准定位、做精做深，乡村完全可以走出一条差异化发展的产业振兴之路。\n\n人才是乡村振兴的第一资源。要完善返乡创业支持政策，在用地、融资、技术培训等方面给予实实在在的帮助。要培育新型职业农民，提升农民科技素养和经营能力。同时，要改善农村教育、医疗、文化等公共服务条件，让乡村不仅能留住人，更能吸引人。\n\n乡村振兴是一项系统工程，不能急功近利，更不能搞形式主义。要坚持规划先行、分类施策，尊重农民意愿，保护乡村风貌。在推进过程中，既要注重硬件建设，更要注重软实力提升，培育文明乡风、良好家风、淳朴民风。唯有如此，才能让乡村振兴的底色更亮、成色更足，让乡村成为人们向往的美丽家园。", link: "" },
{ title: "用制度刚性守护社会公平正义", author: "法治日报评论", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "公平正义是社会的稳定器。法治是维护公平正义的最后一道防线。\n\n近年来，司法体制改革持续深化，执法司法规范化水平不断提升。但也要看到，一些领域仍存在执法不严、司法不公的问题，需要进一步完善制度设计，强化监督制约。\n\n让人民群众在每一个司法案件中感受到公平正义，这是法治建设的根本要求。党的十八大以来，新一轮司法体制改革取得历史性成效。司法责任制全面落地，法官、检察官对办案质量终身负责，有效遏制了过去“审者不判、判者不审”的顽疾。以审判为中心的刑事诉讼制度改革深入推进，非法证据排除规则得到严格落实，疑罪从无原则进一步确立。最高人民法院设立巡回法庭，实现审判重心下移，方便群众就近诉讼。这些改革举措，有力推动了司法公正和司法公信力的提升。\n\n但也要清醒看到，公平正义的实现仍然面临不少挑战。在执法领域，选择性执法、机械执法、“一刀切”执法等问题时有发生，个别地方存在逐利执法现象。在司法领域，“执行难”问题尚未根本解决，一些案件当事人赢了官司却拿不到赔偿。在法律服务方面，律师执业权利保障仍需加强，法律援助覆盖面和质效还有提升空间。这些问题的存在，说明制度建设的任务远未完成。\n\n守护公平正义，制度是根本保障。要进一步完善法律法规体系，及时填补新兴领域的法律空白，确保社会生活各方面都有法可依。要建立健全执法司法权力运行的监督制约机制，让执法司法权在阳光下运行，以公开促公正。要深化司法公开，推进裁判文书公开、执行信息公开和庭审公开，主动接受社会监督。\n\n制度的生命力在于执行。有了好制度，关键在于不折不扣地落实。对于违反制度的行为，必须严肃追责问责，以制度刚性确保制度权威。让法律长出“牙齿”，让公平正义可触可感，这是法治社会建设的应有之义。", link: "" },
{ title: "城市更新要留住历史记忆与文化根脉", author: "光明日报评论", sourceType: "guancha-shiping", sourceLabel: "观察者网时评", content: "城市更新不是大拆大建，而是有机更新。一座城市的魅力，不仅在于高楼大厦，更在于那些承载着历史记忆的老街巷、老建筑。\n\n在城市更新中，要尊重城市肌理，保护文化遗存，留住城市烟火气。改造后的老城区既要宜居，也要有温度、有故事。让人们在城市中既能享受现代生活，也能触摸历史脉络。\n\n城市的更新，归根结底是为了人。近年来，我国城市更新进入提质增效的新阶段。住建部数据显示，全国已累计改造老旧小区超过22万个，惠及居民超过3500万户。但与过去推倒重来式的旧城改造不同，如今的城市更新更加注重“绣花功夫”，强调微改造、精提升。北京胡同院落的渐进式修缮、上海里弄的活化利用、成都宽窄巷子的保护性开发，都展现了城市更新的新理念：在保护中发展，在传承中创新。\n\n然而，在实际操作中，一些地方的城市更新仍存在偏差。有的地方为追求短期经济效益，将历史文化街区改造成千篇一律的商业步行街，原本的居民被迁走，原真性的社区生活被商业业态取代，导致“千城一面”。有的地方打着城市更新的旗号变相搞房地产开发，高层建筑插建在历史城区中，严重破坏城市天际线和历史风貌。这些问题提醒我们，城市更新必须坚持以人为本，把文化遗产保护放在更加突出的位置。\n\n好的城市更新，应该是物质空间改善与文化传承的有机统一。一方面，要改善老城区的居住条件，完善水电气暖等基础设施，加装电梯、增设停车位，让老城区居民享受现代化的生活便利。另一方面，要保护好历史建筑、传统街巷、文化遗迹等物质文化遗产，以及地方戏曲、传统手工艺、饮食文化等非物质文化遗产，让城市的记忆得以延续。\n\n城市是有生命的，每一代人都是城市的过客和建设者。我们有责任将城市的历史记忆和文化根脉完好地传递给下一代。让城市更新既刷新“面子”，也留住“里子”，既提升品质，也守护灵魂，这样的城市更新才能经得起历史和人民的检验。", link: "" },
{ title: "在变局中下好先手棋掌握主动权", author: "人民日报评论员", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "百年变局加速演进，不确定性成为常态。面对复杂严峻的外部环境，保持战略定力、办好自己的事是关键。\n\n下先手棋，就是要准确识变、科学应变、主动求变。要在关键核心技术上实现突破，在产业链供应链上增强韧性，在制度型开放上抢占先机。\n\n主动权不是等来的，而是拼出来的。以确定性的努力应对不确定性的挑战，这是大国应有的定力与担当。当前，国际局势深刻演变，地缘政治冲突此起彼伏，全球经济复苏乏力，贸易保护主义有所抬头。在这样的背景下，如何在风高浪急甚至惊涛骇浪中稳住阵脚，是对大国治理能力的重大考验。历史经验反复表明，越是外部环境复杂，越要保持战略清醒和战略定力，越要把注意力集中到解决自身问题上来。\n\n下好先手棋，首要任务是在关键核心技术上求突破。近年来，一些西方国家对我国实施技术封锁和出口管制，在高端芯片、光刻机、工业软件等关键领域设置壁垒。这倒逼我们加速自主创新步伐。可喜的是，我国科技工作者迎难而上，在多个领域取得突破性进展。国产14纳米芯片实现量产，国产EDA工具在部分环节达到国际先进水平，开源操作系统生态逐步完善。这些突破虽然与顶尖水平仍有差距，但方向正确、步伐坚实。\n\n增强产业链供应链韧性同样至关重要。过去几年，全球供应链多次受到疫情、地缘冲突等因素冲击，暴露出过度依赖单一来源的脆弱性。为此，我国积极推进产业链供应链优化升级，实施产业基础再造工程和重大技术装备攻关工程，在新能源、新材料、高端装备等领域打造自主可控的产业链。同时，加快构建国内国际双循环新发展格局，既深耕国内超大规模市场，又积极参与全球产业分工合作。\n\n在制度型开放方面，我国同样走在前列。自贸试验区从上海一家扩展到全国22个，海南自由贸易港建设蹄疾步稳，外商投资法及配套法规不断完善。对标国际高标准经贸规则，在知识产权保护、政府采购、竞争政策等领域主动扩大开放，展现了中国推动建设开放型世界经济的坚定决心。\n\n把握主动权，归根结底是把自己的事办好。要在深化改革中释放发展活力，在扩大开放中拓展发展空间，在自主创新中增强核心竞争力。唯有如此，才能在变局中开新局，在危机中育新机。", link: "" },
{ title: "让数据要素释放更大价值", author: "经济日报评论", sourceType: "guancha-shiping", sourceLabel: "观察者网时评", content: "数据是新时代的生产要素，是国家基础性战略资源。充分释放数据要素价值，对推动经济高质量发展具有重要意义。\n\n当前，我国数据要素市场建设仍处于起步阶段，数据确权、定价、交易、流通等制度规则有待完善。要在保障安全的前提下，打通数据流通的堵点，让数据像水一样自由流动、创造价值。\n\n数据要素市场化配置改革是一场深刻的制度创新。近年来，我国数字经济快速发展，数据规模呈爆发式增长。据国家互联网信息办公室统计，2025年我国数据产量达到32ZB，占全球数据产量比重超过25%。数字经济规模突破60万亿元，占GDP比重超过40%。可以说，数据已经成为驱动经济增长的关键要素。然而，与土地、劳动力、资本等传统要素相比，数据要素的市场化配置面临独特挑战：数据具有非排他性、可复制性、可共享性等特征，传统的产权界定、价值评估、交易流通框架难以直接套用。\n\n破解数据要素市场化难题，需要制度层面的创新突破。2022年底出台的“数据二十条”，即《关于构建数据基础制度更好发挥数据要素作用的意见》，从数据产权、流通交易、收益分配、安全治理四个方面搭建了基础制度框架。明确提出建立数据资源持有权、数据加工使用权、数据产品经营权“三权分置”的产权运行机制，为数据确权这一世界性难题提供了中国方案。北京、上海、深圳等地陆续设立数据交易所，探索数据交易的规范化路径。\n\n但在实践中，数据要素流通仍面临不少障碍。政府部门间数据共享不够畅通，公共数据开放程度和利用效率有待提高。企业间数据流通缺乏信任基础，“不愿共享、不敢共享、不会共享”的问题较为普遍。数据安全风险不容忽视，数据泄露、隐私侵犯事件时有发生，安全与发展的平衡需要持续探索。\n\n释放数据要素价值，关键在于处理好安全与发展的关系。要在筑牢数据安全防线的前提下，积极推动数据要素有序流通。要加快完善数据基础制度体系，细化配套规则，让市场主体有清晰的预期和规范可依。要推进公共数据授权运营，让公共数据更好地服务经济社会发展。要培育数据服务商、数据经纪人等第三方专业机构，降低数据交易成本。以更大的改革勇气和更精细的治理智慧，推动数据要素市场化配置改革走向深入，让数据真正成为驱动经济高质量发展的新引擎。", link: "" },
{ title: "以人才强国筑牢现代化建设根基", author: "中国教育报评论", sourceType: "people-ruiping", sourceLabel: "人民日报锐评", content: "人才是第一资源。建设人才强国是实现中国式现代化的战略支撑。\n\n当前，我国人才队伍规模不断扩大，但结构性矛盾仍然突出：基础研究人才相对短缺，拔尖创新人才供给不足，高技能人才占比偏低。破除人才发展的体制机制障碍，营造人尽其才的良好环境，是当务之急。\n\n聚天下英才而用之，让各类人才各得其所、才尽其用。从总量上看，我国已建成世界上规模最大的人才队伍。数据显示，科技人力资源总量超过1.2亿人，研发人员总量多年居世界首位。高等教育毛入学率突破60%，每年高校毕业生超过1200万人，为经济社会发展提供了充沛的人力资源供给。在航天、高铁、5G通信、超级计算等领域，一大批顶尖人才和高水平创新团队成为国家战略科技力量的中坚。这些成就令人振奋，但与建设人才强国的目标相比，仍有不少差距需要弥合。\n\n人才结构性矛盾是当前最突出的问题。从人才层次看，高层次顶尖人才特别是战略科学家、一流科技领军人才仍然短缺，能够引领前沿科学突破、攻克关键核心技术瓶颈的“帅才”和“将才”相对不足。从学科分布看，人工智能、集成电路、生物育种等国家急需领域的人才培养速度跟不上产业发展需求。从技能结构看，高级技工、技师等高技能人才占技能劳动者的比例与发达国家相比仍有较大差距。从区域分布看，人才过度集中于东部大城市，中西部地区和基层一线面临人才匮乏困境。\n\n破解人才发展难题，关键在于深化改革。要改革人才评价体系，破除“唯论文、唯职称、唯学历、唯奖项”倾向，建立以创新价值、能力、贡献为导向的人才评价体系。要完善人才激励保障机制，让人才在创造性劳动中获得合理回报，增强人才的获得感和归属感。要加大青年人才培养力度，给青年人才压担子、搭平台，在重大科研任务中历练成长。要优化人才流动机制，引导人才向中西部、向基层、向重点产业集聚。\n\n千秋基业，人才为本。建设人才强国是一项系统工程，需要教育、科技、人事等各方面改革协同推进，需要全社会形成尊重知识、尊重人才、尊重创造的良好氛围。聚天下英才而用之，让各类人才各得其所、才尽其用，中华民族伟大复兴就拥有了最可靠的人才保障和智力支持。", link: "" }
  ];

  var SIMULATED_READALOUD = [
    { title: "生活的答案，往往在脚下的路里", source: "人民日报夜读", sourceType: "people-night", link: "", content: "有人问我，人生的意义是什么？我想了很久，后来发现，答案其实就在每天走过的路里。\n\n我们总习惯仰望远方，觉得意义一定藏在某个宏大的目标里，藏在某个惊天动地的成就中。于是我们焦虑、奔波，总觉得当下的日子平淡无奇，配不上心中那个理想的自己。可当你真正停下脚步回头张望，会发现那些被忽略的日常，才是生命最真实的底色。\n\n早起晨跑时看到的日出，下班路上偶遇的晚霞，深夜加班后路边的灯光——这些微小的瞬间，拼凑成了生活的全貌。它们看似不起眼，却日复一日地塑造着你的心境、你的气质、你对世界的感受方式。心理学家曾说，幸福感并非来自某几个高光时刻，而是来自日常生活中细碎而稳定的愉悦感累积。一项追踪研究显示，坚持记录每天三件小确幸的人，六周后焦虑水平显著下降，生活满意度明显提升。\n\n很多人之所以觉得生活乏味，不是因为日子本身无聊，而是因为我们失去了感知细节的能力。我们把注意力全部投射到未来，却忘了品味当下的这一杯茶、这一阵风、这一个与家人共处的黄昏。其实，生活的质感从来不是靠惊天动地的事件堆砌的，而是靠一个个被用心对待的普通时刻编织的。\n\n不必追问宏大的意义，认真走好脚下的每一步，就是最好的人生答案。当你回望来时的路，会发现每一步都算数。那些你以为白走的路、白吃的苦，其实都在暗中为你铺就了独一无二的风景。生活的答案，从不在远方，而在你此刻脚下这条看似平凡的路上。" },
    { title: "善良是一种安静的力量", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "善良不需要张扬，它像春风化雨，润物无声。\n\n在这个崇尚速度与效率的时代，善良有时被误认为是软弱，被当作是不合时宜的天真。有人觉得，在竞争激烈的社会里，善良只会让人吃亏。然而，真正的善良从来不是无原则的退让，也不是不分是非的讨好，而是一种在看清世界的不完美之后，依然选择温柔以待的清醒与勇气。它不喧哗、不张扬，却有着穿越岁月的持久力量。\n\n给陌生人让一次座，帮同事泡一杯茶，对服务人员说一声谢谢——这些不起眼的举动，传递着人与人之间最朴素的温暖。社会学研究表明，善行具有显著的涟漪效应：一个接受过善意帮助的人，有更高概率在后续生活中向他人传递善意。这种无声的传递，在不经意间编织出一张隐形的社会信任之网，让冷漠的都市生活多了几分人情味。\n\n真正的善良是选择，是在看清世界的不完美之后，依然选择温柔以待。这种选择并不容易，它意味着你要承受可能的误解、利用甚至辜负。但正因如此，善良才显得珍贵。一个历经世事依然保持善良的人，内心往往有着常人难以企及的强大——他不是不知道世界的复杂，而是选择用光去回应黑暗，用温暖去融化冰冷。\n\n这种力量安静而持久，是人间最宝贵的品质。它不会让你一夜成名，也不会让你立刻获得回报，但它会在漫长的岁月里，一点一点地改变你周围的世界，也塑造着你自己的灵魂。当你老去，回首一生，那些真正让你感到骄傲的，大概率不是赚了多少钱、得了多少名，而是你曾温柔地对待过这个世界，也被人温柔地对待过。" },
    { title: "做自己时间的朋友", source: "央视夜读", sourceType: "cctv-night", link: "", content: "时间是最公平的资源，每个人每天都有24小时。区别在于，你把时间花在了哪里。\n\n我们常常抱怨时间不够用，却又在不知不觉中让它从指缝间溜走。刷半小时短视频，回几条无关紧要的消息，在社交媒体上漫无目的地滑动——这些碎片化的消耗，单看似乎无足轻重，累加起来却是一笔惊人的数字。有统计显示，成年人平均每天在手机屏幕上花费超过4小时，一年下来就是1460小时，相当于整整60多个日夜。这些时间，本可以读完几十本书，学会一门新技能，或者陪伴家人走过更多温暖的时光。\n\n刷手机一小时，和读书一小时，短期看不出差异。但一年、五年、十年后，差距就会显现。时间是复利的，你投入在哪里，收获就在哪里。每天阅读半小时的人，一年能读完二十余本书；每天坚持运动半小时的人，身体机能会远超同龄人；每天花二十分钟复盘思考的人，认知水平会在不知不觉中拉开与他人的差距。这些看似微小的日积月累，正是人与人之间分野的真正源头。\n\n不要急于求成，不要焦虑比较。做时间的朋友，耐心播种，静待花开。很多人之所以半途而废，不是因为不够努力，而是因为高估了一天的变化，却低估了一年的积累。他们渴望即时反馈，看不到立竿见影的效果便选择放弃。殊不知，真正有价值的成长，往往发生在那些看不见成效的蛰伏期里。竹子在地下扎根四年，几乎看不到生长，第五年却以每天30厘米的速度拔节。时间从不辜负认真对待它的人，你只需耐住性子，把每一天都过得扎实而充实。" },
    { title: "真正的自律，是找到内在的驱动力", source: "人民日报夜读", sourceType: "people-night", link: "", content: "很多人把自律理解为咬牙坚持、强迫自己。但真正的自律不是对抗人性，而是找到内心真正渴望的东西。\n\n我们见过太多这样的场景：年初信誓旦旦立下一堆flag，办了健身卡、买了网课、下载了打卡APP，坚持不到两周便悄无声息地放弃。然后陷入自责，觉得自己意志力薄弱，不配拥有更好的人生。这种靠意志力硬撑的自律，本质上是一场注定失败的消耗战。心理学研究指出，意志力是一种有限的资源，过度消耗后必然反弹。那些看起来极其自律的人，并非拥有超乎常人的意志，而是他们早已把想做的事内化成了习惯，行动本身不再需要消耗心理能量。\n\n当你清楚自己想要什么，行动就不再是负担，而是一种自然的选择。早起不再需要闹钟，运动不再需要督促，学习不再需要打卡。一个真正热爱写作的人，不需要强迫自己坐到书桌前，因为表达本身就是快乐；一个真心享受运动的人，不需要咬牙坚持去健身房，因为流汗本身就是奖赏。内在驱动力如同深埋地下的泉眼，源源不断地涌出能量，让行动变得自然而持久。\n\n找到你的热爱，自律就不再是一件痛苦的事。它是热爱在行动中的自然流露。当然，并非所有人一开始就能找到热爱，很多时候热爱是在持续投入中逐渐生长出来的。你不必等到找到完美目标才开始行动，可以先从一个不讨厌的方向起步，在做的过程中感受、调整、靠近。当你在某件事上投入足够多的时间，感受到进步带来的正反馈，热爱便会悄然降临。真正的自律，从来不是与自己较劲，而是与自己和解——接纳自己的局限，同时温柔而坚定地走向想去的远方。" },
    { title: "学会独处，是一种高级能力", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "现代人习惯了喧嚣，害怕安静。一个人的时候，总觉得应该做点什么来填补空白。\n\n手机成了最忠实的陪伴者，短视频、社交动态、即时消息，源源不断地制造着信息噪音。我们害怕错过什么，害怕被遗忘，害怕与自己面对面。于是用各种声响填满每一秒独处的时间，却未曾察觉，这种对安静的逃避，正在让我们失去一种重要的能力——与自己对话的能力。心理学研究发现，过度依赖外部刺激的人，情绪调节能力普遍较弱，因为他们从未学会在内心寻找安定与答案。\n\n但独处不是孤独，它是一种与自己对话的能力。在独处中，你可以卸下社交面具，倾听内心真实的声音。很多困惑的答案，往往在安静中浮现。那些白天被噪音淹没的思绪，那些被忙碌掩盖的情绪，会在独处的时刻慢慢浮出水面，等你一一面对、梳理、安放。许多伟大的思想与作品，都诞生于创作者独处的时光里。牛顿在乡间避疫的独处岁月里思考出万有引力，梭罗在瓦尔登湖畔的独居中写下了影响几代人的不朽之作。\n\n学会享受独处的人，内心往往更加丰盈。因为真正的丰富，从来不需要外在的热闹来证明。独处时，你可以读一本想读已久的书，可以写一段无人会看的日记，可以只是静静地看着窗外发呆，让思绪自由游走。这些看似无用的时刻，恰恰是心灵最需要的滋养。一个能在独处中自得其乐的人，不会因为外界的变化而惶恐，因为他知道，无论身处何方，自己就是自己最稳妥的归宿。\n\n在这个信息过载的时代，学会独处，是一种高级能力，也是一种稀缺的奢侈。给自己留一点安静的时间吧，不必非要做点什么，只是单纯地与自己待在一起。" },
    { title: "每一次低谷，都是在为高峰蓄力", source: "人民日报夜读", sourceType: "people-night", link: "", content: "人生不可能一帆风顺。低谷期是每个人都会经历的阶段，但它并不是终点，而是蓄力的过程。\n\n当生活的重压袭来，事业受挫、感情失意、健康亮起红灯，我们很容易陷入自我怀疑，觉得天塌地陷，看不到一丝光亮。那种无力感与窒息感，会让人产生一种错觉：仿佛这种灰暗会持续到永远。然而，如果你回望自己的人生轨迹，会发现每一次后来的成长，几乎都 preceded by 一段难熬的低谷。低谷不是命运的惩罚，而是生命在提醒你：是时候停下来，重新校准方向了。\n\n低谷让你放慢脚步，重新审视方向；低谷让你沉淀心性，积蓄能量。很多后来成就非凡的人，都曾经历过漫长的蛰伏期。J.K.罗琳在创作《哈利·波特》时，正处于离婚后靠救济金度日的至暗时刻；任正非创办华为前，曾在部队转业后遭遇事业重挫；褚时健七十四岁保外就医后承包荒山种橙，十年后才东山再起。这些故事的共同点在于，他们都没有在低谷中放弃，而是把低谷当作了沉淀与蓄力的土壤。\n\n低谷的意义，往往要在走出来之后才能看清。在低谷中读过的书、思考过的道理、磨练出的韧性，会成为日后攀登高峰最坚实的阶梯。顺境中人容易飘，唯有逆境能让人真正沉下来，看清什么才是重要的，什么才是值得坚守的。那些在低谷中没有被击垮的人，往往拥有了比常人更深邃的眼界与更坚韧的心性。\n\n不要害怕低谷，也不要急于逃离。把低谷当作成长的养分，当机会来临时，你才能一飞冲天。低谷终会过去，而你在低谷中积蓄的力量，将伴随你走向更远的高峰。" },
    { title: "把生活过成你想要的样子", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "很多人抱怨生活不如意，却很少问问自己：我到底想要什么样的生活？\n\n我们容易被外界的声音裹挟，觉得应该拥有更大的房子、更高的职位、更体面的收入，才算活得成功。于是拼命追逐别人定义的标准，却在达到目标后发现内心依然空虚。社会学家将这种现象称为「欲望的镜像模仿」——我们以为自己在追求想要的东西，其实只是在复制他人渴望的模板。当你从未认真思考过自己真正在意什么，生活就会变成一场没有终点的追赶，永远焦虑，永远不满足。\n\n生活不会自动变成你想要的样子，它需要你主动去塑造。从整理房间开始，从调整作息开始，从培养一个爱好开始——每一个小小的改变，都在让生活靠近你理想的样子。把书桌收拾干净，你会发现阅读的意愿变强了；把睡觉时间提前半小时，你会发现白天的精神状态好了许多；每周给自己留一段独处的时光，你会发现内心的焦虑慢慢平息。这些看似微不足道的调整，累积起来就是生活质感的根本改变。\n\n生活是自己的，不必活给别人看。忠于内心，认真生活，就是对生命最好的尊重。有人热爱都市的繁华，有人偏爱乡村的宁静；有人追求事业的巅峰，有人享受陪伴家人的平淡。这些选择没有高下之分，关键在于它是否出自你的本心。当你清楚自己想要什么，并为之付出行动，生活就会慢慢呈现出你期待的模样。这个过程不会一蹴而就，但每一天都在靠近。\n\n把生活过成你想要的样子，不是一句空洞的口号，而是一种清醒的选择能力。它意味着你要学会区分「别人觉得好的」和「自己真正想要的」，并有勇气为后者付诸行动。" },
    { title: "你只管努力，时间会给出答案", source: "央视夜读", sourceType: "cctv-night", link: "", content: "我们常常急于看到结果，却忘了播种和收获本就不在同一个季节。\n\n这个时代太快了，快到我们容不得半点等待。发一条消息希望秒回，做一件事情希望立竿见影，学一项技能希望三天速成。当努力没有立刻兑现成回报，焦虑便如潮水般涌来：是不是方向错了？是不是天赋不够？是不是该放弃了？这种对即时反馈的执念，让太多人在黎明前最黑暗的时刻选择了转身，与即将到来的曙光失之交臂。\n\n努力的意义，不会立刻显现。但每一次付出，都在悄悄改变着你。读过的书会变成你的气质，走过的路会变成你的格局，流过的汗会变成你的底气。这些变化缓慢而隐秘，你自己甚至都察觉不到，但它们确确实实发生在你的认知深处、你的谈吐之间、你面对困境时的反应方式里。神经科学告诉我们，每一次学习与练习都在重塑大脑的神经回路，改变虽不可见，却真实发生。\n\n不必焦虑，不必比较。你只管努力，时间会给你最好的答案。每个人的时区不同，有人二十岁便崭露头角，有人五十岁才大器晚成。摩西奶奶七十六岁才开始画画，八十岁举办个人画展；肯德基创始人桑德斯六十五岁才用炸鸡配方开创事业。他们没有在别人的时间表里焦虑，而是专注于自己脚下的路。当你把注意力从「为什么还没成功」转移到「今天是否比昨天更好」，焦虑便会褪去，取而代之的是踏实的确定感。\n\n时间是最公平的裁判。它不会亏待每一份认真的努力，也不会辜负每一颗坚持的心。你只管播种、浇水、除草，剩下的交给时间。当季节到来，属于你的收获自然会如期而至。" },
    { title: "温柔对待世界，世界也会温柔待你", source: "人民日报夜读", sourceType: "people-night", link: "", content: "世界是一面镜子，你对它微笑，它便对你微笑。\n\n生活里总有这样的时刻：你心情烦躁，觉得全世界都在和你作对。地铁里被人挤了一下，食堂排队被人插了队，工作中被同事甩了锅，这些琐碎的不愉快叠加在一起，让你对这个世界充满了怨气。可你有没有想过，当你带着戾气去回应外界时，外界也会以同样的方式回应你。你对服务员粗声粗气，得到的就是冷脸相待；你对同事充满敌意，收获的就是合作中的暗中设防。情绪是有回声的，你发出什么，就会收到什么。\n\n温柔不是软弱，而是一种力量。它是对他人的理解与包容，是对生活的热爱与珍惜。当你用温柔的目光看待世界，会发现身边处处是美好：路边绽放的花，陌生人善意的微笑，雨天为你撑伞的手。这些细小的温暖，在你心境平和时清晰可感，在你满腹怨气时却视而不见。世界还是那个世界，改变的只是你看待它的方式。心理学中有个概念叫「证实偏差」——人会不自觉地寻找支持自己既有认知的证据。当你相信世界是善意的，就会注意到更多善意；当你认定世界充满恶意，就会不断发现恶意的佐证。\n\n温柔是一种选择，也是一种能力。选择温柔，就是选择与这个世界和解。这并不意味着你要无原则地退让，或者对不公视而不见。真正的温柔，是看清世界的复杂与残酷后，依然选择用善意去回应；是在该柔软时柔软，在该坚定时坚定。它是一种有底气的善良，一种有边界的包容。\n\n当你学会温柔地对待世界，会发现世界也在悄悄变得温柔。那些曾经刺痛你的棱角，会在你的柔软中慢慢磨平；那些曾经隔阂你的人，会在你的善意中逐渐靠近。温柔是这个喧嚣时代里最稀缺的品质，也是最有力量的回应方式。" },
    { title: "人生最好的投资，是投资自己", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "在这个瞬息万变的时代，唯一不会贬值的投资，就是投资自己。\n\n我们谈论投资时，往往想到的是股票、房产、基金，却忽略了最根本、最可靠的标的——你自己。市场会波动，资产会缩水，但你读过的书、练就的技能、沉淀的见识，任何人都无法夺走。在经济周期的起伏中，唯一能让你穿越不确定性、始终保有竞争力的，是持续成长的自我。世界在变，行业在变，唯有自我成长的能力，是应对一切变化的最大底气。\n\n读书，是最低成本的成长方式。一本好书，浓缩着作者数年甚至一生的心血，几十元便能获得，这是世上最划算的交易。运动，是对身体最好的回报。健康是一切的前提，没有健康的体魄，再多的财富与成就都失去意义。每天半小时的运动，是对未来最稳健的投资。学习新技能，是给自己打开新世界的大门。在AI重塑各行各业的当下，单一技能的护城河正在变浅，持续学习新技能、拓展认知边界，才能在变革中找到新的立足点。\n\n投资自己，不是自私，而是让自己有能力去爱更多的人、做更大的事。一个不断成长的人，才能给家人更好的生活，给朋友更有价值的支持，给社会更有意义的贡献。当你变得更好，你周围的世界也会随之变好。这种正向循环，是从投资自己开始的。\n\n你现在读的每一本书、流的每一滴汗，都会在未来某一天回报你。也许不是明天，也许不是明年，但那一天终会到来。投资自己最大的特点在于复利效应——今天的成长会成为明天成长的基石，日积月累，差距会以指数级拉开。那些在别人刷手机时默默读书的人，在别人抱怨时持续精进的人，终会在某个时刻让所有人刮目相看。而他们自己心里清楚，那不过是多年来投资自己必然结出的果实。" },
    { title: "允许自己慢慢来", source: "央视夜读", sourceType: "cctv-night", link: "", content: "这个时代太快了，快到我们总是焦虑自己不够快。但人生不是百米冲刺，而是一场马拉松。\n\n打开手机，满屏都是别人年少成名、财务自由、弯道超车的故事。三十岁还没买房，焦虑；三十五岁还没升职，焦虑；看到同龄人晒娃晒车晒旅行，更焦虑。我们被裹挟进一场无形的竞赛，用别人的进度条衡量自己的人生，越比越慌，越慌越急。可你有没有想过，那些被展示出来的光鲜，只是别人生活的高光时刻，背后的挣扎与迷茫并不会被晒出来。拿自己的全部真实去对比别人的精选片段，焦虑便成了必然。\n\n允许自己慢慢来，不是放弃进步，而是给自己喘息的空间。成长有它自己的节奏，有些事急不来。一棵树长成参天大树，需要十年、百年；一个人走向成熟，也需要时间的沉淀。急于求成往往适得其反，欲速则不达的古训至今仍然成立。那些看似一夜成名的故事，背后多是漫长而不为人知的积累。李子柒的短视频爆红之前，她在乡村默默耕耘了数年；苏轼的旷达文风，是在数次贬谪的漫长岁月里淬炼而成。\n\n慢一点，没关系。只要方向正确，走得稳比走得快更重要。在这个鼓吹速度的时代，敢于慢下来反而需要更大的勇气。慢下来，才能看清自己真正想去哪里；慢下来，才能把每一步走得扎实；慢下来，才不会在赶路中迷失了出发的初心。人生不是一场必须赢在起跑线的短跑，而是一场没有标准答案的长途旅行。有人二十岁找到热爱，有人四十岁才明确方向；有人三十岁事业有成，有人五十岁开启第二事业。这些节奏都没有对错，关键在于你是否在按照自己的步调前行。\n\n允许自己慢慢来，是对自己的善意，也是一种清醒的智慧。当你不再被外界的节奏绑架，才能听见内心真实的声音，走出属于自己的那条路。" },
    { title: "所有的不期而遇，都是努力的回甘", source: "人民日报夜读", sourceType: "people-night", link: "", content: "生活中总有那么一些惊喜时刻：努力很久的项目突然通过了，久未联系的朋友突然发来问候，迷茫时偶然读到一本点亮心灵的书。\n\n这些时刻，让我们觉得生活充满了神奇与善意，仿佛幸运女神突然眷顾了自己。我们称之为「不期而遇」，称之为「好运降临」。然而，如果仔细回溯这些惊喜的来龙去脉，你会发现它们从来不是凭空出现的偶然，而是之前所有努力的回甘。那个通过的项目，是你无数个加班夜晚和反复打磨的积累；那个突然问候的朋友，是你曾经真心相待埋下的情谊；那本点亮心灵的书，是你保持阅读习惯才能相遇的缘分。所谓运气，不过是机会遇到了准备好的头脑。\n\n你走过的路、吃过的苦、流过的泪，都在暗中帮你铺路。很多当时看起来没有意义的事情，会在未来的某个时刻串联起来，成为你生命中不可或缺的一环。乔布斯在大学旁听书法课，当时看不出任何实用价值，多年后却成为Mac电脑优美字体的灵感来源。他说，你无法在展望未来时串联起这些点，只有在回顾时才能看到它们彼此相连。生活的逻辑也是如此——当下的努力或许看不到回报，但它们都在等待一个合适的时机，以你意想不到的方式回馈你。\n\n继续前行吧，更好的风景正在前方等你。所有的不期而遇，都是对坚持者最好的奖赏。当你持续努力、持续付出、持续成为更好的自己，生活便会以各种奇妙的方式回应你。也许是一个契机，也许是一段缘分，也许是一个转折。它们看似突然，实则是你全部过往的结晶。\n\n所以，不必焦虑眼前的付出看不到回报，也不必羡慕别人的好运连连。你只管踏实走好脚下的每一步，时间自会把属于你的惊喜，在不经意的时刻送到你面前。" },
    { title: "做一个简单的人，过一种简单的生活", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "人越长大越发现，简单才是最难得的境界。\n\n年少时，我们追求丰富与繁盛，觉得拥有的越多越好：更多的朋友、更多的选择、更多的体验。于是把生活填得满满当当，社交日程排到周末，购物车里堆满并不需要的东西，关注列表里是数不清的账号。然而，当生活的复杂度超过了心智的承载能力，疲惫感便随之而来。我们开始渴望减负，渴望留白，渴望从纷繁中抽身，回归到某种朴素与清明。这不是退缩，而是成长到了某个阶段的自然觉醒——看透了繁杂，所以选择简单。\n\n简单不是单调，而是去芜存菁后的清明。简单的人际关系，让你不用费心猜忌。与其周旋于上百个泛泛之交，不如深耕几段真心的连接。研究表明，决定一个人幸福感的不是社交关系的数量，而是质量。三五个能交心的知己，远胜过几百个点赞之交。简单的生活方式，让你有更多时间关注内心。当你不再被无止境的消费欲望驱使，不再为了攀比而奔波，会发现真正需要的东西其实很少。简单的欲望，让你更容易获得满足。幸福感的方程式里，分子是拥有的，分母是想要的。降低分母，幸福感自然提升。\n\n生活越简单，灵魂越丰盈。这看似矛盾，实则深刻。当外在的纷扰减少，内在的空间才能打开；当物质的执念放下，精神的追求才能生长。许多伟大的思想者都选择极简的生活方式，并非因为匮乏，而是为了把有限的精力集中在真正重要的事情上。爱因斯坦拥有多套同款西装，只为不在穿衣上消耗决策力；村上春树数十年保持规律的作息与简单的饮食，以维持创作的专注。\n\n做一个简单的人，过一种简单的生活，在平淡中品味真味。这不是消极避世，而是一种清醒的生活艺术——知道什么重要，什么不重要；知道该争取什么，该放下什么。当你学会给生活做减法，心灵才能做加法。" },
    { title: "感恩，是幸福感的源泉", source: "央视夜读", sourceType: "cctv-night", link: "", content: "幸福不是拥有更多，而是珍惜已有。感恩，是把注意力从\"缺少的\"转向\"拥有的\"。\n\n人的天性倾向于关注缺失，这是进化留下的本能——远古时代，对危险和匮乏的敏感关系到生存。然而在物质相对丰裕的今天，这种本能却成了幸福感的阻碍。我们总是盯着自己没有的：没有别人的高薪，没有别人的大房子，没有别人的好运气。却很少停下来想想，自己已经拥有的，是多少人梦寐以求的。健康的身体、安稳的生活、家人的陪伴、可以呼吸的清新空气——这些被我们视作理所当然的东西，恰恰是幸福最真实的底座。\n\n感恩父母给予的生命与养育，感恩朋友一路的陪伴，感恩清晨的阳光和夜晚的星空。当你开始感恩，会发现生活比你想象的富足得多。心理学研究证实，感恩练习能显著提升主观幸福感。一项哈佛大学的研究显示，每天写下三件值得感恩的事，持续八周后，参与者的乐观水平提升超过25%，睡眠质量也明显改善。感恩之所以有如此力量，是因为它重塑了注意力的分配方式——从盯着缺失转向看见拥有，从抱怨不公转向感知善意。\n\n感恩是一种生活态度，也是一种能力。懂得感恩的人，幸福感往往更强，因为他们总能看到生活的美好。这种能力并非天生，可以通过练习培养。睡前花几分钟回想今天值得感谢的人或事，给许久未联系的恩师发一条问候，对为你提供服务的人说一声谢谢——这些微小的举动，会慢慢重塑你的心态，让你成为一个更容易感到幸福的人。\n\n感恩还能改善人际关系。当你真诚地表达感谢，对方感受到被认可与尊重，关系便会更加紧密。一个充满感恩氛围的家庭，成员间更愿意相互支持；一个懂得感恩的团队，凝聚力与协作效率都会提升。感恩如同润滑剂，让人际交往减少摩擦，多了温度。\n\n幸福其实很简单，它不在远方，而在你感恩的目光里。当你学会珍惜已有，幸福便已降临。" },
    { title: "你的坚持，终将被看见", source: "人民日报夜读", sourceType: "people-night", link: "", content: "坚持是一件孤独的事。在看不到结果的漫长日子里，你可能会怀疑、会动摇、会想要放弃。\n\n尤其是在这个崇尚速成的时代，到处都是「三个月实现财务自由」「二十天掌握一项技能」的诱惑。当别人似乎都在快速成功，而你还在日复一日地重复着看似没有进展的努力，那种落差感与自我怀疑会格外强烈。你会问自己：这样坚持下去真的有意义吗？是不是我的方向错了？是不是我根本没有天赋？这些念头如同暗夜里的潮水，一遍遍冲刷着你的信心。\n\n但请相信，没有白费的努力，也没有白走的路。那些独自坚持的时刻，正在默默塑造一个更好的你。坚持的意义，往往不在短期内显现，而是在某个临界点后集中爆发。毛竹在前四年只长三厘米，第五年开始以每天三十厘米的速度疯长，六周就能长到十五米。前四年的慢，不是没有生长，而是在地下扎根——根系延展数百平米，为日后的拔节积蓄能量。人生的坚持也是如此，那些看不到成效的日子，正是你在扎根。\n\n当量变引起质变，你的光芒终将被世界看见。许多后来被广泛认可的人，都曾经历过漫长的默默无闻期。曹雪芹在穷困潦倒中「披阅十载，增删五次」，才成就了《红楼梦》；屠呦呦在获得诺贝尔奖之前，已经默默研究青蒿素数十年。他们的坚持并非因为看到了结果，而是因为相信事情本身的价值。这种不计短期回报的坚守，最终换来了世界的回响。\n\n坚持很难，但值得。因为你坚持的每一天，都在靠近更好的自己。即使最终没有到达预期的终点，沿途的风景与成长也足以让你成为更丰富的人。更何况，很多坚持终会在某个不经意的时刻开花结果，给你带来远超预期的惊喜。那些此刻在暗夜中独行的人，请再坚持一下，黎明比你想象的更近。你的坚持，终将被看见。" },
    { title: "读书，是与自己最好的对话", source: "人民日报夜读", sourceType: "people-night", link: "", content: "读书，是与自己最好的对话。在文字里，你可以遇见更广阔的世界，也可以触碰到更真实的自己。\n\n很多时候，我们向外追寻答案，却忘了答案往往藏在书里。一本好书，像一位沉默的朋友，不会评判你，却会陪你走过迷茫。它能让你在别人的故事里，流自己的泪，也能在哲人的思考中，找到前行的力量。读书不是炫耀的资本，而是心灵的养分。\n\n每天抽出半小时读书，看似微小，日积月累却足以改变气质。那些读过的字句，会悄悄沉淀为你的谈吐、你的眼界、你面对困境时的从容。人生没有白读的书，每一本都算数。愿你能在书页间，找到属于自己的平静与光亮。" },
    { title: "别让焦虑偷走今天的阳光", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "焦虑，是这个时代的流行病。我们担心未来，懊悔过去，唯独忘了好好活在当下。\n\n其实，绝大多数让你焦虑的事情，并不会真正发生。大脑常常把未知放大成恐惧，把小事渲染成灾难。而当你真正面对时，会发现情况远没有想象中糟糕。很多焦虑，只是想象力的过度发挥。\n\n别让焦虑偷走今天的阳光。把注意力拉回当下，认真吃一顿饭，专注完成一件事，和朋友好好说一会儿话。这些具体的行动，能把悬空的思绪拉回地面。生活不在别处，就在此刻。愿你少一些对未来的担忧，多一些对当下的珍惜。" },
    { title: "行动，是治愈迷茫的良药", source: "央视夜读", sourceType: "cctv-night", link: "", content: "迷茫时，与其反复思考，不如迈出第一步。行动，是治愈迷茫最好的良药。\n\n我们常常在等待一个完美的开始：等准备好了再学习，等想通了再行动，等时机成熟了再出发。可完美的时机永远不会来，越想越多的结果，往往只是越陷越深的犹豫。很多路，不是想清楚的，而是走出来的。\n\n哪怕只是很小的一步，也会让你从停滞中苏醒。行动带来的反馈，会告诉你方向对不对，下一步该怎么调整。在行动中修正，比在空想中徘徊更接近答案。想一千次，不如做一次。愿你少一些瞻前顾后，多一些说做就走的勇气。" },
    { title: "真正的成熟，是学会接纳", source: "人民日报夜读", sourceType: "people-night", link: "", content: "真正的成熟，不是变得世故，而是学会接纳。接纳生活的不完美，接纳自己的局限，接纳世界本来的样子。\n\n年轻时，我们总想改变一切，让世界按自己的意愿运转。后来才明白，很多事情我们无能为力，很多结果我们无法左右。与其对抗现实，不如学会与之共处。接纳不是认命，而是一种清醒后的释然。\n\n接纳自己，意味着允许自己偶尔脆弱，不必永远坚强。接纳他人，意味着理解每个人都有自己的处境和选择。当你不再执着于改变不能改变的，内心反而会生出真正的力量。成熟，是柔软中的坚定，是接纳后的从容。" },
    { title: "格局越大，烦恼越小", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "生活中很多烦恼，看似是事情本身，其实是格局不够。\n\n为一句无心的话耿耿于怀，为一点小利斤斤计较，为一次得失辗转难眠。当我们把目光只放在眼前的得失，烦恼就会被无限放大。而当你把眼界放宽，把心胸打开，那些曾让你寝食难安的事，不过是人生长河中的一朵浪花。\n\n格局不是天生，而是在经历中修炼出来的。多读书，多见世面，多站在别人的角度看问题。当你的世界变大了，烦恼自然就变小了。心若开阔，处处皆是风景。" },
    { title: "沉默，是一种有力的表达", source: "央视夜读", sourceType: "cctv-night", link: "", content: "在这个人人急于表达的时代，沉默反而成了稀缺的品质。\n\n不是每句话都需要说出口，不是每个情绪都需要立刻宣泄。适时的沉默，是一种克制，也是一种智慧。它让你有时间分辨事实与情绪，让你在冲动之前守住底线。\n\n沉默不是懦弱，而是选择不把自己的情绪随意倾倒给别人。沉默也不是冷漠，而是把关心化为行动。很多时候，静静地陪伴，胜过千言万语。愿你学会在喧嚣中保持沉默，在沉默中听见自己的声音。" },
    { title: "珍惜当下，是对生活最好的回应", source: "人民日报夜读", sourceType: "people-night", link: "", content: "我们总在等：等忙完这一阵，等攒够了钱，等孩子长大，等退休以后。可生活不会在某个节点突然变好，幸福就藏在当下的每一个平凡时刻里。\n\n珍惜当下，不是不再规划未来，而是不再把全部的希望寄托在未来。认真过好今天，才是对未来最好的准备。一餐热饭、一次散步、一场与家人的闲聊，都是生活给予的小礼物。\n\n生命中最珍贵的，往往就是这些看似不起眼的当下。别让「以后」成为遗憾的借口。珍惜眼前人，做好手中事，过好每一天，才是对生活最好的回应。" },
    { title: "热爱生活的人，终将被生活热爱", source: "新华社夜读", sourceType: "xinhua-night", link: "", content: "生活不会永远一帆风顺，但热爱生活的人，总能在裂缝里看见光。\n\n热爱不是盲目的乐观，而是在认清生活的真相后，依然愿意投入其中。为一朵花驻足，为一道菜用心，为一次相遇微笑——这些细碎的喜欢，构成了生活最坚实的底色。\n\n当你开始热爱生活，生活也会回馈你更多的美好。因为热爱本身，就是一种积极的选择。它让你在低谷时不至于沉沦，在平淡中依然能找到意义。愿你永远保持热爱，也愿你被生活温柔以待。" }
  ];

    // 娱乐热点模拟数据
    var SIMULATED_ENTERTAINMENT = [
      { title: "某明星演唱会门票开售即售罄", content: "今日上午10点，某明星全国巡演首站门票正式开售。\n\n据票务平台数据显示，开售仅30秒，所有价位门票即显示售罄。超百万人同时在线抢票，导致平台短暂卡顿。\n\n不少粉丝在社交媒体表示一票难求，期待加场。有粉丝称自己提前三天设置闹钟、拉上全家一起抢票，仍然没有抢到。\n\n业内人士分析，近年来演唱会市场持续升温，优质演出供不应求。头部艺人的巡演门票几乎场场秒空，二级市场溢价严重。建议主办方考虑增加场次或扩大场馆容量，满足更多歌迷需求。\n\n据悉，该巡演下一站将于下月开启售票，届时预计抢票热度依然不减。", source: "微博热搜 · 娱乐" },
      { title: "热门综艺第五季官宣阵容", content: "今日，热门综艺官方微博发布第五季嘉宾阵容海报，正式官宣新一季嘉宾名单。\n\n本季不仅有老成员回归，还加入了多位新面孔，阵容组合引发网友热议。据悉，节目组经过数月筹备，精心挑选了来自不同领域的嘉宾，力求碰撞出更多火花。\n\n节目组表示本季将全新升级赛制和环节，增加户外挑战和互动环节，让嘉宾展现更真实的一面。同时，节目还将引入观众实时投票机制，增强互动性。\n\n网友纷纷表示期待，有人留言说老成员回归太惊喜了，也有人表示新面孔的加入让节目更有看点。\n\n节目预计将于下月正式开播，每周五晚黄金档播出。", source: "微博热搜 · 综艺" },
      { title: "国产电影票房突破30亿", content: "据最新票房数据显示，国产电影上映两周累计票房突破30亿大关。\n\n该片凭借精良制作和口碑发酵，票房一路走高，创同类型影片新纪录。上映首周末即斩获15亿票房，第二周末继续保持强劲势头。\n\n业内分析认为，优质内容仍是票房的核心驱动力。该片在剧本打磨、视效制作和演员表演方面都达到了国际水准，获得了观众和专业影评人的一致好评。\n\n社交媒体上，大量观众自发推荐该片，口碑效应持续放大。不少观众表示二刷三刷后发现更多细节，值得反复品味。\n\n影片目前仍在上映中，业界预测最终票房有望突破40亿，将成为年度票房冠军的有力竞争者。", source: "微博热搜 · 电影" },
      { title: "某剧组开机路透曝光", content: "今日，备受关注的某大制作剧组正式开机，多位主演造型路透照在网络曝光，引发热议。\n\n从路透照片来看，主演们的古装造型精致考究，高度还原了原著小说中的人物形象。美术场景也延续了大制作水准，实景搭建的城池和宫殿气势恢宏。\n\n据悉，该剧改编自热门IP，投资规模超3亿，拍摄周期长达8个月，将辗转多个外景地进行取景。制作团队表示力求打造精品剧集，在视效和叙事上追求极致。\n\n粉丝和原著党纷纷表示期待，认为选角贴合度高，期待最终呈现效果。也有业内人士指出，大制作古装剧近年来竞争激烈，能否突围关键看剧本质量和口碑发酵。\n\n该剧预计将于明年下半年与观众见面。", source: "微博热搜 · 影视" }
    ];

    // 每日金句模拟数据池（来源学习强国）
    var SIMULATED_QUOTES = [
      { title: "奋斗是青春最亮丽的底色", content: "奋斗是青春最亮丽的底色，行动是青年最有效的磨砺。有责任有担当，青春才会闪光。\n\n新时代的中国青年，生逢其时、重任在肩，施展才干的舞台无比广阔，实现梦想的前景无比光明。\n\n广大青年要厚植家国情怀、涵养进取品格，以奋斗姿态激扬青春，不负时代，不负华年。" },
      { title: "把人民放在心中最高位置", content: "江山就是人民，人民就是江山。打江山、守江山，守的是人民的心。\n\n中国共产党根基在人民、血脉在人民、力量在人民。中国共产党始终代表最广大人民根本利益，与人民休戚与共、生死相依。\n\n全党要牢记，中国共产党是什么、要干什么这个根本问题，把握历史发展大势，坚定理想信念，牢记初心使命。" },
      { title: "科技自立自强是国家强盛之基", content: "科技自立自强是国家强盛之基、安全之要。必须坚持科技是第一生产力、人才是第一资源、创新是第一动力。\n\n加快实施创新驱动发展战略，加快实现高水平科技自立自强，以国家战略需求为导向，集聚力量进行原创性引领性科技攻关。\n\n打赢关键核心技术攻坚战，培育发展新质生产力的新动能，才能把发展主动权牢牢掌握在自己手中。" },
      { title: "绿水青山就是金山银山", content: "绿水青山就是金山银山。保护生态环境就是保护生产力，改善生态环境就是发展生产力。\n\n要坚持人与自然和谐共生，走生态优先、绿色发展之路，像保护眼睛一样保护生态环境。\n\n协同推进降碳、减污、扩绿、增长，推进生态优先、节约集约、绿色低碳发展，推动经济社会发展全面绿色转型。" },
      { title: "文化自信是更基础更广泛更深厚的自信", content: "文化自信是更基础、更广泛、更深厚的自信，是更基本、更深沉、更持久的力量。\n\n中华优秀传统文化是中华民族的根和魂，是在世界文化激荡中站稳脚跟的根基。\n\n要推动中华优秀传统文化创造性转化、创新性发展，继承革命文化，发展社会主义先进文化，不断铸就中华文化新辉煌。" },
      { title: "实干兴邦空谈误国", content: "大道至简，实干为要。空谈误国，实干兴邦。\n\n幸福都是奋斗出来的，奋斗本身就是一种幸福。只有干出来的精彩，没有等来的辉煌。\n\n要以钉钉子精神抓好改革落实，既当改革促进派、又当改革实干家，一茬接着一茬干，一张蓝图绘到底。" },
      { title: "治国必先治党治党务必从严", content: "治国必先治党，治党务必从严。全面从严治党永远在路上，党的自我革命永远在路上。\n\n要坚持严的主基调不动摇，坚持不懈把全面从严治党向纵深推进，以党的自我革命引领社会革命。\n\n不敢腐、不能腐、不想腐一体推进，惩治震慑、制度约束、提高觉悟结合起来，打出一套自我革命的组合拳。" },
      { title: "高质量发展是全面建设社会主义现代化国家的首要任务", content: "高质量发展是全面建设社会主义现代化国家的首要任务。发展是党执政兴国的第一要务。\n\n必须完整、准确、全面贯彻新发展理念，坚持社会主义市场经济改革方向，坚持高水平对外开放。\n\n加快构建以国内大循环为主体、国内国际双循环相互促进的新发展格局，推动经济实现质的有效提升和量的合理增长。" },
      { title: "乡村振兴是新时代三农工作总抓手", content: "民族要复兴，乡村必振兴。乡村振兴是新时代三农工作的总抓手。\n\n产业振兴是乡村振兴的重中之重，要依托特色资源，向开发农业多种功能、挖掘乡村多元价值要效益。\n\n人才振兴是乡村振兴的基础，要育好用好本土人才，引导城市人才下乡，推动专业人才服务乡村。" },
      { title: "人类命运共同体是世界发展的正确方向", content: "构建人类命运共同体是世界各国人民前途所在。万物并育而不相害，道并行而不相悖。\n\n中国坚持对话协商、共建共享、合作共赢、交流互鉴、绿色低碳，推动建设一个持久和平、普遍安全、共同繁荣、开放包容、清洁美丽的世界。\n\n中国愿同世界各国携手合作，共同应对全球性挑战，推动构建人类命运共同体，建设更加美好的世界。" },
      { title: "青年强则国家强", content: "青年强，则国家强。当代中国青年生逢其时，施展才干的舞台无比广阔，实现梦想的前景无比光明。\n\n全党要把青年工作作为战略性工作来抓，用党的科学理论武装青年，用党的初心使命感召青年。\n\n广大青年要坚定不移听党话、跟党走，怀抱梦想又脚踏实地，敢想敢为又善作善成，立志做有理想、敢担当、能吃苦、肯奋斗的新时代好青年。" },
      { title: "全面建设社会主义现代化强国", content: "从现在起，中国共产党的中心任务就是团结带领全国各族人民全面建成社会主义现代化强国、实现第二个百年奋斗目标，以中国式现代化全面推进中华民族伟大复兴。\n\n中国式现代化是人口规模巨大的现代化，是全体人民共同富裕的现代化，是物质文明和精神文明相协调的现代化，是人与自然和谐共生的现代化，是走和平发展道路的现代化。" },
      { title: "人民至上生命至上", content: "人民至上、生命至上，保护人民生命安全和身体健康可以不惜一切代价。\n\n要始终把人民安居乐业、安危冷暖放在心上，用心用情用力解决群众关心的就业、教育、社保、医疗、住房、养老、食品安全、社会治安等实际问题。\n\n一件一件抓落实，一年接着一年干，努力让群众看到变化、得到实惠。" },
      { title: "教育是国之大计党之大计", content: "教育是国之大计、党之大计。培养什么人、怎样培养人、为谁培养人是教育的根本问题。\n\n育人的根本在于立德。全面贯彻党的教育方针，落实立德树人根本任务，培养德智体美劳全面发展的社会主义建设者和接班人。\n\n要坚持以人民为中心发展教育，加快建设高质量教育体系，发展素质教育，促进教育公平。" },
      { title: "创新是引领发展的第一动力", content: "创新是引领发展的第一动力，是建设现代化经济体系的战略支撑。\n\n要瞄准世界科技前沿，强化基础研究，实现前瞻性基础研究、引领性原创成果重大突破。\n\n加强国家创新体系建设，强化战略科技力量。深化科技体制改革，建立以企业为主体、市场为导向、产学研深度融合的技术创新体系。" },
      { title: "法治兴则国兴法治强则国强", content: "法治兴则国兴，法治强则国强。全面依法治国是国家治理的一场深刻革命，关系党执政兴国，关系人民幸福安康，关系党和国家长治久安。\n\n要坚持走中国特色社会主义法治道路，建设中国特色社会主义法治体系、建设社会主义法治国家。\n\n全面推进科学立法、严格执法、公正司法、全民守法，让人民群众在每一个司法案件中感受到公平正义。" },
      { title: "国家安全是民族复兴的根基", content: "国家安全是民族复兴的根基，社会稳定是国家强盛的前提。\n\n必须坚定不移贯彻总体国家安全观，把维护国家安全贯穿党和国家工作各方面全过程，确保国家安全和社会稳定。\n\n要坚持党对国家安全工作的绝对领导，完善国家安全法治体系、战略体系、政策体系、风险监测预警体系，构建全域联动、立体高效的国家安全防护体系。" },
      { title: "团结就是力量团结才能胜利", content: "团结就是力量，团结才能胜利。全面建设社会主义现代化国家，必须充分发挥亿万人民的创造伟力。\n\n要巩固和发展最广泛的爱国统一战线，完善大统战工作格局，坚持大团结大联合，动员全体中华儿女围绕实现中华民族伟大复兴中国梦一起来想、一起来干。\n\n全党全国各族人民要在党的旗帜下团结成一块坚硬的钢铁，心往一处想、劲往一处使。" },
      { title: "理想信念是精神之钙", content: "理想信念是共产党人精神上的钙，没有理想信念，理想信念不坚定，精神上就会缺钙。\n\n要坚定对马克思主义的信仰、对中国特色社会主义的信念、对实现中华民族伟大复兴中国梦的信心。\n\n筑牢信仰之基、补足精神之钙、把稳思想之舵，自觉做共产主义远大理想和中国特色社会主义共同理想的坚定信仰者和忠实实践者。" },
      { title: "作风建设永远在路上", content: "作风建设永远在路上，必须常抓不懈、久久为功。\n\n要锲而不舍落实中央八项规定精神，抓住关键少数以上率下，持续深化纠治四风，重点纠治形式主义、官僚主义。\n\n要把纪律和规矩挺在前面，抓早抓小、防微杜渐，让党员干部知敬畏、存戒惧、守底线，习惯在受监督和约束的环境中工作生活。" }
    ];

    function generateSimulatedData() {
    var now = Date.now();
    var data = load();

    // 优先选择尚未出现在列表中的文章，确保刷新有新内容
    var existingNewsTitles = {};
    (data.news || []).forEach(function (n) { existingNewsTitles[n.title] = true; });
    var availableNews = SIMULATED_NEWS.filter(function (n) { return !existingNewsTitles[n.title]; });
    // 如果池中所有文章都已用完，重新从全池随机选取
    var newsPool = availableNews.length >= 3 ? availableNews : SIMULATED_NEWS.slice();
    var newsCount = Math.min(3 + Math.floor(Math.random() * 3), newsPool.length);
    var shuffledNews = newsPool.slice().sort(function() { return Math.random() - 0.5; });
    var freshNews = shuffledNews.slice(0, newsCount).map(function (n, i) {
      return {
        id: uid("n"),
        title: n.title,
        summary: n.summary,
        content: n.content,
        source: n.source,
        time: now - Math.floor(Math.random() * 3600000 * 6),
        link: buildSourceLink(n.source, null, n.title)
      };
    });

    // 网评文章：优先未出现的
    var existingCommKeys = {};
    (data.commentaryArticles || []).forEach(function (a) { existingCommKeys[a.sourceType + "|" + a.title] = true; });
    var availableComm = SIMULATED_COMMENTARY.filter(function (c) { return !existingCommKeys[c.sourceType + "|" + c.title]; });
    var commPool = availableComm.length >= 1 ? availableComm : SIMULATED_COMMENTARY.slice();
    var commCount = Math.min(1 + Math.floor(Math.random() * 2), commPool.length);
    var shuffledComm = commPool.slice().sort(function() { return Math.random() - 0.5; });
    var freshComm = shuffledComm.slice(0, commCount).map(function (c) {
      return {
        id: uid("ca"),
        title: c.title,
        author: c.author,
        sourceType: c.sourceType,
        sourceLabel: c.sourceLabel,
        content: c.content,
        link: buildSourceLink(c.sourceLabel || c.author, c.sourceType, c.title),
        fetchedAt: now
      };
    });

    // 跟读文章：优先未出现的
    var existingRAKeys = {};
    (data.readAloudArticles || []).forEach(function (a) { existingRAKeys[a.sourceType + "|" + a.title] = true; });
    var availableRA = SIMULATED_READALOUD.filter(function (a) { return !existingRAKeys[a.sourceType + "|" + a.title]; });
    var raPool = availableRA.length >= 1 ? availableRA : SIMULATED_READALOUD.slice();
    var raCount = Math.min(2 + Math.floor(Math.random() * 3), raPool.length);
    var shuffledRA = raPool.slice().sort(function() { return Math.random() - 0.5; });
    var freshRA = shuffledRA.slice(0, raCount).map(function (a) {
      return {
        id: uid("raa"),
        title: a.title,
        source: a.source,
        sourceType: a.sourceType,
        link: buildSourceLink(a.source, a.sourceType, a.title),
        content: a.content,
        fetchedAt: now
      };
    });

    // 娱乐热点：优先未出现的
    var existingEntKeys = {};
    (data.entertainment || []).forEach(function (e) { existingEntKeys[e.title] = true; });
    var availableEnt = SIMULATED_ENTERTAINMENT.filter(function (e) { return !existingEntKeys[e.title]; });
    var entPool = availableEnt.length >= 1 ? availableEnt : SIMULATED_ENTERTAINMENT.slice();
    var entCount = Math.min(1 + Math.floor(Math.random() * 2), entPool.length);
    var shuffledEnt = entPool.slice().sort(function() { return Math.random() - 0.5; });
    var freshEnt = shuffledEnt.slice(0, entCount).map(function (e) {
      var content = e.content;
      var summary = content.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
      if (summary.length > 100) summary = summary.substring(0, 100) + "...";
      return {
        id: uid("ent"),
        title: e.title,
        summary: summary,
        content: content,
        source: e.source,
        time: now - Math.floor(Math.random() * 3600000 * 2),
        link: ""
      };
    });

    // 每日金句：优先未出现的，来源学习强国
    var existingQuoteKeys = {};
    (data.quotes || []).forEach(function (q) { existingQuoteKeys[q.title] = true; });
    var availableQuotes = SIMULATED_QUOTES.filter(function (q) { return !existingQuoteKeys[q.title]; });
    var quotePool = availableQuotes.length >= 1 ? availableQuotes : SIMULATED_QUOTES.slice();
    var quoteCount = Math.min(3, quotePool.length);
    var shuffledQuotes = quotePool.slice().sort(function() { return Math.random() - 0.5; });
    var freshQuotes = shuffledQuotes.slice(0, quoteCount).map(function (q) {
      return {
        id: uid("q"),
        title: q.title,
        source: "学习强国",
        content: q.content,
        fetchedAt: now
      };
    });

    return { news: freshNews, articles: freshComm, readAloudArticles: freshRA, entertainment: freshEnt, quotes: freshQuotes };
  }

  function fetchFromBackend() {
    // 直接使用模拟数据生成新文章（后端未部署时）
    // 先尝试后端，500ms 超时后立即回退到模拟数据
    var controller;
    var fetchOptions = { method: "GET" };
    try { controller = new AbortController(); fetchOptions.signal = controller.signal; } catch(e) {}
    var timeoutId = setTimeout(function () { try { if (controller) controller.abort(); } catch(e) {} }, 2000);

    return fetch(BACKEND_FETCH_URL, fetchOptions)
      .then(function (res) { clearTimeout(timeoutId); return res.ok ? res.json() : null; })
      .then(function (json) {
        clearTimeout(timeoutId);
        if (json && json.data) return mergeFetchedData(json.data);
        var simulated = generateSimulatedData();
        return mergeFetchedData(simulated);
      })
      .catch(function () {
        clearTimeout(timeoutId);
        var simulated = generateSimulatedData();
        return mergeFetchedData(simulated);
      });
  }

  /* ---------- Export ---------- */
  global.TwelveStore = {
    load: load,
    save: save,
    autosave: autosave,
    getSyncState: getSyncState,
    mergeFetchedData: mergeFetchedData,
    fetchFromBackend: fetchFromBackend,
    fmtDate: fmtDate,
    fmtDateFull: fmtDateFull,
    fmtTime: fmtTime,
    uid: uid,
    todayStr: todayStr
  };

  /* ---------- Online/offline listener ---------- */
  global.addEventListener("online", function () {
    var data = load();
    markSyncing(data);
    try { global.dispatchEvent(new CustomEvent("twelve:sync-change", { detail: { status: "syncing", online: true } })); } catch (e) {}
  });
  global.addEventListener("offline", function () {
    var data = load();
    data.sync = data.sync || {};
    data.sync.online = false;
    data.sync.status = "offline";
    save(data);
    try { global.dispatchEvent(new CustomEvent("twelve:sync-change", { detail: { status: "offline", online: false } })); } catch (e) {}
  });
})(window);
