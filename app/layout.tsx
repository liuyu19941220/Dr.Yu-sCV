import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "刘誉医生 | 注射美容与整形外科",
  description: "刘誉医生个人简介页面，展示整形外科背景、注射美容专长、核心优势与联系方式。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
