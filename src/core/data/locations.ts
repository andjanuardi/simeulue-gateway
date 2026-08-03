import type { Location, PublicService } from "../types";

export const locations: Location[] = [
  {
    "id": 1,
    "lat": 2.3876233,
    "lng": 96.3360026,
    "type": "tourism",
    "name": {
      "en": "Pantai Busung",
      "id": "Pantai Busung"
    },
    "desc": {
      "en": "Beautiful sunset spot located near the airport.",
      "id": "Spot sunset yang indah terletak dekat bandara."
    },
    "img": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 2,
    "lat": 2.5505482,
    "lng": 96.3319767,
    "type": "tourism",
    "name": {
      "en": "Pantai Ganting",
      "id": "Pantai Ganting"
    },
    "desc": {
      "en": "White sand beach with a large parking area.",
      "id": "Pantai pasir putih dengan area parkir luas."
    },
    "img": "https://images.unsplash.com/photo-1520454974749-611b7248ffdb?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 3,
    "lat": 2.8250701,
    "lng": 95.7469546,
    "type": "tourism",
    "name": {
      "en": "Batu Alafan",
      "id": "Batu Alafan"
    },
    "desc": {
      "en": "Iconic landmark at the western tip of the island.",
      "id": "Marka ikonik di ujung barat pulau."
    },
    "img": "https://images.unsplash.com/photo-1468413253725-0d5181091126?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 4,
    "lat": 2.64642,
    "lng": 96.37825,
    "type": "tourism",
    "name": {
      "en": "Pulau Siumat",
      "id": "Pulau Siumat"
    },
    "desc": {
      "en": "Snorkeling paradise accessible by boat.",
      "id": "Surga snorkeling yang dapat diakses dengan perahu."
    },
    "img": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 5,
    "lat": 2.6373115,
    "lng": 96.1130545,
    "type": "tourism",
    "name": {
      "en": "Danau Laut Tawar",
      "id": "Danau Laut Tawar"
    },
    "desc": {
      "en": "Quiet nature tourism spot with freshwater lake.",
      "id": "Spot wisata alam yang tenang dengan danau air tawar."
    },
    "img": "https://images.unsplash.com/photo-1439405326854-014607f694d7?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 6,
    "lat": 2.3866445,
    "lng": 96.3180825,
    "type": "tourism",
    "name": {
      "en": "Pantai Matanurung",
      "id": "Pantai Matanurung"
    },
    "desc": {
      "en": "Surfing area known as 'The Peak'.",
      "id": "Area selancar yang dikenal sebagai 'The Peak'."
    },
    "img": "https://images.unsplash.com/photo-1513569143478-b38b2c0ef97f?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 7,
    "lat": 2.3612839,
    "lng": 96.4950496,
    "type": "tourism",
    "name": {
      "en": "Pantai Pasir Tinggi",
      "id": "Pantai Pasir Tinggi"
    },
    "desc": {
      "en": "Beach with unique coral formations.",
      "id": "Pantai dengan formasi karang yang unik."
    },
    "img": "https://images.unsplash.com/photo-1473679408190-0693dd22fe6a?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 8,
    "lat": 2.5297222,
    "lng": 95.9180556,
    "type": "tourism",
    "name": {
      "en": "Pulau Cut",
      "id": "Pulau Cut"
    },
    "desc": {
      "en": "Small island with crystal clear water.",
      "id": "Pulau kecil dengan air jernih."
    },
    "img": "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 9,
    "lat": 2.68601,
    "lng": 95.7805229,
    "type": "tourism",
    "name": {
      "en": "Pantai Along",
      "id": "Pantai Along"
    },
    "desc": {
      "en": "Good beach for beginner surfing.",
      "id": "Pantai yang bagus untuk selancar pemula."
    },
    "img": "https://images.unsplash.com/photo-1469796466635-455ede028ca8?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 10,
    "lat": 2.5845948,
    "lng": 96.038424,
    "type": "tourism",
    "name": {
      "en": "Air Terjun Putra Jaya",
      "id": "Air Terjun Putra Jaya"
    },
    "desc": {
      "en": "Natural waterfall with jungle trekking.",
      "id": "Air terjun alami dengan jalur trekking hutan."
    },
    "img": "https://images.unsplash.com/photo-1432405972618-c6b0cfba8f7b?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 11,
    "lat": 2.3852818,
    "lng": 96.3190883,
    "type": "accommodation",
    "name": {
      "en": "Simeulue Surflodges",
      "id": "Simeulue Surflodges"
    },
    "desc": {
      "en": "Surf-focused accommodation near the break.",
      "id": "Penginapan fokus selancar dekat ombak."
    },
    "img": "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400&h=280&fit=crop",
    "phone": "+62 852-7441-6026"
  },
  {
    "id": 12,
    "lat": 2.4947835,
    "lng": 96.1676082,
    "type": "accommodation",
    "name": {
      "en": "Baturundung Resort",
      "id": "Baturundung Resort"
    },
    "desc": {
      "en": "Exclusive beach resort.",
      "id": "Resort pantai eksklusif."
    },
    "img": "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&h=280&fit=crop",
    "phone": "+62 812-3683-0380"
  },
  {
    "id": 13,
    "lat": 2.3910301,
    "lng": 96.3316283,
    "type": "accommodation",
    "name": {
      "en": "Simeulue Surf Camp",
      "id": "Simeulue Surf Camp"
    },
    "desc": {
      "en": "Camp-style accommodation for surfers.",
      "id": "Penginapan gaya perkemahan untuk peselancar."
    },
    "img": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=280&fit=crop",
    "phone": "+61 421 990 785"
  },
  {
    "id": 14,
    "lat": 2.4324214,
    "lng": 96.2602209,
    "type": "accommodation",
    "name": {
      "en": "The Moon Resort",
      "id": "The Moon Resort"
    },
    "desc": {
      "en": "Seaside wooden bungalow resort.",
      "id": "Resort bungalow kayu tepi laut."
    },
    "img": "https://images.unsplash.com/photo-1596178060810-72f53ce9a65c?w=400&h=280&fit=crop",
    "phone": "+62 823-6707-4592"
  },
  {
    "id": 15,
    "lat": 2.3861875,
    "lng": 96.3201875,
    "type": "accommodation",
    "name": {
      "en": "Dylans Retreat",
      "id": "Dylans Retreat"
    },
    "desc": {
      "en": "Private retreat area near the surf break.",
      "id": "Area retreat pribadi dekat ombak selancar."
    },
    "img": "https://images.unsplash.com/photo-1584282912050-7b2b0a7a8d84?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 16,
    "lat": 2.4828,
    "lng": 96.3812,
    "type": "accommodation",
    "name": {
      "en": "Rancabung Guest House",
      "id": "Rancabung Guest House"
    },
    "desc": {
      "en": "Economic price guest house in the city.",
      "id": "Rumah tamu harga ekonomis di kota."
    },
    "img": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 17,
    "lat": 2.4605425,
    "lng": 96.2210016,
    "type": "accommodation",
    "name": {
      "en": "Aura Surf Resort",
      "id": "Aura Surf Resort"
    },
    "desc": {
      "en": "Resort focused on surf guests.",
      "id": "Resort yang fokus pada tamu peselancar."
    },
    "img": "https://images.unsplash.com/photo-1505852673543-703c5afe7f50?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 18,
    "lat": 2.4579453,
    "lng": 96.221823,
    "type": "accommodation",
    "name": {
      "en": "Mahi-Mahi Resort",
      "id": "Mahi-Mahi Resort"
    },
    "desc": {
      "en": "Eco-friendly concept resort.",
      "id": "Resort dengan konsep ramah lingkungan."
    },
    "img": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=280&fit=crop",
    "phone": "+62 812-6011-7259"
  },
  {
    "id": 19,
    "lat": 2.4492,
    "lng": 96.2905,
    "type": "accommodation",
    "name": {
      "en": "Nana's Homestay",
      "id": "Nana's Homestay"
    },
    "desc": {
      "en": "Budget-friendly homestay for backpackers.",
      "id": "Homestay ramah di kantong untuk backpacker."
    },
    "img": "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 20,
    "lat": 2.4551423,
    "lng": 96.3873213,
    "type": "accommodation",
    "name": {
      "en": "Hotel Graha",
      "id": "Hotel Graha"
    },
    "desc": {
      "en": "Downtown hotel near the harbor.",
      "id": "Hotel di pusat kota dekat pelabuhan."
    },
    "img": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=280&fit=crop",
    "phone": "+62 823-7059-1552"
  },
  {
    "id": 21,
    "lat": 2.4825,
    "lng": 96.3811,
    "type": "culinary",
    "name": {
      "en": "RM Ikan Bakar Bang Ajo",
      "id": "RM Ikan Bakar Bang Ajo"
    },
    "desc": {
      "en": "Fresh fish restaurant. Open 10:00-22:00.",
      "id": "Restoran ikan segar. Buka 10:00-22:00."
    },
    "img": "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 22,
    "lat": 2.4754633,
    "lng": 96.3807117,
    "type": "culinary",
    "name": {
      "en": "Aladdin Resto & Cafe",
      "id": "Aladdin Resto & Cafe"
    },
    "desc": {
      "en": "Various juices and Indonesian menu.",
      "id": "Macam-macam jus dan menu Indonesia."
    },
    "img": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=280&fit=crop",
    "phone": "+62 823-3857-3731"
  },
  {
    "id": 23,
    "lat": 2.5322,
    "lng": 96.221,
    "type": "culinary",
    "name": {
      "en": "Warung Rayhan",
      "id": "Warung Rayhan"
    },
    "desc": {
      "en": "Local cuisine at affordable prices.",
      "id": "Masakan lokal dengan harga terjangkau."
    },
    "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 24,
    "lat": 2.4812,
    "lng": 96.3805,
    "type": "culinary",
    "name": {
      "en": "Ranu Tiptop Resto",
      "id": "Ranu Tiptop Resto"
    },
    "desc": {
      "en": "Steak & grilled chicken menu.",
      "id": "Menu steak & ayam panggang."
    },
    "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 25,
    "lat": 2.4855,
    "lng": 96.3851,
    "type": "culinary",
    "name": {
      "en": "Pondok Alaina Cafe",
      "id": "Pondok Alaina Cafe"
    },
    "desc": {
      "en": "Hangout spot with Wifi.",
      "id": "Tempat nongkrong dengan Wifi."
    },
    "img": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 26,
    "lat": 2.4844,
    "lng": 96.3833,
    "type": "culinary",
    "name": {
      "en": "Waroenk Hasian",
      "id": "Waroenk Hasian"
    },
    "desc": {
      "en": "Aceh noodles and coffee available.",
      "id": "Mie Aceh dan kopi tersedia."
    },
    "img": "https://images.unsplash.com/photo-1615297928064-24977384d0da?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 27,
    "lat": 2.4835,
    "lng": 96.3815,
    "type": "culinary",
    "name": {
      "en": "Corner Cafe",
      "id": "Corner Cafe"
    },
    "desc": {
      "en": "Filter coffee in the city center.",
      "id": "Kopi filter di pusat kota."
    },
    "img": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 28,
    "lat": 2.4828,
    "lng": 96.3818,
    "type": "culinary",
    "name": {
      "en": "Kopi Dari Hati",
      "id": "Kopi Dari Hati"
    },
    "desc": {
      "en": "Modern franchise cafe with indoor AC.",
      "id": "Kafe franchise modern dengan AC indoor."
    },
    "img": "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 29,
    "lat": 2.4815,
    "lng": 96.3795,
    "type": "culinary",
    "name": {
      "en": "RM Sederhana",
      "id": "RM Sederhana"
    },
    "desc": {
      "en": "Padang rice and fast food.",
      "id": "Nasi Padang dan makanan cepat saji."
    },
    "img": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 30,
    "lat": 2.4809,
    "lng": 96.3782,
    "type": "culinary",
    "name": {
      "en": "Dapur Mama",
      "id": "Dapur Mama"
    },
    "desc": {
      "en": "Memek Simeulue and traditional snacks/cakes.",
      "id": "Memek Simeulue dan jajanan/kue tradisional."
    },
    "img": "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 31,
    "lat": 2.4835,
    "lng": 96.3828,
    "type": "service",
    "name": {
      "en": "Bank Aceh Syariah",
      "id": "Bank Aceh Syariah"
    },
    "desc": {
      "en": "24-hour ATM available.",
      "id": "ATM 24 jam tersedia."
    },
    "img": "https://images.unsplash.com/photo-1550565118-3a14e8d0386f?w=400&h=280&fit=crop",
    "phone": "(0650) 21122"
  },
  {
    "id": 32,
    "lat": 2.4822,
    "lng": 96.3801,
    "type": "service",
    "name": {
      "en": "Bank Syariah Indonesia",
      "id": "Bank Syariah Indonesia"
    },
    "desc": {
      "en": "National banking services.",
      "id": "Layanan perbankan nasional."
    },
    "img": "https://images.unsplash.com/photo-1601597111158-2fcee29ecad5?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 33,
    "lat": 2.4849,
    "lng": 96.3848,
    "type": "service",
    "name": {
      "en": "ATM BSI SPBU",
      "id": "ATM BSI SPBU"
    },
    "desc": {
      "en": "Cash withdrawal at gas station area.",
      "id": "Penarikan tunai di area SPBU."
    },
    "img": "https://images.unsplash.com/photo-1556742044-3c52d6e88c02?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 34,
    "lat": 2.4818,
    "lng": 96.3792,
    "type": "service",
    "name": {
      "en": "Apotek Kimia Farma",
      "id": "Apotek Kimia Farma"
    },
    "desc": {
      "en": "Complete pharmacy.",
      "id": "Apotek lengkap."
    },
    "img": "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=280&fit=crop",
    "phone": "(0650) 21XXX"
  },
  {
    "id": 35,
    "lat": 2.4092079,
    "lng": 96.3291412,
    "type": "service",
    "name": {
      "en": "Bandara Lasikin (LKI)",
      "id": "Bandara Lasikin (LKI)"
    },
    "desc": {
      "en": "Airport serving Wings Air and Susi Air flights.",
      "id": "Bandara yang melayani penerbangan Wings Air dan Susi Air."
    },
    "img": "https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 36,
    "lat": 2.4563125,
    "lng": 96.4033125,
    "type": "service",
    "name": {
      "en": "Pelabuhan Ferry",
      "id": "Pelabuhan Ferry"
    },
    "desc": {
      "en": "KMP Teluk Sinabang ferry port.",
      "id": "Pelabuhan ferry KMP Teluk Sinabang."
    },
    "img": "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=280&fit=crop",
    "phone": "+62 812-6318-9553"
  },
  {
    "id": 37,
    "lat": 2.4848,
    "lng": 96.3847,
    "type": "service",
    "name": {
      "en": "SPBU Sinabang",
      "id": "SPBU Sinabang"
    },
    "desc": {
      "en": "Gas station with Pertalite, Biosolar, Dexlite.",
      "id": "SPBU dengan Pertalite, Biosolar, Dexlite."
    },
    "img": "https://images.unsplash.com/photo-1527034074121-600710abb1ee?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 38,
    "lat": 2.4819,
    "lng": 96.3799,
    "type": "service",
    "name": {
      "en": "Swalayan Al-Fath",
      "id": "Swalayan Al-Fath"
    },
    "desc": {
      "en": "Supermarket and stationery shop.",
      "id": "Supermarket dan toko alat tulis."
    },
    "img": "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 39,
    "lat": 2.4828,
    "lng": 96.3809,
    "type": "service",
    "name": {
      "en": "J&T Express",
      "id": "J&T Express"
    },
    "desc": {
      "en": "Package delivery service. Open 08:00-20:00.",
      "id": "Layanan pengiriman paket. Buka 08:00-20:00."
    },
    "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=280&fit=crop",
    "phone": "-"
  },
  {
    "id": 40,
    "lat": 2.4816,
    "lng": 96.3789,
    "type": "service",
    "name": {
      "en": "Rental Mobil Simeulue",
      "id": "Rental Mobil Simeulue"
    },
    "desc": {
      "en": "Car and vehicle rental service.",
      "id": "Layanan sewa mobil dan kendaraan."
    },
    "img": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=280&fit=crop",
    "phone": "+62 851-5545-9633"
  }
];

