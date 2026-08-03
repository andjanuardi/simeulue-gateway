import type { BiText } from "../../../core/types";

export interface InterestOption {
  id: string;
  icon: string;
  label: BiText;
}

export interface BudgetOption {
  id: string;
  icon: string;
  label: BiText;
  maxMeal: number;
  maxStay: number;
}
