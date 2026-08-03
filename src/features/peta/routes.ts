import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../../core/router/rootRoute";
import PetaScreen from "./views/PetaScreen";

export const petaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/map",
  component: PetaScreen,
});
