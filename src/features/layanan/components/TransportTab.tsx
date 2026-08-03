import { useSettings, useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { biText, fmtCurr } from "../../../core/lib/utils";
import type { BookingItem } from "../../../core/types";
import { transportOptions } from "../data/transport";

export default function TransportTab() {
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const currency = useSettings((s) => s.currency);
  const openModal = useAppStore((s) => s.openModal);

  const openDetail = (idx: number) => {
    const tp = transportOptions[idx];
    const bookingItem: BookingItem = {
      id: 0,
      type: "transport",
      name: tp.name,
      desc: { en: tp.schedule.en, id: tp.schedule.id },
      img: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=400&h=280&fit=crop",
      phone: tp.schedule.en,
      price: tp.price,
    };
    openModal({
      kind: "detail",
      title: biText(tp.name),
      content: (
        <div>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                background: tp.color + "18",
                color: tp.color,
              }}
            >
              <i className={"fa-solid " + tp.icon}></i>
            </div>
          </div>
          <div className="dm-title" style={{ textAlign: "center" }}>
            {biText(tp.name)}
          </div>
          <div className="dm-desc" style={{ textAlign: "center" }}>
            {biText(tp.schedule)} · {biText(tp.duration)}
          </div>
          <div style={{ textAlign: "center", margin: "12px 0", fontSize: 24, fontWeight: 900, color: "#40E0D0" }}>
            {fmtCurr(tp.price, currency)}
          </div>
          <div className="dm-section">
            <h3>
              <i className="fa-solid fa-circle-info"></i>{" "}
              {lang === "id" ? "Detail Layanan" : "Service Details"}
            </h3>
            <div className="glass2" style={{ padding: 12, borderRadius: 12, marginBottom: 8 }}>
              <div style={{ fontSize: 12, color: "var(--text-dim)" }}>
                <i className="fa-solid fa-clock" style={{ marginRight: 5, color: "#40E0D0" }}></i>
                {lang === "id" ? "Jadwal" : "Schedule"}: {biText(tp.duration)}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 6 }}>
                <i className="fa-solid fa-phone" style={{ marginRight: 5, color: "#40E0D0" }}></i>
                {lang === "id" ? "Kontak" : "Contact"}: {biText(tp.schedule)}
              </div>
            </div>
          </div>
          <button
            onClick={() =>
              openModal({ kind: "booking", svcType: "transport", item: bookingItem })
            }
            style={{
              width: "100%",
              padding: 14,
              borderRadius: 14,
              fontSize: 15,
              fontWeight: 800,
              cursor: "pointer",
              fontFamily: "inherit",
              border: "none",
              background: "linear-gradient(135deg,#40E0D0,#20B2AA)",
              color: "#001a33",
              marginTop: 8,
            }}
          >
            <i className="fa-solid fa-calendar-check" style={{ marginRight: 6 }}></i>
            {t("bookNow")}
          </button>
        </div>
      ),
    });
  };

  return (
    <div>
      {transportOptions.map((tp, i) => (
        <div key={i} className="transport-card glass2" onClick={() => openDetail(i)}>
          <div className="tc-icon" style={{ background: tp.color + "18", color: tp.color }}>
            <i className={"fa-solid " + tp.icon}></i>
          </div>
          <div className="tc-info">
            <h4>{biText(tp.name)}</h4>
            <div className="tc-schedule">
              <i className="fa-regular fa-clock" style={{ marginRight: 3 }}></i>
              {biText(tp.schedule)} · {biText(tp.duration)}
            </div>
          </div>
          <div className="tc-price">{fmtCurr(tp.price, currency)}</div>
        </div>
      ))}
    </div>
  );
}
