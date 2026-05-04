/* ===== IMAGE ERROR HANDLER ===== */
document.addEventListener(
  "error",
  function (e) {
    if (e.target.tagName === "IMG" && !e.target.src.includes("data:image")) {
      e.target.src =
        'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect fill="%23002a4d" width="400" height="280"/><text fill="%2340E0D0" x="200" y="140" text-anchor="middle" font-family="sans-serif" font-size="14">Image not available</text></svg>';
    }
  },
  true,
);

/* ===== SPLASH ===== */
(function () {
  function k() {
    var s = document.getElementById("splash");
    if (s) {
      s.classList.add("fade");
      setTimeout(function () {
        s.style.display = "none";
      }, 700);
    }
  }
  setTimeout(k, 2200);
  setTimeout(function () {
    var s = document.getElementById("splash");
    if (s) {
      s.style.transition = "none";
      s.style.display = "none";
    }
  }, 5000);
})();

/* ===== I18N ===== */
var T = {
  en: {
    appName: "Simeulue Digital Gateway",
    tagline: "Your Island Adventure Starts Here",
    searchPlaceholder: "Search Simeulue...",
    filterAll: "All",
    filterTourism: "Tourism",
    filterAccommodation: "Stay",
    filterCulinary: "Culinary",
    filterService: "Services",
    btnNavigate: "Navigate",
    btnSave: "Save",
    btnCall: "Call",
    navHome: "Home",
    navMap: "Map",
    navItinerary: "Plan",
    navServices: "Services",
    navEmergency: "SOS",
    navAccess: "Access",
    homeTitle: "Simeulue",
    homeSubtitle: "The Hidden Pearl of the Indian Ocean",
    quickExplore: "Quick Explore",
    cultureTitle: "Culture & Heritage",
    foodTitle: "Local Cuisine",
    triviaTitle: "Island Trivia",
    itineraryTitle: "Trip Planner",
    itinerarySubtitle: "3 Days in Simeulue",
    itineraryDynamic: "{n} Days in Simeulue",
    activities: "Activities",
    subtotal: "Subtotal",
    totalBudget: "Total Budget",
    servicesTitle: "Services",
    servicesSubtitle: "Your Services starts here",
    tabTransport: "Transport",
    tabStay: "Stay",
    tabFood: "Culinary",
    tabPublic: "Public",
    emergencyTitle: "Emergency",
    emergencySubtitle: "Quick access to essential services",
    emergencyCall: "Emergency Call 112",
    emgHospital: "Hospital",
    emgPolice: "Police",
    emgFire: "Fire Dept",
    emgRescue: "SAR",
    localInfo: "Local Information",
    infoPhrasesTitle: "Useful Phrases",
    infoPhrases:
      "Terima kasih — Thank you | Berapa harga? — How much?\nSelamat pagi — Good morning | Di mana? — Where?",
    infoWeatherTitle: "Current Weather",
    infoWeather:
      "28°C — Partly cloudy with light breeze from the Indian Ocean.",
    infoTravelTitle: "Travel Advisory",
    infoTravel:
      "No active advisories. Register with your embassy before visiting remote areas.",
    infoEssentialTitle: "Essential Info",
    infoEssential:
      "Timezone: WIB (UTC+7) | Currency: IDR\nElectricity: 220V, Type C/F plugs | Language: Indonesian",
    eta: "ETA",
    startNav: "Start Navigation",
    cancelNav: "Cancel",
    free: "Free",
    perNight: "/night",
    savedToast: "saved to favorites",
    removedToast: "Removed from favorites",
    callingToast: "Connecting to Emergency Services 112...",
    locatingToast: "Finding your location...",
    navigatingToast: "Navigating to",
    callToast: "Calling",
    satelliteView: "Satellite",
    topoView: "Topographic",
    getRecommendation: "Get Recommendation",
    createTrip: "Create Trip",
    tripBuilderTitle: "Build Your Trip",
    tripInterests: "Your Interests",
    tripDuration: "Trip Duration",
    tripBudget: "Budget Level",
    generateTrip: "Generate My Trip",
    applyTrip: "Apply This Trip",
    openHours: "Open Hours",
    facilities: "Facilities",
    recTourism: "Island Tour",
    recTourismDesc: "Explore the best tourism spots",
    statPopulation: "Population",
    statArea: "Area",
    statVillages: "Villages",
    qExplore: "Explore Map",
    qExploreD: "Discover the island",
    qTourism: "Tourism",
    qTourismD: "Beaches & nature",
    qPlan: "Plan Trip",
    qPlanD: "Build itinerary",
    qCulinary: "Culinary",
    qCulinaryD: "Local food spots",
    culture1T: "Smong",
    culture1D:
      "Oral knowledge of tsunami mitigation passed down through poetry and folklore.",
    culture2T: "Nandong",
    culture2D:
      "Oral poetry or songs containing advice, history, and moral messages, accompanied by violin and drums.",
    culture3T: "Nafi-nafi",
    culture3D:
      "A storytelling tradition regarding past experiences, natural phenomena, and the history of Islam.",
    culture4T: "Tari Galombang",
    culture4D:
      "A traditional group dance featuring synchronized movements and chanted poetry.",
    culture5T: "Debus",
    culture5D:
      "A martial art demonstrating physical invulnerability as a symbol of community resilience.",
    culture6T: "Malaulu",
    culture6D:
      "Traditional wedding ceremonies involving unique attire and welcoming dances.",
    heritage1T: "Makam Teungku Diujung",
    heritage1D:
      "The final resting place of Teungku Khalilullah, the ulama who introduced Islam to Simeulue.",
    heritage2T: "Devayan, Sigulai & Lekon",
    heritage2D:
      "Diverse local languages representing the ethnolinguistic richness of the region.",
    heritage3T: "Masjid Agung Tgk. Khalilullah",
    heritage3D:
      "A monumental mosque in Sinabang symbolizing spiritual awakening and Islamic activity.",
    heritage4T: "Kerbau Simeulue",
    heritage4D:
      "A native buffalo breed known for its small size but superior meat quality and sweet flavor.",
    heritage5T: "Rumah Adat Nanggroe",
    heritage5D:
      "Traditional stilt house architecture designed to be disaster-resilient in coastal areas.",
    typeCulture: "Culture",
    typeHeritage: "Heritage",
    food1N: "Memek",
    food1D:
      "A porridge-like dish made from roasted glutinous rice, barangan bananas, coconut milk, sugar, and salt.",
    food1L: "Dapur Mama, Warung Rayhan",
    food2N: "Tabaha",
    food2D:
      "A traditional staple food made from sago palm mixed with grated young coconut and roasted.",
    food2L: "RM Sederhana, Warung Rayhan",
    food3N: "Mie Lobster",
    food3D:
      "Aceh-style yellow noodles served with whole fresh lobster in a spicy herbal broth.",
    food3L: "Aladdin Resto & Cafe, Ranu Tiptop Resto",
    food4N: "Lompong Sagu",
    food4D:
      "A sweet cake made from sago flour, kepok bananas, coconut milk, and palm sugar, grilled over embers.",
    food4L: "Dapur Mama, Pondok Alaina Cafe",
    food5N: "Tabaha Longon",
    food5D:
      "A variation of tabaha mixed with bananas, cooked using steaming or grilling techniques.",
    food5L: "Warung Rayhan, RM Sederhana",
    food6N: "Tabaha Loyang",
    food6D:
      "A thin, crispy sago snack cooked until slightly charred, often paired with fish curry.",
    food6L: "RM Ikan Bakar Bang Ajo, RM Sederhana",
    foodTagSpicy: "Spicy",
    foodTagSweet: "Sweet",
    foodTagSavory: "Savory",
    foodTagDrink: "Drink",
    trivia1T: "Smong Tradition",
    trivia1D:
      "Oral tsunami knowledge passed through poetry saved almost all lives during the 2004 disaster.",
    trivia1Full:
      "The Smong tradition is a remarkable example of indigenous disaster knowledge. When the 2004 Indian Ocean tsunami struck, Simeulue's death toll was remarkably low — only 7 out of 84,000 residents perished. The Smong knowledge, passed down through generations via Nandong poetry, instructed people to run to high ground when the sea recedes. This oral tradition has been recognized by UNESCO as an Intangible Cultural Heritage.",
    trivia2T: "Three Languages",
    trivia2D:
      "Simeulue has three distinct local languages: Devayan, Sigulai, and Lekon.",
    trivia2Full:
      "Simeulue is linguistically diverse with three distinct languages: Devayan (spoken in the east), Sigulai (western region), and Lekon (Alafan area). Despite the island's small size, these languages are mutually unintelligible, representing centuries of isolated community development. Efforts are ongoing to preserve these endangered languages through education and cultural programs.",
    trivia3T: "Kerbau Simeulue",
    trivia3D:
      "A native buffalo breed known for small size but superior meat quality and sweet flavor.",
    trivia3Full:
      "The Simeulue buffalo (Kerbau Simeulue) is a unique breed adapted to the island's environment. Smaller than typical water buffalo, they are prized for their tender, sweet-flavored meat. These animals play important roles in traditional ceremonies, especially Malaulu weddings. Conservation efforts aim to protect this genetic resource from crossbreeding with imported breeds.",
    trivia4T: "Surf Paradise",
    trivia4D:
      "The Peak remains one of Indonesia's most consistent surf breaks.",
    trivia4Full:
      "The Peak at Pantai Matanurung is legendary among surfers worldwide. This right-hand point break can hold swell from 2 to 15 feet and offers rides up to 300 meters long. What makes it special is its consistency — rideable waves occur over 300 days per year. The 2004 tsunami actually improved the break, reshaping the reef to create a more defined wave. Simeulue hosts annual surf competitions attracting international athletes.",
    weatherForecast: "Weather Forecast",
    weatherToday: "Today",
    weatherTomorrow: "Tomorrow",
    weatherHumidity: "Humidity",
    weatherWind: "Wind",
    weatherUV: "UV Index",
    weatherSunrise: "Sunrise",
    weatherSunset: "Sunset",
    whereToEat: "Where to Eat",
    bookingTitle: "Booking",
    bookingName: "Name",
    bookingDate: "Date",
    bookingGuests: "Guests",
    bookingPhone: "Phone",
    bookingNotes: "Notes",
    bookingSubmit: "Submit Booking",
    bookingToast: "Booking request sent!",
    legend: "Legend",
    legendTourism: "Tourism",
    legendAccommodation: "Accommodation",
    legendCulinary: "Culinary",
    legendService: "Services",
    accessTitle: "How to Get Here",
    accessSubtitle: "Your journey to Simeulue starts here",
    accessDomestic: "Domestic",
    accessInternational: "International",
    accessSea: "By Sea",
    accessDom1: "Medan → Simeulue",
    accessDom1D: "Wings Air direct flights, ~1.5 hours",
    accessDom1P: "From IDR 650,000",
    accessDom2: "Banda Aceh → Simeulue",
    accessDom2D: "Susi Air charter flights",
    accessDom2P: "From IDR 850,000",
    accessDom3: "Nias → Simeulue",
    accessDom3D: "Connecting via Medan",
    accessDom3P: "From IDR 900,000",
    accessInt1: "Kuala Lumpur → Medan",
    accessInt1D: "Multiple airlines, ~1 hour flight",
    accessInt1P: "From $80",
    accessInt2: "Singapore → Medan",
    accessInt2D: "Scoot, SilkAir direct flights",
    accessInt2P: "From $70",
    accessInt3: "Jakarta → Medan",
    accessInt3D: "Garuda, Lion Air, ~2.5 hours",
    accessInt3P: "From IDR 800,000",
    accessInt4: "Penang → Medan",
    accessInt4D: "AirAsia direct, ~45 min",
    accessInt4P: "From $50",
    accessSea1: "Sibolga → Sinabang",
    accessSea1D: "KMP Teluk Sinabang, ~10 hours",
    accessSea1P: "From IDR 120,000",
    accessSea2: "Medan → Sibolga Bus",
    accessSea2D: "Overnight bus, ~8 hours",
    accessSea2P: "From IDR 250,000",
    accessSea3: "Motorcycle Ferry",
    accessSea3D: "Vehicle transport available",
    accessSea3P: "From IDR 200,000",
    viewMapAction: "View on Map",
    bookNow: "Book Now",
    seeMore: "See More",
    emgNavTo: "Navigate to",
    emgCallTo: "Call",
  },
  id: {
    appName: "Gerbang Digital Simeulue",
    tagline: "Petualangan Pulau Anda Dimulai Di Sini",
    searchPlaceholder: "Cari Simeulue...",
    filterAll: "Semua",
    filterTourism: "Wisata",
    filterAccommodation: "Penginapan",
    filterCulinary: "Kuliner",
    filterService: "Layanan",
    btnNavigate: "Navigasi",
    btnSave: "Simpan",
    btnCall: "Telepon",
    navHome: "Beranda",
    navMap: "Peta",
    navItinerary: "Rencana",
    navServices: "Layanan",
    navEmergency: "SOS",
    navAccess: "Akses",
    homeTitle: "Simeulue",
    homeSubtitle: "Mutiara Tersembunyi Samudra Hindia",
    quickExplore: "Jelajahi Cepat",
    cultureTitle: "Budaya & Warisan",
    foodTitle: "Kuliner Lokal",
    triviaTitle: "Fakta Menarik",
    itineraryTitle: "Rencana Perjalanan",
    itinerarySubtitle: "3 Hari di Simeulue",
    itineraryDynamic: "{n} Hari di Simeulue",
    activities: "Aktivitas",
    subtotal: "Subtotal",
    totalBudget: "Total Anggaran",
    servicesTitle: "Layanan",
    servicesSubtitle: "Layanan Terbaik Untuk Anda",
    tabTransport: "Transportasi",
    tabStay: "Penginapan",
    tabFood: "Kuliner",
    tabPublic: "Publik",
    emergencyTitle: "Darurat",
    emergencySubtitle: "Akses cepat ke layanan penting",
    emergencyCall: "Panggilan Darurat 112",
    emgHospital: "Rumah Sakit",
    emgPolice: "Kepolisian",
    emgFire: "Pemadam",
    emgRescue: "SAR",
    localInfo: "Informasi Lokal",
    infoPhrasesTitle: "Kalimat Berguna",
    infoPhrases:
      "Terima kasih — Thank you | Berapa harga? — How much?\nSelamat pagi — Good morning | Di mana? — Where?",
    infoWeatherTitle: "Cuaca Saat Ini",
    infoWeather:
      "28°C — Berawan sebagian dengan angin ringan dari Samudra Hindia.",
    infoTravelTitle: "Perjalanan",
    infoTravel:
      "Tidak ada peringatan aktif. Daftarkan diri di kedutaan sebelum mengunjungi daerah terpencil.",
    infoEssentialTitle: "Info Penting",
    infoEssential:
      "Zona Waktu: WIB (UTC+7) | Mata Uang: IDR\nListrik: 220V, Colokan Tipe C/F | Bahasa: Indonesia",
    eta: "ETA",
    startNav: "Mulai Navigasi",
    cancelNav: "Batal",
    free: "Gratis",
    perNight: "/malam",
    savedToast: "disimpan ke favorit",
    removedToast: "Dihapus dari favorit",
    callingToast: "Menghubungi Layanan Darurat 112...",
    locatingToast: "Mencari lokasi Anda...",
    navigatingToast: "Menavigasi ke",
    callToast: "Memanggil",
    satelliteView: "Satelit",
    topoView: "Topografi",
    getRecommendation: "Rekomendasi",
    createTrip: "Buat Trip",
    tripBuilderTitle: "Buat Trip Anda",
    tripInterests: "Minat Anda",
    tripDuration: "Durasi Trip",
    tripBudget: "Level Anggaran",
    generateTrip: "Buat Trip Saya",
    applyTrip: "Terapkan Trip Ini",
    openHours: "Jam Buka",
    facilities: "Fasilitas",
    recTourism: "Tur Pulau",
    recTourismDesc: "Jelajahi spot wisata terbaik",
    statPopulation: "Penduduk",
    statArea: "Luas",
    statVillages: "Desa",
    qExplore: "Lihat Peta",
    qExploreD: "Jelajahi pulau",
    qTourism: "Wisata",
    qTourismD: "Pantai & alam",
    qPlan: "Rencana Trip",
    qPlanD: "Buat itinerari",
    qCulinary: "Kuliner",
    qCulinaryD: "Tempat makan lokal",
    culture1T: "Smong",
    culture1D:
      "Pengetahuan lisan mitigasi tsunami yang diwariskan melalui puisi dan cerita rakyat.",
    culture2T: "Nandong",
    culture2D:
      "Puisi atau lagu lisan berisi nasihat, sejarah, dan pesan moral, diiringi biola dan drum.",
    culture3T: "Nafi-nafi",
    culture3D:
      "Tradisi bercerita tentang pengalaman masa lalu, fenomena alam, dan sejarah Islam.",
    culture4T: "Tari Galombang",
    culture4D:
      "Tarian tradisional berkelompok dengan gerakan sinkron dan puisi yang dilantunkan.",
    culture5T: "Debus",
    culture5D:
      "Seni bela diri yang menunjukkan ketahanan fisik sebagai simbol ketangguhan masyarakat.",
    culture6T: "Malaulu",
    culture6D:
      "Upacara pernikahan tradisional dengan pakaian unik dan tarian penyambutan.",
    heritage1T: "Makam Teungku Diujung",
    heritage1D:
      "Tempat peristirahatan terakhir Teungku Khalilullah, ulama yang memperkenalkan Islam ke Simeulue.",
    heritage2T: "Devayan, Sigulai & Lekon",
    heritage2D:
      "Bahasa lokal beragam yang merepresentasikan kekayaan etnolinguistik daerah.",
    heritage3T: "Masjid Agung Tgk. Khalilullah",
    heritage3D:
      "Masjid monumental di Sinabang yang melambangkan kebangkitan spiritual dan aktivitas Islam.",
    heritage4T: "Kerbau Simeulue",
    heritage4D:
      "Kerbau asli yang terkenal berukuran kecil namun memiliki kualitas daging dan rasa yang unggul.",
    heritage5T: "Rumah Adat Nanggroe",
    heritage5D:
      "Arsitektur rumah panggung tradisional yang dirancang tahan bencana di daerah pesisir.",
    typeCulture: "Budaya",
    typeHeritage: "Warisan",
    food1N: "Memek",
    food1D:
      "Hidangan seperti bubur dari campuran beras ketan panggang, pisang barangan, santan, gula, dan garam.",
    food1L: "Dapur Mama, Warung Rayhan",
    food2N: "Tabaha",
    food2D:
      "Makanan pokok tradisional dari sagu rumbia yang dicampur kelapa muda parut dan dipanggang.",
    food2L: "RM Sederhana, Warung Rayhan",
    food3N: "Mie Lobster",
    food3D:
      "Mie kuning khas Aceh disajikan dengan lobster segar utuh dalam kuah herbal pedas.",
    food3L: "Aladdin Resto & Cafe, Ranu Tiptop Resto",
    food4N: "Lompong Sagu",
    food4D:
      "Kue manis dari tepung sagu, pisang kepok, santan, dan gula aren, dipanggang di atas bara.",
    food4L: "Dapur Mama, Pondok Alaina Cafe",
    food5N: "Tabaha Longon",
    food5D:
      "Variasi tabaha yang dicampur pisang dan dimasak dengan teknik kukus atau panggang.",
    food5L: "Warung Rayhan, RM Sederhana",
    food6N: "Tabaha Loyang",
    food6D:
      "Camilan sagu tipis dan renyah yang dimasak hingga sedikit gosong, sering disajikan dengan gulai ikan.",
    food6L: "RM Ikan Bakar Bang Ajo, RM Sederhana",
    foodTagSpicy: "Pedas",
    foodTagSweet: "Manis",
    foodTagSavory: "Gurih",
    foodTagDrink: "Minuman",
    trivia1T: "Tradisi Smong",
    trivia1D:
      "Pengetahuan lisan tsunami yang diwariskan melalui puisi menyelamatkan hampir semua jiwa saat bencana 2004.",
    trivia1Full:
      "Tradisi Smong adalah contoh luar biasa pengetahuan bencana lokal. Saat tsunami Samudra Hindia 2004 melanda, korban jiwa di Simeulue sangat rendah — hanya 7 dari 84.000 penduduk yang meninggal. Pengetahuan Smong, yang diwariskan melalui puisi Nandong, menginstruksikan orang untuk lari ke tempat tinggi saat laut surut. Tradisi lisan ini telah diakui UNESCO sebagai Warisan Budaya Takbenda.",
    trivia2T: "Tiga Bahasa",
    trivia2D:
      "Simeulue memiliki tiga bahasa lokal berbeda: Devayan, Sigulai, dan Lekon.",
    trivia2Full:
      "Simeulue memiliki keberagaman linguistik dengan tiga bahasa berbeda: Devayan (dituturkan di timur), Sigulai (wilayah barat), dan Lekon (daerah Alafan). Meskipun ukuran pulau kecil, bahasa-bahasa ini tidak saling dipahami, mewakili abad perkembangan masyarakat terisolasi. Upaya pelestarian bahasa-bahasa yang terancam punah ini terus dilakukan melalui pendidikan dan program budaya.",
    trivia3T: "Kerbau Simeulue",
    trivia3D:
      "Kerbau asli yang terkenal kecil namun kualitas daging dan rasanya unggul.",
    trivia3Full:
      "Kerbau Simeulue adalah ras unik yang beradaptasi dengan lingkungan pulau. Lebih kecil dari kerbau air biasa, mereka dihargai karena dagingnya yang empuk dan manis. Hewan-hewan ini berperan penting dalam upacara tradisional, terutama pernikahan Malaulu. Upaya konservasi bertujuan melindungi sumber daya genetik ini dari persilangan dengan ras impor.",
    trivia4T: "Surga Selancar",
    trivia4D: "The Peak tetap salah satu ombak paling konsisten di Indonesia.",
    trivia4Full:
      "The Peak di Pantai Matanurung legendaris di kalangan peselancar dunia. Ombak point break kanan ini bisa menampang swell 2 hingga 15 kaki dan menawarkan ride hingga 300 meter. Yang membuatnya istimewa adalah konsistensinya — ombak yang bisa ditunggangi terjadi lebih dari 300 hari per tahun. Tsunami 2004 justru memperbaiki break, membentuk ulang reef untuk menciptakan ombak yang lebih terdefinisi. Simeulue rutin mengadakan kompetisi selancar yang menarik atlet internasional.",
    weatherForecast: "Prakiraan Cuaca",
    weatherToday: "Hari Ini",
    weatherTomorrow: "Besok",
    weatherHumidity: "Kelembaban",
    weatherWind: "Angin",
    weatherUV: "Indeks UV",
    weatherSunrise: "Matahari Terbit",
    weatherSunset: "Matahari Terbenam",
    whereToEat: "Tempat Makan",
    bookingTitle: "Pemesanan",
    bookingName: "Nama",
    bookingDate: "Tanggal",
    bookingGuests: "Tamu",
    bookingPhone: "Telepon",
    bookingNotes: "Catatan",
    bookingSubmit: "Kirim Pemesanan",
    bookingToast: "Permintaan pemesanan terkirim!",
    legend: "Legenda",
    legendTourism: "Wisata",
    legendAccommodation: "Penginapan",
    legendCulinary: "Kuliner",
    legendService: "Layanan",
    accessTitle: "Cara Menuju Sini",
    accessSubtitle: "Perjalanan Anda ke Simeulue dimulai di sini",
    accessDomestic: "Domestik",
    accessInternational: "Internasional",
    accessSea: "Laut",
    accessDom1: "Medan → Simeulue",
    accessDom1D: "Penerbangan langsung Wings Air, ~1,5 jam",
    accessDom1P: "Mulai IDR 650.000",
    accessDom2: "Banda Aceh → Simeulue",
    accessDom2D: "Penerbangan charter Susi Air",
    accessDom2P: "Mulai IDR 850.000",
    accessDom3: "Nias → Simeulue",
    accessDom3D: "Transit via Medan",
    accessDom3P: "Mulai IDR 900.000",
    accessInt1: "Kuala Lumpur → Medan",
    accessInt1D: "Maskapai berbagai, ~1 jam",
    accessInt1P: "Mulai $80",
    accessInt2: "Singapura → Medan",
    accessInt2D: "Scoot, SilkAir penerbangan langsung",
    accessInt2P: "Mulai $70",
    accessInt3: "Jakarta → Medan",
    accessInt3D: "Garuda, Lion Air, ~2,5 jam",
    accessInt3P: "Mulai IDR 800.000",
    accessInt4: "Penang → Medan",
    accessInt4D: "AirAsia langsung, ~45 menit",
    accessInt4P: "Mulai $50",
    accessSea1: "Sibolga → Sinabang",
    accessSea1D: "KMP Teluk Sinabang, ~10 jam",
    accessSea1P: "Mulai IDR 120.000",
    accessSea2: "Medan → Sibolga Bus",
    accessSea2D: "Bus malam, ~8 jam",
    accessSea2P: "Mulai IDR 250.000",
    accessSea3: "Ferry Motor/Kendaraan",
    accessSea3D: "Tersedia angkutan kendaraan",
    accessSea3P: "Mulai IDR 200.000",
    viewMapAction: "Lihat di Peta",
    bookNow: "Pesan Sekarang",
    seeMore: "Selengkapnya",
    emgNavTo: "Navigasi ke",
    emgCallTo: "Hubungi",
  },
};

