// App State Machine

const state = {
  screen: 'method',
  method: null,
  coinToss: {
    currentToss: 0,  // 0-5
    results: [],
    completed: false
  },
  plumParams: {
    mode: 'date',
    num1: '',
    num2: '',
    num3: ''
  },
  result: null
};

// DOM refs
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const screenMethod = $('#screen-method');
const screenCoin = $('#screen-coin');
const screenPlum = $('#screen-plum');
const screenResult = $('#screen-result');

// Show a specific screen
function showScreen(name) {
  [screenMethod, screenCoin, screenPlum, screenResult].forEach(s => s.classList.remove('active'));
  const map = { method: screenMethod, coin: screenCoin, plum: screenPlum, result: screenResult };
  if (map[name]) map[name].classList.add('active');
  state.screen = name;
  window.scrollTo(0, 0);
}

// Back buttons
$$('.btn-back').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.goto;
    if (target === 'method') {
      resetState();
      showScreen('method');
    }
  });
});

function resetState() {
  state.method = null;
  state.coinToss = { currentToss: 0, results: [], completed: false };
  state.plumParams = { mode: 'date', num1: '', num2: '', num3: '' };
  state.result = null;
  // Reset coin UI
  $('#hexagram-preview').innerHTML = '';
  $('#toss-result').style.display = 'none';
  $('#btn-view-result').style.display = 'none';
  $('#btn-toss').style.display = '';
  updateTossProgress();
  updateTossHint();
}

// === Method Selection ===
$$('.method-card').forEach(card => {
  card.addEventListener('click', () => {
    const method = card.dataset.method;
    state.method = method;
    if (method === 'coin') {
      showScreen('coin');
    } else if (method === 'plum') {
      showScreen('plum');
    }
  });
});

// === Coin Toss ===

function updateTossProgress() {
  const dots = $$('#toss-progress .dot');
  dots.forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i < state.coinToss.currentToss) dot.classList.add('done');
    else if (i === state.coinToss.currentToss) dot.classList.add('active');
  });
}

function updateTossHint() {
  const hint = $('#toss-hint');
  if (state.coinToss.completed) {
    hint.textContent = '六次抛掷完成，请查看结果';
  } else {
    hint.textContent = '第 ' + (state.coinToss.currentToss + 1) + ' 次抛掷，共六次';
  }
}

function updateCoinDisplay(result) {
  const coinEls = [$('#coin1'), $('#coin2'), $('#coin3')];
  coinEls.forEach((coin, i) => {
    const isHead = result.coinValues[i] === 3;
    coin.className = 'coin ' + (isHead ? 'heads' : 'tails');
    coin.querySelector('.coin-face').textContent = isHead ? '正' : '反';
  });
}

function resetCoinDisplay() {
  const coinEls = [$('#coin1'), $('#coin2'), $('#coin3')];
  coinEls.forEach(coin => {
    coin.className = 'coin';
    coin.querySelector('.coin-face').textContent = '?';
  });
}

function animateCoins(callback) {
  const coinEls = [$('#coin1'), $('#coin2'), $('#coin3')];
  coinEls.forEach(c => c.classList.add('animating'));

  setTimeout(() => {
    coinEls.forEach(c => c.classList.remove('animating'));
    if (callback) callback();
  }, 800);
}

$('#btn-toss').addEventListener('click', () => {
  if (state.coinToss.completed) return;

  const btn = $('#btn-toss');
  btn.disabled = true;
  resetCoinDisplay();

  animateCoins(() => {
    const result = tossCoins();
    result.position = state.coinToss.currentToss + 1;
    state.coinToss.results.push(result);
    state.coinToss.currentToss++;

    updateCoinDisplay(result);
    showTossResult(result);
    updateBuildPreview();
    updateTossProgress();
    updateTossHint();

    if (state.coinToss.currentToss >= 6) {
      state.coinToss.completed = true;
      $('#btn-toss').style.display = 'none';
      $('#btn-view-result').style.display = '';
    }

    btn.disabled = false;
  });
});

function showTossResult(result) {
  const container = $('#toss-result');
  container.style.display = 'block';
  const faces = result.coinValues.map(v => v === 3 ? '正' : '反').join(' ');
  container.querySelector('.result-label').textContent = faces + '  →  ';
  const typeEl = container.querySelector('.result-type');
  typeEl.textContent = result.name;
  typeEl.className = 'result-type' + (result.isChanging ? ' changing-line' : '');
}

function updateBuildPreview() {
  const container = $('#hexagram-preview');
  // Build a simple hexagram from accumulated results
  container.innerHTML = '';
  const hexEl = document.createElement('div');
  hexEl.className = 'hexagram';

  // Show lines bottom-to-top, but visually top-to-bottom
  const results = state.coinToss.results;
  for (let i = results.length - 1; i >= 0; i--) {
    const r = results[i];
    const lineEl = renderLine(r, null, { position: i + 1, showLabels: false });
    hexEl.appendChild(lineEl);
  }

  // Fill remaining positions with placeholders
  for (let i = results.length; i < 6; i++) {
    const wrap = document.createElement('div');
    wrap.className = 'line-wrap';
    const lineEl = document.createElement('div');
    lineEl.className = 'line placeholder';
    lineEl.style.opacity = '0.2';
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = '6px';
    bar.style.width = '100%';
    bar.style.background = '#d5ccc0';
    bar.style.borderRadius = '2px';
    lineEl.appendChild(bar);
    wrap.appendChild(lineEl);
    hexEl.appendChild(wrap);
  }

  container.appendChild(hexEl);
}

$('#btn-view-result').addEventListener('click', () => {
  state.result = coinDivination();
  showScreen('result');
  displayResult();
});

// === Plum Blossom ===

// Toggle number inputs
$$('input[name="plum-mode"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const mode = radio.value;
    state.plumParams.mode = mode;
    $('#plum-numbers').style.display = mode === 'numbers' ? 'block' : 'none';
    $('#plum-error').style.display = 'none';
  });
});

$('#btn-plum-cast').addEventListener('click', () => {
  const mode = state.plumParams.mode;

  if (mode === 'date') {
    state.result = plumBlossomDivination({ mode: 'date' });
    showScreen('result');
    displayResult();
  } else if (mode === 'numbers') {
    const num1 = $('#plum-num1').value.trim();
    const num2 = $('#plum-num2').value.trim();
    const num3 = $('#plum-num3').value.trim();

    if (!num1 || !num2) {
      $('#plum-error').textContent = '请至少输入两个数字';
      $('#plum-error').style.display = 'block';
      return;
    }

    state.result = plumBlossomDivination({
      mode: 'numbers',
      num1: num1,
      num2: num2,
      num3: num3 || null
    });
    showScreen('result');
    displayResult();
  }
});

// === Result Display ===

function displayResult() {
  const container = $('#result-content');
  const methodLabel = $('#result-method-label');
  methodLabel.textContent = state.result.method === 'coin' ? '金钱卦' : '梅花易数';
  renderResult(container, state.result);
}

$('#btn-again').addEventListener('click', () => {
  const prevMethod = state.method;
  resetState();
  state.method = prevMethod;
  if (prevMethod === 'coin') {
    showScreen('coin');
  } else if (prevMethod === 'plum') {
    showScreen('plum');
  } else {
    showScreen('method');
  }
});

// === Init ===
showScreen('method');
