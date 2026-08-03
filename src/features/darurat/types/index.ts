import type { BiText } from "../../../core/types";

export interface EmgService {
  name: BiText;
  address: BiText;
  phone: string;
  lat: number;
  lng: number;
  icon: string;
  color: string;
  info: BiText;
}
