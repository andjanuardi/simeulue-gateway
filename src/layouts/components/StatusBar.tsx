import { useSettings } from "../../core/i18n";
import { useClock } from "../hooks/useClock";

export default function StatusBar() {
  const clock = useClock();
  const lang = useSettings((s) => s.lang);
  const setLang = useSettings((s) => s.setLang);

  return (
    <div id="status-bar">
      <span id="clock">{clock}</span>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <div className="lang-toggle">
          <button
            className={"lang-btn" + (lang === "id" ? " active" : "")}
            onClick={() => setLang("id")}
          >
            ID
          </button>
          <button
            className={"lang-btn" + (lang === "en" ? " active" : "")}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>
        <i className="fa-solid fa-signal" style={{ fontSize: 10 }}></i>
        <i className="fa-solid fa-wifi" style={{ fontSize: 10 }}></i>
        <i className="fa-solid fa-battery-full" style={{ fontSize: 12 }}></i>
      </div>
    </div>
  );
}
