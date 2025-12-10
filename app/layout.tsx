import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '石巻市財政みえる化ダッシュボード',
  description: '石巻市の財政状況をわかりやすく可視化したダッシュボード',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-gray-50">
        <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-bold">石巻市財政みえる化ダッシュボード</h1>
            <p className="text-blue-100 mt-2">Ishinomaki City Financial Visualization Dashboard</p>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">{children}</main>
        <footer className="bg-gray-800 text-gray-300 mt-12">
          <div className="container mx-auto px-4 py-6">
            <p className="text-center text-sm">
              © 2023 石巻市 Ishinomaki City | データは参考値です。実際の財政データは石巻市公式サイトをご確認ください。
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
