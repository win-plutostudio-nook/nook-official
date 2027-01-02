"use strict";

const text = {
  zh: {
    pageTitle: "Nook 间白：离线桌面工作台",
    navDownload: "下载",
    navChangelog: "更新日志",
    toggle: "EN",
    toggleLabel: "Switch to English",
    title: "间白",
    lede: "今天的事、往后的日子、该还的款，<br>都在一个离线桌面应用里。",
    sub: "无需账号，记录保存在这台电脑上。AI 可开可不开。",
    gate: "首次打开：右键点按 Nook 选择「打开」，或前往「系统设置 › 隐私与安全性」点按「仍要打开」。",
    desktopOnly:
      'Nook 是桌面应用，适用于 macOS、Windows 和 Linux。<a href="#download">查看全部下载</a>',
    version: (v) => "版本 " + v,
    count: (n) => ["已下载 ", " 次"],
    started: "已开始下载",
    primary: {
      "mac-arm": "下载 macOS 版（Apple 芯片）",
      "mac-intel": (v) => "下载旧版 " + v + "（Intel 芯片）",
      windows: "下载 Windows 版",
      deb: "下载 Linux 版（.deb）",
    },
    todayText:
      "今明清单、今天的日程、逾期和到期，都在「今日」。AI 简报像一张便条，写着先做什么、要准备什么，点一句就到出处。",
    calendarTitle: "所有日子，<mark>一张月历</mark>",
    calendarText: "双击一天，新建日程或提醒。任务截止日和还款日也在同一格里。",
    lateTitle: "昨天的提醒，今天才做完？",
    lateText: "下次照原定日期，或者从今天重新算起，由你选。",
    repeatTitle: "提前提醒，按周期重复",
    repeatText:
      "从每天到每年，也可以自定间隔，或者只改这一次。通知由系统发出，不需要 AI。",
    repaymentsTitle: "还剩多少，<mark>心里有数</mark>",
    repaymentsText: "逾期、本周、下周、本月和下月，各要还多少，离线也能看。",
    factCurrency: "每种货币分开汇总，不做换算。",
    factEstimate: "账单没出，先填预估。还款时换成实际金额。",
    factPlan:
      "按周、按月或自定周期，一次生成所有分期。可以部分还款，也可以提前结清。",
    viewsTitle: "写下来，<mark>摆开看</mark>",
    kanban: "看板",
    kanbanText:
      "工作和生活在同一页切换。双击空白处新建任务，拖动卡片改变状态。",
    notes: "随记",
    notesText: "用 Markdown 写。清单直接勾选，买菜和收拾行李都用它。",
    board: "白板",
    boardText: "手绘风格的画布。放上任务、随记和日程，点一下就打开原文。",
    meetingsTitle: "会中转写，<mark>会后出纪要</mark>",
    meetingsText:
      "在桌面版接入自己的 AI 服务即可使用。翻译和纪要可以各选模型。",
    duringTitle: "双语字幕，随时开关",
    duringText: "中英文语音都能识别，并区分发言人。",
    afterTitle: "行动项，确认后转任务",
    afterText: "点一下时间，就能找到原话。",
    recordingTitle: "音频留在本机",
    recordingText:
      "默认保留 7 天，语音也在本机识别。会议文字会发给所选 AI，用于翻译和纪要，可能产生费用。",
    readTitle: "网页版只读",
    readText: "连上自己的 Nook Server，就能查看和搜索会议文字。",
    meetingsAlt: "会议页：会后生成的纪要，下方是待确认的行动项",
    "meetings-mAlt": "会议逐字稿：按发言人分段，原文下方是译文",
    quickTitle: "在任何应用里，<mark>按一下就到</mark>",
    quickText:
      "置顶的小窗会带上你在 Nook 里选中的内容，也能附上文件、接着聊以前的对话。快捷键可以改。",
    withAi: "开启 AI",
    withoutAi: "不用 AI",
    planTitle: "截图进去，<mark>计划出来</mark>",
    planText:
      "把账单发给 AI，它整理成还款计划。更改默认先预览，确认后才保存，也可以设为自动。",
    accessTitle: "能看什么，<mark>逐项决定</mark>",
    accessText: "提问和每日简报分开授权。还款默认不开放。",
    briefText:
      "简报默认每天写一次，打开「今日」时才生成。也可以选上午、下午、晚上，有重要变化才更新，每天最多自动三次，或者只手动刷新。模型和思考强度可以单独选。",
    keyText:
      "接入 OpenAI、Anthropic、DeepSeek、Kimi、GLM 或兼容服务，用你自己的 API 密钥。桌面版默认使用本机 AI，密钥存入系统钥匙串，不进备份，请求直连服务商。也可以改用服务器 AI。",
    devicesTitle: "几台设备，<mark>同一份记录</mark>",
    devicesText:
      "在自己的机器上运行 Nook Server，电脑和手机就能同步。它只供一个人使用，不连也不影响桌面版。",
    previewTag: "3.0 源码预览",
    previewText: (v) =>
      (v ? "当前下载的是 " + v + "，" : "当前下载的版本") +
      "还没有下面这些功能。",
    desktopName: "桌面版",
    desktopText: "照常离线使用。连上服务器后自动同步，也可以只在点按时同步。",
    serverName: "服务器",
    serverText: "可选，自己部署，需要 HTTPS 地址。放在哪台机器上由你决定。",
    webName: "网页版",
    webText:
      "随服务器运行，手机上可添加到主屏幕。断网时照样能看能改，联网后同步。",
    pairTitle: "扫码加入，输码确认",
    pairText:
      "新设备扫描邀请二维码，显示 8 位配对码，在已连接的设备上输入即可批准。权限分管理、读写和只读，随时可以移除。",
    phoneTitle: "手机上也能安排",
    phoneText:
      "今日、看板、日历、还款、随记和白板都在，会议文字也能查看。还能让 AI 帮你排日程。系统提醒仍由桌面版发出。",
    modelsTitle: "服务商和模型，按用途选",
    modelsText:
      "在服务器上为提问、每日简报、会议纪要和翻译分别选择。密钥加密存在服务器上，不会发回设备。每日简报按你定的时间生成。",
    lockTitle: "离开一会儿，自动锁上",
    lockText:
      "设好密码，闲置 1 到 60 分钟后锁定，也可以只在启动时锁。锁只挡住这台设备上的界面，不加密数据。",
    localTitle: "记录<mark>留在这台电脑</mark>",
    syncTitle: "没有账号，也不同步",
    syncText: "换电脑时导出一份备份，到新电脑导入。",
    alarmTitle: "提醒不靠网络",
    alarmText: "关上窗口，Nook 在后台继续提醒。完全退出后才停。",
    updateTitle: "更新由你决定",
    updateText: "点了「检查更新」才会联网检查，确认后再安装。",
    mirrorTitle: "镜子只是镜子",
    mirrorText: "出门前照一下。画面不保存、不上传，也不用麦克风。",
    todayAlt: "今日页：今明清单、AI 简报、逾期与到期任务，以及今天的日程",
    calendarAlt: "十二月的月历，日程、提醒、任务和还款列在同一天里",
    completeAlt: "选择下次提醒的日期：按原定日期，或从今天重新计",
    reminderAlt: "编辑提醒：日期、提前提醒和每 3 个月重复",
    repaymentsAlt: "还款页：两种货币的汇总、待还列表和各项计划的进度",
    kanbanAlt: "工作看板，按待办、进行中、完成等状态分列",
    notesAlt: "随记页，右侧打开一条带清单和表格的随记",
    boardAlt: "白板，含图形、箭头和引用卡片",
    tabsLabel: "视图",
    switchLabel: "快捷窗口",
    askText: "边做别的边问，答案里的任务点开就到。",
    jotText: "同一个窗口，直接记今日清单、任务或随记。",
    askAlt: "快捷窗口：带着选中的日程提问，AI 排出下午的顺序",
    jotAlt: "快捷窗口：写一条今日清单",
    aiAlt: "AI 页：根据账单截图整理的还款计划，等待确认",
    reviewAlt: "还款计划的确认卡片，列出平台、期数、金额和每期日期",
    accessAlt: "AI 设置：每日简报的选项，以及各模块可以查看的内容",
    downloadTitle: "下载 Nook",
    macReq: "macOS 12.4 及以上，Apple 芯片。录制系统声音需 macOS 13 及以上",
    macArm: "Apple 芯片",
    macIntel: "Intel 芯片",
    unsupported: "不再支持",
    intelLast: (v) => "下载最后支持的版本 " + v,
    intelNote: (v) =>
      "Nook 不再支持 Intel Mac。" + v + " 是最后可用的版本，不会再更新。",
    intelHint: "使用 Intel Mac？",
    changelogTitle: "更新日志",
    changelogError: "更新日志加载失败。",
    retry: "重试",
    winReq: "Windows 10 及以上，64 位",
    winFile: "安装程序",
    linuxReq: "x86_64",
    deb: "Debian、Ubuntu",
    rpm: "Fedora、openSUSE",
    fonts:
      '应用与标题字体：<a href="/fonts/Xiaolai-OFL.txt">小赖字体</a>、<a href="/fonts/Excalifont-OFL.txt">Excalifont</a>，SIL Open Font License',
  },
  en: {
    pageTitle: "Nook: an offline desktop planner",
    navDownload: "Download",
    navChangelog: "Changelog",
    toggle: "中文",
    toggleLabel: "切换到中文",
    title: "Nook",
    lede: "Today’s plans, the weeks ahead and what you owe, in one offline desktop app.",
    sub: "No account. Your records are stored on this computer. AI is optional.",
    gate: "First launch: Control-click Nook and choose Open, or go to System Settings › Privacy & Security and click Open Anyway.",
    desktopOnly:
      'Nook is a desktop app for macOS, Windows and Linux. <a href="#download">See all downloads</a>',
    version: (v) => "Version " + v,
    count: (n) => ["", n === 1 ? " download" : " downloads"],
    started: "Download started",
    primary: {
      "mac-arm": "Download for macOS (Apple silicon)",
      "mac-intel": (v) => "Download older version " + v + " (Intel)",
      windows: "Download for Windows",
      deb: "Download for Linux (.deb)",
    },
    todayText:
      "Lists for today and tomorrow, your schedule, and what’s overdue or due. The AI brief reads like a short note on what to do first and what to prepare. Click a line to see where it came from.",
    calendarTitle: "Every date on <mark>one calendar</mark>",
    calendarText:
      "Double-click a day to add an event or reminder. Task deadlines and repayments show up there too.",
    lateTitle: "Finished a day late?",
    lateText:
      "Keep the original date for next time, or start counting from today.",
    repeatTitle: "Repeats and early alerts",
    repeatText:
      "Daily to yearly, or any interval you set. You can change just one occurrence. Alerts come from your system and don’t need AI.",
    repaymentsTitle: "Know what’s <mark>left to pay</mark>",
    repaymentsText:
      "See what’s overdue and what’s due this week, next week, this month and next. It all works offline.",
    factCurrency: "Each currency gets its own totals. Nothing is converted.",
    factEstimate:
      "No statement yet? Enter an estimate, then the real amount when you pay.",
    factPlan:
      "Create every installment at once: weekly, monthly or on your own cycle. Pay part of one, or pay the plan off early.",
    viewsTitle: "Write it down, <mark>lay it out</mark>",
    kanban: "Kanban",
    kanbanText:
      "Switch between work and life on one page. Double-click an empty space to add a task. Drag cards to change status.",
    notes: "Notes",
    notesText:
      "Write in Markdown and tick checklists as you go. Handy for groceries and packing.",
    board: "Whiteboard",
    boardText:
      "A hand-drawn canvas. Place tasks, notes and events on it, then click one to open it.",
    meetingsTitle: "Live transcript, <mark>minutes to follow</mark>",
    meetingsText:
      "Connect your own AI service in the desktop app to get started. Translation and minutes can use different models.",
    duringTitle: "Bilingual captions, on or off",
    duringText: "Recognizes Chinese and English, and tells speakers apart.",
    afterTitle: "Action items become tasks when you confirm",
    afterText: "Click a time to find the original words.",
    recordingTitle: "Audio stays on your computer",
    recordingText:
      "It’s kept for 7 days by default, and speech is recognized there too. Meeting text goes to the AI you chose for translation and minutes, which may cost money.",
    readTitle: "View-only on the web",
    readText: "Connect your own Nook Server to read and search meeting text.",
    meetingsAlt:
      "The Meetings page with minutes written after the meeting and action items to confirm below",
    "meetings-mAlt":
      "A meeting transcript grouped by speaker, with a translation under each line",
    quickTitle: "One shortcut, <mark>from any app</mark>",
    quickText:
      "A small window stays on top and brings along what you’ve selected in Nook. Attach files or pick up an earlier chat. You can change the shortcut.",
    withAi: "With AI",
    withoutAi: "Without AI",
    planTitle: "Screenshot in, <mark>plan out</mark>",
    planText:
      "Send AI a statement and it drafts a repayment plan. By default, you preview and approve every change before it’s saved. You can also make it automatic.",
    accessTitle: "You choose <mark>what AI sees</mark>",
    accessText:
      "Chat and the daily brief have separate permissions. Repayments are off by default.",
    briefText:
      "The brief is written once a day by default, and only when you open Today. You can have it update in the morning, afternoon and evening if something important has changed, up to three times a day, or only when you refresh it. It can use its own model and effort.",
    keyText:
      "Connect OpenAI, Anthropic, DeepSeek, Kimi, GLM or a compatible service with your own API key. By default, the desktop app keeps the key in the system keychain, out of backups, and sends requests straight to the provider. You can use your server’s AI instead.",
    devicesTitle: "A few devices, <mark>one set of records</mark>",
    devicesText:
      "Run Nook Server on your own machine to sync your computers and phone. It’s built for one person, and the desktop app works fine without it.",
    previewTag: "3.0 source preview",
    previewText: (v) =>
      (v ? "The current download is " + v + ". It " : "The current download ") +
      "doesn’t include these features yet.",
    desktopName: "Desktop",
    desktopText:
      "Works offline as always. Once connected, it syncs automatically or only when you click.",
    serverName: "Server",
    serverText:
      "Optional and self-hosted. It needs an HTTPS address. You choose where it runs.",
    webName: "Web",
    webText:
      "Runs from your server. Add it to your phone’s home screen, read and edit offline, and sync when you reconnect.",
    pairTitle: "Scan to join, enter a code to confirm",
    pairText:
      "Scan the invite with a new device to get an 8-digit code, then enter it on a connected one. Choose admin, edit or view access, and remove a device at any time.",
    phoneTitle: "Plan from your phone",
    phoneText:
      "Today, Kanban, Calendar, Repayments, Notes and Whiteboard are all there, and you can read your meetings. AI can add to your schedule too. System alerts still come from the desktop app.",
    modelsTitle: "A provider and model for each job",
    modelsText:
      "Choose separately for chat, the daily brief, minutes and translation. Keys are encrypted on your server and never sent back to a device. The brief is written at the time you set.",
    lockTitle: "Locks when you step away",
    lockText:
      "Set a passcode and lock after 1 to 60 idle minutes, or only at launch. It covers the screen on this device and doesn’t encrypt your data.",
    localTitle: "It all <mark>stays on this computer</mark>",
    syncTitle: "No account, no sync",
    syncText: "Moving to a new computer? Export a backup and import it there.",
    alarmTitle: "Reminders work offline",
    alarmText:
      "Close the window and Nook keeps reminding you in the background. Alerts stop only when you quit.",
    updateTitle: "Updates wait for you",
    updateText:
      "Nook looks for a new version only when you click Check for updates, and installs it when you say so.",
    mirrorTitle: "A mirror, nothing more",
    mirrorText:
      "Take a quick look before you go out. Video isn’t saved or uploaded, and the microphone stays off.",
    todayAlt:
      "The Today page with two daily lists, an AI brief, overdue and due tasks, and today’s schedule",
    calendarAlt:
      "A December calendar showing events, reminders, tasks and repayments by day",
    completeAlt:
      "Choosing the next reminder date: keep the schedule or restart from today",
    reminderAlt:
      "Editing a reminder with a date, an early alert and a repeat every 3 months",
    repaymentsAlt:
      "The Repayments page with totals in two currencies, upcoming payments and plan progress",
    kanbanAlt: "The work board with columns for each status",
    notesAlt: "The Notes page with a checklist and a table open on the right",
    boardAlt: "A whiteboard with shapes, arrows and linked cards",
    tabsLabel: "Views",
    switchLabel: "Quick window",
    askText: "Ask while you work. Click a task in the answer to open it.",
    jotText: "The same window takes items for today’s list, tasks and notes.",
    askAlt:
      "The quick window: a question about a selected event, answered with an order for the afternoon",
    jotAlt: "The quick window with a new item for today’s list",
    aiAlt:
      "The AI page with a repayment plan drafted from a statement, waiting for approval",
    reviewAlt:
      "The review card listing platform, installments, amounts and dates",
    accessAlt:
      "AI settings with daily brief options and what each module shares",
    downloadTitle: "Download Nook",
    macReq:
      "macOS 12.4 or later, Apple silicon. Recording system audio needs macOS 13 or later",
    macArm: "Apple silicon",
    macIntel: "Intel",
    unsupported: "No longer supported",
    intelLast: (v) => "Download the last supported version, " + v,
    intelNote: (v) =>
      "Nook no longer supports Intel Macs. " +
      v +
      " is the last version that runs on yours, and it won't get updates.",
    intelHint: "Using an Intel Mac?",
    changelogTitle: "Changelog",
    changelogError: "Couldn't load the changelog.",
    retry: "Try again",
    winReq: "Windows 10 or later, 64-bit",
    winFile: "Installer",
    linuxReq: "x86_64",
    deb: "Debian, Ubuntu",
    rpm: "Fedora, openSUSE",
    fonts:
      'App and headline fonts: <a href="/fonts/Xiaolai-OFL.txt">Xiaolai</a>, <a href="/fonts/Excalifont-OFL.txt">Excalifont</a>, SIL Open Font License',
  },
};

