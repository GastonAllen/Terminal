import { useState, useEffect } from 'react';
import { C, F } from '../theme';

export default function Header({ panelMode, setPanelMode }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const fmt = tz => time.toLocaleTimeString('en-US', { timeZone: tz, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const fmtDate = time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: '2-digit', year: 'numeric' });

  return (
    <div style={{ background: C.or, color: '#000', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 12, height: 28, flexShrink: 0, borderBottom: `1px solid #000` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: 4, ...F.cond }}>TERMINAL</span>
        <span style={{ fontSize: 8, ...F.cond, letterSpacing: 1.5, opacity: 0.7 }}>· MARTINEZ & ALLEN</span>
      </div>
      
      <div style={{ display: 'flex', gap: 4, marginLeft: 16 }}>
        {[
          { id: 1, label: '1×1' }, { id: 2, label: '1×2' },
          { id: 3, label: '2×2' }, { id: 4, label: '2×3' },
        ].map(m => (
          <button key={m.id} onClick={() => setPanelMode(m.id)} style={{
            background: panelMode === m.id ? '#000' : 'transparent',
            color: panelMode === m.id ? C.or : '#000',
            border: '1px solid #000', padding: '2px 8px',
            fontSize: 9, ...F.cond, fontWeight: 700, letterSpacing: 1,
            cursor: 'pointer',
          }}>{m.label}</button>
        ))}
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: 16, alignItems: 'center', fontSize: 10, ...F.mono, fontWeight: 600 }}>
        <span style={{ ...F.cond, fontSize: 10, letterSpacing: 1 }}>{fmtDate.toUpperCase()}</span>
        <div>
          <span style={{ fontSize: 8, opacity: 0.7, marginRight: 4 }}>UTC</span>
          {fmt('UTC')}
        </div>
        <div>
          <span style={{ fontSize: 8, opacity: 0.7, marginRight: 4 }}>NY</span>
          {fmt('America/New_York')}
        </div>
        <div>
          <span style={{ fontSize: 8, opacity: 0.7, marginRight: 4 }}>BUE</span>
          {fmt('America/Argentina/Buenos_Aires')}
        </div>
      </div>
    </div>
  );
}
