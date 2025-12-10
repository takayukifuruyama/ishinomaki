# 石巻市財政みえる化ダッシュボード

Ishinomaki City Financial Visualization Dashboard

石巻市の財政状況をわかりやすく可視化したウェブダッシュボードです。

## 特徴

- 📊 **歳入・歳出の可視化**: 円グラフで財政の内訳を一目で理解
- 📈 **年度別推移**: 過去5年間の財政推移をグラフで表示
- 💡 **わかりやすい解説**: 家計に例えた説明で市民にもわかりやすく
- 📱 **レスポンシブデザイン**: PC、タブレット、スマートフォンに対応
- 🎨 **モダンなUI**: Tailwind CSSを使用した見やすいデザイン
- ⚡ **高速表示**: Next.js 14 + React 18による最適化

## 主要機能

### 1. 財政サマリーカード
- 対象年度
- 歳入総額（市民一人あたりの金額も表示）
- 歳出総額（市民一人あたりの金額も表示）
- 収支差額と人口

### 2. 家計に例えた説明
市民にとって身近な家計に例えて、財政をわかりやすく説明

### 3. 歳入・歳出の円グラフ
- 市税、地方交付税、国庫支出金などの内訳
- 民生費、土木費、教育費などの内訳
- インタラクティブなツールチップで詳細表示

### 4. 年度別推移グラフ
過去5年間の歳入・歳出・収支の推移を折れ線グラフで表示

### 5. 主要財政指標
- 財政力指数
- 経常収支比率
- 実質公債費比率
- 将来負担比率

### 6. 用語説明
財政用語をわかりやすく解説

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **UIライブラリ**: React 18
- **スタイリング**: Tailwind CSS
- **チャートライブラリ**: Recharts
- **ビルドツール**: Next.js built-in

## セットアップ

### 必要要件

- Node.js 18.0 以上
- npm または yarn

### インストール

```bash
# 依存パッケージのインストール
npm install

# または
yarn install
```

### 開発サーバーの起動

```bash
npm run dev

# または
yarn dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### ビルド

```bash
npm run build

# または
yarn build
```

### 本番環境での起動

```bash
npm run start

# または
yarn start
```

## データの更新方法

財政データは `data/sampleData.ts` ファイルで管理されています。

### データ更新手順

1. `data/sampleData.ts` を開く
2. `ishinomakiFinanceData` オブジェクトの値を更新
3. 以下の項目を適宜変更:
   - `fiscalYear`: 対象年度
   - `population`: 人口
   - `revenue`: 歳入データ
   - `expenditure`: 歳出データ
   - `indicators`: 財政指標
   - `yearlyComparison`: 年度別推移データ

### データ例

```typescript
export const ishinomakiFinanceData: FinancialData = {
  fiscalYear: 2023,
  population: 140000,
  revenue: {
    year: 2023,
    total: 85000000000,
    items: [
      { category: '市税', amount: 18700000000, percentage: 22.0, color: '#0066CC' },
      // ...
    ],
  },
  // ...
};
```

## カスタマイズ

### カラーテーマの変更

`tailwind.config.ts` で色を変更できます:

```typescript
colors: {
  ishinomaki: {
    primary: '#0066CC',
    secondary: '#00A0E9',
    // ...
  }
}
```

### コンポーネントの追加

新しいグラフやコンポーネントは `components/` ディレクトリに追加してください。

## プロジェクト構成

```
ishinomaki/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # メインページ
│   └── globals.css        # グローバルスタイル
├── components/             # Reactコンポーネント
│   ├── BudgetPieChart.tsx
│   ├── YearlyComparisonChart.tsx
│   ├── FinancialIndicators.tsx
│   └── SummaryCards.tsx
├── data/                   # データファイル
│   └── sampleData.ts
├── types/                  # TypeScript型定義
│   └── finance.ts
├── public/                 # 静的ファイル
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## データソース

このダッシュボードで使用されているデータはサンプルデータです。
実際の石巻市の財政データは以下から入手してください:

- [石巻市公式サイト](https://www.city.ishinomaki.lg.jp/)
- [石巻市財政情報](https://www.city.ishinomaki.lg.jp/)（財政課）
- 総務省「地方財政状況調査」

## ライセンス

MIT License

## お問い合わせ

石巻市役所 財政課

## 今後の拡張予定

- [ ] 他の自治体との比較機能
- [ ] PDFエクスポート機能
- [ ] データのCSV/Excelエクスポート
- [ ] 多言語対応（英語、中国語など）
- [ ] 過去10年間のデータ表示
- [ ] 予算と決算の比較機能
- [ ] モバイルアプリ版

## 参考

このダッシュボードは横浜市財政みえる化ダッシュボードを参考に作成されました。

---

**Note**: データは参考値です。正確な財政情報は石巻市公式サイトをご確認ください。
