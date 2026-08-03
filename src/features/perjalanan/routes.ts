import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../../core/router/rootRoute";
import PerjalananScreen from "./views/PerjalananScreen";

export const perjalananRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/itinerary",
  component: PerjalananScreen,
});
