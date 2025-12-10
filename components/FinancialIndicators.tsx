'use client';

import { FinancialIndicator } from '@/types/finance';

interface FinancialIndicatorsProps {
  indicators: FinancialIndicator[];
}

export default function FinancialIndicators({ indicators }: FinancialIndicatorsProps) {
  const getTrendIcon = (trend?: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <span className="text-red-500">↑</span>;
      case 'down':
        return <span className="text-green-500">↓</span>;
      case 'stable':
        return <span className="text-gray-500">→</span>;
      default:
        return null;
    }
  };

  const getStatusColor = (indicator: FinancialIndicator) => {
    if (!indicator.benchmark) return 'bg-gray-100';

    // 各指標の良し悪しの判定ロジック
    if (indicator.name === '財政力指数') {
      return indicator.value >= indicator.benchmark ? 'bg-green-100' : 'bg-yellow-100';
    } else {
      return indicator.value <= indicator.benchmark ? 'bg-green-100' : 'bg-yellow-100';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">主要財政指標</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {indicators.map((indicator, index) => (
          <div
            key={index}
            className={`${getStatusColor(indicator)} rounded-lg p-4 border border-gray-200`}
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold text-gray-800">{indicator.name}</h4>
              {getTrendIcon(indicator.trend)}
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">
              {indicator.value}
              {indicator.unit}
            </div>
            <p className="text-sm text-gray-600">{indicator.description}</p>
            {indicator.benchmark && (
              <p className="text-xs text-gray-500 mt-2">
                基準値: {indicator.benchmark}
                {indicator.unit}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
