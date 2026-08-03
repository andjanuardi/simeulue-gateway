import type { Booking, ItineraryData } from "../types";

const PREFIX = "smg:";

const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));

async function read<T>(key: string, fallback: T): Promise<T> {
  await delay();
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

async function write(key: string, value: unknown): Promise<void> {
  await delay();
  localStorage.setItem(PREFIX + key, JSON.stringify(value));
}

export const localDb = {
  readFavorites: () => read<number[]>("favorites", []),
  writeFavorites: (ids: number[]) => write("favorites", ids),

  readBookings: () => read<Booking[]>("bookings", []),
  writeBookings: (bookings: Booking[]) => write("bookings", bookings),

  readItinerary: () => read<ItineraryData | null>("itinerary", null),
  writeItinerary: (data: ItineraryData) => write("itinerary", data),
};
