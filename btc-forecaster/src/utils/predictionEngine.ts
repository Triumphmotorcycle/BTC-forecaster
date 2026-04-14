import { Candle } from "./candleGenerator";

export type Prediction = {
  direction: 'bullish' | 'bearish' | 'neutral';
  confidence: number;
  targetPrice: number;
  stopLoss: number;
  takeProfit: number;
  timeframe: string;
  reasons: string[];
};

function calculateEMA(prices: number[], period: number): number {
  if (prices.length < period) return prices[prices.length - 1];
  const multiplier = 2 / (period + 1);
  let ema = prices.slice(0, period).reduce((a, b) => a + b) / period;
  for (let i = period; i < prices.length; i++) {
    ema = (prices[i] - ema) * multiplier + ema;
  }
  return ema;
}

function calculateRSI(prices: number[], period: number = 14): number {
  if (prices.length < period + 1) return 50;
  let gains = 0;
  let losses = 0;
  
  for (let i = prices.length - period; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];
    if (change > 0) gains += change;
    else losses -= change;
  }
  
  const avgGain = gains / period;
  const avgLoss = losses / period;
  
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

function calculateATR(candles: Candle[], period: number = 14): number {
  if (candles.length < period) return 0;
  
  let atrSum = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const high = candles[i].high;
    const low = candles[i].low;
    const prevClose = candles[i - 1]?.close || candles[i].open;
    
    const tr = Math.max(
      high - low,
      Math.abs(high - prevClose),
      Math.abs(low - prevClose)
    );
    atrSum += tr;
  }
  
  return atrSum / period;
}

export function calculatePrediction(
  candles: Candle[], 
  model: 'linear' | 'ema' | 'rsi' | 'combined' = 'combined'
): Prediction {
  if (candles.length < 5) {
    return {
      direction: 'neutral',
      confidence: 50,
      targetPrice: 67000,
      stopLoss: 66500,
      takeProfit: 67500,
      timeframe: '15m',
      reasons: ['Insufficient data for prediction']
    };
  }

  const prices = candles.map(c => c.close);
  const currentPrice = prices[prices.length - 1];
  const atr = calculateATR(candles);
  
  // Linear regression slope
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  const n = Math.min(20, prices.length);
  const recentPrices = prices.slice(-n);
  
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += recentPrices[i];
    sumXY += i * recentPrices[i];
    sumXX += i * i;
  }
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  
  // EMA calculations
  const ema9 = calculateEMA(prices, 9);
  const ema21 = calculateEMA(prices, 21);
  
  // RSI
  const rsi = calculateRSI(prices);
  
  // Volume analysis
  const recentVolumes = candles.slice(-10).map(c => c.volume);
  const avgVolume = recentVolumes.reduce((a, b) => a + b, 0) / recentVolumes.length;
  const lastVolume = recentVolumes[recentVolumes.length - 1];
  const volumeRatio = lastVolume / avgVolume;
  
  // Momentum
  const momentum = (currentPrice - prices[prices.length - 5]) / prices[prices.length - 5] * 100;
  
  // Scoring
  let bullishScore = 0;
  let bearishScore = 0;
  const reasons: string[] = [];
  
  // Trend analysis
  if (slope > 0) {
    bullishScore += 20;
    reasons.push('Linear regression slope positive');
  } else {
    bearishScore += 20;
    reasons.push('Linear regression slope negative');
  }
  
  // EMA crossover
  if (ema9 > ema21) {
    bullishScore += 25;
    reasons.push('EMA 9 above EMA 21 (bullish crossover)');
  } else {
    bearishScore += 25;
    reasons.push('EMA 9 below EMA 21 (bearish crossover)');
  }
  
  // RSI analysis
  if (rsi < 30) {
    bullishScore += 20;
    reasons.push('RSI oversold (' + rsi.toFixed(1) + ') - potential bounce');
  } else if (rsi > 70) {
    bearishScore += 20;
    reasons.push('RSI overbought (' + rsi.toFixed(1) + ') - potential reversal');
  } else {
    reasons.push('RSI neutral at ' + rsi.toFixed(1));
  }
  
  // Volume analysis
  if (volumeRatio > 1.5) {
    if (currentPrice > prices[prices.length - 2]) {
      bullishScore += 15;
      reasons.push('High volume on upward move');
    } else {
      bearishScore += 15;
      reasons.push('High volume on downward move');
    }
  }
  
  // Momentum
  if (momentum > 0.1) {
    bullishScore += 20;
    reasons.push('Positive momentum: ' + momentum.toFixed(2) + '%');
  } else if (momentum < -0.1) {
    bearishScore += 20;
    reasons.push('Negative momentum: ' + momentum.toFixed(2) + '%');
  }
  
  // Determine direction
  let direction: 'bullish' | 'bearish' | 'neutral';
  let confidence: number;
  
  const totalScore = bullishScore + bearishScore;
  
  if (bullishScore > bearishScore + 15) {
    direction = 'bullish';
    confidence = Math.min(95, Math.round((bullishScore / (totalScore + 20)) * 100));
  } else if (bearishScore > bullishScore + 15) {
    direction = 'bearish';
    confidence = Math.min(95, Math.round((bearishScore / (totalScore + 20)) * 100));
  } else {
    direction = 'neutral';
    confidence = 50;
    reasons.push('Mixed signals - no clear direction');
  }
  
  // Calculate targets
  const atrMultiplier = 2;
  let targetPrice: number;
  let stopLoss: number;
  let takeProfit: number;
  
  if (direction === 'bullish') {
    targetPrice = currentPrice + atr * 1.5;
    stopLoss = currentPrice - atr * atrMultiplier;
    takeProfit = currentPrice + atr * atrMultiplier * 2;
  } else if (direction === 'bearish') {
    targetPrice = currentPrice - atr * 1.5;
    stopLoss = currentPrice + atr * atrMultiplier;
    takeProfit = currentPrice - atr * atrMultiplier * 2;
  } else {
    targetPrice = currentPrice + atr * 0.5;
    stopLoss = currentPrice - atr;
    takeProfit = currentPrice + atr;
  }
  
  return {
    direction,
    confidence,
    targetPrice: Math.round(targetPrice * 100) / 100,
    stopLoss: Math.round(stopLoss * 100) / 100,
    takeProfit: Math.round(takeProfit * 100) / 100,
    timeframe: '15m',
    reasons: reasons.slice(0, 6)
  };
}