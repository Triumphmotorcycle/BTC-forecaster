import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { TrendingUp, TrendingDown, Brain, Settings, Play } from "lucide-react";
import { generateCandles, Candle } from "../utils/candleGenerator";
import { Prediction, calculatePrediction } from "../utils/predictionEngine";

export function PredictionEngine() {
  const [candles] = useState<Candle[]>(() => generateCandles(30));
  const [selectedModel, setSelectedModel] = useState<'linear' | 'ema' | 'rsi' | 'combined'>('combined');
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const runPrediction = () => {
    setIsRunning(true);
    setTimeout(() => {
      const result = calculatePrediction(candles, selectedModel);
      setPrediction(result);
      setIsRunning(false);
    }, 1500);
  };

  const models = [
    { id: 'linear', name: 'Linear Regression', description: 'Trend-based price projection' },
    { id: 'ema', name: 'EMA Crossover', description: 'Moving average signal detection' },
    { id: 'rsi', name: 'RSI Momentum', description: 'Relative strength analysis' },
    { id: 'combined', name: 'Combined Model', description: 'Multi-indicator ensemble' }
  ];

  return (
    <div className="space-y-6">
      {/* Model Selection */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" />
            Prediction Model Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {models.map((model) => (
              <div
                key={model.id}
                onClick={() => setSelectedModel(model.id as typeof selectedModel)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedModel === model.id
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                }`}
              >
                <p className="text-white font-medium">{model.name}</p>
                <p className="text-slate-400 text-sm mt-1">{model.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Button
              onClick={runPrediction}
              disabled={isRunning}
              className="bg-amber-500 text-slate-900 hover:bg-amber-400 px-8 py-3 text-lg font-medium"
            >
              {isRunning ? (
                <>
                  <Brain className="w-5 h-5 mr-2 animate-pulse" />
                  Running Analysis...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" />
                  Run Prediction
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {prediction && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className={`bg-slate-800 border-2 ${
            prediction.direction === 'bullish' ? 'border-emerald-500' : 'border-red-500'
          }`}>
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                {prediction.direction === 'bullish' ? (
                  <TrendingUp className="w-6 h-6 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-6 h-6 text-red-400" />
                )}
                Direction Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-6">
                <p className={`text-5xl font-bold ${
                  prediction.direction === 'bullish' ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {prediction.direction.toUpperCase()}
                </p>
                <p className="text-slate-400 mt-2">
                  Confidence: <span className="text-white font-bold">{prediction.confidence}%</span>
                </p>
              </div>

              <div className="space-y-3 mt-4">
                {prediction.reasons.map((reason, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <div className={`w-2 h-2 rounded-full ${
                      prediction.direction === 'bullish' ? 'bg-emerald-400' : 'bg-red-400'
                    }`} />
                    <span className="text-slate-300">{reason}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Price Targets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <p className="text-slate-400 text-sm">Current Price</p>
                  <p className="text-2xl font-bold text-white">
                    ${candles[candles.length - 1].close.toFixed(2)}
                  </p>
                </div>

                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                  <p className="text-slate-400 text-sm">Target Price (15 min)</p>
                  <p className="text-2xl font-bold text-emerald-400">
                    ${prediction.targetPrice.toFixed(2)}
                  </p>
                  <p className="text-emerald-400 text-sm mt-1">
                    +{((prediction.targetPrice - candles[candles.length - 1].close) / candles[candles.length - 1].close * 100).toFixed(2)}%
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                    <p className="text-slate-400 text-sm">Stop Loss</p>
                    <p className="text-xl font-bold text-red-400">
                      ${prediction.stopLoss.toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                    <p className="text-slate-400 text-sm">Take Profit</p>
                    <p className="text-xl font-bold text-emerald-400">
                      ${prediction.takeProfit.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <p className="text-slate-400 text-sm">Risk/Reward Ratio</p>
                  <p className="text-xl font-bold text-amber-400">
                    1 : {((prediction.takeProfit - candles[candles.length - 1].close) / 
                         (candles[candles.length - 1].close - prediction.stopLoss)).toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}