var lang = "id";
function t(k) {
  return T[lang][k] || T.en[k] || k;
}
function applyLang() {
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (T[lang][k]) el.textContent = T[lang][k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    var k = el.getAttribute("data-i18n-placeholder");
    if (T[lang][k]) el.placeholder = T[lang][k];
  });
}

/* ===== DATA ===== */
var USER_LAT = 2.483,
  USER_LNG = 96.382;
var locations = [
  {
    id: 1,
    lat: 2.3876233,
    lng: 96.3360026,
    type: "tourism",
    name: { en: "Pantai Busung", id: "Pantai Busung" },
    desc: {
      en: "Beautiful sunset spot located near the airport.",
      id: "Spot sunset yang indah terletak dekat bandara.",
    },
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 2,
    lat: 2.5505482,
    lng: 96.3319767,
    type: "tourism",
    name: { en: "Pantai Ganting", id: "Pantai Ganting" },
    desc: {
      en: "White sand beach with a large parking area.",
      id: "Pantai pasir putih dengan area parkir luas.",
    },
    img: "https://images.unsplash.com/photo-1520454974749-611b7248ffdb?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 3,
    lat: 2.8250701,
    lng: 95.7469546,
    type: "tourism",
    name: { en: "Batu Alafan", id: "Batu Alafan" },
    desc: {
      en: "Iconic landmark at the western tip of the island.",
      id: "Marka ikonik di ujung barat pulau.",
    },
    img: "https://images.unsplash.com/photo-1468413253725-0d5181091126?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 4,
    lat: 2.64642,
    lng: 96.37825,
    type: "tourism",
    name: { en: "Pulau Siumat", id: "Pulau Siumat" },
    desc: {
      en: "Snorkeling paradise accessible by boat.",
      id: "Surga snorkeling yang dapat diakses dengan perahu.",
    },
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 5,
    lat: 2.6373115,
    lng: 96.1130545,
    type: "tourism",
    name: { en: "Danau Laut Tawar", id: "Danau Laut Tawar" },
    desc: {
      en: "Quiet nature tourism spot with freshwater lake.",
      id: "Spot wisata alam yang tenang dengan danau air tawar.",
    },
    img: "https://images.unsplash.com/photo-1439405326854-014607f694d7?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 6,
    lat: 2.3866445,
    lng: 96.3180825,
    type: "tourism",
    name: { en: "Pantai Matanurung", id: "Pantai Matanurung" },
    desc: {
      en: "Surfing area known as 'The Peak'.",
      id: "Area selancar yang dikenal sebagai 'The Peak'.",
    },
    img: "https://images.unsplash.com/photo-1513569143478-b38b2c0ef97f?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 7,
    lat: 2.3612839,
    lng: 96.4950496,
    type: "tourism",
    name: { en: "Pantai Pasir Tinggi", id: "Pantai Pasir Tinggi" },
    desc: {
      en: "Beach with unique coral formations.",
      id: "Pantai dengan formasi karang yang unik.",
    },
    img: "https://images.unsplash.com/photo-1473679408190-0693dd22fe6a?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 8,
    lat: 2.5297222,
    lng: 95.9180556,
    type: "tourism",
    name: { en: "Pulau Cut", id: "Pulau Cut" },
    desc: {
      en: "Small island with crystal clear water.",
      id: "Pulau kecil dengan air jernih.",
    },
    img: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 9,
    lat: 2.68601,
    lng: 95.7805229,
    type: "tourism",
    name: { en: "Pantai Along", id: "Pantai Along" },
    desc: {
      en: "Good beach for beginner surfing.",
      id: "Pantai yang bagus untuk selancar pemula.",
    },
    img: "https://images.unsplash.com/photo-1469796466635-455ede028ca8?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 10,
    lat: 2.5845948,
    lng: 96.038424,
    type: "tourism",
    name: { en: "Air Terjun Putra Jaya", id: "Air Terjun Putra Jaya" },
    desc: {
      en: "Natural waterfall with jungle trekking.",
      id: "Air terjun alami dengan jalur trekking hutan.",
    },
    img: "https://images.unsplash.com/photo-1432405972618-c6b0cfba8f7b?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 11,
    lat: 2.3852818,
    lng: 96.3190883,
    type: "accommodation",
    name: { en: "Simeulue Surflodges", id: "Simeulue Surflodges" },
    desc: {
      en: "Surf-focused accommodation near the break.",
      id: "Penginapan fokus selancar dekat ombak.",
    },
    img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400&h=280&fit=crop",
    phone: "+62 852-7441-6026",
  },
  {
    id: 12,
    lat: 2.4947835,
    lng: 96.1676082,
    type: "accommodation",
    name: { en: "Baturundung Resort", id: "Baturundung Resort" },
    desc: {
      en: "Exclusive beach resort.",
      id: "Resort pantai eksklusif.",
    },
    img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&h=280&fit=crop",
    phone: "+62 812-3683-0380",
  },
  {
    id: 13,
    lat: 2.3910301,
    lng: 96.3316283,
    type: "accommodation",
    name: { en: "Simeulue Surf Camp", id: "Simeulue Surf Camp" },
    desc: {
      en: "Camp-style accommodation for surfers.",
      id: "Penginapan gaya perkemahan untuk peselancar.",
    },
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=280&fit=crop",
    phone: "+61 421 990 785",
  },
  {
    id: 14,
    lat: 2.4324214,
    lng: 96.2602209,
    type: "accommodation",
    name: { en: "The Moon Resort", id: "The Moon Resort" },
    desc: {
      en: "Seaside wooden bungalow resort.",
      id: "Resort bungalow kayu tepi laut.",
    },
    img: "https://images.unsplash.com/photo-1596178060810-72f53ce9a65c?w=400&h=280&fit=crop",
    phone: "+62 823-6707-4592",
  },
  {
    id: 15,
    lat: 2.3861875,
    lng: 96.3201875,
    type: "accommodation",
    name: { en: "Dylans Retreat", id: "Dylans Retreat" },
    desc: {
      en: "Private retreat area near the surf break.",
      id: "Area retreat pribadi dekat ombak selancar.",
    },
    img: "https://images.unsplash.com/photo-1584282912050-7b2b0a7a8d84?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 16,
    lat: 2.4828,
    lng: 96.3812,
    type: "accommodation",
    name: { en: "Rancabung Guest House", id: "Rancabung Guest House" },
    desc: {
      en: "Economic price guest house in the city.",
      id: "Rumah tamu harga ekonomis di kota.",
    },
    img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 17,
    lat: 2.4605425,
    lng: 96.2210016,
    type: "accommodation",
    name: { en: "Aura Surf Resort", id: "Aura Surf Resort" },
    desc: {
      en: "Resort focused on surf guests.",
      id: "Resort yang fokus pada tamu peselancar.",
    },
    img: "https://images.unsplash.com/photo-1505852673543-703c5afe7f50?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 18,
    lat: 2.4579453,
    lng: 96.221823,
    type: "accommodation",
    name: { en: "Mahi-Mahi Resort", id: "Mahi-Mahi Resort" },
    desc: {
      en: "Eco-friendly concept resort.",
      id: "Resort dengan konsep ramah lingkungan.",
    },
    img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=280&fit=crop",
    phone: "+62 812-6011-7259",
  },
  {
    id: 19,
    lat: 2.4492,
    lng: 96.2905,
    type: "accommodation",
    name: { en: "Nana's Homestay", id: "Nana's Homestay" },
    desc: {
      en: "Budget-friendly homestay for backpackers.",
      id: "Homestay ramah di kantong untuk backpacker.",
    },
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 20,
    lat: 2.4551423,
    lng: 96.3873213,
    type: "accommodation",
    name: { en: "Hotel Graha", id: "Hotel Graha" },
    desc: {
      en: "Downtown hotel near the harbor.",
      id: "Hotel di pusat kota dekat pelabuhan.",
    },
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=280&fit=crop",
    phone: "+62 823-7059-1552",
  },
  {
    id: 21,
    lat: 2.4825,
    lng: 96.3811,
    type: "culinary",
    name: { en: "RM Ikan Bakar Bang Ajo", id: "RM Ikan Bakar Bang Ajo" },
    desc: {
      en: "Fresh fish restaurant. Open 10:00-22:00.",
      id: "Restoran ikan segar. Buka 10:00-22:00.",
    },
    img: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 22,
    lat: 2.4754633,
    lng: 96.3807117,
    type: "culinary",
    name: { en: "Aladdin Resto & Cafe", id: "Aladdin Resto & Cafe" },
    desc: {
      en: "Various juices and Indonesian menu.",
      id: "Macam-macam jus dan menu Indonesia.",
    },
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=280&fit=crop",
    phone: "+62 823-3857-3731",
  },
  {
    id: 23,
    lat: 2.5322,
    lng: 96.221,
    type: "culinary",
    name: { en: "Warung Rayhan", id: "Warung Rayhan" },
    desc: {
      en: "Local cuisine at affordable prices.",
      id: "Masakan lokal dengan harga terjangkau.",
    },
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 24,
    lat: 2.4812,
    lng: 96.3805,
    type: "culinary",
    name: { en: "Ranu Tiptop Resto", id: "Ranu Tiptop Resto" },
    desc: {
      en: "Steak & grilled chicken menu.",
      id: "Menu steak & ayam panggang.",
    },
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 25,
    lat: 2.4855,
    lng: 96.3851,
    type: "culinary",
    name: { en: "Pondok Alaina Cafe", id: "Pondok Alaina Cafe" },
    desc: {
      en: "Hangout spot with Wifi.",
      id: "Tempat nongkrong dengan Wifi.",
    },
    img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 26,
    lat: 2.4844,
    lng: 96.3833,
    type: "culinary",
    name: { en: "Waroenk Hasian", id: "Waroenk Hasian" },
    desc: {
      en: "Aceh noodles and coffee available.",
      id: "Mie Aceh dan kopi tersedia.",
    },
    img: "https://images.unsplash.com/photo-1615297928064-24977384d0da?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 27,
    lat: 2.4835,
    lng: 96.3815,
    type: "culinary",
    name: { en: "Corner Cafe", id: "Corner Cafe" },
    desc: {
      en: "Filter coffee in the city center.",
      id: "Kopi filter di pusat kota.",
    },
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 28,
    lat: 2.4828,
    lng: 96.3818,
    type: "culinary",
    name: { en: "Kopi Dari Hati", id: "Kopi Dari Hati" },
    desc: {
      en: "Modern franchise cafe with indoor AC.",
      id: "Kafe franchise modern dengan AC indoor.",
    },
    img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 29,
    lat: 2.4815,
    lng: 96.3795,
    type: "culinary",
    name: { en: "RM Sederhana", id: "RM Sederhana" },
    desc: {
      en: "Padang rice and fast food.",
      id: "Nasi Padang dan makanan cepat saji.",
    },
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 30,
    lat: 2.4809,
    lng: 96.3782,
    type: "culinary",
    name: { en: "Dapur Mama", id: "Dapur Mama" },
    desc: {
      en: "Memek Simeulue and traditional snacks/cakes.",
      id: "Memek Simeulue dan jajanan/kue tradisional.",
    },
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 31,
    lat: 2.4835,
    lng: 96.3828,
    type: "service",
    name: { en: "Bank Aceh Syariah", id: "Bank Aceh Syariah" },
    desc: { en: "24-hour ATM available.", id: "ATM 24 jam tersedia." },
    img: "https://images.unsplash.com/photo-1550565118-3a14e8d0386f?w=400&h=280&fit=crop",
    phone: "(0650) 21122",
  },
  {
    id: 32,
    lat: 2.4822,
    lng: 96.3801,
    type: "service",
    name: { en: "Bank Syariah Indonesia", id: "Bank Syariah Indonesia" },
    desc: {
      en: "National banking services.",
      id: "Layanan perbankan nasional.",
    },
    img: "https://images.unsplash.com/photo-1601597111158-2fcee29ecad5?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 33,
    lat: 2.4849,
    lng: 96.3848,
    type: "service",
    name: { en: "ATM BSI SPBU", id: "ATM BSI SPBU" },
    desc: {
      en: "Cash withdrawal at gas station area.",
      id: "Penarikan tunai di area SPBU.",
    },
    img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c02?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 34,
    lat: 2.4818,
    lng: 96.3792,
    type: "service",
    name: { en: "Apotek Kimia Farma", id: "Apotek Kimia Farma" },
    desc: { en: "Complete pharmacy.", id: "Apotek lengkap." },
    img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=280&fit=crop",
    phone: "(0650) 21XXX",
  },
  {
    id: 35,
    lat: 2.4092079,
    lng: 96.3291412,
    type: "service",
    name: { en: "Bandara Lasikin (LKI)", id: "Bandara Lasikin (LKI)" },
    desc: {
      en: "Airport serving Wings Air and Susi Air flights.",
      id: "Bandara yang melayani penerbangan Wings Air dan Susi Air.",
    },
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 36,
    lat: 2.4563125,
    lng: 96.4033125,
    type: "service",
    name: { en: "Pelabuhan Ferry", id: "Pelabuhan Ferry" },
    desc: {
      en: "KMP Teluk Sinabang ferry port.",
      id: "Pelabuhan ferry KMP Teluk Sinabang.",
    },
    img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=280&fit=crop",
    phone: "+62 812-6318-9553",
  },
  {
    id: 37,
    lat: 2.4848,
    lng: 96.3847,
    type: "service",
    name: { en: "SPBU Sinabang", id: "SPBU Sinabang" },
    desc: {
      en: "Gas station with Pertalite, Biosolar, Dexlite.",
      id: "SPBU dengan Pertalite, Biosolar, Dexlite.",
    },
    img: "https://images.unsplash.com/photo-1527034074121-600710abb1ee?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 38,
    lat: 2.4819,
    lng: 96.3799,
    type: "service",
    name: { en: "Swalayan Al-Fath", id: "Swalayan Al-Fath" },
    desc: {
      en: "Supermarket and stationery shop.",
      id: "Supermarket dan toko alat tulis.",
    },
    img: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 39,
    lat: 2.4828,
    lng: 96.3809,
    type: "service",
    name: { en: "J&T Express", id: "J&T Express" },
    desc: {
      en: "Package delivery service. Open 08:00-20:00.",
      id: "Layanan pengiriman paket. Buka 08:00-20:00.",
    },
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=280&fit=crop",
    phone: "-",
  },
  {
    id: 40,
    lat: 2.4816,
    lng: 96.3789,
    type: "service",
    name: { en: "Rental Mobil Simeulue", id: "Rental Mobil Simeulue" },
    desc: {
      en: "Car and vehicle rental service.",
      id: "Layanan sewa mobil dan kendaraan.",
    },
    img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=280&fit=crop",
    phone: "+62 851-5545-9633",
  },
];

