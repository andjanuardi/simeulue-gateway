import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../../core/router/rootRoute";
import LayananScreen from "./views/LayananScreen";

export const layananRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: LayananScreen,
});
