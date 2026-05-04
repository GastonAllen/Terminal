import { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { C, F } from '../theme';
import { fetchFX } from '../api';
import { genSeries } from '../utils';
import { TableHeader, TableRow, Spinner } from '../components/UI';

export default function FX() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFX().then(setData).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>FOREIGN EXCHANGE</span>
        <span style={{ fontSize: 8, color: C.gn }}>● LIVE · ECB via Frankfurter</span>
      </div>

      <TableHeader cols={[
        { label: 'PAIR', flex: 1 },
        { label: 'RATE', flex: 1, align: 'right' },
        { label: 'BID', flex: 1, align: 'right' },
        { label: 'ASK', flex: 1, align: 'right' },
        { label: 'SPREAD', flex: 1, align: 'right' },
        { label: 'CHART', flex: 1, min: 80 },
      ]} />
      {(data || []).map((f, i) => {
        const bid = f.rate ? +(f.rate * 0.9999).toFixed(5) : null;
        const ask = f.rate ? +(f.rate * 1.0001).toFixed(5) : null;
        const spread = bid && ask ? ((ask - bid) * 10000).toFixed(1) : '—';
        return (
          <TableRow key={f.pair} i={i}>
            <div style={{ flex: 1, color: C.or, fontWeight: 700 }}>{f.pair}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.tx, fontWeight: 600 }}>{f.rate?.toFixed(4) || '—'}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{bid?.toFixed(4) || '—'}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{ask?.toFixed(4) || '—'}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.mt }}>{spread} pips</div>
            <div style={{ flex: 1, minWidth: 80, height: 24 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={genSeries(f.rate || 1, 30)}>
                  <Line type="monotone" dataKey="v" stroke={C.or} dot={false} strokeWidth={1.2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TableRow>
        );
      })}

      <div style={{ marginTop: 8, padding: '6px 8px', fontSize: 9, color: C.mt, background: C.panel2, border: `1px solid ${C.border}` }}>
        ECB reference rates · Updated daily at 16:00 CET · Bid/Ask synthetic from mid (real spreads vary by venue)
      </div>
    </div>
  );
}
