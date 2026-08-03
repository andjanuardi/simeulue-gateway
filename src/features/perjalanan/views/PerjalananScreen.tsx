import { useRouter } from "@tanstack/react-router";
import { useSettings, useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useItinerary } from "../hooks/useItinerary";
import { locations } from "../../../core/data/locations";
import { biText, fmtCurr } from "../../../core/lib/utils";

export default function ItineraryScreen() {
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const currency = useSettings((s) => s.currency);
  const setCurrency = useSettings((s) => s.setCurrency);
  const currentDay = useAppStore((s) => s.currentDay);
  const setCurrentDay = useAppStore((s) => s.setCurrentDay);
  const openModal = useAppStore((s) => s.openModal);
  const openPinSheet = useAppStore((s) => s.openPinSheet);
  const router = useRouter();

  const { data: itinerary } = useItinerary();
  const dayCount = itinerary ? Object.keys(itinerary).length : 0;
  const items = itinerary?.[currentDay] ?? [];

  const total = itinerary
    ? Object.values(itinerary).reduce(
        (sum, day) => sum + day.reduce((s, i) => s + (i.cost > 0 ? i.cost : 0), 0),
        0,
      )
    : 0;
  const count = itinerary
    ? Object.values(itinerary).reduce(
        (sum, day) => sum + day.reduce((s, i) => s + (i.cost > 0 ? 1 : 0), 0),
        0,
      )
    : 0;

  const openTrip = (mode: "recommend" | "create") => openModal({ kind: "trip", mode });

  return (
    <section className="screen" aria-label="Itinerary">
      <div className="itin-header">
        <h1>{t("itineraryTitle")}</h1>
        <p>{t("itineraryDynamic").replace("{n}", String(dayCount))}</p>
        <div className="itin-actions">
          <button className="itin-action-btn itin-action-primary" onClick={() => openTrip("recommend")}>
            <i className="fa-solid fa-wand-magic-sparkles"></i>
            <span>{t("getRecommendation")}</span>
          </button>
          <button className="itin-action-btn itin-action-secondary" onClick={() => openTrip("create")}>
            <i className="fa-solid fa-plus"></i>
            <span>{t("createTrip")}</span>
          </button>
        </div>
        <div className="itin-dates">
          {Array.from({ length: dayCount }, (_, i) => i + 1).map((d) => (
            <button
              key={d}
              className={"itin-date" + (d === currentDay ? " active" : "")}
              onClick={() => setCurrentDay(d)}
            >
              {(lang === "id" ? "Hari" : "Day") + " " + d}
            </button>
          ))}
        </div>
      </div>
      <div className="timeline">
        {items.map((it, i) => (
          <div
            key={i}
            className="tl-item"
            style={{ animation: `fadeUp .35s ${i * 0.06}s both` }}
            onClick={() => {
              if (!it.locId) return;
              const loc = locations.find((x) => x.id === it.locId);
              if (!loc) return;
              router.navigate({ to: "/map" });
              setTimeout(() => openPinSheet(loc), 300);
            }}
          >
            <div
              className="tl-node"
              style={{ background: it.color + "18", color: it.color, border: "2px solid " + it.color + "40" }}
            >
              <i className={"fa-solid " + it.icon} style={{ fontSize: 9 }}></i>
            </div>
            <div className="tl-content glass2">
              <div className="tl-time">{it.time}</div>
              <div className="tl-title">{biText(it.title)}</div>
              <div className="tl-desc">{biText(it.desc)}</div>
              <div className="tl-cost" style={it.cost > 0 ? undefined : { color: "#2ECC71" }}>
                {it.cost > 0 ? fmtCurr(it.cost, currency) : t("free")}
              </div>
              <div style={{ fontSize: 10, color: "#40E0D0", marginTop: 6, cursor: "pointer" }}>
                <i className="fa-solid fa-map-location-dot" style={{ marginRight: 3 }}></i>
                {t("viewMapAction")}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div id="budget-widget" className="glass2">
        <div className="bw-row">
          <span className="bw-label">{t("activities")}</span>
          <span className="bw-value">{count}</span>
        </div>
        <div className="bw-row">
          <span className="bw-label">{t("subtotal")}</span>
          <span className="bw-value">{fmtCurr(total, currency)}</span>
        </div>
        <div style={{ height: 1, background: "rgba(64,224,208,0.08)", margin: "6px 0" }}></div>
        <div className="bw-row">
          <span className="bw-label">{t("totalBudget")}</span>
          <span className="bw-total">{fmtCurr(total, currency)}</span>
        </div>
        <div className="bw-toggle">
          <button className={"curr-btn" + (currency === "IDR" ? " active" : "")} onClick={() => setCurrency("IDR")}>
            IDR
          </button>
          <button className={"curr-btn" + (currency === "USD" ? " active" : "")} onClick={() => setCurrency("USD")}>
            USD
          </button>
        </div>
      </div>
    </section>
  );
}
