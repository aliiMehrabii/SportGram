import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import NavBar from "@/components/layout/NavBar";
import { ThemeProvider } from "next-themes";
import { auth } from "@/auth";
import { SessionProvider } from "next-auth/react";
import { EdgeStoreProvider } from "@/lib/edgestore";
import { Toaster } from 'react-hot-toast'
import { SocketContextProvider } from "@/context/SocketContext";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  weight: ['400', '700', '900'],
});

export const metadata: Metadata = {
  title: "اسپورت گرام | تازه‌های دنیای ورزش",
  description: "مرجع تخصصی اخبار، مقالات و تحلیل‌های ورزشی",
  icons: { icon: '/logo.svg' }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const session = await auth()

  return (
    <EdgeStoreProvider>
      <SessionProvider session={session}>
        <SocketContextProvider>
          <html lang="fa" dir="rtl" suppressHydrationWarning>
            <body
              className={cn(
                'antialiased flex flex-col min-h-screen px-2',
                vazirmatn.variable
              )}
              style={{ fontFamily: 'var(--font-vazirmatn), system-ui, sans-serif' }}
            >
              <Toaster
                position="bottom-center"
                toastOptions={{
                  style: {
                    background: "rgb(51 65 85)",
                    color: "#fff"
                  }
                }}
              />
              <ThemeProvider attribute='class' defaultTheme="system" enableSystem disableTransitionOnChange>
                <NavBar />
                <main className="flex-grow">
                  {children}
                </main>
                <footer className="text-center py-4 text-sm text-gray-500 border-t mt-8">
                  © ۱۴۰۵ - تمامی حقوق محفوظ است | اسپورت گرام
                </footer>
              </ThemeProvider>
            </body>
          </html>
        </SocketContextProvider>
      </SessionProvider>
    </EdgeStoreProvider>
  );
}