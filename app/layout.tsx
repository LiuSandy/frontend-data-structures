import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: '前端数据结构模板',
  description: '现代 Web 开发必会的 12 个核心数据结构模板。',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="zh">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
