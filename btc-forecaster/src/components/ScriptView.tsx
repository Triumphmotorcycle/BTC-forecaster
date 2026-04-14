import { useState } from 'react';
import { Copy, Download, Check } from 'lucide-react';

const PINE_SCRIPT = `//@version=5
strategy("BTC Forecaster Pro [FIXED]", overlay=true, initial_capital=200)

// === INPUTS ===
emaFast = input.int(21, "Fast EMA")
emaSlow = input.int(89, "Slow EMA")
rsiLen = input.int(14, "RSI Length")
rsiOversold = input.int(35, "RSI Oversold")
atrLen = input.int(14, "ATR Length")
atrMult = input.float(3.0, "ATR Mult")
forecastBars = input.int(10, "Forecast Bars", minval=5, maxval=50)

// === INDICATORS ===
ema21 = ta.ema(close, emaFast)
ema89 = ta.ema(close, emaSlow)
rsi = ta.rsi(close, rsiLen)
atr = ta.atr(atrLen)
volAvg = ta.sma(volume, 20)

// === TREND CONDITIONS ===
strongUptrend = close > ema21 and close > ema89 and ema21 > ema89
volumeSpike = volume > volAvg * 2
bullishPattern = close > open and close > (high + low) / 2
rsiOversoldCond = rsi < rsiOversold

longSignal = strongUptrend and rsiOversoldCond and volumeSpike and bullishPattern

// === FORECAST (LINEAR REGRESSION) ===
len = 50
linReg = ta.linreg(close, len, 0)
slope = linReg - linReg[1]
forecastPrice = linReg + slope * forecastBars

// === SCENARIOS ===
bullishTarget = forecastPrice + atr * 2
bearishTarget = forecastPrice - atr * 2
neutralTarget = forecastPrice

// === PROBABILITIES ===
bullProb = 0.0
if slope > 0
    bullProb += 25
if rsi < 70
    bullProb += 25
if volume > volAvg
    bullProb += 25
if close > ema21
    bullProb += 25

bearProb = 0.0
if slope < 0
    bearProb += 25
if rsi > 30
    bearProb += 25
if volume < volAvg
    bearProb += 25
if close < ema89
    bearProb += 25

neutralProb = math.max(0, 100 - bullProb - bearProb)

// === EXECUTION ===
if longSignal and strategy.position_size == 0
    strategy.entry("Long", strategy.long)

// === STOP / TP ===
var float stopPrice = na
var float takeProfit = na

if strategy.position_size > 0 and strategy.position_size[1] == 0
    stopPrice := strategy.position_avg_price - atr * atrMult
    takeProfit := strategy.position_avg_price + atr * atrMult * 2

if strategy.position_size > 0
    strategy.exit("TP/SL", "Long", stop=stopPrice, limit=takeProfit)

// Trend exit
if close < ema89 and strategy.position_size > 0
    strategy.close("Long")

// === FORECAST DRAWING (FIXED - SINGLE LINE) ===
var line forecastLine = na
var line bullLine = na
var line bearLine = na
var line neutralLine = na
var label forecastLabel = na

if barstate.islast
    line.delete(forecastLine)
    line.delete(bullLine)
    line.delete(bearLine)
    line.delete(neutralLine)
    label.delete(forecastLabel)
    
    forecastLine := line.new(bar_index, close, bar_index + forecastBars, forecastPrice, color=color.orange, width=3, style=line.style_solid)
    
    bullLine := line.new(bar_index, bullishTarget, bar_index + forecastBars, bullishTarget, color=color.green, width=2, style=line.style_dashed)
    
    bearLine := line.new(bar_index, bearishTarget, bar_index + forecastBars, bearishTarget, color=color.red, width=2, style=line.style_dashed)
    
    neutralLine := line.new(bar_index, neutralTarget, bar_index + forecastBars, neutralTarget, color=color.yellow, width=2, style=line.style_dotted)
    
    forecastLabel := label.new(bar_index + forecastBars, forecastPrice, "FORECAST: " + str.tostring(forecastPrice, "#.##"), color=color.orange, textcolor=color.white, style=label.style_label_left, size=size.normal)

// === TABLE ===
var table t = table.new(position.top_right, 2, 7, border_width=2, border_color=color.gray)

if barstate.islast
    table.cell(t, 0, 0, "BTC FORECASTER", text_color=color.white, bgcolor=color.new(color.blue, 50), text_size=size.normal)
    table.cell(t, 1, 0, "STATUS", text_color=color.white, bgcolor=color.new(color.blue, 50), text_size=size.normal)
    
    table.cell(t, 0, 1, "Forecast", text_color=color.white, bgcolor=color.new(color.gray, 70))
    table.cell(t, 1, 1, str.tostring(forecastPrice, "#.##"), text_color=color.orange, bgcolor=color.new(color.gray, 70))
    
    table.cell(t, 0, 2, "Bull %", text_color=color.white, bgcolor=color.new(color.gray, 70))
    table.cell(t, 1, 2, str.tostring(bullProb) + "%", text_color=bullProb > 60 ? color.green : color.yellow, bgcolor=color.new(color.gray, 70))
    
    table.cell(t, 0, 3, "Bear %", text_color=color.white, bgcolor=color.new(color.gray, 70))
    table.cell(t, 1, 3, str.tostring(bearProb) + "%", text_color=bearProb > 60 ? color.red : color.yellow, bgcolor=color.new(color.gray, 70))
    
    table.cell(t, 0, 4, "Neutral %", text_color=color.white, bgcolor=color.new(color.gray, 70))
    table.cell(t, 1, 4, str.tostring(neutralProb) + "%", text_color=color.gray, bgcolor=color.new(color.gray, 70))
    
    table.cell(t, 0, 5, "Trend", text_color=color.white, bgcolor=color.new(color.gray, 70))
    table.cell(t, 1, 5, strongUptrend ? "BULLISH ↑" : "BEARISH ↓", text_color=strongUptrend ? color.green : color.red, bgcolor=color.new(color.gray, 70))
    
    table.cell(t, 0, 6, "Signal", text_color=color.white, bgcolor=color.new(color.gray, 70))
    table.cell(t, 1, 6, longSignal ? "BUY ✓" : "WAIT", text_color=longSignal ? color.green : color.gray, bgcolor=color.new(color.gray, 70))

// === PLOTS ===
plot(ema21, color=color.green, linewidth=2, title="EMA 21")
plot(ema89, color=color.blue, linewidth=2, title="EMA 89")
plot(linReg, color=color.purple, linewidth=2, title="Regression")

// Signals
plotshape(longSignal, location=location.belowbar, style=shape.labelup, color=color.green, text="BUY", textcolor=color.white, size=size.normal)
plotshape(strategy.position_size == 0 and strategy.position_size[1] > 0, location=location.abovebar, style=shape.labeldown, color=color.red, text="SELL", textcolor=color.white, size=size.normal)

// Background
bgcolor(strongUptrend ? color.new(color.green, 90) : color.new(color.red, 90))

// Alert
alertcondition(longSignal, "BUY", "BTC BUY SIGNAL")`;

