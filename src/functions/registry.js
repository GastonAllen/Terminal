import DES from './DES';
import GP from './GP';
import MAP from './MAP';
import ECO from './ECO';
import EARN from './EARN';
import YA from './YA';
import EQS from './EQS';
import CRYPTO from './CRYPTO';
import FX from './FX';
import NEWS from './NEWS';
import PORT from './PORT';
import CURVE from './CURVE';
import HELP from './HELP';

export const FUNCTIONS = {
  DES: { component: DES, name: 'Description', needsTicker: true },
  GP: { component: GP, name: 'Graph', needsTicker: true },
  MAP: { component: MAP, name: 'Heat Map', needsTicker: false },
  ECO: { component: ECO, name: 'Economic Calendar', needsTicker: false },
  EARN: { component: EARN, name: 'Earnings Calendar', needsTicker: false },
  YA: { component: YA, name: 'Yield Analysis', needsTicker: false },
  EQS: { component: EQS, name: 'Equity Screener', needsTicker: false },
  CRYPTO: { component: CRYPTO, name: 'Crypto', needsTicker: false },
  FX: { component: FX, name: 'Forex', needsTicker: false },
  NEWS: { component: NEWS, name: 'News', needsTicker: false },
  PORT: { component: PORT, name: 'Portfolio', needsTicker: false },
  CURVE: { component: CURVE, name: 'Yield Curve', needsTicker: false },
  H: { component: HELP, name: 'Help', needsTicker: false },
  HELP: { component: HELP, name: 'Help', needsTicker: false },
};

// Aliases for common tickers → default function (DES)
export const KNOWN_TICKERS = ['AAPL','MSFT','NVDA','GOOGL','GOOG','META','AMZN','TSLA','BRK.B','JPM','V','MA','BAC','WFC','UNH','JNJ','LLY','XOM','CVX','SPY','QQQ','VOO','TLT','GLD','VNQ','BTC','ETH'];

// Parse a Bloomberg-style command
// Examples:
//   "AAPL"          → { ticker: 'AAPL', func: 'DES' }
//   "AAPL DES"      → { ticker: 'AAPL', func: 'DES' }
//   "AAPL GP"       → { ticker: 'AAPL', func: 'GP' }
//   "MAP"           → { ticker: null, func: 'MAP' }
//   "H"             → { ticker: null, func: 'HELP' }
export function parseCommand(input) {
  if (!input || !input.trim()) return null;
  const tokens = input.trim().toUpperCase().split(/\s+/);
  
  // Single token: could be ticker or function
  if (tokens.length === 1) {
    const t = tokens[0];
    if (FUNCTIONS[t]) return { ticker: null, func: t };
    return { ticker: t, func: 'DES' };
  }
  
  // Two tokens: TICKER FUNC or TICKER EQUITY (drop equity)
  if (tokens.length === 2) {
    const [a, b] = tokens;
    if (FUNCTIONS[b]) return { ticker: a, func: b };
    if (FUNCTIONS[a]) return { ticker: b, func: a };
    // "AAPL EQUITY"
    return { ticker: a, func: 'DES' };
  }
  
  // Three tokens: TICKER EQUITY FUNC
  if (tokens.length >= 3) {
    const last = tokens[tokens.length - 1];
    if (FUNCTIONS[last]) return { ticker: tokens[0], func: last };
    return { ticker: tokens[0], func: 'DES' };
  }
  
  return null;
}
