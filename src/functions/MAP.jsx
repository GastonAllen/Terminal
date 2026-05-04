import { useState } from 'react';
import { C, F } from '../theme';
import { SP500_SECTORS } from '../data/mock';

const heatColor = (pct) => {
  if (pct > 2) return '#00b248';
  if (pct > 1) return '#43a047';
  if (pct > 0.3) return '#558b2f';
  if (pct > 0) return '#33691e';
  if (pct > -0.3) return '#5d4037';
  if (pct > -1) return '#bf360c';
  if (pct > -2) return '#d32f2f';
  return '#b71c1c';
};

export default function MAP() {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}` }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>S&P 500 SECTOR HEATMAP</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 8, color: C.mt }}>
          <span>—2%</span>
          {['#b71c1c', '#d32f2f', '#bf360c', '#5d4037', '#33691e', '#558b2f', '#43a047', '#00b248'].map((c, i) => (
            <div key={i} style={{ width: 10, height: 10, background: c }} />
          ))}
          <span>+2%</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 4 }}>
        {SP500_SECTORS.map(sec => (
          <div key={sec.sector} style={{ background: C.panel2, border: `1px solid ${C.border}` }}>
            <div style={{
              padding: '5px 8px', borderBottom: `1px solid ${C.border}`,
              background: heatColor(sec.change), display: 'flex', justifyContent: 'space-between',
            }}>
              <span style={{ fontSize: 9, color: '#fff', ...F.cond, fontWeight: 700, letterSpacing: 1 }}>{sec.sector.toUpperCase()}</span>
              <span style={{ fontSize: 10, color: '#fff', ...F.mono, fontWeight: 700 }}>
                {sec.change >= 0 ? '+' : ''}{sec.change.toFixed(2)}%
              </span>
            </div>
            <div style={{ padding: 4, fontSize: 8, color: C.mt }}>
              Weight: {sec.weight}%
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, padding: 1 }}>
              {sec.stocks.map(s => (
                <div key={s.t}
                  onMouseEnter={() => setHovered(s)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    background: heatColor(s.p),
                    padding: '6px 4px', textAlign: 'center', cursor: 'pointer',
                    border: hovered?.t === s.t ? `1px solid ${C.or}` : '1px solid transparent',
                  }}>
                  <div style={{ fontSize: 9, color: '#fff', ...F.mono, fontWeight: 700 }}>{s.t}</div>
                  <div style={{ fontSize: 8, color: '#fff', ...F.mono, marginTop: 1 }}>
                    {s.p >= 0 ? '+' : ''}{s.p.toFixed(2)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 8, padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, display: 'flex', gap: 16, fontSize: 9, color: C.mt }}>
        <span>● MOCK · Real-time data requires Alpha Vantage premium</span>
      </div>
    </div>
  );
}