/* Public service data */
var publicServices = [
  {
    id: "p1",
    type: "public",
    name: { en: "RSUD Simeulue", id: "RSUD Simeulue" },
    desc: {
      en: "Regional public hospital with emergency unit.",
      id: "Rumah sakit umum daerah dengan unit gawat darurat.",
    },
    img: "https://images.unsplash.com/photo-1587351021759-3e56653f0a86?w=400&h=280&fit=crop",
    phone: "(0650) 21011",
    lat: 2.4836,
    lng: 96.383,
    icon: "fa-hospital",
    color: "#FF4757",
  },
  {
    id: "p2",
    type: "public",
    name: { en: "Polres Simeulue", id: "Polres Simeulue" },
    desc: {
      en: "District police headquarters.",
      id: "Markas besar kepolisian kabupaten.",
    },
    img: "https://images.unsplash.com/photo-1527631746610-bca72b97daf1?w=400&h=280&fit=crop",
    phone: "(0650) 21110",
    lat: 2.4825,
    lng: 96.3808,
    icon: "fa-shield-halved",
    color: "#6495ED",
  },
  {
    id: "p3",
    type: "public",
    name: { en: "Kantor Pos Sinabang", id: "Kantor Pos Sinabang" },
    desc: {
      en: "Post office for mail and packages.",
      id: "Kantor pos untuk surat dan paket.",
    },
    img: "https://images.unsplash.com/photo-1565891747871-1b0189348d7a?w=400&h=280&fit=crop",
    phone: "(0650) 21000",
    lat: 2.4818,
    lng: 96.3798,
    icon: "fa-envelope",
    color: "#40E0D0",
  },
  {
    id: "p4",
    type: "public",
    name: { en: "Kantor Kecamatan", id: "Kantor Kecamatan" },
    desc: {
      en: "Local government administrative office.",
      id: "Kantor administrasi pemerintah kecamatan.",
    },
    img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=280&fit=crop",
    phone: "-",
    lat: 2.483,
    lng: 96.3815,
    icon: "fa-landmark",
    color: "#9B59B6",
  },
  {
    id: "p5",
    type: "public",
    name: { en: "Puskesmas Sinabang", id: "Puskesmas Sinabang" },
    desc: {
      en: "Community health center.",
      id: "Pusat kesehatan masyarakat.",
    },
    img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=280&fit=crop",
    phone: "-",
    lat: 2.4812,
    lng: 96.3792,
    icon: "fa-heart-pulse",
    color: "#2ECC71",
  },
  {
    id: "p6",
    type: "public",
    name: { en: "Damkar Simeulue", id: "Damkar Simeulue" },
    desc: {
      en: "Fire department & rescue.",
      id: "Pemadam kebakaran & pertolongan.",
    },
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=280&fit=crop",
    phone: "113",
    lat: 2.4827,
    lng: 96.3803,
    icon: "fa-fire-extinguisher",
    color: "#FF8C42",
  },
];

/* Emergency service detail data */
var emgServices = {
  hospital: {
    name: { en: "RSUD Simeulue", id: "RSUD Simeulue" },
    address: {
      en: "Jl. Pedati Sinabang, Simeulue",
      id: "Jl. Pedati Sinabang, Simeulue",
    },
    phone: "(0650) 21011",
    lat: 2.4836,
    lng: 96.383,
    icon: "fa-hospital",
    color: "#FF4757",
    info: {
      en: "24-hour emergency room, inpatient ward, surgery, laboratory, pharmacy. Emergency ambulance available.",
      id: "UGD 24 jam, rawat inap, bedah, laboratorium, farmasi. Ambulans darurat tersedia.",
    },
  },
  police: {
    name: { en: "Polres Simeulue", id: "Polres Simeulue" },
    address: {
      en: "Jl. Utama Sinabang, Simeulue",
      id: "Jl. Utama Sinabang, Simeulue",
    },
    phone: "(0650) 21110",
    lat: 2.4825,
    lng: 96.3808,
    icon: "fa-shield-halved",
    color: "#6495ED",
    info: {
      en: "24-hour emergency response, tourist police, criminal investigation.",
      id: "Respon darurat 24 jam, polisi wisata, reskrim.",
    },
  },
  fire: {
    name: { en: "Damkar Sinabang", id: "Damkar Sinabang" },
    address: {
      en: "Jl. Pelabuhan Sinabang",
      id: "Jl. Pelabuhan Sinabang",
    },
    phone: "113",
    lat: 2.4827,
    lng: 96.3803,
    icon: "fa-fire-extinguisher",
    color: "#FF8C42",
    info: {
      en: "Fire emergency response, rescue operations, community safety.",
      id: "Respon darurat kebakaran, operasi penyelamatan, keselamatan masyarakat.",
    },
  },
  rescue: {
    name: { en: "Basarnas SAR", id: "Basarnas SAR" },
    address: {
      en: "Jl. Pelabuhan Sinabang",
      id: "Jl. Pelabuhan Sinabang",
    },
    phone: "115",
    lat: 2.4828,
    lng: 96.3805,
    icon: "fa-life-ring",
    color: "#40E0D0",
    info: {
      en: "Search and rescue operations, maritime emergency, natural disaster response.",
      id: "Operasi SAR, darurat maritim, respon bencana alam.",
    },
  },
};

/* Hero slides */
var heroSlides = [
  {
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop",
    title: t("homeTitle"),
    sub: t("homeSubtitle"),
  },
  {
    img: "https://images.unsplash.com/photo-1502680390548-bdbac40f0100?w=800&h=500&fit=crop",
    title: lang === "id" ? "Selancar" : "Surfing",
    sub:
      lang === "id"
        ? "The Peak - Surga peselancar"
        : "The Peak - Surfer's Paradise",
  },
  {
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop",
    title: lang === "id" ? "Snorkeling" : "Snorkeling",
    sub:
      lang === "id"
        ? "Keindahan bawah laut Simeulue"
        : "Underwater beauty of Simeulue",
  },
  {
    img: "https://images.unsplash.com/photo-1439405326854-014607f694d7?w=800&h=500&fit=crop",
    title: lang === "id" ? "Alam" : "Nature",
    sub:
      lang === "id"
        ? "Danau dan air terjun tropis"
        : "Tropical lakes & waterfalls",
  },
];

var transportOptions = [
  {
    name: { en: "Bandara Lasikin (LKI)", id: "Bandara Lasikin (LKI)" },
    icon: "fa-plane",
    schedule: { en: "Wings Air / Susi Air", id: "Wings Air / Susi Air" },
    duration: { en: "Flights daily", id: "Penerbangan harian" },
    price: 650000,
    color: "#6495ED",
  },
  {
    name: { en: "Pelabuhan Ferry", id: "Pelabuhan Ferry" },
    icon: "fa-ship",
    schedule: { en: "KMP Teluk Sinabang", id: "KMP Teluk Sinabang" },
    duration: { en: "Schedule varies", id: "Jadwal bervariasi" },
    price: 120000,
    color: "#40E0D0",
  },
  {
    name: { en: "Rental Mobil Simeulue", id: "Rental Mobil Simeulue" },
    icon: "fa-car-side",
    schedule: { en: "+62 851-5545-9633", id: "+62 851-5545-9633" },
    duration: { en: "Per day", id: "Per hari" },
    price: 350000,
    color: "#FF8C42",
  },
];

/* ===== STATE ===== */
var currentScreen = "home",
  currentFilter = "all",
  currentDay = 1,
  currentCurrency = "IDR",
  currentSvcTab = "transport",
  selectedPin = null;
var map = null,
  navMap = null,
  markers = [],
  satelliteLayer = null,
  topoLayer = null,
  referenceLayer = null,
  currentLayer = "satellite";
var quickCardBound = false,
  heroInterval = null,
  heroIdx = 0,
  statsAnimated = false;
