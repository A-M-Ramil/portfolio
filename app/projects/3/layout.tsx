import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Projects | ChainProof ",
  description:
    "ChainProof is a decentralized identity ledger that verifies and stores personal records on the Ethereum blockchain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Only the root app/layout.tsx may render <html>/<body>. Nesting them broke
  // in-site navigation ("Failed to execute removeChild"), so this layout now
  // just passes the page through. Old return:
  //     <html lang="en" className="!no-scrollbar ">
  //       <body className={inter.className}>{children}</body>
  //     </html>
  return <>{children}</>;
}
