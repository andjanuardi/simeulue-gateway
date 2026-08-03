import { useRouter } from "@tanstack/react-router";
import { useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";

export default function QuickCards() {
  const t = useT();
  const router = useRouter();
  const setFilter = useAppStore((s) => s.setFilter);

  const go = (target: string, filter?: "all" | "tourism") => {
    if (filter) setFilter(filter);
    router.navigate({ to: target });
  };

  const cards = [
    {
      key: "map",
      icon: "fa-map-location-dot",
      color: "#40E0D0",
      title: t("qExplore"),
      desc: t("qExploreD"),
      onClick: () => go("/map"),
    },
    {
      key: "map-tourism",
      icon: "fa-umbrella-beach",
      color: "#40E0D0",
      title: t("qTourism"),
      desc: t("qTourismD"),
      onClick: () => go("/map", "tourism"),
    },
    {
      key: "itinerary",
      icon: "fa-route",
      color: "#FFC107",
      title: t("qPlan"),
      desc: t("qPlanD"),
      onClick: () => go("/itinerary"),
    },
    {
      key: "services-food",
      icon: "fa-utensils",
      color: "#FF8C42",
      title: t("qCulinary"),
      desc: t("qCulinaryD"),
      onClick: () => {
        go("/services");
        useAppStore.getState().setSvcTab("food");
      },
    },
  ];

  return (
    <div className="home-quick" id="home-quick">
      {cards.map((c) => (
        <div key={c.key} className="quick-card glass2" onClick={c.onClick}>
          <div className="qc-icon" style={{ background: c.color + "1f", color: c.color }}>
            <i className={"fa-solid " + c.icon}></i>
          </div>
          <div className="qc-text">
            <h4>{c.title}</h4>
            <p>{c.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