export default function ScriptView() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(PINE_SCRIPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([PINE_SCRIPT], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'btc_forecaster_pro.pine';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Pine Script</h2>
          <p className="text-slate-400">Copy or download the fixed strategy script</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>
      </div>

      {/* Script Display */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="bg-slate-700 px-4 py-2 border-b border-slate-600 flex items-center justify-between">
          <span className="text-slate-300 text-sm font-medium">btc_forecaster_pro.pine</span>
          <span className="text-slate-500 text-xs">Pine Script v5</span>
        </div>
        <pre className="p-4 overflow-x-auto text-sm text-slate-300 font-mono leading-relaxed">
          <code>{PINE_SCRIPT}</code>
        </pre>
      </div>

      {/* Instructions */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
        <h3 className="text-white font-bold mb-4">How to Use</h3>
        <ol className="space-y-3 text-slate-300">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center text-white text-sm font-bold">1</span>
            <span>Open TradingView and go to Pine Editor</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center text-white text-sm font-bold">2</span>
            <span>Click "Copy" above to copy the script to your clipboard</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center text-white text-sm font-bold">3</span>
            <span>Paste the script into Pine Editor</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center text-white text-sm font-bold">4</span>
            <span>Click "Add to Chart" to apply the strategy</span>
          </li>
        </ol>
      </div>
    </div>
  );
}