import { useSettings } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { locations } from "../../../core/data/locations";
import { haversine, locD, locN } from "../../../core/lib/utils";
import SafeImg from "../../../layouts/components/SafeImg";

export default function StayTab() {
  const lang = useSettings((s) => s.lang);
  const openModal = useAppStore((s) => s.openModal);
  const acc = locations.filter((l) => l.type === "accommodation");
  return (
    <div className="svc-grid">
      {acc.map((a) => (
        <div
          key={a.id}
          className="svc-card glass2"
          onClick={() => openModal({ kind: "booking", svcType: "accommodation", item: a })}
        >
          <SafeImg className="svc-card-img" src={a.img} alt={locN(a)} loading="lazy" />
          <span className="dist-badge">
            <i className="fa-solid fa-location-dot" style={{ marginRight: 2 }}></i>
            {haversine(2.483, 96.382, a.lat, a.lng).toFixed(1)} km
          </span>
          <div className="svc-card-body">
            <span className="badge badge-accommodation" style={{ fontSize: 9, padding: "2px 6px", marginBottom: 4 }}>
              {lang === "id" ? "Penginapan" : "Stay"}
            </span>
            <h4>{locN(a)}</h4>
            <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 3, lineHeight: 1.3 }}>
              {locD(a)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
