import { Link } from "@tanstack/react-router";
import { useT } from "../../core/i18n";

const NAV_ITEMS = [
  { to: "/", icon: "fa-house", label: "navHome", exact: true },
  { to: "/map", icon: "fa-map-location-dot", label: "navMap" },
  { to: "/itinerary", icon: "fa-route", label: "navItinerary" },
  { to: "/services", icon: "fa-bell-concierge", label: "navServices" },
  { to: "/emergency", icon: "fa-kit-medical", label: "navEmergency" },
  { to: "/access", icon: "fa-plane", label: "navAccess" },
] as const;

export default function BottomNav() {
  const t = useT();
  return (
    <nav id="bottom-nav" aria-label="Main navigation">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          activeOptions={{ exact: "exact" in item && item.exact }}
          activeProps={{ className: "nav-item active" }}
          className="nav-item"
        >
          <i className={"fa-solid " + item.icon}></i>
          <span>{t(item.label)}</span>
        </Link>
      ))}
    </nav>
  );
}
