'use client';

import Card from './Card';

interface RecommendationProps {
  title: string;
  description: string;
  type: 'rebalance' | 'diversify' | 'optimize' | 'alert';
  priority: 'high' | 'medium' | 'low';
  action?: string;
}

function RecommendationCard({ title, description, type, priority, action }: RecommendationProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'rebalance':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        );
      case 'diversify':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        );
      case 'optimize':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        );
      case 'alert':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'rebalance':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'diversify':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'optimize':
        return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20';
      case 'alert':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  return (
    <div className={`p-4 bg-card border-l-4 ${getPriorityColor(priority)} rounded-lg border border-border hover:shadow-md transition-shadow duration-200`}>
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-lg ${getTypeColor(type)}`}>
          {getTypeIcon(type)}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-sm mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          {action && (
            <button className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-md hover:bg-primary/90 transition-colors">
              {action}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Recommendations() {
  const recommendations: RecommendationProps[] = [
    {
      title: 'Rebalance Technology Holdings',
      description: 'Your technology sector allocation is 15% above target. Consider reducing exposure to maintain optimal diversification.',
      type: 'rebalance',
      priority: 'high',
      action: 'View Rebalancing'
    },
    {
      title: 'Add International Exposure',
      description: 'Consider adding international stocks to improve geographic diversification and reduce home country bias.',
      type: 'diversify',
      priority: 'medium',
      action: 'Explore Options'
    },
    {
      title: 'Optimize Tax Efficiency',
      description: 'Review your holdings for tax-loss harvesting opportunities and consider tax-efficient fund placement.',
      type: 'optimize',
      priority: 'low',
      action: 'Learn More'
    },
    {
      title: 'Monitor High Volatility Stocks',
      description: 'Some individual stocks show elevated volatility. Consider if they align with your risk tolerance.',
      type: 'alert',
      priority: 'medium',
      action: 'Review Holdings'
    }
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">AI Recommendations</h3>
        <div className="text-sm text-muted-foreground">Personalized Insights</div>
      </div>
      
      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <RecommendationCard key={index} {...rec} />
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <button className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-colors">
          View All Recommendations →
        </button>
      </div>
    </Card>
  );
}
