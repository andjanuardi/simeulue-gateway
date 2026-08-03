import { useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { CHIPS } from "../lib/constants";

export default function FilterChips({ q, setQ }: { q: string; setQ: (v: string) => void }) {
  const t = useT();
  const filter = useAppStore((s) => s.filter);
  const setFilter = useAppStore((s) => s.setFilter);
  return (
    <div id="filter-chips">
      {CHIPS.map((c) => (
        <div
          key={c.key}
          className={"chip" + (filter === c.key && !q ? " active" : "")}
          onClick={() => {
            setFilter(c.key);
            setQ("");
          }}
        >
          <i className={"fa-solid " + c.icon}></i>
          <span>{t(c.labelKey)}</span>
        </div>
      ))}
    </div>
  );
}
