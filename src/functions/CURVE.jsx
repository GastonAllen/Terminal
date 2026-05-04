import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area, ReferenceLine } from 'recharts';
import { C, F } from '../theme';
import { fetchYieldCurve, KEYS } from '../api';
import { TableHeader, TableRow, StatBox } from '../components/UI';

const MOCK_YIELDS = [
  { l: '1M', cur: 5.28, prv: 5.31 }, { l: '3M', cur: 5.25, prv: 5.30 },
  { l: '6M', cur: 5.18, prv: 5.22 }, { l: '1Y', cur: 5.02, prv: 5.08 },
  { l: '2Y', cur: 4.72, prv: 4.80 }, { l: '5Y', cur: 4.38, prv: 4.45 },
  { l: '10Y', cur: 4.28, prv: 4.35 }, { l: '20Y', cur: 4.52, prv: 4.58 },
  { l: '30Y', cur: 4.44, prv: 4.50 },
];

export default function CURVE() {
  const [yields, setYields] = useState(MOCK_YIELDS);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!KEYS.FRED) return;
    fetchYieldCurve().then(d => { if (d) { setYields(d); setLive(true); } }).catch(console.error);
  }, []);

  const y2 = yields.find(y => y.l === '2Y')?.cur || 0;
  const y10 = yields.find(y => y.l === '10Y')?.cur || 0;
  const inv = y2 > y10;

  const spreadHist = Array.from({ length: 60 }, (_, i) => ({
    i, v: +(-0.8 + Math.sin(i / 7) * 0.5 + (i > 30 ? -0.4 : 0) + (Math.random() - 0.5) * 0.1).toFixed(3),
  }));

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>US TREASURY YIELD CURVE</span>
        <span style={{ fontSize: 8, color: live ? C.gn : C.yw }}>● {live ? 'LIVE · FRED' : 'MOCK · Add FRED key'}</span>
      </div>

      {inv && <div style={{ background: '#1a0000', border: `1px solid ${C.rd}`, padding: '5px 10px', marginBottom: 8, fontSize: 10, color: C.rd, letterSpacing: 1 }}>⚠ YIELD CURVE INVERTED · 2Y {">"} 10Y</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
        <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 6 }}>
          <div style={{ fontSize: 8, color: C.mt, ...F.cond, letterSpacing: 1.5, marginBottom: 4 }}>YIELD CURVE</div>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yields}>
                <CartesianGrid stroke={C.border} strokeDasharray="2 3" />
                <XAxis dataKey="l" tick={{ fill: C.mt, fontSize: 9, fontFamily: 'monospace' }} />
                <YAxis domain={[3.5, 6]} tick={{ fill: C.mt, fontSize: 9 }} tickFormatter={v => v + '%'} />
                <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, fontSize: 9 }} formatter={v => v?.toFixed(2) + '%'} />
                <Line type="monotone" dataKey="cur" stroke={C.or} strokeWidth={2} dot={{ fill: C.or, r: 3 }} name="Today" />
                <Line type="monotone" dataKey="prv" stroke={C.gn} strokeWidth={1} strokeDasharray="3 2" dot={false} name="1M Ago" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 6 }}>
          <div style={{ fontSize: 8, color: C.mt, ...F.cond, letterSpacing: 1.5, marginBottom: 4 }}>2Y10Y SPREAD HISTORICAL</div>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spreadHist}>
                <defs>
                  <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={C.rd} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={C.rd} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={C.border} strokeDasharray="2 3" />
                <XAxis dataKey="i" hide />
                <YAxis tick={{ fill: C.mt, fontSize: 9 }} tickFormatter={v => v + '%'} />
                <Tooltip contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, fontSize: 9 }} />
                <ReferenceLine y={0} stroke={C.rd} strokeWidth={1} strokeDasharray="3 2" />
                <Area type="monotone" dataKey="v" stroke={C.or} fill="url(#sg)" strokeWidth={1.3} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <TableHeader cols={[
        { label: 'TENOR', flex: 0, min: 60 },
        { label: 'YIELD', flex: 1, align: 'right' },
        { label: 'PREV', flex: 1, align: 'right' },
        { label: 'Δ BPS', flex: 1, align: 'right' },
      ]} />
      {yields.map((y, i) => {
        const delta = +((y.cur - (y.prv || y.cur)) * 100).toFixed(1);
        return (
          <TableRow key={y.l} i={i}>
            <div style={{ flex: 0, minWidth: 60, color: C.or, fontWeight: 700 }}>{y.l}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.tx, fontWeight: 600, fontSize: 12 }}>{y.cur?.toFixed(2)}%</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{y.prv?.toFixed(2)}%</div>
            <div style={{ flex: 1, textAlign: 'right', color: delta >= 0 ? C.rd : C.gn, fontWeight: 600 }}>
              {delta >= 0 ? '+' : ''}{delta}
            </div>
          </TableRow>
        );
      })}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, marginTop: 8 }}>
        <StatBox label="2Y10Y" value={(y2 - y10).toFixed(2) + '%'} color={inv ? C.rd : C.gn} sub={inv ? 'Inverted' : 'Normal'} />
        <StatBox label="10Y REAL" value="2.18%" sub="FRED: DFII10" />
        <StatBox label="IG OAS" value="112 bps" sub="BAMLC0A0CM" />
        <StatBox label="HY SPREAD" value="342 bps" sub="BAMLH0A0HYM2" />
      </div>
    </div>
  );
}
