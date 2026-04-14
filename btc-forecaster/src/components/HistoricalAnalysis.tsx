import { useState, useEffect } from 'react';

interface HistoricalRecord {
  timestamp: string;
  price: number;
  change24h: number;
  prediction: string;
  confidence: number;
  outcome: string;
}

export default function HistoricalAnalysis() {
  const [records, setRecords] = useState<HistoricalRecord[]>([]);
  const [stats, setStats] = useState({
    totalPredictions: 0,
    correctPredictions: 0,
    avgConfidence: 0,
    bestStreak: 0
  });

  useEffect(() => {
    const mockRecords: HistoricalRecord[] = [];
    const now = Date.now();
    
    for (let i = 0; i < 15; i++) {
      const price = 95000 + Math.random() * 10000;
      const change = (Math.random() - 0.5) * 10;
      const prediction = Math.random() > 0.5 ? 'bullish' : 'bearish';
      const confidence = 50 + Math.random() * 45;
      const outcome = Math.random() > 0.35 ? 'correct' : 'incorrect';
      
      mockRecords.push({
        timestamp: new Date(now - i * 3600000).toLocaleString(),
        price,
        change24h: change,
        prediction,
        confidence,
        outcome
      });
    }
    
    setRecords(mockRecords);
    
    const correct = mockRecords.filter(r => r.outcome === 'correct').length;
    setStats({
      totalPredictions: mockRecords.length,
      correctPredictions: correct,
      avgConfidence: mockRecords.reduce((a, b) => a + b.confidence, 0) / mockRecords.length,
      bestStreak: 5
    });
  }, []);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-white text-lg font-bold flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Historical Analysis
        </h3>
      </div>
      
      <div className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="bg-slate-700/30 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-xs">Total</p>
            <p className="text-white font-bold text-lg">{stats.totalPredictions}</p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-xs">Accuracy</p>
            <p className="text-emerald-400 font-bold text-lg">
              {((stats.correctPredictions / stats.totalPredictions) * 100).toFixed(1)}%
            </p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-xs">Avg Conf</p>
            <p className="text-amber-400 font-bold text-lg">{stats.avgConfidence.toFixed(1)}%</p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-xs">Streak</p>
            <p className="text-violet-400 font-bold text-lg">{stats.bestStreak}</p>
          </div>
        </div>

        <div className="overflow-x-auto max-h-48 overflow-y-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="text-left py-1 px-2">Time</th>
                <th className="text-right py-1 px-2">Price</th>
                <th className="text-center py-1 px-2">Pred</th>
                <th className="text-center py-1 px-2">Result</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, idx) => (
                <tr key={idx} className="border-b border-slate-700/30">
                  <td className="py-1 px-2 text-slate-300">{record.timestamp.split(',')[0]}</td>
                  <td className="py-1 px-2 text-right text-white">${record.price.toFixed(0)}</td>
                  <td className="py-1 px-2 text-center">
                    <span className={`px-1.5 py-0.5 rounded text-xs ${
                      record.prediction === 'bullish' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {record.prediction === 'bullish' ? '↑' : '↓'}
                    </span>
                  </td>
                  <td className="py-1 px-2 text-center">
                    <span className={`px-1.5 py-0.5 rounded text-xs ${
                      record.outcome === 'correct' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {record.outcome === 'correct' ? '✓' : '✗'}
                    </span>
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