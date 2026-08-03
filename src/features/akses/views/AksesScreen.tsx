import { useState } from "react";
import { useSettings, useT } from "../../../core/i18n";
import { useToast } from "../../../core/stores/useToast";
import SafeImg from "../../../layouts/components/SafeImg";
import AccessCard, { type AccessRow } from "../components/AccessCard";

type ATab = "domestic" | "international" | "sea";

const TABS: { key: ATab; labelKey: string }[] = [
  { key: "domestic", labelKey: "accessDomestic" },
  { key: "international", labelKey: "accessInternational" },
  { key: "sea", labelKey: "accessSea" },
];

export default function AksesScreen() {
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const [tab, setTab] = useState<ATab>("domestic");

  const domestic: AccessRow[] = [
    {
      icon: "fa-plane",
      color: "#6495ED",
      title: t("accessDom1"),
      desc: t("accessDom1D"),
      price: t("accessDom1P"),
      toast: t("bookNow") + " Wings Air",
    },
    {
      icon: "fa-plane",
      color: "#40E0D0",
      title: t("accessDom2"),
      desc: t("accessDom2D"),
      price: t("accessDom2P"),
      toast: t("bookNow") + " Susi Air",
    },
    {
      icon: "fa-plane",
      color: "#9B59B6",
      title: t("accessDom3"),
      desc: t("accessDom3D"),
      price: t("accessDom3P"),
      toast: t("bookNow"),
    },
  ];

  const international: AccessRow[] = [
    {
      icon: "fa-plane",
      color: "#FF8C42",
      title: t("accessInt3"),
      desc: t("accessInt3D"),
      price: t("accessInt3P"),
    },
    {
      icon: "fa-plane-departure",
      color: "#6495ED",
      title: t("accessInt1"),
      desc: t("accessInt1D"),
      price: t("accessInt1P"),
    },
    {
      icon: "fa-plane-departure",
      color: "#40E0D0",
      title: t("accessInt2"),
      desc: t("accessInt2D"),
      price: t("accessInt2P"),
    },
    {
      icon: "fa-plane-departure",
      color: "#9B59B6",
      title: t("accessInt4"),
      desc: t("accessInt4D"),
      price: t("accessInt4P"),
    },
  ];

  const sea: AccessRow[] = [
    {
      icon: "fa-ship",
      color: "#40E0D0",
      title: t("accessSea1"),
      desc: t("accessSea1D"),
      price: t("accessSea1P"),
    },
    {
      icon: "fa-bus",
      color: "#6495ED",
      title: t("accessSea2"),
      desc: t("accessSea2D"),
      price: t("accessSea2P"),
    },
    {
      icon: "fa-car-side",
      color: "#FF8C42",
      title: t("accessSea3"),
      desc: t("accessSea3D"),
      price: t("accessSea3P"),
    },
  ];

  return (
    <section className="screen" aria-label="Access">
      <div className="access-hero">
        <SafeImg
          src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=800&h=400&fit=crop"
          alt="Access"
        />
        <div className="access-hero-overlay">
          <h1>{t("accessTitle")}</h1>
          <p>{t("accessSubtitle")}</p>
        </div>
      </div>
      <div className="access-tabs">
        {TABS.map((tb) => (
          <button
            key={tb.key}
            className={"access-tab" + (tab === tb.key ? " active" : "")}
            onClick={() => setTab(tb.key)}
          >
            {t(tb.labelKey)}
          </button>
        ))}
      </div>
      <div className="access-list">
        {tab === "domestic" &&
          domestic.map((r) => <AccessCard key={r.title} row={r} onClick={() => r.toast && useToast.getState().showToast(r.toast)} />)}
        {tab === "international" &&
          international.map((r) => <AccessCard key={r.title} row={r} />)}
        {tab === "sea" && sea.map((r) => <AccessCard key={r.title} row={r} />)}
        {tab === "international" && (
          <div className="glass2" style={{ padding: 14, borderRadius: "var(--radius)", marginBottom: 16 }}>
            <i className="fa-solid fa-circle-info" style={{ color: "#40E0D0", marginRight: 6 }}></i>
            <span style={{ fontSize: 12, color: "var(--text-dim)" }}>
              {lang === "id"
                ? "Setelah tiba di Medan, lanjutkan dengan penerbangan Wings Air ke Bandara Lasikin (LKI) Simeulue."
                : "After arriving in Medan, continue with Wings Air flight to Lasikin Airport (LKI) Simeulue."}
            </span>
          </div>
        )}
        {tab === "sea" && (
          <div className="glass2" style={{ padding: 14, borderRadius: "var(--radius)", marginBottom: 16 }}>
            <i className="fa-solid fa-triangle-exclamation" style={{ color: "#FF8C42", marginRight: 6 }}></i>
            <span style={{ fontSize: 12, color: "var(--text-dim)" }}>
              {lang === "id"
                ? "Jadwal ferry dapat berubah sesuai cuaca. Hubungi Pelabuhan Sinabang untuk jadwal terbaru: +62 812-6318-9553"
                : "Ferry schedule may change depending on weather. Contact Sinabang Port for latest schedule: +62 812-6318-9553"}
            </span>
          </div>
        )}
      </div>
      <div style={{ height: 20 }}></div>
    </section>
  );
}
