import { useState } from 'react';
import { C, F } from '../theme';
import { ECONOMIC_CALENDAR } from '../data/mock';
import { TableHeader, TableRow } from '../components/UI';

export default function ECO() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? ECONOMIC_CALENDAR : ECONOMIC_CALENDAR.filter(e => e.impact === filter);

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}` }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>ECONOMIC CALENDAR</span>
        <div style={{ display: 'flex', gap: 4 }}>
          {[['all', 'ALL'], ['high', 'HIGH'], ['medium', 'MED']].map(([id, lb]) => (
            <button key={id} onClick={() => setFilter(id)} style={{
              fontSize: 9, padding: '3px 8px', cursor: 'pointer',
              background: filter === id ? C.or : 'transparent',
              color: filter === id ? '#000' : C.mt,
              border: `1px solid ${filter === id ? C.or : C.border}`,
              ...F.cond, fontWeight: 700,
            }}>{lb}</button>
          ))}
        </div>
      </div>

      <TableHeader cols={[
        { label: 'DATE', flex: 0, min: 60 },
        { label: 'TIME', flex: 0, min: 50 },
        { label: 'CCY', flex: 0, min: 30 },
        { label: 'EVENT', flex: 3 },
        { label: 'IMPACT', flex: 0, min: 60 },
        { label: 'FORECAST', flex: 1, align: 'right' },
        { label: 'PREVIOUS', flex: 1, align: 'right' },
        { label: 'ACTUAL', flex: 1, align: 'right' },
      ]} />
      
      {filtered.map((e, i) => {
        const impColor = e.impact === 'high' ? C.rd : e.impact === 'medium' ? C.yw : C.mt;
        const dt = new Date(e.date);
        return (
          <TableRow key={i} i={i}>
            <div style={{ flex: 0, minWidth: 60, color: C.tx, fontSize: 10 }}>
              {dt.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}
            </div>
            <div style={{ flex: 0, minWidth: 50, color: C.txDim, fontSize: 10 }}>{e.time}</div>
            <div style={{ flex: 0, minWidth: 30, color: C.or, fontWeight: 700 }}>{e.country}</div>
            <div style={{ flex: 3, color: C.tx }}>{e.event}</div>
            <div style={{ flex: 0, minWidth: 60 }}>
              <span style={{ fontSize: 8, color: impColor, padding: '1px 5px', border: `1px solid ${impColor}`, ...F.cond, letterSpacing: 1, fontWeight: 700 }}>
                {e.impact.toUpperCase()}
              </span>
            </div>
            <div style={{ flex: 1, textAlign: 'right', color: C.tx, fontWeight: 600 }}>{e.forecast}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{e.prev}</div>
            <div style={{ flex: 1, textAlign: 'right', color: e.actual ? C.or : C.mt, fontWeight: 700 }}>
              {e.actual || '—'}
            </div>
          </TableRow>
        );
      })}

      <div style={{ marginTop: 8, padding: '6px 8px', fontSize: 9, color: C.mt, background: C.panel2, border: `1px solid ${C.border}` }}>
        ● MOCK calendar · Times in ET · Forecast & prev values from consensus
      </div>
    </div>
  );
}
