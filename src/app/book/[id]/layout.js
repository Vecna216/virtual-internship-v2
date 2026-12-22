import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "../../../components/Sidebar";
import StoreProvider from "../../../components/StoreProvider";
import Auth from "../../../components/auth";


export default function BookDetailsLayout({ children }) {
  return (
    <StoreProvider>
      <div className="min-h-full flex flex-col">
        <Sidebar />
        {children}
        <Auth />
      </div>
    </StoreProvider>
  );
}