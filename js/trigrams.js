// 先天八卦定义：乾1 兑2 离3 震4 巽5 坎6 艮7 坤8
var TRIGRAMS = [
  { id: 1, name: '乾', pinyin: 'qián', symbol: '☰', binary: '111', element: '天', direction: '南' },
  { id: 2, name: '兑', pinyin: 'duì',  symbol: '☱', binary: '110', element: '泽', direction: '东南' },
  { id: 3, name: '离', pinyin: 'lí',   symbol: '☲', binary: '101', element: '火', direction: '东' },
  { id: 4, name: '震', pinyin: 'zhèn', symbol: '☳', binary: '100', element: '雷', direction: '东北' },
  { id: 5, name: '巽', pinyin: 'xùn',  symbol: '☴', binary: '011', element: '风', direction: '西南' },
  { id: 6, name: '坎', pinyin: 'kǎn',  symbol: '☵', binary: '010', element: '水', direction: '西' },
  { id: 7, name: '艮', pinyin: 'gèn',  symbol: '☶', binary: '001', element: '山', direction: '西北' },
  { id: 8, name: '坤', pinyin: 'kūn',  symbol: '☷', binary: '000', element: '地', direction: '北' }
];

var TRIGRAM_BY_ID = {};
var TRIGRAM_BY_BINARY = {};
TRIGRAMS.forEach(t => {
  TRIGRAM_BY_ID[t.id] = t;
  TRIGRAM_BY_BINARY[t.binary] = t;
});

// 数字取卦：1-8对应，0或8余0→坤(8)
function getTrigramByNumber(n) {
  let r = n % 8;
  if (r === 0) r = 8;
  return TRIGRAM_BY_ID[r];
}

// 地支数：子1 丑2 寅3 卯4 辰5 巳6 午7 未8 申9 酉10 戌11 亥12
var DIZHI_ORDER = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
function getDizhiNumber(dizhi) {
  const idx = DIZHI_ORDER.indexOf(dizhi);
  return idx >= 0 ? idx + 1 : 1;
}

// 当前时辰的地支序数 (每两小时一个时辰)
function getCurrentShichen() {
  const h = new Date().getHours();
  const idx = Math.floor(((h + 2) % 24) / 2);
  return idx + 1;
}

function getCurrentShichenName() {
  const names = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
  const h = new Date().getHours();
  const idx = Math.floor(((h + 2) % 24) / 2);
  return names[idx] + '时';
}
