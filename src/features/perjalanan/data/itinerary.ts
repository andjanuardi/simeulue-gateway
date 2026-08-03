import type { ItineraryData } from "../../../core/types";
import type { BudgetOption, InterestOption } from "../types";

export const interests: InterestOption[] = [
  {
    "id": "tourism",
    "icon": "fa-umbrella-beach",
    "label": {
      "en": "Tourism",
      "id": "Wisata"
    }
  },
  {
    "id": "culinary",
    "icon": "fa-utensils",
    "label": {
      "en": "Culinary",
      "id": "Kuliner"
    }
  },
  {
    "id": "nature",
    "icon": "fa-leaf",
    "label": {
      "en": "Nature",
      "id": "Alam"
    }
  }
];

export const budgets: BudgetOption[] = [
  {
    "id": "budget",
    "icon": "fa-coins",
    "label": {
      "en": "Budget",
      "id": "Hemat"
    },
    "maxMeal": 40000,
    "maxStay": 150000
  },
  {
    "id": "mid",
    "icon": "fa-wallet",
    "label": {
      "en": "Mid-Range",
      "id": "Menengah"
    },
    "maxMeal": 80000,
    "maxStay": 350000
  },
  {
    "id": "luxury",
    "icon": "fa-gem",
    "label": {
      "en": "Comfort",
      "id": "Nyaman"
    },
    "maxMeal": 150000,
    "maxStay": 600000
  }
];

