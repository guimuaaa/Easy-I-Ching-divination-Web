// 随机数：优先使用 crypto，回退到 Math.random
function randomBit() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    return crypto.getRandomValues(new Uint8Array(1))[0] % 2;
  }
  return Math.random() < 0.5 ? 0 : 1;
}

// 单次抛三枚铜钱
// 每枚: 0=反面(2), 1=正面(3), 三枚之和: 6老阴 7少阳 8少阴 9老阳
function tossCoins() {
  const coins = [randomBit(), randomBit(), randomBit()];
  const yangCount = coins.filter(c => c === 1).length;
  const coinValues = coins.map(c => c === 1 ? 3 : 2);
  const sum = coinValues.reduce((a, b) => a + b, 0);

  const map = {
    3: { sum: 9, name: '老阳', isYang: true,  isChanging: true,  symbol: '○' },
    2: { sum: 7, name: '少阳', isYang: true,  isChanging: false, symbol: '—' },
    1: { sum: 8, name: '少阴', isYang: false, isChanging: false, symbol: '- -' },
    0: { sum: 6, name: '老阴', isYang: false, isChanging: true,  symbol: '×' }
  };

  return {
    coinValues,
    yangCount,
    ...map[yangCount]
  };
}

// 金钱卦：三枚铜钱抛六次
function coinDivination() {
  const lines = [];
  let originalBinary = '';
  let changedBinary = '';
  const changingPositions = [];

  for (let i = 0; i < 6; i++) {
    const result = tossCoins();
    result.position = i + 1;
    lines.push(result);

    originalBinary += result.isYang ? '1' : '0';

    if (result.isChanging) {
      changingPositions.push(i + 1);
      changedBinary += result.isYang ? '0' : '1';
    } else {
      changedBinary += result.isYang ? '1' : '0';
    }
  }

  const originalHexagram = HEX_BY_BINARY[originalBinary];
  const changedHexagram = (changingPositions.length > 0) ? HEX_BY_BINARY[changedBinary] : null;
  const allChanging = changingPositions.length === 6;

  let interpretation = '';
  if (changingPositions.length === 0) {
    interpretation = '此卦为静卦，无变爻。以本卦卦辞为断。';
  } else if (allChanging && originalHexagram && originalHexagram.allChanging) {
    interpretation = '六爻皆变，以' + originalHexagram.allChanging + '为断。';
  } else if (changingPositions.length === 1) {
    interpretation = '一爻变，以本卦变爻爻辞为断。';
  } else {
    interpretation = '多爻变，以本卦卦辞为主，变卦卦辞为辅。';
  }

  return {
    method: 'coin',
    lines,
    originalBinary,
    changedBinary,
    originalHexagram,
    changedHexagram,
    changingPositions,
    allChanging,
    interpretation_hint: interpretation
  };
}

// --- 梅花易数 ---

// 地支序数
const DIZHI_MAP = { '子':1,'丑':2,'寅':3,'卯':4,'辰':5,'巳':6,'午':7,'未':8,'申':9,'酉':10,'戌':11,'亥':12 };

// 当前时辰名
function getCurrentShichenInfo() {
  const h = new Date().getHours();
  const names = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
  const idx = Math.floor(((h + 2) % 24) / 2);
  return { name: names[idx] + '时', number: idx + 1 };
}

// 当前农历信息 (简化：用地支年 + 公历月日代替农历月日做近似)
function getApproxLunarInfo() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();

  // 年地支 (简化：以立春为界，但这里简化为公历年)
  const dizhi = ['申','酉','戌','亥','子','丑','寅','卯','辰','巳','午','未'];
  const yearDizhi = dizhi[year % 12];
  const yearNum = DIZHI_MAP[yearDizhi];

  const shichen = getCurrentShichenInfo();

  return {
    yearNum,
    yearDizhi,
    month,    // 以公历月近似农历月
    day,      // 以公历日近似农历日
    shichenNum: shichen.number,
    shichenName: shichen.name
  };
}

function plumBlossomDivination(params = {}) {
  const mode = params.mode || 'date';
  let upperNum, lowerNum, movingNum;

  if (mode === 'date') {
    const info = getApproxLunarInfo();
    upperNum = info.yearNum + info.month + info.day;
    lowerNum = upperNum + info.shichenNum;
    movingNum = lowerNum;
  } else if (mode === 'numbers') {
    const n1 = parseInt(params.num1) || 1;
    const n2 = parseInt(params.num2) || 1;
    const n3 = params.num3 ? parseInt(params.num3) : null;
    upperNum = n1;
    lowerNum = n2;
    movingNum = n3 !== null ? n3 : (n1 + n2);
  }

  // 上卦: 除以8取余，余0为坤(8)
  const upperRem = upperNum % 8;
  const upperTrigramId = upperRem === 0 ? 8 : upperRem;
  const upperTrigram = TRIGRAM_BY_ID[upperTrigramId];

  // 下卦
  const lowerRem = lowerNum % 8;
  const lowerTrigramId = lowerRem === 0 ? 8 : lowerRem;
  const lowerTrigram = TRIGRAM_BY_ID[lowerTrigramId];

  // 动爻: 除以6取余，余0为第6爻
  const movingRem = movingNum % 6;
  const changingLine = movingRem === 0 ? 6 : movingRem;

  // 本卦
  const originalBinary = lowerTrigram.binary + upperTrigram.binary;
  const originalHexagram = HEX_BY_BINARY[originalBinary];

  // 变卦: 动爻翻转
  const changedBinaryArr = originalBinary.split('');
  const flipIdx = changingLine - 1;
  changedBinaryArr[flipIdx] = changedBinaryArr[flipIdx] === '1' ? '0' : '1';
  const changedBinary = changedBinaryArr.join('');
  const changedHexagram = HEX_BY_BINARY[changedBinary];

  // 互卦: 本卦2、3、4爻为下互，3、4、5爻为上互 (0-indexed: 1,2,3 and 2,3,4)
  const lowerMutualBinary = originalBinary[1] + originalBinary[2] + originalBinary[3];
  const upperMutualBinary = originalBinary[2] + originalBinary[3] + originalBinary[4];
  const mutualBinary = lowerMutualBinary + upperMutualBinary;
  const mutualHexagram = HEX_BY_BINARY[mutualBinary];

  return {
    method: 'plumBlossom',
    mode,
    upperTrigram,
    lowerTrigram,
    changingLine,
    originalBinary,
    changedBinary,
    mutualBinary,
    originalHexagram,
    changedHexagram,
    mutualHexagram,
    calculation: {
      upperNum, lowerNum, movingNum,
      upperRem, lowerRem, movingRem,
      upperTrigramId, lowerTrigramId
    }
  };
}
