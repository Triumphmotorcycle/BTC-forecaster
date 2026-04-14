export type Candle = {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  timestamp: number;
};

export function generateCandles(count: number): Candle[] {
  const candles: Candle[] = [];
  let currentPrice = 67000 + Math.random() * 1000;
  const baseTime = Date.now() - count * 5 * 60 * 1000;

  for (let i = 0; i < count; i++) {
    const volatility = 0.002 + Math.random() * 0.003;
    const direction = Math.random() > 0.48 ? 1 : -1;
    
    const open = currentPrice;
    const change = currentPrice * volatility * direction;
    const close = currentPrice + change;
    const range = Math.abs(change) * (1 + Math.random() * 0.5);
    
    const high = Math.max(open, close) + range * Math.random() * 0.3;
    const low = Math.min(open, close) - range * Math.random() * 0.3;
    
    const volume = 500000 + Math.random() * 2000000;
    
    const date = new Date(baseTime + i * 5 * 60 * 1000);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    
    candles.push({
      time: timeStr,
      open,
      high,
      low,
      close,
      volume,
      timestamp: baseTime + i * 5 * 60 * 1000
    });
    
    currentPrice = close;
  }

  return candles;
}