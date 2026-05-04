# Martinez & Allen Terminal

Bloomberg-style financial terminal built with React + Vite. Multi-panel layout, command line navigation, full function code system.

## Features

**Function codes (Bloomberg syntax):**
- `DES` — Company description with fundamentals and analyst ratings
- `GP` — Graph: candlestick + RSI(14) + MACD(12,26,9)
- `MAP` — S&P 500 sector heatmap
- `ECO` — Economic calendar (FOMC, CPI, NFP, etc.)
- `EARN` — Earnings calendar with EPS estimates
- `YA` — Bond yield analysis (YTM, duration, convexity)
- `EQS` — Equity screener with multi-factor filters
- `CRYPTO` — Live crypto markets
- `FX` — Forex pairs
- `NEWS` — Financial news feed
- `PORT` — Portfolio tracker
- `CURVE` — US Treasury yield curve
- `H` — Help / command reference

**Multi-panel:** 1×1, 1×2, 2×2, 2×3 layouts. Each panel runs an independent function.

**Keyboard shortcuts:**
- `F1-F6` — Switch active panel
- `Tab` — Cycle panels
- `/` — Focus command line
- `Enter` or `<GO>` — Execute command
- `Esc` — Clear command
- `↑/↓` — Command history
- `Ctrl+M` — Toggle 1×1 ↔ 2×2

**Command syntax:**
```
AAPL <GO>          → AAPL DES (default function)
AAPL GP <GO>       → AAPL chart with indicators
NVDA DES <GO>      → NVIDIA description
MAP <GO>           → S&P 500 heatmap
EQS <GO>           → Equity screener
H <GO>             → Help
```

## Local Development

```bash
npm install
npm run dev
```

## Deployment to Vercel

1. Push this folder to GitHub
2. Go to vercel.com → New Project → import the repo
3. Vercel auto-detects Vite (Build: `npm run build`, Output: `dist`)
4. Click Deploy
5. (Optional) Add environment variables for live data:
   - `VITE_ALPHA_VANTAGE_KEY` — Get free at alphavantage.co
   - `VITE_FRED_KEY` — Get free at fred.stlouisfed.org

## Data sources

| Source | What it powers | Free | Key needed |
|--------|----------------|------|------------|
| CoinGecko | Crypto prices, sparklines | ✓ | No |
| Frankfurter (ECB) | FX rates | ✓ | No |
| Alpha Vantage | Equities, fundamentals | ✓ (25/day) | Yes |
| FRED | Yield curve, macro | ✓ (unlimited) | Yes |
| Mock data | Heatmap, calendars, screener, news | — | — |

The app works fully without API keys (uses CoinGecko + Frankfurter live, mock for the rest).

## Stack

- React 18 + Vite 5
- Recharts for charts
- Custom SVG candlestick component
- JetBrains Mono + Barlow Condensed (Bloomberg-style typography)
