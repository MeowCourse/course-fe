import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/components/providers/redux-provider";
import { AuthGuard } from "@/components/providers/auth-guard";
import { AdminGuard } from "@/components/providers/admin-guard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MeowCourse - Free Online Learning Platform",
  description: "Discover and learn from our collection of free online courses. Enhance your skills and knowledge with our comprehensive learning resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <ReduxProvider>
          <AuthGuard>
            <AdminGuard>
              {children}
            </AdminGuard>
          </AuthGuard>
        </ReduxProvider>
      </body>
    </html>
  );
}
