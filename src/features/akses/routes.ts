import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../../core/router/rootRoute";
import AksesScreen from "./views/AksesScreen";

export const aksesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/access",
  component: AksesScreen,
});
