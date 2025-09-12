import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

import { TelegramBackButton } from "@/shared/lib/telegramBackButton";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/shared/api/client";
import { TelegramGuard } from "@/shared/guard/isTelegramGuard";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tg mini app template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} flex flex-col min-h-screen p-[10px] pb-[20px] overflow-y-auto`}
      >
        <QueryClientProvider client={queryClient}>
          <TelegramGuard>
            <TelegramBackButton />
            {children}
          </TelegramGuard>
        </QueryClientProvider>
      </body>
    </html>
  );
}
