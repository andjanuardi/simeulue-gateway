export type CultureKind = "culture" | "heritage";

export interface CultureItem {
  img: string;
  type: CultureKind;
  key: string;
  /** i18n key for title, e.g. "culture1T" */
  titleKey: string;
  /** i18n key for short description, e.g. "culture1D" */
  descKey: string;
  /** i18n key for full text, e.g. "trivia1Full" */
  fullKey: string;
}

export interface FoodItem {
  img: string;
  key: string;
  nameKey: string;
  descKey: string;
  tagKey: string;
  restaurantsKey: string;
}

export interface TriviaItem {
  icon: string;
  color: string;
  key: string;
  titleKey: string;
  descKey: string;
  fullKey: string;
}

export interface HeroSlide {
  img: string;
  title: string;
  sub: string;
}
