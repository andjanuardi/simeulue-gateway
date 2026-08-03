export type Lang = "id" | "en";

export type Currency = "IDR" | "USD";

export type BiText = { en: string; id: string };

export type LocType = "tourism" | "accommodation" | "culinary" | "service";

export interface Location {
  id: number;
  lat: number;
  lng: number;
  type: LocType;
  name: BiText;
  desc: BiText;
  img: string;
  phone: string;
  price?: number;
}

export interface PublicService {
  id: string;
  type: "public";
  name: BiText;
  desc: BiText;
  img: string;
  phone: string;
  lat: number;
  lng: number;
  icon: string;
  color: string;
}

export type EmgKey = "hospital" | "police" | "fire" | "rescue";

export interface ItineraryItem {
  time: string;
  title: BiText;
  desc: BiText;
  icon: string;
  cost: number;
  color: string;
  locId: number | null;
}

export type ItineraryData = Record<number, ItineraryItem[]>;

export type NavStep = {
  icon: string;
  color: string;
  text: BiText;
  dist: string;
};

export interface Booking {
  id: string;
  type: string;
  itemName: string;
  name: string;
  date: string;
  guests: string;
  phone: string;
  notes: string;
  createdAt: number;
}

export type PinSheetLoc = Pick<
  Location,
  "id" | "lat" | "lng" | "type" | "name" | "desc" | "img" | "phone"
>;

export interface BookingItem {
  id: number | string;
  type: string;
  name: BiText;
  desc: BiText;
  img: string;
  phone?: string;
  price?: number;
}
