import { createRootRoute } from "@tanstack/react-router";
import AppLayout from "../../layouts/AppLayout";

export const rootRoute = createRootRoute({
  component: AppLayout,
});