// Replaces the copy above once the live manifest serves 3.0.0 or later.
const since3 = {
  zh: {
    desktopOnly:
      '桌面版适用于 macOS、Windows 和 Linux。手机可以通过你自己的 Nook Server 使用网页版。<a href="#download">查看全部下载</a>',
    localTitle: "记录<mark>先存在本机</mark>",
    syncTitle: "没有账号，同步可选",
    syncText:
      "不连服务器时，记录只在这台电脑上。换电脑也可以导出一份备份，到新电脑导入。",
  },
  en: {
    desktopOnly:
      'The desktop app is for macOS, Windows and Linux. On a phone, use Nook Web from your own Nook Server. <a href="#download">See all downloads</a>',
    localTitle: "Saved on <mark>this computer first</mark>",
    syncTitle: "No account, optional sync",
    syncText:
      "Without a server, your records stay on this computer. You can also move them to a new one with a backup.",
  },
};
// Assumed live until the manifest answers. Newer features and notes stay marked
// as a preview or hidden, so a failed request never announces an unreleased version.
const released = "3.1.0";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const state = {
  lang: firstLang,
  version: "",
  macIntelFallback: "1.2.4",
  total: null,
  platform: null,
  releases: [],
  // Set once the first screenshot is in, which frees the line for the rest.
  settled: false,
};

