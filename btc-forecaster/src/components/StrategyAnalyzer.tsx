import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp, TrendingDown, Activity, Target, AlertTriangle, Check } from "lucide-react";

const issues = [
  {
    id: 1,
    type: 'success',
    title: 'All variable declarations are correct',
    detail: 'Inputs, indicators, and calculated values are properly defined'
  },
  {
    id: 2,
    type: 'success',
    title: 'Strategy entry/exit logic is sound',
    detail: 'Position management uses proper conditions and variables'
  },
  {
    id: 3,
    type: 'success',
    title: 'Drawing objects properly managed',
    detail: 'Lines and labels use var declaration and are deleted before recreation'
  },
  {
    id: 4,
    type: 'warning',
    title: 'Signal conditions are very strict',
    detail: 'longSignal requires ALL 4 conditions simultaneously - may result in few trades'
  },
  {
    id: 5,
    type: 'info',
    title: 'Probability calculation can exceed 100%',
    detail: 'bullProb + bearProb + neutralProb may not equal exactly 100%'
  }
];

const components = [
  { name: 'EMA Crossover', status: 'active', description: '21/89 period trend detection' },
  { name: 'RSI Filter', status: 'active', description: 'Oversold condition check' },
  { name: 'Volume Spike', status: 'active', description: '2x average volume requirement' },
  { name: 'Linear Regression', status: 'active', description: 'Price forecast calculation' },
  { name: 'ATR Stop Loss', status: 'active', description: '3x ATR dynamic stops' },
  { name: 'Info Table', status: 'active', description: 'Real-time status display' }
];

export function StrategyAnalyzer() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-amber-400" />
              Strategy Components
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {components.map((comp, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                  <div>
                    <p className="text-white font-medium">{comp.name}</p>
                    <p className="text-slate-400 text-sm">{comp.description}</p>
                  </div>
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                    {comp.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {issues.map((issue) => (
                <div 
                  key={issue.id} 
                  className={`p-3 rounded-lg border ${
                    issue.type === 'success' 
                      ? 'bg-emerald-500/10 border-emerald-500/30' 
                      : issue.type === 'warning'
                      ? 'bg-amber-500/10 border-amber-500/30'
                      : 'bg-sky-500/10 border-sky-500/30'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {issue.type === 'success' && <Check className="w-4 h-4 text-emerald-400 mt-0.5" />}
                    {issue.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5" />}
                    {issue.type === 'info' && <Activity className="w-4 h-4 text-sky-400 mt-0.5" />}
                    <div>
                      <p className={`font-medium text-sm ${
                        issue.type === 'success' 
                          ? 'text-emerald-400' 
                          : issue.type === 'warning'
                          ? 'text-amber-400'
                          : 'text-sky-400'
                      }`}>
                        {issue.title}
                      </p>
                      <p className="text-slate-400 text-xs mt-1">{issue.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-amber-400" />
            Entry Conditions Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span className="text-white font-medium">Strong Uptrend</span>
              </div>
              <p className="text-slate-400 text-sm">
                Price above both EMAs with EMA21 above EMA89
              </p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-amber-400" />
                <span className="text-white font-medium">RSI Oversold</span>
              </div>
              <p className="text-slate-400 text-sm">
                RSI below 35 for pullback entry
              </p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-sky-400" />
                <span className="text-white font-medium">Volume Spike</span>
              </div>
              <p className="text-slate-400 text-sm">
                Volume 2x above 20-period average
              </p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-5 h-5 text-violet-400" />
                <span className="text-white font-medium">Bullish Pattern</span>
              </div>
              <p className="text-slate-400 text-sm">
                Close above midpoint of candle range
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}