export const KEYS = {
  ALPHA_VANTAGE: import.meta.env.VITE_ALPHA_VANTAGE_KEY || '',
  FRED: import.meta.env.VITE_FRED_KEY || '',
};

const fmtNum = (n) => {
  if (!n && n !== 0) return '—';
  if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1000) return n.toLocaleString();
  return n.toFixed(2);
};

// CoinGecko — free
export async function fetchCrypto() {
  const url = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&sparkline=true&price_change_percentage=24h,7d,30d';
  const res = await fetch(url);
  if (!res.ok) throw new Error('CoinGecko');
  const data = await res.json();
  return data.map(c => ({
    rank: c.market_cap_rank,
    name: c.name,
    sym: c.symbol.toUpperCase(),
    price: c.current_price,
    c24: c.price_change_percentage_24h ?? 0,
    c7d: c.price_change_percentage_7d_in_currency ?? 0,
    c30d: c.price_change_percentage_30d_in_currency ?? 0,
    cap: fmtNum(c.market_cap),
    vol: fmtNum(c.total_volume),
    high24: c.high_24h, low24: c.low_24h,
    sparkline: (c.sparkline_in_7d?.price || []).filter((_, i) => i % 6 === 0).map((v, i) => ({ i, v })),
  }));
}

export async function fetchGlobalCrypto() {
  const res = await fetch('https://api.coingecko.com/api/v3/global');
  if (!res.ok) throw new Error('CG global');
  return (await res.json()).data;
}

// Frankfurter — free, ECB FX rates
export async function fetchFX() {
  const res = await fetch('https://api.frankfurter.app/latest?from=USD&to=EUR,GBP,JPY,CHF,AUD,CAD,BRL,CNY,MXN,ARS');
  if (!res.ok) throw new Error('Frankfurter');
  const data = await res.json();
  const r = data.rates;
  return [
    { pair: 'EUR/USD', rate: +(1 / r.EUR).toFixed(5) },
    { pair: 'GBP/USD', rate: +(1 / r.GBP).toFixed(5) },
    { pair: 'USD/JPY', rate: +r.JPY.toFixed(3) },
    { pair: 'USD/CHF', rate: +r.CHF.toFixed(5) },
    { pair: 'AUD/USD', rate: +(1 / r.AUD).toFixed(5) },
    { pair: 'USD/CAD', rate: +r.CAD.toFixed(5) },
    { pair: 'USD/BRL', rate: +r.BRL.toFixed(4) },
    { pair: 'USD/CNY', rate: +r.CNY.toFixed(4) },
    { pair: 'USD/MXN', rate: +r.MXN.toFixed(4) },
    { pair: 'USD/ARS', rate: r.ARS ? +r.ARS.toFixed(2) : null },
  ].filter(x => x.rate);
}

// Alpha Vantage — needs key
export async function fetchEquity(ticker) {
  if (!KEYS.ALPHA_VANTAGE) return null;
  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${ticker}&apikey=${KEYS.ALPHA_VANTAGE}`;
  const res = await fetch(url);
  const data = await res.json();
  const q = data['Global Quote'];
  if (!q || !q['05. price']) return null;
  return {
    ticker, price: +q['05. price'], chg: +q['09. change'],
    pct: parseFloat(q['10. change percent']), vol: fmtNum(+q['06. volume']),
    high: +q['03. high'], low: +q['04. low'], open: +q['02. open'],
    prevClose: +q['08. previous close'],
  };
}

export async function fetchEquityHistory(ticker) {
  if (!KEYS.ALPHA_VANTAGE) return null;
  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${ticker}&outputsize=compact&apikey=${KEYS.ALPHA_VANTAGE}`;
  const res = await fetch(url);
  const data = await res.json();
  const ts = data['Time Series (Daily)'];
  if (!ts) return null;
  return Object.entries(ts).slice(0, 60).reverse().map(([date, v]) => ({
    date: date.slice(5),
    open: +v['1. open'], high: +v['2. high'],
    low: +v['3. low'], close: +v['4. close'],
    vol: +v['5. volume'],
    green: +v['4. close'] >= +v['1. open'],
  }));
}

export async function fetchCompanyOverview(ticker) {
  if (!KEYS.ALPHA_VANTAGE) return null;
  const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${ticker}&apikey=${KEYS.ALPHA_VANTAGE}`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.Symbol) return null;
  return data;
}

// FRED — needs key
export async function fetchFRED(seriesId, limit = 10) {
  if (!KEYS.FRED) return null;
  const url = `https://api.stlouisfed.org/fred/series/observations?series_id=${seriesId}&api_key=${KEYS.FRED}&file_type=json&limit=${limit}&sort_order=desc`;
  const res = await fetch(url);
  const data = await res.json();
  return data.observations?.filter(o => o.value !== '.').map(o => ({ date: o.date, value: +o.value })) || null;
}

export async function fetchYieldCurve() {
  if (!KEYS.FRED) return null;
  const series = ['DGS1MO','DGS3MO','DGS6MO','DGS1','DGS2','DGS5','DGS10','DGS20','DGS30'];
  const labels = ['1M','3M','6M','1Y','2Y','5Y','10Y','20Y','30Y'];
  const results = await Promise.all(series.map(s => fetchFRED(s, 2)));
  if (!results.every(Boolean)) return null;
  return results.map((r, i) => ({
    l: labels[i], cur: r[0].value, prv: r[1]?.value ?? r[0].value,
  }));
}
