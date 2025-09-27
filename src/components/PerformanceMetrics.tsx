'use client';

import Card from './Card';

interface MetricProps {
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
}

function Metric({ label, value, change, changeType = 'neutral', icon }: MetricProps) {
  const getChangeColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
      <div className="flex items-center space-x-3">
        {icon && (
          <div className="p-2 bg-primary/10 rounded-lg">
            {icon}
          </div>
        )}
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="text-2xl font-bold">{value}</div>
        </div>
      </div>
      {change && (
        <div className={`text-sm font-medium ${getChangeColor(changeType)}`}>
          {change}
        </div>
      )}
    </div>
  );
}

export default function PerformanceMetrics() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-6">Performance Metrics</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Metric
          label="Total Returns"
          value="+12.4%"
          change="+2.1% this month"
          changeType="positive"
          icon={
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        
        <Metric
          label="Volatility"
          value="18.2%"
          change="-1.3% vs last month"
          changeType="positive"
          icon={
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
        
        <Metric
          label="Sharpe Ratio"
          value="1.42"
          change="+0.15 vs benchmark"
          changeType="positive"
          icon={
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>
      
      {/* Performance Chart Placeholder */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium">Portfolio Performance (6M)</span>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span>Your Portfolio</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
              <span>S&P 500</span>
            </div>
          </div>
        </div>
        
        {/* Simple line chart placeholder */}
        <div className="h-32 flex items-end space-x-1">
          {[65, 70, 68, 75, 78, 82, 85, 88, 90, 87, 92, 95].map((height, index) => (
            <div
              key={index}
              className="bg-primary rounded-t-sm transition-all duration-300 hover:bg-primary/80"
              style={{ height: `${height}%`, width: '8%' }}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}
