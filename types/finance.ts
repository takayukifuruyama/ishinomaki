// 財政データの型定義

export interface BudgetItem {
  category: string;
  amount: number;
  percentage: number;
  color?: string;
}

export interface RevenueData {
  year: number;
  items: BudgetItem[];
  total: number;
}

export interface ExpenditureData {
  year: number;
  items: BudgetItem[];
  total: number;
}

export interface FinancialIndicator {
  name: string;
  value: number;
  unit: string;
  description: string;
  trend?: 'up' | 'down' | 'stable';
  benchmark?: number;
}

export interface YearlyComparison {
  year: number;
  revenue: number;
  expenditure: number;
  balance: number;
}

export interface FinancialData {
  fiscalYear: number;
  population: number;
  revenue: RevenueData;
  expenditure: ExpenditureData;
  indicators: FinancialIndicator[];
  yearlyComparison: YearlyComparison[];
}
