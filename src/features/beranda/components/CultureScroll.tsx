import { useAppStore } from "../../../core/stores/useAppStore";
import { useT } from "../../../core/i18n";
import SafeImg from "../../../layouts/components/SafeImg";
import { cultureData } from "../data/culture";

export default function CultureScroll() {
  const t = useT();
  const openModal = useAppStore((s) => s.openModal);

  const open = (i: number) => {
    const cd = cultureData[i];
    openModal({
      kind: "detail",
      title: t(cd.titleKey),
      content: (
        <div>
          <SafeImg className="dm-img" src={cd.img} alt={t(cd.titleKey)} />
          <div className="dm-badge-row">
            <span className={"badge " + (cd.type === "heritage" ? "badge-heritage" : "badge-culture")}>
              {cd.type === "heritage" ? t("typeHeritage") : t("typeCulture")}
            </span>
          </div>
          <div className="dm-title">{t(cd.titleKey)}</div>
          <div className="dm-desc">{t(cd.fullKey)}</div>
        </div>
      ),
    });
  };

  return (
    <div className="culture-scroll" id="home-culture">
      {cultureData.map((c, i) => (
        <div key={c.key} className="culture-card glass2" onClick={() => open(i)}>
          <SafeImg src={c.img} alt={t(c.titleKey)} loading="lazy" />
          <div className="culture-card-body">
            <span className={"card-type-tag " + (c.type === "heritage" ? "card-type-heritage" : "card-type-culture")}>
              {c.type === "heritage" ? t("typeHeritage") : t("typeCulture")}
            </span>
            <h4>{t(c.titleKey)}</h4>
            <p>{t(c.descKey)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
