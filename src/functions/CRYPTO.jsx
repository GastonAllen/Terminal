import { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { C, F } from '../theme';
import { fetchCrypto, fetchGlobalCrypto } from '../api';
import { fmtNum } from '../utils';
import { TableHeader, TableRow, Pct, StatBox, Spinner } from '../components/UI';

export default function CRYPTO() {
  const [data, setData] = useState(null);
  const [glob, setGlob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchCrypto(), fetchGlobalCrypto()])
      .then(([c, g]) => { setData(c); setGlob(g); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>CRYPTOCURRENCY MARKETS</span>
        <span style={{ fontSize: 8, color: C.gn }}>● LIVE · CoinGecko</span>
      </div>

      {glob && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, marginBottom: 8 }}>
          <StatBox label="TOTAL MKT CAP" value={'$' + fmtNum(glob.total_market_cap?.usd)} />
          <StatBox label="24H VOLUME" value={'$' + fmtNum(glob.total_volume?.usd)} />
          <StatBox label="BTC DOMINANCE" value={glob.market_cap_percentage?.btc?.toFixed(1) + '%'} color={C.yw} />
          <StatBox label="ETH DOMINANCE" value={glob.market_cap_percentage?.eth?.toFixed(1) + '%'} color={C.bl} />
        </div>
      )}

      <TableHeader cols={[
        { label: '#', flex: 0, min: 28 },
        { label: 'SYMBOL', flex: 0, min: 50 },
        { label: 'NAME', flex: 2 },
        { label: 'PRICE', flex: 1, align: 'right' },
        { label: '24H %', flex: 1, align: 'right' },
        { label: '7D %', flex: 1, align: 'right' },
        { label: '30D %', flex: 1, align: 'right' },
        { label: 'MKT CAP', flex: 1, align: 'right' },
        { label: 'VOLUME', flex: 1, align: 'right' },
        { label: '7D CHART', flex: 0, min: 60 },
      ]} />
      {(data || []).map((c, i) => (
        <TableRow key={c.sym} i={i}>
          <div style={{ flex: 0, minWidth: 28, color: C.mt }}>{c.rank}</div>
          <div style={{ flex: 0, minWidth: 50, color: C.or, fontWeight: 700 }}>{c.sym}</div>
          <div style={{ flex: 2, color: C.tx, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.tx, fontWeight: 600 }}>${fmtNum(c.price, c.price < 1 ? 4 : 2)}</div>
          <div style={{ flex: 1, textAlign: 'right' }}><Pct v={c.c24} /></div>
          <div style={{ flex: 1, textAlign: 'right' }}><Pct v={c.c7d} /></div>
          <div style={{ flex: 1, textAlign: 'right' }}><Pct v={c.c30d} /></div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>${c.cap}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>${c.vol}</div>
          <div style={{ flex: 0, minWidth: 60, height: 24 }}>
            {c.sparkline?.length > 0 && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={c.sparkline}>
                  <Line type="monotone" dataKey="v" stroke={c.c7d >= 0 ? C.gn : C.rd} dot={false} strokeWidth={1.2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </TableRow>
      ))}
    </div>
  );
}
