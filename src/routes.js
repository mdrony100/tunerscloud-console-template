import Dashboard from "./pages/Dashboard.vue";
import TablePage from "./pages/TablePage.vue";
import Plans from "./pages/Plans.vue";
import Settings from "./pages/Settings.vue";

export default [
  { path: "/", redirect: "/dashboard" },
  { path: "/dashboard", component: Dashboard, meta: { title: "Dashboard", kicker: "Overview" } },
  { path: "/suppliers", component: TablePage, props: { page: "suppliers" }, meta: { title: "Suppliers", kicker: "Tenants" } },
  { path: "/dealers", component: TablePage, props: { page: "dealers" }, meta: { title: "Dealers", kicker: "Tenants" } },
  { path: "/domains", component: TablePage, props: { page: "domains" }, meta: { title: "Domains & sites", kicker: "Sites" } },
  { path: "/plans", component: Plans, meta: { title: "Plans & pricing", kicker: "Revenue" } },
  { path: "/billing", component: TablePage, props: { page: "billing" }, meta: { title: "Subscriptions & billing", kicker: "Revenue" } },
  { path: "/widgets", component: TablePage, props: { page: "widgets" }, meta: { title: "Widgets", kicker: "Platform" } },
  { path: "/vehicle-data", component: TablePage, props: { page: "vehicleData" }, meta: { title: "Vehicle data", kicker: "Platform" } },
  { path: "/support", component: TablePage, props: { page: "support" }, meta: { title: "Support & jobs", kicker: "Operations" } },
  { path: "/settings", component: Settings, meta: { title: "Settings & staff", kicker: "Operations" } },
];
