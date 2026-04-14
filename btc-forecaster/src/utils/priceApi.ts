// Real BTC price fetching from multiple free APIs
export async function fetchBTCPrice(): Promise<{
  price: number;
  change24h: number;
  volume: number;
  marketCap: number;
  source: string;
  timestamp: number;
} | null> {
  const apis = [
    {
      name: 'CoinGecko',
      url: 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true'
    },
    {
      name: 'CoinCap',
      url: 'https://api.coincap.io/v2/assets/bitcoin'
    }
  ];

  for (const api of apis) {
    try {
      const response = await fetch(api.url);
      if (!response.ok) continue;
      
      const data = await response.json();
      
      if (api.name === 'CoinGecko' && data.bitcoin) {
        return {
          price: data.bitcoin.usd,
          change24h: data.bitcoin.usd_24h_change || 0,
          volume: data.bitcoin.usd_24h_vol || 0,
          marketCap: data.bitcoin.usd_market_cap || 0,
          source: 'CoinGecko',
          timestamp: Date.now()
        };
      }
      
      if (api.name === 'CoinCap' && data.data) {
        return {
          price: parseFloat(data.data.priceUsd),
          change24h: parseFloat(data.data.changePercent24Hr) || 0,
          volume: parseFloat(data.data.volumeUsd24Hr) || 0,
          marketCap: parseFloat(data.data.marketCapUsd) || 0,
          source: 'CoinCap',
          timestamp: Date.now()
        };
      }
    } catch (error) {
      console.log(`${api.name} failed, trying next...`);
      continue;
    }
  }
  
  // Fallback to simulated data if all APIs fail
  console.log('All APIs failed, using simulated data');
  return generateFallbackData();
}

function generateFallbackData() {
  const basePrice = 97000 + Math.random() * 3000;
  return {
    price: basePrice,
    change24h: (Math.random() - 0.5) * 5,
    volume: 25000000000 + Math.random() * 5000000000,
    marketCap: 1900000000000 + Math.random() * 100000000000,
    source: 'Simulated',
    timestamp: Date.now()
  };
}

// Generate realistic 5-min candles based on live price
export function generateSimulatedCandles(currentPrice: number, count: number) {
  const candles = [];
  let price = currentPrice * (0.97 + Math.random() * 0.02); // Start slightly different
  const now = Date.now();
  const fiveMinMs = 5 * 60 * 1000;
  
  for (let i = 0; i < count; i++) {
    const time = new Date(now - (count - i - 1) * fiveMinMs);
    const volatility = 0.0008 + Math.random() * 0.0015; // 0.08% - 0.23% per candle
    
    const open = price;
    const change = (Math.random() - 0.48) * volatility * price; // Slight bullish bias
    const close = price + change;
    const high = Math.max(open, close) + Math.random() * volatility * price * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * price * 0.5;
    const volume = 100 + Math.random() * 500;
    
    candles.push({
      time,
      open,
      high,
      low,
      close,
      volume
    });
    
    price = close;
  }
  
  // Ensure last candle matches current live price
  if (candles.length > 0) {
    candles[candles.length - 1].close = currentPrice;
    candles[candles.length - 1].high = Math.max(candles[candles.length - 1].high, currentPrice);
    candles[candles.length - 1].low = Math.min(candles[candles.length - 1].low, currentPrice);
  }
  
  return candles;
}

