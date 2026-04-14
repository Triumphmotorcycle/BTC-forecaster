interface ForecastPanelProps {
  candles: any[];
  prediction: {
    direction: 'bullish' | 'bearish' | 'neutral';
    confidence: number;
    targetPrice: number;
    stopLoss: number;
    takeProfit: number;
    reasons: string[];
  } | null;
  priceData: {
    price: number;
    change24h: number;
    source: string;
  } | null;
  isLoading: boolean;
  onRefresh: () => void;
  countdown: number;
}

export default function ForecastPanel({ candles, prediction, priceData, isLoading, onRefresh, countdown }: ForecastPanelProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentPrice = priceData?.price || 0;

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs">Current Price</p>
              <p className="text-white font-bold text-lg">${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            </div>
            <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs">24h Change</p>
              <p className={`font-bold text-lg ${priceData && priceData.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {priceData ? `${priceData.change24h >= 0 ? '+' : ''}${priceData.change24h.toFixed(2)}%` : '---'}
              </p>
            </div>
            {priceData && priceData.change24h >= 0 ? (
              <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            ) : (
              <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
              </svg>
            )}
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs">Data Source</p>
              <p className="text-white font-bold text-lg">{priceData?.source || '---'}</p>
            </div>
            <svg className="w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs">Next Update</p>
              <p className="text-amber-400 font-bold text-lg">{formatTime(countdown)}</p>
            </div>
            <button onClick={onRefresh} disabled={isLoading} className="bg-slate-700 border border-slate-600 p-2 rounded-lg hover:bg-slate-600 transition-colors">
              <svg className={`w-5 h-5 text-white ${isLoading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Prediction */}
      {prediction && (
        <div className={`bg-slate-800 border-2 rounded-lg ${
          prediction.direction === 'bullish' ? 'border-emerald-500' : prediction.direction === 'bearish' ? 'border-red-500' : 'border-slate-600'
        }`}>
          <div className="p-4 border-b border-slate-700">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="flex items-center gap-2 text-white font-bold text-lg">
                {prediction.direction === 'bullish' && <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
                {prediction.direction === 'bearish' && <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" /></svg>}
                {prediction.direction === 'neutral' && <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                Prediction: {prediction.direction.toUpperCase()}
              </span>
              <span className={`text-2xl ${prediction.direction === 'bullish' ? 'text-emerald-400' : prediction.direction === 'bearish' ? 'text-red-400' : 'text-amber-400'}`}>
                {prediction.confidence}% Confidence
              </span>
            </div>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-slate-700/50 rounded-lg p-4 text-center">
                <p className="text-slate-400 text-sm mb-1">Target Price</p>
                <p className="text-2xl font-bold text-white">${prediction.targetPrice.toLocaleString()}</p>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center">
                <p className="text-slate-400 text-sm mb-1">Stop Loss</p>
                <p className="text-2xl font-bold text-red-400">${prediction.stopLoss.toLocaleString()}</p>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 text-center">
                <p className="text-slate-400 text-sm mb-1">Take Profit</p>
                <p className="text-2xl font-bold text-emerald-400">${prediction.takeProfit.toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-slate-400 text-sm font-medium">Analysis Reasons:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {prediction.reasons.map((reason: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-300 bg-slate-700/30 px-3 py-2 rounded">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    {reason}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Candles */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg">
        <div className="p-4 border-b border-slate-700">
          <h3 className="text-white text-lg font-bold flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Simulated 5-Min Candles (Based on Live Price)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="text-left py-2 px-3">Time (UTC)</th>
                <th className="text-right py-2 px-3">Open</th>
                <th className="text-right py-2 px-3">High</th>
                <th className="text-right py-2 px-3">Low</th>
                <th className="text-right py-2 px-3">Close</th>
                <th className="text-right py-2 px-3">Volume</th>
                <th className="text-right py-2 px-3">Change</th>
              </tr>
            </thead>
            <tbody>
              {candles.slice(-10).map((candle: any, idx: number) => (
                <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                  <td className="py-2 px-3 text-slate-300">
                    {candle.time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                  </td>
                  <td className="py-2 px-3 text-right text-white">${candle.open.toFixed(2)}</td>
                  <td className="py-2 px-3 text-right text-emerald-400">${candle.high.toFixed(2)}</td>
                  <td className="py-2 px-3 text-right text-red-400">${candle.low.toFixed(2)}</td>
                  <td className="py-2 px-3 text-right text-white">${candle.close.toFixed(2)}</td>
                  <td className="py-2 px-3 text-right text-slate-300">{candle.volume.toFixed(2)}</td>
                  <td className={`py-2 px-3 text-right font-medium ${candle.close > candle.open ? 'text-emerald-400' : 'text-red-400'}`}>
                    {((candle.close - candle.open) / candle.open * 100).toFixed(3)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}