import { useEffect, useMemo, useRef } from "react";
import { useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { locations } from "../../../core/data/locations";
import {
  TYPE_COLORS,
  TYPE_ICONS,
  USER_LAT,
  USER_LNG,
  haversine,
  locD,
  locN,
} from "../../../core/lib/utils";

export default function SearchBar({
  q,
  setQ,
  dropdownOpen,
  setDropdownOpen,
}: {
  q: string;
  setQ: (v: string) => void;
  dropdownOpen: boolean;
  setDropdownOpen: (v: boolean) => void;
}) {
  const t = useT();
  const wrapRef = useRef<HTMLDivElement>(null);
  const openPinSheet = useAppStore((s) => s.openPinSheet);
  const setFilter = useAppStore((s) => s.setFilter);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [setDropdownOpen]);

  const results = useMemo(() => {
    const query = q.toLowerCase().trim();
    if (!query) return [];
    return locations
      .filter((l) => locN(l).toLowerCase().includes(query) || locD(l).toLowerCase().includes(query))
      .slice(0, 8);
  }, [q]);

  const onChange = (v: string) => {
    setQ(v);
    setFilter("all");
    setDropdownOpen(v.trim().length > 0);
  };

  return (
    <div ref={wrapRef}>
      <div id="search-bar" className="glass">
        <i className="fa-solid fa-magnifying-glass" style={{ color: "var(--text-dim)", fontSize: 13 }}></i>
        <input
          type="text"
          placeholder={t("searchPlaceholder")}
          value={q}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => {
            if (q.trim()) setDropdownOpen(true);
          }}
          aria-label="Search"
          autoComplete="off"
        />
        <i className="fa-solid fa-sliders" style={{ color: "#40e0d0", fontSize: 13, cursor: "pointer" }}></i>
      </div>
      {dropdownOpen && results.length > 0 && (
        <div id="search-dropdown" className="glass" style={{ display: "block" }}>
          {results.map((r) => (
            <div
              key={r.id}
              className="search-item"
              onClick={() => {
                setQ(locN(r));
                setDropdownOpen(false);
                openPinSheet(r);
              }}
            >
              <div className="si-icon" style={{ background: TYPE_COLORS[r.type] + "18", color: TYPE_COLORS[r.type] }}>
                <i className={"fa-solid " + TYPE_ICONS[r.type]}></i>
              </div>
              <div className="si-text">
                <h5>{locN(r)}</h5>
                <p>{locD(r)}</p>
              </div>
              <span className="si-dist">{haversine(USER_LAT, USER_LNG, r.lat, r.lng).toFixed(1)} km</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
