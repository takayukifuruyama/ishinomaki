import { FinancialData } from '@/types/finance';

// 石巻市の財政データ（サンプル）
// 実際のデータは石巻市の公開データに基づいて更新してください

export const ishinomakiFinanceData: FinancialData = {
  fiscalYear: 2023,
  population: 140000, // 石巻市の人口（概算）

  revenue: {
    year: 2023,
    total: 85000000000, // 850億円
    items: [
      { category: '市税', amount: 18700000000, percentage: 22.0, color: '#0066CC' },
      { category: '地方交付税', amount: 25500000000, percentage: 30.0, color: '#00A0E9' },
      { category: '国庫支出金', amount: 17000000000, percentage: 20.0, color: '#52C41A' },
      { category: '県支出金', amount: 8500000000, percentage: 10.0, color: '#FAAD14' },
      { category: '市債', amount: 8500000000, percentage: 10.0, color: '#FF6B35' },
      { category: 'その他', amount: 6800000000, percentage: 8.0, color: '#9B9B9B' },
    ],
  },

  expenditure: {
    year: 2023,
    total: 83000000000, // 830億円
    items: [
      { category: '民生費', amount: 29880000000, percentage: 36.0, color: '#0066CC' },
      { category: '土木費', amount: 14940000000, percentage: 18.0, color: '#00A0E9' },
      { category: '教育費', amount: 12450000000, percentage: 15.0, color: '#52C41A' },
      { category: '公債費', amount: 9960000000, percentage: 12.0, color: '#FF6B35' },
      { category: '総務費', amount: 8300000000, percentage: 10.0, color: '#FAAD14' },
      { category: '衛生費', amount: 4980000000, percentage: 6.0, color: '#722ED1' },
      { category: 'その他', amount: 2490000000, percentage: 3.0, color: '#9B9B9B' },
    ],
  },

  indicators: [
    {
      name: '財政力指数',
      value: 0.45,
      unit: '',
      description: '地方公共団体の財政力を示す指数（1.0に近いほど財源に余裕がある）',
      trend: 'stable',
      benchmark: 1.0,
    },
    {
      name: '経常収支比率',
      value: 92.5,
      unit: '%',
      description: '財政構造の弾力性を示す指標（低いほど余裕がある）',
      trend: 'up',
      benchmark: 80.0,
    },
    {
      name: '実質公債費比率',
      value: 8.2,
      unit: '%',
      description: '借入金返済の負担を示す指標（低いほど良い）',
      trend: 'down',
      benchmark: 18.0,
    },
    {
      name: '将来負担比率',
      value: 65.3,
      unit: '%',
      description: '将来負担すべき実質的な負債の大きさを示す指標',
      trend: 'down',
      benchmark: 350.0,
    },
  ],

  yearlyComparison: [
    { year: 2019, revenue: 80000000000, expenditure: 78500000000, balance: 1500000000 },
    { year: 2020, revenue: 82000000000, expenditure: 80000000000, balance: 2000000000 },
    { year: 2021, revenue: 83500000000, expenditure: 81500000000, balance: 2000000000 },
    { year: 2022, revenue: 84000000000, expenditure: 82000000000, balance: 2000000000 },
    { year: 2023, revenue: 85000000000, expenditure: 83000000000, balance: 2000000000 },
  ],
};

// 金額を読みやすい形式に変換するヘルパー関数
export function formatCurrency(amount: number): string {
  if (amount >= 100000000) {
    return `${(amount / 100000000).toFixed(1)}億円`;
  } else if (amount >= 10000) {
    return `${(amount / 10000).toFixed(1)}万円`;
  }
  return `${amount.toLocaleString()}円`;
}

// 市民一人あたりの金額を計算
export function perCapita(amount: number, population: number): string {
  const perPerson = Math.round(amount / population);
  return `${perPerson.toLocaleString()}円`;
}
