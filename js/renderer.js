// 渲染一条爻 (line index 0-5, 0=初爻 bottom)
function renderLine(lineData, hexagramData, options = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'line-wrap';

  const pos = lineData.position || (options.position);
  // lineData: { isYang, isChanging, sum, name } from engine
  // or from hexagram binary string

  const isYang = lineData.isYang !== undefined ? lineData.isYang : (lineData === '1' || lineData === 1);
  const isChanging = lineData.isChanging || false;

  // Line bar
  const lineEl = document.createElement('div');
  lineEl.className = 'line ' + (isYang ? 'yang' : 'yin');
  if (isChanging) lineEl.classList.add('changing');

  if (isYang) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    lineEl.appendChild(bar);
  } else {
    const bar1 = document.createElement('div');
    bar1.className = 'bar bar-left';
    const bar2 = document.createElement('div');
    bar2.className = 'bar bar-right';
    lineEl.appendChild(bar1);
    lineEl.appendChild(bar2);
  }

  // Changing marker
  if (isChanging) {
    const marker = document.createElement('span');
    marker.className = 'change-marker';
    marker.textContent = isYang ? '○' : '×';
    lineEl.appendChild(marker);
  }

  // Label
  if (options.showLabels !== false && hexagramData) {
    const label = document.createElement('span');
    label.className = 'line-label';
    label.textContent = hexagramData.lines[pos - 1].label;
    wrap.appendChild(label);
  }

  wrap.appendChild(lineEl);
  return wrap;
}

// 从binary string渲染完整卦象
function renderHexagram(container, hexagramData, lineResults, options = {}) {
  container.innerHTML = '';
  const hexEl = document.createElement('div');
  hexEl.className = 'hexagram';

  if (!hexagramData) {
    hexEl.innerHTML = '<p class="error-msg">卦象数据未找到</p>';
    container.appendChild(hexEl);
    return;
  }

  // 从下往上存储，从上往下显示 (line 6 on top)
  for (let pos = 6; pos >= 1; pos--) {
    const binaryChar = hexagramData.binary[pos - 1];
    const lineDetail = lineResults ? lineResults.find(l => l.position === pos) : null;
    const lineData = lineDetail || { isYang: binaryChar === '1', isChanging: false };
    lineData.position = pos;

    const lineEl = renderLine(lineData, hexagramData, { ...options, position: pos });
    hexEl.appendChild(lineEl);
  }

  container.appendChild(hexEl);
}

// 渲染简化的3爻卦 (用于显示上下卦)
function renderTrigram(container, trigramData, label) {
  const wrap = document.createElement('div');
  wrap.className = 'trigram-display';

  if (label) {
    const lbl = document.createElement('span');
    lbl.className = 'trigram-label';
    lbl.textContent = label;
    wrap.appendChild(lbl);
  }

  const triEl = document.createElement('div');
  triEl.className = 'trigram-lines';

  const binary = trigramData.binary;
  for (let i = 2; i >= 0; i--) {
    const lineEl = document.createElement('div');
    lineEl.className = 'line mini ' + (binary[i] === '1' ? 'yang' : 'yin');
    if (binary[i] === '1') {
      const bar = document.createElement('div');
      bar.className = 'bar';
      lineEl.appendChild(bar);
    } else {
      const b1 = document.createElement('div'); b1.className = 'bar bar-left';
      const b2 = document.createElement('div'); b2.className = 'bar bar-right';
      lineEl.appendChild(b1); lineEl.appendChild(b2);
    }
    triEl.appendChild(lineEl);
  }

  wrap.appendChild(triEl);
  container.appendChild(wrap);
}

