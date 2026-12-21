import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "../../../components/Sidebar";
import StoreProvider from "../../../components/StoreProvider";
import Auth from "../../../components/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <body className="min-h-full flex flex-col">
        <StoreProvider>
          <Auth />
          <Sidebar />
          {children}
        </StoreProvider>
      </body>
    </div>
  );
}
