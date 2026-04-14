interface CandleChartProps {
  candles: any[];
  priceData: {
    price: number;
    change24h: number;
    source: string;
  } | null;
}

export default function CandleChart({ candles, priceData }: CandleChartProps) {
  if (candles.length === 0) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center">
        <svg className="w-16 h-16 mx-auto mb-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
        <p className="text-slate-400 text-lg">No chart data available</p>
      </div>
    );
  }

  const maxPrice = Math.max(...candles.map((c: any) => c.high));
  const minPrice = Math.min(...candles.map((c: any) => c.low));
  const priceRange = maxPrice - minPrice || 1;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-white text-lg font-bold flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
          Candlestick Chart
        </h3>
      </div>
      
      <div className="p-4">
        <div className="relative bg-slate-900 rounded-lg p-4 overflow-x-auto">
          <div className="flex items-end gap-1 min-w-max" style={{ height: '250px' }}>
            {candles.slice(-30).map((candle: any, idx: number) => {
              const isBullish = candle.close > candle.open;
              const bodyHeight = Math.abs(candle.close - candle.open) / priceRange * 220;
              const wickTop = (maxPrice - candle.high) / priceRange * 220;
              const wickBottom = (maxPrice - candle.low) / priceRange * 220;
              const bodyTop = (maxPrice - Math.max(candle.open, candle.close)) / priceRange * 220;
              
              return (
                <div key={idx} className="flex flex-col items-center relative" style={{ width: '18px' }}>
                  <div 
                    className="w-0.5 absolute"
                    style={{ 
                      top: `${wickTop}px`, 
                      height: `${wickBottom - wickTop}px`,
                      backgroundColor: isBullish ? '#10b981' : '#ef4444'
                    }}
                  />
                  <div 
                    className="w-3 rounded-sm absolute"
                    style={{ 
                      top: `${bodyTop}px`, 
                      height: `${Math.max(bodyHeight, 2)}px`,
                      backgroundColor: isBullish ? '#10b981' : '#ef4444'
                    }}
                  />
                </div>
              );
            })}
          </div>
          
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-slate-400 py-4">
            <span>${maxPrice.toFixed(0)}</span>
            <span>${((maxPrice + minPrice) / 2).toFixed(0)}</span>
            <span>${minPrice.toFixed(0)}</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs">High</p>
            <p className="text-emerald-400 font-bold">${maxPrice.toFixed(2)}</p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs">Low</p>
            <p className="text-red-400 font-bold">${minPrice.toFixed(2)}</p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs">Range</p>
            <p className="text-white font-bold">${priceRange.toFixed(2)}</p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs">Candles</p>
            <p className="text-amber-400 font-bold">{candles.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}