import { useState } from 'react';
import { C, F } from '../theme';

const NEWS_DATA = [
  { id: 1, src: 'REUTERS', hl: 'Fed officials signal patience on rate cuts amid sticky inflation data', t: '4m', s: 'bearish', tag: 'Macro' },
  { id: 2, src: 'BLOOMBERG', hl: 'NVIDIA beats Q1 estimates, guides higher on AI data center demand surge', t: '12m', s: 'bullish', tag: 'Equities' },
  { id: 3, src: 'FT', hl: 'Treasury yields rise as strong payrolls reduce September cut expectations', t: '28m', s: 'bearish', tag: 'Bonds' },
  { id: 4, src: 'WSJ', hl: 'Bitcoin surpasses $68,000 on ETF inflow momentum and halving narrative', t: '41m', s: 'bullish', tag: 'Crypto' },
  { id: 5, src: 'CNBC', hl: 'Eurozone PMI contracts for third consecutive month, ECB cut pressure mounts', t: '55m', s: 'bearish', tag: 'Macro' },
  { id: 6, src: 'REUTERS', hl: 'Apple explores generative AI partnerships with major model providers', t: '1h 8m', s: 'bullish', tag: 'Equities' },
  { id: 7, src: 'BLOOMBERG', hl: 'IG corporate spreads widen 8bps on geopolitical risk premium re-pricing', t: '1h 22m', s: 'bearish', tag: 'Bonds' },
  { id: 8, src: 'FT', hl: 'BOJ signals possible rate hike if yen weakness persists beyond Q2', t: '2h 5m', s: 'neutral', tag: 'Macro' },
  { id: 9, src: 'WSJ', hl: 'S&P 500 earnings season tracking 7.2% YoY growth, above initial consensus', t: '2h 31m', s: 'bullish', tag: 'Equities' },
  { id: 10, src: 'CNBC', hl: 'Argentina peso stabilization continues; MERVAL rallies 4.3% in dollar terms', t: '3h 14m', s: 'bullish', tag: 'Macro' },
  { id: 11, src: 'REUTERS', hl: 'OPEC+ debates production cut extension into Q4 amid demand uncertainty', t: '4h', s: 'neutral', tag: 'Macro' },
  { id: 12, src: 'BLOOMBERG', hl: 'Tesla cuts prices in China for second time this quarter', t: '5h', s: 'bearish', tag: 'Equities' },
];

export default function NEWS() {
  const [filter, setFilter] = useState('All');
  const tags = ['All', 'Macro', 'Equities', 'Bonds', 'Crypto'];
  const tagColor = { Macro: C.yw, Equities: C.gn, Bonds: C.bl, Crypto: C.pu };
  const rows = filter === 'All' ? NEWS_DATA : NEWS_DATA.filter(n => n.tag === filter);

  return (
    <div style={{ padding: 8, fontSize: 11 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>NEWS FEED</span>
        <div style={{ display: 'flex', gap: 4 }}>
          {tags.map(t => (
            <button key={t} onClick={() => setFilter(t)} style={{
              fontSize: 9, padding: '3px 8px', cursor: 'pointer',
              background: filter === t ? C.or : 'transparent',
              color: filter === t ? '#000' : C.mt,
              border: `1px solid ${filter === t ? C.or : C.border}`,
              ...F.cond, fontWeight: 700,
            }}>{t}</button>
          ))}
        </div>
      </div>

      {rows.map((n, i) => {
        const dot = n.s === 'bullish' ? C.gn : n.s === 'bearish' ? C.rd : C.yw;
        return (
          <div key={n.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '8px 10px', background: i % 2 === 0 ? C.panel2 : 'transparent', borderBottom: `1px solid ${C.border}` }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot, display: 'inline-block', flexShrink: 0, marginTop: 4 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 3, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 9, color: C.or, ...F.mono, fontWeight: 700 }}>{n.src}</span>
                <span style={{ fontSize: 8, ...F.cond, padding: '1px 5px', border: `1px solid ${tagColor[n.tag]}`, color: tagColor[n.tag], fontWeight: 700, letterSpacing: 1 }}>{n.tag}</span>
                <span style={{ fontSize: 9, color: C.mt, ...F.mono, marginLeft: 'auto' }}>{n.t}</span>
              </div>
              <div style={{ fontSize: 11, color: C.tx, lineHeight: 1.4 }}>{n.hl}</div>
            </div>
          </div>
        );
      })}

      <div style={{ marginTop: 8, padding: '6px 8px', fontSize: 9, color: C.mt, background: C.panel2, border: `1px solid ${C.border}` }}>
        ● MOCK feed · Connect NewsAPI or Marketaux for live news
      </div>
    </div>
  );
}
