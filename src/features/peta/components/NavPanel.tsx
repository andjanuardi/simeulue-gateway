import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import L from "leaflet";
import { useSettings, useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useToast } from "../../../core/stores/useToast";
import {
  TYPE_ICONS,
  USER_LAT,
  USER_LNG,
  etaStr,
  genNavSteps,
  genRoutePts,
  haversine,
  locN,
} from "../../../core/lib/utils";
import type { LocType } from "../../../core/types";

export default function NavPanel() {
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const open = useAppStore((s) => s.navOpen);
  const loc = useAppStore((s) => s.selectedPin);
  const closeNav = useAppStore((s) => s.closeNav);
  const setNavMap = useAppStore((s) => s.setNavMap);
  const showToast = useToast((s) => s.showToast);
  const navMapRef = useRef<L.Map | null>(null);

  const stop = () => {
    closeNav();
    if (navMapRef.current) {
      navMapRef.current.remove();
      navMapRef.current = null;
      setNavMap(null);
    }
    setTimeout(() => {
      useAppStore.getState().map?.invalidateSize();
    }, 200);
  };

  useEffect(() => {
    if (!open || !loc) return;
    const navMap = L.map("nav-map", {
      center: [USER_LAT, USER_LNG],
      zoom: 12,
      zoomControl: false,
      attributionControl: false,
    });
    navMapRef.current = navMap;
    setNavMap(navMap);
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 18 },
    ).addTo(navMap);
    L.tileLayer(
      "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 18, opacity: 0.9 },
    ).addTo(navMap);
    const userIcon = L.divIcon({
      className: "",
      html: '<div style="width:14px;height:14px;background:#40E0D0;border:2px solid rgba(64,224,208,.3);border-radius:50%;box-shadow:0 0 8px rgba(64,224,208,.4)"></div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });
    L.marker([USER_LAT, USER_LNG], { icon: userIcon, interactive: false }).addTo(navMap);
    const destIcon = L.divIcon({
      className: "",
      html:
        '<div class="custom-pin pin-' +
        loc.type +
        '"><i class="fa-solid ' +
        TYPE_ICONS[loc.type as LocType] +
        '"></i></div>',
      iconSize: [36, 36],
      iconAnchor: [18, 36],
    });
    L.marker([loc.lat, loc.lng], { icon: destIcon }).addTo(navMap);
    L.polyline(genRoutePts(USER_LAT, USER_LNG, loc.lat, loc.lng), {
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
    return () => {
      navMap.remove();
      navMapRef.current = null;
    };
  }, [open, loc, setNavMap]);

  if (!open || !loc) return null;
  const dist = haversine(USER_LAT, USER_LNG, loc.lat, loc.lng);
  const steps = genNavSteps(loc, dist);

  return (
    <motion.div
      id="nav-panel"
      className="open"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.3 }}
    >
      <div id="nav-header" className="glass">
        <button className="nav-back" onClick={stop}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="nav-info">
          <div className="nav-dest">{locN(loc)}</div>
          <div className="nav-dist">{dist.toFixed(1)} km</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#40e0d0" }}>{etaStr(dist)}</div>
          <div style={{ fontSize: 10, color: "var(--text-dim)" }}>{t("eta")}</div>
        </div>
      </div>
      <div id="nav-map"></div>
      <div id="nav-bottom" className="glass">
        <div id="nav-steps">
          {steps.map((s, i) => (
            <div key={i} className="nav-step">
              <div className="step-icon" style={{ background: s.color + "22", color: s.color }}>
                <i className={"fa-solid " + s.icon}></i>
              </div>
              <div>
                <div className="step-text">{s.text[lang] || s.text.en}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>{s.dist}</div>
              </div>
            </div>
          ))}
        </div>
        <button
          id="nav-start-btn"
          onClick={() => showToast(t("navigatingToast") + " " + locN(loc) + "...")}
        >
          {t("startNav")}
        </button>
        <button id="nav-cancel-btn" onClick={stop}>
          {t("cancelNav")}
        </button>
      </div>
    </motion.div>
  );
}