var itineraryData = {
  1: [
    {
      time: "09:00",
      title: {
        en: "Arrive at Lasikin Airport",
        id: "Tiba di Bandara Lasikin",
      },
      desc: {
        en: "Wings Air from Medan. Pick up rental car.",
        id: "Wings Air dari Medan. Ambil mobil sewaan.",
      },
      icon: "fa-plane-arrival",
      cost: 0,
      color: "#6495ED",
      locId: 35,
    },
    {
      time: "10:30",
      title: {
        en: "Check in at Hotel Graha",
        id: "Check in di Hotel Graha",
      },
      desc: {
        en: "Downtown hotel near the harbor.",
        id: "Hotel di pusat kota dekat pelabuhan.",
      },
      icon: "fa-car",
      cost: 350000,
      color: "#6495ED",
      locId: 20,
    },
    {
      time: "12:00",
      title: {
        en: "Lunch at RM Ikan Bakar Bang Ajo",
        id: "Makan Siang di RM Ikan Bakar Bang Ajo",
      },
      desc: {
        en: "Fresh grilled fish by the sea.",
        id: "Ikan bakar segar di tepi laut.",
      },
      icon: "fa-utensils",
      cost: 75000,
      color: "#FF8C42",
      locId: 21,
    },
    {
      time: "14:00",
      title: {
        en: "Explore Pantai Busung",
        id: "Jelajahi Pantai Busung",
      },
      desc: {
        en: "Beautiful sunset spot near the airport.",
        id: "Spot sunset indah dekat bandara.",
      },
      icon: "fa-umbrella-beach",
      cost: 0,
      color: "#40E0D0",
      locId: 1,
    },
    {
      time: "17:30",
      title: { en: "Sunset at Batu Alafan", id: "Sunset di Batu Alafan" },
      desc: {
        en: "Iconic landmark at the western tip.",
        id: "Marka ikonik di ujung barat.",
      },
      icon: "fa-sun",
      cost: 0,
      color: "#FFC107",
      locId: 3,
    },
    {
      time: "19:00",
      title: {
        en: "Dinner at Aladdin Resto",
        id: "Makan Malam di Aladdin Resto",
      },
      desc: {
        en: "Indonesian menu and various juices.",
        id: "Menu Indonesia dan aneka jus.",
      },
      icon: "fa-bowl-food",
      cost: 65000,
      color: "#FF8C42",
      locId: 22,
    },
  ],
  2: [
    {
      time: "06:00",
      title: {
        en: "Surf at Pantai Matanurung",
        id: "Selancar di Pantai Matanurung",
      },
      desc: {
        en: "Ride 'The Peak' surf break.",
        id: "Bermain ombak di 'The Peak'.",
      },
      icon: "fa-water",
      cost: 0,
      color: "#40E0D0",
      locId: 6,
    },
    {
      time: "08:30",
      title: {
        en: "Breakfast at Dylans Retreat",
        id: "Sarapan di Dylans Retreat",
      },
      desc: {
        en: "Private area near the surf break.",
        id: "Area pribadi dekat ombak selancar.",
      },
      icon: "fa-mug-hot",
      cost: 45000,
      color: "#FF8C42",
      locId: 15,
    },
    {
      time: "10:00",
      title: {
        en: "Snorkeling at Pulau Siumat",
        id: "Snorkeling di Pulau Siumat",
      },
      desc: {
        en: "Snorkeling paradise by boat.",
        id: "Surga snorkeling via perahu.",
      },
      icon: "fa-water",
      cost: 150000,
      color: "#2ECC71",
      locId: 4,
    },
    {
      time: "13:00",
      title: {
        en: "Lunch at Warung Rayhan",
        id: "Makan Siang di Warung Rayhan",
      },
      desc: {
        en: "Local cuisine at affordable prices.",
        id: "Masakan lokal harga terjangkau.",
      },
      icon: "fa-utensils",
      cost: 40000,
      color: "#FF8C42",
      locId: 23,
    },
    {
      time: "15:00",
      title: {
        en: "Visit Air Terjun Putra Jaya",
        id: "Kunjungi Air Terjun Putra Jaya",
      },
      desc: {
        en: "Jungle trekking to natural waterfall.",
        id: "Trekking hutan ke air terjun alami.",
      },
      icon: "fa-water",
      cost: 0,
      color: "#2ECC71",
      locId: 10,
    },
    {
      time: "19:00",
      title: {
        en: "Coffee at Kopi Dari Hati",
        id: "Kopi di Kopi Dari Hati",
      },
      desc: {
        en: "Modern franchise cafe with AC.",
        id: "Kafe franchise modern dengan AC.",
      },
      icon: "fa-mug-hot",
      cost: 30000,
      color: "#9B59B6",
      locId: 28,
    },
  ],
  3: [
    {
      time: "08:00",
      title: {
        en: "Breakfast at Corner Cafe",
        id: "Sarapan di Corner Cafe",
      },
      desc: {
        en: "Filter coffee in the city center.",
        id: "Kopi filter di pusat kota.",
      },
      icon: "fa-mug-hot",
      cost: 25000,
      color: "#FF8C42",
      locId: 27,
    },
    {
      time: "09:30",
      title: {
        en: "Swalayan Al-Fath Souvenirs",
        id: "Oleh-oleh Swalayan Al-Fath",
      },
      desc: {
        en: "Supermarket for last-minute shopping.",
        id: "Supermarket untuk belanja terakhir.",
      },
      icon: "fa-store",
      cost: 150000,
      color: "#9B59B6",
      locId: 38,
    },
    {
      time: "11:00",
      title: {
        en: "Relax at Pantai Along",
        id: "Bersantai di Pantai Along",
      },
      desc: {
        en: "Beginner-friendly surf beach.",
        id: "Pantai selancar ramah pemula.",
      },
      icon: "fa-umbrella-beach",
      cost: 0,
      color: "#40E0D0",
      locId: 9,
    },
    {
      time: "13:00",
      title: {
        en: "Lunch at Dapur Mama",
        id: "Makan Siang di Dapur Mama",
      },
      desc: {
        en: "Try Memek Simeulue and traditional cakes.",
        id: "Coba Memek Simeulue dan kue tradisional.",
      },
      icon: "fa-utensils",
      cost: 35000,
      color: "#FF8C42",
      locId: 30,
    },
    {
      time: "14:30",
      title: { en: "Airport Transfer", id: "Transfer Bandara" },
      desc: {
        en: "Drive to Bandara Lasikin.",
        id: "Berkendara ke Bandara Lasikin.",
      },
      icon: "fa-car",
      cost: 150000,
      color: "#6495ED",
      locId: 35,
    },
    {
      time: "16:00",
      title: { en: "Depart Simeulue", id: "Berangkat dari Simeulue" },
      desc: {
        en: "Wings Air to Medan. Terima kasih!",
        id: "Wings Air ke Medan. Terima kasih!",
      },
      icon: "fa-plane-departure",
      cost: 0,
      color: "#6495ED",
      locId: 35,
    },
  ],
};

function qs(s) {
  return document.querySelector(s);
}
function qsa(s) {
  return document.querySelectorAll(s);
}
function showToast(m) {
  var tt = qs("#toast");
  tt.textContent = m;
  tt.classList.add("show");
  setTimeout(function () {
    tt.classList.remove("show");
  }, 2500);
}
function fmtCurr(a, c) {
  if (c === "USD") return "$" + (a / 15500).toFixed(2);
  return "IDR " + a.toLocaleString("id-ID");
}
function haversine(a, b, c, d) {
  var R = 6371,
    dL = ((c - a) * Math.PI) / 180,
    dN = ((d - b) * Math.PI) / 180,
    x =
      Math.sin(dL / 2) * Math.sin(dL / 2) +
      Math.cos((a * Math.PI) / 180) *
        Math.cos((c * Math.PI) / 180) *
        Math.sin(dN / 2) *
        Math.sin(dN / 2);
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}
function locN(l) {
  return l.name[lang] || l.name.en;
}
function locD(l) {
  return l.desc[lang] || l.desc.en;
}

/* ===== PIN SHEET ===== */
function closePinSheet() {
  qs("#pin-sheet").classList.remove("open");
  qs("#pin-overlay").classList.remove("show");
}
qs("#pin-overlay").addEventListener("click", closePinSheet);
qs("#pin-sheet-handle").addEventListener("click", closePinSheet);
(function () {
  var s = qs("#pin-sheet"),
    sy = 0,
    d = false;
  s.addEventListener(
    "touchstart",
    function (e) {
      sy = e.touches[0].clientY;
      d = true;
    },
    { passive: true },
  );
  s.addEventListener(
    "touchmove",
    function (e) {
      if (!d) return;
      if (e.touches[0].clientY - sy > 60) {
        closePinSheet();
        d = false;
      }
    },
    { passive: true },
  );
  s.addEventListener(
    "touchend",
    function () {
      d = false;
    },
    { passive: true },
  );
})();

/* ===== LANG ===== */
qsa(".lang-btn").forEach(function (b) {
  b.addEventListener("click", function () {
    qsa(".lang-btn").forEach(function (x) {
      x.classList.remove("active");
    });
    b.classList.add("active");
    lang = b.dataset.lang;
    applyLang();
    renderHome();
    renderItinerary();
    renderServices();
    renderEmergency();
    renderAccess();
    buildTripModal();
    if (selectedPin) showPinSheet(selectedPin);
  });
});

/* ===== NAV ===== */
qsa(".nav-item").forEach(function (i) {
  i.addEventListener("click", function () {
    var s = i.dataset.screen;
    if (s === currentScreen) return;
    qsa(".nav-item").forEach(function (n) {
      n.classList.remove("active");
    });
    i.classList.add("active");
    qsa(".screen").forEach(function (x) {
      x.classList.remove("active");
    });
    qs("#screen-" + s).classList.add("active");
    currentScreen = s;
    closePinSheet();
    closeAllModals();
    if (s === "map" && map)
      setTimeout(function () {
        map.invalidateSize();
      }, 100);
  });
});

function closeAllModals() {
  qs("#detail-modal").classList.remove("open");
  qs("#weather-modal").classList.remove("open");
  qs("#booking-modal").classList.remove("open");
  qs("#emg-action-modal").classList.remove("open");
  qs("#map-legend").classList.remove("show");
}

/* ===== DETAIL MODAL ===== */
function openDetailModal(title, html) {
  qs("#dm-title-bar").textContent = title;
  qs("#dm-body").innerHTML = html;
  qs("#detail-modal").classList.add("open");
}
qs("#dm-close").addEventListener("click", function () {
  qs("#detail-modal").classList.remove("open");
});

/* ===== WEATHER MODAL ===== */
qs("#weather-close").addEventListener("click", function () {
  qs("#weather-modal").classList.remove("open");
});
function openWeatherModal() {
  var html = '<div class="dm-weather-grid">';
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-temperature-half" style="color:#FF8C42"></i><div class="dww-val">28°C</div><div class="dww-label">' +
    t("weatherToday") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-cloud-sun" style="color:#FFC107"></i><div class="dww-val">29°C</div><div class="dww-label">' +
    t("weatherTomorrow") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-droplet" style="color:#6495ED"></i><div class="dww-val">78%</div><div class="dww-label">' +
    t("weatherHumidity") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-wind" style="color:#40E0D0"></i><div class="dww-val">12 km/h</div><div class="dww-label">' +
    t("weatherWind") +
    " (SW)</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-sun" style="color:#FFC107"></i><div class="dww-val">6</div><div class="dww-label">' +
    t("weatherUV") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-water" style="color:#6495ED"></i><div class="dww-val">28°C</div><div class="dww-label">' +
      lang ===
    "id"
      ? "Suhu Laut"
      : "Sea Temp" + "</div></div></div>";
  html +=
    '<div style="display:flex;gap:8px;margin-top:8px"><div class="glass2" style="flex:1;padding:12px;text-align:center;border-radius:var(--radius)"><i class="fa-solid fa-arrow-up" style="color:#FFC107;font-size:16px"></i><div style="font-size:11px;color:var(--text);font-weight:700;margin-top:4px">' +
    t("weatherSunrise") +
    '</div><div style="font-size:14px;color:#40E0D0;font-weight:800">06:15</div></div>';
  html +=
    '<div class="glass2" style="flex:1;padding:12px;text-align:center;border-radius:var(--radius)"><i class="fa-solid fa-arrow-down" style="color:#FF8C42;font-size:16px"></i><div style="font-size:11px;color:var(--text);font-weight:700;margin-top:4px">' +
    t("weatherSunset") +
    '</div><div style="font-size:14px;color:#40E0D0;font-weight:800">18:30</div></div></div>';
  html +=
    '<div class="glass2" style="padding:14px;border-radius:var(--radius);margin-top:12px"><div style="font-size:12px;font-weight:700;color:var(--text);margin-bottom:8px">' +
    (lang === "id" ? "Perkiraan 5 Hari" : "5-Day Forecast") +
    "</div>";
  var days =
    lang === "id"
      ? ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"]
      : ["Mon", "Tue", "Wed", "Thu", "Fri"];
  var icons = [
    "fa-cloud-sun",
    "fa-sun",
    "fa-cloud-rain",
    "fa-cloud-sun",
    "fa-sun",
  ];
  var highs = [29, 30, 27, 28, 31];
  var lows = [23, 24, 22, 23, 24];
  days.forEach(function (d, i) {
    html +=
      '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(64,224,208,.06)"><span style="font-size:12px;font-weight:600;color:var(--text);width:60px">' +
      d +
      '</span><i class="fa-solid ' +
      icons[i] +
      '" style="color:#FFC107;font-size:16px"></i><span style="font-size:12px;color:var(--text-dim)">' +
      lows[i] +
      '° / <b style="color:#40E0D0">' +
      highs[i] +
      "°</b></span></div>";
  });
  html += "</div>";
  openDetailModal(t("weatherForecast"), html);
  qs("#detail-modal").classList.remove("open");
  qs("#weather-body").innerHTML = html;
  qs("#weather-modal").classList.add("open");
}

/* ===== BOOKING MODAL ===== */
qs("#booking-close").addEventListener("click", function () {
  qs("#booking-modal").classList.remove("open");
});
function openBookingModal(item, svcType) {
  var html =
    '<img class="dm-img" src="' + item.img + '" alt="' + locN(item) + '">';
  html +=
    '<div class="dm-badge-row"><span class="badge badge-' +
    (item.type || svcType) +
    '">' +
    item.type +
    "</span></div>";
  html += '<div class="dm-title">' + locN(item) + "</div>";
  html += '<div class="dm-desc">' + locD(item) + "</div>";
  html +=
    '<div class="dm-section"><h3><i class="fa-solid fa-calendar-check"></i> ' +
    t("bookingTitle") +
    "</h3>";
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingName") +
    '</label><input type="text" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none" placeholder="' +
    t("bookingName") +
    '"></div>';
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingDate") +
    '</label><input type="date" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none;color-scheme:dark"></div>';
  if (svcType === "accommodation") {
    html +=
      '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
      t("bookingGuests") +
      '</label><select style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none"><option>1</option><option>2</option><option>3</option><option>4+</option></select></div>';
  }
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingPhone") +
    '</label><input type="tel" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none" placeholder="+62..."></div>';
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingNotes") +
    '</label><textarea style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none;resize:vertical;min-height:60px" placeholder="' +
    t("bookingNotes") +
    '"></textarea></div>';
  html +=
    "<button onclick=\"showToast(t('bookingToast'));document.getElementById('booking-modal').classList.remove('open')\" style=\"width:100%;padding:14px;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit;border:none;background:linear-gradient(135deg,#40E0D0,#20B2AA);color:#001a33;margin-top:8px\">" +
    t("bookingSubmit") +
    "</button>";
  html += "</div>";
  qs("#booking-body").innerHTML = html;
  qs("#booking-modal").classList.add("open");
}

