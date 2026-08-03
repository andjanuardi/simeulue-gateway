import { create } from "zustand";

interface ToastState {
  message: string;
  toastId: number;
  showToast: (message: string) => void;
}

let timer: ReturnType<typeof setTimeout> | null = null;

export const useToast = create<ToastState>((set) => ({
  message: "",
  toastId: 0,
  showToast: (message) => {
    if (timer) clearTimeout(timer);
    set((s) => ({ message, toastId: s.toastId + 1 }));
    timer = setTimeout(() => set({ message: "" }), 2500);
  },
}));
