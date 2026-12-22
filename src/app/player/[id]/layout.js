
import Audioplayer from "@/components/audioplayer";
import Sidebar from "../../../components/Sidebar";
import StoreProvider from "../../../components/StoreProvider";
import Auth from "../../../components/auth";


export default function PlayerLayout({ children }) {
  return (
    <StoreProvider>
      <div className="min-h-full flex flex-col">
        <Sidebar className="md:h-[calc(100vh-80px)] h-[calc(100vh-160px)]"/>
        {children}
        <Audioplayer />
        <Auth />
      </div>
    </StoreProvider>
  );
}