/* ===== EMERGENCY ACTION MODAL ===== */
qs("#emg-action-close").addEventListener("click", function () {
  qs("#emg-action-modal").classList.remove("open");
});
function openEmgAction(type) {
  var svc = emgServices[type];
  if (!svc) return;
  qs("#emg-action-icon").className = "fa-solid " + svc.icon;
  qs("#emg-action-icon").style.color = svc.color;
  qs("#emg-action-title").textContent = locN(svc);
  qs("#emg-action-name").textContent = locN(svc);
  qs("#emg-action-address").textContent = svc.address[lang] || svc.address.en;
  qs("#emg-action-phone").textContent = svc.phone;
  qs("#emg-action-info").innerHTML =
    '<h4 style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:4px">' +
    (lang === "id" ? "Informasi Layanan" : "Service Info") +
    '</h4><p style="font-size:12px;color:var(--text-dim);line-height:1.5">' +
    (svc.info[lang] || svc.info.en) +
    "</p>";

  /* Store for nav */
  qs("#emg-action-nav").onclick = function () {
    qs("#emg-action-modal").classList.remove("open");
    var loc = {
      lat: svc.lat,
      lng: svc.lng,
      type: "service",
      name: svc.name,
      desc: { en: svc.info.en, id: svc.info.id },
      img: "",
      phone: svc.phone,
    };
    selectedPin = loc;
    startNavigation(loc);
  };
  qs("#emg-action-call").onclick = function () {
    showToast(t("callToast") + " " + svc.phone);
  };
  qs("#emg-action-modal").classList.add("open");
}
qsa(".emg-card").forEach(function (c) {
  c.addEventListener("click", function () {
    openEmgAction(c.dataset.emg);
  });
});

