import { useState } from "react";
import L from "leaflet";
import { useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useToast } from "../../../core/stores/useToast";

export default function LayerToggleButton() {
  const t = useT();
  const [isTopo, setIsTopo] = useState(false);
  const showToast = useToast((s) => s.showToast);

  const toggle = () => {
    const map = useAppStore.getState().map;
    if (!map) return;
    const next = !isTopo;
    if (next) {
      map.eachLayer((l) => {
        if (l instanceof L.TileLayer) l.remove();
      });
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
        { attribution: "Esri", maxZoom: 19 },
      ).addTo(map);
      L.tileLayer(
        "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18, opacity: 0.9 },
      ).addTo(map);
      showToast(t("topoView"));
    } else {
      map.eachLayer((l) => {
        if (l instanceof L.TileLayer) l.remove();
      });
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { attribution: "Esri", maxZoom: 18 },
      ).addTo(map);
      L.tileLayer(
        "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18, opacity: 0.9 },
      ).addTo(map);
      showToast(t("satelliteView"));
    }
    setIsTopo(next);
  };

  return (
    <button className="map-btn glass" title="Toggle Layer" onClick={toggle}>
      <i className={"fa-solid " + (isTopo ? "fa-map" : "fa-satellite")}></i>
    </button>
  );
}
