import { createRouter } from "@tanstack/react-router";
import { rootRoute } from "./core/router/rootRoute";
import { berandaRoute } from "./features/beranda/routes";
import { petaRoute } from "./features/peta/routes";
import { perjalananRoute } from "./features/perjalanan/routes";
import { layananRoute } from "./features/layanan/routes";
import { daruratRoute } from "./features/darurat/routes";
import { aksesRoute } from "./features/akses/routes";

const routeTree = rootRoute.addChildren([
  berandaRoute,
  petaRoute,
  perjalananRoute,
  layananRoute,
  daruratRoute,
  aksesRoute,
]);

export const router = createRouter({ routeTree });