/* ===== COUNTING ANIMATION ===== */
function animateCount(el, target, duration, suffix) {
  var start = 0,
    startTime = null;
  suffix = suffix || "";
  function step(ts) {
    if (!startTime) startTime = ts;
    var p = Math.min((ts - startTime) / duration, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    var val = Math.floor(eased * target);
    el.textContent = val.toLocaleString("id-ID") + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ===== HOME ===== */
var cultureData = [
  {
    img: "https://bpbd.salatiga.go.id/wp-content/uploads/2021/01/18128862_605.jpg",
    title: t("culture1T"),
    desc: t("culture1D"),
    full: t("trivia1Full"),
    type: "culture",
    key: "culture1",
  },
  {
    img: "https://1001indonesia.net/asset/2022/11/Nandong-Nyanyian-Tradisional-Masyarakat-Simuelue-1.jpg",
    title: t("culture2T"),
    desc: t("culture2D"),
    full: t("trivia2Full"),
    type: "culture",
    key: "culture2",
  },
  {
    img: "https://i.ibb.co.com/hJ5q27qx/Nafi-nafi.png",
    title: t("culture3T"),
    desc: t("culture3D"),
    full: t("trivia3Full"),
    type: "culture",
    key: "culture3",
  },
  {
    img: "https://i.ibb.co.com/q3nznMwL/tari-galombang.jpg",
    title: t("culture4T"),
    desc: t("culture4D"),
    full: t("trivia4Full"),
    type: "culture",
    key: "culture4",
  },
  {
    img: "https://i.ibb.co.com/sZp3yJZ/debus.jpg",
    title: t("culture5T"),
    desc: t("culture5D"),
    full: t("trivia5Full"),
    type: "culture",
    key: "culture5",
  },
  {
    img: "https://i.ibb.co.com/tMXs450H/malaulu.jpg",
    title: t("culture6T"),
    desc: t("culture6D"),
    full: t("trivia6Full"),
    type: "culture",
    key: "culture6",
  },
  {
    img: "https://awsimages.detik.net.id/community/media/visual/2019/09/25/a2627ef7-b987-41e1-96b6-06e03d3d7949.jpeg?w=700&q=90",
    title: t("heritage1T"),
    desc: t("heritage1D"),
    full: t("trivia1Full"),
    type: "heritage",
    key: "heritage1",
  },
  {
    img: "https://www.kba.one/files/images/20250402-img-20250402-wa0000.jpg",
    title: t("heritage2T"),
    desc: t("heritage2D"),
    full: t("trivia2Full"),
    type: "heritage",
    key: "heritage2",
  },
  {
    img: "https://cdn.antaranews.com/cache/1200x800/2022/04/15/masjid_simeulue.jpeg",
    title: t("heritage3T"),
    desc: t("heritage3D"),
    full: t("trivia3Full"),
    type: "heritage",
    key: "heritage3",
  },
  {
    img: "https://www.luex.com/cms/fileadmin/_processed_/1/b/csm_simeulue-article_01_b436378703.jpg",
    title: t("heritage4T"),
    desc: t("heritage4D"),
    full: t("trivia4Full"),
    type: "heritage",
    key: "heritage4",
  },
  {
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=280&fit=crop",
    title: t("heritage5T"),
    desc: t("heritage5D"),
    full: t("trivia4Full"),
    type: "heritage",
    key: "heritage5",
  },
];

var foodData = [
  {
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=280&fit=crop",
    name: t("food1N"),
    desc: t("food1D"),
    tag: t("foodTagSweet"),
    restaurants: t("food1L"),
    key: "food1",
  },
  {
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=280&fit=crop",
    name: t("food2N"),
    desc: t("food2D"),
    tag: t("foodTagSavory"),
    restaurants: t("food2L"),
    key: "food2",
  },
  {
    img: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=280&fit=crop",
    name: t("food3N"),
    desc: t("food3D"),
    tag: t("foodTagSpicy"),
    restaurants: t("food3L"),
    key: "food3",
  },
  {
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=280&fit=crop",
    name: t("food4N"),
    desc: t("food4D"),
    tag: t("foodTagSweet"),
    restaurants: t("food4L"),
    key: "food4",
  },
  {
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=280&fit=crop",
    name: t("food5N"),
    desc: t("food5D"),
    tag: t("foodTagSavory"),
    restaurants: t("food5L"),
    key: "food5",
  },
  {
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=280&fit=crop",
    name: t("food6N"),
    desc: t("food6D"),
    tag: t("foodTagSavory"),
    restaurants: t("food6L"),
    key: "food6",
  },
];

var triviaData = [
  {
    icon: "fa-shield-halved",
    color: "#40E0D0",
    title: t("trivia1T"),
    desc: t("trivia1D"),
    full: t("trivia1Full"),
    key: "trivia1",
  },
  {
    icon: "fa-language",
    color: "#6495ED",
    title: t("trivia2T"),
    desc: t("trivia2D"),
    full: t("trivia2Full"),
    key: "trivia2",
  },
  {
    icon: "fa-paw",
    color: "#FF8C42",
    title: t("trivia3T"),
    desc: t("trivia3D"),
    full: t("trivia3Full"),
    key: "trivia3",
  },
  {
    icon: "fa-water",
    color: "#6495ED",
    title: t("trivia4T"),
    desc: t("trivia4D"),
    full: t("trivia4Full"),
    key: "trivia4",
  },
];

function renderHome() {
  /* Hero Slides */
  heroSlides = [
    {
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop",
      title: t("homeTitle"),
      sub: t("homeSubtitle"),
    },
    {
      img: "https://images.unsplash.com/photo-1513569143478-b38b2c0ef97f?w=800&h=500&fit=crop",
      title: lang === "id" ? "Selancar" : "Surfing",
      sub:
        lang === "id"
          ? "The Peak - Surga peselancar"
          : "The Peak - Surfer's Paradise",
    },
    {
      img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop",
      title: lang === "id" ? "Snorkeling" : "Snorkeling",
      sub:
        lang === "id"
          ? "Keindahan bawah laut Simeulue"
          : "Underwater beauty of Simeulue",
    },
    {
      img: "https://images.unsplash.com/photo-1439405326854-014607f694d7?w=800&h=500&fit=crop",
      title: lang === "id" ? "Alam" : "Nature",
      sub:
        lang === "id"
          ? "Danau dan air terjun tropis"
          : "Tropical lakes & waterfalls",
    },
  ];
  var heroEl = qs("#home-hero");
  heroEl.innerHTML = heroSlides
    .map(function (s, i) {
      return (
        '<div class="hero-slide ' +
        (i === 0 ? "active" : "") +
        '" style="background-image:url(' +
        s.img +
        ');background-size:cover;background-position:center"><div class="home-hero-overlay"><h1>' +
        s.title +
        "</h1><p>" +
        s.sub +
        "</p></div></div>"
      );
    })
    .join("");
  heroEl.innerHTML +=
    '<div class="home-hero-overlay" style="z-index:3;pointer-events:none"></div>';
  /* Re-render overlays properly */
  heroEl.innerHTML =
    heroSlides
      .map(function (s, i) {
        return (
          '<div class="hero-slide ' +
          (i === 0 ? "active" : "") +
          '"><img src="' +
          s.img +
          '" alt="" style="width:100%;height:100%;object-fit:cover" onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 280%22><rect fill=%22%23002a4d%22 width=%22400%22 height=%22280%22/><text fill=%22%2340E0D0%22 x=%22200%22 y=%22150%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-family=%22sans-serif%22 font-size=%2214%22>Image</text></svg>\'"><div class="home-hero-overlay"><h1>' +
          s.title +
          "</h1><p>" +
          s.sub +
          "</p></div></div>"
        );
      })
      .join("") +
    '<div class="home-hero-overlay" style="z-index:3;pointer-events:none;background:transparent"></div>';

  /* Dots */
  var dotsEl = qs("#hero-dots");
  dotsEl.innerHTML = heroSlides
    .map(function (s, i) {
      return (
        '<div class="hero-dot ' +
        (i === 0 ? "active" : "") +
        '" data-slide="' +
        i +
        '"></div>'
      );
    })
    .join("");
  dotsEl.querySelectorAll(".hero-dot").forEach(function (d) {
    d.addEventListener("click", function () {
      goToSlide(parseInt(d.dataset.slide));
    });
  });

  /* Auto slide */
  clearInterval(heroInterval);
  heroIdx = 0;
  heroInterval = setInterval(function () {
    heroIdx = (heroIdx + 1) % heroSlides.length;
    goToSlide(heroIdx);
  }, 5000);

  /* Weather bar */
  qs("#weather-bar").innerHTML =
    '<div class="wb-icon">☀️</div><div class="wb-text"><h5>' +
    t("infoWeatherTitle") +
    "</h5><p>28°C — " +
    (lang === "id" ? "Berawan sebagian" : "Partly cloudy") +
    '</p></div><div class="wb-temp">28°</div><i class="fa-solid fa-chevron-right" style="color:var(--text-dim);font-size:12px"></i>';
  qs("#weather-bar").onclick = openWeatherModal;

  /* Stats with animation */
  qs("#home-stats").innerHTML =
    '<div class="stat-card glass2"><div class="stat-val" id="stat-pop">0</div><div class="stat-label">' +
    t("statPopulation") +
    '</div></div><div class="stat-card glass2"><div class="stat-val" id="stat-area">0</div><div class="stat-label">' +
    t("statArea") +
    ' km\u00B2</div></div><div class="stat-card glass2"><div class="stat-val" id="stat-vill">0</div><div class="stat-label">' +
    t("statVillages") +
    "</div></div>";
  if (!statsAnimated) {
    statsAnimated = true;
    setTimeout(function () {
      animateCount(qs("#stat-pop"), 84000, 1500);
      animateCount(qs("#stat-area"), 2051, 2000);
      animateCount(qs("#stat-vill"), 138, 1800);
    }, 300);
  }

  /* Quick cards */
  qs("#home-quick").innerHTML =
    '<div class="quick-card glass2" data-qs="map"><div class="qc-icon" style="background:rgba(64,224,208,.12);color:#40E0D0"><i class="fa-solid fa-map-location-dot"></i></div><div class="qc-text"><h4>' +
    t("qExplore") +
    "</h4><p>" +
    t("qExploreD") +
    '</p></div></div><div class="quick-card glass2" data-qs="map-tourism"><div class="qc-icon" style="background:rgba(64,224,208,.12);color:#40E0D0"><i class="fa-solid fa-umbrella-beach"></i></div><div class="qc-text"><h4>' +
    t("qTourism") +
    "</h4><p>" +
    t("qTourismD") +
    '</p></div></div><div class="quick-card glass2" data-qs="itinerary"><div class="qc-icon" style="background:rgba(255,193,7,.12);color:#FFC107"><i class="fa-solid fa-route"></i></div><div class="qc-text"><h4>' +
    t("qPlan") +
    "</h4><p>" +
    t("qPlanD") +
    '</p></div></div><div class="quick-card glass2" data-qs="services-food"><div class="qc-icon" style="background:rgba(255,140,66,.12);color:#FF8C42"><i class="fa-solid fa-utensils"></i></div><div class="qc-text"><h4>' +
    t("qCulinary") +
    "</h4><p>" +
    t("qCulinaryD") +
    "</p></div></div>";
  qsa(".quick-card").forEach(function (c) {
    c.addEventListener("click", function () {
      var q = c.dataset.qs;
      if (q.indexOf("map") === 0) {
        qsa(".nav-item").forEach(function (n) {
          n.classList.remove("active");
        });
        qsa(".nav-item")[1].classList.add("active");
        qsa(".screen").forEach(function (x) {
          x.classList.remove("active");
        });
        qs("#screen-map").classList.add("active");
        currentScreen = "map";
        if (map)
          setTimeout(function () {
            map.invalidateSize();
            if (q === "map-tourism") {
              currentFilter = "tourism";
              updateMarkers();
              qs("#search-input").value = "";
              qsa(".chip").forEach(function (ch) {
                ch.classList.remove("active");
              });
              qsa(".chip")[1].classList.add("active");
            }
          }, 100);
      } else if (q === "itinerary") {
        qsa(".nav-item").forEach(function (n) {
          n.classList.remove("active");
        });
        qsa(".nav-item")[2].classList.add("active");
        qsa(".screen").forEach(function (x) {
          x.classList.remove("active");
        });
        qs("#screen-itinerary").classList.add("active");
        currentScreen = "itinerary";
      } else if (q === "services-food") {
        qsa(".nav-item").forEach(function (n) {
          n.classList.remove("active");
        });
        qsa(".nav-item")[3].classList.add("active");
        qsa(".screen").forEach(function (x) {
          x.classList.remove("active");
        });
        qs("#screen-services").classList.add("active");
        currentScreen = "services";
        currentSvcTab = "food";
        qsa(".svc-tab").forEach(function (tb) {
          tb.classList.remove("active");
        });
        qsa(".svc-tab")[2].classList.add("active");
        ["transport", "stay", "food", "public"].forEach(function (s) {
          qs("#svc-" + s).style.display = s === "food" ? "" : "none";
        });
      }
    });
  });

  /* Culture cards */
  qs("#home-culture").innerHTML = cultureData
    .map(function (c, i) {
      var tagCls =
        c.type === "heritage" ? "card-type-heritage" : "card-type-culture";
      var tagTxt = c.type === "heritage" ? t("typeHeritage") : t("typeCulture");
      return (
        '<div class="culture-card glass2" data-cidx="' +
        i +
        '"><img src="' +
        c.img +
        '" alt="' +
        c.title +
        '" loading="lazy"><div class="culture-card-body"><span class="card-type-tag ' +
        tagCls +
        '">' +
        tagTxt +
        "</span><h4>" +
        c.title +
        "</h4><p>" +
        c.desc +
        "</p></div></div>"
      );
    })
    .join("");
  qsa(".culture-card").forEach(function (c) {
    c.addEventListener("click", function () {
      var idx = parseInt(c.dataset.cidx);
      var cd = cultureData[idx];
      var html =
        '<img class="dm-img" src="' + cd.img + '" alt="' + cd.title + '">';
      html +=
        '<div class="dm-badge-row"><span class="badge ' +
        (cd.type === "heritage" ? "badge-heritage" : "badge-culture") +
        '">' +
        (cd.type === "heritage" ? t("typeHeritage") : t("typeCulture")) +
        "</span></div>";
      html += '<div class="dm-title">' + cd.title + "</div>";
      html += '<div class="dm-desc">' + cd.full + "</div>";
      openDetailModal(cd.title, html);
    });
  });

  /* Food cards */
  qs("#home-food").innerHTML = foodData
    .map(function (f, i) {
      return (
        '<div class="food-card glass2" data-fidx="' +
        i +
        '"><img src="' +
        f.img +
        '" alt="' +
        f.name +
        '" loading="lazy"><span class="food-tag">' +
        f.tag +
        '</span><div class="food-card-body"><h4>' +
        f.name +
        "</h4><p>" +
        f.desc +
        "</p></div></div>"
      );
    })
    .join("");
  qsa(".food-card").forEach(function (c) {
    c.addEventListener("click", function () {
      var idx = parseInt(c.dataset.fidx);
      var fd = foodData[idx];
      var html =
        '<img class="dm-img" src="' + fd.img + '" alt="' + fd.name + '">';
      html +=
        '<div class="dm-badge-row"><span class="badge badge-culinary">' +
        fd.tag +
        "</span></div>";
      html += '<div class="dm-title">' + fd.name + "</div>";
      html += '<div class="dm-desc">' + fd.desc + "</div>";
      html +=
        '<div class="dm-section"><h3><i class="fa-solid fa-store"></i> ' +
        t("whereToEat") +
        "</h3>";
      /* Find restaurant locations */
      var restNames = fd.restaurants.split(", ");
      restNames.forEach(function (rn) {
        var rLoc = locations.filter(function (l) {
          return locN(l).toLowerCase().indexOf(rn.toLowerCase().trim()) > -1;
        })[0];
        if (rLoc) {
          html +=
            '<div class="dm-rec-card glass2" data-rlid="' +
            rLoc.id +
            '"><img src="' +
            rLoc.img +
            '" alt="' +
            locN(rLoc) +
            '"><div class="dmrc-info"><h5>' +
            locN(rLoc) +
            "</h5><p>" +
            locD(rLoc) +
            '</p></div><span class="dmrc-dist"><i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
            haversine(USER_LAT, USER_LNG, rLoc.lat, rLoc.lng).toFixed(1) +
            " km</span></div>";
        } else {
          html +=
            '<div class="dm-rec-card glass2"><div style="width:50px;height:50px;border-radius:10px;background:rgba(255,140,66,.12);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="fa-solid fa-utensils" style="color:#FF8C42"></i></div><div class="dmrc-info"><h5>' +
            rn +
            "</h5><p>" +
            fd.desc +
            "</p></div></div>";
        }
      });
      html += "</div>";
      openDetailModal(fd.name, html);
      /* Bind restaurant card clicks to map */
      setTimeout(function () {
        qsa(".dm-rec-card[data-rlid]").forEach(function (rc) {
          rc.addEventListener("click", function () {
            var lid = parseInt(rc.dataset.rlid);
            var ll = locations.filter(function (x) {
              return x.id === lid;
            })[0];
            if (ll) {
              qs("#detail-modal").classList.remove("open");
              switchToMap();
              setTimeout(function () {
                showPinSheet(ll);
              }, 300);
            }
          });
        });
      }, 100);
    });
  });

  /* Trivia */
  qs("#home-trivia").innerHTML = triviaData
    .map(function (tr, i) {
      return (
        '<div class="trivia-item glass2" data-tidx="' +
        i +
        '"><div class="trivia-icon" style="background:' +
        tr.color +
        "18;color:" +
        tr.color +
        '"><i class="fa-solid ' +
        tr.icon +
        '"></i></div><div class="trivia-text"><h4>' +
        tr.title +
        "</h4><p>" +
        tr.desc +
        '</p></div><i class="fa-solid fa-chevron-right" style="color:var(--text-dim);font-size:10px;align-self:center"></i></div>'
      );
    })
    .join("");
  qsa(".trivia-item").forEach(function (c) {
    c.addEventListener("click", function () {
      var idx = parseInt(c.dataset.tidx);
      var td = triviaData[idx];
      var html =
        '<div style="text-align:center;padding:20px 0"><div style="width:64px;height:64px;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;font-size:28px;background:' +
        td.color +
        "18;color:" +
        td.color +
        '"><i class="fa-solid ' +
        td.icon +
        '"></i></div></div>';
      html +=
        '<div class="dm-title" style="text-align:center">' +
        td.title +
        "</div>";
      html +=
        '<div class="dm-desc" style="text-align:center">' + td.full + "</div>";
      openDetailModal(td.title, html);
    });
  });
}

function goToSlide(idx) {
  heroIdx = idx;
  qsa(".hero-slide").forEach(function (s, i) {
    s.classList.toggle("active", i === idx);
  });
  qsa(".hero-dot").forEach(function (d, i) {
    d.classList.toggle("active", i === idx);
  });
}

function switchToMap() {
  qsa(".nav-item").forEach(function (n) {
    n.classList.remove("active");
  });
  qsa(".nav-item")[1].classList.add("active");
  qsa(".screen").forEach(function (x) {
    x.classList.remove("active");
  });
  qs("#screen-map").classList.add("active");
  currentScreen = "map";
  if (map) map.invalidateSize();
}

/* ===== MAP ===== */
function initMap() {
  try {
    map = L.map("map-container", {
      center: [2.48, 96.38],
      zoom: 11,
      zoomControl: false,
      attributionControl: true,
    });
    satelliteLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Esri", maxZoom: 18 },
    );
    topoLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Esri", maxZoom: 19 },
    );
    satelliteLayer.addTo(map);
    currentLayer = "satellite";
    referenceLayer = L.tileLayer(
      "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 18, opacity: 0.9 },
    ).addTo(map);
    var uI = L.divIcon({
      className: "",
      html: '<div style="width:16px;height:16px;background:#40E0D0;border:3px solid rgba(64,224,208,.3);border-radius:50%;box-shadow:0 0 12px rgba(64,224,208,.4)"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
    L.marker([USER_LAT, USER_LNG], {
      icon: uI,
      interactive: false,
    }).addTo(map);
    var tI = {
      tourism: "fa-umbrella-beach",
      accommodation: "fa-bed",
      culinary: "fa-utensils",
      service: "fa-building-columns",
    };
    locations.forEach(function (l) {
      var ic = L.divIcon({
        className: "",
        html:
          '<div class="custom-pin pin-' +
          l.type +
          '"><i class="fa-solid ' +
          tI[l.type] +
          '"></i></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });
      var m = L.marker([l.lat, l.lng], { icon: ic }).addTo(map);
      m.on("click", function () {
        showPinSheet(l);
      });
      markers.push({ marker: m, data: l });
    });
    map.on("click", function () {
      closePinSheet();
      qs("#search-dropdown").style.display = "none";
    });

    /* Legend */
    var legendHtml =
      '<div style="font-size:11px;font-weight:700;color:var(--text);margin-bottom:8px">' +
      t("legend") +
      "</div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#40E0D0,#20B2AA)"></div><span class="legend-label">' +
      t("legendTourism") +
      "</span></div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#6495ED,#4169E1)"></div><span class="legend-label">' +
      t("legendAccommodation") +
      "</span></div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#FF8C42,#e67e22)"></div><span class="legend-label">' +
      t("legendCulinary") +
      "</span></div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#9B59B6,#8E44AD)"></div><span class="legend-label">' +
      t("legendService") +
      "</span></div>";
    qs("#map-legend").innerHTML = legendHtml;
  } catch (e) {
    console.error("Map init error:", e);
  }
}

function updateMarkers() {
  if (!map) return;
  markers.forEach(function (m) {
    var s = currentFilter === "all" || m.data.type === currentFilter;
    if (s && !map.hasLayer(m.marker)) m.marker.addTo(map);
    if (!s && map.hasLayer(m.marker)) map.removeLayer(m.marker);
  });
}

/* Search suggestions */
var searchInput = qs("#search-input");
var searchDropdown = qs("#search-dropdown");
searchInput.addEventListener("input", function (e) {
  var q = e.target.value.toLowerCase().trim();
  if (!q) {
    searchDropdown.style.display = "none";
    currentFilter = "all";
    qsa(".chip").forEach(function (c) {
      c.classList.remove("active");
    });
    qsa(".chip")[0].classList.add("active");
    updateMarkers();
    return;
  }
  var results = locations.filter(function (l) {
    var n = locN(l).toLowerCase(),
      d = locD(l).toLowerCase();
    return n.indexOf(q) !== -1 || d.indexOf(q) !== -1;
  });
  if (results.length === 0) {
    searchDropdown.style.display = "none";
    return;
  }
  searchDropdown.innerHTML = results
    .slice(0, 8)
    .map(function (r) {
      var dist = haversine(USER_LAT, USER_LNG, r.lat, r.lng).toFixed(1);
      var tI2 = {
        tourism: "fa-umbrella-beach",
        accommodation: "fa-bed",
        culinary: "fa-utensils",
        service: "fa-building-columns",
      };
      var tc2 = {
        tourism: "#40E0D0",
        accommodation: "#6495ED",
        culinary: "#FF8C42",
        service: "#9B59B6",
      };
      return (
        '<div class="search-item" data-sid="' +
        r.id +
        '"><div class="si-icon" style="background:' +
        tc2[r.type] +
        "18;color:" +
        tc2[r.type] +
        '"><i class="fa-solid ' +
        tI2[r.type] +
        '"></i></div><div class="si-text"><h5>' +
        locN(r) +
        "</h5><p>" +
        locD(r) +
        '</p></div><span class="si-dist">' +
        dist +
        " km</span></div>"
      );
    })
    .join("");
  searchDropdown.style.display = "block";
  searchDropdown.querySelectorAll(".search-item").forEach(function (si) {
    si.addEventListener("click", function () {
      var lid = parseInt(si.dataset.sid);
      var ll = locations.filter(function (x) {
        return x.id === lid;
      })[0];
      if (ll) {
        searchInput.value = locN(ll);
        searchDropdown.style.display = "none";
        showPinSheet(ll);
      }
    });
  });
  /* Also filter markers */
  markers.forEach(function (m) {
    var n = locN(m.data).toLowerCase(),
      d = locD(m.data).toLowerCase(),
      ok = n.indexOf(q) !== -1 || d.indexOf(q) !== -1;
    if (ok && !map.hasLayer(m.marker)) m.marker.addTo(map);
    if (!ok && map.hasLayer(m.marker)) map.removeLayer(m.marker);
  });
});
searchInput.addEventListener("focus", function () {
  if (searchInput.value.trim()) searchInput.dispatchEvent(new Event("input"));
});
document.addEventListener("click", function (e) {
  if (!e.target.closest("#search-bar") && !e.target.closest("#search-dropdown"))
    searchDropdown.style.display = "none";
});

qs("#btn-layer").addEventListener("click", function () {
  if (!map) return;
  if (referenceLayer && map.hasLayer(referenceLayer))
    map.removeLayer(referenceLayer);
  if (currentLayer === "satellite") {
    map.removeLayer(satelliteLayer);
    topoLayer.addTo(map);
    currentLayer = "topo";
    qs("#btn-layer").querySelector("i").className = "fa-solid fa-satellite";
    showToast(t("topoView"));
  } else {
    map.removeLayer(topoLayer);
    satelliteLayer.addTo(map);
    currentLayer = "satellite";
    qs("#btn-layer").querySelector("i").className = "fa-solid fa-map";
    showToast(t("satelliteView"));
  }
  referenceLayer.addTo(map);
});
qsa(".chip").forEach(function (c) {
  c.addEventListener("click", function () {
    qsa(".chip").forEach(function (x) {
      x.classList.remove("active");
    });
    c.classList.add("active");
    currentFilter = c.dataset.filter;
    searchInput.value = "";
    searchDropdown.style.display = "none";
    updateMarkers();
  });
});
qs("#btn-locate").addEventListener("click", function () {
  if (map) map.flyTo([USER_LAT, USER_LNG], 14, { duration: 1 });
  showToast(t("locatingToast"));
});
qs("#btn-reset").addEventListener("click", function () {
  if (map) map.flyTo([2.48, 96.38], 11, { duration: 1 });
  closePinSheet();
  searchInput.value = "";
  searchDropdown.style.display = "none";
  currentFilter = "all";
  qsa(".chip").forEach(function (c) {
    c.classList.remove("active");
  });
  qsa(".chip")[0].classList.add("active");
  updateMarkers();
});
qs("#btn-legend").addEventListener("click", function () {
  qs("#map-legend").classList.toggle("show");
});

function showPinSheet(loc) {
  selectedPin = loc;
  if (map) map.flyTo([loc.lat, loc.lng], 14, { duration: 1 });
  qs("#pin-img").src = loc.img;
  qs("#pin-img").alt = locN(loc);
  qs("#pin-name").textContent = locN(loc);
  qs("#pin-desc").textContent = locD(loc);
  var dist = haversine(USER_LAT, USER_LNG, loc.lat, loc.lng);
  qs("#pin-distance").innerHTML =
    '<i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
    dist.toFixed(1) +
    " km";
  var b = qs("#pin-badge");
  b.className = "badge badge-" + loc.type;
  b.textContent = loc.type.charAt(0).toUpperCase() + loc.type.slice(1);
  var hasPhone = loc.phone && loc.phone !== "-";
  qs("#pin-call-row").hidden = !hasPhone;
  qs("#pin-save").innerHTML =
    '<i class="fa-regular fa-bookmark" style="margin-right:4px"></i>' +
    t("btnSave");
  qs("#pin-sheet").classList.add("open");
  qs("#pin-overlay").classList.add("show");
}
qs("#pin-navigate").addEventListener("click", function () {
  if (selectedPin) startNavigation(selectedPin);
});
qs("#pin-save").addEventListener("click", function () {
  var i = this.querySelector("i");
  if (i.classList.contains("fa-regular")) {
    i.classList.remove("fa-regular");
    i.classList.add("fa-solid");
    this.innerHTML =
      '<i class="fa-solid fa-bookmark" style="margin-right:4px"></i>' +
      t("btnSave");
    showToast(locN(selectedPin) + " " + t("savedToast"));
  } else {
    i.classList.remove("fa-solid");
    i.classList.add("fa-regular");
    this.innerHTML =
      '<i class="fa-regular fa-bookmark" style="margin-right:4px"></i>' +
      t("btnSave");
    showToast(t("removedToast"));
  }
});
qs("#pin-call").addEventListener("click", function () {
  if (selectedPin) showToast(t("callToast") + " " + selectedPin.phone + "...");
});

function startNavigation(loc) {
  closePinSheet();
  var dist = haversine(USER_LAT, USER_LNG, loc.lat, loc.lng),
    etaMin = Math.round((dist / 35) * 60),
    etaStr =
      etaMin < 60
        ? etaMin + " min"
        : Math.floor(etaMin / 60) + "h " + (etaMin % 60) + "m";
  qs("#nav-dest-name").textContent = locN(loc);
  qs("#nav-dest-dist").textContent = dist.toFixed(1) + " km";
  qs("#nav-eta").textContent = etaStr;
  var steps = genNavSteps(loc, dist);
  qs("#nav-steps").innerHTML = steps
    .map(function (s) {
      return (
        '<div class="nav-step"><div class="step-icon" style="background:' +
        s.color +
        "22;color:" +
        s.color +
        '"><i class="fa-solid ' +
        s.icon +
        '"></i></div><div><div class="step-text">' +
        (s.text[lang] || s.text.en) +
        '</div><div style="font-size:10px;color:var(--text-dim);margin-top:2px">' +
        s.dist +
        "</div></div></div>"
      );
    })
    .join("");
  qs("#nav-panel").classList.add("open");
  setTimeout(function () {
    try {
      if (navMap) {
        navMap.remove();
        navMap = null;
      }
      navMap = L.map("nav-map", {
        center: [USER_LAT, USER_LNG],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      });
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18 },
      ).addTo(navMap);
      L.tileLayer(
        "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18, opacity: 0.9 },
      ).addTo(navMap);
      var uI = L.divIcon({
        className: "",
        html: '<div style="width:14px;height:14px;background:#40E0D0;border:2px solid rgba(64,224,208,.3);border-radius:50%;box-shadow:0 0 8px rgba(64,224,208,.4)"></div>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      L.marker([USER_LAT, USER_LNG], {
        icon: uI,
        interactive: false,
      }).addTo(navMap);
      var tI2 = {
        tourism: "fa-umbrella-beach",
        accommodation: "fa-bed",
        culinary: "fa-utensils",
        service: "fa-building-columns",
      };
      var dI = L.divIcon({
        className: "",
        html:
          '<div class="custom-pin pin-' +
          loc.type +
          '"><i class="fa-solid ' +
          tI2[loc.type] +
          '"></i></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });
      L.marker([loc.lat, loc.lng], { icon: dI }).addTo(navMap);
      var pts = genRoutePts(USER_LAT, USER_LNG, loc.lat, loc.lng);
      L.polyline(pts, {
        color: "#40E0D0",
        weight: 4,
        opacity: 0.8,
        dashArray: "8,6",
      }).addTo(navMap);
      navMap.fitBounds(
        [
          [USER_LAT, USER_LNG],
          [loc.lat, loc.lng],
        ],
        { padding: [40, 40] },
      );
    } catch (e) {
      console.error("Nav map error:", e);
    }
  }, 100);
}
function genRoutePts(a, b, c, d) {
  var p = [],
    n = 8;
  for (var i = 0; i <= n; i++) {
    var f = i / n,
      la = a + (c - a) * f,
      lo = b + (d - b) * f,
      o = Math.sin(f * Math.PI) * 0.012 * (1 + Math.random() * 0.4);
    p.push([la + o * Math.cos(f * 5), lo + o * Math.sin(f * 5)]);
  }
  return p;
}
function genNavSteps(l, d) {
  var sW = l.lng < USER_LNG,
    sS = l.lat < USER_LAT,
    dL = sS
      ? lang === "id"
        ? "Selatan"
        : "South"
      : lang === "id"
        ? "Utara"
        : "North",
    dO = sW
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
      dist: (d * 0.15).toFixed(1) + " km",
    },
    {
      icon: "fa-diamond-turn-right",
      color: "#6495ED",
      text: {
        en: "Turn toward coastal road",
        id: "Belok ke arah jalan pesisir",
      },
      dist: (d * 0.6).toFixed(1) + " km",
    },
    {
      icon: "fa-flag-checkered",
      color: "#FFC107",
      text: {
        en: "Arrive at " + l.name.en,
        id: "Tiba di " + (l.name.id || l.name.en),
      },
      dist: (d * 0.25).toFixed(1) + " km",
    },
  ];
}
qs("#nav-close").addEventListener("click", stopNavigation);
qs("#nav-cancel-btn").addEventListener("click", stopNavigation);
qs("#nav-start-btn").addEventListener("click", function () {
  showToast(
    t("navigatingToast") + " " + (selectedPin ? locN(selectedPin) : "") + "...",
  );
});
function stopNavigation() {
  qs("#nav-panel").classList.remove("open");
  if (navMap) {
    try {
      navMap.remove();
    } catch (e) {}
    navMap = null;
  }
  setTimeout(function () {
    if (map) map.invalidateSize();
  }, 200);
}

/* ===== ITINERARY ===== */
function renderItinerary() {
  /* Dynamic days */
  var dayCount = Object.keys(itineraryData).length;
  qs("#itin-subtitle-text").textContent = t("itineraryDynamic").replace(
    "{n}",
    dayCount,
  );
  var datesCont = qs("#itin-dates-container");
  datesCont.innerHTML = "";
  for (var d = 1; d <= dayCount; d++) {
    var btn = document.createElement("button");
    btn.className = "itin-date" + (d === currentDay ? " active" : "");
    btn.dataset.day = d;
    btn.textContent = (lang === "id" ? "Hari" : "Day") + " " + d;
    btn.addEventListener("click", function () {
      qsa(".itin-date").forEach(function (x) {
        x.classList.remove("active");
      });
      this.classList.add("active");
      currentDay = parseInt(this.dataset.day);
      renderItinerary();
    });
    datesCont.appendChild(btn);
  }

  var c = qs("#timeline"),
    d = itineraryData[currentDay] || [];
  c.innerHTML = d
    .map(function (it, i) {
      return (
        '<div class="tl-item" style="animation:fadeUp .35s ' +
        i * 0.06 +
        's both" data-locid="' +
        (it.locId || "") +
        '"><div class="tl-node" style="background:' +
        it.color +
        "18;color:" +
        it.color +
        ";border:2px solid " +
        it.color +
        '40"><i class="fa-solid ' +
        it.icon +
        '" style="font-size:9px"></i></div><div class="tl-content glass2"><div class="tl-time">' +
        it.time +
        '</div><div class="tl-title">' +
        (it.title[lang] || it.title.en) +
        '</div><div class="tl-desc">' +
        (it.desc[lang] || it.desc.en) +
        "</div>" +
        (it.cost > 0
          ? '<div class="tl-cost">' +
            fmtCurr(it.cost, currentCurrency) +
            "</div>"
          : '<div class="tl-cost" style="color:#2ECC71">' +
            t("free") +
            "</div>") +
        '<div style="font-size:10px;color:#40E0D0;margin-top:6px;cursor:pointer"><i class="fa-solid fa-map-location-dot" style="margin-right:3px"></i>' +
        t("viewMapAction") +
        "</div></div></div>"
      );
    })
    .join("");
  updateBudget();

  /* Bind timeline item clicks to map */
  qsa(".tl-item").forEach(function (tl) {
    tl.addEventListener("click", function () {
      var lid = tl.dataset.locid;
      if (!lid) return;
      var loc = locations.filter(function (x) {
        return x.id === parseInt(lid);
      })[0];
      if (!loc) return;
      switchToMap();
      setTimeout(function () {
        showPinSheet(loc);
      }, 300);
    });
  });
}

function updateBudget() {
  var total = 0,
    count = 0;
  Object.values(itineraryData).forEach(function (d) {
    d.forEach(function (i) {
      if (i.cost > 0) {
        total += i.cost;
        count++;
      }
    });
  });
  qs("#bw-act").textContent = count;
  qs("#bw-sub").textContent = fmtCurr(total, currentCurrency);
  qs("#bw-total").textContent = fmtCurr(total, currentCurrency);
}
qsa(".curr-btn").forEach(function (b) {
  b.addEventListener("click", function () {
    qsa(".curr-btn").forEach(function (x) {
      x.classList.remove("active");
    });
    b.classList.add("active");
    currentCurrency = b.dataset.curr;
    renderItinerary();
    renderServices();
  });
});

/* ===== TRIP BUILDER ===== */
var interests = [
  {
    id: "tourism",
    icon: "fa-umbrella-beach",
    label: { en: "Tourism", id: "Wisata" },
  },
  {
    id: "culinary",
    icon: "fa-utensils",
    label: { en: "Culinary", id: "Kuliner" },
  },
  { id: "nature", icon: "fa-leaf", label: { en: "Nature", id: "Alam" } },
];
var budgets = [
  {
    id: "budget",
    icon: "fa-coins",
    label: { en: "Budget", id: "Hemat" },
    maxMeal: 40000,
    maxStay: 150000,
  },
  {
    id: "mid",
    icon: "fa-wallet",
    label: { en: "Mid-Range", id: "Menengah" },
    maxMeal: 80000,
    maxStay: 350000,
  },
  {
    id: "luxury",
    icon: "fa-gem",
    label: { en: "Comfort", id: "Nyaman" },
    maxMeal: 150000,
    maxStay: 600000,
  },
];
var selectedInterests = [],
  selectedTripDays = 3,
  selectedBudget = "mid",
  generatedTrip = null;

function buildTripModal() {
  qs("#trip-prefs").innerHTML = interests
    .map(function (i) {
      return (
        '<button class="trip-pref ' +
        (selectedInterests.indexOf(i.id) !== -1 ? "selected" : "") +
        '" data-interest="' +
        i.id +
        '"><i class="fa-solid ' +
        i.icon +
        '" style="margin-right:4px"></i>' +
        (i.label[lang] || i.label.en) +
        "</button>"
      );
    })
    .join("");
  qsa("#trip-prefs .trip-pref").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.dataset.interest,
        idx = selectedInterests.indexOf(id);
      if (idx > -1) {
        selectedInterests.splice(idx, 1);
        b.classList.remove("selected");
      } else {
        selectedInterests.push(id);
        b.classList.add("selected");
      }
    });
  });
  qs("#trip-days").innerHTML = [1, 2, 3, 4, 5]
    .map(function (d) {
      return (
        '<button class="trip-day-opt ' +
        (selectedTripDays === d ? "selected" : "") +
        '" data-days="' +
        d +
        '">' +
        d +
        "</button>"
      );
    })
    .join("");
  qsa("#trip-days .trip-day-opt").forEach(function (b) {
    b.addEventListener("click", function () {
      qsa("#trip-days .trip-day-opt").forEach(function (x) {
        x.classList.remove("selected");
      });
      b.classList.add("selected");
      selectedTripDays = parseInt(b.dataset.days);
    });
  });
  qs("#trip-budgets").innerHTML = budgets
    .map(function (b) {
      return (
        '<button class="trip-pref ' +
        (selectedBudget === b.id ? "selected" : "") +
        '" data-budget="' +
        b.id +
        '"><i class="fa-solid ' +
        b.icon +
        '" style="margin-right:4px"></i>' +
        (b.label[lang] || b.label.en) +
        "</button>"
      );
    })
    .join("");
  qsa("#trip-budgets .trip-pref").forEach(function (b) {
    b.addEventListener("click", function () {
      qsa("#trip-budgets .trip-pref").forEach(function (x) {
        x.classList.remove("selected");
      });
      b.classList.add("selected");
      selectedBudget = b.dataset.budget;
    });
  });
}

