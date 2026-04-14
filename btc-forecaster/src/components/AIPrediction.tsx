import { useState, useEffect } from 'react';

interface AIPredictionProps {
  priceData: {
    price: number;
    change24h: number;
    source: string;
  } | null;
  prediction: {
    direction: 'bullish' | 'bearish' | 'neutral';
    confidence: number;
    targetPrice: number;
    stopLoss: number;
    takeProfit: number;
    reasons: string[];
  } | null;
}

export default function AIPrediction({ priceData, prediction }: AIPredictionProps) {
  const [aiAnalysis, setAiAnalysis] = useState<string[]>([]);
  const [marketSentiment, setMarketSentiment] = useState<'bullish' | 'bearish' | 'neutral'>('neutral');
  const [riskLevel, setRiskLevel] = useState<'low' | 'medium' | 'high'>('medium');

  useEffect(() => {
    if (!priceData || !prediction) return;

    const analysis: string[] = [];
    
    if (priceData.change24h > 3) {
      analysis.push('Strong bullish momentum detected');
    } else if (priceData.change24h < -3) {
      analysis.push('Bearish pressure present');
    } else {
      analysis.push('Price consolidating, awaiting breakout');
    }

    if (prediction.confidence > 70) {
      analysis.push('High-confidence setup aligned');
      setRiskLevel('low');
    } else if (prediction.confidence < 55) {
      analysis.push('Higher uncertainty - reduce size');
      setRiskLevel('high');
    } else {
      analysis.push('Moderate risk environment');
      setRiskLevel('medium');
    }

    analysis.push(`Current price near key technical levels`);
    analysis.push(`Data from ${priceData.source}`);

    setAiAnalysis(analysis);
    setMarketSentiment(prediction.direction);
  }, [priceData, prediction]);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-white text-lg font-bold flex items-center gap-2">
          <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          AI Analysis
        </h3>
      </div>
      
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">Sentiment</p>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                marketSentiment === 'bullish' ? 'bg-emerald-400' : 
                marketSentiment === 'bearish' ? 'bg-red-400' : 'bg-amber-400'
              }`} />
              <span className={`font-bold ${
                marketSentiment === 'bullish' ? 'text-emerald-400' : 
                marketSentiment === 'bearish' ? 'text-red-400' : 'text-amber-400'
              }`}>
                {marketSentiment.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs mb-1">Risk</p>
            <span className={`font-bold ${
              riskLevel === 'low' ? 'text-emerald-400' : 
              riskLevel === 'high' ? 'text-red-400' : 'text-amber-400'
            }`}>
              {riskLevel.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {aiAnalysis.map((point, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-violet-400 text-xs font-bold">{idx + 1}</span>
              </div>
              <p className="text-slate-300 text-sm">{point}</p>
            </div>
          ))}
        </div>

        {prediction && (
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="bg-slate-700/30 rounded-lg p-2 text-center">
              <p className="text-slate-400 text-xs">Entry</p>
              <p className="text-white font-bold text-sm">${priceData?.price.toLocaleString()}</p>
            </div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2 text-center">
              <p className="text-slate-400 text-xs">SL</p>
              <p className="text-red-400 font-bold text-sm">${prediction.stopLoss.toLocaleString()}</p>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-2 text-center">
              <p className="text-slate-400 text-xs">TP</p>
              <p className="text-emerald-400 font-bold text-sm">${prediction.takeProfit.toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}