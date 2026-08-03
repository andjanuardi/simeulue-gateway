import { useRef } from "react";
import { motion } from "motion/react";
import { useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useToast } from "../../../core/stores/useToast";
import { useFavorites, useToggleFavorite } from "../hooks/useFavorites";
import SafeImg from "../../../layouts/components/SafeImg";
import {
  USER_LAT,
  USER_LNG,
  haversine,
  locD,
  locN,
} from "../../../core/lib/utils";

export default function PinSheet() {
  const t = useT();
  const open = useAppStore((s) => s.pinSheetOpen);
  const loc = useAppStore((s) => s.selectedPin);
  const closePinSheet = useAppStore((s) => s.closePinSheet);
  const openNav = useAppStore((s) => s.openNav);
  const showToast = useToast((s) => s.showToast);
  const { data: favorites = [] } = useFavorites();
  const toggleFavorite = useToggleFavorite();
  const touchRef = useRef({ y: 0, dragging: false });

  if (!loc) return null;
  const saved = favorites.includes(loc.id);

  const onTouchStart = (e: React.TouchEvent) => {
    touchRef.current.y = e.touches[0].clientY;
    touchRef.current.dragging = true;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!touchRef.current.dragging) return;
    if (e.touches[0].clientY - touchRef.current.y > 60) {
      closePinSheet();
      touchRef.current.dragging = false;
    }
  };
  const onTouchEnd = () => {
    touchRef.current.dragging = false;
  };

  const onNavigate = () => {
    closePinSheet();
    openNav();
  };

  const onSave = () => {
    toggleFavorite.mutate(loc.id, {
      onSuccess: (next) => {
        const nowSaved = next.includes(loc.id);
        showToast(nowSaved ? locN(loc) + " " + t("savedToast") : t("removedToast"));
      },
    });
  };

  return (
    <>
      <div id="pin-overlay" className={open ? "show" : ""} onClick={closePinSheet}></div>
      <motion.div
        id="pin-sheet"
        className={open ? "open" : ""}
        initial={{ y: "100%" }}
        animate={{ y: open ? "0%" : "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="handle" id="pin-sheet-handle" onClick={closePinSheet}></div>
        <div className="pin-card glass2" id="pin-card-content">
          {loc.img && <SafeImg className="pin-card-img" src={loc.img} alt={locN(loc)} />}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, flexWrap: "wrap" }}>
            <span className={"badge badge-" + loc.type}>
              {loc.type.charAt(0).toUpperCase() + loc.type.slice(1)}
            </span>
            <span style={{ fontSize: 10, color: "var(--text-dim)" }}>
              <i className="fa-solid fa-location-dot" style={{ marginRight: 2 }}></i>
              {haversine(USER_LAT, USER_LNG, loc.lat, loc.lng).toFixed(1)} km
            </span>
          </div>
          <h3>{locN(loc)}</h3>
          <p className="pin-desc">{locD(loc)}</p>
          <div className="pin-actions">
            <button className="btn-nav" onClick={onNavigate}>
              <i className="fa-solid fa-diamond-turn-right" style={{ marginRight: 4 }}></i>
              {t("btnNavigate")}
            </button>
            <button className="btn-save" onClick={onSave}>
              <i className={"fa-" + (saved ? "solid" : "regular") + " fa-bookmark"} style={{ marginRight: 4 }}></i>
              {t("btnSave")}
            </button>
          </div>
          {loc.phone && loc.phone !== "-" && (
            <div className="pin-actions" style={{ marginTop: 6 }}>
              <button
                className="btn-call"
                style={{ flex: 1 }}
                onClick={() => showToast(t("callToast") + " " + loc.phone + "...")}
              >
                <i className="fa-solid fa-phone" style={{ marginRight: 4 }}></i>
                {t("btnCall")}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
