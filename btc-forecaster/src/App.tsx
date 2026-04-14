import { useState, useEffect } from 'react'
import Header from './components/Header'
import LivePriceCard from './components/LivePriceCard'
import PredictionPanel from './components/PredictionPanel'
import TechnicalIndicators from './components/TechnicalIndicators'
import MarketAnalysis from './components/MarketAnalysis'
import { fetchBTCPrice, fetchMarketData, calculateTechnicalIndicators, generatePrediction } from './utils/marketApi'

export default function App() {
  const [priceData, setPriceData] = useState<any>(null)
  const [marketData, setMarketData] = useState<any>(null)
  const [indicators, setIndicators] = useState<any>(null)
  const [prediction, setPrediction] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())

  useEffect(() => {
    const loadData = async () => {
      try {
        const price = await fetchBTCPrice()
        setPriceData(price)
        
        const market = await fetchMarketData()
        setMarketData(market)
        
        const tech = calculateTechnicalIndicators(price.price)
        setIndicators(tech)
        
        const pred = generatePrediction(price, tech)
        setPrediction(pred)
        
        setLastUpdate(new Date())
      } catch (err) {
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header lastUpdate={lastUpdate} />
      
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <LivePriceCard priceData={priceData} isLoading={loading} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PredictionPanel prediction={prediction} isLoading={loading} />
          <TechnicalIndicators indicators={indicators} isLoading={loading} />
        </div>
        
        <MarketAnalysis marketData={marketData} indicators={indicators} isLoading={loading} />
      </main>
      
      <footer className="border-t border-slate-800 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>BTC Forecaster Pro — Real-time Bitcoin market analysis</p>
          <p className="mt-1">Data updates every 30 seconds • Not financial advice</p>
        </div>
      </footer>
    </div>
  )
}