function generateSmartTrip() {
  var budget = budgets.filter(function (b) {
      return b.id === selectedBudget;
    })[0],
    days = selectedTripDays,
    trip = {},
    pool = [];
  if (
    selectedInterests.indexOf("tourism") !== -1 ||
    selectedInterests.indexOf("nature") !== -1
  )
    pool = pool.concat(
      locations.filter(function (l) {
        return l.type === "tourism";
      }),
    );
  if (selectedInterests.indexOf("culinary") !== -1)
    pool = pool.concat(
      locations.filter(function (l) {
        return l.type === "culinary";
      }),
    );
  var usedPool =
    pool.length > 0
      ? pool
      : locations.filter(function (l) {
          return l.type === "tourism" || l.type === "culinary";
        });
  var mealCost = budget.maxMeal;
  var stayLoc =
    locations.filter(function (l) {
      return l.type === "accommodation";
    })[0] || locations[0];
  var culLocs = locations.filter(function (l) {
    return l.type === "culinary";
  });
  for (var d = 1; d <= days; d++) {
    var items = [];
    items.push({
      time: d === 1 ? "09:00" : 6 + d + "0:00",
      title:
        d === 1
          ? {
              en: "Arrive at Bandara Lasikin",
              id: "Tiba di Bandara Lasikin",
            }
          : { en: "Breakfast", id: "Sarapan" },
      desc:
        d === 1
          ? {
              en: "Welcome to Simeulue!",
              id: "Selamat datang di Simeulue!",
            }
          : { en: "Start your day right", id: "Mulai hari dengan baik" },
      icon: d === 1 ? "fa-plane-arrival" : "fa-mug-hot",
      cost: d === 1 ? 0 : Math.round(mealCost * 0.4),
      color: d === 1 ? "#6495ED" : "#FF8C42",
      locId: d === 1 ? 35 : null,
    });
    items.push({
      time: d === 1 ? "10:30" : "08:30",
      title: {
        en: "Check in at Accommodation",
        id: "Check in Penginapan",
      },
      desc: {
        en: "Settle in and get ready.",
        id: "Bersiap dan istirahat.",
      },
      icon: "fa-car",
      cost: budget.maxStay,
      color: "#6495ED",
      locId: stayLoc.id,
    });
    var mornAct = usedPool[(d - 1) % usedPool.length];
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
      title: {
        en: "Lunch at Local Warung",
        id: "Makan Siang Warung Lokal",
      },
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
    var aftAct = usedPool[(d + 1) % usedPool.length];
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
        desc: {
          en: "Drive to Bandara Lasikin.",
          id: "Berkendara ke Bandara Lasikin.",
        },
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

qs("#btn-recommend").addEventListener("click", function () {
  selectedInterests = ["tourism", "nature"];
  selectedTripDays = 3;
  selectedBudget = "mid";
  buildTripModal();
  var rec = generateSmartTrip();
  displayTripResult(rec, t("recTourism"), t("recTourismDesc"));
  qs("#trip-modal").classList.add("open");
});
qs("#btn-create-trip").addEventListener("click", function () {
  if (selectedInterests.length === 0)
    selectedInterests = ["tourism", "culinary"];
  buildTripModal();
  qs("#trip-result").classList.remove("show");
  qs("#trip-modal").classList.add("open");
});
qs("#trip-close").addEventListener("click", function () {
  qs("#trip-modal").classList.remove("open");
});
qs("#trip-generate").addEventListener("click", function () {
  if (selectedInterests.length === 0) {
    showToast(
      lang === "id"
        ? "Pilih minimal satu minat"
        : "Select at least one interest",
    );
    return;
  }
  generatedTrip = generateSmartTrip();
  displayTripResult(
    generatedTrip,
    t("recTourism"),
    selectedInterests
      .map(function (i) {
        var found = interests.filter(function (x) {
          return x.id === i;
        })[0];
        return found ? found.label[lang] || found.label.en : "";
      })
      .join(", "),
  );
});
function displayTripResult(trip, title, desc) {
  qs("#trip-result-title").textContent = title;
  qs("#trip-result-sub").textContent = desc;
  var html = "";
  Object.keys(trip).forEach(function (day) {
    var items = trip[day];
    html +=
      '<div style="margin-bottom:12px"><div style="font-size:12px;font-weight:700;color:#40E0D0;margin-bottom:6px">' +
      (lang === "id" ? "Hari" : "Day") +
      " " +
      day +
      "</div>";
    items.forEach(function (it) {
      html +=
        '<div style="display:flex;gap:8px;margin-bottom:6px;padding-left:8px"><div style="width:4px;background:' +
        it.color +
        ';border-radius:2px;flex-shrink:0"></div><div><div style="font-size:11px;font-weight:700;color:var(--text)">' +
        it.time +
        " — " +
        (it.title[lang] || it.title.en) +
        '</div><div style="font-size:10px;color:var(--text-dim)">' +
        (it.desc[lang] || it.desc.en) +
        "</div>" +
        (it.cost > 0
          ? '<div style="font-size:10px;font-weight:700;color:#40E0D0;margin-top:2px">' +
            fmtCurr(it.cost, currentCurrency) +
            "</div>"
          : "") +
        "</div></div>";
    });
    html += "</div>";
  });
  qs("#trip-result-timeline").innerHTML = html;
  qs("#trip-result").classList.add("show");
  generatedTrip = trip;
}
qs("#trip-apply").addEventListener("click", function () {
  if (!generatedTrip) return;
  itineraryData = {};
  Object.keys(generatedTrip).forEach(function (day) {
    itineraryData[parseInt(day)] = generatedTrip[day];
  });
  currentDay = 1;
  renderItinerary();
  qs("#trip-modal").classList.remove("open");
  showToast(
    lang === "id" ? "Trip berhasil diterapkan!" : "Trip applied successfully!",
  );
});

/* ===== SERVICES ===== */
function renderServices() {
  qs("#svc-transport").innerHTML = transportOptions
    .map(function (tp, i) {
      return (
        '<div class="transport-card glass2" data-tidx="' +
        i +
        '"><div class="tc-icon" style="background:' +
        tp.color +
        "18;color:" +
        tp.color +
        '"><i class="fa-solid ' +
        tp.icon +
        '"></i></div><div class="tc-info"><h4>' +
        (tp.name[lang] || tp.name.en) +
        '</h4><div class="tc-schedule"><i class="fa-regular fa-clock" style="margin-right:3px"></i>' +
        (tp.schedule[lang] || tp.schedule.en) +
        " · " +
        (tp.duration[lang] || tp.duration.en) +
        '</div></div><div class="tc-price">' +
        fmtCurr(tp.price, currentCurrency) +
        "</div></div>"
      );
    })
    .join("");
  qsa(".transport-card").forEach(function (tc) {
    tc.addEventListener("click", function () {
      var idx = parseInt(tc.dataset.tidx);
      var tp = transportOptions[idx];
      var html =
        '<div style="text-align:center;padding:20px 0"><div style="width:64px;height:64px;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;font-size:28px;background:' +
        tp.color +
        "18;color:" +
        tp.color +
        '"><i class="fa-solid ' +
        tp.icon +
        '"></i></div></div>';
      html +=
        '<div class="dm-title" style="text-align:center">' +
        (tp.name[lang] || tp.name.en) +
        "</div>";
      html +=
        '<div class="dm-desc" style="text-align:center">' +
        (tp.schedule[lang] || tp.schedule.en) +
        " · " +
        (tp.duration[lang] || tp.duration.en) +
        "</div>";
      html +=
        '<div style="text-align:center;margin:12px 0;font-size:24px;font-weight:900;color:#40E0D0">' +
        fmtCurr(tp.price, currentCurrency) +
        "</div>";
      html +=
        '<div class="dm-section"><h3><i class="fa-solid fa-circle-info"></i> ' +
        (lang === "id" ? "Detail Layanan" : "Service Details") +
        "</h3>";
      html +=
        '<div class="glass2" style="padding:12px;border-radius:12px;margin-bottom:8px"><div style="font-size:12px;color:var(--text-dim)"><i class="fa-solid fa-clock" style="margin-right:5px;color:#40E0D0"></i>' +
        (lang === "id" ? "Jadwal" : "Schedule") +
        ": " +
        (tp.duration[lang] || tp.duration.en) +
        "</div>";
      html +=
        '<div style="font-size:12px;color:var(--text-dim);margin-top:6px"><i class="fa-solid fa-phone" style="margin-right:5px;color:#40E0D0"></i>' +
        (lang === "id" ? "Kontak" : "Contact") +
        ": " +
        (tp.schedule[lang] || tp.schedule.en) +
        "</div></div></div>";
      var fakeLoc = {
        id: 0,
        type: "service",
        name: tp.name,
        desc: { en: tp.schedule.en, id: tp.schedule.id },
        img: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=400&h=280&fit=crop",
        phone: tp.schedule.en,
        price: tp.price,
      };
      html +=
        "<button onclick=\"openBookingModal({id:0,type:'transport',name:{en:'" +
        tp.name.en +
        "',id:'" +
        tp.name.id +
        "'},desc:{en:'" +
        tp.schedule.en +
        "',id:'" +
        tp.schedule.id +
        "'},img:'https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=400&h=280&fit=crop',phone:'" +
        tp.schedule.en +
        '\'},\'transport\')" style="width:100%;padding:14px;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit;border:none;background:linear-gradient(135deg,#40E0D0,#20B2AA);color:#001a33;margin-top:8px"><i class="fa-solid fa-calendar-check" style="margin-right:6px"></i>' +
        t("bookNow") +
        "</button>";
      openDetailModal(tp.name[lang] || tp.name.en, html);
    });
  });

  var acc = locations.filter(function (l) {
    return l.type === "accommodation";
  });
  qs("#svc-stay").innerHTML =
    '<div class="svc-grid">' +
    acc
      .map(function (a) {
        return (
          '<div class="svc-card glass2" data-slid="' +
          a.id +
          '"><img class="svc-card-img" src="' +
          a.img +
          '" alt="' +
          locN(a) +
          '" loading="lazy"><span class="dist-badge"><i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
          haversine(USER_LAT, USER_LNG, a.lat, a.lng).toFixed(1) +
          ' km</span><div class="svc-card-body"><span class="badge badge-accommodation" style="font-size:9px;padding:2px 6px;margin-bottom:4px">' +
          (lang === "id" ? "Penginapan" : "Stay") +
          "</span><h4>" +
          locN(a) +
          '</h4><div style="font-size:11px;color:var(--text-dim);margin-top:3px;line-height:1.3">' +
          locD(a) +
          "</div></div></div>"
        );
      })
      .join("") +
    "</div>";
  qsa(".svc-card[data-slid]").forEach(function (sc) {
    sc.addEventListener("click", function () {
      var lid = parseInt(sc.dataset.slid);
      var a = locations.filter(function (x) {
        return x.id === lid;
      })[0];
      if (!a) return;
      openBookingModal(a, "accommodation");
    });
  });

  var cul = locations.filter(function (l) {
    return l.type === "culinary";
  });
  qs("#svc-food").innerHTML =
    '<div class="svc-grid">' +
    cul
      .map(function (c) {
        return (
          '<div class="svc-card glass2" data-clid="' +
          c.id +
          '"><img class="svc-card-img" src="' +
          c.img +
          '" alt="' +
          locN(c) +
          '" loading="lazy"><span class="dist-badge"><i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
          haversine(USER_LAT, USER_LNG, c.lat, c.lng).toFixed(1) +
          ' km</span><div class="svc-card-body"><span class="badge badge-culinary" style="font-size:9px;padding:2px 6px;margin-bottom:4px">' +
          (lang === "id" ? "Kuliner" : "Culinary") +
          "</span><h4>" +
          locN(c) +
          '</h4><div style="font-size:11px;color:var(--text-dim);margin-top:3px;line-height:1.3">' +
          locD(c) +
          "</div></div></div>"
        );
      })
      .join("") +
    "</div>";
  qsa(".svc-card[data-clid]").forEach(function (sc) {
    sc.addEventListener("click", function () {
      var lid = parseInt(sc.dataset.clid);
      var c = locations.filter(function (x) {
        return x.id === lid;
      })[0];
      if (!c) return;
      openBookingModal(c, "culinary");
    });
  });

  /* Public services tab */
  qs("#svc-public").innerHTML =
    '<div class="public-grid">' +
    publicServices
      .map(function (ps) {
        return (
          '<div class="public-card glass2" data-psid="' +
          ps.id +
          '"><img src="' +
          ps.img +
          '" alt="' +
          locN(ps) +
          '" loading="lazy" style="width:100%;height:100px;object-fit:cover"><span style="position:absolute;top:6px;left:6px;padding:2px 7px;border-radius:7px;font-size:9px;font-weight:700;background:rgba(0,26,51,.75);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:' +
          ps.color +
          ";border:1px solid " +
          ps.color +
          '33"><i class="fa-solid ' +
          ps.icon +
          '" style="margin-right:3px"></i>' +
          (lang === "id" ? "Layanan Publik" : "Public Service") +
          '</span><div class="svc-card-body"><span class="badge badge-public" style="font-size:9px;padding:2px 6px;margin-bottom:4px">' +
          locN(ps) +
          "</span><h4>" +
          locN(ps) +
          '</h4><div style="font-size:11px;color:var(--text-dim);margin-top:3px;line-height:1.3">' +
          locD(ps) +
          "</div></div></div>"
        );
      })
      .join("") +
    "</div>";
  qsa(".public-card[data-psid]").forEach(function (pc) {
    pc.addEventListener("click", function () {
      var psid = pc.dataset.psid;
      var ps = publicServices.filter(function (x) {
        return x.id === psid;
      })[0];
      if (!ps) return;
      var html =
        '<img class="dm-img" src="' + ps.img + '" alt="' + locN(ps) + '">';
      html +=
        '<div class="dm-badge-row"><span class="badge badge-public"><i class="fa-solid ' +
        ps.icon +
        '" style="margin-right:3px"></i>' +
        (lang === "id" ? "Layanan Publik" : "Public Service") +
        "</span></div>";
      html += '<div class="dm-title">' + locN(ps) + "</div>";
      html += '<div class="dm-desc">' + locD(ps) + "</div>";
      if (ps.phone && ps.phone !== "-") {
        html +=
          '<div style="margin-bottom:12px;padding:10px;border-radius:12px;background:rgba(255,71,87,.08);border:1px solid rgba(255,71,87,.15)"><i class="fa-solid fa-phone" style="color:#FF4757;margin-right:6px"></i><span style="font-size:14px;font-weight:700;color:#40E0D0">' +
          ps.phone +
          "</span></div>";
      }
      html +=
        '<div class="pin-actions"><button class="btn-nav" onclick="switchToMap();setTimeout(function(){var ll={lat:' +
        ps.lat +
        ",lng:" +
        ps.lng +
        ",type:'service',name:{en:'" +
        ps.name.en +
        "',id:'" +
        ps.name.id +
        "'},desc:{en:'" +
        ps.desc.en +
        "',id:'" +
        ps.desc.id +
        "'},img:'" +
        ps.img +
        "',phone:'" +
        ps.phone +
        "'};showPinSheet(ll)},300);document.getElementById('detail-modal').classList.remove('open')\"><i class=\"fa-solid fa-diamond-turn-right\" style=\"margin-right:4px\"></i>" +
        t("viewMapAction") +
        "</button></div>";
      openDetailModal(locN(ps), html);
    });
  });
}
qsa(".svc-tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    qsa(".svc-tab").forEach(function (tp) {
      tp.classList.remove("active");
    });
    tab.classList.add("active");
    currentSvcTab = tab.dataset.stab;
    ["transport", "stay", "food", "public"].forEach(function (s) {
      qs("#svc-" + s).style.display = s === currentSvcTab ? "" : "none";
    });
  });
});

