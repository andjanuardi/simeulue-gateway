import { useRouter } from "@tanstack/react-router";
import { useAppStore } from "../../../core/stores/useAppStore";
import { useSettings, useT } from "../../../core/i18n";
import { useToast } from "../../../core/stores/useToast";
import { emgServices } from "../data/emg";
import { biText, locN } from "../../../core/lib/utils";
import ModalShell from "../../../layouts/components/ModalShell";
import type { PinSheetLoc } from "../../../core/types";

export default function EmgActionModal() {
  const modal = useAppStore((s) => s.modal);
  const closeModal = useAppStore((s) => s.closeModal);
  const openPinSheet = useAppStore((s) => s.openPinSheet);
  const openNav = useAppStore((s) => s.openNav);
  const showToast = useToast((s) => s.showToast);
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const router = useRouter();

  if (modal.kind !== "emg") return null;
  const svc = emgServices[modal.type];
  if (!svc) return null;

  const onNavigate = () => {
    closeModal();
    const loc: PinSheetLoc = {
      id: 0,
      lat: svc.lat,
      lng: svc.lng,
      type: "service",
      name: svc.name,
      desc: svc.info,
      img: "",
      phone: svc.phone,
    };
    router.navigate({ to: "/map" });
    setTimeout(() => {
      openPinSheet(loc);
      openNav();
    }, 300);
  };

  const onCall = () => {
    showToast(t("callToast") + " " + svc.phone);
  };

  return (
    <ModalShell id="emg-action-modal" title={locN(svc)} onClose={closeModal}>
      <div style={{ textAlign: "center", padding: "20px 0" }}>
        <i className={"fa-solid " + svc.icon} style={{ fontSize: 48, color: svc.color }}></i>
        <h3
          style={{
            fontSize: 18,
            fontWeight: 800,
            color: "var(--text)",
            marginTop: 12,
          }}
        >
          {locN(svc)}
        </h3>
        <p style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 4 }}>
          {biText(svc.address)}
        </p>
        <p style={{ fontSize: 14, fontWeight: 700, color: "#40e0d0", marginTop: 8 }}>
          {svc.phone}
        </p>
      </div>
      <div className="emg-detail-btns">
        <button className="emg-nav-btn" onClick={onNavigate}>
          <i className="fa-solid fa-diamond-turn-right" style={{ marginRight: 4 }}></i>
          {t("btnNavigate")}
        </button>
        <button className="emg-call-btn" onClick={onCall}>
          <i className="fa-solid fa-phone" style={{ marginRight: 4 }}></i>
          {t("btnCall")}
        </button>
      </div>
      <div
        style={{ marginTop: 16, padding: 14, borderRadius: "var(--radius)" }}
        className="glass2"
      >
        <h4 style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>
          {lang === "id" ? "Informasi Layanan" : "Service Info"}
        </h4>
        <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5 }}>
          {biText(svc.info)}
        </p>
      </div>
    </ModalShell>
  );
}
