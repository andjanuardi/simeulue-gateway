import { useSettings } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { locations } from "../../../core/data/locations";
import { haversine, locD, locN } from "../../../core/lib/utils";
import SafeImg from "../../../layouts/components/SafeImg";

export default function FoodTab() {
  const lang = useSettings((s) => s.lang);
  const openModal = useAppStore((s) => s.openModal);
  const cul = locations.filter((l) => l.type === "culinary");
  return (
    <div className="svc-grid">
      {cul.map((c) => (
        <div
          key={c.id}
          className="svc-card glass2"
          onClick={() => openModal({ kind: "booking", svcType: "culinary", item: c })}
        >
          <SafeImg className="svc-card-img" src={c.img} alt={locN(c)} loading="lazy" />
          <span className="dist-badge">
            <i className="fa-solid fa-location-dot" style={{ marginRight: 2 }}></i>
            {haversine(2.483, 96.382, c.lat, c.lng).toFixed(1)} km
          </span>
          <div className="svc-card-body">
            <span className="badge badge-culinary" style={{ fontSize: 9, padding: "2px 6px", marginBottom: 4 }}>
              {lang === "id" ? "Kuliner" : "Culinary"}
            </span>
            <h4>{locN(c)}</h4>
            <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 3, lineHeight: 1.3 }}>
              {locD(c)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
