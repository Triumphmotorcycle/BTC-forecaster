interface LivePriceCardProps {
  priceData: any
  isLoading: boolean
}

export default function LivePriceCard({ priceData, isLoading }: LivePriceCardProps) {
  if (isLoading || !priceData) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-700 rounded w-48 mx-auto mb-4"></div>
          <div className="h-4 bg-slate-700 rounded w-32 mx-auto"></div>
        </div>
      </div>
    )
  }

  const formatLargeNumber = (num: number) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`
    return `$${num.toLocaleString()}`
  }

  const stats = [
    { label: '24h High', value: `$${Number(priceData.high24h).toLocaleString()}`, color: 'text-emerald-400' },
    { label: '24h Low', value: `$${Number(priceData.low24h).toLocaleString()}`, color: 'text-red-400' },
    { label: '24h Volume', value: formatLargeNumber(Number(priceData.volume24h)), color: 'text-violet-400' },
    { label: 'Market Cap', value: formatLargeNumber(Number(priceData.marketCap)), color: 'text-amber-400' },
    { label: '7d Change', value: `${Number(priceData.change7d) >= 0 ? '+' : ''}${Number(priceData.change7d).toFixed(2)}%`, color: Number(priceData.change7d) >= 0 ? 'text-emerald-400' : 'text-red-400' },
    { label: '30d Change', value: `${Number(priceData.change30d) >= 0 ? '+' : ''}${Number(priceData.change30d).toFixed(2)}%`, color: Number(priceData.change30d) >= 0 ? 'text-emerald-400' : 'text-red-400' },
  ]

  const price = Number(priceData.price)
  const change24h = Number(priceData.change24h)
  const high = Number(priceData.high24h)
  const low = Number(priceData.low24h)

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 p-2 rounded-lg">
              <svg className="w-6 h-6 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-1.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.24h1.71c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h1.67v1.95c1.86.45 2.79 1.86 2.85 3.09H13.9c-.05-1.11-.64-1.87-2.22-1.87-1.55 0-2.4.72-2.4 1.63 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.47z"/>
              </svg>
            </div>
            <div>
              <h2 className="text-white text-xl font-bold">Bitcoin (BTC)</h2>
              <p className="text-slate-400 text-sm">{priceData.source}</p>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-3xl font-bold text-white">
              ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className="flex items-center justify-end gap-2">
              <span className={`text-lg font-medium ${change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {change24h >= 0 ? '▲' : '▼'} {Math.abs(change24h).toFixed(2)}%
              </span>
              <span className="text-slate-500 text-sm">(24h)</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-700/30 rounded-lg p-3">
              <p className="text-slate-400 text-xs mb-1">{stat.label}</p>
              <p className={`font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>24h Range</span>
            <span>${low.toLocaleString()} - ${high.toLocaleString()}</span>
          </div>
          <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
            <div className="absolute h-full bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500 rounded-full w-full" />
            <div 
              className="absolute top-0 w-1 h-full bg-white shadow-lg"
              style={{ 
                left: `${Math.min(100, Math.max(0, ((price - low) / (high - low)) * 100))}%`,
                transform: 'translateX(-50%)'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}