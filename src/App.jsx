import { useState, useEffect, useCallback } from 'react';
import { C, F } from './theme';
import { FUNCTIONS } from './functions/registry';
import Header from './components/Header';
import TickerTape from './components/TickerTape';
import CommandLine from './components/CommandLine';
import { PanelHeader } from './components/UI';
import HELP from './functions/HELP';

const DEFAULT_PANELS = [
  { func: 'HELP', ticker: null },
  { func: 'CRYPTO', ticker: null },
  { func: 'CURVE', ticker: null },
  { func: 'NEWS', ticker: null },
  { func: 'MAP', ticker: null },
  { func: 'ECO', ticker: null },
];

const GRID_LAYOUTS = {
  1: { cols: '1fr', rows: '1fr', count: 1 },
  2: { cols: '1fr 1fr', rows: '1fr', count: 2 },
  3: { cols: '1fr 1fr', rows: '1fr 1fr', count: 4 },
  4: { cols: '1fr 1fr 1fr', rows: '1fr 1fr', count: 6 },
};

export default function App() {
  const [panelMode, setPanelMode] = useState(3); // 2x2 default
  const [panels, setPanels] = useState(DEFAULT_PANELS);
  const [activePanel, setActivePanel] = useState(0);
  const [maximized, setMaximized] = useState(null);

  const layout = GRID_LAYOUTS[panelMode];
  const visiblePanels = panels.slice(0, layout.count);

  const handleExecute = useCallback((cmd) => {
    setPanels(p => {
      const newPanels = [...p];
      newPanels[activePanel] = { func: cmd.func, ticker: cmd.ticker };
      return newPanels;
    });
    if (maximized !== null && maximized !== activePanel) setMaximized(null);
  }, [activePanel, maximized]);

  // Keyboard shortcuts: F1-F8 to switch panels
  useEffect(() => {
    const handler = (e) => {
      const fnMap = { F1: 0, F2: 1, F3: 2, F4: 3, F5: 4, F6: 5 };
      if (fnMap[e.key] !== undefined && fnMap[e.key] < layout.count) {
        e.preventDefault();
        setActivePanel(fnMap[e.key]);
      } else if (e.key === 'Tab' && !e.target.matches('input, select, textarea, button')) {
        e.preventDefault();
        setActivePanel(p => (p + 1) % layout.count);
      } else if (e.ctrlKey && e.key === 'm') {
        e.preventDefault();
        setPanelMode(m => m === 1 ? 3 : 1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [layout.count]);

  const renderPanel = (panel, idx) => {
    const fn = FUNCTIONS[panel.func];
    const Component = fn?.component || HELP;
    const ticker = panel.ticker || 'AAPL';
    const isActive = idx === activePanel;
    
    return (
      <div key={idx}
        onClick={() => setActivePanel(idx)}
        style={{
          background: C.panel, border: `1px solid ${isActive ? C.or : C.border}`,
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
          gridColumn: maximized === idx ? `1 / -1` : 'auto',
          gridRow: maximized === idx ? '1 / -1' : 'auto',
        }}>
        <PanelHeader
          code={panel.func}
          title={fn?.name || 'Help'}
          ticker={panel.ticker}
          onMaximize={() => setMaximized(maximized === idx ? null : idx)}
          isMaximized={maximized === idx}
        />
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          <Component ticker={ticker} />
        </div>
      </div>
    );
  };

  return (
    <div style={{ background: '#000', height: '100vh', color: C.tx, display: 'flex', flexDirection: 'column', fontFamily: "'JetBrains Mono', monospace" }}>
      <Header panelMode={panelMode} setPanelMode={setPanelMode} />
      <TickerTape />
      
      <div style={{
        flex: 1, padding: 4,
        display: 'grid',
        gridTemplateColumns: maximized !== null ? '1fr' : layout.cols,
        gridTemplateRows: maximized !== null ? '1fr' : layout.rows,
        gap: 4, overflow: 'hidden', minHeight: 0,
      }}>
        {maximized !== null
          ? renderPanel(visiblePanels[maximized], maximized)
          : visiblePanels.map((p, i) => renderPanel(p, i))}
      </div>
      
      <CommandLine onExecute={handleExecute} activePanel={activePanel} />
      
      <div style={{ background: '#000', padding: '2px 12px', borderTop: `1px solid ${C.border}`, display: 'flex', gap: 16, fontSize: 8, color: C.mt, height: 18, alignItems: 'center', flexShrink: 0 }}>
        <span>F1-F6: switch panel</span>
        <span>Tab: cycle</span>
        <span>Ctrl+M: toggle panels</span>
        <span>/: focus command</span>
        <span>Esc: clear</span>
        <span style={{ marginLeft: 'auto' }}>Type <span style={{ color: C.yw }}>H</span> for help</span>
      </div>
    </div>
  );
}
