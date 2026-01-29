import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/components/providers/redux-provider";
import { AuthGuard } from "@/components/providers/auth-guard";
import { AdminGuard } from "@/components/providers/admin-guard";
import { Toaster } from "sonner";
import { DashboardHeader } from "@/modules/dashboard/components/DashboardHeader";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ITMC COURSES - Free Online Learning Platform",
  description: "Discover and learn from our collection of free online courses. Enhance your skills and knowledge with our comprehensive learning resources.",
  icons: {
    icon: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plusJakartaSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/logo.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/logo.jpg" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  var el = document.documentElement;
  el.classList.remove('dark');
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
