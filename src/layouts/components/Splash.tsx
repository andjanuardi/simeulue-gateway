import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { t } from "../../core/i18n";

export default function Splash() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const fade = setTimeout(() => setPhase("fade"), 2200);
    const hard = setTimeout(() => setPhase("gone"), 5000);
    return () => {
      clearTimeout(fade);
      clearTimeout(hard);
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          id="splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "fade" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          style={phase === "fade" ? { pointerEvents: "none" } : undefined}
        >
          <div className="wave-bg">
            <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
              <path
                fill="rgba(64,224,208,0.08)"
                d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,218.7C672,213,768,171,864,165.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              />
            </svg>
          </div>
          <div className="logo-ring">
            <i className="fa-solid fa-water" style={{ fontSize: 28, color: "#40e0d0" }}></i>
          </div>
          <h2>{t("appName")}</h2>
          <p>{t("tagline")}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