function atLeast(version, wanted) {
  const a = version.split(".").map(Number);
  const b = wanted.split(".").map(Number);
  const i = a.findIndex((n, k) => n !== b[k]);
  return i < 0 || a[i] > b[i];
}
const live = (wanted) => atLeast(state.version || released, wanted);
const copy = () =>
  live("3.0.0")
    ? { ...text[state.lang], ...since3[state.lang] }
    : text[state.lang];

async function detect() {
  const ua = navigator.userAgent;
  if (
    /iPhone|iPad|iPod|Android/i.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  )
    return null;
  if (/Windows/i.test(ua)) return "windows";
  if (/Mac OS X|Macintosh/i.test(ua)) {
    try {
      const data = await navigator.userAgentData?.getHighEntropyValues([
        "architecture",
      ]);
      if (data?.architecture === "x86") return "mac-intel";
    } catch {}
    return "mac-arm";
  }
  if (/Linux|X11|CrOS/i.test(ua)) return "deb";
  return null;
}

function renderCount() {
  const t = text[state.lang];
  for (const el of $$("[data-count]")) {
    if (state.total == null) {
      el.hidden = true;
      continue;
    }
    const [before, after] = t.count(state.total);
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = new Intl.NumberFormat(
      state.lang === "zh" ? "zh-CN" : "en",
    ).format(state.total);
    el.replaceChildren(before, num, after);
    el.hidden = false;
  }
}

