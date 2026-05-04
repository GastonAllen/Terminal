import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { C, F } from '../theme';
import { fmtNum } from '../utils';
import { TableHeader, TableRow, Pct, StatBox } from '../components/UI';

const PORT_DATA = [
  { t: 'SPY', q: 10, ac: 480, pr: 521.34, cls: 'Equity' },
  { t: 'AAPL', q: 25, ac: 175, pr: 189.30, cls: 'Equity' },
  { t: 'MSFT', q: 8, ac: 380, pr: 415.20, cls: 'Equity' },
  { t: 'TLT', q: 50, ac: 95, pr: 91.22, cls: 'Bond' },
  { t: 'BTC', q: 0.5, ac: 52000, pr: 68420, cls: 'Crypto' },
  { t: 'GLD', q: 20, ac: 195, pr: 221.15, cls: 'Commodity' },
];

export default function PORT() {
  const pos = PORT_DATA.map(p => {
    const mv = p.pr * p.q; const cost = p.ac * p.q; const pnl = mv - cost;
    return { ...p, mv, cost, pnl, pct: (pnl / cost) * 100 };
  });
  const tmv = pos.reduce((s, p) => s + p.mv, 0);
  const tc = pos.reduce((s, p) => s + p.cost, 0);
  const tp = tmv - tc;
  const pie = ['Equity', 'Bond', 'Crypto', 'Commodity']
    .map(cls => ({ name: cls, value: +pos.filter(p => p.cls === cls).reduce((s, p) => s + p.mv, 0).toFixed(0) }))
    .filter(d => d.value > 0);
  const PC = [C.or, C.bl, C.pu, C.yw];

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>PORTFOLIO TRACKER</span>
        <span style={{ fontSize: 8, color: C.mt }}>● MOCK</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, marginBottom: 8 }}>
        <StatBox label="MARKET VALUE" value={'$' + fmtNum(tmv)} />
        <StatBox label="TOTAL COST" value={'$' + fmtNum(tc)} />
        <StatBox label="UNREALIZED P&L" value={(tp >= 0 ? '+' : '') + '$' + fmtNum(Math.abs(tp))} color={tp >= 0 ? C.gn : C.rd} />
        <StatBox label="TOTAL RETURN" value={(tp >= 0 ? '+' : '') + ((tmv / tc - 1) * 100).toFixed(2) + '%'} color={tp >= 0 ? C.gn : C.rd} />
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <div style={{ flex: 1, height: 140, background: C.panel2, border: `1px solid ${C.border}`, padding: 6 }}>
          <div style={{ fontSize: 8, color: C.mt, ...F.cond, letterSpacing: 1.5, marginBottom: 4 }}>ALLOCATION</div>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={pie} cx="50%" cy="50%" innerRadius={32} outerRadius={50} dataKey="value" stroke="none">
                {pie.map((_, i) => <Cell key={i} fill={PC[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, fontSize: 9 }} formatter={v => '$' + fmtNum(v)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, background: C.panel2, border: `1px solid ${C.border}`, padding: 8 }}>
          <div style={{ fontSize: 8, color: C.mt, ...F.cond, letterSpacing: 1.5, marginBottom: 6 }}>BY ASSET CLASS</div>
          {pie.map((d, i) => (
            <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 8, height: 8, background: PC[i] }} />
                <span style={{ fontSize: 10, color: C.tx }}>{d.name}</span>
              </div>
              <span style={{ fontSize: 10, color: C.tx, ...F.mono, fontWeight: 600 }}>${fmtNum(d.value)} ({((d.value / tmv) * 100).toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>

      <TableHeader cols={[
        { label: 'TICKER', flex: 0, min: 60 },
        { label: 'CLASS', flex: 0, min: 70 },
        { label: 'QTY', flex: 1, align: 'right' },
        { label: 'AVG COST', flex: 1, align: 'right' },
        { label: 'PRICE', flex: 1, align: 'right' },
        { label: 'MKT VALUE', flex: 1, align: 'right' },
        { label: 'P&L', flex: 1, align: 'right' },
        { label: 'RETURN', flex: 1, align: 'right' },
        { label: 'WEIGHT', flex: 1, align: 'right' },
      ]} />
      {pos.map((p, i) => (
        <TableRow key={p.t} i={i}>
          <div style={{ flex: 0, minWidth: 60, color: C.or, fontWeight: 700 }}>{p.t}</div>
          <div style={{ flex: 0, minWidth: 70, color: C.txDim, fontSize: 9 }}>{p.cls}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{p.q}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>${p.ac.toFixed(2)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.tx, fontWeight: 600 }}>${p.pr.toFixed(2)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.tx }}>${fmtNum(p.mv)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: p.pnl >= 0 ? C.gn : C.rd, fontWeight: 600 }}>
            {p.pnl >= 0 ? '+' : ''}${fmtNum(Math.abs(p.pnl))}
          </div>
          <div style={{ flex: 1, textAlign: 'right' }}><Pct v={p.pct} /></div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{((p.mv / tmv) * 100).toFixed(1)}%</div>
        </TableRow>
      ))}
    </div>
  );
}
