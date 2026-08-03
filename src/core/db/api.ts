import type { Booking, ItineraryData } from "../types";
import { localDb } from "./localDb";

export async function fetchFavorites(): Promise<number[]> {
  return localDb.readFavorites();
}

export async function toggleFavorite(id: number): Promise<number[]> {
  const favorites = await localDb.readFavorites();
  const next = favorites.includes(id)
    ? favorites.filter((f) => f !== id)
    : [...favorites, id];
  await localDb.writeFavorites(next);
  return next;
}

export async function fetchBookings(): Promise<Booking[]> {
  return localDb.readBookings();
}

export async function createBooking(
  input: Omit<Booking, "id" | "createdAt">,
): Promise<Booking> {
  const bookings = await localDb.readBookings();
  const booking: Booking = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  await localDb.writeBookings([...bookings, booking]);
  return booking;
}

export async function fetchItinerary(): Promise<ItineraryData | null> {
  return localDb.readItinerary();
}

export async function saveItinerary(data: ItineraryData): Promise<ItineraryData> {
  await localDb.writeItinerary(data);
  return data;
}
