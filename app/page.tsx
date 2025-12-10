import BudgetPieChart from '@/components/BudgetPieChart';
import YearlyComparisonChart from '@/components/YearlyComparisonChart';
import FinancialIndicators from '@/components/FinancialIndicators';
import SummaryCards from '@/components/SummaryCards';
import { ishinomakiFinanceData } from '@/data/sampleData';

export default function Home() {
  const data = ishinomakiFinanceData;

  return (
    <div className="space-y-8">
      {/* 概要カード */}
      <SummaryCards
        fiscalYear={data.fiscalYear}
        population={data.population}
        totalRevenue={data.revenue.total}
        totalExpenditure={data.expenditure.total}
      />

      {/* わかりやすい説明セクション */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h2 className="text-xl font-bold text-blue-900 mb-3">💡 財政を家計に例えると</h2>
        <div className="text-gray-700 space-y-2">
          <p>
            石巻市の財政を月収40万円の家計に例えると...
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>月収（歳入）: 40万円</li>
            <li>うち給料（市税）: 8.8万円（22%）</li>
            <li>うち親からの仕送り（地方交付税）: 12万円（30%）</li>
            <li>月の支出（歳出）: 39万円</li>
            <li>うち福祉・医療費（民生費）: 14万円（36%）</li>
            <li>うちローン返済（公債費）: 4.7万円（12%）</li>
            <li>貯金（収支差額）: 1万円</li>
          </ul>
        </div>
      </div>

      {/* グラフセクション */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BudgetPieChart data={data.revenue.items} title={`歳入内訳（${data.fiscalYear}年度）`} />
        <BudgetPieChart
          data={data.expenditure.items}
          title={`歳出内訳（${data.fiscalYear}年度）`}
        />
      </div>

      {/* 年度別推移 */}
      <YearlyComparisonChart data={data.yearlyComparison} />

      {/* 財政指標 */}
      <FinancialIndicators indicators={data.indicators} />

      {/* 説明セクション */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">用語説明</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="font-bold text-gray-800 mb-2">歳入</h3>
            <p className="text-sm text-gray-600">
              市の収入のこと。市税、地方交付税、国庫支出金などがあります。
            </p>
          </div>
          <div className="border-l-4 border-orange-500 pl-4">
            <h3 className="font-bold text-gray-800 mb-2">歳出</h3>
            <p className="text-sm text-gray-600">
              市の支出のこと。福祉、教育、土木、公債費などに使われます。
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <h3 className="font-bold text-gray-800 mb-2">市税</h3>
            <p className="text-sm text-gray-600">
              市民税、固定資産税、都市計画税など、市が独自に徴収する税金です。
            </p>
          </div>
          <div className="border-l-4 border-purple-500 pl-4">
            <h3 className="font-bold text-gray-800 mb-2">地方交付税</h3>
            <p className="text-sm text-gray-600">
              国から地方自治体に配分される財源で、財政力の格差を調整する役割があります。
            </p>
          </div>
          <div className="border-l-4 border-red-500 pl-4">
            <h3 className="font-bold text-gray-800 mb-2">民生費</h3>
            <p className="text-sm text-gray-600">
              福祉・医療に関する支出。高齢者福祉、児童福祉、生活保護などが含まれます。
            </p>
          </div>
          <div className="border-l-4 border-yellow-500 pl-4">
            <h3 className="font-bold text-gray-800 mb-2">公債費</h3>
            <p className="text-sm text-gray-600">
              過去に借りたお金（市債）の返済に充てる支出です。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