/* ===== EMERGENCY ===== */
function renderEmergency() {
  qs("#info-phrases").innerHTML =
    '<h4><i class="fa-solid fa-language" style="color:#40E0D0;margin-right:5px"></i>' +
    t("infoPhrasesTitle") +
    "</h4><p>" +
    t("infoPhrases").replace(/\n/g, "<br>") +
    "</p>";
  qs("#info-weather").innerHTML =
    '<h4><i class="fa-solid fa-cloud-sun" style="color:#FFC107;margin-right:5px"></i>' +
    t("infoWeatherTitle") +
    "</h4><p>" +
    t("infoWeather") +
    "</p>";
  qs("#info-travel").innerHTML =
    '<h4><i class="fa-solid fa-passport" style="color:#6495ED;margin-right:5px"></i>' +
    t("infoTravelTitle") +
    "</h4><p>" +
    t("infoTravel") +
    "</p>";
  qs("#info-essential").innerHTML =
    '<h4><i class="fa-solid fa-plug" style="color:#40E0D0;margin-right:5px"></i>' +
    t("infoEssentialTitle") +
    "</h4><p>" +
    t("infoEssential").replace(/\n/g, "<br>") +
    "</p>";
}
qs("#emg-call").addEventListener("click", function () {
  showToast(t("callingToast"));
});

/* ===== ACCESS ===== */
function renderAccess() {
  var domHtml = '<div class="access-list">';
  domHtml +=
    '<div class="access-list-card glass2" onclick="showToast(\'' +
    t("bookNow") +
    ' Wings Air\')"><div class="alc-icon" style="background:#6495ED18;color:#6495ED"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessDom1") +
    "</h4><p>" +
    t("accessDom1D") +
    '</p></div><div class="alc-price">' +
    t("accessDom1P") +
    "</div></div>";
  domHtml +=
    '<div class="access-list-card glass2" onclick="showToast(\'' +
    t("bookNow") +
    ' Susi Air\')"><div class="alc-icon" style="background:#40E0D018;color:#40E0D0"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessDom2") +
    "</h4><p>" +
    t("accessDom2D") +
    '</p></div><div class="alc-price">' +
    t("accessDom2P") +
    "</div></div>";
  domHtml +=
    '<div class="access-list-card glass2" onclick="showToast(\'' +
    t("bookNow") +
    '\')"><div class="alc-icon" style="background:#9B59B618;color:#9B59B6"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessDom3") +
    "</h4><p>" +
    t("accessDom3D") +
    '</p></div><div class="alc-price">' +
    t("accessDom3P") +
    "</div></div>";
  domHtml += "</div>";
  qs("#access-domestic").innerHTML = domHtml;

  var intHtml = '<div class="access-list">';
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#FF8C4218;color:#FF8C42"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessInt3") +
    "</h4><p>" +
    t("accessInt3D") +
    '</p></div><div class="alc-price">' +
    t("accessInt3P") +
    "</div></div>";
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#6495ED18;color:#6495ED"><i class="fa-solid fa-plane-departure"></i></div><div class="alc-info"><h4>' +
    t("accessInt1") +
    "</h4><p>" +
    t("accessInt1D") +
    '</p></div><div class="alc-price">' +
    t("accessInt1P") +
    "</div></div>";
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#40E0D018;color:#40E0D0"><i class="fa-solid fa-plane-departure"></i></div><div class="alc-info"><h4>' +
    t("accessInt2") +
    "</h4><p>" +
    t("accessInt2D") +
    '</p></div><div class="alc-price">' +
    t("accessInt2P") +
    "</div></div>";
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#9B59B618;color:#9B59B6"><i class="fa-solid fa-plane-departure"></i></div><div class="alc-info"><h4>' +
    t("accessInt4") +
    "</h4><p>" +
    t("accessInt4D") +
    '</p></div><div class="alc-price">' +
    t("accessInt4P") +
    "</div></div>";
  intHtml +=
    '<div class="glass2" style="padding:14px;border-radius:var(--radius);margin:0 16px"><i class="fa-solid fa-circle-info" style="color:#40E0D0;margin-right:6px"></i><span style="font-size:12px;color:var(--text-dim)">' +
    (lang === "id"
      ? "Setelah tiba di Medan, lanjutkan dengan penerbangan Wings Air ke Bandara Lasikin (LKI) Simeulue."
      : "After arriving in Medan, continue with Wings Air flight to Lasikin Airport (LKI) Simeulue.") +
    "</span></div>";
  intHtml += "</div>";
  qs("#access-international").innerHTML = intHtml;

  var seaHtml = '<div class="access-list">';
  seaHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#40E0D018;color:#40E0D0"><i class="fa-solid fa-ship"></i></div><div class="alc-info"><h4>' +
    t("accessSea1") +
    "</h4><p>" +
    t("accessSea1D") +
    '</p></div><div class="alc-price">' +
    t("accessSea1P") +
    "</div></div>";
  seaHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#6495ED18;color:#6495ED"><i class="fa-solid fa-bus"></i></div><div class="alc-info"><h4>' +
    t("accessSea2") +
    "</h4><p>" +
    t("accessSea2D") +
    '</p></div><div class="alc-price">' +
    t("accessSea2P") +
    "</div></div>";
  seaHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#FF8C4218;color:#FF8C42"><i class="fa-solid fa-car-side"></i></div><div class="alc-info"><h4>' +
    t("accessSea3") +
    "</h4><p>" +
    t("accessSea3D") +
    '</p></div><div class="alc-price">' +
    t("accessSea3P") +
    "</div></div>";
  seaHtml +=
    '<div class="glass2" style="padding:14px;border-radius:var(--radius);margin:0 16px"><i class="fa-solid fa-triangle-exclamation" style="color:#FF8C42;margin-right:6px"></i><span style="font-size:12px;color:var(--text-dim)">' +
    (lang === "id"
      ? "Jadwal ferry dapat berubah sesuai cuaca. Hubungi Pelabuhan Sinabang untuk jadwal terbaru: +62 812-6318-9553"
      : "Ferry schedule may change depending on weather. Contact Sinabang Port for latest schedule: +62 812-6318-9553") +
    "</span></div>";
  seaHtml += "</div>";
  qs("#access-sea").innerHTML = seaHtml;

  qsa(".access-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      qsa(".access-tab").forEach(function (tp) {
        tp.classList.remove("active");
      });
      tab.classList.add("active");
      var atab = tab.dataset.atab;
      ["domestic", "international", "sea"].forEach(function (s) {
        qs("#access-" + s).style.display = s === atab ? "" : "none";
      });
    });
  });
}

/* ===== INIT ===== */
function init() {
  try {
    renderHome();
  } catch (e) {
    console.error("Home render error:", e);
  }
  try {
    initMap();
  } catch (e) {
    console.error("Map init error:", e);
  }
  try {
    renderItinerary();
  } catch (e) {
    console.error("Itinerary error:", e);
  }
  try {
    renderServices();
  } catch (e) {
    console.error("Services error:", e);
  }
  try {
    renderEmergency();
  } catch (e) {
    console.error("Emergency error:", e);
  }
  try {
    renderAccess();
  } catch (e) {
    console.error("Access error:", e);
  }
  try {
    buildTripModal();
  } catch (e) {
    console.error("Trip modal error:", e);
  }
  try {
    applyLang();
  } catch (e) {
    console.error("Lang error:", e);
  }
  try {
    var uc = function () {
      var n = new Date();
      qs("#clock").textContent =
        n.getHours().toString().padStart(2, "0") +
        ":" +
        n.getMinutes().toString().padStart(2, "0");
    };
    uc();
    setInterval(uc, 30000);
  } catch (e) {}
}
init();
