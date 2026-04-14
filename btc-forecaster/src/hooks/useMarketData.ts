import { useState, useEffect } from 'react';

interface MarketData {
  price: number | null;
  change24h: number | null;
  loading: boolean;
  isLive: boolean;
}

export function useCoinPrice(coinId: string): MarketData {
  const [price, setPrice] = useState<number | null>(null);
  const [change24h, setChange24h] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`
        );
        
        if (response.ok) {
          const data = await response.json();
          if (data[coinId]) {
            setPrice(data[coinId].usd);
            setChange24h(data[coinId].usd_24h_change || 0);
            setIsLive(true);
          }
        }
      } catch (error) {
        // Use simulated data if API fails
        setPrice(67500 + (Math.random() - 0.5) * 1000);
        setChange24h((Math.random() - 0.5) * 5);
        setIsLive(false);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    
    return () => clearInterval(interval);
  }, [coinId]);

  return { price, change24h, loading, isLive };
}