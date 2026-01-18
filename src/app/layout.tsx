import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/components/providers/redux-provider";
import { AuthGuard } from "@/components/providers/auth-guard";
import { AdminGuard } from "@/components/providers/admin-guard";
import { Toaster } from "sonner";
import { DashboardHeader } from "@/modules/dashboard/components/DashboardHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ITMC COURSES - Free Online Learning Platform",
  description: "Discover and learn from our collection of free online courses. Enhance your skills and knowledge with our comprehensive learning resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  var key = 'theme';
  var el = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var dark = saved ? saved === 'dark' : systemDark;
  el.classList.toggle('dark', dark);
})()`,
          }}
        />
      </head>
      <body className="antialiased">
        <ReduxProvider>
          <AuthGuard>
            <AdminGuard>
              <DashboardHeader />
              {children}
            </AdminGuard>
          </AuthGuard>
        </ReduxProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
