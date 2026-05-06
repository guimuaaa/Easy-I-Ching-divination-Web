# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

易经占卜 — 纯静态 Web 应用，支持金钱卦（三枚铜钱抛六次）和梅花易数（以数起卦）两种占卜方式。

## 开发方式

无构建工具，直接用浏览器打开 `index.html` 即可运行。

## 架构

### JS 文件加载顺序（依赖链）

所有脚本使用全局变量，**加载顺序不可更改**：

1. `js/trigrams.js` — 八卦定义、`TRIGRAM_BY_ID`/`TRIGRAM_BY_BINARY` 查找表、数字取卦
2. `js/data.js` — 六十四卦完整数据（卦辞、爻辞、解读）、`HEX_BY_BINARY`/`HEX_BY_ID` 查找表
3. `js/engine.js` — 占卜逻辑：`tossCoins()`、`coinDivination()`、`plumBlossomDivination()`（使用 crypto.getRandomValues）
4. `js/renderer.js` — DOM 渲染：`renderLine()`、`renderHexagram()`、`renderTrigram()`、`renderResult()`
5. `js/app.js` — 状态机、屏幕切换、事件绑定、入口初始化

### 全局数据

- `TRIGRAMS` / `TRIGRAM_BY_ID` / `TRIGRAM_BY_BINARY`（trigrams.js）
- `HEXAGRAMS` / `HEX_BY_BINARY` / `HEX_BY_ID`（data.js）
- 二进制字符串编码：6 位 bottom-to-top，`1`=阳 `0`=阴，如 `111111`=乾

### 屏幕状态机

4 个屏幕由 CSS `.screen.active` 控制显隐，`app.js` 中的 `showScreen()` 切换：
- `method` → 方法选择（金钱卦 / 梅花易数）
- `coin` → 抛硬币交互（6 次，每次抛 3 枚）
- `plum` → 梅花易数参数输入（日期模式 / 手动数字）
- `result` → 结果展示（本卦、变卦、互卦、解读）

### 占卜结果结构

```js
{
  method: 'coin' | 'plumBlossom',
  originalHexagram,   // 本卦 (HEXAGRAMS item)
  changedHexagram,    // 变卦 (null if 静卦)
  mutualHexagram,     // 互卦 (仅梅花易数)
  changingPositions,  // 变爻位置数组 [1-6]
  lines,              // 金钱卦才有：6次抛掷详细数据
  calculation,        // 梅花易数才有：推算过程数字
  ...
}
```

## 注意事项

- data.js 约 67KB，包含全部 64 卦数据，修改卦辞/解读时在此文件操作
- 所有 JS 变量挂全局，注意命名冲突
- 移动端优先设计（max-width: 520px）
- 字体优先使用楷体系列（STKaiti, KaiTi）
