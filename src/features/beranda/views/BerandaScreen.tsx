import { useSettings, useT } from "../../../core/i18n";
import type { HeroSlide } from "../types";
import HeroSlider from "../components/HeroSlider";
import WeatherBar from "../components/WeatherBar";
import Stats from "../components/Stats";
import QuickCards from "../components/QuickCards";
import CultureScroll from "../components/CultureScroll";
import FoodScroll from "../components/FoodScroll";
import TriviaList from "../components/TriviaList";

const IMGS = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1513569143478-b38b2c0ef97f?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1439405326854-014607f694d7?w=800&h=500&fit=crop",
];

export default function BerandaScreen() {
  const t = useT();
  const lang = useSettings((s) => s.lang);

  const heroSlides: HeroSlide[] = [
    { img: IMGS[0], title: t("homeTitle"), sub: t("homeSubtitle") },
    {
      img: IMGS[1],
      title: lang === "id" ? "Selancar" : "Surfing",
      sub: lang === "id" ? "The Peak - Surga peselancar" : "The Peak - Surfer's Paradise",
    },
    {
      img: IMGS[2],
      title: "Snorkeling",
      sub: lang === "id" ? "Keindahan bawah laut Simeulue" : "Underwater beauty of Simeulue",
    },
    {
      img: IMGS[3],
      title: lang === "id" ? "Alam" : "Nature",
      sub: lang === "id" ? "Danau dan air terjun tropis" : "Tropical lakes & waterfalls",
    },
  ];

  return (
    <section className="screen" aria-label="Home">
      <div className="ambient-orb" style={{ width: 180, height: 180, background: "#40e0d0", top: "30%", left: -40 }}></div>
      <div className="ambient-orb" style={{ width: 120, height: 120, background: "#6495ed", top: "60%", right: -30, animationDelay: "-4s" }}></div>
      <HeroSlider slides={heroSlides} />
      <WeatherBar />
      <div className="home-section">
        <Stats />
      </div>
      <div className="home-section">
        <div className="home-section-title">
          <i className="fa-solid fa-compass"></i>
          <span>{t("quickExplore")}</span>
        </div>
        <QuickCards />
      </div>
      <div className="home-section">
        <div className="home-section-title">
          <i className="fa-solid fa-mosque"></i>
          <span>{t("cultureTitle")}</span>
        </div>
        <CultureScroll />
      </div>
      <div className="home-section">
        <div className="home-section-title">
          <i className="fa-solid fa-bowl-food"></i>
          <span>{t("foodTitle")}</span>
        </div>
        <FoodScroll />
      </div>
      <div className="home-section">
        <div className="home-section-title">
          <i className="fa-solid fa-lightbulb"></i>
          <span>{t("triviaTitle")}</span>
        </div>
        <TriviaList />
      </div>
      <div style={{ height: 24 }}></div>
    </section>
  );
}
