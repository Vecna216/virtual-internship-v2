import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreProvider from "../components/StoreProvider";
import Auth from "../components/auth";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Summarist",
  description: "Great summaries for busy people",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang='en'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className='min-h-full flex flex-col'>
        <StoreProvider>
          {children}
          <Auth />
        </StoreProvider>
      </body>
    </html>
  );
}