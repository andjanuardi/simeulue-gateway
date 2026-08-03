import { useT } from "../../../core/i18n";
import { locations } from "../../../core/data/locations";
import { haversine, locD, locN } from "../../../core/lib/utils";
import SafeImg from "../../../layouts/components/SafeImg";
import type { FoodItem } from "../types";

export default function FoodDetail({ fd, onRecClick }: { fd: FoodItem; onRecClick: (loc: (typeof locations)[number]) => void }) {
  const t = useT();
  const restaurants = t(fd.restaurantsKey).split(", ");
  return (
    <div>
      <div className="dm-title">{t(fd.nameKey)}</div>
      <div className="dm-desc">{t(fd.descKey)}</div>
      <div className="dm-section">
        <h3>
          <i className="fa-solid fa-store"></i> {t("whereToEat")}
        </h3>
        {restaurants.map((rn) => {
          const rLoc = locations.find((l) =>
            locN(l).toLowerCase().includes(rn.toLowerCase().trim()),
          );
          return rLoc ? (
            <div
              key={rn}
              className="dm-rec-card glass2"
              onClick={() => onRecClick(rLoc)}
            >
              <SafeImg src={rLoc.img} alt={locN(rLoc)} />
              <div className="dmrc-info">
                <h5>{locN(rLoc)}</h5>
                <p>{locD(rLoc)}</p>
              </div>
              <span className="dmrc-dist">
                <i className="fa-solid fa-location-dot" style={{ marginRight: 2 }}></i>
                {haversine(2.483, 96.382, rLoc.lat, rLoc.lng).toFixed(1)} km
              </span>
            </div>
          ) : (
            <div key={rn} className="dm-rec-card glass2">
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 10,
                  background: "rgba(255,140,66,.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <i className="fa-solid fa-utensils" style={{ color: "#FF8C42" }}></i>
              </div>
              <div className="dmrc-info">
                <h5>{rn}</h5>
                <p>{t(fd.descKey)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
