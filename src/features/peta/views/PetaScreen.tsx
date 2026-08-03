import { useState } from "react";
import { useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useToast } from "../../../core/stores/useToast";
import { USER_LAT, USER_LNG } from "../../../core/lib/utils";
import { LEGEND } from "../lib/constants";
import MapView from "../components/MapView";
import SearchBar from "../components/SearchBar";
import FilterChips from "../components/FilterChips";
import LayerToggleButton from "../components/LayerToggleButton";
import PinSheet from "../components/PinSheet";
import NavPanel from "../components/NavPanel";

export default function PetaScreen() {
  const t = useT();
  const [searchQ, setSearchQ] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(false);

  return (
    <section className="screen screen--map" aria-label="Map">
      <MapView searchQ={searchQ} />
      <SearchBar
        q={searchQ}
        setQ={setSearchQ}
        dropdownOpen={dropdownOpen}
        setDropdownOpen={setDropdownOpen}
      />
      <FilterChips q={searchQ} setQ={setSearchQ} />
      <div id="map-controls">
        <LayerToggleButton />
        <button
          className="map-btn glass"
          title="My Location"
          onClick={() => {
            const map = useAppStore.getState().map;
            if (map) map.flyTo([USER_LAT, USER_LNG], 14, { duration: 1 });
            useToast.getState().showToast(t("locatingToast"));
          }}
        >
          <i className="fa-solid fa-location-crosshairs"></i>
        </button>
        <button
          className="map-btn glass"
          title="Reset View"
          onClick={() => {
            const map = useAppStore.getState().map;
            if (map) map.flyTo([2.48, 96.38], 11, { duration: 1 });
            useAppStore.getState().closePinSheet();
            setSearchQ("");
            useAppStore.getState().setFilter("all");
          }}
        >
          <i className="fa-solid fa-compass"></i>
        </button>
        <button
          className="map-btn glass"
          title="Legend"
          onClick={() => setLegendOpen((v) => !v)}
        >
          <i className="fa-solid fa-list-ul"></i>
        </button>
      </div>
      <div id="map-legend" className={"glass2" + (legendOpen ? " show" : "")}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>
          {t("legend")}
        </div>
        {LEGEND.map((l) => (
          <div key={l.labelKey} className="legend-row">
            <div className="legend-dot" style={{ background: l.color }}></div>
            <span className="legend-label">{t(l.labelKey)}</span>
          </div>
        ))}
      </div>
      <PinSheet />
      <NavPanel />
    </section>
  );
}