// Calculate prediction based on candle data
export function calculatePrediction(candles: any[], currentPrice: number) {
  if (candles.length < 10) return null;
  
  const recentCandles = candles.slice(-20);
  
  // Calculate EMA
  const closes = recentCandles.map((c: any) => c.close);
  const ema21 = calculateEMA(closes, Math.min(21, closes.length));
  const ema89 = calculateEMA(closes, Math.min(89, closes.length));
  
  // Calculate RSI
  const rsi = calculateRSI(closes, 14);
  
  // Calculate ATR
  const atr = calculateATR(recentCandles, 14);
  
  // Linear regression slope
  const slope = calculateSlope(closes.slice(-10));
  
  // Determine direction
  let direction: 'bullish' | 'bearish' | 'neutral' = 'neutral';
  let confidence = 50;
  const reasons: string[] = [];
  
  // Trend analysis
  const aboveEMA21 = currentPrice > ema21;
  const aboveEMA89 = currentPrice > ema89;
  const emaBullish = ema21 > ema89;
  
  if (aboveEMA21 && aboveEMA89 && emaBullish) {
    direction = 'bullish';
    confidence += 15;
    reasons.push('Price above both EMAs (bullish trend)');
  } else if (!aboveEMA21 && !aboveEMA89 && !emaBullish) {
    direction = 'bearish';
    confidence += 15;
    reasons.push('Price below both EMAs (bearish trend)');
  } else {
    reasons.push('Mixed EMA signals (neutral)');
  }
  
  // RSI analysis
  if (rsi < 35) {
    confidence += 10;
    reasons.push(`RSI oversold at ${rsi.toFixed(1)}`);
  } else if (rsi > 70) {
    confidence -= 10;
    reasons.push(`RSI overbought at ${rsi.toFixed(1)}`);
  } else {
    reasons.push(`RSI neutral at ${rsi.toFixed(1)}`);
  }
  
  // Slope analysis
  if (slope > 0) {
    confidence += 10;
    reasons.push('Linear regression slope positive');
  } else {
    confidence -= 5;
    reasons.push('Linear regression slope negative');
  }
  
  // Volume analysis
  const avgVolume = recentCandles.reduce((a: number, c: any) => a + c.volume, 0) / recentCandles.length;
  const lastVolume = recentCandles[recentCandles.length - 1].volume;
  if (lastVolume > avgVolume * 1.5) {
    confidence += 5;
    reasons.push('Volume spike detected');
  }
  
  // Cap confidence
  confidence = Math.min(95, Math.max(30, confidence));
  
  // Calculate targets
  const atrValue = atr || currentPrice * 0.01;
  const targetPrice = direction === 'bullish' 
    ? currentPrice + atrValue * 2
    : direction === 'bearish'
    ? currentPrice - atrValue * 2
    : currentPrice;
    
  const stopLoss = direction === 'bullish'
    ? currentPrice - atrValue * 1.5
    : currentPrice + atrValue * 1.5;
    
  const takeProfit = direction === 'bullish'
    ? currentPrice + atrValue * 3
    : currentPrice - atrValue * 3;
  
  return {
    direction,
    confidence: Math.round(confidence),
    targetPrice: Math.round(targetPrice * 100) / 100,
    stopLoss: Math.round(stopLoss * 100) / 100,
    takeProfit: Math.round(takeProfit * 100) / 100,
    reasons
  };
}

function calculateEMA(prices: number[], period: number): number {
  if (prices.length === 0) return 0;
  const k = 2 / (period + 1);
  let ema = prices[0];
  for (let i = 1; i < prices.length; i++) {
    ema = prices[i] * k + ema * (1 - k);
  }
  return ema;
}

function calculateRSI(prices: number[], period: number): number {
  if (prices.length < period + 1) return 50;
  
  let gains = 0;
  let losses = 0;
  
  for (let i = 1; i <= period; i++) {
    const change = prices[prices.length - i] - prices[prices.length - i - 1];
    if (change > 0) gains += change;
    else losses -= change;
  }
  
  const avgGain = gains / period;
  const avgLoss = losses / period;
  
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

function calculateATR(candles: any[], period: number): number {
  if (candles.length < period) return 0;
  
  let atrSum = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const high = candles[i].high;
    const low = candles[i].low;
    atrSum += high - low;
  }
  
  return atrSum / period;
}

function calculateSlope(prices: number[]): number {
  if (prices.length < 2) return 0;
  
  const n = prices.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += prices[i];
    sumXY += i * prices[i];
    sumX2 += i * i;
  }
  
  return (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
}