import { useState, useRef, useEffect } from 'react';
import { C, F } from '../theme';
import { parseCommand, FUNCTIONS } from '../functions/registry';

export default function CommandLine({ onExecute, activePanel }) {
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef(null);

  useEffect(() => {
    const focusInput = (e) => {
      if (e.key === '/' || (e.ctrlKey && e.key === 'l')) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', focusInput);
    return () => window.removeEventListener('keydown', focusInput);
  }, []);

  const execute = () => {
    if (!value.trim()) return;
    const parsed = parseCommand(value);
    if (parsed) {
      const fn = FUNCTIONS[parsed.func];
      if (fn) {
        onExecute(parsed);
        setHistory(h => [value, ...h].slice(0, 20));
        setHistoryIdx(-1);
        setValue('');
      } else {
        alert(`Unknown function: ${parsed.func}. Type H <GO> for help.`);
      }
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); execute(); }
    else if (e.key === 'Escape') { setValue(''); setHistoryIdx(-1); }
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(historyIdx + 1, history.length - 1);
      if (idx >= 0 && history[idx]) { setValue(history[idx]); setHistoryIdx(idx); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = historyIdx - 1;
      if (idx >= 0) { setValue(history[idx]); setHistoryIdx(idx); }
      else { setValue(''); setHistoryIdx(-1); }
    }
  };

  return (
    <div style={{ background: '#000', borderTop: `2px solid ${C.or}`, borderBottom: `1px solid ${C.border}`, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 8, height: 30, flexShrink: 0 }}>
      <span style={{ fontSize: 8, color: C.mt, ...F.cond, letterSpacing: 1 }}>PANEL {activePanel + 1}</span>
      <span style={{ color: C.or, ...F.mono, fontSize: 13, fontWeight: 700 }}>{'>'}</span>
      <input
        ref={inputRef}
        value={value}
        onChange={e => setValue(e.target.value.toUpperCase())}
        onKeyDown={handleKey}
        placeholder="Type command... (e.g. AAPL DES, MAP, EQS, H for help)"
        style={{
          flex: 1, background: 'transparent', border: 'none', outline: 'none',
          color: C.cmdText, ...F.mono, fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
          textTransform: 'uppercase',
        }}
      />
      <button onClick={execute} style={{
        background: C.or, color: '#000', border: 'none', padding: '3px 12px',
        fontSize: 10, ...F.cond, fontWeight: 700, letterSpacing: 2, cursor: 'pointer',
      }}>{'<GO>'}</button>
    </div>
  );
}
