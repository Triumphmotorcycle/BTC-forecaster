interface MarketAnalysisProps {
  marketData: any
  indicators: any
  isLoading: boolean
}

export default function MarketAnalysis({ marketData, indicators, isLoading }: MarketAnalysisProps) {
  if (isLoading || !marketData) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-4">Market Analysis</h3>
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-slate-700 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  const getFearGreedColor = (value: number) => {
    if (value <= 25) return 'text-red-400'
    if (value <= 45) return 'text-orange-400'
    if (value <= 55) return 'text-amber-400'
    if (value <= 75) return 'text-lime-400'
    return 'text-emerald-400'
  }

  const getFearGreedLabel = (value: number) => {
    if (value <= 25) return 'Extreme Fear'
    if (value <= 45) return 'Fear'
    if (value <= 55) return 'Neutral'
    if (value <= 75) return 'Greed'
    return 'Extreme Greed'
  }

  const fgIndex = Number(marketData.fearGreedIndex) || 50

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-lg font-bold text-white">Market Analysis</h3>
      </div>
      
      <div className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-700/30 rounded-lg p-4 text-center">
            <p className="text-slate-400 text-xs mb-2">Fear & Greed</p>
            <p className={`text-3xl font-bold ${getFearGreedColor(fgIndex)}`}>{fgIndex}</p>
            <p className={`text-sm ${getFearGreedColor(fgIndex)}`}>{getFearGreedLabel(fgIndex)}</p>
          </div>
          
          <div className="bg-slate-700/30 rounded-lg p-4 text-center">
            <p className="text-slate-400 text-xs mb-2">BTC Dominance</p>
            <p className="text-3xl font-bold text-white">{Number(marketData.dominance).toFixed(1)}%</p>
            <p className="text-slate-500 text-sm">of total market</p>
          </div>
          
          <div className="bg-slate-700/30 rounded-lg p-4 text-center">
            <p className="text-slate-400 text-xs mb-2">Funding Rate</p>
            <p className={`text-3xl font-bold ${Number(marketData.fundingRate) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {Number(marketData.fundingRate) >= 0 ? '+' : ''}{(Number(marketData.fundingRate) * 100).toFixed(4)}%
            </p>
            <p className="text-slate-500 text-sm">perpetual</p>
          </div>
          
          <div className="bg-slate-700/30 rounded-lg p-4 text-center">
            <p className="text-slate-400 text-xs mb-2">Open Interest</p>
            <p className="text-3xl font-bold text-violet-400">${(Number(marketData.openInterest) / 1e9).toFixed(1)}B</p>
            <p className="text-slate-500 text-sm">total contracts</p>
          </div>
          
          <div className="bg-slate-700/30 rounded-lg p-4 text-center">
            <p className="text-slate-400 text-xs mb-2">24h Liquidations</p>
            <p className="text-3xl font-bold text-red-400">${(Number(marketData.liquidations24h) / 1e6).toFixed(0)}M</p>
            <p className="text-slate-500 text-sm">total liquidated</p>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-slate-700/20 rounded-lg border border-slate-700">
          <h4 className="text-white font-bold mb-2">Market Sentiment Summary</h4>
          <p className="text-slate-300 text-sm">
            {fgIndex <= 25 && "Market is in extreme fear — potential buying opportunity for contrarians."}
            {fgIndex > 25 && fgIndex <= 45 && "Market sentiment is fearful — exercise caution."}
            {fgIndex > 45 && fgIndex <= 55 && "Market sentiment is neutral — wait for clearer signals."}
            {fgIndex > 55 && fgIndex <= 75 && "Market is greedy — consider taking profits."}
            {fgIndex > 75 && "Market is extremely greedy — high risk of correction."}
          </p>
          <p className="text-slate-400 text-xs mt-2">
            Technical indicators are currently <span className={`font-bold ${indicators?.overall === 'BULLISH' ? 'text-emerald-400' : indicators?.overall === 'BEARISH' ? 'text-red-400' : 'text-amber-400'}`}>{indicators?.overall || 'NEUTRAL'}</span>
          </p>
        </div>
      </div>
    </div>
  )
}