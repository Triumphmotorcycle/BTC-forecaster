// CoinGecko API helper with CORS proxy fallback
const CORS_PROXIES = [
  'https://api.allorigins.win/raw?url=',
  'https://corsproxy.io/?',
  'https://api.codetabs.com/v1/proxy?quest='
];

const COINGECKO_BASE = 'https://api.coingecko.com/api/v3';

export interface MarketData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  price_change_percentage_7d: number;
  market_cap: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  circulating_supply: number;
  ath: number;
  atl: number;
  last_updated: string;
}

export interface OHLCData {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

// Fetch with CORS proxy fallback
async function fetchWithProxy(url: string): Promise<Response> {
  // Try direct fetch first
  try {
    const response = await fetch(url);
    if (response.ok) return response;
  } catch (e) {
    console.log('Direct fetch failed, trying proxies...');
  }

  // Try each proxy
  for (const proxy of CORS_PROXIES) {
    try {
      const response = await fetch(proxy + encodeURIComponent(url));
      if (response.ok) return response;
    } catch (e) {
      console.log(`Proxy ${proxy} failed`);
    }
  }

  throw new Error('All fetch attempts failed');
}

// Fetch market data for multiple coins
export async function fetchMarketData(coinIds: string[]): Promise<MarketData[]> {
  const url = `${COINGECKO_BASE}/coins/markets?vs_currency=usd&ids=${coinIds.join(',')}&order=market_cap_desc&sparkline=false&price_change_percentage=24h,7d`;
  
  try {
    const response = await fetchWithProxy(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching market data:', error);
    throw error;
  }
}

// Fetch single coin price
export async function fetchCoinPrice(coinId: string): Promise<{ price: number; change24h: number }> {
  const url = `${COINGECKO_BASE}/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`;
  
  try {
    const response = await fetchWithProxy(url);
    const data = await response.json();
    return {
      price: data[coinId].usd,
      change24h: data[coinId].usd_24h_change || 0
    };
  } catch (error) {
    console.error('Error fetching coin price:', error);
    throw error;
  }
}

// Fallback simulated data when API fails
export function getSimulatedData(): MarketData {
  const basePrice = 67500 + (Math.random() - 0.5) * 2000;
  const change24h = (Math.random() - 0.5) * 10;
  
  return {
    id: 'bitcoin',
    symbol: 'btc',
    name: 'Bitcoin',
    current_price: basePrice,
    price_change_percentage_24h: change24h,
    price_change_percentage_7d: (Math.random() - 0.5) * 20,
    market_cap: 1320000000000,
    total_volume: 28000000000,
    high_24h: basePrice * 1.03,
    low_24h: basePrice * 0.97,
    circulating_supply: 19500000,
    ath: 73738,
    atl: 67.81,
    last_updated: new Date().toISOString()
  };
}

// Get simulated price
export function getSimulatedPrice(): { price: number; change24h: number } {
  return {
    price: 67500 + (Math.random() - 0.5) * 2000,
    change24h: (Math.random() - 0.5) * 10
  };
}