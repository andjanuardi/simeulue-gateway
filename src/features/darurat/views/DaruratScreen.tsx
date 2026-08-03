import { useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useToast } from "../../../core/stores/useToast";
import type { EmgKey } from "../../../core/types";
import InfoCard from "../components/InfoCard";

const CARDS: { key: EmgKey; icon: string; color: string; labelKey: string; sub: string }[] = [
  { key: "hospital", icon: "fa-hospital", color: "#ff4757", labelKey: "emgHospital", sub: "RSUD Simeulue" },
  { key: "police", icon: "fa-shield-halved", color: "#6495ed", labelKey: "emgPolice", sub: "Polres Simeulue" },
  { key: "fire", icon: "fa-fire-extinguisher", color: "#ff8c42", labelKey: "emgFire", sub: "Damkar Sinabang" },
  { key: "rescue", icon: "fa-life-ring", color: "#40e0d0", labelKey: "emgRescue", sub: "Basarnas" },
];

export default function DaruratScreen() {
  const t = useT();
  const showToast = useToast((s) => s.showToast);
  const openModal = useAppStore((s) => s.openModal);

  return (
    <section className="screen" aria-label="Emergency">
      <div className="emg-hero">
        <h1>{t("emergencyTitle")}</h1>
        <p style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 4 }}>
          {t("emergencySubtitle")}
        </p>
      </div>
      <button className="emg-btn-main" onClick={() => showToast(t("callingToast"))}>
        <i className="fa-solid fa-phone-volume"></i>
        <span>{t("emergencyCall")}</span>
      </button>
      <div className="emg-grid">
        {CARDS.map((c) => (
          <div key={c.key} className="emg-card glass2" onClick={() => openModal({ kind: "emg", type: c.key })}>
            <i className={"fa-solid " + c.icon} style={{ color: c.color }}></i>
            <h4>{t(c.labelKey)}</h4>
            <p>{c.sub}</p>
          </div>
        ))}
      </div>
      <div className="info-section">
        <h3>{t("localInfo")}</h3>
        <InfoCard icon="fa-language" color="#40E0D0" title={t("infoPhrasesTitle")}>
          {t("infoPhrases").split("\n").map((line, i) => (
            <span key={i}>
              {line}
              {i < t("infoPhrases").split("\n").length - 1 && <br />}
            </span>
          ))}
        </InfoCard>
        <InfoCard icon="fa-cloud-sun" color="#FFC107" title={t("infoWeatherTitle")}>
          {t("infoWeather")}
        </InfoCard>
        <InfoCard icon="fa-passport" color="#6495ED" title={t("infoTravelTitle")}>
          {t("infoTravel")}
        </InfoCard>
        <InfoCard icon="fa-plug" color="#40E0D0" title={t("infoEssentialTitle")}>
          {t("infoEssential").split("\n").map((line, i) => (
            <span key={i}>
              {line}
              {i < t("infoEssential").split("\n").length - 1 && <br />}
            </span>
          ))}
        </InfoCard>
      </div>
    </section>
  );
}
