export function fmtNum(n, d = 2) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  if (Math.abs(n) >= 1e12) return (n / 1e12).toFixed(2) + 'T';
  if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (Math.abs(n) >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  return n.toFixed(d);
}

export function fmtPct(v) {
  if (v === null || v === undefined || isNaN(v)) return '—';
  return (v >= 0 ? '+' : '') + v.toFixed(2) + '%';
}

export function fmtDate(s) {
  if (!s) return '—';
  const d = new Date(s);
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
}

export function genSeries(base = 100, n = 60, vol = 0.015) {
  let v = base;
  return Array.from({ length: n }, (_, i) => {
    v *= 1 + (Math.random() - 0.48) * vol;
    return { i, v: +v.toFixed(4) };
  });
}

// OHLC candlestick generator
export function genCandles(base = 100, n = 30) {
  let close = base;
  return Array.from({ length: n }, (_, i) => {
    const open = close;
    const change = (Math.random() - 0.48) * 0.025;
    close = open * (1 + change);
    const high = Math.max(open, close) * (1 + Math.random() * 0.008);
    const low = Math.min(open, close) * (1 - Math.random() * 0.008);
    return {
      i,
      date: new Date(Date.now() - (n - i) * 86400000).toISOString().slice(5, 10),
      open: +open.toFixed(2),
      close: +close.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      vol: Math.floor(Math.random() * 50000000 + 10000000),
      green: close >= open,
    };
  });
}

// RSI calculation
export function calcRSI(candles, period = 14) {
  const closes = candles.map(c => c.close);
  const rsi = [];
  for (let i = 0; i < closes.length; i++) {
    if (i < period) { rsi.push(null); continue; }
    let gains = 0, losses = 0;
    for (let j = i - period + 1; j <= i; j++) {
      const diff = closes[j] - closes[j - 1];
      if (diff >= 0) gains += diff;
      else losses -= diff;
    }
    const avgG = gains / period;
    const avgL = losses / period;
    const rs = avgL === 0 ? 100 : avgG / avgL;
    rsi.push(+(100 - 100 / (1 + rs)).toFixed(2));
  }
  return candles.map((c, i) => ({ ...c, rsi: rsi[i] }));
}

// MACD
export function calcMACD(candles, fast = 12, slow = 26, signal = 9) {
  const closes = candles.map(c => c.close);
  const ema = (arr, period) => {
    const k = 2 / (period + 1);
    let prev = arr[0];
    return arr.map((v, i) => {
      if (i === 0) return v;
      prev = v * k + prev * (1 - k);
      return prev;
    });
  };
  const emaFast = ema(closes, fast);
  const emaSlow = ema(closes, slow);
  const macd = emaFast.map((v, i) => v - emaSlow[i]);
  const sig = ema(macd, signal);
  return candles.map((c, i) => ({
    ...c,
    macd: +macd[i].toFixed(3),
    signal: +sig[i].toFixed(3),
    hist: +(macd[i] - sig[i]).toFixed(3),
  }));
}

// Bond YTM (Newton-Raphson)
export function calcYTM(price, faceValue, couponRate, periods, freq = 2) {
  const c = (couponRate * faceValue) / freq;
  let y = couponRate;
  for (let iter = 0; iter < 50; iter++) {
    let p = 0, dp = 0;
    for (let t = 1; t <= periods * freq; t++) {
      const df = Math.pow(1 + y / freq, -t);
      p += c * df;
      dp -= (t / freq) * c * df / (1 + y / freq);
    }
    p += faceValue * Math.pow(1 + y / freq, -periods * freq);
    dp -= periods * faceValue * Math.pow(1 + y / freq, -periods * freq - 1);
    const diff = p - price;
    if (Math.abs(diff) < 0.001) break;
    y -= diff / dp;
  }
  return y;
}

// Macaulay duration
export function calcDuration(faceValue, couponRate, ytm, periods, freq = 2) {
  const c = (couponRate * faceValue) / freq;
  let weighted = 0, price = 0;
  for (let t = 1; t <= periods * freq; t++) {
    const cf = t === periods * freq ? c + faceValue : c;
    const pv = cf / Math.pow(1 + ytm / freq, t);
    weighted += (t / freq) * pv;
    price += pv;
  }
  return weighted / price;
}

// Modified duration
export function calcModDuration(macDuration, ytm, freq = 2) {
  return macDuration / (1 + ytm / freq);
}

// Convexity
export function calcConvexity(faceValue, couponRate, ytm, periods, freq = 2) {
  const c = (couponRate * faceValue) / freq;
  let weighted = 0, price = 0;
  for (let t = 1; t <= periods * freq; t++) {
    const cf = t === periods * freq ? c + faceValue : c;
    const pv = cf / Math.pow(1 + ytm / freq, t);
    weighted += (t * (t + 1)) / (freq * freq) * pv;
    price += pv;
  }
  return weighted / (price * Math.pow(1 + ytm / freq, 2));
}
