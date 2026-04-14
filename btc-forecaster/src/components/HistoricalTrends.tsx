interface HistoricalTrendsProps {
  priceData: {
    price: number;
    change24h: number;
    change7d: number;
    change30d: number;
    high24h: number;
    low24h: number;
  } | null;
  isLoading: boolean;
}

export default function HistoricalTrends({ priceData, isLoading }: HistoricalTrendsProps) {
  if (isLoading || !priceData) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-4">Historical Performance</h3>
        <div className="animate-pulse">
          <div className="h-32 bg-slate-700 rounded"></div>
        </div>
      </div>
    );
  }

  const periods = [
    { label: '24 Hours', change: priceData.change24h, icon: '🕐' },
    { label: '7 Days', change: priceData.change7d, icon: '📅' },
    { label: '30 Days', change: priceData.change30d, icon: '📆' },
  ];

  const maxChange = Math.max(...periods.map(p => Math.abs(p.change)), 1);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-lg font-bold text-white">Historical Performance</h3>
      </div>
      
      <div className="p-4">
        <div className="space-y-4">
          {periods.map((period, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="w-24 flex items-center gap-2">
                <span>{period.icon}</span>
                <span className="text-slate-400 text-sm">{period.label}</span>
              </div>
              <div className="flex-1">
                <div className="h-6 bg-slate-700/50 rounded-full overflow-hidden relative">
                  <div 
                    className={`absolute h-full rounded-full transition-all duration-500 ${
                      period.change >= 0 
                        ? 'left-1/2 bg-gradient-to-r from-slate-600 to-emerald-500' 
                        : 'right-1/2 bg-gradient-to-l from-slate-600 to-red-500'
                    }`}
                    style={{ 
                      width: `${(Math.abs(period.change) / maxChange) * 50}%`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-sm font-bold ${period.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {period.change >= 0 ? '+' : ''}{period.change.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-slate-700/30 rounded-lg p-4">
            <p className="text-slate-400 text-xs mb-1">24h Range</p>
            <p className="text-white font-bold">
              ${priceData.low24h.toLocaleString()} - ${priceData.high24h.toLocaleString()}
            </p>
            <p className="text-slate-500 text-xs mt-1">
              Spread: ${((priceData.high24h - priceData.low24h) / priceData.price * 100).toFixed(2)}%
            </p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-4">
            <p className="text-slate-400 text-xs mb-1">Current Position</p>
            <p className="text-white font-bold">
              {((priceData.price - priceData.low24h) / (priceData.high24h - priceData.low24h) * 100).toFixed(1)}%
            </p>
            <p className="text-slate-500 text-xs mt-1">
              of 24h range
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}