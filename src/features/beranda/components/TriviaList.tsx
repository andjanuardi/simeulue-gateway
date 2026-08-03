import { useAppStore } from "../../../core/stores/useAppStore";
import { useT } from "../../../core/i18n";
import { triviaData } from "../data/culture";

export default function TriviaList() {
  const t = useT();
  const openModal = useAppStore((s) => s.openModal);
  return (
    <div className="trivia-list" id="home-trivia">
      {triviaData.map((tr) => (
        <div
          key={tr.key}
          className="trivia-item glass2"
          onClick={() =>
            openModal({
              kind: "detail",
              title: t(tr.titleKey),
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
                        background: tr.color + "18",
                        color: tr.color,
                      }}
                    >
                      <i className={"fa-solid " + tr.icon}></i>
                    </div>
                  </div>
                  <div className="dm-title" style={{ textAlign: "center" }}>
                    {t(tr.titleKey)}
                  </div>
                  <div className="dm-desc" style={{ textAlign: "center" }}>
                    {t(tr.fullKey)}
                  </div>
                </div>
              ),
            })
          }
        >
          <div className="trivia-icon" style={{ background: tr.color + "18", color: tr.color }}>
            <i className={"fa-solid " + tr.icon}></i>
          </div>
          <div className="trivia-text">
            <h4>{t(tr.titleKey)}</h4>
            <p>{t(tr.descKey)}</p>
          </div>
          <i
            className="fa-solid fa-chevron-right"
            style={{ color: "var(--text-dim)", fontSize: 10, alignSelf: "center" }}
          ></i>
        </div>
      ))}
    </div>
  );
}
