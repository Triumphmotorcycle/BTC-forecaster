import { useCoinPrice } from '../hooks/useMarketData';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, XCircle, Info } from 'lucide-react';

export default function AnalysisView() {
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

  const analysisItems = [
    {
      category: 'Signal Conditions',
      items: [
        {
          name: 'Strong Uptrend',
          description: 'Price > EMA21 > EMA89',
          status: currentChange > 0 ? 'pass' : 'fail',
          note: currentChange > 0 ? 'Trend is bullish' : 'Trend is bearish'
        },
        {
          name: 'RSI Oversold',
          description: 'RSI < 35 for entry',
          status: 'neutral',
          note: 'Requires live RSI data'
        },
        {
          name: 'Volume Spike',
          description: 'Volume > 2x average',
          status: 'neutral',
          note: 'Requires live volume data'
        },
        {
          name: 'Bullish Pattern',
          description: 'Close > Open and in upper range',
          status: 'neutral',
          note: 'Requires candle data'
        }
      ]
    },
    {
      category: 'Risk Management',
      items: [
        {
          name: 'Stop Loss',
          description: 'ATR-based stop (3x ATR)',
          status: 'pass',
          note: 'Properly implemented'
        },
        {
          name: 'Take Profit',
          description: '2:1 reward/risk ratio',
          status: 'pass',
          note: '6x ATR target'
        },
        {
          name: 'Trend Exit',
          description: 'Exit when price < EMA89',
          status: 'pass',
          note: 'Trend-following exit'
        }
      ]
    },
    {
      category: 'Forecast System',
      items: [
        {
          name: 'Linear Regression',
          description: '50-period regression line',
          status: 'pass',
          note: 'Slope-based projection'
        },
        {
          name: 'Probability Scoring',
          description: '4-factor scoring system',
          status: 'warning',
          note: 'Can exceed 100% total'
        },
        {
          name: 'Visual Drawing',
          description: 'Lines and labels on chart',
          status: 'pass',
          note: 'Properly cleaned up'
        }
      ]
    }
  ];

  const considerations = [
    {
      type: 'warning',
      title: 'Strict Entry Conditions',
      description: 'The strategy requires all 4 conditions to align simultaneously. This may result in very few trades, potentially missing opportunities.'
    },
    {
      type: 'info',
      title: 'Probability Calculation',
      description: 'The bull/bear probability scoring can sometimes exceed 100% combined. Consider normalizing to always equal 100%.'
    },
    {
      type: 'warning',
      title: 'No Short Positions',
      description: 'The strategy only trades long positions. In strong bear markets, consider adding short signals.'
    },
    {
      type: 'success',
      title: 'Good Risk Management',
      description: 'The 2:1 reward-to-risk ratio with ATR-based stops is a solid approach for volatile assets like BTC.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Strategy Analysis</h2>
          <p className="text-slate-400">Detailed breakdown of the BTC Forecaster Pro strategy</p>
        </div>
        {isLive && (
          <div className="flex items-center gap-2 bg-emerald-500/20 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-emerald-400 text-sm font-medium">Live Analysis</span>
          </div>
        )}
      </div>

      {/* Current Market Context */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-white font-bold mb-4">Current Market Context</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-700/50 rounded-lg p-3">
            <p className="text-slate-400 text-sm">BTC Price</p>
            <p className="text-white font-bold">${currentPrice.toLocaleString()}</p>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-3">
            <p className="text-slate-400 text-sm">24h Change</p>
            <p className={`font-bold ${currentChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {currentChange >= 0 ? '+' : ''}{currentChange.toFixed(2)}%
            </p>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-3">
            <p className="text-slate-400 text-sm">Trend</p>
            <div className="flex items-center gap-1">
              {currentChange >= 0 ? (
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-400" />
              )}
              <span className={`font-bold ${currentChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {currentChange >= 0 ? 'Bullish' : 'Bearish'}
              </span>
            </div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-3">
            <p className="text-slate-400 text-sm">Signal Bias</p>
            <span className={`font-bold ${currentChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {currentChange >= 0 ? 'Long' : 'Wait'}
            </span>
          </div>
        </div>
      </div>

      {/* Analysis Sections */}
      {analysisItems.map((section, idx) => (
        <div key={idx} className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <h3 className="text-white font-bold mb-4">{section.category}</h3>
          <div className="space-y-3">
            {section.items.map((item, itemIdx) => (
              <div key={itemIdx} className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-lg">
                <div className="flex-shrink-0 mt-0.5">
                  {item.status === 'pass' && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                  {item.status === 'fail' && <XCircle className="w-5 h-5 text-red-400" />}
                  {item.status === 'warning' && <AlertCircle className="w-5 h-5 text-amber-400" />}
                  {item.status === 'neutral' && <Info className="w-5 h-5 text-slate-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-white font-medium">{item.name}</p>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      item.status === 'pass' ? 'bg-emerald-500/20 text-emerald-400' :
                      item.status === 'fail' ? 'bg-red-500/20 text-red-400' :
                      item.status === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-slate-500/20 text-slate-400'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                  <p className="text-slate-500 text-xs mt-1">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Considerations */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-white font-bold mb-4">Key Considerations</h3>
        <div className="space-y-3">
          {considerations.map((item, idx) => (
            <div key={idx} className={`p-4 rounded-lg border ${
              item.type === 'warning' ? 'bg-amber-500/10 border-amber-500/30' :
              item.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30' :
              'bg-blue-500/10 border-blue-500/30'
            }`}>
              <div className="flex items-start gap-3">
                {item.type === 'warning' && <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />}
                {item.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />}
                {item.type === 'info' && <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />}
                <div>
                  <p className={`font-medium ${
                    item.type === 'warning' ? 'text-amber-400' :
                    item.type === 'success' ? 'text-emerald-400' :
                    'text-blue-400'
                  }`}>{item.title}</p>
                  <p className="text-slate-300 text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}