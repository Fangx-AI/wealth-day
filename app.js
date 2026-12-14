(() => {
  const STORAGE_KEY = 'wealth_day_v3';

  const DEFAULT_STATE = {
    lang: 'zh',
    currency: 'CNY',
    step: 1,
    cash: 30000,
    spend: 10000,
    income: 15000,
    invest: 80000,
    target: 6,
    audit: { leverage: false, highDebt: false, shortMoney: false, concentration: false },
    stressPass: true,
    quiz: [0, 1, 0, 0, 1, 1],
    crashPct: 30,
    crashCall: '最好的朋友',
    crashDays: 7,
  };

  const MIN_SPEND = 100;
  function normalizeSpend(value) {
    const amount = Number(value);
    return Number.isFinite(amount) ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(MIN_SPEND, Math.round(amount))) : MIN_SPEND;
  }

  function normalizeInput(key, raw) {
    const value = raw == null || String(raw).trim() === '' ? NaN : Number(raw);
    const n = Number.isFinite(value) ? Math.round(value) : DEFAULT_STATE[key];
    if (key === 'target') return Math.min(36, Math.max(1, n));
    if (key === 'crashDays') return Math.min(30, Math.max(1, n));
    if (key === 'crashPct') return [20, 30, 40].includes(n) ? n : DEFAULT_STATE.crashPct;
    if (key === 'spend') return normalizeSpend(raw);
    return Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Number.isFinite(value) ? n : 0));
  }

  function compareSavings({ cash, income, spend }) {
    spend = normalizeSpend(spend);
    const cutSpend = Math.max(MIN_SPEND, Math.round(spend * 0.8));
    const cutAmt = spend - cutSpend;
    const balance = cash + (income - spend) * 12;
    const after = Math.max(0, balance + cutAmt * 12);
    const base = Math.max(0, balance) / spend;
    return { cutAmt, cutGain: after / cutSpend - base, raiseGain: after / spend - base };
  }

  if (typeof document === 'undefined' && typeof module !== 'undefined') {
    module.exports = { normalizeSpend, normalizeInput, compareSavings };
    return;
  }

  let state = loadState();
  for (const key of ['cash', 'spend', 'income', 'invest', 'target', 'crashPct', 'crashDays']) {
    state[key] = normalizeInput(key, state[key]);
  }
  let displayedMonths = state.cash / Math.max(1, state.spend);
  let rafId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const p = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...p,
        audit: { ...DEFAULT_STATE.audit, ...(p.audit || {}) },
        quiz: Array.isArray(p.quiz) && p.quiz.length === 6 ? p.quiz : [...DEFAULT_STATE.quiz],
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  const I18N = {
    zh: {
      eyebrow: '3 秒算清',
      headline: '不上班，你的钱够花几个月？',
      unitMonths: '个月',
      tick3: '3 个月 · 警戒',
      tick6: '6 个月 · 喘息',
      tick12: '12 个月+ · 自由',
      sCash: '随时可用现金',
      sCashSub: '一周内可取出',
      sSpend: '每月真实花销',
      sSpendSub: '房租、饮食、订阅、账单',
      moreBtn: '补充收入与投资资产（可选）',
      moreBtnClose: '收起补充项',
      fIncome: '税后月收入',
      fInvest: '可投资资产',
      fTarget: '目标跑道（月）',
      ctaStart: '继续：生成我的一页纸手册',
      ctaHint: '3 分钟完成排雷、自测与暴跌信 · 全程本地计算',
      v2Title: '先活下来，再谈复利。',
      v2Desc: '任何漂亮收益乘以一个零都是零。打开你目前存在风险的开关。',
      stressLabel: '50% 暴跌压力测试',
      stressOk: '能扛住，绝不割肉',
      stressFail: '会崩溃，需减仓加现金',
      prev: '返回',
      next3: '下一步：诚实之镜',
      v3Title: '诚实之镜。',
      v3Desc: '最昂贵的错误，是拿 3 分的能力装 12 分的大师。',
      mirrorLabel: '你的定位',
      next4: '下一步：写给崩盘那天的信',
      v4Title: '写给恐慌那天的陌生人。',
      v4Desc: '暴跌那天手抖的人，不是今天冷静的你。提前把规矩封进信里。',
      fCrashPct: '触发回撤线',
      fCrashCall: '卖前必须先联系谁',
      fCrashDays: '强制冷静天数',
      sealedTitle: '一封已密封的崩盘信',
      sealedDesc: '仅在账户触发回撤底线时拆开。点击下方按钮，提前体验那一刻的冷静。',
      btnUnseal: '模拟暴跌 · 拆封阅读',
      btnReseal: '重新封存，回到白天',
      next5: '生成我的一页纸手册',
      v5Title: '你的自由卡片与操作手册。',
      v5Desc: '具体金额已自动隐藏，可放心保存晒图；下方一页纸支持直接打印贴在桌边。',
      btnSaveCard: '保存脱敏卡片 PNG',
      btnShareX: '发到 X 晒结果',
      btnCopyPrompt: '复制 AI 体检 Prompt',
      btnPrint: '打印一页纸',
      manualTitle: '个人财富操作手册',
      backHome: '回到首页',
      footerPrivacy: '纯浏览器本地计算 · 数据永不上传',
      toastCopied: '已复制带真实数据的 AI 深度体检 Prompt',
      toastSaved: '脱敏卡片 PNG 已保存',
    },
    en: {
      eyebrow: '3-SECOND CHECK',
      headline: 'No paycheck. How many months left?',
      unitMonths: 'months',
      tick3: '3 mo · Fragile',
      tick6: '6 mo · Safe',
      tick12: '12 mo+ · Free',
      sCash: 'Accessible Cash',
      sCashSub: 'Reachable in 1 week',
      sSpend: 'Real Monthly Spend',
      sSpendSub: 'Rent, food, bills, subscriptions',
      moreBtn: 'Add income & investments (optional)',
      moreBtnClose: 'Hide extra fields',
      fIncome: 'Monthly Take-Home',
      fInvest: 'Investable Assets',
      fTarget: 'Target Runway (mo)',
      ctaStart: 'Continue to 1-Page Manual',
      ctaHint: 'Zero Audit, Honest Mirror & Crash Letter · 100% Local',
      v2Title: 'Survive first. Compound second.',
      v2Desc: 'Any string of gains times zero is zero. Toggle any risk you currently carry.',
      stressLabel: '50% Drawdown Stress Test',
      stressOk: 'I can hold without selling',
      stressFail: 'I would panic (Reduce risk)',
      prev: 'Back',
      next3: 'Next: Honest Mirror',
      v3Title: 'The Honest Mirror.',
      v3Desc: 'The costliest mistake is believing you are a 12 when you operate like a 3.',
      mirrorLabel: 'Your Investor Type',
      next4: 'Next: The Crash Letter',
      v4Title: 'Write to a stranger.',
      v4Desc: 'The person panicking in a crash is not the calm you reading this.',
      fCrashPct: 'Trigger Drawdown',
      fCrashCall: 'Call before selling',
      fCrashDays: 'Cooling-off days',
      sealedTitle: 'Sealed Crash Letter',
      sealedDesc: 'Meant to be opened only when fear peaks. Preview that quiet moment now.',
      btnUnseal: 'Simulate Crash · Unseal',
      btnReseal: 'Seal Letter',
      next5: 'Generate 1-Page Manual',
      v5Title: 'Your Card & Operating Manual.',
      v5Desc: 'Exact balances are hidden on the share card. Print the manual below for your desk.',
      btnSaveCard: 'Save Share Card PNG',
      btnShareX: 'Share on X',
      btnCopyPrompt: 'Copy AI Coach Prompt',
      btnPrint: 'Print 1-Page Manual',
      manualTitle: 'Personal Wealth Operating Manual',
      backHome: 'Start Over',
      footerPrivacy: '100% local in browser · Zero tracking',
      toastCopied: 'Copied personalized AI Coach Prompt',
      toastSaved: 'Share Card PNG saved',
    },
  };

  const AUDIT_LIST = {
    zh: [
      { key: 'leverage', title: '加了杠杆、融资，或碰了没搞懂的期权', desc: '借钱投资会把一次正常回撤变成永久归零。', warn: '建议：先制定去杠杆计划，停碰不懂的衍生品。' },
      { key: 'highDebt', title: '背着年化 > 10% 的高息债（分期 / 消费贷）', desc: '还掉 18% 的卡债，等于稳赚税后 18% 无风险收益。', warn: '建议：暂停新增股票买入，优先清掉高息债。' },
      { key: 'shortMoney', title: '5 年内确定要用的钱躺在股市里', desc: '硬性截止日期会逼你在熊市最低点割肉。', warn: '建议：把 5 年内刚需资金挪回货基或短期国债。' },
      { key: 'concentration', title: '单只股票超过可投资产 10%（或重仓自家公司）', desc: '行业下行时，可能同时遭遇失业与账户腰斩。', warn: '建议：设好单票上限（建议 ≤5%），逢高分散。' },
    ],
    en: [
      { key: 'leverage', title: 'Margin, leverage, or options you don’t fully understand', desc: 'Borrowed money turns temporary drops into permanent ruin.', warn: 'Fix: Unwind leverage immediately.' },
      { key: 'highDebt', title: 'High-interest debt (>10% APR credit cards / loans)', desc: 'Paying off 20% debt is a guaranteed 20% after-tax return.', warn: 'Fix: Clear high-APR debt before adding stocks.' },
      { key: 'shortMoney', title: 'Money needed within 5 years sitting in stocks', desc: 'A firm deadline forces selling at the bottom.', warn: 'Fix: Move <5-yr cash to savings or T-bills.' },
      { key: 'concentration', title: 'Any single stock >10% (or heavy employer stock)', desc: 'A downturn can hit your job and portfolio together.', warn: 'Fix: Cap single-stock size (≤5%) and diversify.' },
    ],
  };

  const QUIZ_LIST = {
    zh: [
      { q: '1. 过去 3 年以上，自己选股真实收益跑赢宽基指数了吗？', o: ['没有 / 没算过', '差不多打平', '明显跑赢'] },
      { q: '2. 上一次市场大跌时，你实际做了什么？', o: ['恐慌卖出', '装死 / 没买', '按计划加仓'] },
      { q: '3. 每周花几小时研究公司业务（非盯盘）？', o: ['< 1 小时', '1–4 小时', '5 小时+'] },
      { q: '4. 能用一句话写出手里每只股票的卖出条件吗？', o: ['都不能', '部分能', '全部能'] },
      { q: '5. 能用大白话说清每家公司怎么赚钱吗？', o: ['不能', '部分能', '全部能'] },
      { q: '6. 多久看一次股票行情？', o: ['一天好几次', '每天一次', '每周或更少'] },
    ],
    en: [
      { q: '1. Beat a comparable index over 3+ years after costs?', o: ['No / Unsure', 'About even', 'Clearly yes'] },
      { q: '2. What did you do in the last major crash?', o: ['Sold in fear', 'Froze / Cash', 'Bought on plan'] },
      { q: '3. Weekly hours studying businesses (not prices)?', o: ['< 1 hr', '1–4 hrs', '5+ hrs'] },
      { q: '4. One-sentence sell clause for every holding?', o: ['None', 'Some', 'All'] },
      { q: '5. Explain how each business earns money & its moat?', o: ['No', 'Some', 'All'] },
      { q: '6. How often do you check prices?', o: ['Multiple/day', 'Daily', 'Weekly or less'] },
    ],
  };

  const sym = () => (state.currency === 'CNY' ? '¥' : '$');
  const fmt = (n) => `${sym()}${Math.round(Number(n) || 0).toLocaleString('en-US')}`;

  function compute() {
    const cash = Math.max(0, Number(state.cash) || 0);
    const spend = normalizeSpend(state.spend);
    const income = Math.max(0, Number(state.income) || 0);
    const invest = Math.max(0, Number(state.invest) || 0);
    const target = Math.max(1, Number(state.target) || 6);

    const runway = cash / spend;
    const totalFreedom = (cash + invest) / spend;
    const savingsRate = income > 0 ? ((income - spend) / income) * 100 : 0;
    const runwayFlag = runway < target;
    const flags = Object.values(state.audit).filter(Boolean).length + (runwayFlag ? 1 : 0);
    const score = state.quiz.reduce((a, b) => a + b, 0);
    const typeKey = score >= 10 ? 'analyst' : score >= 6 ? 'core' : 'index';
    return { cash, spend, income, invest, target, runway, totalFreedom, savingsRate, runwayFlag, flags, score, typeKey };
  }

  function investorMeta(typeKey, lang) {
    const m = {
      zh: {
        index: { name: '指数定投型', desc: '100% 宽基指数 + 现金跑道，把精力留给提升主动收入。' },
        core: { name: '核心+卫星型', desc: '85% 宽基打底，最多 15% 投研究透的个股（单票 ≤5%）。' },
        analyst: { name: '企业分析型', desc: '集中 5–10 家深度理解的企业，铁律：无决策卡片不买入。' },
      },
      en: {
        index: { name: 'Index Builder', desc: '100% broad index core + cash runway. Focus energy on earning.' },
        core: { name: 'Core & Conviction', desc: '85% broad index core + up to 15% researched picks (≤5% each).' },
        analyst: { name: 'Business Analyst', desc: '5–10 deeply understood businesses. Rule: No card, no buy.' },
      },
    };
    return m[lang][typeKey];
  }

  function verdictText(months, lang) {
    if (lang === 'zh') {
      if (months < 3) return '如果明天老板让你做违心的事，你可能还说不了「不」。';
      if (months < 6) return '你已经有了短暂喘息的底气，离安全线只差一步。';
      if (months < 12) return '一份烂工作，已经很难再困住你了。';
      return '你的时间，开始真正属于你自己。';
    }
    if (months < 3) return 'If asked to compromise tomorrow, saying "No" is still hard.';
    if (months < 6) return 'You have breathing room — one step away from real safety.';
    if (months < 12) return 'A bad job can no longer hold you hostage.';
    return 'Your time is truly starting to belong to you.';
  }

  // Smooth spring-like number animation for hero months
  function animateHeroNumber(targetMonths) {
    const el = document.getElementById('hero-num');
    const start = displayedMonths;
    const diff = targetMonths - start;
    if (Math.abs(diff) < 0.01) {
      displayedMonths = targetMonths;
      el.textContent = targetMonths.toFixed(1);
      return;
    }
    cancelAnimationFrame(rafId);
    const t0 = performance.now();
    const dur = 240;
    function frame(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      displayedMonths = start + diff * eased;
      el.textContent = displayedMonths.toFixed(1);
      if (p < 1) rafId = requestAnimationFrame(frame);
      else displayedMonths = targetMonths;
    }
    rafId = requestAnimationFrame(frame);
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._id);
    showToast._id = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function applyI18n() {
    const d = I18N[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (d[k] !== undefined) el.textContent = d[k];
    });
    document.querySelectorAll('.sym').forEach((el) => { el.textContent = sym(); });
    document.getElementById('lang-zh').classList.toggle('active', state.lang === 'zh');
    document.getElementById('lang-en').classList.toggle('active', state.lang === 'en');
    document.getElementById('cur-cny').classList.toggle('active', state.currency === 'CNY');
    document.getElementById('cur-usd').classList.toggle('active', state.currency === 'USD');
  }

  function paintSlider(el) {
    const min = Number(el.min) || 0;
    const max = Number(el.max) || 100;
    const val = Number(el.value) || 0;
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    el.style.background = `linear-gradient(to right, #1D1D1F ${pct}%, #E5E5EA ${pct}%)`;
  }

  function syncInputs() {
    const maxCash = state.currency === 'USD' ? 100000 : 300000;
    const maxSpend = state.currency === 'USD' ? 15000 : 50000;
    for (const id of ['in-cash', 'in-spend', 'in-income', 'in-invest']) {
      document.getElementById(id).step = 1;
    }
    document.getElementById('in-spend').min = MIN_SPEND;

    const rCash = document.getElementById('rng-cash');
    rCash.max = Math.max(maxCash, state.cash); rCash.step = 1; rCash.value = state.cash;
    paintSlider(rCash);
    const rSpend = document.getElementById('rng-spend');
    rSpend.step = 1; rSpend.min = MIN_SPEND; rSpend.max = Math.max(maxSpend, state.spend); rSpend.value = state.spend;
    paintSlider(rSpend);

    document.getElementById('in-cash').value = state.cash;
    document.getElementById('in-spend').value = state.spend;
    document.getElementById('in-income').value = state.income;
    document.getElementById('in-invest').value = state.invest;
    document.getElementById('in-target').value = state.target;
    document.getElementById('in-crash-pct').value = state.crashPct;
    document.getElementById('in-crash-call').value = state.crashCall;
    document.getElementById('in-crash-days').value = state.crashDays;
  }

  function render() {
    const c = compute();
    const meta = investorMeta(c.typeKey, state.lang);

    // View 1 Hero
    animateHeroNumber(c.runway);
    const stateCls = c.runway < 3 ? 'state-low' : c.runway < 6 ? 'state-mid' : 'state-good';
    document.getElementById('hero-num').className = `hero-big-num ${stateCls}`;

    const fill = document.getElementById('ruler-fill');
    fill.style.width = `${Math.min(100, (c.runway / 12) * 100)}%`;
    fill.className = `ruler-fill ${stateCls}`;

    document.getElementById('hero-verdict').textContent = verdictText(c.runway, state.lang);
    document.getElementById('savings-inline').textContent = state.lang === 'zh'
      ? `储蓄率 ${c.savingsRate.toFixed(0)}%`
      : `Savings ${c.savingsRate.toFixed(0)}%`;

    // Quiet double-leverage whisper under spend slider
    const { cutAmt, cutGain, raiseGain } = compareSavings(c);
    const extra = Math.max(0, cutGain - raiseGain).toFixed(1);
    const zh = state.lang === 'zh';
    let message;
    if (!cutAmt) {
      message = zh ? '已达到最低月支出，暂不计算节支效果。' : 'At the minimum monthly spend.';
    } else if (cutGain === 0) {
      message = zh ? `每月少花 ${fmt(cutAmt)} 后，一年后仍无剩余现金。`
        : `Even after cutting ${fmt(cutAmt)}/mo, no cash would remain after one year.`;
    } else {
      message = zh
        ? `若每月少花 ${fmt(cutAmt)}，1 年后多出 +${cutGain.toFixed(1)} 个月自由（比加薪同等金额多 ${extra} 个月）`
        : `Cutting ${fmt(cutAmt)}/mo adds +${cutGain.toFixed(1)} months in 1 year (${extra} mo more than an equal raise).`;
    }
    document.getElementById('leverage-whisper').textContent = message;

    paintSlider(document.getElementById('rng-cash'));
    paintSlider(document.getElementById('rng-spend'));

    // View 2 Audit (include auto-checked runway row #1 so 5/5 logic is crystal-clear)
    const runwayAutoHtml = `
      <div class="audit-row ${c.runwayFlag ? 'flagged' : ''}">
        <div class="audit-text">
          <h4>${state.lang === 'zh' ? `现金跑道（当前 ${c.runway.toFixed(1)} 个月 / 目标 ${c.target} 个月）` : `Cash Runway (${c.runway.toFixed(1)} mo / ${c.target} mo target)`}</h4>
          <p>${state.lang === 'zh' ? '由第 1 步自动检测：跑道不足时，失业或意外会逼你在底部卖资产。' : 'Auto-checked from Step 1: thin runway forces selling at the bottom.'}</p>
          <div class="audit-warn">${state.lang === 'zh' ? `建议：优先将现金补足至 ${fmt(c.spend * c.target)}，再扩大风险资产。` : `Fix: Build cash to ${fmt(c.spend * c.target)} before adding risk.`}</div>
        </div>
        <span style="font-size:12px;font-weight:600;padding:5px 12px;border-radius:980px;background:${c.runwayFlag ? 'rgba(217,48,37,0.1)' : 'rgba(29,131,72,0.1)'};color:${c.runwayFlag ? 'var(--red)' : 'var(--green)'};flex-shrink:0;">
          ${c.runwayFlag ? (state.lang === 'zh' ? '待补足' : 'Low') : (state.lang === 'zh' ? '已达标' : 'Safe')}
        </span>
      </div>
    `;
    const auditHtml = runwayAutoHtml + AUDIT_LIST[state.lang].map((it) => {
      const checked = !!state.audit[it.key];
      return `
        <div class="audit-row ${checked ? 'flagged' : ''}">
          <div class="audit-text">
            <h4>${it.title}</h4>
            <p>${it.desc}</p>
            <div class="audit-warn">${it.warn}</div>
          </div>
          <label class="ios-switch">
            <input type="checkbox" data-audit="${it.key}" ${checked ? 'checked' : ''}>
            <span class="ios-slider"></span>
          </label>
        </div>
      `;
    }).join('');
    document.getElementById('audit-list').innerHTML = auditHtml;

    const half = c.invest * 0.5;
    document.getElementById('stress-loss').textContent = `-${fmt(half)}`;
    document.getElementById('stress-sub').textContent = state.lang === 'zh'
      ? `投资账户从 ${fmt(c.invest)} 跌到 ${fmt(half)}（需涨 +100% 回本）`
      : `Drops from ${fmt(c.invest)} to ${fmt(half)} (+100% needed to recover)`;
    const stBtn = document.getElementById('btn-stress-toggle');
    stBtn.textContent = state.stressPass ? I18N[state.lang].stressOk : I18N[state.lang].stressFail;
    stBtn.style.background = state.stressPass ? 'var(--surface)' : 'var(--red)';
    stBtn.style.color = state.stressPass ? 'var(--green)' : '#FFF';

    // View 3 Quiz
    document.getElementById('quiz-list').innerHTML = QUIZ_LIST[state.lang].map((item, qi) => `
      <div>
        <div class="q-title">${item.q}</div>
        <div class="q-opts">
          ${item.o.map((opt, oi) => `<button type="button" class="q-btn ${state.quiz[qi] === oi ? 'selected' : ''}" data-qi="${qi}" data-oi="${oi}">${opt}</button>`).join('')}
        </div>
      </div>
    `).join('');
    document.getElementById('mirror-name').textContent = `${meta.name} (${c.score} / 12)`;
    document.getElementById('mirror-desc').textContent = meta.desc;

    // View 4 Crash Letter
    document.getElementById('seal-pct').textContent = `-${state.crashPct}%`;
    document.getElementById('btn-unseal').textContent = state.lang === 'zh'
      ? `模拟暴跌 -${state.crashPct}% · 拆封阅读`
      : `Simulate -${state.crashPct}% Crash · Unseal`;
    const callWho = state.crashCall.trim() || (state.lang === 'zh' ? '最信任的朋友' : 'a trusted friend');
    document.getElementById('unsealed-body').innerHTML = state.lang === 'zh'
      ? `此刻的你一定很慌。但清醒的时候你早就知道：伯克希尔历史上腰斩过 3 次；过去 20 年错过涨幅最好的 10 天，总收益直接砍半。<br><br>记住，你手里还有 <strong>${c.runway.toFixed(1)} 个月</strong> 的现金跑道，天塌不下来。<br>在卖出任何核心资产前，先给 <strong>${esc(callWho)}</strong> 打一通电话，并<strong>强制冷静等待 ${state.crashDays} 天</strong>。<br><br>只有三种情况允许破例：财务造假、家里急需救命钱、或公司基本面彻底坏死——绝不是因为股价跌了。`
      : `Right now you're scared. When you were calm, you knew this: Berkshire fell ~50% three times, and missing the 10 best days over 20 years cut returns in half.<br><br>You have <strong>${c.runway.toFixed(1)} months</strong> of cash runway. Nothing is forcing your hand.<br>Before selling anything, call <strong>${esc(callWho)}</strong> and wait <strong>${state.crashDays} full days</strong>.<br><br>Exceptions: fraud, urgent cash emergency, or a broken business thesis — never a falling price alone.`;

    // View 5 Manual & Share Card
    const now = new Date();
    const dStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    document.getElementById('manual-dates').textContent = dStr;

    const rows = state.lang === 'zh' ? [
      ['自由月数', `现金跑道 <strong>${c.runway.toFixed(1)} 个月</strong>（目标 ${c.target} 个月）｜ 含投资总计 ${c.totalFreedom.toFixed(1)} 个月`],
      ['真实底账', `月开销 ${fmt(c.spend)} ｜ 月入 ${fmt(c.income)} ｜ 真实储蓄率 <strong>${c.savingsRate.toFixed(1)}%</strong>`],
      ['归零审计', c.flags === 0 ? '5 / 5 全部通过' : `${5 - c.flags} / 5 通过（${c.flags} 项待修）` + (state.stressPass ? '' : ' · 需降仓位')],
      ['投资者定位', `<strong>${meta.name}</strong>（${c.score}/12）｜ ${meta.desc}`],
      ['暴跌信底线', `回撤 <strong>-${state.crashPct}%</strong> 拆封：先联系 <strong>${esc(callWho)}</strong>，强制冷静 <strong>${state.crashDays} 天</strong>`],
    ] : [
      ['Months of Freedom', `Cash runway <strong>${c.runway.toFixed(1)} mo</strong> (target ${c.target} mo) | Total ${c.totalFreedom.toFixed(1)} mo`],
      ['Balance Sheet', `Spend ${fmt(c.spend)}/mo | Income ${fmt(c.income)}/mo | Savings <strong>${c.savingsRate.toFixed(1)}%</strong>`],
      ['Zero Audit', `${5 - c.flags} / 5 Passed`],
      ['Investor Type', `<strong>${meta.name}</strong> (${c.score}/12) | ${meta.desc}`],
      ['Crash Letter', `At <strong>-${state.crashPct}%</strong>: call <strong>${esc(callWho)}</strong> and wait <strong>${state.crashDays} days</strong>`],
    ];
    document.getElementById('manual-table').innerHTML = rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');

    drawShareCard(c, meta);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function drawShareCard(c, meta) {
    const canvas = document.getElementById('share-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1200, H = 675;

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(1, '#F5F5F7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#86868B';
    ctx.font = '600 18px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('Wealth Day', 84, 86);
    ctx.textAlign = 'right';
    ctx.fillText(state.lang === 'zh' ? '金额已脱敏' : 'Balances hidden', W - 84, 86);
    ctx.textAlign = 'left';

    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(84, 112, W - 168, 1);

    ctx.fillStyle = '#6E6E73';
    ctx.font = '500 22px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '当前现金跑道（随时能说「不」的时间）' : 'Cash Runway (Time you can say No)', 84, 182);

    const numStr = c.runway.toFixed(1);
    ctx.fillStyle = '#1D1D1F';
    ctx.font = '700 156px -apple-system, "SF Pro Display", "Helvetica Neue", sans-serif';
    ctx.fillText(numStr, 78, 342);
    const numW = ctx.measureText(numStr).width;

    ctx.fillStyle = '#6E6E73';
    ctx.font = '500 36px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '个月' : 'months', 96 + numW, 338);

    ctx.fillStyle = '#86868B';
    ctx.font = '400 21px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(verdictText(c.runway, state.lang), 84, 404);

    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(84, 456, W - 168, 1);

    const cols = [
      { label: state.lang === 'zh' ? '真实储蓄率' : 'Savings Rate', val: `${c.savingsRate.toFixed(0)}%`, color: c.savingsRate >= 25 ? '#1D8348' : '#1D1D1F' },
      { label: state.lang === 'zh' ? '归零排雷' : 'Zero Audit', val: `${5 - c.flags} / 5`, color: c.flags === 0 ? '#1D8348' : '#D93025' },
      { label: state.lang === 'zh' ? '诚实之镜' : 'Investor Type', val: `${meta.name}`, color: '#1D1D1F' },
    ];
    cols.forEach((col, i) => {
      const x = 84 + i * 355;
      ctx.fillStyle = '#86868B';
      ctx.font = '500 17px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(col.label, x, 504);
      ctx.fillStyle = col.color;
      ctx.font = '700 32px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(col.val, x, 548);
    });

    ctx.fillStyle = '#86868B';
    ctx.font = '500 17px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(state.lang === 'zh' ? '不上班，你的钱够花几个月？' : 'No paycheck. How many months left?', 84, 626);
    ctx.textAlign = 'right';
    ctx.fillText('fangx-ai.github.io/wealth-day · @Fangxin95399', W - 84, 626);
    ctx.textAlign = 'left';
  }

  function goToStep(step) {
    state.step = Number(step);
    document.body.classList.remove('crash-dark');
    saveState();
    document.querySelectorAll('.step-dots button').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.step) === state.step);
    });
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${state.step}`);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindEvents() {
    document.getElementById('brand-home').addEventListener('click', () => goToStep(1));
    document.querySelectorAll('.step-dots button').forEach((b) => b.addEventListener('click', () => goToStep(b.dataset.step)));
    document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => goToStep(b.dataset.goto)));

    // Sync sliders & numeric inputs
    for (const [id, key] of [['cash', 'cash'], ['spend', 'spend'], ['income', 'income'],
      ['invest', 'invest'], ['target', 'target'], ['crash-pct', 'crashPct'], ['crash-days', 'crashDays']]) {
      const field = document.getElementById('in-' + id);
      const slider = document.getElementById('rng-' + id);
      function update(event) {
        state[key] = normalizeInput(key, event.target.value);
        if (slider) {
          slider.max = Math.max(Number(slider.max), state[key]);
          slider.value = state[key];
        }
        if (event.target === slider) field.value = state[key];
        saveState();
        render();
      }
      field.addEventListener('input', update);
      field.addEventListener('blur', () => { field.value = state[key]; });
      if (slider) slider.addEventListener('input', update);
    }
    document.getElementById('in-crash-call').addEventListener('input', (e) => {
      state.crashCall = e.target.value; saveState(); render();
    });

    document.getElementById('btn-toggle-more').addEventListener('click', () => {
      const box = document.getElementById('more-fields');
      const open = box.classList.toggle('open');
      document.getElementById('btn-toggle-more').textContent = open ? I18N[state.lang].moreBtnClose : I18N[state.lang].moreBtn;
    });

    document.getElementById('audit-list').addEventListener('change', (e) => {
      const key = e.target.dataset.audit;
      if (!key) return;
      state.audit[key] = e.target.checked;
      saveState(); render();
    });

    document.getElementById('btn-stress-toggle').addEventListener('click', () => {
      state.stressPass = !state.stressPass; saveState(); render();
    });

    document.getElementById('quiz-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.q-btn');
      if (!btn) return;
      state.quiz[Number(btn.dataset.qi)] = Number(btn.dataset.oi);
      saveState(); render();
    });

    // Crash Letter Dark-Mode Unseal Ritual
    document.getElementById('btn-unseal').addEventListener('click', () => document.body.classList.add('crash-dark'));
    document.getElementById('btn-reseal').addEventListener('click', () => document.body.classList.remove('crash-dark'));

    // Language & Currency
    document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
      state.lang = b.dataset.lang; saveState(); applyI18n(); render();
    }));
    document.querySelectorAll('[data-currency]').forEach((b) => b.addEventListener('click', () => {
      state.currency = b.dataset.currency; saveState(); syncInputs(); applyI18n(); render();
    }));

    // Step 5 Actions
    document.getElementById('btn-download-share').addEventListener('click', () => {
      const a = document.createElement('a');
      a.download = 'wealth-day-freedom.png';
      a.href = document.getElementById('share-canvas').toDataURL('image/png');
      a.click();
      showToast(I18N[state.lang].toastSaved);
    });

    document.getElementById('btn-share-x').addEventListener('click', () => {
      const c = compute();
      const meta = investorMeta(c.typeKey, state.lang);
      const txt = state.lang === 'zh'
        ? `算了一下我的「自由月数」：当前现金跑道 ${c.runway.toFixed(1)} 个月，储蓄率 ${c.savingsRate.toFixed(0)}%，归零排雷 ${5 - c.flags}/5，诚实之镜定位：${meta.name}。\n\n你也可以 3 分钟测一下（纯本地不上传）：https://fangx-ai.github.io/wealth-day/`
        : `Just calculated my Months of Freedom: ${c.runway.toFixed(1)} months cash runway, ${c.savingsRate.toFixed(0)}% savings rate, ${5 - c.flags}/5 Zero Audit, Investor Type: ${meta.name}.\n\nTry it locally in 3 min: https://fangx-ai.github.io/wealth-day/`;
      window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(txt)}`, '_blank', 'noopener');
    });

    document.getElementById('btn-copy-prompt').addEventListener('click', async () => {
      const c = compute();
      const meta = investorMeta(c.typeKey, state.lang);
      const text = state.lang === 'zh'
        ? `你是冷静诚实的私人财富教练（基于 Wealth Day 体系）。我的真实数据：现金 ${fmt(c.cash)}、月开销 ${fmt(c.spend)}（跑道 ${c.runway.toFixed(1)} 个月）、月入 ${fmt(c.income)}（储蓄率 ${c.savingsRate.toFixed(0)}%）、可投资资产 ${fmt(c.invest)}、归零排雷 ${5 - c.flags}/5、投资者定位 ${meta.name}（${c.score}/12分）。请直接指出我最危险的 2 个财务漏洞，并给我一份未来 12 个月按月可执行的行动清单。`
        : `Act as a calm, brutally honest Wealth Day coach. My numbers: cash ${fmt(c.cash)}, spend ${fmt(c.spend)}/mo (${c.runway.toFixed(1)} mo runway), income ${fmt(c.income)}/mo (${c.savingsRate.toFixed(0)}% savings), investable ${fmt(c.invest)}, Zero Audit ${5 - c.flags}/5, type ${meta.name} (${c.score}/12). Point out my 2 biggest blind spots and give a concrete 12-month plan.`;
      try { await navigator.clipboard.writeText(text); showToast(I18N[state.lang].toastCopied); }
      catch { prompt('Copy Prompt:', text); }
    });

    document.getElementById('btn-print').addEventListener('click', () => window.print());
  }

  syncInputs();
  applyI18n();
  bindEvents();
  render();
  goToStep(state.step || 1);
})();
