interface HeaderProps {
  lastUpdate: Date
}

export default function Header({ lastUpdate }: HeaderProps) {
  return (
    <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 p-2 rounded-lg">
              <svg className="w-6 h-6 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-1.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.24h1.71c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h1.67v1.95c1.86.45 2.79 1.86 2.85 3.09H13.9c-.05-1.11-.64-1.87-2.22-1.87-1.55 0-2.4.72-2.4 1.63 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.47z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">BTC Forecaster Pro</h1>
              <p className="text-slate-400 text-xs">Real-time market analysis</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-slate-400 text-xs">Last updated</p>
              <p className="text-white text-sm font-medium">{lastUpdate.toLocaleTimeString()}</p>
            </div>
            <div className="flex items-center gap-1 bg-emerald-500/20 px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-emerald-400 text-xs font-medium">LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}