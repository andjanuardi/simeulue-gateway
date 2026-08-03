import type { BiText, LocType, NavStep } from "../types";
import { useSettings } from "../i18n";

export const USER_LAT = 2.483;
export const USER_LNG = 96.382;

export function fmtCurr(amount: number, currency: string): string {
  if (currency === "USD") return "$" + (amount / 15500).toFixed(2);
  return "IDR " + amount.toLocaleString("id-ID");
}

export function haversine(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

export function locN(l: { name: BiText }): string {
  const { lang } = useSettings.getState();
  return l.name[lang] || l.name.en;
}

export function locD(l: { desc: BiText }): string {
  const { lang } = useSettings.getState();
  return l.desc[lang] || l.desc.en;
}

export function biText(b: BiText): string {
  const { lang } = useSettings.getState();
  return b[lang] || b.en;
}

export const TYPE_ICONS: Record<LocType, string> = {
  tourism: "fa-umbrella-beach",
  accommodation: "fa-bed",
  culinary: "fa-utensils",
  service: "fa-building-columns",
};

export const TYPE_COLORS: Record<LocType, string> = {
  tourism: "#40E0D0",
  accommodation: "#6495ED",
  culinary: "#FF8C42",
  service: "#9B59B6",
};

export function distFromUser(lat: number, lng: number): string {
  return haversine(USER_LAT, USER_LNG, lat, lng).toFixed(1) + " km";
}

export function genRoutePts(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): [number, number][] {
  const pts: [number, number][] = [];
  const n = 8;
  for (let i = 0; i <= n; i++) {
    const f = i / n;
    const la = lat1 + (lat2 - lat1) * f;
    const lo = lng1 + (lng2 - lng1) * f;
    const o = Math.sin(f * Math.PI) * 0.012 * (1 + Math.random() * 0.4);
    pts.push([la + o * Math.cos(f * 5), lo + o * Math.sin(f * 5)]);
  }
  return pts;
}

export function genNavSteps(loc: {
  name: BiText;
  lat: number;
  lng: number;
}, dist: number): NavStep[] {
  const lang = useSettings.getState().lang;
  const sW = loc.lng < USER_LNG;
  const sS = loc.lat < USER_LAT;
  const dL = sS
    ? lang === "id"
      ? "Selatan"
      : "South"
    : lang === "id"
      ? "Utara"
      : "North";
  const dO = sW
    ? lang === "id"
      ? "Barat"
      : "West"
    : lang === "id"
      ? "Timur"
      : "East";
  return [
    {
      icon: "fa-location-dot",
      color: "#40E0D0",
      text: {
        en: "Head " + dL + "-" + dO + " on Jalan Utama",
        id: "Menuju " + dL + "-" + dO + " di Jalan Utama",
      },
      dist: (dist * 0.15).toFixed(1) + " km",
    },
    {
      icon: "fa-diamond-turn-right",
      color: "#6495ED",
      text: {
        en: "Turn toward coastal road",
        id: "Belok ke arah jalan pesisir",
      },
      dist: (dist * 0.6).toFixed(1) + " km",
    },
    {
      icon: "fa-flag-checkered",
      color: "#FFC107",
      text: {
        en: "Arrive at " + loc.name.en,
        id: "Tiba di " + (loc.name.id || loc.name.en),
      },
      dist: (dist * 0.25).toFixed(1) + " km",
    },
  ];
}

export function etaStr(distKm: number): string {
  const etaMin = Math.round((distKm / 35) * 60);
  return etaMin < 60
    ? etaMin + " min"
    : Math.floor(etaMin / 60) + "h " + (etaMin % 60) + "m";
}
