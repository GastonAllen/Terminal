import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import { C, F } from '../theme';
import { calcYTM, calcDuration, calcModDuration, calcConvexity } from '../utils';
import { StatBox } from '../components/UI';

export default function YA() {
  const [face, setFace] = useState(1000);
  const [coupon, setCoupon] = useState(4.5);
  const [maturity, setMaturity] = useState(10);
  const [price, setPrice] = useState(982);
  const [freq, setFreq] = useState(2);

  const calcs = useMemo(() => {
    const cr = coupon / 100;
    const ytm = calcYTM(price, face, cr, maturity, freq);
    const macD = calcDuration(face, cr, ytm, maturity, freq);
    const modD = calcModDuration(macD, ytm, freq);
    const conv = calcConvexity(face, cr, ytm, maturity, freq);
    const cy = ((coupon * face) / 100 / price) * 100;

    // Price sensitivity: -2% to +2% yield change
    const sensitivity = [];
    for (let dy = -200; dy <= 200; dy += 25) {
      const newY = ytm + dy / 10000;
      const c = (cr * face) / freq;
      let p = 0;
      for (let t = 1; t <= maturity * freq; t++) {
        p += c / Math.pow(1 + newY / freq, t);
      }
      p += face / Math.pow(1 + newY / freq, maturity * freq);
      sensitivity.push({ dy, price: +p.toFixed(2), pctChg: ((p - price) / price * 100).toFixed(2) });
    }

    return { ytm: ytm * 100, macD, modD, conv, cy, sensitivity };
  }, [face, coupon, maturity, price, freq]);

  const Input = ({ label, value, setValue, suffix, step = 1 }) => (
    <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 8 }}>
      <div style={{ fontSize: 8, color: C.mt, letterSpacing: 1.5, ...F.cond, marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <input
          type="number" value={value} step={step}
          onChange={e => setValue(parseFloat(e.target.value) || 0)}
          style={{ background: '#000', border: `1px solid ${C.border}`, color: C.or, padding: '3px 6px', fontSize: 12, ...F.mono, fontWeight: 700, width: '100%', outline: 'none' }}
        />
        {suffix && <span style={{ fontSize: 9, color: C.mt }}>{suffix}</span>}
      </div>
    </div>
  );

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>BOND YIELD ANALYSIS</span>
      </div>

      <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 4, fontWeight: 700 }}>BOND PARAMETERS</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, marginBottom: 10 }}>
        <Input label="FACE VALUE" value={face} setValue={setFace} suffix="$" step={100} />
        <Input label="COUPON RATE" value={coupon} setValue={setCoupon} suffix="%" step={0.25} />
        <Input label="MATURITY" value={maturity} setValue={setMaturity} suffix="yrs" step={1} />
        <Input label="MARKET PRICE" value={price} setValue={setPrice} suffix="$" step={1} />
        <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 8 }}>
          <div style={{ fontSize: 8, color: C.mt, letterSpacing: 1.5, ...F.cond, marginBottom: 4 }}>FREQUENCY</div>
          <select value={freq} onChange={e => setFreq(+e.target.value)}
            style={{ background: '#000', border: `1px solid ${C.border}`, color: C.or, padding: '3px 6px', fontSize: 12, ...F.mono, fontWeight: 700, width: '100%', outline: 'none' }}>
            <option value={1}>Annual</option>
            <option value={2}>Semi-annual</option>
            <option value={4}>Quarterly</option>
          </select>
        </div>
      </div>

      <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 4, fontWeight: 700 }}>ANALYTICS</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, marginBottom: 10 }}>
        <StatBox label="YTM" value={calcs.ytm.toFixed(3) + '%'} color={C.or} sub="Yield to maturity" />
        <StatBox label="CURRENT YIELD" value={calcs.cy.toFixed(3) + '%'} sub="Coupon / price" />
        <StatBox label="MAC DURATION" value={calcs.macD.toFixed(3)} sub="Years (weighted CF)" />
        <StatBox label="MOD DURATION" value={calcs.modD.toFixed(3)} sub="% Δ price per 1% Δ yield" />
        <StatBox label="CONVEXITY" value={calcs.conv.toFixed(2)} sub="2nd order sensitivity" />
      </div>

      <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 4, fontWeight: 700 }}>PRICE-YIELD SENSITIVITY</div>
      <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 8, height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={calcs.sensitivity}>
            <CartesianGrid stroke={C.border} strokeDasharray="2 3" />
            <XAxis dataKey="dy" tick={{ fill: C.mt, fontSize: 9, fontFamily: 'monospace' }} tickFormatter={v => (v >= 0 ? '+' : '') + v + 'bps'} />
            <YAxis tick={{ fill: C.mt, fontSize: 9, fontFamily: 'monospace' }} domain={['auto', 'auto']} />
            <Tooltip
              contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, fontSize: 9 }}
              formatter={(v, name) => name === 'price' ? '$' + v : v + '%'}
              labelFormatter={l => `Yield Δ: ${l >= 0 ? '+' : ''}${l} bps`}
            />
            <ReferenceLine x={0} stroke={C.or} strokeWidth={1} strokeDasharray="3 2" />
            <Line type="monotone" dataKey="price" stroke={C.or} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: 8, padding: '6px 8px', fontSize: 9, color: C.mt, background: C.panel2, border: `1px solid ${C.border}` }}>
        Newton-Raphson for YTM · Modified duration assumes flat yield curve · Convexity adjustment for large yield moves
      </div>
    </div>
  );
}
