import { C, F } from '../theme';

export function Candlestick({ data, width = '100%', height = 240, showVolume = true }) {
  if (!data || data.length === 0) return null;
  
  const padding = { top: 10, right: 50, bottom: showVolume ? 60 : 20, left: 8 };
  const w = 600;
  const h = 240;
  const chartH = h - padding.top - padding.bottom;
  const volH = showVolume ? 40 : 0;
  
  const highs = data.map(d => d.high);
  const lows = data.map(d => d.low);
  const max = Math.max(...highs);
  const min = Math.min(...lows);
  const range = max - min;
  const padded = range * 0.05;
  const yMax = max + padded;
  const yMin = min - padded;
  const yRange = yMax - yMin;
  
  const candleW = (w - padding.left - padding.right) / data.length;
  const cw = candleW * 0.65;
  
  const yScale = v => padding.top + ((yMax - v) / yRange) * chartH;
  const xPos = i => padding.left + i * candleW + candleW / 2;
  
  const maxVol = Math.max(...data.map(d => d.vol || 0));
  const volY = h - padding.bottom + 18;
  
  const tickVals = [yMax, yMax - yRange * 0.25, yMax - yRange * 0.5, yMax - yRange * 0.75, yMin];
  
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet" style={{ width, height, background: C.bg }}>
      {/* Y grid */}
      {tickVals.map((tv, i) => (
        <g key={i}>
          <line x1={padding.left} x2={w - padding.right} y1={yScale(tv)} y2={yScale(tv)} stroke={C.border} strokeDasharray="2 3" strokeWidth={0.5} />
          <text x={w - padding.right + 4} y={yScale(tv) + 3} fill={C.mt} fontSize={9} fontFamily="monospace">{tv.toFixed(2)}</text>
        </g>
      ))}
      
      {/* Candles */}
      {data.map((d, i) => {
        const cx = xPos(i);
        const isGreen = d.close >= d.open;
        const color = isGreen ? C.gn : C.rd;
        const yHigh = yScale(d.high);
        const yLow = yScale(d.low);
        const yOpen = yScale(d.open);
        const yClose = yScale(d.close);
        const bodyTop = Math.min(yOpen, yClose);
        const bodyH = Math.max(Math.abs(yClose - yOpen), 1);
        return (
          <g key={i}>
            <line x1={cx} x2={cx} y1={yHigh} y2={yLow} stroke={color} strokeWidth={1} />
            <rect x={cx - cw / 2} y={bodyTop} width={cw} height={bodyH} fill={isGreen ? color : color} stroke={color} strokeWidth={0.5} />
          </g>
        );
      })}
      
      {/* X axis labels */}
      {data.filter((_, i) => i % Math.ceil(data.length / 6) === 0).map((d, idx) => {
        const i = data.indexOf(d);
        return (
          <text key={idx} x={xPos(i)} y={showVolume ? h - padding.bottom + 8 : h - 4} fill={C.mt} fontSize={8} fontFamily="monospace" textAnchor="middle">{d.date}</text>
        );
      })}
      
      {/* Volume bars */}
      {showVolume && data.map((d, i) => {
        const vh = (d.vol / maxVol) * volH;
        const isGreen = d.close >= d.open;
        return (
          <rect key={`v${i}`} x={xPos(i) - cw / 2} y={volY + (volH - vh)} width={cw} height={vh} fill={isGreen ? C.gn : C.rd} opacity={0.4} />
        );
      })}
    </svg>
  );
}