export const publicServices: PublicService[] = [
  {
    "id": "p1",
    "type": "public",
    "name": {
      "en": "RSUD Simeulue",
      "id": "RSUD Simeulue"
    },
    "desc": {
      "en": "Regional public hospital with emergency unit.",
      "id": "Rumah sakit umum daerah dengan unit gawat darurat."
    },
    "img": "https://images.unsplash.com/photo-1587351021759-3e56653f0a86?w=400&h=280&fit=crop",
    "phone": "(0650) 21011",
    "lat": 2.4836,
    "lng": 96.383,
    "icon": "fa-hospital",
    "color": "#FF4757"
  },
  {
    "id": "p2",
    "type": "public",
    "name": {
      "en": "Polres Simeulue",
      "id": "Polres Simeulue"
    },
    "desc": {
      "en": "District police headquarters.",
      "id": "Markas besar kepolisian kabupaten."
    },
    "img": "https://images.unsplash.com/photo-1527631746610-bca72b97daf1?w=400&h=280&fit=crop",
    "phone": "(0650) 21110",
    "lat": 2.4825,
    "lng": 96.3808,
    "icon": "fa-shield-halved",
    "color": "#6495ED"
  },
  {
    "id": "p3",
    "type": "public",
    "name": {
      "en": "Kantor Pos Sinabang",
      "id": "Kantor Pos Sinabang"
    },
    "desc": {
      "en": "Post office for mail and packages.",
      "id": "Kantor pos untuk surat dan paket."
    },
    "img": "https://images.unsplash.com/photo-1565891747871-1b0189348d7a?w=400&h=280&fit=crop",
    "phone": "(0650) 21000",
    "lat": 2.4818,
    "lng": 96.3798,
    "icon": "fa-envelope",
    "color": "#40E0D0"
  },
  {
    "id": "p4",
    "type": "public",
    "name": {
      "en": "Kantor Kecamatan",
      "id": "Kantor Kecamatan"
    },
    "desc": {
      "en": "Local government administrative office.",
      "id": "Kantor administrasi pemerintah kecamatan."
    },
    "img": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=280&fit=crop",
    "phone": "-",
    "lat": 2.483,
    "lng": 96.3815,
    "icon": "fa-landmark",
    "color": "#9B59B6"
  },
  {
    "id": "p5",
    "type": "public",
    "name": {
      "en": "Puskesmas Sinabang",
      "id": "Puskesmas Sinabang"
    },
    "desc": {
      "en": "Community health center.",
      "id": "Pusat kesehatan masyarakat."
    },
    "img": "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=280&fit=crop",
    "phone": "-",
    "lat": 2.4812,
    "lng": 96.3792,
    "icon": "fa-heart-pulse",
    "color": "#2ECC71"
  },
  {
    "id": "p6",
    "type": "public",
    "name": {
      "en": "Damkar Simeulue",
      "id": "Damkar Simeulue"
    },
    "desc": {
      "en": "Fire department & rescue.",
      "id": "Pemadam kebakaran & pertolongan."
    },
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=280&fit=crop",
    "phone": "113",
    "lat": 2.4827,
    "lng": 96.3803,
    "icon": "fa-fire-extinguisher",
    "color": "#FF8C42"
  }
];
