import { create } from "zustand";
import type L from "leaflet";
import type { BookingItem, EmgKey, LocType, PinSheetLoc } from "../types";

export type SvcTab = "transport" | "stay" | "food" | "public";

export type ModalState =
  | { kind: "none" }
  | { kind: "detail"; title: string; content: React.ReactNode }
  | { kind: "weather" }
  | { kind: "booking"; svcType: string; item: BookingItem }
  | { kind: "emg"; type: EmgKey }
  | { kind: "trip"; mode?: "recommend" | "create" };

interface AppState {
  filter: "all" | LocType;
  currentDay: number;
  svcTab: SvcTab;
  selectedPin: PinSheetLoc | null;
  pinSheetOpen: boolean;
  navOpen: boolean;
  modal: ModalState;
  map: L.Map | null;
  navMap: L.Map | null;

  setFilter: (f: "all" | LocType) => void;
  setCurrentDay: (d: number) => void;
  setSvcTab: (t: SvcTab) => void;
  openPinSheet: (loc: PinSheetLoc) => void;
  closePinSheet: () => void;
  openNav: () => void;
  closeNav: () => void;
  openModal: (m: ModalState) => void;
  closeModal: () => void;
  setMap: (m: L.Map | null) => void;
  setNavMap: (m: L.Map | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  filter: "all",
  currentDay: 1,
  svcTab: "transport",
  selectedPin: null,
  pinSheetOpen: false,
  navOpen: false,
  modal: { kind: "none" },
  map: null,
  navMap: null,

  setFilter: (filter) => set({ filter }),
  setCurrentDay: (currentDay) => set({ currentDay }),
  setSvcTab: (svcTab) => set({ svcTab }),
  openPinSheet: (selectedPin) => set({ selectedPin, pinSheetOpen: true }),
  closePinSheet: () => set({ pinSheetOpen: false }),
  openNav: () => set({ navOpen: true }),
  closeNav: () => set({ navOpen: false }),
  openModal: (modal) => set({ modal }),
  closeModal: () => set({ modal: { kind: "none" } }),
  setMap: (map) => set({ map }),
  setNavMap: (navMap) => set({ navMap }),
}));