function render() {
  const t = copy();
  root.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = t.pageTitle;
  for (const el of $$("[data-i18n]")) el.textContent = t[el.dataset.i18n];
  for (const el of $$("[data-i18n-html]"))
    el.innerHTML = t[el.dataset.i18nHtml];
  for (const el of $$("[data-i18n-alt]")) el.alt = t[el.dataset.i18nAlt];
  const toggle = $("[data-lang-toggle]");
  toggle.textContent = t.toggle;
  toggle.setAttribute("aria-label", t.toggleLabel);
  $("[data-tabs]").setAttribute("aria-label", t.tabsLabel);
  $("[data-switch]").setAttribute("aria-label", t.switchLabel);
  // Intel Macs keep a plain link to their last version, never the main button style.
  const intel = state.platform === "mac-intel";
  $("[data-version-line]").textContent =
    !intel && state.version ? t.version(state.version) : "";
  $("[data-intel-note]").textContent = t.intelNote(state.macIntelFallback);
  $("[data-intel-note]").hidden = !intel;
  // Safari and Firefox don't report the chip, so any Mac gets a way to the Intel download.
  $("[data-intel-hint]").hidden = state.platform !== "mac-arm";
  $("[data-intel-last]").textContent = t.intelLast(state.macIntelFallback);
  for (const el of $$("[data-version]")) el.textContent = state.version;
  $("[data-preview]").hidden = live("3.0.0");
  $("[data-preview-text]").textContent = t.previewText(state.version);
  const primary = $("[data-primary]");
  if (state.platform) {
    primary.href = "/download/" + state.platform;
    primary.dataset.download = state.platform;
    primary.classList.toggle("legacy", intel);
    if (!primary.classList.contains("started"))
      $("[data-primary-label]").textContent = primaryLabel();
  }
  $("[data-cta]").hidden = !state.platform;
  $(".desktop-only").hidden = !!state.platform;
  $(".hero [data-gate]").hidden = !state.platform?.startsWith("mac");
  for (const a of $$(".files a"))
    a.classList.toggle("mine", a.dataset.download === state.platform);
  const { tab } = $('[role="tab"][aria-selected="true"]').dataset;
  $("[data-panel-caption]").textContent = t[tab + "Text"];
  const { quick } = $('[data-quick][aria-pressed="true"]').dataset;
  $("[data-quick-note]").textContent = t[quick + "Text"];
  for (const el of $$(state.settled ? "[data-shot]" : ".stage [data-shot]"))
    setShot(el);
  renderCount();
  renderChangelog();
}

