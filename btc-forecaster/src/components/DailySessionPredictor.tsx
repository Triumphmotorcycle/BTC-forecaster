import { useState, useEffect } from 'react';

interface DailySessionPredictorProps {
  priceData: {
    price: number;
    change24h: number;
    source: string;
  } | null;
}

interface Session {
  name: string;
  start: number;
  end: number;
  timezone: string;
  color: string;
}

export default function DailySessionPredictor({ priceData }: DailySessionPredictorProps) {
  const [currentSession, setCurrentSession] = useState<string>('Unknown');
  const [sessionPrediction, setSessionPrediction] = useState<{
    direction: 'bullish' | 'bearish' | 'neutral';
    confidence: number;
    volatility: 'low' | 'medium' | 'high';
  }>({
    direction: 'neutral',
    confidence: 50,
    volatility: 'medium'
  });

  const sessions: Session[] = [
    { name: 'Asian', start: 0, end: 8, timezone: 'UTC', color: 'violet' },
    { name: 'London', start: 8, end: 16, timezone: 'UTC', color: 'blue' },
    { name: 'New York', start: 13, end: 21, timezone: 'UTC', color: 'emerald' }
  ];

  useEffect(() => {
    const now = new Date();
    const hour = now.getUTCHours();

    // Determine current session
    let activeSession = 'Unknown';
    for (const session of sessions) {
      if (hour >= session.start && hour < session.end) {
        activeSession = session.name;
        break;
      }
    }
    
    if (hour >= 0 && hour < 8) activeSession = 'Asian';
    else if (hour >= 8 && hour < 16) activeSession = 'London';
    else if (hour >= 13 && hour < 21) activeSession = 'New York';
    
    setCurrentSession(activeSession);

    // Generate session-based prediction
    const predictions = {
      'Asian': { direction: 'neutral' as const, confidence: 45, volatility: 'low' as const },
      'London': { direction: priceData && priceData.change24h > 0 ? 'bullish' as const : 'bearish' as const, confidence: 72, volatility: 'high' as const },
      'New York': { direction: priceData && priceData.change24h > 0 ? 'bullish' as const : 'bearish' as const, confidence: 68, volatility: 'high' as const },
      'Unknown': { direction: 'neutral' as const, confidence: 50, volatility: 'medium' as const }
    };

    setSessionPrediction(predictions[activeSession as keyof typeof predictions] || predictions['Unknown']);
  }, [priceData]);

  const formatTime = (hour: number) => {
    return `${hour.toString().padStart(2, '0')}:00 UTC`;
  };

  return (
    <div className="space-y-6">
      {/* Current Session */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Current Trading Session
        </h3>

        <div className="flex items-center gap-4 mb-6">
          <div className={`p-4 rounded-xl ${
            currentSession === 'Asian' ? 'bg-violet-500/20 border border-violet-500/30' :
            currentSession === 'London' ? 'bg-blue-500/20 border border-blue-500/30' :
            currentSession === 'New York' ? 'bg-emerald-500/20 border border-emerald-500/30' :
            'bg-slate-700/50'
          }`}>
            <p className="text-slate-400 text-xs">Active Session</p>
            <p className="text-white font-bold text-2xl">{currentSession}</p>
          </div>
          <div className="flex-1">
            <p className="text-slate-400 text-xs mb-1">Session Prediction</p>
            <div className="flex items-center gap-2">
              <span className={`font-bold text-xl ${
                sessionPrediction.direction === 'bullish' ? 'text-emerald-400' : 
                sessionPrediction.direction === 'bearish' ? 'text-red-400' : 'text-amber-400'
              }`}>
                {sessionPrediction.direction.toUpperCase()}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-amber-400">{sessionPrediction.confidence}% confidence</span>
            </div>
            <p className="text-slate-500 text-sm mt-1">
              Volatility: <span className={`font-medium ${
                sessionPrediction.volatility === 'high' ? 'text-red-400' :
                sessionPrediction.volatility === 'low' ? 'text-emerald-400' : 'text-amber-400'
              }`}>{sessionPrediction.volatility.toUpperCase()}</span>
            </p>
          </div>
        </div>

        {/* Session Timeline */}
        <div className="space-y-3">
          {sessions.map((session) => (
            <div 
              key={session.name}
              className={`p-3 rounded-lg flex items-center justify-between ${
                currentSession === session.name 
                  ? `bg-${session.color}-500/20 border border-${session.color}-500/30` 
                  : 'bg-slate-700/30'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  currentSession === session.name ? `bg-${session.color}-400` : 'bg-slate-600'
                }`} />
                <span className="text-white font-medium">{session.name} Session</span>
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-sm">
                  {formatTime(session.start)} - {formatTime(session.end)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Session Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <h4 className="text-slate-400 text-xs mb-2">Asian Session</h4>
          <div className="space-y-1">
            <p className="text-white font-bold">Low Volatility</p>
            <p className="text-slate-500 text-sm">Typical range: 0.3-0.7%</p>
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <h4 className="text-slate-400 text-xs mb-2">London Session</h4>
          <div className="space-y-1">
            <p className="text-white font-bold">High Volatility</p>
            <p className="text-slate-500 text-sm">Typical range: 0.8-1.5%</p>
          </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <h4 className="text-slate-400 text-xs mb-2">New York Session</h4>
          <div className="space-y-1">
            <p className="text-white font-bold">High Volatility</p>
            <p className="text-slate-500 text-sm">Typical range: 0.7-1.3%</p>
          </div>
        </div>
      </div>

      {/* Session Tips */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
        <h4 className="text-white font-bold mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Session Trading Tips
        </h4>
        <ul className="space-y-2">
          <li className="flex items-start gap-2 text-slate-300 text-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5" />
            London/NY overlap (13:00-16:00 UTC) offers highest liquidity
          </li>
          <li className="flex items-start gap-2 text-slate-300 text-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5" />
            Asian session typically ranges - ideal for range trading
          </li>
          <li className="flex items-start gap-2 text-slate-300 text-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5" />
            Major moves often start during London open (08:00 UTC)
          </li>
        </ul>
      </div>
    </div>
  );
}