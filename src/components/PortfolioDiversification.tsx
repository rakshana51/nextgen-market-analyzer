'use client';

import Card from './Card';

const sectorData = [
  { name: 'Technology', value: 35, color: '#3b82f6' },
  { name: 'Healthcare', value: 20, color: '#10b981' },
  { name: 'Financial', value: 15, color: '#f59e0b' },
  { name: 'Consumer', value: 12, color: '#ef4444' },
  { name: 'Industrial', value: 10, color: '#8b5cf6' },
  { name: 'Energy', value: 8, color: '#06b6d4' },
];

export default function PortfolioDiversification() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Portfolio Diversification</h3>
        <div className="text-sm text-muted-foreground">Sector Mix</div>
      </div>
      
      <div className="flex items-center space-x-6">
        {/* Pie Chart Placeholder */}
        <div className="relative w-32 h-32">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            {sectorData.map((sector, index) => {
              const startAngle = sectorData.slice(0, index).reduce((acc, s) => acc + (s.value * 3.6), 0);
              const endAngle = startAngle + (sector.value * 3.6);
              const largeArcFlag = sector.value > 50 ? 1 : 0;
              
              const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
              const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
              const x2 = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
              const y2 = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);
              
              const pathData = [
                `M 50 50`,
                `L ${x1} ${y1}`,
                `A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                'Z'
              ].join(' ');
              
              return (
                <path
                  key={sector.name}
                  d={pathData}
                  fill={sector.color}
                  className="transition-all duration-300 hover:opacity-80"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold">85%</div>
              <div className="text-xs text-muted-foreground">Diversified</div>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="flex-1 space-y-2">
          {sectorData.map((sector) => (
            <div key={sector.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: sector.color }}
                />
                <span className="text-sm font-medium">{sector.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">{sector.value}%</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Overlap Score */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Overlap Score</span>
          <div className="flex items-center space-x-2">
            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: '25%' }} />
            </div>
            <span className="text-sm font-medium text-green-600">Low</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