function primaryLabel() {
  const label = text[state.lang].primary[state.platform];
  return typeof label === "function" ? label(state.macIntelFallback) : label;
}

function make(tag, props, ...children) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
}

const releaseId = (version) => "v" + version.replaceAll(".", "-");
const openReleases = 3;

// The newest versions are open; older ones fold to their main change.
function renderChangelog() {
  const box = $("[data-changelog]");
  const opened = new Set($$("details[open]", box).map((el) => el.id));
  const shown = state.releases.filter((release) => live(release.version));
  box.replaceChildren(
    ...shown.map((release, i) => {
      const { summary, items } = release[state.lang];
      const id = releaseId(release.version);
      const heading = make(
        "div",
        { className: "release-name" },
        make("h3", {}, release.version),
        make("time", { dateTime: release.date }, release.date),
      );
      const lead = make("p", { className: "release-lead" }, summary);
      const list = items.length
        ? [make("ul", {}, ...items.map((item) => make("li", {}, item)))]
        : [];
      if (i < openReleases)
        return make(
          "article",
          { id, className: "release" },
          heading,
          make("div", {}, lead, ...list),
        );
      if (!list.length)
        return make(
          "article",
          { id, className: "release short" },
          heading,
          lead,
        );
      return make(
        "details",
        { id, className: "release", open: opened.has(id) },
        make("summary", {}, heading, lead),
        ...list,
      );
    }),
  );
}

