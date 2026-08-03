import { useEffect, useRef } from "react";
import L from "leaflet";
import { useAppStore } from "../../../core/stores/useAppStore";
import { locations } from "../../../core/data/locations";
import {
  TYPE_ICONS,
  USER_LAT,
  USER_LNG,
  locD,
  locN,
} from "../../../core/lib/utils";

export default function MapView({ searchQ }: { searchQ: string }) {
  const filter = useAppStore((s) => s.filter);
  const markersRef = useRef<{ marker: L.Marker; data: (typeof locations)[number] }[]>([]);

  useEffect(() => {
    const map = L.map("map-container", {
      center: [2.48, 96.38],
      zoom: 11,
      zoomControl: false,
      attributionControl: true,
    });
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Esri", maxZoom: 18 },
    ).addTo(map);
    L.tileLayer(
      "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 18, opacity: 0.9 },
    ).addTo(map);

    const userIcon = L.divIcon({
      className: "",
      html: '<div style="width:16px;height:16px;background:#40E0D0;border:3px solid rgba(64,224,208,.3);border-radius:50%;box-shadow:0 0 12px rgba(64,224,208,.4)"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
    L.marker([USER_LAT, USER_LNG], { icon: userIcon, interactive: false }).addTo(map);

    const markers = locations.map((l) => {
      const icon = L.divIcon({
        className: "",
        html:
          '<div class="custom-pin pin-' +
          l.type +
          '"><i class="fa-solid ' +
          TYPE_ICONS[l.type] +
          '"></i></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });
      const marker = L.marker([l.lat, l.lng], { icon }).addTo(map);
      marker.on("click", () => {
        useAppStore.getState().openPinSheet(l);
      });
      return { marker, data: l };
    });
    markersRef.current = markers;

    map.on("click", () => {
      useAppStore.getState().closePinSheet();
    });

    useAppStore.getState().setMap(map);
    return () => {
      map.remove();
      useAppStore.getState().setMap(null);
    };
  }, []);

  useEffect(() => {
    const map = useAppStore.getState().map;
    if (!map) return;
    const q = searchQ.toLowerCase().trim();
    markersRef.current.forEach(({ marker, data }) => {
      const matchFilter = filter === "all" || data.type === filter;
      const matchSearch =
        !q ||
        locN(data).toLowerCase().includes(q) ||
        locD(data).toLowerCase().includes(q);
      const show = matchFilter && matchSearch;
      if (show && !map.hasLayer(marker)) marker.addTo(map);
      if (!show && map.hasLayer(marker)) map.removeLayer(marker);
    });
  }, [searchQ, filter]);

  useEffect(() => {
    const id = setTimeout(() => useAppStore.getState().map?.invalidateSize(), 100);
    return () => clearTimeout(id);
  }, []);

  return <div id="map-container"></div>;
}
