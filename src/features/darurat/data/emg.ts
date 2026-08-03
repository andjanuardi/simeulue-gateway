import type { EmgKey } from "../../../core/types";
import type { EmgService } from "../types";

export const emgServices: Record<EmgKey, EmgService> = {
  "hospital": {
    "name": {
      "en": "RSUD Simeulue",
      "id": "RSUD Simeulue"
    },
    "address": {
      "en": "Jl. Pedati Sinabang, Simeulue",
      "id": "Jl. Pedati Sinabang, Simeulue"
    },
    "phone": "(0650) 21011",
    "lat": 2.4836,
    "lng": 96.383,
    "icon": "fa-hospital",
    "color": "#FF4757",
    "info": {
      "en": "24-hour emergency room, inpatient ward, surgery, laboratory, pharmacy. Emergency ambulance available.",
      "id": "UGD 24 jam, rawat inap, bedah, laboratorium, farmasi. Ambulans darurat tersedia."
    }
  },
  "police": {
    "name": {
      "en": "Polres Simeulue",
      "id": "Polres Simeulue"
    },
    "address": {
      "en": "Jl. Utama Sinabang, Simeulue",
      "id": "Jl. Utama Sinabang, Simeulue"
    },
    "phone": "(0650) 21110",
    "lat": 2.4825,
    "lng": 96.3808,
    "icon": "fa-shield-halved",
    "color": "#6495ED",
    "info": {
      "en": "24-hour emergency response, tourist police, criminal investigation.",
      "id": "Respon darurat 24 jam, polisi wisata, reskrim."
    }
  },
  "fire": {
    "name": {
      "en": "Damkar Sinabang",
      "id": "Damkar Sinabang"
    },
    "address": {
      "en": "Jl. Pelabuhan Sinabang",
      "id": "Jl. Pelabuhan Sinabang"
    },
    "phone": "113",
    "lat": 2.4827,
    "lng": 96.3803,
    "icon": "fa-fire-extinguisher",
    "color": "#FF8C42",
    "info": {
      "en": "Fire emergency response, rescue operations, community safety.",
      "id": "Respon darurat kebakaran, operasi penyelamatan, keselamatan masyarakat."
    }
  },
  "rescue": {
    "name": {
      "en": "Basarnas SAR",
      "id": "Basarnas SAR"
    },
    "address": {
      "en": "Jl. Pelabuhan Sinabang",
      "id": "Jl. Pelabuhan Sinabang"
    },
    "phone": "115",
    "lat": 2.4828,
    "lng": 96.3805,
    "icon": "fa-life-ring",
    "color": "#40E0D0",
    "info": {
      "en": "Search and rescue operations, maritime emergency, natural disaster response.",
      "id": "Operasi SAR, darurat maritim, respon bencana alam."
    }
  }
};
