import { type RouteConfig, index, layout } from "@react-router/dev/routes";
import dashboardController from "./dashboard/controller/dashboardController";

export default [
  layout("components/layouts/GlobalLayout.tsx", [...dashboardController]),
] satisfies RouteConfig;
