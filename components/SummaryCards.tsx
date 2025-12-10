'use client';

import { formatCurrency, perCapita } from '@/data/sampleData';

interface SummaryCardsProps {
  fiscalYear: number;
  population: number;
  totalRevenue: number;
  totalExpenditure: number;
}

export default function SummaryCards({
  fiscalYear,
  population,
  totalRevenue,
  totalExpenditure,
}: SummaryCardsProps) {
  const balance = totalRevenue - totalExpenditure;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
        <h3 className="text-sm font-medium opacity-90 mb-2">対象年度</h3>
        <p className="text-3xl font-bold">{fiscalYear}年度</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6">
        <h3 className="text-sm font-medium opacity-90 mb-2">歳入総額</h3>
        <p className="text-2xl font-bold">{formatCurrency(totalRevenue)}</p>
        <p className="text-xs opacity-90 mt-1">
          市民一人あたり: {perCapita(totalRevenue, population)}
        </p>
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg shadow-lg p-6">
        <h3 className="text-sm font-medium opacity-90 mb-2">歳出総額</h3>
        <p className="text-2xl font-bold">{formatCurrency(totalExpenditure)}</p>
        <p className="text-xs opacity-90 mt-1">
          市民一人あたり: {perCapita(totalExpenditure, population)}
        </p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6">
        <h3 className="text-sm font-medium opacity-90 mb-2">収支差額</h3>
        <p className="text-2xl font-bold">{formatCurrency(balance)}</p>
        <p className="text-xs opacity-90 mt-1">人口: {population.toLocaleString()}人</p>
      </div>
    </div>
  );
}