// Versions are linkable (#v1-3-0) even though they arrive after the page.
function showLinkedRelease() {
  const id = location.hash.slice(1);
  if (id !== "changelog" && !/^v\d+-\d+-\d+$/.test(id)) return;
  const el = document.getElementById(id);
  if (!el) return;
  if (el.matches("details")) el.open = true;
  el.scrollIntoView();
}

async function loadChangelog() {
  const error = $("[data-changelog-error]");
  try {
    const res = await fetch("/changelog.json");
    if (!res.ok) throw Error("HTTP " + res.status);
    state.releases = await res.json();
    error.hidden = true;
    renderChangelog();
    showLinkedRelease();
  } catch {
    error.hidden = false;
  }
}

async function loadRelease() {
  try {
    const res = await fetch("/api/release", {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return;
    const data = await res.json();
    if (/^\d+\.\d+\.\d+$/.test(data.version)) state.version = data.version;
    if (typeof data.macIntelFallback === "string")
      state.macIntelFallback = data.macIntelFallback;
    if (Number.isFinite(data.total)) state.total = data.total;
    const linked = document.getElementById(location.hash.slice(1));
    render();
    // A link to the newest version has a target only from here on.
    if (!linked) showLinkedRelease();
  } catch {}
}

// Optimistic +1 so a click visibly registers; the server counts the real request.
function started(link) {
  if (state.total != null) {
    state.total += 1;
    renderCount();
    for (const n of $$("[data-count] .num")) n.classList.add("bump");
  }
  link.classList.remove("started");
  void link.offsetWidth;
  link.classList.add("started");
  if (link.matches("[data-primary]")) {
    const label = $("[data-primary-label]");
    label.textContent = text[state.lang].started;
    clearTimeout(started.timer);
    started.timer = setTimeout(() => {
      link.classList.remove("started");
      label.textContent = primaryLabel() || label.textContent;
    }, 3200);
  }
}

const reduce = matchMedia("(prefers-reduced-motion: reduce)");
// Swaps the full and phone versions of a picture once the new one has loaded.
function swapShot(img, name) {
  const source = $("source", img.parentElement);
  const phone = source && matchMedia(source.media).matches;
  const next = new Image();
  next.src = shotSrc(phone ? name + "-m" : name);
  img.dataset.next = name;
  if (!reduce.matches) img.classList.add("swap");
  const wait = new Promise((r) => setTimeout(r, reduce.matches ? 0 : 160));
  Promise.all([wait, next.decode().catch(() => {})]).then(() => {
    if (img.dataset.next !== name) return;
    if (source) setShot(source, name + "-m");
    setShot(img, name);
    img.dataset.i18nAlt = name + "Alt";
    img.alt = text[state.lang][name + "Alt"];
    img.classList.remove("swap");
  });
}

// The marker runs across a heading when it comes into view, once.
function setupMarks() {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          seen.unobserve(e.target);
        }
    },
    { rootMargin: "0px 0px -18% 0px" },
  );
  for (const h of $$("main h2")) seen.observe(h);
}

