import { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, ComposedChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid } from 'recharts';
import { C, F } from '../theme';
import { genCandles, calcRSI, calcMACD } from '../utils';
import { fetchEquityHistory, KEYS } from '../api';
import { Candlestick } from '../components/Candlestick';
import { Spinner } from '../components/UI';

const PERIODS = [
  { l: '1M', d: 30 }, { l: '3M', d: 60 },
  { l: '6M', d: 120 }, { l: '1Y', d: 252 },
];

export default function GP({ ticker = 'AAPL' }) {
  const [period, setPeriod] = useState('3M');
  const [showRSI, setShowRSI] = useState(true);
  const [showMACD, setShowMACD] = useState(true);
  const [candles, setCandles] = useState(null);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = ticker.toUpperCase();
    if (KEYS.ALPHA_VANTAGE) {
      fetchEquityHistory(t)
        .then(d => {
          if (d && d.length > 0) {
            setCandles(d);
            setLive(true);
          } else {
            setCandles(genCandles(150, 60));
          }
        })
        .catch(() => setCandles(genCandles(150, 60)))
        .finally(() => setLoading(false));
    } else {
      setCandles(genCandles(150, 60));
      setLoading(false);
    }
  }, [ticker]);

  const periodDays = PERIODS.find(p => p.l === period)?.d || 60;
  const sliced = useMemo(() => {
    if (!candles) return null;
    return candles.slice(-Math.min(periodDays, candles.length));
  }, [candles, periodDays]);

  const withIndicators = useMemo(() => {
    if (!sliced) return null;
    let d = calcRSI(sliced);
    d = calcMACD(d);
    return d;
  }, [sliced]);

  if (loading || !withIndicators) return <Spinner />;

  const last = withIndicators[withIndicators.length - 1];
  const first = withIndicators[0];
  const totalChg = ((last.close - first.close) / first.close * 100).toFixed(2);

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      {/* Header bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}` }}>
        <div>
          <span style={{ fontSize: 14, color: C.or, ...F.mono, fontWeight: 700 }}>{ticker.toUpperCase()}</span>
          <span style={{ fontSize: 14, color: C.tx, ...F.mono, fontWeight: 700, marginLeft: 10 }}>${last.close.toFixed(2)}</span>
          <span style={{ fontSize: 11, color: totalChg >= 0 ? C.gn : C.rd, ...F.mono, marginLeft: 8 }}>
            {totalChg >= 0 ? '+' : ''}{totalChg}%
          </span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {PERIODS.map(p => (
            <button key={p.l} onClick={() => setPeriod(p.l)} style={{
              fontSize: 9, padding: '3px 8px', cursor: 'pointer',
              background: period === p.l ? C.or : 'transparent',
              color: period === p.l ? '#000' : C.mt,
              border: `1px solid ${period === p.l ? C.or : C.border}`,
              ...F.cond, fontWeight: 700, letterSpacing: 1,
            }}>{p.l}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button onClick={() => setShowRSI(!showRSI)} style={{
            fontSize: 9, padding: '3px 8px', cursor: 'pointer',
            background: showRSI ? C.or : 'transparent',
            color: showRSI ? '#000' : C.mt,
            border: `1px solid ${showRSI ? C.or : C.border}`, ...F.cond, fontWeight: 700,
          }}>RSI</button>
          <button onClick={() => setShowMACD(!showMACD)} style={{
            fontSize: 9, padding: '3px 8px', cursor: 'pointer',
            background: showMACD ? C.or : 'transparent',
            color: showMACD ? '#000' : C.mt,
            border: `1px solid ${showMACD ? C.or : C.border}`, ...F.cond, fontWeight: 700,
          }}>MACD</button>
        </div>
      </div>

      {/* Candlestick */}
      <div style={{ background: C.bg, border: `1px solid ${C.border}`, marginBottom: 6 }}>
        <div style={{ padding: '3px 8px', fontSize: 8, color: C.orBright, ...F.cond, letterSpacing: 1.5, fontWeight: 700, borderBottom: `1px solid ${C.border}` }}>
          PRICE — DAILY OHLC + VOLUME
        </div>
        <Candlestick data={sliced} height={260} />
      </div>

      {/* RSI */}
      {showRSI && (
        <div style={{ background: C.bg, border: `1px solid ${C.border}`, marginBottom: 6 }}>
          <div style={{ padding: '3px 8px', fontSize: 8, color: C.orBright, ...F.cond, letterSpacing: 1.5, fontWeight: 700, borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between' }}>
            <span>RSI (14)</span>
            <span style={{ color: last.rsi > 70 ? C.rd : last.rsi < 30 ? C.gn : C.tx, ...F.mono }}>{last.rsi?.toFixed(1)}</span>
          </div>
          <div style={{ height: 80, padding: '4px 0' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={withIndicators}>
                <CartesianGrid stroke={C.border} strokeDasharray="2 3" />
                <XAxis dataKey="date" hide />
                <YAxis domain={[0, 100]} ticks={[30, 50, 70]} tick={{ fill: C.mt, fontSize: 8, fontFamily: 'monospace' }} width={28} />
                <ReferenceLine y={70} stroke={C.rd} strokeDasharray="2 2" strokeWidth={0.7} />
                <ReferenceLine y={30} stroke={C.gn} strokeDasharray="2 2" strokeWidth={0.7} />
                <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, fontSize: 9 }} formatter={v => v?.toFixed(1)} />
                <Line type="monotone" dataKey="rsi" stroke={C.pu} dot={false} strokeWidth={1.3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* MACD */}
      {showMACD && (
        <div style={{ background: C.bg, border: `1px solid ${C.border}` }}>
          <div style={{ padding: '3px 8px', fontSize: 8, color: C.orBright, ...F.cond, letterSpacing: 1.5, fontWeight: 700, borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between' }}>
            <span>MACD (12, 26, 9)</span>
            <span style={{ ...F.mono }}>
              <span style={{ color: C.bl }}>{last.macd?.toFixed(2)}</span>{' / '}
              <span style={{ color: C.or }}>{last.signal?.toFixed(2)}</span>
            </span>
          </div>
          <div style={{ height: 80, padding: '4px 0' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={withIndicators}>
                <CartesianGrid stroke={C.border} strokeDasharray="2 3" />
                <XAxis dataKey="date" hide />
                <YAxis tick={{ fill: C.mt, fontSize: 8, fontFamily: 'monospace' }} width={28} />
                <ReferenceLine y={0} stroke={C.mt} strokeWidth={0.7} />
                <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, fontSize: 9 }} formatter={v => v?.toFixed(2)} />
                <Bar dataKey="hist">
                  {withIndicators.map((d, i) => (
                    <Cell key={i} fill={d.hist >= 0 ? C.gn : C.rd} />
                  ))}
                </Bar>
                <Line type="monotone" dataKey="macd" stroke={C.bl} dot={false} strokeWidth={1.3} />
                <Line type="monotone" dataKey="signal" stroke={C.or} dot={false} strokeWidth={1.3} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div style={{ fontSize: 8, color: C.mt, textAlign: 'right', marginTop: 6 }}>
        {live ? '● LIVE · Alpha Vantage' : '● SIMULATED · add ALPHA_VANTAGE_KEY for live'}
      </div>
    </div>
  );
}
