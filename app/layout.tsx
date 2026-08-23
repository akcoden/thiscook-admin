import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "thiscook 관리자",
  description: "thiscook 관리자 페이지"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
