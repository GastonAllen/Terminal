import { C, F } from '../theme';

const COMMANDS = [
  { code: 'DES', name: 'Description', desc: 'Company fundamentals, business overview, analyst ratings', usage: 'AAPL DES <GO>' },
  { code: 'GP', name: 'Graph', desc: 'Candlestick chart with RSI and MACD indicators', usage: 'AAPL GP <GO>' },
  { code: 'MAP', name: 'Heat Map', desc: 'S&P 500 performance heatmap by sector', usage: 'MAP <GO>' },
  { code: 'ECO', name: 'Economic Calendar', desc: 'Upcoming macro releases, FOMC, CPI, NFP, etc.', usage: 'ECO <GO>' },
  { code: 'EARN', name: 'Earnings Calendar', desc: 'Upcoming earnings with EPS and revenue estimates', usage: 'EARN <GO>' },
  { code: 'YA', name: 'Yield Analysis', desc: 'Bond YTM, duration, convexity calculator', usage: 'YA <GO>' },
  { code: 'EQS', name: 'Equity Screener', desc: 'Filter stocks by P/E, dividend yield, ROE, beta, etc.', usage: 'EQS <GO>' },
  { code: 'CRYPTO', name: 'Crypto Markets', desc: 'Top cryptocurrencies, live prices via CoinGecko', usage: 'CRYPTO <GO>' },
  { code: 'FX', name: 'Foreign Exchange', desc: 'Major FX pairs from ECB reference rates', usage: 'FX <GO>' },
  { code: 'NEWS', name: 'News Feed', desc: 'Financial news with sentiment tags', usage: 'NEWS <GO>' },
  { code: 'PORT', name: 'Portfolio', desc: 'Position tracker with P&L and allocation', usage: 'PORT <GO>' },
  { code: 'CURVE', name: 'Yield Curve', desc: 'US Treasury yield curve and spreads', usage: 'CURVE <GO>' },
  { code: 'H', name: 'Help', desc: 'Show this command reference', usage: 'H <GO>' },
];

const SHORTCUTS = [
  { keys: '<GO> or Enter', desc: 'Execute command' },
  { keys: 'F1 — F8', desc: 'Switch active panel (multi-panel mode)' },
  { keys: 'Esc', desc: 'Clear command line' },
  { keys: 'Tab', desc: 'Cycle between panels' },
  { keys: 'Ctrl+M', desc: 'Toggle multi-panel mode' },
];

export default function HELP() {
  return (
    <div style={{ padding: 8, fontSize: 11 }}>
      <div style={{ padding: '6px 8px', background: C.panel2, border: `1px solid ${C.border}`, marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: C.or, ...F.cond, letterSpacing: 2, fontWeight: 700 }}>HELP — COMMAND REFERENCE</span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 6, fontWeight: 700, padding: '0 4px' }}>FUNCTION CODES</div>
        <div style={{ background: C.panel2, border: `1px solid ${C.border}` }}>
          {COMMANDS.map((cmd, i) => (
            <div key={cmd.code} style={{ display: 'flex', gap: 12, padding: '8px 10px', borderBottom: i < COMMANDS.length - 1 ? `1px solid ${C.border}` : 'none', background: i % 2 === 0 ? 'transparent' : '#0a0a0a' }}>
              <div style={{ minWidth: 60, color: C.or, ...F.mono, fontWeight: 700, fontSize: 12 }}>{cmd.code}</div>
              <div style={{ minWidth: 130, color: C.tx, ...F.cond, fontSize: 11, fontWeight: 600 }}>{cmd.name}</div>
              <div style={{ flex: 1, color: C.txDim, fontSize: 10 }}>{cmd.desc}</div>
              <div style={{ minWidth: 140, color: C.yw, ...F.mono, fontSize: 9, textAlign: 'right' }}>{cmd.usage}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 6, fontWeight: 700, padding: '0 4px' }}>KEYBOARD SHORTCUTS</div>
        <div style={{ background: C.panel2, border: `1px solid ${C.border}` }}>
          {SHORTCUTS.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: '6px 10px', borderBottom: i < SHORTCUTS.length - 1 ? `1px solid ${C.border}` : 'none' }}>
              <div style={{ minWidth: 140, color: C.yw, ...F.mono, fontWeight: 700, fontSize: 10 }}>{s.keys}</div>
              <div style={{ flex: 1, color: C.tx, fontSize: 10 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: 9, color: C.orBright, ...F.cond, letterSpacing: 2, marginBottom: 6, fontWeight: 700, padding: '0 4px' }}>SYNTAX EXAMPLES</div>
        <div style={{ background: C.panel2, border: `1px solid ${C.border}`, padding: 10 }}>
          <div style={{ fontSize: 10, color: C.txDim, lineHeight: 1.8 }}>
            <div><span style={{ color: C.yw, ...F.mono }}>{'AAPL <GO>'}</span> &nbsp;→ Default function (DES) for ticker</div>
            <div><span style={{ color: C.yw, ...F.mono }}>{'NVDA GP <GO>'}</span> &nbsp;→ Open NVDA chart with indicators</div>
            <div><span style={{ color: C.yw, ...F.mono }}>{'MAP <GO>'}</span> &nbsp;→ Open S&P 500 sector heatmap</div>
            <div><span style={{ color: C.yw, ...F.mono }}>{'EQS <GO>'}</span> &nbsp;→ Open equity screener</div>
            <div><span style={{ color: C.yw, ...F.mono }}>{'H <GO>'}</span> &nbsp;→ Show this help screen</div>
          </div>
        </div>
      </div>
    </div>
  );
}
