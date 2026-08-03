import { createRoute } from "@tanstack/react-router";
import { rootRoute } from "../../core/router/rootRoute";
import BerandaScreen from "./views/BerandaScreen";

export const berandaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: BerandaScreen,
});
