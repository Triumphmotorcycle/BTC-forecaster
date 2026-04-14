import { useCoinPrice } from '../hooks/useMarketData';
import { TrendingUp, TrendingDown, Activity, Target, Zap, Shield } from 'lucide-react';

export default function Dashboard() {
  const { price, change24h, loading, isLive } = useCoinPrice('bitcoin');

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
      </div>
    );
  }

  const currentPrice = price || 67500;
  const currentChange = change24h || 0;

  // Calculate forecast based on current price
  const forecastPrice = currentPrice * (1 + currentChange / 100 * 0.5);
  const bullishTarget = forecastPrice * 1.02;
  const bearishTarget = forecastPrice * 0.98;

  // Calculate probabilities
  const bullProb = currentChange >= 0 ? 65 : 35;
  const bearProb = currentChange >= 0 ? 25 : 45;
  const neutralProb = Math.max(0, 100 - bullProb - bearProb);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Dashboard</h2>
          <p className="text-slate-400">BTC market overview and AI predictions</p>
        </div>
        {isLive && (
          <div className="flex items-center gap-2 bg-emerald-500/20 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-emerald-400 text-sm font-medium">LIVE DATA</span>
          </div>
        )}
      </div>

      {/* Price Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-400">Current Price</span>
            {currentChange >= 0 ? (
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-400" />
            )}
          </div>
          <p className="text-3xl font-bold text-white">${currentPrice.toLocaleString()}</p>
          <p className={`text-sm mt-2 ${currentChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {currentChange >= 0 ? '+' : ''}{currentChange.toFixed(2)}% (24h)
          </p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-400">Forecast Price</span>
            <Target className="w-5 h-5 text-orange-400" />
          </div>
          <p className="text-3xl font-bold text-orange-400">${forecastPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          <p className="text-sm text-slate-400 mt-2">10-bar projection</p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-400">Signal Strength</span>
            <Zap className="w-5 h-5 text-violet-400" />
          </div>
          <p className="text-3xl font-bold text-violet-400">
            {currentChange >= 0 ? 'BULLISH' : 'BEARISH'}
          </p>
          <p className="text-sm text-slate-400 mt-2">
            {currentChange >= 0 ? 'Strong uptrend detected' : 'Downtrend in progress'}
          </p>
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-6">
          <Activity className="w-5 h-5 text-violet-400" />
          <h3 className="text-white font-bold text-lg">AI Predictions</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Bullish */}
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-emerald-400 font-medium">Bullish Scenario</span>
              <span className="text-emerald-400 font-bold">{bullProb}%</span>
            </div>
            <p className="text-white text-xl font-bold">${bullishTarget.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            <p className="text-slate-400 text-sm mt-1">Target: +2 ATR</p>
            <div className="mt-3 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${bullProb}%` }}></div>
            </div>
          </div>

          {/* Neutral */}
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-yellow-400 font-medium">Neutral Scenario</span>
              <span className="text-yellow-400 font-bold">{neutralProb}%</span>
            </div>
            <p className="text-white text-xl font-bold">${forecastPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            <p className="text-slate-400 text-sm mt-1">Base forecast</p>
            <div className="mt-3 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${neutralProb}%` }}></div>
            </div>
          </div>

          {/* Bearish */}
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-red-400 font-medium">Bearish Scenario</span>
              <span className="text-red-400 font-bold">{bearProb}%</span>
            </div>
            <p className="text-white text-xl font-bold">${bearishTarget.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            <p className="text-slate-400 text-sm mt-1">Target: -2 ATR</p>
            <div className="mt-3 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-red-500 rounded-full" style={{ width: `${bearProb}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Strategy Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-violet-400" />
            <h3 className="text-white font-bold">Risk Parameters</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-400">Stop Loss</span>
              <span className="text-red-400 font-medium">3.0 ATR</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Take Profit</span>
              <span className="text-emerald-400 font-medium">6.0 ATR</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Risk/Reward</span>
              <span className="text-white font-medium">1:2</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-violet-400" />
            <h3 className="text-white font-bold">Signal Conditions</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Trend</span>
              <span className={currentChange >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                {currentChange >= 0 ? 'Bullish ↑' : 'Bearish ↓'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">EMA21 Position</span>
              <span className="text-white">Above EMA89</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">RSI Status</span>
              <span className="text-yellow-400">Neutral</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}