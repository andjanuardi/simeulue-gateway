import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useT } from "../../../core/i18n";
import { useToast } from "../../../core/stores/useToast";
import { useCreateBooking } from "../hooks/useBookings";
import { locN, locD } from "../../../core/lib/utils";
import ModalShell from "../../../layouts/components/ModalShell";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid rgba(64,224,208,.15)",
  background: "rgba(253,245,230,.05)",
  color: "var(--text)",
  fontFamily: "inherit",
  fontSize: 13,
  outline: "none",
  marginTop: 4,
};

export default function BookingModal() {
  const modal = useAppStore((s) => s.modal);
  const closeModal = useAppStore((s) => s.closeModal);
  const t = useT();
  const showToast = useToast((s) => s.showToast);
  const createBooking = useCreateBooking();

  const [form, setForm] = useState({ name: "", date: "", guests: "1", phone: "", notes: "" });
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (modal.kind !== "booking") return;
    const { item, svcType } = modal;
    createBooking.mutate(
      {
        type: svcType,
        itemName: item.name.en,
        name: form.name,
        date: form.date,
        guests: form.guests,
        phone: form.phone,
        notes: form.notes,
      },
      {
        onSuccess: () => {
          setSent(true);
          showToast(t("bookingToast"));
          setTimeout(() => {
            setSent(false);
            closeModal();
          }, 900);
        },
      },
    );
  };

  const label = (k: string) => (
    <label style={{ fontSize: 11, color: "var(--text-dim)", display: "block", marginBottom: 2 }}>
      {t(k)}
    </label>
  );

  return (
    <AnimatePresence>
      {modal.kind === "booking" && (
        <ModalShell id="booking-modal" title={t("bookingTitle")} onClose={closeModal}>
          <img className="dm-img" src={modal.item.img} alt={locN(modal.item)} />
          <div className="dm-badge-row">
            <span className={"badge badge-" + (modal.item.type || modal.svcType)}>
              {modal.item.type || modal.svcType}
            </span>
          </div>
          <div className="dm-title">{locN(modal.item)}</div>
          <div className="dm-desc">{locD(modal.item)}</div>
          <div className="dm-section">
            <h3>
              <i className="fa-solid fa-calendar-check"></i> {t("bookingTitle")}
            </h3>
            <div style={{ marginBottom: 10 }}>
              {label("bookingName")}
              <input
                type="text"
                style={inputStyle}
                placeholder={t("bookingName")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div style={{ marginBottom: 10 }}>
              {label("bookingDate")}
              <input
                type="date"
                style={{ ...inputStyle, colorScheme: "dark" }}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
            {modal.svcType === "accommodation" && (
              <div style={{ marginBottom: 10 }}>
                {label("bookingGuests")}
                <select
                  style={inputStyle}
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                >
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>
            )}
            <div style={{ marginBottom: 10 }}>
              {label("bookingPhone")}
              <input
                type="tel"
                style={inputStyle}
                placeholder="+62..."
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div style={{ marginBottom: 10 }}>
              {label("bookingNotes")}
              <textarea
                style={{ ...inputStyle, resize: "vertical", minHeight: 60 }}
                placeholder={t("bookingNotes")}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
            <button
              onClick={submit}
              disabled={sent}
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
              <i className="fa-solid fa-check" style={{ marginRight: 4 }}></i>
              {t("bookingSubmit")}
            </button>
          </div>
        </ModalShell>
      )}
    </AnimatePresence>
  );
}
