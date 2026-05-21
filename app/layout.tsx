import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ReBody 健康経営サポートシステム',
  description: '健康経営優良法人認定の取得をサポートするシステム',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
