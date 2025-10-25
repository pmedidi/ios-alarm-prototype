import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "./AppProvider";

export const metadata: Metadata = {
  title: "iOS Alarm Prototype - HCI Study",
  description: "Prototype demonstrating iOS Clock alarm flow variants for HCI research",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
