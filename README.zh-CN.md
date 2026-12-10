<div align="center">

# Wealth Day

### 不上班，你的钱够花几个月？

不算账户余额，只算你能对不想干的事说「不」的时间。  
灵感源自 X 2000 万阅读长文《How to master the game of money》，3 分钟帮你算清**自由月数**、完成**归零审计**与**诚实之镜自测**，一键生成可打印的**《一页纸个人财富操作手册》**与**脱敏晒图卡**。

<p>
  <a href="https://fangx-ai.github.io/wealth-day/"><strong>立即在线体验 →</strong></a>
  &nbsp;·&nbsp;
  <a href="./README.md"><strong>English README</strong></a>
  &nbsp;·&nbsp;
  <a href="https://x.com/Fangxin95399"><strong>关注作者 @Fangxin95399</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/在线体验-fangx--ai.github.io%2Fwealth--day-0071E3?style=flat-square" alt="Live Demo">
  <img src="https://img.shields.io/badge/隐私安全-100%25%20纯本地计算%20·%20零上传-1D8348?style=flat-square" alt="100% Local">
  <img src="https://img.shields.io/badge/零依赖-纯静态%20HTML%2FCSS%2FJS-1D1D1F?style=flat-square" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/双语支持-中文%20%2F%20EN%20·%20¥%20%2F%20$-6E6E73?style=flat-square" alt="Bilingual">
  <img src="https://img.shields.io/badge/开源协议-MIT-black?style=flat-square" alt="MIT License">
</p>

<br>

<a href="https://fangx-ai.github.io/wealth-day/">
  <img src="./docs/preview-hero-v2.png" alt="Wealth Day 极简首屏" width="880">
</a>

</div>

---

## 为什么要做这个工具？

昨天英文 X 上那篇 32 分钟长文《How to master the game of money》36 小时干到近 2000 万阅读、7.3 万收藏——但实话实说，收藏的人多，真会花 6 小时拿纸笔算完所有步骤的人不到 5%。

所以我把整套「财富日（Wealth Day）」框架做成了一个极简、克制、免登录的本地小网页：

1. **零阻力极简首屏**：拖动「随时可用现金」和「每月真实花销」两根滑块，超大数字平滑缓动滚动，12 个月时间刻度尺实时变色，下方自动提示“砍固定开销比加薪快一倍”的真实差距。
2. **归零审计 + 50% 暴跌压力测试**：自动检测现金跑道是否达标，逐项排查杠杆、高息债、5 年内刚需资金和单票集中风险。
3. **诚实之镜（6 题自测）**：客观判断自己属于「指数定投型 / 核心+卫星型 / 企业分析型」，避免拿 3 分水平装 12 分大神。
4. **暗黑模式「暴跌信」拆封仪式**：提前写好触发回撤线、联系人和强制冷静天数；点击「模拟暴跌 -30% · 拆封阅读」，页面平滑暗场，提前感受暴跌那天的冷静。
5. **一键交付四件套**：
   - 导出**自动隐藏具体金额的隐私脱敏晒图卡 PNG**（放心发 X / 小红书）；
   - 一键发到 X 晒结果；
   - 一键复制**自动带入你真实数据的 AI 深度体检 Prompt**（直丢 Claude / ChatGPT / DeepSeek）；
   - 原生纯净 `@media print` 排版，直接打印 A4 一页纸操作手册贴桌边。

---

## 界面预览

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/preview-crash-dark.png" alt="暗黑模式暴跌信拆封" width="100%">
      <br>
      <sub><b>暗黑模式暴跌信拆封</b> — 点击模拟暴跌平滑切入暗场</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/preview-share-card.png" alt="隐私脱敏晒图卡" width="100%">
      <br>
      <sub><b>隐私脱敏卡片</b> — 自动隐藏存款与收入金额，只晒自由月数</sub>
    </td>
  </tr>
</table>

---

## 隐私与极简架构

- **100% 浏览器本地运行**：无后端、无登录、无埋点统计，你的数字只保存在本机浏览器 `localStorage`，永不离开你的设备。
- **零第三方依赖**：整个项目只有 3 个核心文件（`index.html`、`styles.css`、`app.js`），无需 `npm install`，双击即可运行，3 秒部署到 GitHub Pages / Cloudflare Pages / Vercel。
- **中英双语 & 双币种**：右上角一键切换 `中 / EN` 与 `¥ / $`。

---

## 本地运行 / 一键部署

```bash
git clone https://github.com/Fangx-AI/wealth-day.git
cd wealth-day
# 直接双击 index.html，或本地起静态服务：
npx serve .
```

---

## 致谢与免责声明

- 由一人公司开发者 **[@Fangxin95399](https://x.com/Fangxin95399)** 设计与开发。
- 灵感致敬 Noah **[@antibearthesis](https://x.com/antibearthesis)** 的长文《How to master the game of money》。
- 仅供个人财务梳理与学习参考，不构成任何投资建议。

<div align="center">
  <br>
  <b>如果这个小工具帮你算清了自己的「自由月数」，欢迎点一颗 ⭐ Star！</b>
</div>
