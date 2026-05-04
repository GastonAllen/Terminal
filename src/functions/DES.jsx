import { useState, useEffect } from 'react';
import { C, F } from '../theme';
import { COMPANIES } from '../data/mock';
import { fetchCompanyOverview, KEYS } from '../api';
import { fmtNum } from '../utils';
import { Spinner, StatBox } from '../components/UI';

export default function DES({ ticker = 'AAPL' }) {
  const [data, setData] = useState(COMPANIES[ticker.toUpperCase()] || null);
  const [loading, setLoading] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const t = ticker.toUpperCase();
    const fallback = COMPANIES[t] || null;
    setData(fallback);
    
    if (KEYS.ALPHA_VANTAGE) {
      setLoading(true);
      fetchCompanyOverview(t)
        .then(d => {
          if (d && d.Symbol) {
            setData({
              ticker: d.Symbol, name: d.Name, sec: d.Sector, sub: d.Industry,
              country: d.Country, exchange: d.Exchange, currency: d.Currency,
              desc: d.Description, employees: +d.FullTimeEmployees, ceo: '',
              fundamentals: {
                mc: +d.MarketCapitalization / 1e9,
                pe: +d.PERatio, pb: +d.PriceToBookRatio, ps: +d.PriceToSalesRatioTTM,
                eps: +d.EPS, divY: +d.DividendYield * 100,
                payout: +d.PayoutRatio * 100, beta: +d.Beta,
                roe: +d.ReturnOnEquityTTM, roa: +d.ReturnOnAssetsTTM,
                gm: +d.GrossProfitTTM / +d.RevenueTTM, om: +d.OperatingMarginTTM,
                npm: +d.ProfitMargin,
                w52H: +d['52WeekHigh'], w52L: +d['52WeekLow'],
              },
              estimates: {
                targetMean: +d.AnalystTargetPrice,
                ratings: { strongBuy: +d.AnalystRatingStrongBuy, buy: +d.AnalystRatingBuy, hold: +d.AnalystRatingHold, sell: +d.AnalystRatingSell, strongSell: +d.AnalystRatingStrongSell },
              },
            });
            setLive(true);
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [ticker]);

  if (loading) return <Spinner />;
  if (!data) return (
    <div style={{ padding: 16, color: C.mt, fontSize: 11 }}>
      No data for {ticker}. Try AAPL, MSFT, NVDA, GOOGL, TSLA.
      {!KEYS.ALPHA_VANTAGE && <div style={{ marginTop: 8, color: C.yw, fontSize: 9 }}>● Add ALPHA_VANTAGE_KEY for live data on any ticker</div>}
    </div>
  );

  const f = data.fundamentals || {};
  const e = data.estimates || {};
  const totalRatings = e.ratings ? Object.values(e.ratings).reduce((a, b) => a + b, 0) : 0;

  return (
    <div style={{ padding: 12, fontSize: 11, color: C.tx }}>
      <div style={{ marginBottom: 12, padding: 10, background: C.panel2, border: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 4 }}>
          <span style={{ fontSize: 18, color: C.or, ...F.mono, fontWeight: 700 }}>{data.ticker}</span>
          <span style={{ fontSize: 14, color: C.tx, ...F.cond, fontWeight: 600 }}>{data.name}</span>
        </div>
        <div style={{ fontSize: 9, color: C.mt, ...F.mono }}>
          {data.exchange} · {data.sec} · {data.sub} · {data.country} · {data.currency}
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 6, fontWeight: 700 }}>BUSINESS DESCRIPTION</div>
        <div style={{ fontSize: 11, color: C.txDim, lineHeight: 1.5, padding: 10, background: C.panel2, border: `1px solid ${C.border}` }}>{data.desc}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 12 }}>
        <StatBox label="MARKET CAP" value={'$' + fmtNum(f.mc * 1e9)} />
        <StatBox label="P/E RATIO" value={f.pe?.toFixed(1) || '—'} />
        <StatBox label="P/B RATIO" value={f.pb?.toFixed(2) || '—'} />
        <StatBox label="EPS (TTM)" value={'$' + (f.eps?.toFixed(2) || '—')} />
        <StatBox label="DIVIDEND Y" value={(f.divY?.toFixed(2) || '—') + '%'} />
        <StatBox label="BETA" value={f.beta?.toFixed(2) || '—'} />
        <StatBox label="ROE" value={(f.roe * 100).toFixed(1) + '%'} color={f.roe > 0.15 ? C.gn : f.roe < 0.05 ? C.rd : C.tx} />
        <StatBox label="GROSS MARGIN" value={(f.gm * 100).toFixed(1) + '%'} />
        <StatBox label="NET MARGIN" value={(f.npm * 100).toFixed(1) + '%'} />
        <StatBox label="DEBT/EQUITY" value={f.debtEq?.toFixed(2) || '—'} />
        <StatBox label="52W HIGH" value={'$' + f.w52H?.toFixed(2)} />
        <StatBox label="52W LOW" value={'$' + f.w52L?.toFixed(2)} />
      </div>

      {data.employees > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 12 }}>
          <StatBox label="EMPLOYEES" value={data.employees?.toLocaleString() || '—'} size={12} />
          <StatBox label="FOUNDED" value={data.founded || '—'} size={12} />
          <StatBox label="CEO" value={data.ceo || '—'} size={11} />
        </div>
      )}

      {e.targetMean > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 6, fontWeight: 700 }}>ANALYST CONSENSUS</div>
          <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 9, color: C.mt, letterSpacing: 1.5 }}>12-MONTH TARGET</span>
              <span style={{ fontSize: 16, color: C.or, ...F.mono, fontWeight: 700 }}>${e.targetMean?.toFixed(2)}</span>
            </div>
            {totalRatings > 0 && (
              <div>
                <div style={{ fontSize: 9, color: C.mt, marginBottom: 4 }}>{totalRatings} ANALYSTS</div>
                <div style={{ display: 'flex', height: 12, background: '#000', border: `1px solid ${C.border}` }}>
                  {[
                    { v: e.ratings.strongBuy, c: C.gn, l: 'SB' },
                    { v: e.ratings.buy, c: '#7cb342', l: 'B' },
                    { v: e.ratings.hold, c: C.yw, l: 'H' },
                    { v: e.ratings.sell, c: '#ff7043', l: 'S' },
                    { v: e.ratings.strongSell, c: C.rd, l: 'SS' },
                  ].map((r, i) => r.v > 0 && (
                    <div key={i} style={{ flex: r.v, background: r.c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#000', fontWeight: 700 }}>
                      {r.v}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 8, color: C.mt }}>
                  <span>Strong Buy {e.ratings.strongBuy}</span>
                  <span>Buy {e.ratings.buy}</span>
                  <span>Hold {e.ratings.hold}</span>
                  <span>Sell {e.ratings.sell + e.ratings.strongSell}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div style={{ fontSize: 8, color: C.mt, textAlign: 'right', marginTop: 8 }}>
        {live ? '● LIVE · Alpha Vantage' : '● MOCK · ' + (KEYS.ALPHA_VANTAGE ? 'ticker not in cache' : 'add API key for live data')}
      </div>
    </div>
  );
}
