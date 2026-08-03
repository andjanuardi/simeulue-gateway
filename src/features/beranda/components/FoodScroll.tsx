import { useRouter } from "@tanstack/react-router";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useT } from "../../../core/i18n";
import SafeImg from "../../../layouts/components/SafeImg";
import { foodData } from "../data/culture";
import FoodDetail from "./FoodDetail";

export default function FoodScroll() {
  const t = useT();
  const openModal = useAppStore((s) => s.openModal);
  const router = useRouter();
  const openPinSheet = useAppStore((s) => s.openPinSheet);

  const open = (i: number) => {
    const fd = foodData[i];
    openModal({
      kind: "detail",
      title: t(fd.nameKey),
      content: (
        <FoodDetail
          fd={fd}
          onRecClick={(loc) => {
            useAppStore.getState().closeModal();
            router.navigate({ to: "/map" });
            setTimeout(() => openPinSheet(loc), 300);
          }}
        />
      ),
    });
  };

  return (
    <div className="food-scroll" id="home-food">
      {foodData.map((f, i) => (
        <div key={f.key} className="food-card glass2" onClick={() => open(i)}>
          <SafeImg src={f.img} alt={t(f.nameKey)} loading="lazy" />
          <span className="food-tag">{t(f.tagKey)}</span>
          <div className="food-card-body">
            <h4>{t(f.nameKey)}</h4>
            <p>{t(f.descKey)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
