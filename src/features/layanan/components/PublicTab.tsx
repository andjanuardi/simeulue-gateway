import { useRouter } from "@tanstack/react-router";
import { useSettings, useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";
import { publicServices } from "../../../core/data/locations";
import { locD, locN } from "../../../core/lib/utils";
import SafeImg from "../../../layouts/components/SafeImg";

export default function PublicTab() {
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const openModal = useAppStore((s) => s.openModal);
  const router = useRouter();
  const openPinSheet = useAppStore((s) => s.openPinSheet);

  return (
    <div className="public-grid">
      {publicServices.map((ps) => (
        <div
          key={ps.id}
          className="public-card glass2"
          onClick={() =>
            openModal({
              kind: "detail",
              title: locN(ps),
              content: (
                <div>
                  <SafeImg className="dm-img" src={ps.img} alt={locN(ps)} />
                  <div className="dm-badge-row">
                    <span className="badge badge-public">
                      <i className={"fa-solid " + ps.icon} style={{ marginRight: 3 }}></i>
                      {lang === "id" ? "Layanan Publik" : "Public Service"}
                    </span>
                  </div>
                  <div className="dm-title">{locN(ps)}</div>
                  <div className="dm-desc">{locD(ps)}</div>
                  {ps.phone && ps.phone !== "-" && (
                    <div
                      style={{
                        marginBottom: 12,
                        padding: 10,
                        borderRadius: 12,
                        background: "rgba(255,71,87,.08)",
                        border: "1px solid rgba(255,71,87,.15)",
                      }}
                    >
                      <i className="fa-solid fa-phone" style={{ color: "#FF4757", marginRight: 6 }}></i>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#40E0D0" }}>{ps.phone}</span>
                    </div>
                  )}
                  <div className="pin-actions">
                    <button
                      className="btn-nav"
                      onClick={() => {
                        useAppStore.getState().closeModal();
                        router.navigate({ to: "/map" });
                        setTimeout(
                          () =>
                            openPinSheet({
                              id: 0,
                              lat: ps.lat,
                              lng: ps.lng,
                              type: "service",
                              name: ps.name,
                              desc: ps.desc,
                              img: ps.img,
                              phone: ps.phone,
                            }),
                          300,
                        );
                      }}
                    >
                      <i className="fa-solid fa-diamond-turn-right" style={{ marginRight: 4 }}></i>
                      {t("viewMapAction")}
                    </button>
                  </div>
                </div>
              ),
            })
          }
        >
          <SafeImg
            src={ps.img}
            alt={locN(ps)}
            loading="lazy"
            style={{ width: "100%", height: 100, objectFit: "cover" }}
          />
          <span
            style={{
              position: "absolute",
              top: 6,
              left: 6,
              padding: "2px 7px",
              borderRadius: 7,
              fontSize: 9,
              fontWeight: 700,
              background: "rgba(0,26,51,.75)",
              WebkitBackdropFilter: "blur(8px)",
              backdropFilter: "blur(8px)",
              color: ps.color,
              border: "1px solid " + ps.color + "33",
            }}
          >
            <i className={"fa-solid " + ps.icon} style={{ marginRight: 3 }}></i>
            {lang === "id" ? "Layanan Publik" : "Public Service"}
          </span>
          <div className="svc-card-body">
            <span className="badge badge-public" style={{ fontSize: 9, padding: "2px 6px", marginBottom: 4 }}>
              {locN(ps)}
            </span>
            <h4>{locN(ps)}</h4>
            <div style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 3, lineHeight: 1.3 }}>
              {locD(ps)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
