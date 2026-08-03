import { useEffect, useState } from "react";
import SafeImg from "../../../layouts/components/SafeImg";
import type { HeroSlide } from "../types";

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <>
      <div className="home-hero" id="home-hero">
        {slides.map((s, i) => (
          <div key={i} className={"hero-slide" + (i === idx ? " active" : "")}>
            <SafeImg src={s.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="home-hero-overlay">
              <h1>{s.title}</h1>
              <p>{s.sub}</p>
            </div>
          </div>
        ))}
        <div className="home-hero-overlay" style={{ zIndex: 3, pointerEvents: "none", background: "transparent" }}></div>
      </div>
      <div className="hero-dots" id="hero-dots">
        {slides.map((_, i) => (
          <div
            key={i}
            className={"hero-dot" + (i === idx ? " active" : "")}
            onClick={() => setIdx(i)}
          ></div>
        ))}
      </div>
    </>
  );
}
