import { C, F } from '../theme';

export const Spinner = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 40 }}>
    <div style={{ width: 18, height: 18, border: `2px solid ${C.dm}`, borderTop: `2px solid ${C.or}`, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
  </div>
);

export const Pct = ({ v, size = 11 }) => (
  <span style={{ ...F.mono, color: v >= 0 ? C.gn : C.rd, fontSize: size }}>
    {v >= 0 ? '+' : ''}{v?.toFixed(2)}%
  </span>
);

export const StatBox = ({ label, value, color, sub, size = 14 }) => (
  <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: '8px 10px' }}>
    <div style={{ fontSize: 8, color: C.mt, letterSpacing: 1.5, ...F.cond, marginBottom: 3 }}>{label}</div>
    <div style={{ fontSize: size, color: color || C.tx, ...F.mono, fontWeight: 700 }}>{value}</div>
    {sub && <div style={{ fontSize: 8, color: C.mt, marginTop: 2 }}>{sub}</div>}
  </div>
);

export const PanelHeader = ({ code, title, ticker, onClose, onMaximize, isMaximized }) => (
  <div style={{ background: C.headerBg, color: C.headerText, padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, ...F.cond, fontWeight: 700, letterSpacing: 1.5, height: 22 }}>
    <span style={{ background: '#000', color: C.or, padding: '1px 5px', fontSize: 9 }}>{code}</span>
    {ticker && <span style={{ color: '#000', ...F.mono, fontWeight: 700 }}>{ticker}</span>}
    <span style={{ flex: 1 }}>{title}</span>
    {onMaximize && (
      <button onClick={onMaximize} style={{ background: 'none', border: 'none', color: '#000', cursor: 'pointer', padding: '0 4px', fontSize: 11, fontWeight: 700 }}>
        {isMaximized ? '▢' : '◰'}
      </button>
    )}
    {onClose && (
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#000', cursor: 'pointer', padding: '0 4px', fontSize: 11, fontWeight: 700 }}>×</button>
    )}
  </div>
);

export const TableRow = ({ i, children, onClick, selected }) => (
  <div onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 8, padding: '4px 8px',
    background: selected ? C.panelHover : i % 2 === 0 ? C.panel2 : 'transparent',
    borderBottom: `1px solid ${C.border}`, cursor: onClick ? 'pointer' : 'default',
    fontSize: 11, ...F.mono,
  }}>{children}</div>
);

export const TableHeader = ({ cols }) => (
  <div style={{ display: 'flex', gap: 8, padding: '4px 8px', borderBottom: `1px solid ${C.borderActive}`, background: '#000' }}>
    {cols.map((c, i) => (
      <div key={i} style={{
        flex: c.flex || 1, textAlign: c.align || 'left',
        fontSize: 8, color: C.orBright, letterSpacing: 1.5, ...F.cond, fontWeight: 700,
        minWidth: c.min, maxWidth: c.max,
      }}>{c.label}</div>
    ))}
  </div>
);

export const Empty = ({ msg }) => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 32, color: C.mt, fontSize: 11 }}>
    {msg}
  </div>
);
