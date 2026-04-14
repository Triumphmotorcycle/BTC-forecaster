export type HistoricalDay = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  priceChange: number;
  direction: 'bullish' | 'bearish';
  volume: number;
};

export const historicalData: HistoricalDay[] = [
  { date: '2024-01-15', open: 67234.50, high: 67512.30, low: 67100.00, close: 67450.20, priceChange: 0.32, direction: 'bullish', volume: 15234000 },
  { date: '2024-01-14', open: 66890.00, high: 67350.00, low: 66750.50, close: 67234.50, priceChange: 0.52, direction: 'bullish', volume: 18456000 },
  { date: '2024-01-13', open: 67100.00, high: 67200.00, low: 66500.00, close: 66890.00, priceChange: -0.31, direction: 'bearish', volume: 16789000 },
  { date: '2024-01-12', open: 66450.00, high: 67150.00, low: 66300.00, close: 67100.00, priceChange: 0.98, direction: 'bullish', volume: 21345000 },
  { date: '2024-01-11', open: 66200.00, high: 66500.00, low: 66000.00, close: 66450.00, priceChange: 0.38, direction: 'bullish', volume: 14567000 },
  { date: '2024-01-10', open: 66800.00, high: 66900.00, low: 66100.00, close: 66200.00, priceChange: -0.90, direction: 'bearish', volume: 19876000 },
  { date: '2024-01-09', open: 66500.00, high: 67000.00, low: 66400.00, close: 66800.00, priceChange: 0.45, direction: 'bullish', volume: 16543000 },
  { date: '2024-01-08', open: 66000.00, high: 66600.00, low: 65900.00, close: 66500.00, priceChange: 0.76, direction: 'bullish', volume: 17892000 },
  { date: '2024-01-07', open: 65800.00, high: 66200.00, low: 65600.00, close: 66000.00, priceChange: 0.30, direction: 'bullish', volume: 13456000 },
  { date: '2024-01-06', open: 66200.00, high: 66300.00, low: 65700.00, close: 65800.00, priceChange: -0.60, direction: 'bearish', volume: 15678000 },
  { date: '2024-01-05', open: 65500.00, high: 66300.00, low: 65400.00, close: 66200.00, priceChange: 1.07, direction: 'bullish', volume: 22345000 },
  { date: '2024-01-04', open: 65200.00, high: 65600.00, low: 65000.00, close: 65500.00, priceChange: 0.46, direction: 'bullish', volume: 16789000 },
  { date: '2024-01-03', open: 65800.00, high: 65900.00, low: 65100.00, close: 65200.00, priceChange: -0.91, direction: 'bearish', volume: 18934000 },
  { date: '2024-01-02', open: 65400.00, high: 66000.00, low: 65300.00, close: 65800.00, priceChange: 0.61, direction: 'bullish', volume: 15678000 },
  { date: '2024-01-01', open: 65000.00, high: 65500.00, low: 64900.00, close: 65400.00, priceChange: 0.62, direction: 'bullish', volume: 14567000 },
];