import { C, F } from '../theme';
import { EARNINGS_CALENDAR } from '../data/mock';
import { TableHeader, TableRow } from '../components/UI';

export default function EARN() {
  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>EARNINGS CALENDAR</span>
        <span style={{ fontSize: 9, color: C.mt, marginLeft: 12 }}>Next 30 days · BMO=Before Market Open · AMC=After Market Close</span>
      </div>

      <TableHeader cols={[
        { label: 'DATE', flex: 0, min: 60 },
        { label: 'TIME', flex: 0, min: 50 },
        { label: 'TICKER', flex: 0, min: 60 },
        { label: 'COMPANY', flex: 2 },
        { label: 'MKT CAP', flex: 1, align: 'right' },
        { label: 'EPS EST', flex: 1, align: 'right' },
        { label: 'EPS PREV', flex: 1, align: 'right' },
        { label: 'REV EST', flex: 1, align: 'right' },
      ]} />

      {EARNINGS_CALENDAR.map((e, i) => {
        const dt = new Date(e.date);
        const surp = ((e.epsEst - e.epsPrev) / Math.abs(e.epsPrev) * 100).toFixed(1);
        return (
          <TableRow key={i} i={i}>
            <div style={{ flex: 0, minWidth: 60, color: C.tx }}>
              {dt.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}
            </div>
            <div style={{ flex: 0, minWidth: 50 }}>
              <span style={{ fontSize: 8, color: e.time === 'AMC' ? C.bl : C.yw, padding: '1px 5px', border: `1px solid ${e.time === 'AMC' ? C.bl : C.yw}`, ...F.cond, fontWeight: 700 }}>
                {e.time}
              </span>
            </div>
            <div style={{ flex: 0, minWidth: 60, color: C.or, fontWeight: 700 }}>{e.ticker}</div>
            <div style={{ flex: 2, color: C.tx }}>{e.name}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{e.mkCap}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.tx, fontWeight: 600 }}>${e.epsEst?.toFixed(2)}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>${e.epsPrev?.toFixed(2)}</div>
            <div style={{ flex: 1, textAlign: 'right', color: C.tx }}>{e.revEst}</div>
          </TableRow>
        );
      })}

      <div style={{ marginTop: 8, padding: '6px 8px', fontSize: 9, color: C.mt, background: C.panel2, border: `1px solid ${C.border}` }}>
        ● MOCK data · Estimates from analyst consensus
      </div>
    </div>
  );
}
