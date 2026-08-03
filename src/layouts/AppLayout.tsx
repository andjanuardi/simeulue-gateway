import { useEffect } from "react";
import { Outlet, useLocation } from "@tanstack/react-router";
import { useAppStore } from "../core/stores/useAppStore";
import Splash from "./components/Splash";
import StatusBar from "./components/StatusBar";
import BottomNav from "./components/BottomNav";
import Toast from "./components/Toast";
import DetailModal from "./components/DetailModal";
import WeatherModal from "../features/beranda/components/WeatherModal";
import BookingModal from "../features/layanan/components/BookingModal";
import EmgActionModal from "../features/darurat/components/EmgActionModal";
import TripModal from "../features/perjalanan/components/TripModal";

export default function AppLayout() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const closePinSheet = useAppStore((s) => s.closePinSheet);
  const closeModal = useAppStore((s) => s.closeModal);

  useEffect(() => {
    window.scrollTo(0, 0);
    closePinSheet();
    closeModal();
  }, [pathname, closePinSheet, closeModal]);

  return (
    <>
      <Splash />
      <StatusBar />
      <div id="app-main">
        <Outlet />
      </div>
      <DetailModal />
      <WeatherModal />
      <BookingModal />
      <EmgActionModal />
      <TripModal />
      <BottomNav />
      <Toast />
    </>
  );
}
