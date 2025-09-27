'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Card from '@/components/Card';

interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  pe: number;
  eps: number;
  dividendYield: number;
  marketCap: string;
  recommendation: 'Strong Buy' | 'Buy' | 'Hold' | 'Sell' | 'Strong Sell';
  recommendationScore: number;
}

export default function StockEvaluator() {
  const [ticker, setTicker] = useState('');
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration
  const mockStockData: StockData = {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 175.43,
    change: 2.34,
    changePercent: 1.35,
    pe: 28.5,
    eps: 6.15,
    dividendYield: 0.5,
    marketCap: '2.7T',
    recommendation: 'Buy',
    recommendationScore: 7.2
  };

  const handleAnalyze = async () => {
    if (!ticker.trim()) return;
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setStockData(mockStockData);
      setLoading(false);
    }, 1500);
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'Strong Buy':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'Buy':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'Hold':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'Sell':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'Strong Sell':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Stock Evaluator</h1>
          <p className="text-muted-foreground">
            Analyze individual stocks with comprehensive financial metrics and AI-powered recommendations.
          </p>
        </div>

        {/* Input Section */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="ticker" className="block text-sm font-medium mb-2">
                Stock Ticker Symbol
              </label>
              <input
                id="ticker"
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value.toUpperCase())}
                placeholder="Enter ticker (e.g., AAPL, MSFT, GOOGL)"
                className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleAnalyze}
                disabled={loading || !ticker.trim()}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Analyzing...' : 'Analyze Stock'}
              </button>
            </div>
          </div>
        </Card>

        {/* Results */}
        {stockData && (
          <div className="space-y-6">
            {/* Stock Overview */}
            <Card className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold">{stockData.symbol}</h2>
                  <p className="text-muted-foreground">{stockData.name}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">${stockData.price}</div>
                  <div className={`text-sm font-medium ${stockData.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {stockData.change >= 0 ? '+' : ''}{stockData.change} ({stockData.changePercent >= 0 ? '+' : ''}{stockData.changePercent}%)
                  </div>
                </div>
              </div>

              {/* Mini Chart Placeholder */}
              <div className="h-32 bg-muted/30 rounded-lg flex items-center justify-center mb-6">
                <div className="text-center">
                  <svg className="w-16 h-16 text-muted-foreground mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-sm text-muted-foreground">Price Chart</p>
                </div>
              </div>
            </Card>

            {/* Financial Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{stockData.pe}</div>
                  <div className="text-sm text-muted-foreground">P/E Ratio</div>
                  <div className="text-xs text-muted-foreground mt-1">Price-to-Earnings</div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">${stockData.eps}</div>
                  <div className="text-sm text-muted-foreground">EPS</div>
                  <div className="text-xs text-muted-foreground mt-1">Earnings Per Share</div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{stockData.dividendYield}%</div>
                  <div className="text-sm text-muted-foreground">Dividend Yield</div>
                  <div className="text-xs text-muted-foreground mt-1">Annual Dividend</div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">${stockData.marketCap}</div>
                  <div className="text-sm text-muted-foreground">Market Cap</div>
                  <div className="text-xs text-muted-foreground mt-1">Total Value</div>
                </div>
              </Card>
            </div>

            {/* AI Recommendation */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">AI Recommendation</h3>
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${getRecommendationColor(stockData.recommendation)}`}>
                  {stockData.recommendation}
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Recommendation Score</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          stockData.recommendationScore >= 8 ? 'bg-green-500' :
                          stockData.recommendationScore >= 6 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${(stockData.recommendationScore / 10) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{stockData.recommendationScore}/10</span>
                  </div>
                </div>
                
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm">
                    {stockData.recommendation === 'Buy' && 
                      "This stock shows strong fundamentals with consistent earnings growth and a reasonable valuation. The company has a solid market position and positive analyst sentiment."
                    }
                    {stockData.recommendation === 'Hold' && 
                      "This stock presents a balanced risk-reward profile. While fundamentals are stable, consider your investment timeline and risk tolerance before making a decision."
                    }
                    {stockData.recommendation === 'Sell' && 
                      "This stock may be overvalued or facing headwinds. Consider reducing your position or waiting for a better entry point."
                    }
                  </p>
                </div>
              </div>
            </Card>

            {/* Additional Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="font-semibold mb-4">Technical Analysis</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">RSI (14)</span>
                    <span className="text-sm font-medium">52.3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Moving Average (50)</span>
                    <span className="text-sm font-medium">$172.15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Support Level</span>
                    <span className="text-sm font-medium">$168.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Resistance Level</span>
                    <span className="text-sm font-medium">$180.00</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold mb-4">Analyst Consensus</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Strong Buy</span>
                    <span className="text-sm font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Buy</span>
                    <span className="text-sm font-medium">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Hold</span>
                    <span className="text-sm font-medium">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Sell</span>
                    <span className="text-sm font-medium">1</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
