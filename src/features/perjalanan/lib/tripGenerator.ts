import { locations } from "../../../core/data/locations";
import { budgets } from "../data/itinerary";
import type { ItineraryData } from "../../../core/types";

export interface TripInput {
  interests: string[];
  days: number;
  budgetId: string;
}

export function generateSmartTrip({ interests, days, budgetId }: TripInput): ItineraryData {
  const budget = budgets.find((b) => b.id === budgetId) ?? budgets[1];
  const trip: ItineraryData = {};
  let pool: typeof locations = [];

  if (interests.includes("tourism") || interests.includes("nature")) {
    pool = pool.concat(locations.filter((l) => l.type === "tourism"));
  }
  if (interests.includes("culinary")) {
    pool = pool.concat(locations.filter((l) => l.type === "culinary"));
  }
  const usedPool =
    pool.length > 0
      ? pool
      : locations.filter((l) => l.type === "tourism" || l.type === "culinary");
  const mealCost = budget.maxMeal;
  const stayLoc =
    locations.find((l) => l.type === "accommodation") ?? locations[0];
  const culLocs = locations.filter((l) => l.type === "culinary");

  for (let d = 1; d <= days; d++) {
    const items = [];
    items.push({
      time: d === 1 ? "09:00" : 6 + d + "0:00",
      title:
        d === 1
          ? { en: "Arrive at Bandara Lasikin", id: "Tiba di Bandara Lasikin" }
          : { en: "Breakfast", id: "Sarapan" },
      desc:
        d === 1
          ? { en: "Welcome to Simeulue!", id: "Selamat datang di Simeulue!" }
          : { en: "Start your day right", id: "Mulai hari dengan baik" },
      icon: d === 1 ? "fa-plane-arrival" : "fa-mug-hot",
      cost: d === 1 ? 0 : Math.round(mealCost * 0.4),
      color: d === 1 ? "#6495ED" : "#FF8C42",
      locId: d === 1 ? 35 : null,
    });
    items.push({
      time: d === 1 ? "10:30" : "08:30",
      title: { en: "Check in at Accommodation", id: "Check in Penginapan" },
      desc: { en: "Settle in and get ready.", id: "Bersiap dan istirahat." },
      icon: "fa-car",
      cost: budget.maxStay,
      color: "#6495ED",
      locId: stayLoc.id,
    });
    const mornAct = usedPool[(d - 1) % usedPool.length];
    if (mornAct) {
      items.push({
        time: "12:00",
        title: {
          en: "Visit " + mornAct.name.en,
          id: "Kunjungi " + (mornAct.name.id || mornAct.name.en),
        },
        desc: {
          en: mornAct.desc.en,
          id: mornAct.desc.id || mornAct.desc.en,
        },
        icon: mornAct.type === "culinary" ? "fa-utensils" : "fa-umbrella-beach",
        cost: mornAct.type === "culinary" ? Math.round(mealCost * 0.7) : 0,
        color: "#40E0D0",
        locId: mornAct.id,
      });
    }
    items.push({
      time: "13:00",
      title: { en: "Lunch at Local Warung", id: "Makan Siang Warung Lokal" },
      desc: {
        en: "Authentic Simeulue cuisine.",
        id: "Masakan Simeulue otentik.",
      },
      icon: "fa-utensils",
      cost: Math.round(mealCost * 0.8),
      color: "#FF8C42",
      locId: culLocs[d % culLocs.length]
        ? culLocs[d % culLocs.length].id
        : null,
    });
    const aftAct = usedPool[(d + 1) % usedPool.length];
    if (aftAct && aftAct.id !== (mornAct ? mornAct.id : 0)) {
      items.push({
        time: "15:00",
        title: {
          en: "Explore " + aftAct.name.en,
          id: "Jelajahi " + (aftAct.name.id || aftAct.name.en),
        },
        desc: {
          en: aftAct.desc.en,
          id: aftAct.desc.id || aftAct.desc.en,
        },
        icon: "fa-camera",
        cost: 0,
        color: "#2ECC71",
        locId: aftAct.id,
      });
    }
    items.push({
      time: "19:00",
      title: { en: "Dinner", id: "Makan Malam" },
      desc: {
        en: "Fresh seafood and local dishes.",
        id: "Makanan laut segar dan masakan lokal.",
      },
      icon: "fa-bowl-food",
      cost: Math.round(mealCost),
      color: "#FF8C42",
      locId: culLocs[(d + 2) % culLocs.length]
        ? culLocs[(d + 2) % culLocs.length].id
        : null,
    });
    if (d === days) {
      items.push({
        time: "14:30",
        title: { en: "Airport Transfer", id: "Transfer Bandara" },
        desc: { en: "Drive to Bandara Lasikin.", id: "Berkendara ke Bandara Lasikin." },
        icon: "fa-car",
        cost: 150000,
        color: "#6495ED",
        locId: 35,
      });
      items.push({
        time: "16:00",
        title: { en: "Depart Simeulue", id: "Berangkat dari Simeulue" },
        desc: {
          en: "Safe travels! Terima kasih!",
          id: "Selamat jalan! Terima kasih!",
        },
        icon: "fa-plane-departure",
        cost: 0,
        color: "#6495ED",
        locId: 35,
      });
    }
    trip[d] = items;
  }
  return trip;
}
