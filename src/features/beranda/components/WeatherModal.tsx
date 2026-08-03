import { AnimatePresence } from "motion/react";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useSettings, useT } from "../../../core/i18n";
import ModalShell from "../../../layouts/components/ModalShell";

const DAYS_ID = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
const DAYS_EN = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const ICONS = ["fa-cloud-sun", "fa-sun", "fa-cloud-rain", "fa-cloud-sun", "fa-sun"];
const HIGHS = [29, 30, 27, 28, 31];
const LOWS = [23, 24, 22, 23, 24];

export default function WeatherModal() {
  const modal = useAppStore((s) => s.modal);
  const closeModal = useAppStore((s) => s.closeModal);
  const t = useT();

  return (
    <AnimatePresence>
      {modal.kind === "weather" && (
        <ModalShell id="weather-modal" title={t("weatherForecast")} onClose={closeModal}>
          <WeatherContent />
        </ModalShell>
      )}
    </AnimatePresence>
  );
}

function WeatherContent() {
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const days = lang === "id" ? DAYS_ID : DAYS_EN;
  return (
    <div className="dm-weather-grid">
      <div className="dm-weather-item glass2">
        <i className="fa-solid fa-temperature-half" style={{ color: "#FF8C42" }}></i>
        <div className="dww-val">28°C</div>
        <div className="dww-label">{t("weatherToday")}</div>
      </div>
      <div className="dm-weather-item glass2">
        <i className="fa-solid fa-cloud-sun" style={{ color: "#FFC107" }}></i>
        <div className="dww-val">29°C</div>
        <div className="dww-label">{t("weatherTomorrow")}</div>
      </div>
      <div className="dm-weather-item glass2">
        <i className="fa-solid fa-droplet" style={{ color: "#6495ED" }}></i>
        <div className="dww-val">78%</div>
        <div className="dww-label">{t("weatherHumidity")}</div>
      </div>
      <div className="dm-weather-item glass2">
        <i className="fa-solid fa-wind" style={{ color: "#40E0D0" }}></i>
        <div className="dww-val">12 km/h</div>
        <div className="dww-label">{t("weatherWind")} (SW)</div>
      </div>
      <div className="dm-weather-item glass2">
        <i className="fa-solid fa-sun" style={{ color: "#FFC107" }}></i>
        <div className="dww-val">6</div>
        <div className="dww-label">{t("weatherUV")}</div>
      </div>
      <div className="dm-weather-item glass2">
        <i className="fa-solid fa-water" style={{ color: "#6495ED" }}></i>
        <div className="dww-val">28°C</div>
        <div className="dww-label">
          {lang === "id" ? "Suhu Laut" : "Sea Temp"}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, gridColumn: "1 / -1" }}>
        <div className="glass2" style={{ flex: 1, padding: 12, textAlign: "center", borderRadius: "var(--radius)" }}>
          <i className="fa-solid fa-arrow-up" style={{ color: "#FFC107", fontSize: 16 }}></i>
          <div style={{ fontSize: 11, color: "var(--text)", fontWeight: 700, marginTop: 4 }}>
            {t("weatherSunrise")}
          </div>
          <div style={{ fontSize: 14, color: "#40E0D0", fontWeight: 800 }}>06:15</div>
        </div>
        <div className="glass2" style={{ flex: 1, padding: 12, textAlign: "center", borderRadius: "var(--radius)" }}>
          <i className="fa-solid fa-arrow-down" style={{ color: "#FF8C42", fontSize: 16 }}></i>
          <div style={{ fontSize: 11, color: "var(--text)", fontWeight: 700, marginTop: 4 }}>
            {t("weatherSunset")}
          </div>
          <div style={{ fontSize: 14, color: "#40E0D0", fontWeight: 800 }}>18:30</div>
        </div>
      </div>
      <div className="glass2" style={{ padding: 14, borderRadius: "var(--radius)", gridColumn: "1 / -1" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>
          {lang === "id" ? "Perkiraan 5 Hari" : "5-Day Forecast"}
        </div>
        {days.map((d, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 0",
              borderBottom: "1px solid rgba(64,224,208,.06)",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text)", width: 60 }}>{d}</span>
            <i className={"fa-solid " + ICONS[i]} style={{ color: "#FFC107", fontSize: 16 }}></i>
            <span style={{ fontSize: 12, color: "var(--text-dim)" }}>
              {LOWS[i]}° / <b style={{ color: "#40E0D0" }}>{HIGHS[i]}°</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
