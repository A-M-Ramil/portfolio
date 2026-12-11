import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Services | Ramil",
  description: "Hmm.. I have some skills",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Only the root app/layout.tsx may render <html>/<body>. Nesting them broke
  // in-site navigation ("Failed to execute removeChild"), so this layout now
  // just passes the page through. Old return:
  //     <html lang="en" className="!no-scrollbar scroll-smooth ">
  //       <body className={inter.className}>{children}</body>
  //     </html>
  return <>{children}</>;
}
