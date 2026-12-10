(() => {
  const STORAGE_KEY = 'wealth_day_state_v1';

  const DEFAULT_STATE = {
    lang: 'zh',
    currency: 'CNY',
    step: 1,
    income: 15000,
    spend: 10000,
    cash: 30000,
    invest: 80000,
    debt: 0,
    runwayTarget: 6,
    delta: 2000,
    audit: {
      leverage: false,
      highDebt: false,
      shortMoney: false,
      concentration: false,
    },
    stressPass: true,
    quiz: [0, 1, 0, 0, 1, 1],
    enoughYears: 10,
    enoughWhy: '自由选择想做的工作和生活方式',
    payday: 10,
    crashPct: 30,
    crashCall: '配偶 / 最好的朋友',
    crashDays: 7,
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        audit: { ...DEFAULT_STATE.audit, ...(parsed.audit || {}) },
        quiz: Array.isArray(parsed.quiz) && parsed.quiz.length === 6 ? parsed.quiz : [...DEFAULT_STATE.quiz],
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  const I18N = {
    zh: {
      brandTag: '一页纸财富操作手册',
      btnDemo: '填入示例',
      btnReset: '清空',
      kpiRunway: '现金跑道 / 自由月数',
      kpiSavings: '真实储蓄率',
      kpiAudit: '归零审计排雷',
      kpiType: '投资者定位',
      heroKicker: '灵感源自 X 2000 万阅读长文《How to master the game of money》',
      heroTitle: '不算账户余额，只算你能对不想干的事说「不」的月数。',
      heroSub: '花 3 分钟填完你的真实账单与风控底线，直接生成一张可打印的《一页纸财富操作手册》、一封《暴跌 30% 拆开的信》，以及一张脱敏可晒的自由月数卡片。',
      privacyNote: '🔒 100% 浏览器本地计算 · 无需登录 · 你的数字永不上传服务器',
      step1: '算清自由月数',
      step2: '归零审计排雷',
      step3: '诚实之镜自测',
      step4: '足够线与暴跌信',
      step5: '一页纸手册 & 晒图',
      p1Title: '1. 算清你的真实底账',
      p1Desc: '别用想象中的预算，去翻过去 3 个月的真实账单。净资产、现金跑道和储蓄率会实时计算。',
      fIncome: '税后月收入',
      fIncomeHint: '到手现金',
      fSpend: '月真实总花销',
      fSpendHint: '房租+吃喝+订阅+账单',
      fCash: '随时可动用现金',
      fCashHint: '活期 / 货基（一周内可取）',
      fInvest: '可投资资产',
      fInvestHint: '指数基金 / 股票 / 债券等',
      fDebt: '总负债（不含正常月付）',
      fDebtHint: '信用卡分期 / 消费贷 / 车贷等',
      fRunwayTarget: '目标现金跑道（月）',
      fRunwayTargetHint: '稳定工作建议 3，自由职业建议 6',
      levTitle: '为什么「砍掉固定开销」比「加薪」双倍加速自由？',
      levDesc: '拖动滑块试试看：加薪只扩大分子，砍掉固定开销同时缩小分母、扩大分子。',
      levSliderLabel: '每月调整金额：',
      cmpBase: '现状不变',
      cmpRaise: '税后加薪 +Δ（单倍杠杆）',
      cmpCut: '砍掉固定开销 -Δ（双倍杠杆）',
      nextStep2: '下一步：归零审计排雷 →',
      p2Title: '2. 归零审计（Zero Audit）',
      p2Desc: '任何一连串漂亮的正收益，乘以一个零都是零。先排查能让你被迫在底部割肉的 5 颗雷。',
      stressTitle: '50% 暴跌压力测试',
      stressDesc: '伯克希尔历史上腰斩过 3 次。别发誓“到时候我会扛住”，盯着下面这个真实数字诚实问自己。',
      stressPrompt: '如果明天醒来，你的投资账户腰斩 50%，直接蒸发：',
      stressAsk: '你能睡着觉且绝不割肉吗？',
      stressYes: '能扛住',
      stressNo: '会崩溃（需减仓）',
      prev: '← 上一步',
      nextStep3: '下一步：诚实之镜自测 →',
      p3Title: '3. 诚实之镜（6 道自测题）',
      p3Desc: '最贵的错误，就是拿着 3 分的水平去装 12 分的大神。选出最符合你真实行为的选项。',
      mirrorYourType: '你的投资者定位',
      mirrorAlloc: '建议资产分层',
      nextStep4: '下一步：足够线与暴跌信 →',
      p4Title: '4. 写下你的「足够宣言」与「暴跌信」',
      p4Desc: '暴跌那天手抖的人，和今天冷静看屏幕的你不是同一个人。趁清醒把死规矩提前写好。',
      fEnoughYears: '你想要的「足够」自由年数',
      fEnoughWhy: '拥有足够自由后，你最想做什么？',
      fPayday: '每月自动定投日（发薪日）',
      fCrashPct: '暴跌信触发回撤线 (%)',
      fCrashCall: '卖前必须先打电话给谁？',
      fCrashDays: '强制冷静等待天数',
      letterPreviewTitle: '你的专属《暴跌信》实时预览',
      letterPreviewDesc: '打印出来塞进抽屉，或者置顶在手机备忘录。',
      nextStep5: '生成我的一页纸操作手册 →',
      p5Title: '5. 你的《一页纸个人财富操作手册》',
      p5Desc: '一键打印贴在桌边，或者导出高清 PNG / 复制带真实数据的 AI 深度诊断提示词。',
      manualHeading: '个人财富操作手册（一页纸版）',
      manualMotto: '原则：你只需要富一次，永远别归零。',
      manualSign: '签名确认：____________________',
      btnPrint: '🖨️ 打印 / 存为 PDF',
      btnExportManual: '📥 导出高清手册 PNG',
      btnCopyPrompt: '🤖 复制带我数据的 AI 深度体检 Prompt',
      shareTitle: '隐私脱敏「自由月数」晒图卡片（适合发 X / 小红书）',
      shareDesc: '自动隐藏你的具体收入和存款金额，只展示自由月数、储蓄率、排雷状态与投资者定位，放心发评论区。',
      btnDownloadShare: '📸 下载脱敏晒图卡片 PNG',
      backTop: '回到第 1 步',
      footerCredit: '工具由一人公司开发者 <a href="https://x.com/Fangxin95399" target="_blank" rel="noopener">@Fangxin95399</a> 制作 · 致敬 <a href="https://x.com/antibearthesis" target="_blank" rel="noopener">@antibearthesis</a>',
      footerDisclaimer: '纯本地计算，不构成任何投资建议',
      unitMonths: '个月',
      safe: '安全',
      risk: '有雷',
      auditPassed: '通过',
      auditWarn: '颗雷待修',
      toastCopied: '已复制带真实数据的 AI 体检 Prompt，直接粘给 Claude / ChatGPT / DeepSeek！',
      toastDemo: '已填入示例数据',
      toastReset: '已重置为默认状态',
      toastDownloaded: '高清 PNG 已导出下载',
    },
    en: {
      brandTag: '1-Page Wealth Operating Manual',
      btnDemo: 'Load Demo',
      btnReset: 'Reset',
      kpiRunway: 'Cash Runway / Freedom',
      kpiSavings: 'True Savings Rate',
      kpiAudit: 'Zero Audit',
      kpiType: 'Investor Type',
      heroKicker: 'Inspired by the 20M-view X Article "How to master the game of money"',
      heroTitle: 'Measure wealth in months you can say "No" — not account balance.',
      heroSub: 'Spend 3 minutes with your real numbers. Walk away with a print-ready 1-Page Operating Manual, a personalized Crash Letter, and a privacy-safe card to share.',
      privacyNote: '🔒 100% Local in Browser · No Login · Your numbers never leave your device',
      step1: 'Months of Freedom',
      step2: 'Zero Audit',
      step3: 'Honest Mirror',
      step4: 'Enough & Crash Letter',
      step5: '1-Page Manual & Card',
      p1Title: '1. Your Real Balance Sheet & Runway',
      p1Desc: 'Use what you actually spent over the last 3 months, not the budget you wish you lived on.',
      fIncome: 'Monthly Take-Home Pay',
      fIncomeHint: 'After tax',
      fSpend: 'Real Monthly Spending',
      fSpendHint: 'Rent, food, subscriptions, bills',
      fCash: 'Accessible Cash',
      fCashHint: 'Reachable within 1 week',
      fInvest: 'Investable Assets',
      fInvestHint: 'Index funds, stocks, bonds',
      fDebt: 'Total Debt',
      fDebtHint: 'Credit cards, car loans, etc.',
      fRunwayTarget: 'Target Cash Runway (Months)',
      fRunwayTargetHint: '3 for stable job, 6 for variable income',
      levTitle: 'Why cutting fixed costs adds freedom twice as fast as a raise',
      levDesc: 'Drag the slider: a raise only grows savings; cutting spending shrinks the denominator and grows savings at once.',
      levSliderLabel: 'Monthly adjustment:',
      cmpBase: 'Status Quo',
      cmpRaise: 'Raise +Δ (1× Leverage)',
      cmpCut: 'Cut Fixed Cost -Δ (2× Leverage)',
      nextStep2: 'Next: Zero Audit →',
      p2Title: '2. The Zero Audit',
      p2Desc: 'Any string of gains multiplied by a single zero is zero. Check the 5 traps that force you to sell at the bottom.',
      stressTitle: 'The 50% Drawdown Stress Test',
      stressDesc: 'Berkshire Hathaway fell ~50% three times. Look at your real dollar drop below and answer honestly.',
      stressPrompt: 'If your portfolio drops 50% tomorrow, you lose on paper:',
      stressAsk: 'Can you hold without panic-selling?',
      stressYes: 'Yes, I can hold',
      stressNo: 'No (Reduce Risk)',
      prev: '← Back',
      nextStep3: 'Next: Honest Mirror →',
      p3Title: '3. The Honest Mirror (6 Questions)',
      p3Desc: 'The most expensive mistake is being one type of investor while believing you are another.',
      mirrorYourType: 'Your Investor Type',
      mirrorAlloc: 'Suggested Layers',
      nextStep4: 'Next: Enough & Crash Letter →',
      p4Title: '4. Your "Enough" & Crash Letter',
      p4Desc: 'The person panicking in a 30% crash is a stranger to the calm you reading this. Write the rules now.',
      fEnoughYears: 'Years of Freedom for "Enough"',
      fEnoughWhy: 'So that I can...',
      fPayday: 'Monthly Auto-Invest Day',
      fCrashPct: 'Crash Letter Trigger (%)',
      fCrashCall: 'Who will you call before selling?',
      fCrashDays: 'Mandatory Cooling-Off Days',
      letterPreviewTitle: 'Live Crash Letter Preview',
      letterPreviewDesc: 'Keep it in your desk drawer or pinned in your notes app.',
      nextStep5: 'Generate My 1-Page Manual →',
      p5Title: '5. Your 1-Page Operating Manual',
      p5Desc: 'Print for your desk, export a crisp PNG, or copy an AI Coach Prompt pre-loaded with your exact numbers.',
      manualHeading: 'PERSONAL WEALTH OPERATING MANUAL',
      manualMotto: 'Rule: You only have to get rich once. Never hit zero.',
      manualSign: 'Signed: ____________________',
      btnPrint: '🖨️ Print / Save PDF',
      btnExportManual: '📥 Export Manual PNG',
      btnCopyPrompt: '🤖 Copy AI Coach Prompt (With My Numbers)',
      shareTitle: 'Privacy-Safe Share Card (for X / Social)',
      shareDesc: 'Hides your exact income and balances — only displays Months of Freedom, Savings Rate, Audit status, and Investor Type.',
      btnDownloadShare: '📸 Download Share Card PNG',
      backTop: 'Back to Step 1',
      footerCredit: 'Built by indie dev <a href="https://x.com/Fangxin95399" target="_blank" rel="noopener">@Fangxin95399</a> · Inspired by <a href="https://x.com/antibearthesis" target="_blank" rel="noopener">@antibearthesis</a>',
      footerDisclaimer: '100% local calculation. Not financial advice.',
      unitMonths: 'mo',
      safe: 'Safe',
      risk: 'Flagged',
      auditPassed: 'Passed',
      auditWarn: 'Flag(s) to Fix',
      toastCopied: 'Copied personalized AI Coach Prompt! Paste into Claude, ChatGPT, or Gemini.',
      toastDemo: 'Demo data loaded',
      toastReset: 'Reset complete',
      toastDownloaded: 'PNG exported!',
    },
  };

  const AUDIT_ITEMS = {
    zh: [
      { key: 'leverage', title: '加杠杆、融资融券，或碰了没彻底搞懂的期权/衍生品', desc: '伯克希尔腰斩过三次；借钱炒股会把一次正常回撤变成永久归零。', fix: '修复：立刻制定去杠杆计划，停碰不懂的衍生品。' },
      { key: 'highDebt', title: '背着年化 > 10% 的高息债（信用卡分期 / 消费贷 / 网贷）', desc: '还掉 18% 的卡债 = 税后无风险稳赚 18%，秒杀绝大多数投资。', fix: '修复：暂停新增风险投资，优先把高息债清零。' },
      { key: 'shortMoney', title: '未来 5 年内确定要用的钱（买房首付、结婚、学费）躺在股市里', desc: '熊市回本可能需要 5–7 年，硬性截止日期会逼你在最低点割肉。', fix: '修复：将 5 年内刚需资金挪回货币基金、定期存款或短期国债。' },
      { key: 'concentration', title: '单只股票超可投资产 10%，或重仓持有发你工资的自家公司股票', desc: '一旦行业下行，可能同时面临“失业 + 账户腰斩”双重暴击。', fix: '修复：设好单票上限（核心+卫星型建议 ≤ 5%），逢高分批分散。' },
    ],
    en: [
      { key: 'leverage', title: 'Margin, leverage, or options/derivatives you don’t fully understand', desc: 'Berkshire fell ~50% three times; borrowed money turns a temporary drop into permanent ruin.', fix: 'Fix: Unwind leverage immediately and stop trading instruments you cannot explain.' },
      { key: 'highDebt', title: 'High-interest debt (>10% APR credit cards or personal loans)', desc: 'Paying off a 20%+ card is a guaranteed after-tax 20% return — better than stocks.', fix: 'Fix: Pause new stock buys until high-interest debt is eliminated.' },
      { key: 'shortMoney', title: 'Money needed within 5 years sitting in stocks', desc: 'Market recoveries can take years; a fixed deadline forces selling at the bottom.', fix: 'Fix: Move <5-year cash goals into high-yield savings, CDs, or T-bills.' },
      { key: 'concentration', title: 'Any single stock >10% of investable assets (or heavy employer stock)', desc: 'A downturn in your own company can hit your job and portfolio at the same time.', fix: 'Fix: Cap single-stock exposure (5% for Core-and-Conviction) and diversify.' },
    ],
  };

  const QUIZ_DATA = {
    zh: [
      { q: '1. 过去 3 年以上，你自己选股的真实收益跑赢宽基指数了吗？', opts: ['没有 / 没算过 (0)', '差不多打平 (1)', '明显跑赢 (2)'] },
      { q: '2. 上一次市场大跌时，你实际干了什么？', opts: ['恐慌卖出 (0)', '装死不动 / 没买 (1)', '按计划加仓 (2)'] },
      { q: '3. 每周花多少小时研究公司业务（不是盯盘看 K 线）？', opts: ['不到 1 小时 (0)', '1–4 小时 (1)', '5 小时以上 (2)'] },
      { q: '4. 你能用一句话写出手里每只股票的“卖出条件”吗？', opts: ['都不能 (0)', '部分能 (1)', '全部能 (2)'] },
      { q: '5. 你能用大白话说清每家公司怎么赚钱、护城河在哪吗？', opts: ['不能 (0)', '部分能 (1)', '全部能 (2)'] },
      { q: '6. 你多久看一次股票行情？', opts: ['一天看好几次 (0)', '每天看一次 (1)', '每周一次或更少 (2)'] },
    ],
    en: [
      { q: '1. Have your own picks beaten a comparable index over 3+ years after costs?', opts: ['No / Don’t know (0)', 'About even (1)', 'Clearly yes (2)'] },
      { q: '2. What did you actually do in the last big market drop?', opts: ['Sold in fear (0)', 'Froze / Not invested (1)', 'Followed plan / Bought (2)'] },
      { q: '3. Hours per week studying businesses (not watching price charts)?', opts: ['Under 1 hr (0)', '1–4 hrs (1)', '5+ hrs (2)'] },
      { q: '4. Can you write a one-sentence sell clause for every holding?', opts: ['None (0)', 'Some (1)', 'All (2)'] },
      { q: '5. Can you explain how each company makes money and its moat?', opts: ['No (0)', 'Some (1)', 'All (2)'] },
      { q: '6. How often do you check stock prices?', opts: ['Multiple times/day (0)', 'Daily (1)', 'Weekly or less (2)'] },
    ],
  };

  function sym() {
    return state.currency === 'CNY' ? '¥' : '$';
  }

  function fmtMoney(n) {
    const val = Math.round(Number(n) || 0);
    return `${sym()}${val.toLocaleString('en-US')}`;
  }

  function compute() {
    const income = Math.max(0, Number(state.income) || 0);
    const spend = Math.max(1, Number(state.spend) || 0);
    const cash = Math.max(0, Number(state.cash) || 0);
    const invest = Math.max(0, Number(state.invest) || 0);
    const debt = Math.max(0, Number(state.debt) || 0);
    const runwayTarget = Math.max(1, Number(state.runwayTarget) || 6);
    const delta = Math.max(0, Number(state.delta) || 0);

    const netWorth = cash + invest - debt;
    const runwayMonths = cash / spend;
    const totalFreedomMonths = (cash + invest) / spend;
    const monthlySave = income - spend;
    const savingsRate = income > 0 ? (monthlySave / income) * 100 : 0;

    // 1-year comparison
    const base1y = Math.max(0, cash + monthlySave * 12) / spend;
    const raise1y = Math.max(0, cash + (monthlySave + delta) * 12) / spend;
    const cutSpend = Math.max(100, spend - delta);
    const cutNow = cash / cutSpend;
    const cut1y = Math.max(0, cash + (income - cutSpend) * 12) / cutSpend;

    // Audit flags (4 manual + 1 auto runway)
    const runwayFlag = runwayMonths < runwayTarget;
    const manualFlags = Object.values(state.audit).filter(Boolean).length;
    const totalFlags = manualFlags + (runwayFlag ? 1 : 0);

    // Mirror score
    const score = state.quiz.reduce((a, b) => a + b, 0);
    let typeKey = 'index';
    if (score >= 10) typeKey = 'analyst';
    else if (score >= 6) typeKey = 'core';

    const enoughAmount = spend * 12 * Math.max(1, Number(state.enoughYears) || 10);

    return {
      income, spend, cash, invest, debt, runwayTarget, delta,
      netWorth, runwayMonths, totalFreedomMonths, monthlySave, savingsRate,
      base1y, raise1y, cutNow, cut1y,
      runwayFlag, totalFlags,
      score, typeKey, enoughAmount,
    };
  }

  function getInvestorMeta(typeKey, lang) {
    const map = {
      zh: {
        index: { name: '指数定投型', desc: '绝不碰个股，100% 宽基指数打底 + 留足现金跑道，把 90% 精力花在提升主业/副业收入上。', alloc: '跑道优先 → 100% 宽基指数核心（0% 个股）', sleeve: '0%' },
        core: { name: '核心+卫星型', desc: '80%–90% 宽基指数确保包圆顶尖 4% 公司，最多拿 10%–20% 投研究透的个股，单票上限 5%。', alloc: '跑道 → 85% 宽基核心 → 15% 个股卫星（单票≤5%）', sleeve: '15%（单票 ≤5%）' },
        analyst: { name: '企业分析型', desc: '具备持续跑赢指数的记录与研究习惯，可集中持有 5–10 家深度理解的企业，但铁律：没写决策卡片不准买。', alloc: '跑道 → 宽基/干粉 → 5–10 只深度研究企业', sleeve: '自定义（须写决策卡片）' },
      },
      en: {
        index: { name: 'Index Builder', desc: 'Own the whole market via low-cost broad index funds and put your energy into income, savings rate, and staying the course.', alloc: 'Runway → 100% Broad Index Core (0% single stocks)', sleeve: '0%' },
        core: { name: 'Core & Conviction', desc: 'Keep 80%–90% in a broad index core, plus a capped 10%–20% sleeve for deeply researched businesses (≤5% per pick).', alloc: 'Runway → 85% Index Core → 15% Sleeve (≤5%/pick)', sleeve: '15% (≤5% per pick)' },
        analyst: { name: 'Business Analyst', desc: 'Proven multi-year edge & business research discipline. Concentrated 5–10 businesses, strictly governed by "No card, no buy."', alloc: 'Runway → 5–10 Deep-Research Businesses + Dry Powder', sleeve: 'Custom (Decision Card req.)' },
      },
    };
    return map[lang][typeKey];
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function applyI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.sym').forEach((el) => { el.textContent = sym(); });
    document.getElementById('lang-zh').classList.toggle('active', state.lang === 'zh');
    document.getElementById('lang-en').classList.toggle('active', state.lang === 'en');
    document.getElementById('cur-cny').classList.toggle('active', state.currency === 'CNY');
    document.getElementById('cur-usd').classList.toggle('active', state.currency === 'USD');
  }

  function syncInputsFromState() {
    document.getElementById('in-income').value = state.income;
    document.getElementById('in-spend').value = state.spend;
    document.getElementById('in-cash').value = state.cash;
    document.getElementById('in-invest').value = state.invest;
    document.getElementById('in-debt').value = state.debt;
    document.getElementById('in-runway-target').value = state.runwayTarget;
    document.getElementById('in-delta').value = state.delta;
    document.getElementById('in-enough-years').value = state.enoughYears;
    document.getElementById('in-enough-why').value = state.enoughWhy;
    document.getElementById('in-payday').value = state.payday;
    document.getElementById('in-crash-pct').value = state.crashPct;
    document.getElementById('in-crash-call').value = state.crashCall;
    document.getElementById('in-crash-days').value = state.crashDays;
  }

  function renderAudit(c) {
    const list = document.getElementById('audit-list');
    const dict = I18N[state.lang];
    const items = AUDIT_ITEMS[state.lang];

    const autoRow = `
      <div class="audit-item ${c.runwayFlag ? 'flagged' : ''}">
        <div class="audit-info">
          <h4>${state.lang === 'zh' ? `现金跑道是否低于目标（目标 ${c.runwayTarget} 个月，当前 ${c.runwayMonths.toFixed(1)} 个月）` : `Cash runway below target (${c.runwayTarget} mo target vs ${c.runwayMonths.toFixed(1)} mo current)`}</h4>
          <p>${state.lang === 'zh' ? '由第 1 步数据自动检测：跑道不足时，一次裁员或意外就会逼你在熊市底部卖资产。' : 'Auto-checked from Step 1: thin runway forces liquidation at the worst moment.'}</p>
          <div class="audit-fix">${state.lang === 'zh' ? `修复：先暂停加仓风险资产，把每月结余优先补足至 ${fmtMoney(c.spend * c.runwayTarget)}。` : `Fix: Direct monthly savings to cash until you reach ${fmtMoney(c.spend * c.runwayTarget)}.`}</div>
        </div>
        <span style="font-size:12px;font-weight:800;padding:6px 12px;border-radius:6px;background:${c.runwayFlag ? 'var(--red)' : 'var(--green)'};color:#FFF;flex-shrink:0;">
          ${c.runwayFlag ? dict.risk : dict.safe}
        </span>
      </div>
    `;

    const manualRows = items.map((it) => {
      const flagged = !!state.audit[it.key];
      return `
        <div class="audit-item ${flagged ? 'flagged' : ''}">
          <div class="audit-info">
            <h4>${it.title}</h4>
            <p>${it.desc}</p>
            <div class="audit-fix">${it.fix}</div>
          </div>
          <div class="toggle-pair">
            <button type="button" class="${!flagged ? 'active-safe' : ''}" data-audit-key="${it.key}" data-val="0">${dict.safe}</button>
            <button type="button" class="${flagged ? 'active-risk' : ''}" data-audit-key="${it.key}" data-val="1">${dict.risk}</button>
          </div>
        </div>
      `;
    }).join('');

    list.innerHTML = autoRow + manualRows;
  }

  function renderQuiz() {
    const list = document.getElementById('quiz-list');
    const qs = QUIZ_DATA[state.lang];
    list.innerHTML = qs.map((item, qi) => `
      <div class="quiz-q">
        <div class="quiz-q-title">${item.q}</div>
        <div class="quiz-opts">
          ${item.opts.map((opt, oi) => `
            <button type="button" class="quiz-opt ${state.quiz[qi] === oi ? 'selected' : ''}" data-qi="${qi}" data-oi="${oi}">${opt}</button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderAll() {
    const c = compute();
    const dict = I18N[state.lang];
    const meta = getInvestorMeta(c.typeKey, state.lang);
    const u = dict.unitMonths;

    // KPI Ribbon
    const kpiRunway = document.getElementById('kpi-runway');
    kpiRunway.textContent = `${c.runwayMonths.toFixed(1)} ${u}`;
    kpiRunway.className = 'kpi-value ' + (c.runwayMonths >= c.runwayTarget ? 'good' : c.runwayMonths >= 3 ? 'warn' : 'bad');

    const kpiSavings = document.getElementById('kpi-savings');
    kpiSavings.textContent = `${c.savingsRate.toFixed(1)}%`;
    kpiSavings.className = 'kpi-value ' + (c.savingsRate >= 25 ? 'good' : c.savingsRate >= 10 ? 'warn' : 'bad');

    const kpiAudit = document.getElementById('kpi-audit');
    if (c.totalFlags === 0) {
      kpiAudit.textContent = `5 / 5 ${dict.auditPassed}`;
      kpiAudit.className = 'kpi-value good';
    } else {
      kpiAudit.textContent = `${c.totalFlags} ${dict.auditWarn}`;
      kpiAudit.className = 'kpi-value bad';
    }

    const kpiType = document.getElementById('kpi-type');
    kpiType.textContent = `${meta.name} (${c.score}/12)`;

    // Leverage simulator
    document.getElementById('delta-display').textContent = fmtMoney(c.delta);
    document.getElementById('cmp-base-now').textContent = `${c.runwayMonths.toFixed(1)} ${u}`;
    document.getElementById('cmp-raise-now').textContent = `${c.runwayMonths.toFixed(1)} ${u}`;
    document.getElementById('cmp-cut-now').textContent = `${c.cutNow.toFixed(2)} ${u}`;

    if (state.lang === 'zh') {
      document.getElementById('cmp-base-1y').textContent = `1 年后自由月数：${c.base1y.toFixed(1)} 个月`;
      document.getElementById('cmp-raise-1y').textContent = `1 年后：${c.raise1y.toFixed(1)} 个月 (+${(c.raise1y - c.base1y).toFixed(1)})`;
      document.getElementById('cmp-cut-1y').textContent = `1 年后：${c.cut1y.toFixed(2)} 个月 (+${(c.cut1y - c.base1y).toFixed(2)})`;
    } else {
      document.getElementById('cmp-base-1y').textContent = `In 1 year: ${c.base1y.toFixed(1)} mo`;
      document.getElementById('cmp-raise-1y').textContent = `In 1 year: ${c.raise1y.toFixed(1)} mo (+${(c.raise1y - c.base1y).toFixed(1)})`;
      document.getElementById('cmp-cut-1y').textContent = `In 1 year: ${c.cut1y.toFixed(2)} mo (+${(c.cut1y - c.base1y).toFixed(2)})`;
    }

    // Audit & Stress Test
    renderAudit(c);
    const half = c.invest * 0.5;
    document.getElementById('stress-loss').textContent = `-${fmtMoney(half)}`;
    document.getElementById('stress-remain').textContent = state.lang === 'zh'
      ? `账户从 ${fmtMoney(c.invest)} 跌到 ${fmtMoney(half)}（需上涨 +100% 才能回本）`
      : `Portfolio drops from ${fmtMoney(c.invest)} to ${fmtMoney(half)} (+100% needed to break even)`;

    document.getElementById('stress-yes').className = state.stressPass ? 'active-safe' : '';
    document.getElementById('stress-no').className = !state.stressPass ? 'active-risk' : '';
    document.getElementById('stress-advice').textContent = state.stressPass
      ? (state.lang === 'zh' ? '✓ 很好，但请确保没有杠杆和近期用钱压力逼你割肉。' : '✓ Good — just ensure no leverage or cash crunch forces your hand.')
      : (state.lang === 'zh' ? '⚠ 诚实的答案很值钱：别靠意志力发誓，现在就把股票仓位降下来、把现金跑道拉长。' : '⚠ Honesty saves fortunes: reduce equity exposure and add cash runway now.');

    // Mirror Quiz
    renderQuiz();
    document.getElementById('mirror-type-title').textContent = `${meta.name} (${c.score} / 12)`;
    document.getElementById('mirror-type-desc').textContent = meta.desc;
    document.getElementById('mirror-alloc-text').textContent = meta.alloc;

    // Step 4 Enough & Crash Letter
    document.getElementById('enough-calc-hint').textContent = state.lang === 'zh'
      ? `按今日花销约 ${fmtMoney(c.enoughAmount)}`
      : `≈ ${fmtMoney(c.enoughAmount)} in today's money`;

    const callWho = state.crashCall.trim() || (state.lang === 'zh' ? '最信任的朋友' : 'a trusted friend');
    const letterEl = document.getElementById('letter-preview');
    if (state.lang === 'zh') {
      letterEl.innerHTML = `
        「此刻的你一定很慌。但清醒的时候你早就知道：伯克希尔历史上腰斩过 3 次；过去 20 年美股错过涨幅最好的 10 天，总收益直接砍半，而这 10 天里有 6 天紧挨着暴跌最惨的 10 天。<br><br>
        记住，你手里还有 <strong>${c.runwayMonths.toFixed(1)} 个月</strong> 的现金跑道，天塌不下来。<br>
        当账户回撤达到 <strong>-${state.crashPct}%</strong> 时，在卖出任何核心资产之前，我必须先给 <strong>${escapeHtml(callWho)}</strong> 打一通电话，并<strong>强制冷静等待 ${state.crashDays} 天</strong>。<br><br>
        我唯一允许破例立刻卖出的情况只有三个：公司财务造假、家里急需救命钱、或者公司基本面彻底坏死（绝不是因为股价跌了）。」
      `;
    } else {
      letterEl.innerHTML = `
        "Right now you're scared. When you were calm, you already knew this: Berkshire Hathaway fell ~50% three times. Missing the 10 best days over 20 years cut returns in half — and 6 of those 10 days happened within two weeks of the worst days.<br><br>
        You have <strong>${c.runwayMonths.toFixed(1)} months</strong> of cash runway. Nothing is forcing your hand.<br>
        At a <strong>-${state.crashPct}%</strong> drawdown, before selling any core holding, I will call <strong>${escapeHtml(callWho)}</strong> and <strong>wait ${state.crashDays} full days</strong>.<br><br>
        The only exceptions to act immediately are: fraud/accounting scandal, an urgent real-life cash emergency, or a broken business thesis — never a falling share price alone."
      `;
    }

    // Step 5 Printable Manual
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    document.getElementById('manual-dates').innerHTML = state.lang === 'zh'
      ? `<div>更新日期：${y}-${m}-${d}</div><div>下次财富日：${y + 1}-${m}-${d}</div>`
      : `<div>Updated: ${y}-${m}-${d}</div><div>Next Wealth Day: ${y + 1}-${m}-${d}</div>`;

    const auditSummary = c.totalFlags === 0
      ? (state.lang === 'zh' ? '5/5 全部通过（无杠杆 / 无高息债 / 跑道达标 / 无短期刚需入市 / 无过度集中）' : '5/5 Passed (No leverage, no high-APR debt, full runway, no <5yr cash in stocks, diversified)')
      : (state.lang === 'zh' ? `发现 ${c.totalFlags} 项风险待修复（优先清零风险后再加仓）` : `${c.totalFlags} risk flag(s) to fix before adding risk`);

    const whyTxt = state.enoughWhy.trim() || (state.lang === 'zh' ? '自由选择自己的时间和工作' : 'own my time and choose my work');
    const rows = state.lang === 'zh' ? [
      ['1. 足够宣言', `对我而言，“足够”是拥有 <strong>${state.enoughYears} 年</strong> 自由时间（约 <strong>${fmtMoney(c.enoughAmount)}</strong>），让我可以${escapeHtml(whyTxt)}。`],
      ['2. 现金跑道与储蓄率', `月真实开销 ${fmtMoney(c.spend)} ｜ 储蓄率 <strong>${c.savingsRate.toFixed(1)}%</strong>（月结余 ${fmtMoney(c.monthlySave)}）｜ 跑道目标 ${c.runwayTarget} 个月，当前 <strong>${c.runwayMonths.toFixed(1)} 个月</strong>。`],
      ['3. 归零审计红线', auditSummary + (state.stressPass ? ' ｜ 50% 暴跌测试：通过' : ' ｜ ⚠ 50% 暴跌测试未过：需减仓加现金')],
      ['4. 诚实之镜定位', `<strong>${meta.name}</strong>（自测 ${c.score} / 12 分）｜ 资产结构：${meta.alloc}`],
      ['5. 自动化执行铁律', `每月 <strong>${state.payday} 号</strong>发薪日自动转入核心账户；若买个股，<strong>没有写完决策卡片绝不下场</strong>。`],
      ['6. 暴跌信触发条款', `回撤达 <strong>-${state.crashPct}%</strong> 拆封：卖前联系 <strong>${escapeHtml(callWho)}</strong> 并<strong>强制冷静等待 ${state.crashDays} 天</strong>（仅造假 / 救命钱 / 基本面坏死可破例）。`],
    ] : [
      ['1. Enough Sentence', `Enough for me is <strong>${state.enoughYears} years</strong> of freedom (≈ <strong>${fmtMoney(c.enoughAmount)}</strong> in today's money), so that I can ${escapeHtml(whyTxt)}.`],
      ['2. Runway & Savings', `Real spend ${fmtMoney(c.spend)}/mo ｜ Savings rate <strong>${c.savingsRate.toFixed(1)}%</strong> (${fmtMoney(c.monthlySave)}/mo) ｜ Runway target ${c.runwayTarget} mo (currently <strong>${c.runwayMonths.toFixed(1)} mo</strong>).`],
      ['3. Zero Audit Rules', auditSummary + (state.stressPass ? ' ｜ 50% stress test: Passed' : ' ｜ ⚠ 50% stress test: Reduce risk')],
      ['4. Investor Type', `<strong>${meta.name}</strong> (Mirror ${c.score}/12) ｜ Layers: ${meta.alloc}`],
      ['5. Automation Rule', `Auto-contribute on day <strong>${state.payday}</strong> of every month. Single stocks: <strong>No decision card, no buy.</strong>`],
      ['6. Crash Letter', `Opens at <strong>-${state.crashPct}%</strong>: call <strong>${escapeHtml(callWho)}</strong> and wait <strong>${state.crashDays} days</strong> before selling (exceptions: fraud, urgent cash need, broken thesis).`],
    ];

    document.getElementById('manual-table-body').innerHTML = rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');

    drawShareCard(c, meta);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // Draw crisp 1200x675 privacy-safe share card on Canvas 2D
  function drawShareCard(c, meta) {
    const canvas = document.getElementById('share-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1200, H = 675;

    // Warm editorial paper bg
    ctx.fillStyle = '#F8F6F1';
    ctx.fillRect(0, 0, W, H);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(20,20,19,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // Top thick black editorial rule
    ctx.fillStyle = '#141413';
    ctx.fillRect(0, 0, W, 12);

    // Kicker
    ctx.fillStyle = '#165B40';
    ctx.font = '700 18px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? 'ANNUAL WEALTH DAY · 隐私脱敏体检卡' : 'ANNUAL WEALTH DAY · PRIVACY-SAFE CARD', 64, 70);

    // Main title
    ctx.fillStyle = '#141413';
    ctx.font = '900 42px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '我算清了自己的「自由月数」' : 'My Months of Freedom Checkup', 64, 128);

    // Big Hero Metric Box
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#141413';
    ctx.lineWidth = 2.5;
    ctx.fillRect(64, 168, 520, 340);
    ctx.strokeRect(64, 168, 520, 340);

    ctx.fillStyle = '#7A7872';
    ctx.font = '700 20px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '当前现金跑道（随时能说「不」的底气）' : 'CURRENT CASH RUNWAY (MONTHS TO SAY NO)', 96, 224);

    ctx.fillStyle = c.runwayMonths >= c.runwayTarget ? '#165B40' : '#C23827';
    ctx.font = '700 112px Georgia, serif';
    ctx.fillText(`${c.runwayMonths.toFixed(1)}`, 94, 355);

    ctx.fillStyle = '#141413';
    ctx.font = '800 32px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '个月' : 'months', 350, 355);

    ctx.fillStyle = '#4A4945';
    ctx.font = '600 20px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(
      state.lang === 'zh'
        ? `含投资资产总自由月数：${c.totalFreedomMonths.toFixed(1)} 个月`
        : `Total incl. investments: ${c.totalFreedomMonths.toFixed(1)} months`,
      96, 422
    );
    ctx.fillStyle = '#7A7872';
    ctx.font = '600 17px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(
      state.lang === 'zh' ? '🔒 具体收入与存款金额已自动隐藏' : '🔒 Exact income & balances hidden',
      96, 468
    );

    // Right 3 Metric Strips
    const rightCards = [
      {
        label: state.lang === 'zh' ? '真实储蓄率' : 'TRUE SAVINGS RATE',
        val: `${c.savingsRate.toFixed(1)}%`,
        color: c.savingsRate >= 25 ? '#165B40' : '#9A6B1E',
      },
      {
        label: state.lang === 'zh' ? '归零审计排雷' : 'ZERO AUDIT STATUS',
        val: c.totalFlags === 0
          ? (state.lang === 'zh' ? '5 / 5 全部通过' : '5 / 5 Passed')
          : (state.lang === 'zh' ? `${c.totalFlags} 颗雷待修复` : `${c.totalFlags} Flag(s) to Fix`),
        color: c.totalFlags === 0 ? '#165B40' : '#C23827',
      },
      {
        label: state.lang === 'zh' ? '诚实之镜投资者定位' : 'HONEST MIRROR TYPE',
        val: `${meta.name} (${c.score}/12)`,
        color: '#141413',
      },
    ];

    rightCards.forEach((rc, idx) => {
      const y = 168 + idx * 120;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#D8D2C5';
      ctx.lineWidth = 1.8;
      ctx.fillRect(616, y, 520, 100);
      ctx.strokeRect(616, y, 520, 100);

      ctx.fillStyle = '#7A7872';
      ctx.font = '700 16px -apple-system, "Microsoft YaHei", sans-serif';
      ctx.fillText(rc.label, 646, y + 36);

      ctx.fillStyle = rc.color;
      ctx.font = '900 32px -apple-system, "Microsoft YaHei", sans-serif';
      ctx.fillText(rc.val, 646, y + 78);
    });

    // Bottom editorial footer
    ctx.strokeStyle = '#D8D2C5';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(64, 560); ctx.lineTo(W - 64, 560); ctx.stroke();

    ctx.fillStyle = '#141413';
    ctx.font = '800 22px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(
      state.lang === 'zh' ? '你只需要富一次 · 永远别归零' : 'You only have to get rich once. Never hit zero.',
      64, 612
    );

    ctx.fillStyle = '#7A7872';
    ctx.font = '600 18px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Wealth Day Tool · by @Fangxin95399', W - 64, 612);
    ctx.textAlign = 'left';
  }

  // Export clean printable 1-page Operating Manual as PNG via Canvas 2D
  function exportManualPng() {
    const c = compute();
    const meta = getInvestorMeta(c.typeKey, state.lang);
    const canvas = document.createElement('canvas');
    const W = 1400, H = 980;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // Outer frame
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    ctx.fillStyle = '#666666';
    ctx.font = '700 16px monospace';
    ctx.fillText('ANNUAL WEALTH DAY · PERSONAL OPERATING MANUAL', 84, 104);

    ctx.fillStyle = '#111111';
    ctx.font = '900 40px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '个人财富操作手册（一页纸打印版）' : 'Personal Wealth Operating Manual', 84, 156);

    const now = new Date();
    const dStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    ctx.fillStyle = '#555555';
    ctx.font = '600 18px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`Updated: ${dStr}`, W - 84, 152);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#111111';
    ctx.fillRect(84, 180, W - 168, 4);

    const callWho = state.crashCall.trim() || (state.lang === 'zh' ? '最信任的朋友' : 'Trusted friend');
    const whyTxt = state.enoughWhy.trim() || (state.lang === 'zh' ? '自由选择自己的时间和工作' : 'own my time');
    const rows = state.lang === 'zh' ? [
      ['1. 足够宣言', `拥有 ${state.enoughYears} 年自由时间（约 ${fmtMoney(c.enoughAmount)}），让我可以${whyTxt}。`],
      ['2. 现金跑道与储蓄', `月真花 ${fmtMoney(c.spend)} ｜ 储蓄率 ${c.savingsRate.toFixed(1)}%（月结余 ${fmtMoney(c.monthlySave)}）｜ 跑道 ${c.runwayMonths.toFixed(1)} / ${c.runwayTarget} 个月`],
      ['3. 归零审计状态', c.totalFlags === 0 ? '5/5 全部通过（无杠杆、无高息债、跑道达标）' : `尚有 ${c.totalFlags} 项风险待修 ｜ 50%暴跌测试：${state.stressPass ? '通过' : '需减仓'}`],
      ['4. 投资者定位', `${meta.name}（诚实之镜 ${c.score}/12 分）｜ 建议分层：${meta.alloc}`],
      ['5. 自动化执行', `每月 ${state.payday} 号发薪日自动定投核心资产；个股铁律：没写完决策卡片绝不买入。`],
      ['6. 暴跌信触发条款', `账户回撤 -${state.crashPct}% 时拆封：卖前联系 ${callWho}，强制冷静等待 ${state.crashDays} 天。`],
    ] : [
      ['1. Enough Target', `${state.enoughYears} years of freedom (~${fmtMoney(c.enoughAmount)}) so I can ${whyTxt}.`],
      ['2. Runway & Savings', `Spend ${fmtMoney(c.spend)}/mo | Savings ${c.savingsRate.toFixed(1)}% (${fmtMoney(c.monthlySave)}/mo) | Runway ${c.runwayMonths.toFixed(1)}/${c.runwayTarget} mo`],
      ['3. Zero Audit', c.totalFlags === 0 ? '5/5 Passed (No leverage, no high-APR debt, full runway)' : `${c.totalFlags} flag(s) to fix | 50% stress test: ${state.stressPass ? 'Passed' : 'Reduce risk'}`],
      ['4. Investor Type', `${meta.name} (Mirror ${c.score}/12) | ${meta.alloc}`],
      ['5. Automation', `Auto-invest on day ${state.payday} monthly. Single stocks: No decision card, no buy.`],
      ['6. Crash Letter', `Trigger -${state.crashPct}%: Call ${callWho} & wait ${state.crashDays} days before any sale.`],
    ];

    let y = 210;
    const rowH = 104;
    rows.forEach(([k, v]) => {
      ctx.fillStyle = '#F5F4F0';
      ctx.fillRect(84, y, 270, rowH);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(84, y, 270, rowH);
      ctx.strokeRect(354, y, W - 438, rowH);

      ctx.fillStyle = '#111111';
      ctx.font = '800 20px -apple-system, "Microsoft YaHei", sans-serif';
      ctx.fillText(k, 106, y + 60);

      ctx.fillStyle = '#222222';
      ctx.font = '600 20px -apple-system, "Microsoft YaHei", sans-serif';
      wrapText(ctx, v, 378, y + 44, W - 486, 30);
      y += rowH;
    });

    ctx.fillStyle = '#111111';
    ctx.font = '800 20px -apple-system, "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '原则：你只需要富一次，永远别归零。' : 'You only have to get rich once. Never hit zero.', 84, H - 78);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#666666';
    ctx.font = '600 17px monospace';
    ctx.fillText('Wealth Day · @Fangxin95399', W - 84, H - 78);

    const a = document.createElement('a');
    a.download = `wealth-day-manual-${dStr}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    showToast(I18N[state.lang].toastDownloaded);
  }

  function wrapText(ctx, text, x, y, maxW, lineH) {
    let line = '';
    let curY = y;
    for (const ch of text) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line.length > 0) {
        ctx.fillText(line, x, curY);
        line = ch;
        curY += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
  }

  function buildAiPrompt() {
    const c = compute();
    const meta = getInvestorMeta(c.typeKey, state.lang);
    if (state.lang === 'zh') {
      return `你现在是一位冷静、诚实、不推销任何产品的私人财富教练（基于《How to master the game of money》的 Wealth Day 体系）。

以下是我刚刚算出来的真实财务体检数据：
- 税后月收入：${fmtMoney(c.income)}
- 月真实总花销：${fmtMoney(c.spend)}（储蓄率 ${c.savingsRate.toFixed(1)}%，月结余 ${fmtMoney(c.monthlySave)}）
- 随时可用现金：${fmtMoney(c.cash)}（当前现金跑道 ${c.runwayMonths.toFixed(1)} 个月，目标 ${c.runwayTarget} 个月）
- 可投资资产：${fmtMoney(c.invest)} ｜ 总负债：${fmtMoney(c.debt)} ｜ 净资产：${fmtMoney(c.netWorth)}
- 归零审计：${c.totalFlags === 0 ? '5/5 通过' : `有 ${c.totalFlags} 项风险待修复`}（50% 暴跌压力测试：${state.stressPass ? '能扛住' : '会崩溃需减仓'}）
- 诚实之镜自测：${c.score}/12 分 → ${meta.name}
- 我的「足够」目标：${state.enoughYears} 年自由时间（约 ${fmtMoney(c.enoughAmount)}），为了${state.enoughWhy}

请你直接基于我的真实数字（别说空话套话）：
1. 毫不客气地指出我目前财务结构里最危险的 2 个漏洞；
2. 给我一份未来 12 个月按月可执行的行动清单（先修什么、每月怎么分配结余）；
3. 按 10 年维度推演：如果我严格遵守这套操作手册，10 年后我的生活和自由月数大概会是什么样子？`;
    }
    return `Act as a calm, brutally honest personal Wealth Day facilitator (based on "How to master the game of money", no product pitches or market predictions).

Here are my real numbers from my Wealth Day checkup:
- Monthly take-home pay: ${fmtMoney(c.income)}
- Real monthly spending: ${fmtMoney(c.spend)} (Savings rate: ${c.savingsRate.toFixed(1)}%, surplus: ${fmtMoney(c.monthlySave)}/mo)
- Accessible cash: ${fmtMoney(c.cash)} (Runway: ${c.runwayMonths.toFixed(1)} mo vs ${c.runwayTarget} mo target)
- Investable assets: ${fmtMoney(c.invest)} | Debt: ${fmtMoney(c.debt)} | Net worth: ${fmtMoney(c.netWorth)}
- Zero Audit: ${c.totalFlags === 0 ? '5/5 Passed' : `${c.totalFlags} risk flag(s)`} | 50% drawdown stress test: ${state.stressPass ? 'Passed' : 'Would panic'}
- Honest Mirror score: ${c.score}/12 -> ${meta.name}
- My "Enough" target: ${state.enoughYears} years of freedom (~${fmtMoney(c.enoughAmount)}) so I can ${state.enoughWhy}

Based strictly on my numbers:
1. Point out the 2 biggest vulnerabilities in my current setup without sugarcoating.
2. Give me a concrete 12-month action plan (what to fix first, exact monthly allocation).
3. Model what my life and Months of Freedom could look like in 10 years if I stick to this manual.`;
  }

  function goToStep(stepNum) {
    state.step = Number(stepNum);
    saveState();
    document.querySelectorAll('.step-tab').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.step) === state.step);
    });
    document.querySelectorAll('.panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${state.step}`);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Event bindings
  function bindEvents() {
    document.querySelectorAll('.step-tab').forEach((b) => {
      b.addEventListener('click', () => goToStep(b.dataset.step));
    });
    document.querySelectorAll('[data-goto]').forEach((b) => {
      b.addEventListener('click', () => goToStep(b.dataset.goto));
    });

    const numFields = [
      ['in-income', 'income'],
      ['in-spend', 'spend'],
      ['in-cash', 'cash'],
      ['in-invest', 'invest'],
      ['in-debt', 'debt'],
      ['in-runway-target', 'runwayTarget'],
      ['in-delta', 'delta'],
      ['in-enough-years', 'enoughYears'],
      ['in-payday', 'payday'],
      ['in-crash-pct', 'crashPct'],
      ['in-crash-days', 'crashDays'],
    ];
    numFields.forEach(([id, key]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state[key] = Number(e.target.value) || 0;
        saveState();
        renderAll();
      });
    });

    [['in-enough-why', 'enoughWhy'], ['in-crash-call', 'crashCall']].forEach(([id, key]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state[key] = e.target.value;
        saveState();
        renderAll();
      });
    });

    document.getElementById('audit-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-audit-key]');
      if (!btn) return;
      state.audit[btn.dataset.auditKey] = btn.dataset.val === '1';
      saveState();
      renderAll();
    });

    document.getElementById('stress-yes').addEventListener('click', () => { state.stressPass = true; saveState(); renderAll(); });
    document.getElementById('stress-no').addEventListener('click', () => { state.stressPass = false; saveState(); renderAll(); });

    document.getElementById('quiz-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-opt');
      if (!btn) return;
      state.quiz[Number(btn.dataset.qi)] = Number(btn.dataset.oi);
      saveState();
      renderAll();
    });

    // Language & Currency
    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.addEventListener('click', () => {
        state.lang = b.dataset.lang;
        saveState();
        applyI18n();
        renderAll();
      });
    });
    document.querySelectorAll('[data-currency]').forEach((b) => {
      b.addEventListener('click', () => {
        state.currency = b.dataset.currency;
        saveState();
        applyI18n();
        renderAll();
      });
    });

    // Demo & Reset
    document.getElementById('btn-demo').addEventListener('click', () => {
      const isUsd = state.currency === 'USD';
      state.income = isUsd ? 4200 : 18000;
      state.spend = isUsd ? 3000 : 10000;
      state.cash = isUsd ? 9000 : 45000;
      state.invest = isUsd ? 48500 : 160000;
      state.debt = isUsd ? 3200 : 0;
      state.runwayTarget = 6;
      state.delta = isUsd ? 500 : 2000;
      state.audit = { leverage: false, highDebt: isUsd, shortMoney: false, concentration: true };
      state.quiz = [1, 1, 1, 1, 2, 1];
      saveState();
      syncInputsFromState();
      renderAll();
      showToast(I18N[state.lang].toastDemo);
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
      const { lang, currency } = state;
      state = { ...structuredClone(DEFAULT_STATE), lang, currency };
      saveState();
      syncInputsFromState();
      applyI18n();
      renderAll();
      goToStep(1);
      showToast(I18N[state.lang].toastReset);
    });

    // Deliverables
    document.getElementById('btn-print').addEventListener('click', () => window.print());
    document.getElementById('btn-export-manual').addEventListener('click', exportManualPng);

    document.getElementById('btn-copy-prompt').addEventListener('click', async () => {
      const text = buildAiPrompt();
      try {
        await navigator.clipboard.writeText(text);
        showToast(I18N[state.lang].toastCopied);
      } catch {
        prompt('Copy AI Prompt:', text);
      }
    });

    document.getElementById('btn-download-share').addEventListener('click', () => {
      const canvas = document.getElementById('share-canvas');
      const a = document.createElement('a');
      a.download = 'my-months-of-freedom.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      showToast(I18N[state.lang].toastDownloaded);
    });
  }

  // Init
  syncInputsFromState();
  applyI18n();
  bindEvents();
  renderAll();
  goToStep(state.step || 1);
})();