export const defaultItinerary: ItineraryData = {
  "1": [
    {
      "time": "09:00",
      "title": {
        "en": "Arrive at Lasikin Airport",
        "id": "Tiba di Bandara Lasikin"
      },
      "desc": {
        "en": "Wings Air from Medan. Pick up rental car.",
        "id": "Wings Air dari Medan. Ambil mobil sewaan."
      },
      "icon": "fa-plane-arrival",
      "cost": 0,
      "color": "#6495ED",
      "locId": 35
    },
    {
      "time": "10:30",
      "title": {
        "en": "Check in at Hotel Graha",
        "id": "Check in di Hotel Graha"
      },
      "desc": {
        "en": "Downtown hotel near the harbor.",
        "id": "Hotel di pusat kota dekat pelabuhan."
      },
      "icon": "fa-car",
      "cost": 350000,
      "color": "#6495ED",
      "locId": 20
    },
    {
      "time": "12:00",
      "title": {
        "en": "Lunch at RM Ikan Bakar Bang Ajo",
        "id": "Makan Siang di RM Ikan Bakar Bang Ajo"
      },
      "desc": {
        "en": "Fresh grilled fish by the sea.",
        "id": "Ikan bakar segar di tepi laut."
      },
      "icon": "fa-utensils",
      "cost": 75000,
      "color": "#FF8C42",
      "locId": 21
    },
    {
      "time": "14:00",
      "title": {
        "en": "Explore Pantai Busung",
        "id": "Jelajahi Pantai Busung"
      },
      "desc": {
        "en": "Beautiful sunset spot near the airport.",
        "id": "Spot sunset indah dekat bandara."
      },
      "icon": "fa-umbrella-beach",
      "cost": 0,
      "color": "#40E0D0",
      "locId": 1
    },
    {
      "time": "17:30",
      "title": {
        "en": "Sunset at Batu Alafan",
        "id": "Sunset di Batu Alafan"
      },
      "desc": {
        "en": "Iconic landmark at the western tip.",
        "id": "Marka ikonik di ujung barat."
      },
      "icon": "fa-sun",
      "cost": 0,
      "color": "#FFC107",
      "locId": 3
    },
    {
      "time": "19:00",
      "title": {
        "en": "Dinner at Aladdin Resto",
        "id": "Makan Malam di Aladdin Resto"
      },
      "desc": {
        "en": "Indonesian menu and various juices.",
        "id": "Menu Indonesia dan aneka jus."
      },
      "icon": "fa-bowl-food",
      "cost": 65000,
      "color": "#FF8C42",
      "locId": 22
    }
  ],
  "2": [
    {
      "time": "06:00",
      "title": {
        "en": "Surf at Pantai Matanurung",
        "id": "Selancar di Pantai Matanurung"
      },
      "desc": {
        "en": "Ride 'The Peak' surf break.",
        "id": "Bermain ombak di 'The Peak'."
      },
      "icon": "fa-water",
      "cost": 0,
      "color": "#40E0D0",
      "locId": 6
    },
    {
      "time": "08:30",
      "title": {
        "en": "Breakfast at Dylans Retreat",
        "id": "Sarapan di Dylans Retreat"
      },
      "desc": {
        "en": "Private area near the surf break.",
        "id": "Area pribadi dekat ombak selancar."
      },
      "icon": "fa-mug-hot",
      "cost": 45000,
      "color": "#FF8C42",
      "locId": 15
    },
    {
      "time": "10:00",
      "title": {
        "en": "Snorkeling at Pulau Siumat",
        "id": "Snorkeling di Pulau Siumat"
      },
      "desc": {
        "en": "Snorkeling paradise by boat.",
        "id": "Surga snorkeling via perahu."
      },
      "icon": "fa-water",
      "cost": 150000,
      "color": "#2ECC71",
      "locId": 4
    },
    {
      "time": "13:00",
      "title": {
        "en": "Lunch at Warung Rayhan",
        "id": "Makan Siang di Warung Rayhan"
      },
      "desc": {
        "en": "Local cuisine at affordable prices.",
        "id": "Masakan lokal harga terjangkau."
      },
      "icon": "fa-utensils",
      "cost": 40000,
      "color": "#FF8C42",
      "locId": 23
    },
    {
      "time": "15:00",
      "title": {
        "en": "Visit Air Terjun Putra Jaya",
        "id": "Kunjungi Air Terjun Putra Jaya"
      },
      "desc": {
        "en": "Jungle trekking to natural waterfall.",
        "id": "Trekking hutan ke air terjun alami."
      },
      "icon": "fa-water",
      "cost": 0,
      "color": "#2ECC71",
      "locId": 10
    },
    {
      "time": "19:00",
      "title": {
        "en": "Coffee at Kopi Dari Hati",
        "id": "Kopi di Kopi Dari Hati"
      },
      "desc": {
        "en": "Modern franchise cafe with AC.",
        "id": "Kafe franchise modern dengan AC."
      },
      "icon": "fa-mug-hot",
      "cost": 30000,
      "color": "#9B59B6",
      "locId": 28
    }
  ],
  "3": [
    {
      "time": "08:00",
      "title": {
        "en": "Breakfast at Corner Cafe",
        "id": "Sarapan di Corner Cafe"
      },
      "desc": {
        "en": "Filter coffee in the city center.",
        "id": "Kopi filter di pusat kota."
      },
      "icon": "fa-mug-hot",
      "cost": 25000,
      "color": "#FF8C42",
      "locId": 27
    },
    {
      "time": "09:30",
      "title": {
        "en": "Swalayan Al-Fath Souvenirs",
        "id": "Oleh-oleh Swalayan Al-Fath"
      },
      "desc": {
        "en": "Supermarket for last-minute shopping.",
        "id": "Supermarket untuk belanja terakhir."
      },
      "icon": "fa-store",
      "cost": 150000,
      "color": "#9B59B6",
      "locId": 38
    },
    {
      "time": "11:00",
      "title": {
        "en": "Relax at Pantai Along",
        "id": "Bersantai di Pantai Along"
      },
      "desc": {
        "en": "Beginner-friendly surf beach.",
        "id": "Pantai selancar ramah pemula."
      },
      "icon": "fa-umbrella-beach",
      "cost": 0,
      "color": "#40E0D0",
      "locId": 9
    },
    {
      "time": "13:00",
      "title": {
        "en": "Lunch at Dapur Mama",
        "id": "Makan Siang di Dapur Mama"
      },
      "desc": {
        "en": "Try Memek Simeulue and traditional cakes.",
        "id": "Coba Memek Simeulue dan kue tradisional."
      },
      "icon": "fa-utensils",
      "cost": 35000,
      "color": "#FF8C42",
      "locId": 30
    },
    {
      "time": "14:30",
      "title": {
        "en": "Airport Transfer",
        "id": "Transfer Bandara"
      },
      "desc": {
        "en": "Drive to Bandara Lasikin.",
        "id": "Berkendara ke Bandara Lasikin."
      },
      "icon": "fa-car",
      "cost": 150000,
      "color": "#6495ED",
      "locId": 35
    },
    {
      "time": "16:00",
      "title": {
        "en": "Depart Simeulue",
        "id": "Berangkat dari Simeulue"
      },
      "desc": {
        "en": "Wings Air to Medan. Terima kasih!",
        "id": "Wings Air ke Medan. Terima kasih!"
      },
      "icon": "fa-plane-departure",
      "cost": 0,
      "color": "#6495ED",
      "locId": 35
    }
  ]
};
