import { useState, useMemo } from 'react';
import { C, F } from '../theme';
import { SCREENER_UNIVERSE } from '../data/mock';
import { TableHeader, TableRow } from '../components/UI';

const SECTORS = ['All', 'Technology', 'Healthcare', 'Financials', 'Consumer Disc.', 'Communication', 'Industrials', 'Consumer Stap.', 'Energy', 'Utilities', 'Real Estate', 'Materials'];

export default function EQS() {
  const [sector, setSector] = useState('All');
  const [peMax, setPeMax] = useState(100);
  const [divMin, setDivMin] = useState(0);
  const [mcMin, setMcMin] = useState(0);
  const [roeMin, setRoeMin] = useState(0);
  const [betaMax, setBetaMax] = useState(3);
  const [sortBy, setSortBy] = useState('mc');
  const [sortDir, setSortDir] = useState('desc');

  const filtered = useMemo(() => {
    let r = SCREENER_UNIVERSE.filter(s => {
      if (sector !== 'All' && s.sec !== sector) return false;
      if (s.pe > peMax) return false;
      if (s.divY < divMin) return false;
      if (s.mc < mcMin) return false;
      if (s.roe * 100 < roeMin) return false;
      if (s.beta > betaMax) return false;
      return true;
    });
    r.sort((a, b) => {
      const av = a[sortBy], bv = b[sortBy];
      return sortDir === 'desc' ? bv - av : av - bv;
    });
    return r;
  }, [sector, peMax, divMin, mcMin, roeMin, betaMax, sortBy, sortDir]);

  const Filter = ({ label, value, setValue, suffix, step = 1 }) => (
    <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 6 }}>
      <div style={{ fontSize: 7, color: C.mt, letterSpacing: 1.5, ...F.cond, marginBottom: 3 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <input
          type="number" value={value} step={step}
          onChange={e => setValue(parseFloat(e.target.value) || 0)}
          style={{ background: '#000', border: `1px solid ${C.border}`, color: C.or, padding: '2px 5px', fontSize: 11, ...F.mono, fontWeight: 700, width: '100%', outline: 'none' }}
        />
        {suffix && <span style={{ fontSize: 8, color: C.mt }}>{suffix}</span>}
      </div>
    </div>
  );

  const handleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    else { setSortBy(col); setSortDir('desc'); }
  };

  const SortHead = ({ col, label, align }) => (
    <div onClick={() => handleSort(col)} style={{
      flex: 1, textAlign: align || 'left',
      fontSize: 8, color: sortBy === col ? C.or : C.orBright,
      letterSpacing: 1.5, ...F.cond, fontWeight: 700, cursor: 'pointer',
    }}>
      {label} {sortBy === col && (sortDir === 'desc' ? '▼' : '▲')}
    </div>
  );

  return (
    <div style={{ padding: 8, fontSize: 10 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>EQUITY SCREENER</span>
        <span style={{ fontSize: 10, color: C.tx, ...F.mono, fontWeight: 700 }}>{filtered.length} matches</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr', gap: 4, marginBottom: 8 }}>
        <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 6 }}>
          <div style={{ fontSize: 7, color: C.mt, letterSpacing: 1.5, ...F.cond, marginBottom: 3 }}>SECTOR</div>
          <select value={sector} onChange={e => setSector(e.target.value)}
            style={{ background: '#000', border: `1px solid ${C.border}`, color: C.or, padding: '2px 5px', fontSize: 11, ...F.mono, fontWeight: 700, width: '100%', outline: 'none' }}>
            {SECTORS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <Filter label="P/E MAX" value={peMax} setValue={setPeMax} step={5} />
        <Filter label="DIV YIELD MIN" value={divMin} setValue={setDivMin} suffix="%" step={0.5} />
        <Filter label="MKT CAP MIN" value={mcMin} setValue={setMcMin} suffix="B" step={50} />
        <Filter label="ROE MIN" value={roeMin} setValue={setRoeMin} suffix="%" step={5} />
        <Filter label="BETA MAX" value={betaMax} setValue={setBetaMax} step={0.25} />
      </div>

      <div style={{ display: 'flex', gap: 8, padding: '4px 8px', borderBottom: `1px solid ${C.borderActive}`, background: '#000' }}>
        <SortHead col="t" label="TICKER" />
        <div style={{ flex: 2, fontSize: 8, color: C.orBright, ...F.cond, fontWeight: 700, letterSpacing: 1.5 }}>NAME</div>
        <SortHead col="price" label="PRICE" align="right" />
        <SortHead col="mc" label="MKT CAP" align="right" />
        <SortHead col="pe" label="P/E" align="right" />
        <SortHead col="pb" label="P/B" align="right" />
        <SortHead col="divY" label="DIV%" align="right" />
        <SortHead col="beta" label="BETA" align="right" />
        <SortHead col="eps" label="EPS" align="right" />
        <SortHead col="roe" label="ROE" align="right" />
      </div>

      {filtered.map((s, i) => (
        <TableRow key={s.t} i={i}>
          <div style={{ flex: 1, color: C.or, fontWeight: 700 }}>{s.t}</div>
          <div style={{ flex: 2, color: C.tx, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.tx, fontWeight: 600 }}>${s.price.toFixed(2)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>${s.mc}B</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.tx }}>{s.pe.toFixed(1)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>{s.pb.toFixed(1)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: s.divY > 0 ? C.gn : C.mt }}>{s.divY.toFixed(2)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.tx }}>{s.beta.toFixed(2)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: C.txDim }}>${s.eps.toFixed(2)}</div>
          <div style={{ flex: 1, textAlign: 'right', color: s.roe > 0.2 ? C.gn : C.tx }}>{(s.roe * 100).toFixed(1)}%</div>
        </TableRow>
      ))}

      {filtered.length === 0 && (
        <div style={{ padding: 32, textAlign: 'center', color: C.mt, fontSize: 11 }}>
          No matches. Loosen your filters.
        </div>
      )}
    </div>
  );
}
