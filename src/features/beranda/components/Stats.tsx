import { useEffect, useState } from "react";
import { useT } from "../../../core/i18n";
import useCountUp from "../hooks/useCountUp";

export default function Stats() {
  const t = useT();
  const [started, setStarted] = useState(false);
  const pop = useCountUp(84000, 1500, started);
  const area = useCountUp(2051, 2000, started);
  const vill = useCountUp(138, 1800, started);

  useEffect(() => {
    const id = setTimeout(() => setStarted(true), 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="home-stats" id="home-stats">
      <div className="stat-card glass2">
        <div className="stat-val">{pop.toLocaleString("id-ID")}</div>
        <div className="stat-label">{t("statPopulation")}</div>
      </div>
      <div className="stat-card glass2">
        <div className="stat-val">{area.toLocaleString("id-ID")} km²</div>
        <div className="stat-label">{t("statArea")}</div>
      </div>
      <div className="stat-card glass2">
        <div className="stat-val">{vill.toLocaleString("id-ID")}</div>
        <div className="stat-label">{t("statVillages")}</div>
      </div>
    </div>
  );
}
