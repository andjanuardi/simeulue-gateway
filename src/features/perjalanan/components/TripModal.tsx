import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useSettings, useT } from "../../../core/i18n";
import { useToast } from "../../../core/stores/useToast";
import { useSaveItinerary } from "../hooks/useItinerary";
import { budgets, interests } from "../data/itinerary";
import { generateSmartTrip } from "../lib/tripGenerator";
import { biText, fmtCurr } from "../../../core/lib/utils";
import ModalShell from "../../../layouts/components/ModalShell";
import type { ItineraryData } from "../../../core/types";

export default function TripModal() {
  const modal = useAppStore((s) => s.modal);
  const closeModal = useAppStore((s) => s.closeModal);
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const showToast = useToast((s) => s.showToast);
  const saveItinerary = useSaveItinerary();

  const [selected, setSelected] = useState<string[]>(["tourism", "culinary"]);
  const [days, setDays] = useState(3);
  const [budgetId, setBudgetId] = useState("mid");
  const [result, setResult] = useState<{ trip: ItineraryData; title: string; sub: string } | null>(null);

  const tripMode = modal.kind === "trip" ? modal.mode : undefined;

  useEffect(() => {
    if (modal.kind !== "trip") return;
    if (modal.mode === "recommend") {
      setSelected(["tourism", "nature"]);
      setDays(3);
      setBudgetId("mid");
      setResult({
        trip: generateSmartTrip({ interests: ["tourism", "nature"], days: 3, budgetId: "mid" }),
        title: t("recTourism"),
        sub: t("recTourismDesc"),
      });
    } else {
      if (selected.length === 0) setSelected(["tourism", "culinary"]);
      setResult(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal.kind, tripMode]);

  if (modal.kind !== "trip") return null;

  const toggleInterest = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const onGenerate = () => {
    if (selected.length === 0) {
      showToast(lang === "id" ? "Pilih minimal satu minat" : "Select at least one interest");
      return;
    }
    setResult({
      trip: generateSmartTrip({ interests: selected, days, budgetId }),
      title: t("recTourism"),
      sub: selected
        .map((i) => {
          const found = interests.find((x) => x.id === i);
          return found ? (found.label[lang] || found.label.en) : "";
        })
        .join(", "),
    });
  };

  const onApply = () => {
    if (!result) return;
    saveItinerary.mutate(result.trip, {
      onSuccess: () => {
        closeModal();
        showToast(lang === "id" ? "Trip berhasil diterapkan!" : "Trip applied successfully!");
      },
    });
  };

  return (
    <AnimatePresence>
      <ModalShell id="trip-modal" title={t("tripBuilderTitle")} onClose={closeModal} tripStyle>
        <div className="trip-section">
          <h3>{t("tripInterests")}</h3>
          <div className="trip-prefs">
            {interests.map((i) => (
              <button
                key={i.id}
                className={"trip-pref" + (selected.includes(i.id) ? " selected" : "")}
                onClick={() => toggleInterest(i.id)}
              >
                <i className={"fa-solid " + i.icon} style={{ marginRight: 4 }}></i>
                {i.label[lang] || i.label.en}
              </button>
            ))}
          </div>
        </div>
        <div className="trip-section">
          <h3>{t("tripDuration")}</h3>
          <div className="trip-days-select">
            {[1, 2, 3, 4, 5].map((d) => (
              <button
                key={d}
                className={"trip-day-opt" + (days === d ? " selected" : "")}
                onClick={() => setDays(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <div className="trip-section">
          <h3>{t("tripBudget")}</h3>
          <div className="trip-prefs">
            {budgets.map((b) => (
              <button
                key={b.id}
                className={"trip-pref" + (budgetId === b.id ? " selected" : "")}
                onClick={() => setBudgetId(b.id)}
              >
                <i className={"fa-solid " + b.icon} style={{ marginRight: 4 }}></i>
                {b.label[lang] || b.label.en}
              </button>
            ))}
          </div>
        </div>
        <button className="trip-generate" onClick={onGenerate}>
          <i className="fa-solid fa-wand-magic-sparkles" style={{ marginRight: 6 }}></i>
          {t("generateTrip")}
        </button>
        {result && (
          <div className="trip-result show">
            <div className="trip-result-header glass-warm">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
              <div>
                <h4>{result.title}</h4>
                <p>{result.sub}</p>
              </div>
            </div>
            <TripResultTimeline trip={result.trip} />
            <button className="trip-apply-btn" onClick={onApply}>
              <i className="fa-solid fa-check" style={{ marginRight: 4 }}></i>
              {t("applyTrip")}
            </button>
          </div>
        )}
      </ModalShell>
    </AnimatePresence>
  );
}

function TripResultTimeline({ trip }: { trip: ItineraryData }) {
  const lang = useSettings((s) => s.lang);
  const currency = useSettings((s) => s.currency);
  return (
    <div>
      {Object.keys(trip).map((day) => (
        <div key={day} style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#40E0D0", marginBottom: 6 }}>
            {lang === "id" ? "Hari" : "Day"} {day}
          </div>
          {trip[Number(day)].map((it, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, paddingLeft: 8 }}>
              <div style={{ width: 4, background: it.color, borderRadius: 2, flexShrink: 0 }}></div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text)" }}>
                  {it.time} — {biText(it.title)}
                </div>
                <div style={{ fontSize: 10, color: "var(--text-dim)" }}>{biText(it.desc)}</div>
                {it.cost > 0 && (
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#40E0D0", marginTop: 2 }}>
                    {fmtCurr(it.cost, currency)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
