import type { LocType } from "../../../core/types";

export const CHIPS: { key: "all" | LocType; icon: string; labelKey: string }[] = [
  { key: "all", icon: "fa-layer-group", labelKey: "filterAll" },
  { key: "tourism", icon: "fa-umbrella-beach", labelKey: "filterTourism" },
  { key: "accommodation", icon: "fa-bed", labelKey: "filterAccommodation" },
  { key: "culinary", icon: "fa-utensils", labelKey: "filterCulinary" },
  { key: "service", icon: "fa-building-columns", labelKey: "filterService" },
];

export const LEGEND: { color: string; labelKey: string }[] = [
  { color: "linear-gradient(135deg,#40E0D0,#20B2AA)", labelKey: "legendTourism" },
  { color: "linear-gradient(135deg,#6495ED,#4169E1)", labelKey: "legendAccommodation" },
  { color: "linear-gradient(135deg,#FF8C42,#e67e22)", labelKey: "legendCulinary" },
  { color: "linear-gradient(135deg,#9B59B6,#8E44AD)", labelKey: "legendService" },
];
