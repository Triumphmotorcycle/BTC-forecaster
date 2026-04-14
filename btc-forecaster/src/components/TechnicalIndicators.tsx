interface TechnicalIndicatorsProps {
  indicators: any
  isLoading: boolean
}

export default function TechnicalIndicators({ indicators, isLoading }: TechnicalIndicatorsProps) {
  if (isLoading || !indicators) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-4">Technical Indicators</h3>
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-slate-700 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  const getSignalColor = (signal: string) => {
    if (signal === 'BULLISH') return 'text-emerald-400'
    if (signal === 'BEARISH') return 'text-red-400'
    return 'text-amber-400'
  }

  const getRSIColor = (rsi: number) => {
    if (rsi >= 70) return 'text-red-400'
    if (rsi <= 30) return 'text-emerald-400'
    return 'text-amber-400'
  }

  const rsi = Number(indicators.rsi) || 50
  const macd = Number(indicators.macd) || 0
  const ema21 = Number(indicators.ema21) || 65000
  const ema89 = Number(indicators.ema89) || 64000
  const atr = Number(indicators.atr) || 1000
  const atrPercent = Number(indicators.atrPercent) || 1.5

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Technical Indicators</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getSignalColor(indicators.overall)}`}>
            {indicators.overall}
          </span>
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="bg-slate-700/30 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">RSI (14)</span>
            <span className={`font-bold ${getRSIColor(rsi)}`}>{rsi.toFixed(1)}</span>
          </div>
          <div className="h-2 bg-slate-600 rounded-full overflow-hidden relative">
            <div className="absolute inset-0 flex">
              <div className="w-[30%] bg-emerald-500/30"></div>
              <div className="w-[40%] bg-amber-500/30"></div>
              <div className="w-[30%] bg-red-500/30"></div>
            </div>
            <div 
              className="absolute top-0 w-1 h-full bg-white"
              style={{ left: `${Math.min(100, Math.max(0, rsi))}%`, transform: 'translateX(-50%)' }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>Oversold</span>
            <span>Neutral</span>
            <span>Overbought</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">MACD</p>
            <p className={`font-bold ${macd >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {macd >= 0 ? '+' : ''}{macd.toFixed(2)}
            </p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">Signal</p>
            <p className={`font-bold ${getSignalColor(indicators.macdSignal)}`}>{indicators.macdSignal}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">EMA 21</p>
            <p className="text-white font-bold">${ema21.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">EMA 89</p>
            <p className="text-white font-bold">${ema89.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">ATR (14)</p>
            <p className="text-white font-bold">${atr.toFixed(2)} <span className="text-slate-500 text-xs">({atrPercent.toFixed(2)}%)</span></p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">Volume</p>
            <p className={`font-bold ${getSignalColor(indicators.volumeSignal)}`}>
              {(Number(indicators.volume) / 1e9).toFixed(2)}B
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}