// 渲染结果页的完整内容
function renderResult(container, divResult) {
  container.innerHTML = '';

  if (!divResult) {
    container.innerHTML = '<p class="error-msg">占卜结果生成失败，请重试。</p>';
    return;
  }

  const frag = document.createDocumentFragment();

  // ---- 本卦 ----
  const secOriginal = document.createElement('section');
  secOriginal.className = 'result-section';
  secOriginal.innerHTML = '<h3 class="section-title">本卦</h3>';

  if (divResult.originalHexagram) {
    const nameEl = document.createElement('div');
    nameEl.className = 'hexagram-name';
    nameEl.textContent = divResult.originalHexagram.name;
    secOriginal.appendChild(nameEl);

    const hexContainer = document.createElement('div');
    hexContainer.className = 'hexagram-container';
    renderHexagram(hexContainer, divResult.originalHexagram, divResult.lines || null, { showLabels: true });
    secOriginal.appendChild(hexContainer);

    // 卦辞
    const judgment = document.createElement('p');
    judgment.className = 'judgment-text';
    judgment.textContent = divResult.originalHexagram.judgment;
    secOriginal.appendChild(judgment);

    // 变爻爻辞
    if (divResult.changingPositions && divResult.changingPositions.length > 0) {
      const changingTitle = document.createElement('h4');
      changingTitle.className = 'subsection-title';
      changingTitle.textContent = '变爻爻辞';
      secOriginal.appendChild(changingTitle);

      divResult.changingPositions.forEach(pos => {
        const lineData = divResult.originalHexagram.lines[pos - 1];
        const p = document.createElement('p');
        p.className = 'yao-text changing-line';
        p.innerHTML = '<strong>' + lineData.label + '</strong>：' + lineData.text;
        secOriginal.appendChild(p);
      });
    }

    // 用九/用六
    if (divResult.allChanging && divResult.originalHexagram.allChanging) {
      const p = document.createElement('p');
      p.className = 'yao-text changing-line';
      p.textContent = divResult.originalHexagram.allChanging;
      secOriginal.appendChild(p);
    }
  } else {
    secOriginal.innerHTML += '<p class="error-msg">本卦数据未找到</p>';
  }
  frag.appendChild(secOriginal);

  // ---- 变卦 ----
  if (divResult.changedHexagram && (divResult.changingPositions?.length > 0 || divResult.method === 'plumBlossom')) {
    const secChanged = document.createElement('section');
    secChanged.className = 'result-section';

    const isPlum = divResult.method === 'plumBlossom';
    const isSame = divResult.originalBinary === divResult.changedBinary;

    if (isSame) {
      secChanged.innerHTML = '<h3 class="section-title">变卦（与本卦相同）</h3>';
    } else {
      secChanged.innerHTML = '<h3 class="section-title">变卦</h3>';
    }

    const nameEl = document.createElement('div');
    nameEl.className = 'hexagram-name';
    nameEl.textContent = divResult.changedHexagram ? divResult.changedHexagram.name : '未知';
    secChanged.appendChild(nameEl);

    const hexContainer = document.createElement('div');
    hexContainer.className = 'hexagram-container';
    if (divResult.changedHexagram) {
      renderHexagram(hexContainer, divResult.changedHexagram, null, { showLabels: true });
    }
    secChanged.appendChild(hexContainer);

    if (divResult.changedHexagram) {
      const p = document.createElement('p');
      p.className = 'judgment-text';
      p.textContent = divResult.changedHexagram.judgment;
      secChanged.appendChild(p);
    }

    frag.appendChild(secChanged);
  }

  // ---- 互卦 (梅花易数) ----
  if (divResult.mutualHexagram && divResult.method === 'plumBlossom') {
    const secMutual = document.createElement('section');
    secMutual.className = 'result-section';
    secMutual.innerHTML = '<h3 class="section-title">互卦</h3>';

    const nameEl = document.createElement('div');
    nameEl.className = 'hexagram-name';
    nameEl.textContent = divResult.mutualHexagram.name;
    secMutual.appendChild(nameEl);

    const hexContainer = document.createElement('div');
    hexContainer.className = 'hexagram-container';
    renderHexagram(hexContainer, divResult.mutualHexagram, null, { showLabels: true });
    secMutual.appendChild(hexContainer);

    const p = document.createElement('p');
    p.className = 'judgment-text';
    p.textContent = divResult.mutualHexagram.judgment;
    secMutual.appendChild(p);

    frag.appendChild(secMutual);
  }

  // ---- 梅花易数计算过程 ----
  if (divResult.calculation) {
    const secCalc = document.createElement('section');
    secCalc.className = 'result-section calc-section';
    secCalc.innerHTML = '<h3 class="section-title">推算过程</h3>';

    const calc = divResult.calculation;
    const lines = [
      '上卦数：' + calc.upperNum + ' ÷ 8 余 ' + calc.upperRem + ' → ' + (calc.upperRem === 0 ? '8(坤)' : calc.upperRem) + ' ' + divResult.upperTrigram.name + '卦 ' + divResult.upperTrigram.symbol,
      '下卦数：' + calc.lowerNum + ' ÷ 8 余 ' + calc.lowerRem + ' → ' + (calc.lowerRem === 0 ? '8(坤)' : calc.lowerRem) + ' ' + divResult.lowerTrigram.name + '卦 ' + divResult.lowerTrigram.symbol,
      '动爻数：' + calc.movingNum + ' ÷ 6 余 ' + calc.movingRem + ' → ' + (calc.movingRem === 0 ? '6(上爻)' : '第' + calc.movingRem + '爻') + '动'
    ];

    lines.forEach(line => {
      const p = document.createElement('p');
      p.className = 'calc-line';
      p.textContent = line;
      secCalc.appendChild(p);
    });

    frag.appendChild(secCalc);
  }

  // ---- 解读 ----
  if (divResult.originalHexagram) {
    const secInterp = document.createElement('section');
    secInterp.className = 'result-section interpretation-section';
    secInterp.innerHTML = '<h3 class="section-title">卦象解读</h3>';

    const p1 = document.createElement('p');
    p1.className = 'interpretation-text';
    p1.textContent = divResult.originalHexagram.interpretation;
    secInterp.appendChild(p1);

    const h4 = document.createElement('h4');
    h4.className = 'subsection-title';
    h4.textContent = '建议';
    secInterp.appendChild(h4);

    const p2 = document.createElement('p');
    p2.className = 'advice-text';
    p2.textContent = divResult.originalHexagram.advice;
    secInterp.appendChild(p2);

    frag.appendChild(secInterp);
  }

  container.appendChild(frag);
}
