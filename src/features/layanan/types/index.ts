import type { BiText } from "../../../core/types";

export interface TransportOption {
  name: BiText;
  icon: string;
  schedule: BiText;
  duration: BiText;
  price: number;
  color: string;
}
