import { useState, useEffect } from 'react';
import { C, F } from '../theme';
import { fetchCrypto } from '../api';
import { fmtNum } from '../utils';

export default function TickerTape() {
  const [crypto, setCrypto] = useState(null);

  useEffect(() => {
    fetchCrypto().then(setCrypto).catch(() => {});
  }, []);

  const items = [
    { l: 'BTC', v: crypto ? '$' + fmtNum(crypto[0]?.price) : '$68,420', p: crypto?.[0]?.c24 ?? 2.14 },
    { l: 'ETH', v: crypto ? '$' + fmtNum(crypto[1]?.price) : '$3,521', p: crypto?.[1]?.c24 ?? -0.88 },
    { l: 'SOL', v: crypto ? '$' + fmtNum(crypto[3]?.price) : '$182', p: crypto?.[3]?.c24 ?? 3.41 },
    { l: 'SPX', v: '5,234.18', p: 0.62 },
    { l: 'NDX', v: '18,254', p: -0.32 },
    { l: 'NVDA', v: '875.40', p: 2.59 },
    { l: 'AAPL', v: '189.30', p: 0.61 },
    { l: 'TSLA', v: '178.10', p: -2.18 },
    { l: 'EUR', v: '1.0842', p: 0.11 },
    { l: 'JPY', v: '151.42', p: 0.25 },
    { l: '10Y', v: '4.28%', p: -0.05 },
    { l: '2Y', v: '4.72%', p: -0.08 },
    { l: 'GOLD', v: '2,308', p: 0.40 },
    { l: 'OIL', v: '78.42', p: 1.28 },
    { l: 'VIX', v: '14.82', p: -2.10 },
  ];
  const all = [...items, ...items];

  return (
    <div style={{ background: '#000', borderBottom: `1px solid ${C.border}`, overflow: 'hidden', height: 22, position: 'relative', flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', height: '100%', animation: 'tape 60s linear infinite', width: 'max-content' }}>
        {all.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '0 12px', borderRight: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 9, color: C.or, ...F.mono, fontWeight: 700 }}>{item.l}</span>
            <span style={{ fontSize: 9, color: C.tx, ...F.mono }}>{item.v}</span>
            <span style={{ fontSize: 8, color: item.p >= 0 ? C.gn : C.rd, ...F.mono }}>
              {item.p >= 0 ? '▲' : '▼'}{Math.abs(item.p).toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
