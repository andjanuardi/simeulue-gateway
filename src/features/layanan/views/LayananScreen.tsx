import { useT } from "../../../core/i18n";
import { useAppStore, type SvcTab } from "../../../core/stores/useAppStore";
import SafeImg from "../../../layouts/components/SafeImg";
import TransportTab from "../components/TransportTab";
import StayTab from "../components/StayTab";
import FoodTab from "../components/FoodTab";
import PublicTab from "../components/PublicTab";

const TABS: { key: SvcTab; icon: string; labelKey: string }[] = [
  { key: "transport", icon: "fa-ship", labelKey: "tabTransport" },
  { key: "stay", icon: "fa-bed", labelKey: "tabStay" },
  { key: "food", icon: "fa-utensils", labelKey: "tabFood" },
  { key: "public", icon: "fa-landmark", labelKey: "tabPublic" },
];

export default function LayananScreen() {
  const t = useT();
  const svcTab = useAppStore((s) => s.svcTab);
  const setSvcTab = useAppStore((s) => s.setSvcTab);

  return (
    <section className="screen" aria-label="Services">
      <div className="svc-hero">
        <SafeImg
          src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=800&h=400&fit=crop"
          alt="Access"
        />
        <div className="svc-hero-overlay">
          <h1>{t("servicesTitle")}</h1>
          <p>{t("servicesSubtitle")}</p>
        </div>
      </div>
      <div className="svc-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={"svc-tab" + (svcTab === tab.key ? " active" : "")}
            onClick={() => setSvcTab(tab.key)}
          >
            <i className={"fa-solid " + tab.icon} style={{ marginRight: 3 }}></i>
            <span>{t(tab.labelKey)}</span>
          </button>
        ))}
      </div>
      {svcTab === "transport" && <TransportTab />}
      {svcTab === "stay" && <StayTab />}
      {svcTab === "food" && <FoodTab />}
      {svcTab === "public" && <PublicTab />}
    </section>
  );
}