function setupQuick() {
  const buttons = $$("[data-quick]");
  for (const button of buttons)
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      for (const b of buttons)
        b.setAttribute("aria-pressed", String(b === button));
      const { quick } = button.dataset;
      $("[data-quick-note]").textContent = text[state.lang][quick + "Text"];
      swapShot($("[data-quick-img]"), quick);
    });
}

function setupTabs() {
  const tabs = $$('[role="tab"]');
  const panel = $("#view-panel");
  function select(tab, focus) {
    if (tab.getAttribute("aria-selected") === "true") return;
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    }
    panel.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
    $("[data-panel-caption]").textContent =
      text[state.lang][tab.dataset.tab + "Text"];
    swapShot($("[data-panel-img]"), tab.dataset.tab);
  }
  for (const tab of tabs) tab.addEventListener("click", () => select(tab));
  $("[data-tabs]").addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    let target;
    if (next) target = tabs[(i + next + tabs.length) % tabs.length];
    else if (e.key === "Home") target = tabs[0];
    else if (e.key === "End") target = tabs[tabs.length - 1];
    if (!target) return;
    e.preventDefault();
    select(target, true);
  });
}

async function main() {
  const mac = /Mac OS X|Macintosh/i.test(navigator.userAgent);
  if (!mac) for (const k of $$("[data-mod]")) k.textContent = "Ctrl";
  setupTabs();
  setupQuick();
  render();
  setupMarks();
  $("[data-lang-toggle]").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    try {
      localStorage.setItem("nook-lang", state.lang);
    } catch {}
    render();
  });
  document.addEventListener("click", (e) => {
    const link = e.target.closest?.("[data-download]");
    if (link) started(link);
  });
  $("[data-changelog-retry]").addEventListener("click", loadChangelog);
  window.addEventListener("hashchange", showLinkedRelease);
  const stage = $(".stage");
  const shot = $(".stage img");
  const arrived = shot.complete
    ? null
    : new Promise((r) => {
        shot.addEventListener("load", r, { once: true });
        shot.addEventListener("error", r, { once: true });
      });
  const reveal = () =>
    requestAnimationFrame(() => stage.classList.add("ready"));
  Promise.all([arrived, document.fonts?.ready]).then(reveal, reveal);
  const settle = () => {
    if (state.settled) return;
    state.settled = true;
    for (const el of $$("[data-shot]")) setShot(el);
    loadChangelog();
  };
  Promise.resolve(arrived).then(settle);
  // Someone heading further down, or to a linked version, shouldn't wait.
  if (location.hash || scrollY) settle();
  else window.addEventListener("scroll", settle, { once: true, passive: true });
  state.platform = await detect();
  render();
  loadRelease();
}
main();
