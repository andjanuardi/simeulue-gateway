import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../../core/router/rootRoute";
import DaruratScreen from "./views/DaruratScreen";

export const daruratRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/emergency",
  component: DaruratScreen,
});
