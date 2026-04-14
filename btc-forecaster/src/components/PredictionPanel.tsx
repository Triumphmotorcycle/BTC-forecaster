interface PredictionPanelProps {
  prediction: any
  isLoading: boolean
}

export default function PredictionPanel({ prediction, isLoading }: PredictionPanelProps) {
  if (isLoading || !prediction) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-4">Price Prediction</h3>
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-slate-700 rounded w-3/4"></div>
          <div className="h-4 bg-slate-700 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  const getDirectionColor = (dir: string) => {
    if (dir === 'BULLISH') return 'text-emerald-400'
    if (dir === 'BEARISH') return 'text-red-400'
    return 'text-amber-400'
  }

  const getRiskColor = (risk: string) => {
    if (risk === 'LOW') return 'bg-emerald-500/20 text-emerald-400'
    if (risk === 'MEDIUM') return 'bg-amber-500/20 text-amber-400'
    return 'bg-red-500/20 text-red-400'
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Price Prediction</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRiskColor(prediction.riskLevel)}`}>
            {prediction.riskLevel} RISK
          </span>
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Direction</span>
          <span className={`text-2xl font-bold ${getDirectionColor(prediction.direction)}`}>
            {prediction.direction === 'BULLISH' ? '↑' : '↓'} {prediction.direction}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">Target Price</p>
            <p className="text-emerald-400 font-bold text-lg">${Number(prediction.targetPrice).toLocaleString()}</p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">Stop Loss</p>
            <p className="text-red-400 font-bold text-lg">${Number(prediction.stopLoss).toLocaleString()}</p>
          </div>
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Confidence</span>
            <span className="text-white font-bold">{prediction.confidence}%</span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${prediction.confidence >= 70 ? 'bg-emerald-500' : prediction.confidence >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
              style={{ width: `${prediction.confidence}%` }}
            />
          </div>
        </div>
        
        <div>
          <p className="text-slate-400 text-sm mb-2">Key Factors:</p>
          <ul className="space-y-1">
            {prediction.reasons.map((reason: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <span className="text-amber-400 mt-0.5">•</span>
                <span className="text-slate-300">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="pt-2 border-t border-slate-700">
          <p className="text-slate-500 text-xs">Timeframe: {prediction.timeframe} • Not financial advice</p>
        </div>
      </div>
    </div>
  )
}