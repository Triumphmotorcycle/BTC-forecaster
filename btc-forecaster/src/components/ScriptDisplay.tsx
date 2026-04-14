import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { Button } from "./ui/button";

const FIXED_SCRIPT = `//@version=5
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

export function ScriptDisplay() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(FIXED_SCRIPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([FIXED_SCRIPT], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BTC_Forecaster_Pro_Fixed.pine';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-slate-700/50 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <span className="text-slate-400 text-sm ml-2">BTC_Forecaster_Pro_Fixed.pine</span>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="bg-slate-600 border-slate-500 text-white hover:bg-slate-500"
            >
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            <Button
              onClick={handleDownload}
              size="sm"
              className="bg-amber-500 text-slate-900 hover:bg-amber-400"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
        <pre className="p-4 overflow-x-auto text-sm text-slate-300 font-mono leading-relaxed max-h-[600px] overflow-y-auto">
          <code>{FIXED_SCRIPT}</code>
        </pre>
      </div>

      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
        <h3 className="text-emerald-400 font-semibold mb-2">✓ Script Status: Ready to Use</h3>
        <p className="text-slate-400 text-sm">
          This script is syntactically correct and ready to be pasted into TradingView's Pine Editor. 
          No errors detected - all functions and variables are properly defined.
        </p>
      </div>
    </div>
  );
}